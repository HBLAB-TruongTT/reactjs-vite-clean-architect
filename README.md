# Vite React Template - Clean Architecture

A production-ready React + TypeScript + Vite template with Clean Architecture, complete authentication, state management, and modern UI components.

## ✨ Features

- ⚡️ **Vite 7** - Lightning-fast HMR and optimized builds
- ⚛️ **React 19** - Latest React with Compiler enabled
- 📘 **TypeScript 5.9** - Strict type checking with verbatimModuleSyntax
- 🏗️ **Clean Architecture** - Well-organized, scalable code structure
- 🎨 **Tailwind CSS 4** - Utility-first styling with latest features
- 🎯 **shadcn/ui** - Beautiful, accessible components
- 🔐 **Complete Auth Flow** - Login, logout, token refresh with request queuing
- 🗂️ **State Management** - Custom store pattern (no Context API overhead)
- 🔄 **React Query** - Server state management with caching
- 🌐 **Axios** - HTTP client with interceptors and auto token refresh
- 🛣️ **React Router 7** - Client-side routing with protected routes
- 📝 **React Hook Form** - Performant form validation
- ✅ **Zod** - Runtime type validation for forms and environment
- 🎭 **Prettier** - Code formatting
- 🔍 **ESLint** - Code quality and consistency

## 🏗️ Architecture

This project follows **Clean Architecture** principles with clear layer separation:

```
src/
├── domain/                    # Enterprise Business Rules
│   ├── entities/             # Core business entities
│   │   └── User.ts
│   └── repositories/         # Repository interfaces (contracts)
│       ├── IAuthRepository.ts
│       └── IUserRepository.ts
│
├── application/              # Application Business Rules
│   ├── dtos/                # Data Transfer Objects
│   │   ├── AuthDTO.ts
│   │   └── UserDTO.ts
│   ├── store/               # State management (Custom store pattern)
│   │   ├── createStore.ts   # Store factory
│   │   └── slices/          # Store slices
│   │       ├── authStore.ts
│   │       └── themeStore.ts
│   └── use-cases/           # Business logic orchestration
│       ├── LoginUseCase.ts
│       ├── LogoutUseCase.ts
│       └── GetCurrentUserUseCase.ts
│
├── infrastructure/           # Frameworks & Drivers
│   ├── config/
│   │   └── queryClient.ts   # React Query configuration
│   ├── http/                # HTTP layer
│   │   ├── HttpClient.ts    # Axios wrapper with interceptors
│   │   └── authHttpService.ts # Domain-specific API calls
│   ├── repositories/        # Repository implementations
│   │   ├── ApiAuthRepository.ts
│   │   ├── ApiUserRepository.ts
│   │   ├── InMemoryUserRepository.ts
│   │   └── MockAuthRepository.ts
│   └── services/
│       └── LocalStorageService.ts
│
├── presentation/             # Interface Adapters (UI Layer)
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   └── label.tsx
│   │   ├── Dashboard/
│   │   ├── LoginForm/
│   │   └── RegisterForm/
│   ├── hooks/              # Custom React hooks
│   │   └── useAuth.ts     # Unified auth hook (React Query + Store)
│   ├── pages/              # Page components
│   │   ├── Home/
│   │   ├── Login/
│   │   └── Dashboard/
│   ├── routes/             # Routing configuration
│   │   ├── index.tsx       # Router setup
│   │   ├── ProtectedRoute.tsx
│   │   └── PublicRoute.tsx
│   └── App.tsx
│
└── shared/                  # Cross-cutting concerns
    ├── constants/
    ├── schemas/
    │   └── formSchemas.ts  # Zod validation schemas
    ├── types/
    └── utils/              # Utility functions
        ├── cn.utils.ts     # shadcn cn helper
        ├── date.utils.ts
        ├── validation.utils.ts
        └── function.utils.ts
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
npm install
```

### Environment Setup

Create a `.env` file in the root:

```env
VITE_API_URL=https://api.example.com
VITE_API_TIMEOUT=30000
NODE_ENV=development
```

The template includes automatic environment validation using Zod.

### Development

```bash
npm run dev
```

Visit `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Code Formatting

```bash
npm run format
```

### Linting

```bash
npm run lint
```

## 🎯 Architecture Layers

### Domain Layer (Innermost)
- Pure TypeScript business logic
- Repository interfaces (ports)
- Domain entities with core rules
- **No dependencies** on frameworks or outer layers

### Application Layer
- Use cases orchestrate business logic
- DTOs for data transfer between layers
- Custom store pattern for client state
- Depends **only** on domain layer

### Infrastructure Layer
- Implements domain repository interfaces
- HTTP client with Axios (interceptors, token refresh)
- External service integrations
- LocalStorage, API calls, etc.

### Presentation Layer (Outermost)
- React components with Tailwind + shadcn/ui
- Custom hooks combining React Query + Store
- Pages and routing with protected routes
- Depends on application use cases

### Shared Layer
- Cross-layer utilities and constants
- Zod schemas for validation
- Type definitions
- Pure functions

## 🔐 Authentication Flow

The template includes a complete authentication system:

1. **Login** - User submits credentials via `LoginForm`
2. **Token Storage** - JWT stored in localStorage via `LocalStorageService`
3. **Auto Refresh** - Axios interceptor handles 401 errors and refreshes tokens
4. **Request Queuing** - Failed requests retry after token refresh
5. **Protected Routes** - `ProtectedRoute` guards authenticated pages
6. **Public Routes** - `PublicRoute` redirects authenticated users away from login
7. **State Sync** - Auth state managed via custom store + React Query

### Demo Credentials

```
Admin: admin@example.com / admin123
User: user@example.com / user123
```

## 🗂️ State Management

Uses a **custom store pattern** (not Context API) for optimal performance:

```typescript
// Creating a store
import { createStore } from '@/application/store/createStore';

interface CounterState {
  count: number;
}

const counterStore = createStore<CounterState>({ count: 0 });

export const useCounterStore = counterStore.useStore;

export const counterActions = {
  increment: () => counterStore.setState(s => ({ count: s.count + 1 })),
  decrement: () => counterStore.setState(s => ({ count: s.count - 1 })),
};
```

**Benefits:**
- No Context API re-render issues
- Simple subscription-based updates
- Easy to test and debug
- TypeScript-first design

## 📝 Adding New Features

### Example: Adding a Product Feature

#### 1. Create Domain Entity

```typescript
// src/domain/entities/Product.ts
export class Product {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly price: number,
    public readonly stock: number
  ) {}

  isAvailable(): boolean {
    return this.stock > 0;
  }
}
```

#### 2. Define Repository Interface

```typescript
// src/domain/repositories/IProductRepository.ts
import type { Product } from '@/domain/entities/Product';

export interface IProductRepository {
  findById(id: string): Promise<Product | null>;
  findAll(): Promise<Product[]>;
  create(product: Product): Promise<Product>;
}
```

#### 3. Create DTOs

```typescript
// src/application/dtos/ProductDTO.ts
export interface ProductDTO {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export interface CreateProductDTO {
  name: string;
  price: number;
  stock: number;
}
```

#### 4. Create Use Case

```typescript
// src/application/use-cases/GetProductUseCase.ts
import type { IProductRepository } from '@/domain/repositories/IProductRepository';
import type { ProductDTO } from '@/application/dtos/ProductDTO';

export class GetProductUseCase {
  constructor(private productRepo: IProductRepository) {}

  async execute(id: string): Promise<ProductDTO | null> {
    const product = await this.productRepo.findById(id);
    
    if (!product) return null;

    return {
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
    };
  }
}
```

#### 5. Create HTTP Service

```typescript
// src/infrastructure/http/productHttpService.ts
import { httpClient } from './HttpClient';
import type { ProductDTO } from '@/application/dtos/ProductDTO';

export const productHttpService = {
  getProduct: (id: string) => 
    httpClient.get<ProductDTO>(`/products/${id}`),
  
  getAllProducts: () => 
    httpClient.get<ProductDTO[]>('/products'),
  
  createProduct: (data: CreateProductDTO) =>
    httpClient.post<ProductDTO>('/products', data),
};
```

#### 6. Implement Repository

```typescript
// src/infrastructure/repositories/ApiProductRepository.ts
import type { IProductRepository } from '@/domain/repositories/IProductRepository';
import { Product } from '@/domain/entities/Product';
import { productHttpService } from '@/infrastructure/http/productHttpService';

export class ApiProductRepository implements IProductRepository {
  async findById(id: string): Promise<Product | null> {
    try {
      const response = await productHttpService.getProduct(id);
      const dto = response.data;
      
      return new Product(dto.id, dto.name, dto.price, dto.stock);
    } catch {
      return null;
    }
  }

  async findAll(): Promise<Product[]> {
    const response = await productHttpService.getAllProducts();
    return response.data.map(dto => 
      new Product(dto.id, dto.name, dto.price, dto.stock)
    );
  }

  async create(product: Product): Promise<Product> {
    const response = await productHttpService.createProduct({
      name: product.name,
      price: product.price,
      stock: product.stock,
    });
    const dto = response.data;
    
    return new Product(dto.id, dto.name, dto.price, dto.stock);
  }
}
```

#### 7. Create React Query Hook

```typescript
// src/presentation/hooks/useProduct.ts
import { useQuery } from '@tanstack/react-query';
import { GetProductUseCase } from '@/application/use-cases/GetProductUseCase';
import { ApiProductRepository } from '@/infrastructure/repositories/ApiProductRepository';

const productRepo = new ApiProductRepository();
const getProductUseCase = new GetProductUseCase(productRepo);

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductUseCase.execute(id),
    enabled: !!id,
  });
};
```

#### 8. Create UI Component

```typescript
// src/presentation/components/ProductCard/ProductCard.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { Button } from '@/presentation/components/ui/button';
import type { ProductDTO } from '@/application/dtos/ProductDTO';

interface ProductCardProps {
  product: ProductDTO;
  onAddToCart: (id: string) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-2xl font-bold">${product.price}</p>
        <p className="text-muted-foreground">
          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
        </p>
        <Button 
          onClick={() => onAddToCart(product.id)}
          disabled={product.stock === 0}
          className="w-full"
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};
```

#### 9. Use in Page

```typescript
// src/presentation/pages/Product/ProductPage.tsx
import { useParams } from 'react-router-dom';
import { useProduct } from '@/presentation/hooks/useProduct';
import { ProductCard } from '@/presentation/components/ProductCard';

export const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, error } = useProduct(id!);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading product</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div className="container mx-auto p-4">
      <ProductCard 
        product={product}
        onAddToCart={(id) => console.log('Add to cart:', id)}
      />
    </div>
  );
};
```

## 🎨 UI Components with shadcn/ui

Add new components:

```bash
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add toast
```

Components are automatically configured to work with your Clean Architecture structure.

## 🧪 Benefits

- ✅ **Testable** - Each layer tested independently
- ✅ **Maintainable** - Clear boundaries between layers
- ✅ **Scalable** - Easy to add features without breaking existing code
- ✅ **Independent** - Business logic decoupled from frameworks
- ✅ **Flexible** - Swap implementations (API ↔ Mock ↔ LocalStorage)
- ✅ **Type-Safe** - Full TypeScript coverage with strict mode
- ✅ **Production-Ready** - Complete auth, routing, forms, validation

## 📚 Learn More

- [Clean Architecture by Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [React 19 Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TanStack Query](https://tanstack.com/query)
- [shadcn/ui](https://ui.shadcn.com)
- [React Router](https://reactrouter.com)
- [React Hook Form](https://react-hook-form.com)
- [Zod](https://zod.dev)

## 📄 License

MIT
