# Техническое задание: IoT Scooter API Service

## 1. Обзор проекта

### Цель проекта
Разработка собственного API сервиса для управления IoT датчиками скутеров, который будет полностью совместим с текущей интеграцией Mobiliz в проекте Lavanta Ride. Основная задача - обеспечить независимость от внешнего сервиса Mobiliz при сохранении полной совместимости API.

### Архитектура решения
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Lavanta Ride  │    │  IoT Scooter    │    │   IoT Gateway   │
│   Backend       │◄──►│  API Service    │◄──►│   (Sensors)     │
│                 │    │   (NestJS)      │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                        │                        │
        │                        │                        │
        v                        v                        v
   Mobiliz API              REST API              Sensor Hardware
   (текущая)              (совместимый)           (Датчики реле)
```

### Ключевые принципы
- **Полная совместимость API**: Точное воспроизведение Mobiliz API endpoints и response format
- **Plug-and-Play замена**: Изменение только базового URL без модификации кода Lavanta Ride
- **Фокус на используемый функционал**: Реализация только тех методов, которые используются в проекте
- **NestJS + Swagger**: Полная документация API с автогенерацией клиента

## 2. Функциональные требования

### 2.1 Управление компаниями и инфраструктурой

#### Создание и управление компанией
- Регистрация новых компаний в системе
- Управление флотами (группами скутеров)
- Управление группами внутри флотов
- Назначение прав доступа и токенов авторизации

#### Управление скутерами
- Добавление новых скутеров в систему
- Привязка к IoT Gateway и sensor hardware
- Настройка параметров мониторинга
- Управление статусами и метаданными

### 2.2 Основные API методы (совместимые с Mobiliz)

#### 2.2.1 Управление двигателем (Car Control)
```typescript
// POST /su0/api/integrations/car-controls
interface CarControlRequest {
  command: 'immobilizer';
  muId: number;        // ID скутера в системе
  state: 'on' | 'off'; // on = запуск, off = остановка
}

interface CarControlResponse {
  success: boolean;
  type: 'SUCCESS' | 'ERROR';
  message: 'notfound.vehicle.error' | null;
  result: number | null;          // ID команды для отслеживания
  errors: null;
}
```

#### 2.2.2 Статус выполнения команд
```typescript
// GET /su0/api/integrations/car-controls?muId={muId}
interface CarControlStatusResponse {
  success: boolean;
  type: string;
  message: string | null;
  result: {
    outboundId: number;
    muId: number;
    status: 'R' | 'S' | 'O' | 'N'; // Ready, Sent, OK, NotOK
    processTime: string;           // ISO format
    insertTime: string;            // ISO format
    message: {
      venid: string;
      sw: number;
      netid: string;
      num: number;
      swid: number;
      message: 'immobilizer(state=off)' | 'immobilizer(state=on)';
      hw: number;
    };
    cause: 'E' | 'Z' | null;      // Error причины
    groupId: null;
    groupDesc: null;
    commandDesc: null;
  };
  errors: null;
}
```

#### 2.2.3 Получение местоположения
```typescript
// GET /su0/api/integrations/locations?muId={muId}
interface VehicleLocationResponse {
  success: boolean;
  type: 'SUCCESS';
  message: null;
  result: VehicleLocation[];
  errors: null;
}

interface VehicleLocation {
  companyId: number;
  companyName: string;
  fleetId: number;
  fleetName: string;
  groupId: number;
  groupName: string;
  muId: number;
  networkId: string;
  plate: string;               // Номер скутера
  speed: number;
  longitude: number;
  latitude: number;
  altitude: number;
  engine: 'I' | 'A';          // Inactive/Active
  ignition: 'I' | 'A';        // Inactive/Active
  mainSupplyVoltage: number;   // Напряжение основного питания
  batteryLevel: number;        // Уровень заряда батареи (0-100)
  dataTime: string;            // ISO timestamp последних данных
  gpsTime: string;             // ISO timestamp GPS данных
  state: 'STATE_STOPPED' | 'STATE_STARTED';
  city: string;
  town: string;
  quarter: string;
  way: string;
  // ... остальные поля из VehicleLocation interface
}
```

#### 2.2.4 Расчет пройденного расстояния
```typescript
// GET /su0/api/integrations/distance?startTime={start}&endTime={end}&muId={muId}
interface DistanceRequest {
  startTime: string;  // ISO format с timezone: '2025-07-15T08:31:58+0300'
  endTime: string;    // ISO format с timezone: '2025-07-16T08:30:27+0300'
  muId: string;       // ID скутера
}

interface CarControlDistanceBetweenResponse {
  success: boolean;
  type: 'SUCCESS';
  message: null;
  result: {
    muId: number;
    plate: string;
    startTime: string;
    endTime: string;
    startDistance: number;   // Километраж на начало периода
    endDistance: number;     // Километраж на конец периода
    durationSecond: number;  // Длительность в секундах
    distance: number;        // Пройденное расстояние в км
  };
  errors: null;
}
```

#### 2.2.5 Общий километраж
```typescript
// GET /su0/api/integrations/activity/total?muId={muId}
interface TotalMileageResponse {
  success: boolean;
  type: 'SUCCESS';
  message: null;
  result: VehicleLocation[];  // Массив с одним элементом, содержащим общий пробег
  errors: null;
}
```

#### 2.2.6 Получение списка скутеров
```typescript
// GET /su0/api/integrations/vehicles
interface VehiclesRequest {
  feetId?: number;     // Фильтр по флоту
  groupId?: number;    // Фильтр по группе
  networkId?: string;  // Фильтр по сетевому ID
  plate?: string;      // Фильтр по номеру
}

interface VehiclesResponse {
  success: boolean;
  type: 'SUCCESS';
  message: null;
  result: VehicleInfo[];
  errors: null;
}

interface VehicleInfo {
  feetId: number;
  groupId: number;
  muId: number;
  vehicleTypeId: number;
  vehicleSubTypeId: number;
  networkId: string;
  plate: string;
  gsmNumber: string;
  protocolVersion: string;
  softwareVersion: number;
  hardwareVersion: number;
  frstDataTime: string;
  brandId: number;
  brandName: string;
  modelId: number;
  modelName: string;
  vehicleLabel: string;
}
```

### 2.3 Авторизация и безопасность

#### Заголовки авторизации
```typescript
interface AuthHeaders {
  'Content-Type': 'application/json';
  'Mobiliz-Token': string;  // API токен компании
}
```

#### Управление токенами
- Создание API токенов для компаний
- Валидация токенов при каждом запросе
- Логирование всех API вызовов для аудита
- Rate limiting (configurable per company)

## 3. Технические требования

### 3.1 Технологический стек
- **Framework**: NestJS 10+
- **Database**: PostgreSQL с pgtyped для типизации также clickhouse
- **Documentation**: Swagger/OpenAPI 3.0
- **Validation**: class-validator, class-transformer
- **Testing**: Jest для unit и integration тестов
- **Logging**: Встроенный NestJS Logger
- **Configuration**: Environment variables + validation

### 3.2 Архитектура приложения

#### Структура модулей
```
src/
├── modules/
│   ├── auth/                 # Авторизация по токенам
│   ├── companies/            # Управление компаниями
│   ├── fleets/              # Управление флотами
│   ├── groups/              # Управление группами
│   ├── vehicles/            # Управление скутерами
│   ├── integrations/        # API endpoints (совместимые с Mobiliz)
│   │   ├── car-controls/    # Управление двигателем
│   │   ├── locations/       # Геолокация
│   │   ├── distance/        # Расчет расстояний
│   │   └── activity/        # Активность и пробег
│   └── iot-gateway/         # Взаимодействие с IoT Gateway
├── shared/
│   ├── dto/                 # Data Transfer Objects
│   ├── entities/            # Database entities
│   ├── interfaces/          # TypeScript interfaces
│   └── types/               # Типы данных (копия из Mobiliz)
└── libs/
    ├── database/            # pgtyped configuration
    ├── validation/          # Custom validators
    └── throttle/            # Rate limiting service
```

### 3.3 База данных

#### Основные таблицы
```sql
-- Компании
CREATE TABLE companies (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  api_token VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Скутеры
CREATE TABLE vehicles (
  id SERIAL PRIMARY KEY,
  mu_id INTEGER UNIQUE NOT NULL,  -- Основной ID для API
  company_id INTEGER REFERENCES companies(id),
  fleet_id INTEGER REFERENCES fleets(id),
  group_id INTEGER REFERENCES groups(id),
  plate VARCHAR(50) NOT NULL,     -- Номер скутера
  network_id VARCHAR(50),
  gsm_number VARCHAR(20),
  brand_name VARCHAR(100),
  model_name VARCHAR(100),
  vehicle_label VARCHAR(255),
  iot_gateway_endpoint VARCHAR(255), -- Endpoint IoT Gateway для этого скутера
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Команды управления
CREATE TABLE car_control_commands (
  id SERIAL PRIMARY KEY,
  outbound_id INTEGER UNIQUE NOT NULL,
  mu_id INTEGER REFERENCES vehicles(mu_id),
  command VARCHAR(50) NOT NULL,   -- 'immobilizer'
  state VARCHAR(10) NOT NULL,     -- 'on', 'off'
  status CHAR(1) DEFAULT 'R',     -- R, S, O, N
  process_time TIMESTAMP,
  insert_time TIMESTAMP DEFAULT NOW(),
  message JSONB,                  -- Детальная информация о команде
  cause CHAR(1),                  -- E, Z
  created_at TIMESTAMP DEFAULT NOW()
);

clickhouse
-- Данные о местоположении и состоянии
CREATE TABLE vehicle_locations (
  id SERIAL PRIMARY KEY,
  mu_id INTEGER REFERENCES vehicles(mu_id),
  longitude DECIMAL(10, 7) NOT NULL,
  latitude DECIMAL(10, 7) NOT NULL,
  altitude DECIMAL(8, 2),
  speed INTEGER DEFAULT 0,
  engine_status CHAR(1) DEFAULT 'I',    -- I, A
  ignition_status CHAR(1) DEFAULT 'I',  -- I, A
  battery_level INTEGER DEFAULT 0,      -- 0-100
  main_supply_voltage DECIMAL(5, 3),
  state VARCHAR(20) DEFAULT 'STATE_STOPPED',
  city VARCHAR(100),
  town VARCHAR(100),
  quarter VARCHAR(100),
  way VARCHAR(255),
  data_time TIMESTAMP NOT NULL,
  gps_time TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

clickhouse
-- Пробег и активность
CREATE TABLE vehicle_activity (
  id SERIAL PRIMARY KEY,
  mu_id INTEGER REFERENCES vehicles(mu_id),
  total_distance DECIMAL(10, 3) DEFAULT 0, -- Общий пробег в км
  last_update TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 3.4 Интеграция с IoT Gateway

#### Взаимодействие с датчиками
```typescript
interface IoTGatewayClient {
  // Отправка команды управления двигателем
  sendEngineControl(vehicleId: number, action: 'start' | 'stop'): Promise<{
    success: boolean;
    commandId: string;
  }>;

  // Получение статуса команды
  getCommandStatus(commandId: string): Promise<{
    status: 'pending' | 'completed' | 'failed';
    details?: any;
  }>;

  // Получение текущих данных с датчиков
  getCurrentSensorData(vehicleId: number): Promise<{
    location: { lat: number, lng: number };
    battery: number;
    engine: boolean;
    ignition: boolean;
    voltage: number;
    timestamp: Date;
  }>;
}
```

## 4. Детальная реализация

### 4.1 Модуль Integrations (API совместимость)

#### Car Controls Controller
```typescript
@Controller('su0/api/integrations/car-controls')
@ApiTags('Car Controls')
export class CarControlsController {
  constructor(
    private readonly carControlsService: CarControlsService,
    private readonly iotGatewayService: IoTGatewayService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Send car control command' })
  @ApiResponses({
    [HttpStatus.OK]: {
      model: CarControlResponse,
      description: 'Command sent successfully',
    },
    [HttpStatus.BAD_REQUEST]: [BadRequestErrorCode.INVALID_REQUEST],
    [HttpStatus.UNAUTHORIZED]: [UnauthorizedErrorCode.INVALID_CREDENTIALS],
  })
  async sendCarControl(
    @Headers('mobiliz-token') token: string,
    @Body() command: CarControlCommand,
  ): Promise<CarControlResponse> {
    // Валидация токена и получение компании
    const company = await this.authService.validateToken(token);
    
    // Проверка существования скутера
    const vehicle = await this.vehiclesService.findByMuId(command.muId);
    if (!vehicle || vehicle.company_id !== company.id) {
      return {
        success: false,
        type: 'ERROR',
        message: 'notfound.vehicle.error',
        result: null,
        errors: null,
      };
    }

    // Создание команды в БД
    const controlCommand = await this.carControlsService.createCommand(command);

    // Отправка команды в IoT Gateway
    const iotResult = await this.iotGatewayService.sendEngineControl(
      vehicle.mu_id,
      command.state === 'on' ? 'start' : 'stop',
    );

    if (iotResult.success) {
      await this.carControlsService.updateCommandStatus(
        controlCommand.outbound_id,
        CarControlStatus.Sent,
      );

      return {
        success: true,
        type: 'SUCCESS',
        message: null,
        result: controlCommand.outbound_id,
        errors: null,
      };
    }

    return {
      success: false,
      type: 'ERROR',
      message: null,
      result: null,
      errors: null,
    };
  }

  @Get()
  @ApiOperation({ summary: 'Get car control command status' })
  async getCarControlStatus(
    @Headers('mobiliz-token') token: string,
    @Query('muId') muId: string,
  ): Promise<CarControlStatusResponse> {
    const company = await this.authService.validateToken(token);
    
    // Получение последней команды для скутера
    const command = await this.carControlsService.getLatestCommand(
      parseInt(muId),
      company.id,
    );

    if (!command) {
      return {
        success: false,
        type: 'ERROR',
        message: 'Command not found',
        result: null,
        errors: null,
      };
    }

    return {
      success: true,
      type: 'SUCCESS',
      message: null,
      result: {
        outboundId: command.outbound_id,
        muId: command.mu_id,
        status: command.status,
        processTime: command.process_time?.toISOString() || null,
        insertTime: command.insert_time.toISOString(),
        message: command.message,
        cause: command.cause,
        groupId: null,
        groupDesc: null,
        commandDesc: null,
      },
      errors: null,
    };
  }
}
```

#### Locations Controller
```typescript
@Controller('su0/api/integrations/locations')
@ApiTags('Vehicle Locations')
export class LocationsController {
  constructor(
    private readonly locationsService: LocationsService,
    private readonly iotGatewayService: IoTGatewayService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get vehicle location data' })
  async getLocation(
    @Headers('mobiliz-token') token: string,
    @Query('muId') muId?: string,
  ): Promise<{ success: boolean; result: VehicleLocation[] }> {
    const company = await this.authService.validateToken(token);

    if (muId) {
      // Получение данных для конкретного скутера
      const vehicle = await this.vehiclesService.findByMuId(parseInt(muId));
      if (!vehicle || vehicle.company_id !== company.id) {
        return { success: false, result: [] };
      }

      // Получение актуальных данных с IoT Gateway
      const sensorData = await this.iotGatewayService.getCurrentSensorData(
        vehicle.mu_id,
      );

      // Обновление в БД
      await this.locationsService.updateLocation(vehicle.mu_id, sensorData);

      // Формирование ответа в формате Mobiliz
      const location = await this.locationsService.formatMobilizResponse(vehicle);
      return { success: true, result: [location] };
    }

    // Получение данных для всех скутеров компании
    const vehicles = await this.vehiclesService.findByCompanyId(company.id);
    const locations = [];

    for (const vehicle of vehicles) {
      const sensorData = await this.iotGatewayService.getCurrentSensorData(
        vehicle.mu_id,
      );
      await this.locationsService.updateLocation(vehicle.mu_id, sensorData);
      const location = await this.locationsService.formatMobilizResponse(vehicle);
      locations.push(location);
    }

    return { success: true, result: locations };
  }
}
```

### 4.2 Сервис форматирования данных

```typescript
@Injectable()
export class LocationsService {
  async formatMobilizResponse(vehicle: Vehicle): Promise<VehicleLocation> {
    const location = await this.getLatestLocation(vehicle.mu_id);
    const company = await this.companiesService.findById(vehicle.company_id);
    const fleet = await this.fleetsService.findById(vehicle.fleet_id);
    const group = await this.groupsService.findById(vehicle.group_id);

    return {
      companyId: company.id,
      companyName: company.name,
      fleetId: fleet.id,
      fleetName: fleet.name,
      groupId: group.id,
      groupName: group.name,
      muId: vehicle.mu_id,
      networkId: vehicle.network_id,
      plate: vehicle.plate,
      speed: location.speed,
      sea: null,
      country: null,
      city: location.city,
      town: location.town,
      quarter: location.quarter,
      way: location.way,
      gpsDataCounter: 0,
      longitude: location.longitude,
      latitude: location.latitude,
      altitude: location.altitude,
      operationMode: null,
      emergencyMode: 'I',
      engine: location.engine_status,
      ignition: location.ignition_status,
      // ... остальные поля по спецификации Mobiliz
      batteryLevel: location.battery_level,
      dataTime: location.data_time.toISOString(),
      gpsTime: location.gps_time.toISOString(),
      state: location.state,
    };
  }
}
```

### 4.3 Throttling Service (Rate Limiting)

```typescript
@Injectable()
export class ThrottleQueueService implements OnModuleInit {
  private queues = new Map<string, ApiRequest[]>();

  constructor(
    @Inject('DEFAULT_SECONDS_PER_REQUEST') 
    private readonly defaultSecondsPerRequest: number,
  ) {}

  onModuleInit() {
    // Запуск обработчика очереди для каждой компании
    interval(this.defaultSecondsPerRequest * 1000).subscribe(() => {
      for (const [companyId, queue] of this.queues.entries()) {
        const req = queue.shift();
        if (req) {
          req.handler()
            .then(req.resolve)
            .catch(req.reject);
        }
      }
    });
  }

  public enqueue<T>(
    companyId: string, 
    handler: () => Promise<T>,
  ): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      if (!this.queues.has(companyId)) {
        this.queues.set(companyId, []);
      }
      
      this.queues.get(companyId)!.push({ handler, resolve, reject });
    });
  }
}
```

## 5. Конфигурация и развертывание

### 5.1 Environment Variables
```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/iot_scooter_api
REDIS_URL=redis://localhost:6379

# IoT Gateway
IOT_GATEWAY_BASE_URL=http://localhost:3001
IOT_GATEWAY_API_KEY=your-api-key

# Security
JWT_SECRET=your-jwt-secret
API_TOKEN_ENCRYPTION_KEY=your-encryption-key

# Rate Limiting
DEFAULT_SECONDS_PER_REQUEST=1

# Logging
LOG_LEVEL=debug
```

### 5.2 Docker Configuration
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["node", "dist/main.js"]
```

### 5.3 Swagger Configuration
```typescript
const config = new DocumentBuilder()
  .setTitle('IoT Scooter API')
  .setDescription('API service compatible with Mobiliz for scooter fleet management')
  .setVersion('1.0')
  .addApiKey({ type: 'apiKey', name: 'Mobiliz-Token', in: 'header' }, 'mobiliz-token')
  .addServer('https://your-domain.com', 'Production')
  .addServer('http://localhost:3000', 'Development')
  .build();
```

## 6. Тестирование

### 6.1 Unit Tests
- Тестирование всех service методов
- Мокирование IoT Gateway взаимодействия
- Валидация форматирования данных

### 6.2 Integration Tests
- End-to-end тестирование API endpoints
- Тестирование совместимости с Mobiliz format
- Проверка авторизации и rate limiting

### 6.3 Load Testing
- Тестирование производительности под нагрузкой
- Проверка throttling механизмов
- Мониторинг потребления ресурсов

## 7. Миграция и развертывание

### 7.1 План миграции
1. **Подготовка данных**: Экспорт существующих скутеров из Mobiliz
2. **Настройка инфраструктуры**: Развертывание IoT Scooter API + IoT Gateway
3. **Импорт данных**: Создание компаний, флотов, групп и скутеров
4. **Тестирование**: Параллельное тестирование с текущей системой
5. **Переключение**: Изменение базового URL в Lavanta Ride backend
6. **Мониторинг**: Контроль работы новой системы

### 7.2 Rollback Plan
- Возможность быстрого переключения обратно на Mobiliz
- Резервные копии всех данных
- Monitoring и alerting для раннего обнаружения проблем

## 8. Мониторинг и поддержка

### 8.1 Metrics
- API response times
- Success/error rates  
- IoT Gateway connectivity
- Database performance
- Rate limiting statistics

### 8.2 Logging
- Все API вызовы с параметрами
- IoT Gateway interactions
- Ошибки и исключения
- Performance metrics

### 8.3 Alerting
- API downtime
- High error rates
- IoT Gateway connection failures
- Database connection issues

## 9. Roadmap развития

### Phase 1 (MVP)
- Основные API endpoints (car-controls, locations, distance)
- Базовое управление компаниями и скутерами
- Интеграция с IoT Gateway

### Phase 2 (Extended)
- Расширенная аналитика и отчеты
- WebSocket для real-time updates
- Advanced monitoring и dashboards

### Phase 3 (Advanced)
- Machine Learning для прогнозирования
- Advanced IoT features
- Mobile applications

---

## Заключение

Данное техническое задание описывает создание полностью совместимого с Mobiliz API сервиса для управления IoT датчиками скутеров. Основная цель - обеспечить независимость от внешнего провайдера при сохранении полной совместимости с существующим кодом Lavanta Ride.

Ключевые преимущества решения:
- **Zero-downtime migration**: Простое переключение через изменение URL
- **Full API compatibility**: Точное соответствие Mobiliz API
- **Scalable architecture**: Готовность к росту парка скутеров
- **Comprehensive documentation**: Полная Swagger документация
- **Modern tech stack**: NestJS, PostgreSQL, TypeScript