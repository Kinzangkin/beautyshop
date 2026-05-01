# 🏗️ Plan: Rebuild LUXE BEAUTÉ — Next.js + Supabase + Auth.js

## 🎯 Tujuan

Membangun ulang aplikasi e-commerce kosmetik **LUXE BEAUTÉ** dari nol menggunakan stack modern. Fitur dan alur bisnis tetap sama, namun dengan arsitektur yang lebih aman, scalable, dan maintainable.

---

## 🧰 Tech Stack

| Layer | Teknologi |
|---|---|
| **Framework** | Next.js  |
| **Database** | Supabase (PostgreSQL) |
| **DB Client** | Supabase JS (`@supabase/supabase-js`) |
| **Auth** | Auth.js v5 (NextAuth) |
| **Styling** | Tailwind CSS v4 |
| **UI Components** | shadcn/ui |
| **File Storage** | Supabase Storage |
| **Email** | Resend (notifikasi pembayaran) |
| **Form Validation** | Zod + React Hook Form |
| **State** | Zustand (cart state) |
| **Package Manager** | pnpm |
| **Language** | TypeScript |

---

## 📁 Struktur Folder

```
luxe-beaute/
├── app/
│   ├── (auth)/                    # Route group: halaman autentikasi
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   │
│   ├── (user)/                    # Route group: sisi pelanggan
│   │   ├── layout.tsx             # Layout dengan Navbar user
│   │   ├── page.tsx               # Landing page / Hero
│   │   ├── products/
│   │   │   └── page.tsx           # Katalog produk + filter + search
│   │   ├── cart/
│   │   │   └── page.tsx           # Keranjang belanja
│   │   ├── checkout/
│   │   │   └── page.tsx           # Checkout form
│   │   ├── orders/
│   │   │   ├── page.tsx           # Daftar pesanan aktif
│   │   │   ├── history/
│   │   │   │   └── page.tsx       # Riwayat pesanan
│   │   │   └── [id]/
│   │   │       └── page.tsx       # Detail pesanan user
│   │   └── dashboard/
│   │       └── page.tsx           # Dashboard user (welcome)
│   │
│   ├── admin/                     # Panel admin (protected)
│   │   ├── layout.tsx             # Layout dengan Sidebar admin
│   │   ├── page.tsx               # Dashboard admin (statistik)
│   │   ├── products/
│   │   │   ├── page.tsx           # Daftar produk
│   │   │   ├── new/
│   │   │   │   └── page.tsx       # Tambah produk
│   │   │   └── [id]/
│   │   │       └── edit/
│   │   │           └── page.tsx   # Edit produk
│   │   ├── categories/
│   │   │   ├── page.tsx           # Daftar kategori
│   │   │   ├── new/
│   │   │   │   └── page.tsx       # Tambah kategori
│   │   │   └── [id]/
│   │   │       └── edit/
│   │   │           └── page.tsx   # Edit kategori
│   │   └── orders/
│   │       ├── page.tsx           # Daftar semua pesanan + filter
│   │       └── [id]/
│   │           └── page.tsx       # Detail pesanan admin
│   │
│   └── api/                       # API Routes (Server Actions preferred)
│       └── auth/
│           └── [...nextauth]/
│               └── route.ts       # Auth.js handler
│
├── actions/                       # Server Actions
│   ├── auth.actions.ts
│   ├── product.actions.ts
│   ├── category.actions.ts
│   ├── cart.actions.ts
│   ├── order.actions.ts
│   └── upload.actions.ts
│
├── components/
│   ├── ui/                        # shadcn/ui components
│   ├── layout/
│   │   ├── navbar-user.tsx
│   │   ├── sidebar-admin.tsx
│   │   └── footer.tsx
│   ├── auth/
│   │   ├── login-form.tsx
│   │   └── register-form.tsx
│   ├── products/
│   │   ├── product-card.tsx
│   │   ├── product-grid.tsx
│   │   ├── product-filter.tsx
│   │   └── product-form.tsx       # Reusable untuk create & edit
│   ├── cart/
│   │   ├── cart-item.tsx
│   │   └── cart-summary.tsx
│   ├── orders/
│   │   ├── order-table.tsx
│   │   ├── order-status-badge.tsx
│   │   ├── payment-status-badge.tsx
│   │   └── upload-bukti-form.tsx
│   └── admin/
│       ├── stats-card.tsx
│       └── recent-orders-table.tsx
│
├── lib/
│   ├── supabase.ts                # Supabase client (browser + server)
│   ├── supabase-server.ts         # Supabase server client (service role)
│   ├── auth.ts                    # Auth.js config
│   ├── validations/
│   │   ├── auth.schema.ts
│   │   ├── product.schema.ts
│   │   ├── category.schema.ts
│   │   └── checkout.schema.ts
│   └── utils.ts                   # cn(), formatRupiah(), dll
│
├── hooks/
│   ├── use-cart.ts                # Zustand cart store
│   └── use-toast.ts
│
├── middleware.ts                  # Auth middleware (proteksi route)
│
└── types/
    └── index.ts                   # Global TypeScript types
```

---

## 🗄️ Skema Database (SQL — dijalankan di Supabase SQL Editor)

```sql
-- ─── ENUMS ──────────────────────────────────────────────────

CREATE TYPE role AS ENUM ('USER', 'ADMIN');
CREATE TYPE order_status AS ENUM ('BARU', 'DIPROSES', 'DIKIRIM', 'SELESAI');
CREATE TYPE payment_status AS ENUM ('PENDING', 'DIBAYAR');
CREATE TYPE payment_method AS ENUM ('TRANSFER_BANK', 'COD', 'E_WALLET');
CREATE TYPE shipping_type AS ENUM ('DALAM_KOTA', 'LUAR_KOTA');

-- ─── AUTH.JS REQUIRED TABLES ────────────────────────────────

CREATE TABLE accounts (
  id                  TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id             TEXT NOT NULL,
  type                TEXT NOT NULL,
  provider            TEXT NOT NULL,
  provider_account_id TEXT NOT NULL,
  refresh_token       TEXT,
  access_token        TEXT,
  expires_at          INT,
  token_type          TEXT,
  scope               TEXT,
  id_token            TEXT,
  session_state       TEXT,
  UNIQUE (provider, provider_account_id)
);

CREATE TABLE sessions (
  id            TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  session_token TEXT UNIQUE NOT NULL,
  user_id       TEXT NOT NULL,
  expires       TIMESTAMPTZ NOT NULL
);

CREATE TABLE verification_tokens (
  identifier TEXT NOT NULL,
  token      TEXT UNIQUE NOT NULL,
  expires    TIMESTAMPTZ NOT NULL,
  UNIQUE (identifier, token)
);

-- ─── APPLICATION TABLES ─────────────────────────────────────

CREATE TABLE users (
  id             TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name           TEXT,
  email          TEXT UNIQUE NOT NULL,
  email_verified TIMESTAMPTZ,
  image          TEXT,
  password       TEXT,
  role           role NOT NULL DEFAULT 'USER',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE categories (
  id         TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name       TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE products (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name        TEXT NOT NULL,
  price       INT NOT NULL,
  stock       INT NOT NULL DEFAULT 0,
  image_url   TEXT,
  category_id TEXT NOT NULL REFERENCES categories(id),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE cart_items (
  id         TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity   INT NOT NULL DEFAULT 1,
  UNIQUE (user_id, product_id)
);

CREATE TABLE orders (
  id               TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id          TEXT NOT NULL REFERENCES users(id),
  total            INT NOT NULL,
  status           order_status NOT NULL DEFAULT 'BARU',
  payment_status   payment_status NOT NULL DEFAULT 'PENDING',
  payment_method   payment_method NOT NULL,
  shipping_address TEXT NOT NULL,
  shipping_type    shipping_type NOT NULL,
  shipping_cost    INT NOT NULL,
  payment_proof    TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE order_items (
  id         TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  order_id   TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id),
  quantity   INT NOT NULL,
  price      INT NOT NULL  -- harga saat order (snapshot)
);
```

---

## 🔐 Autentikasi (Auth.js v5)

### Strategi
- **Credentials Provider** — login dengan email + password (bcrypt hash)
- **Role-based access** — `USER` dan `ADMIN` disimpan di tabel `users`
- **Middleware** — proteksi route berdasarkan role

### `lib/supabase.ts`
```typescript
import { createClient } from "@supabase/supabase-js"

// Browser client (anon key) — untuk komponen client-side
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

### `lib/supabase-server.ts`
```typescript
import { createClient } from "@supabase/supabase-js"

// Server client (service role key) — untuk server actions & admin ops
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)
```

### `lib/auth.ts`
```typescript
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { supabaseAdmin } from "./supabase-server"
import { LoginSchema } from "./validations/auth.schema"

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = LoginSchema.safeParse(credentials)
        if (!parsed.success) return null

        const { data: user, error } = await supabaseAdmin
          .from("users")
          .select("*")
          .eq("email", parsed.data.email)
          .single()

        if (error || !user || !user.password) return null

        const isValid = await bcrypt.compare(parsed.data.password, user.password)
        if (!isValid) return null

        return { id: user.id, name: user.name, email: user.email, role: user.role }
      }
    })
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role
        token.id = user.id
      }
      return token
    },
    session({ session, token }) {
      session.user.role = token.role as string
      session.user.id = token.id as string
      return session
    }
  },
  pages: {
    signIn: "/login",
  }
})
```

### `middleware.ts`
```typescript
import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const { pathname } = req.nextUrl
  const session = req.auth

  // Redirect unauthenticated users
  if (!session && pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/login", req.url))
  }
  if (!session && pathname.startsWith("/checkout")) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  // Restrict admin routes to ADMIN role only
  if (pathname.startsWith("/admin") && session?.user.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard", req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/admin/:path*", "/checkout", "/orders/:path*", "/cart"],
}
```

---

## 🗺️ Route & Halaman

### User Routes

| Route | Halaman | Akses | Keterangan |
|---|---|---|---|
| `/` | Landing Page | Public | Hero + CTA login/register atau langsung shop |
| `/login` | Login | Public | Form email + password |
| `/register` | Register | Public | Form nama, email, password |
| `/products` | Katalog Produk | Public | Grid produk, filter kategori, search |
| `/cart` | Keranjang | Auth Required | Update qty, hapus, total |
| `/checkout` | Checkout | Auth Required | Alamat, metode bayar, ongkir |
| `/dashboard` | Dashboard User | Auth Required | Selamat datang + navigasi |
| `/orders` | Pesanan Aktif | Auth Required | Upload bukti pembayaran |
| `/orders/history` | Riwayat Pesanan | Auth Required | Semua pesanan + status |
| `/orders/[id]` | Detail Pesanan | Auth Required | Item-item dalam pesanan |

### Admin Routes

| Route | Halaman | Akses |
|---|---|---|
| `/admin` | Dashboard Admin | Admin Only |
| `/admin/products` | Daftar Produk | Admin Only |
| `/admin/products/new` | Tambah Produk | Admin Only |
| `/admin/products/[id]/edit` | Edit Produk | Admin Only |
| `/admin/categories` | Daftar Kategori | Admin Only |
| `/admin/categories/new` | Tambah Kategori | Admin Only |
| `/admin/categories/[id]/edit` | Edit Kategori | Admin Only |
| `/admin/orders` | Semua Pesanan | Admin Only |
| `/admin/orders/[id]` | Detail Pesanan Admin | Admin Only |

---

## ⚙️ Server Actions

### `actions/auth.actions.ts`
- `registerUser(data)` — validasi Zod, bcrypt hash password, insert ke tabel `users` via `supabaseAdmin`
- `loginUser(data)` — panggil `signIn("credentials", ...)`

### `actions/product.actions.ts`
- `getProducts(filter?)` — query `products` join `categories` via Supabase JS
- `getProductById(id)` — query single product
- `createProduct(data)` — admin: insert ke tabel `products`
- `updateProduct(id, data)` — admin: update row
- `deleteProduct(id)` — admin: delete row

### `actions/category.actions.ts`
- `getCategories()` — query tabel `categories`
- `createCategory(data)` — admin: insert kategori baru
- `updateCategory(id, data)` — admin: update kategori
- `deleteCategory(id)` — admin: delete kategori

### `actions/cart.actions.ts`
- `getCart(userId)` — query `cart_items` join `products`
- `addToCart(userId, productId, quantity)` — upsert ke `cart_items`
- `updateCartItem(userId, productId, quantity)` — update `quantity`
- `removeCartItem(userId, productId)` — delete dari `cart_items`
- `clearCart(userId)` — delete semua cart_items milik user

### `actions/order.actions.ts`
- `createOrder(userId, data)` — insert ke `orders` + `order_items` + clear cart (dalam transaction via RPC)
- `getUserOrders(userId)` — query `orders` where `user_id = userId`
- `getOrderById(id)` — query order + order_items + products
- `getAllOrders(filter?)` — admin: query semua orders + filter
- `updateOrderStatus(id, status)` — admin: update kolom `status`
- `confirmPayment(id)` — admin: update `payment_status` + kurangi stok + kirim email

### `actions/upload.actions.ts`
- `uploadProductImage(file)` — upload ke Supabase Storage bucket `products`
- `uploadPaymentProof(file, orderId)` — upload ke bucket `payment-proofs`

---

## 📦 Supabase Storage

### Buckets
| Bucket | Akses | Konten |
|---|---|---|
| `products` | Public | Gambar produk |
| `payment-proofs` | Private (admin only) | Bukti pembayaran user |

### Kebijakan Upload
- **Produk**: hanya admin yang bisa upload (via service role key di server action)
- **Bukti bayar**: user yang login bisa upload ke folder `{userId}/`

---

## 🛒 Cart State (Zustand)

Cart disimpan **di database** (tabel `cart_items`) bukan di localStorage, sehingga persist antar device. Zustand hanya digunakan untuk **optimistic UI updates** dan jumlah item di navbar.

```typescript
// hooks/use-cart.ts
interface CartStore {
  itemCount: number
  setItemCount: (count: number) => void
}
```

---

## 📧 Email Notifikasi (Resend)

Saat admin klik "Konfirmasi Pembayaran":
1. Stok produk dikurangi
2. `payment_status` diupdate ke `DIBAYAR`
3. Email dikirim ke user via **Resend API**

Template email berisi:
- Nama user
- ID pesanan
- Total pembayaran
- Status pesanan

---

## 🎨 Design System

Tetap menggunakan identitas visual yang sudah ada:
- **Warna Primary**: `#2D1B33` (Deep Velvet Purple)
- **Warna Gold**: `#C5A059`
- **Background**: `#FDF9F5` (Soft Cream)
- **Font**: Noto Serif (heading) + Manrope (body)
- **Brand Name**: **LUXE BEAUTÉ** (satu nama, konsisten)

---

## 🔑 Environment Variables

```env
# Auth.js
AUTH_SECRET="..."                      # generate: npx auth secret

# Supabase
NEXT_PUBLIC_SUPABASE_URL="..."
NEXT_PUBLIC_SUPABASE_ANON_KEY="..."
SUPABASE_SERVICE_ROLE_KEY="..."        # untuk server actions (upload file, admin ops)


> **Catatan:** Tidak perlu `DATABASE_URL` atau `DIRECT_URL` karena semua query database dilakukan melalui Supabase JS client, bukan koneksi PostgreSQL langsung.

---

## 📌 Keputusan Arsitektur Penting

| Keputusan | Alasan |
|---|---|
| **App Router** bukan Pages Router | Lebih modern, support Server Components, co-locate layouts |
| **Server Actions** bukan API Routes | Lebih simpel, type-safe end-to-end, tidak perlu fetch wrapper |
| **Database cart** bukan localStorage | Persist antar device, sinkron dengan stok |
| **JWT session** bukan database session | Lebih simpel untuk aplikasi skala kecil-menengah |
| **Supabase JS client** bukan Prisma | Tidak perlu ORM layer, langsung pakai Supabase API, setup lebih ringan |
| **Supabase Storage** bukan Cloudinary | Sudah satu ekosistem dengan database |
| **Role enum** di tabel users | Tidak perlu tabel admin terpisah seperti PHP version |

---