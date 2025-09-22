<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->
# 🚀 SDE Intern Assessment – Nest.js & PostgreSQL API

This project is a **production-ready RESTful API** built with [Nest.js](https://nestjs.com/) for the **SDE Intern (Backend) Assessment**.  
It demonstrates strong backend engineering practices including **secure authentication, async processing, database integration, and full containerization**.

---

## 📖 Features & Assignment Checklist

### ✅ Core Requirements
| Feature | Implementation | Status |
|---------|----------------|--------|
| **Nest.js API w/ PostgreSQL** | API built with Nest.js and PostgreSQL database | ✅ |
| **Full CRUD Endpoints** | `ProductsController` with Create, Read, Update, Delete | ✅ |
| **TypeORM Integration** | Entities (`Product`, `User`) managed with TypeORM | ✅ |
| **Validation & Error Handling** | DTOs + `class-validator` + global `ValidationPipe` | ✅ |
| **JWT Authentication** | Passport.js + JWT strategy for protected routes | ✅ |
| **Git & GitHub** | Project version-controlled and hosted on GitHub | ✅ |
| **Clean, Documented Code** | Modular structure with JSDoc comments | ✅ |

---

### 🌟 Advanced Features (Above & Beyond)
| Feature | Implementation | Status |
|---------|----------------|--------|
| 🚀 **Asynchronous Jobs** | Redis + Bull queue for background tasks (e.g., sending welcome emails) | ✅ |
| 📚 **Interactive API Docs** | Swagger (OpenAPI) auto-generated docs | ✅ |
| 📦 **Full Containerization** | Docker + Docker Compose (API, PostgreSQL, Redis) | ✅ |

---

## 🏛️ System Architecture

**Synchronous Flow**
Client ➡️ Nest.js API ➡️ Auth Guard (JWT) ➡️ Controller ➡️ Service ➡️ TypeORM ➡️ PostgreSQL

**Asynchronous Flow**

Auth Service ➡️ Mail Service ➡️ Redis Queue ➡️ Worker ➡️ Mail Processor


---

## 🚀 Getting Started

### 🔧 Prerequisites
- [Docker & Docker Compose](https://www.docker.com/products/docker-desktop)  
- API client: [Postman](https://www.postman.com/) or `curl`

---

### ⚡ Installation & Setup

1️⃣ Clone the repository
```bash
git clone https://github.com/Praveen952k4/SDE_Intern_assignment.git
cd sde_intern_assignment
```
2️⃣ Configure environment
```
cp .env.example .env
```

(No changes required for Docker setup)

3️⃣ Build and run with Docker Compose
```
docker-compose up --build
```

✅ This will:

Build the Nest.js API

Start PostgreSQL & Redis containers

Connect all services via Docker network

📌 API available at: http://localhost:3000

📌 Swagger Docs: http://localhost:3000/api


## 🛠️ API Usage & Endpoints

### 🔑 Authentication
| Method | Endpoint        | Description          |
|--------|-----------------|----------------------|
| POST   | `/auth/register`| Register a new user  |
| POST   | `/auth/login`   | Log in to get JWT    |

### 📦 Products (Protected by JWT)
| Method | Endpoint            | Description        |
|--------|---------------------|--------------------|
| POST   | `/products`         | Create a new product |
| GET    | `/products`         | Get all products   |
| GET    | `/products/:id`     | Get product by ID  |
| PATCH  | `/products/:id`     | Update product     |
| DELETE | `/products/:id`     | Delete product     |



### 🖥️ Example Workflow (via curl)

1️⃣ Register a new user
```
curl --location --request POST 'http://localhost:3000/auth/register' \
--header 'Content-Type: application/json' \
--data-raw '{
  "email": "testuser@example.com",
  "password": "Password123!"
}'
```

2️⃣ Login to get JWT
```
curl --location --request POST 'http://localhost:3000/auth/login' \
--header 'Content-Type: application/json' \
--data-raw '{
  "email": "testuser@example.com",
  "password": "Password123!"
}'
```

3️⃣ Create a Product (Protected)
```
curl --location --request POST 'http://localhost:3000/products' \
--header 'Authorization: Bearer <YOUR_JWT_TOKEN>' \
--header 'Content-Type: application/json' \
--data-raw '{
  "name": "Wireless Mechanical Keyboard",
  "description": "75% layout keyboard with hot-swappable switches and RGB",
  "price": 89.99,
  "stock": 150
}'

```
4️⃣ Get Product by ID
```
curl --location --request GET 'http://localhost:3000/products/<YOUR_PRODUCT_ID>' \
--header 'Authorization: Bearer <YOUR_JWT_TOKEN>'
```

5️⃣ Update Product
```
curl --location --request PATCH 'http://localhost:3000/products/<YOUR_PRODUCT_ID>' \
--header 'Authorization: Bearer <YOUR_JWT_TOKEN>' \
--header 'Content-Type: application/json' \
--data-raw '{
  "price": 84.50
}'

```
6️⃣ Delete Product
```
curl --location --request DELETE 'http://localhost:3000/products/<YOUR_PRODUCT_ID>' \
--header 'Authorization: Bearer <YOUR_JWT_TOKEN>'
```


### 🧪 Running Tests

Run tests without Docker:
```
# Install dependencies
npm install

# Run Jest test suite
npm run test

```

### 📊 Database Schema
product Table

```

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE "product" (
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "price" NUMERIC(10, 2) NOT NULL,
    "stock" INTEGER DEFAULT 0,
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

```


### TypeORM Entity Mapping

@PrimaryGeneratedColumn('uuid') → id UUID PRIMARY KEY

@Column({ type: 'varchar' }) → name VARCHAR(255)

@Column({ type: 'decimal' }) → price NUMERIC(10, 2)

@CreateDateColumn() → created_at TIMESTAMP

@UpdateDateColumn() → updated_at TIMESTAMP




### 🏆 Highlights

Clean, modular Nest.js architecture

Secure JWT authentication system

Async job processing with Redis + Bull

Swagger API docs out of the box

Fully Dockerized setup for easy deployment




### 👨‍💻 Author

Praveen – Backend Developer (SDE Intern Assessment)
📌 GitHub: [Praveen952k4](https://github.com/Praveen952k4)




