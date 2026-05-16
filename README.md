# Pundak

E-commerce app bertema **aksesori handcraft Indonesia** yang terinspirasi dari PALA Nusantara. Dibangun sebagai full-stack web application dengan fitur wishlist dan autentikasi.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: MongoDB Atlas
- **Styling**: Tailwind CSS v4
- **Auth**: JWT + HTTP-only Cookies
- **Validation**: Zod
- **Notifications**: SweetAlert2
- **Infinite Scroll**: react-infinite-scroll-component

## Fitur

- 🔐 Register & Login dengan JWT authentication
- 🛍️ Browse produk dengan search (debounced) + infinite scroll
- 💝 Wishlist produk (add & remove)
- 📱 Responsive design
- 🔒 Protected routes via Next.js Proxy

## Setup Project

```bash
# Install dependencies
npm install

# Setup environment variables
# Buat file .env dan isi:
MONGODB_URI="your_mongodb_connection_string"
JWT_SECRET="your_secret_key"

# Run development server
npm run dev
```

---

# API Documentation

Base URL: `http://localhost:3000`

## Authentication

### Register

`POST /api/register`

**Request Body:**

```json
{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "12345"
}
```

**Validation:**

- `name` — string, required
- `username` — string, required, unique
- `email` — string, required, unique, format email
- `password` — string, required, min 5 karakter

**Success Response (200):**

```json
{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "$2b$10$..."
}
```

**Error Response (400):**

```json
{
  "message": "Email already exists"
}
```

---

### Login

`POST /api/login`

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "12345"
}
```

**Success Response (200):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Token juga di-set sebagai cookie dengan nama `Authorization`.

**Error Response (401):**

```json
{
  "message": "Invalid email or password"
}
```

---

### Logout

`DELETE /api/logout`

Menghapus cookie `Authorization`.

**Success Response (200):**

```json
{
  "message": "Logged out"
}
```

---

## Products

### Get All Products

`GET /api/products`

**Query Parameters:**

- `search` (optional) — filter produk berdasarkan nama
- `page` (optional, default `1`) — pagination (8 produk per halaman)

**Examples:**

```
GET /api/products
GET /api/products?search=pala
GET /api/products?page=2
GET /api/products?search=charm&page=1
```

**Success Response (200):**

```json
[
  {
    "_id": "664abc...",
    "name": "PALA Charm Maple",
    "slug": "pala-charm-maple",
    "description": "...",
    "excerpt": "...",
    "price": 350000,
    "tags": ["Accessories"],
    "thumbnail": "https://...",
    "images": ["https://..."],
    "createdAt": "2026-05-11T...",
    "updatedAt": "2026-05-11T..."
  }
]
```

---

### Get Product by Slug

`GET /api/products/:slug`

**Example:**

```
GET /api/products/pala-charm-maple
```

**Success Response (200):**

```json
{
  "_id": "664abc...",
  "name": "PALA Charm Maple",
  "slug": "pala-charm-maple",
  "description": "...",
  "price": 350000,
  "tags": ["Accessories"],
  "thumbnail": "https://...",
  "images": ["https://..."]
}
```

**Error Response (404):**

```json
{
  "message": "Product not found"
}
```

---

## Wishlist

⚠️ **Semua endpoint wishlist butuh autentikasi.** Cookie `Authorization` harus ada.

### Get Wishlist

`GET /api/wishlist`

Mengembalikan wishlist milik user yang login (dengan product detail via `$lookup`).

**Success Response (200):**

```json
[
  {
    "_id": "664wishlist...",
    "userId": "664user...",
    "productId": "664product...",
    "product": {
      "_id": "664product...",
      "name": "PALA Charm Maple",
      "slug": "pala-charm-maple",
      "price": 350000,
      "thumbnail": "https://...",
      "tags": ["Accessories"]
    }
  }
]
```

**Error Response (401):**

```json
{
  "message": "Please login first"
}
```

---

### Add to Wishlist

`POST /api/wishlist`

**Request Body:**

```json
{
  "productId": "664product..."
}
```

`productId` harus berupa MongoDB ObjectId string yang valid.

**Success Response (200):**

```json
{
  "acknowledged": true,
  "insertedId": "664wishlist..."
}
```

**Error Response (401):**

```json
{
  "message": "Please login first"
}
```

---

### Remove from Wishlist

`DELETE /api/wishlist/:id`

`:id` adalah `_id` dari item wishlist (bukan productId atau userId).

**Example:**

```
DELETE /api/wishlist/664wishlist123
```

**Success Response (200):**

```json
{
  "message": "Wishlist item removed successfully"
}
```

**Error Response (404):**

```json
{
  "message": "Wishlist item not found"
}
```

**Error Response (401):**

```json
{
  "message": "Please login first"
}
```

---

## Error Format

Semua error response mengikuti format:

```json
{
  "message": "Error description"
}
```

Status code yang dipakai:

- `400` — Bad Request (validasi gagal, data duplikat)
- `401` — Unauthorized (belum login atau token invalid)
- `404` — Not Found
- `500` — Internal Server Error

---

## Project Structure

```
pundak/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (home)/page.tsx          → /
│   ├── products/
│   │   ├── page.tsx              → /products
│   │   └── [slug]/page.tsx       → /products/:slug
│   ├── wishlist/page.tsx         → /wishlist
│   ├── api/
│   │   ├── register/route.ts
│   │   ├── login/route.ts
│   │   ├── logout/route.ts
│   │   ├── products/
│   │   │   ├── route.ts
│   │   │   └── [slug]/route.ts
│   │   └── wishlist/
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   └── layout.tsx
├── components/                   → UI components
├── db/
│   ├── config/mongodb.ts         → MongoDB connection
│   └── models/                   → Data models
├── helpers/
│   └── errorHandler.ts           → Centralized error handler
├── types/index.ts                → TypeScript types
├── data/palaDB.json              → Seed data
└── proxy.ts                      → Next.js middleware (auth)
```
