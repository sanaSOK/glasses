# Enterprise Eyewear Management Clean Architecture

This repository has been structured following **Clean Architecture principles** for scalable enterprise software. Both the **Backend (NestJS)** and **Frontend (Vue 3 + Vite)** are divided into domain-driven modules, clear abstraction layers, strict TypeScript typing, and decoupled components.

---

## 🏗️ Architecture Overview

```mermaid
graph TD
    subgraph Frontend ["Vue 3 + Vite Client App (`stores glasses`)"]
        UI[Views & Components] --> Composables[Domain Composables]
        Composables --> API[API Services Layer (`src/api/`)]
        API --> FetchClient[HTTP Client Interceptor (`client.ts`)]
        Types[Domain Types (`src/types/`)] .-> UI
        Types .-> Composables
        Types .-> API
    end

    subgraph Backend ["NestJS Backend (`Backend/glasses-backend`)"]
        Controllers[Domain Controllers (`src/modules/*/`)] --> Services[Business Services]
        Services --> DB[(TypeORM Entities / Database)]
        Filters[Global Exception Filter] .-> Controllers
        Interceptors[Transform Interceptor] .-> Controllers
        Guard[Auth & Roles Guard] .-> Controllers
    end

    FetchClient -->|REST API Calls (`/api/...`)| Controllers
```

---

## 📁 Backend Architecture (`Backend/glasses-backend`)

The backend follows a **Domain-Driven Modular NestJS Design** with strict Separation of Concerns:

```
glasses-backend/
├── src/
│   ├── common/                        # Cross-cutting infrastructure & shared logic
│   │   ├── decorators/                # Custom NestJS decorators (@Roles, @CurrentUser)
│   │   ├── dto/                       # Global DTOs (ApiResponseDto, PaginationQueryDto)
│   │   ├── filters/                   # Exception handling (HttpExceptionFilter)
│   │   ├── interceptors/             # Response envelope wrappers (TransformInterceptor)
│   │   └── interfaces/                # Common TypeScript interfaces (ApiResponse<T>, PaginatedResult<T>)
│   ├── modules/                       # Domain Modules (Bounded Contexts)
│   │   ├── analytics/                 # Business Analytics & KPI metrics
│   │   │   ├── analytics.controller.ts
│   │   │   ├── analytics.module.ts
│   │   │   └── analytics.service.ts
│   │   ├── auth/                      # Authentication & RBAC
│   │   │   ├── dto/                   # Auth DTOs (LoginDto, RegisterDto)
│   │   │   ├── entities/              # User entity definitions
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.module.ts
│   │   │   └── auth.service.ts
│   │   ├── frames/                    # Eyewear Catalog & Stock management
│   │   │   ├── dto/                   # CreateFrameDto, UpdateFrameDto
│   │   │   ├── entities/              # FrameItem entity definitions
│   │   │   ├── frames.controller.ts
│   │   │   ├── frames.module.ts
│   │   │   └── frames.service.ts
│   │   ├── orders/                    # Optical Prescription Orders & Pipeline
│   │   │   ├── dto/                   # CreateOrderDto, UpdateStageDto
│   │   │   ├── entities/              # PrescriptionOrder entity definitions
│   │   │   ├── orders.controller.ts
│   │   │   ├── orders.module.ts
│   │   │   └── orders.service.ts
│   │   ├── stores/                    # Multi-store system management (System A / System B)
│   │   │   ├── stores.controller.ts
│   │   │   ├── stores.module.ts
│   │   │   └── stores.service.ts
│   │   └── transfers/                 # Cross-store inventory transfers & rebalancing
│   │       ├── dto/                   # PerformTransferDto
│   │       ├── entities/              # CrossStoreTransfer entity
│   │       ├── transfers.controller.ts
│   │       ├── transfers.module.ts
│   │       └── transfers.service.ts
│   ├── app.module.ts                  # Root NestJS Module importing domain modules
│   └── main.ts                        # Application bootstrap, validation pipes, global filters
```

### Key Features of Backend Refactoring:
- **Global Response Envelope**: All API endpoints return a standardized payload `{ success, data, message, timestamp }` via `TransformInterceptor`.
- **Global Exception Filter**: Unhandled exceptions and HTTP errors are formatted cleanly via `HttpExceptionFilter`.
- **DTO Validation**: Strict runtime validation of HTTP bodies using NestJS `ValidationPipe` and `class-validator`.
- **In-Memory Fallback Seeding**: Gracefully falls back to mock memory repositories if MySQL is offline.

---

## 💻 Frontend Architecture (`stores glasses`)

The Vue 3 frontend application is organized into **domain type definitions**, an **abstracted API HTTP client**, **composable hooks**, and **domain-categorized UI components**:

```
stores glasses/
├── src/
│   ├── api/                           # API Abstraction & Data Fetching Layer
│   │   ├── client.ts                  # Fetch API Wrapper (Interceptors, Auth headers, Error parsing)
│   │   ├── auth.api.ts                # Auth API endpoints (login, register, getUsers)
│   │   ├── frames.api.ts              # Catalog API endpoints (getFrames, createFrame, updateStock)
│   │   ├── orders.api.ts              # Orders API endpoints (getOrders, createOrder, updateStage)
│   │   ├── stores.api.ts              # Store metrics API endpoints
│   │   ├── transfers.api.ts           # Logistics transfer API endpoints
│   │   ├── analytics.api.ts           # Analytics API endpoints
│   │   └── index.ts                   # Unified API export
│   ├── types/                         # Modular Domain TypeScript Definitions
│   │   ├── auth.ts                    # User, Role, AuthState
│   │   ├── frame.ts                   # FrameItem, FrameMaterial, FrameRim, FrameStyle
│   │   ├── order.ts                   # PrescriptionOrder, PrescriptionDetails, OrderStage
│   │   ├── store.ts                   # SystemStore, StoreMetrics
│   │   ├── transfer.ts                # CrossStoreTransfer
│   │   ├── toast.ts                   # ToastMessage
│   │   ├── index.ts                   # Centralized type re-exports
│   │   └── glasses.ts                 # Legacy facade re-export (100% Backwards Compatibility)
│   ├── composables/                   # State Management & Custom Hooks
│   │   ├── useAuth.ts                 # Auth state management hook
│   │   ├── useToast.ts                # Notification toast hook
│   │   └── useGlassesSystem.ts        # Primary Enterprise state composable (Reactive store)
│   ├── components/                    # Domain-Grouped UI Components
│   │   ├── common/                    # Shared UI utilities (HeaderNav, SidebarNav, MetricsOverview, Icon)
│   │   ├── auth/                      # Authentication components (LoginModal)
│   │   ├── frames/                    # Eyewear components (InventoryManager, FrameConfigurator, NewFrameModal)
│   │   ├── orders/                    # Order pipeline components (PrescriptionOrders, NewOrderModal)
│   │   ├── stores/                    # Store management components (AdminProfiles, CrossStoreTransferModal)
│   │   └── analytics/                 # Visual Analytics charts (AnalyticsCharts)
│   ├── views/                         # Main Page Views
│   │   ├── PublicWebsiteView.vue      # Customer-facing storefront
│   │   ├── SystemAView.vue            # System A (Luxury Store) Portal
│   │   ├── SystemBView.vue            # System B (Express Store) Portal
│   │   └── MasterView.vue             # Unified Executive Master Suite
│   ├── router/                        # Lightweight Client-Side Router
│   ├── assets/                        # Design System tokens & CSS styling
│   └── App.vue                        # Root Application Component
```

### Key Features of Frontend Refactoring:
- **API Client Layer (`src/api/`)**: Centralized HTTP client wrapping fetch calls with request authorization headers, status checks, and data unwrapping.
- **Categorized Components (`src/components/`)**: Organized into `common/`, `auth/`, `frames/`, `orders/`, `stores/`, and `analytics/`.
- **100% Backwards Compatibility**: Legacy imports (e.g. `src/types/glasses.ts` and root `src/components/*.vue`) act as facade re-exports, guaranteeing zero breakage for existing code.

---

## 🛠️ Verification & Building

### Backend (`Backend/glasses-backend`)
```bash
npm run start:dev   # Start dev server with hot-reload
npm run build       # Build production NestJS bundle
```

### Frontend (`stores glasses`)
```bash
npm run dev         # Start Vite dev server
npm run build       # Type check & build production Vue app
```
