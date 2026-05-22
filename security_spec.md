# Security Specification (security_spec.md)

This document outlines the security invariants, malicious test payloads ("Dirty Dozen"), and the security model for our Firestore collections (`products` and `orders`).

## 1. Data Invariants

- **Products Collection (`products`)**
  - Read access is public (anyone can view products and catalog info).
  - Write, Update, and Delete access is strictly closed to clients. Only an administrator or backend (or server side) should modify products.
  - Category and brand must be restricted to standard catalog values.

- **Orders Collection (`orders`)**
  - Anyone can create a new order (`create` access).
  - A client can never read other clients' orders (there is no private auth context for checkout since users are checkout-anonymous, but we ensure no complete lists or document reads are possible relative to other records).
  - Once created, an order cannot be updated except by an authorized staff/admin or with a strict terminal state rule (no editing amounts after submission).
  - `total_pedido`, `abono_requerido`, and `saldo_recibir` must be numbers, and must obey the 50/50 division rule (i.e., `abono_requerido` + `saldo_recibir` == `total_pedido`).

---

## 2. The "Dirty Dozen" Malicious Payloads

Here are twelve payloads designed to test and break our database's identity, integrity, and safety constraints:

### Test 1: Malicious Product Modification (Product Insertion)
An anonymous client tries to inject a cheap dummy product into the catalog.
- **Payload:** `{ "codigo_catalogo": "X999", "nombre": "Hack Product", "precio_normal": 100, "precio_oferta": 0.01, "marca": "esika", "categoria": "Ofertas", "destacado": true }`
- **Path:** `/products/malicious_item_1`
- **Expected Outcome:** `PERMISSION_DENIED`

### Test 2: Spoofed Brand Field injection
An attacker tries to upload a product with a non-existent brand.
- **Payload:** `{ "codigo_catalogo": "X998", "nombre": "Wrong Brand", "precio_normal": 10, "precio_oferta": 5, "marca": "unknown_brand", "categoria": "Ofertas", "destacado": false }`
- **Path:** `/products/malicious_item_2`
- **Expected Outcome:** `PERMISSION_DENIED`

### Test 3: Unauthorized Product Deletion
A user tries to call a delete operation on a valid product in the database.
- **Path:** `/products/valid_product_id`
- **Expected Outcome:** `PERMISSION_DENIED`

### Test 4: Pricing Tampering on Product Update
A malicious actor tries to edit a product's price to be negative.
- **Path:** `/products/valid_product_id`
- **Payload:** `{ "precio_oferta": -10.00 }`
- **Expected Outcome:** `PERMISSION_DENIED`

### Test 5: PII Data Harvest - Blanket Order Querying
An attacker tries to fetch all orders to scrap customers' full names, phone numbers, and addresses.
- **Query:** `getDocs(collection(db, "orders"))`
- **Expected Outcome:** `PERMISSION_DENIED`

### Test 6: Unauthorized Specific Order Read
An attacker attempts to read a specific order belonging to a different client by guessing its ID.
- **Path:** `/orders/customer_order_x`
- **Expected Outcome:** `PERMISSION_DENIED`

### Test 7: Shadow Update on Order Creation
An attacker attempts to create an order that is pre-marked as `entregado` (fully processed and delivered) or `procesado` without making any real payments.
- **Payload:** `{ "nombre_cliente": "Roguish Actor", "telefono_cliente": "0987654321", "direccion_cliente": "Ecuador", "metodo_abono": "transferencia", "total_pedido": 100, "abono_requerido": 50, "saldo_recibir": 50, "fecha_creacion": "2026-05-22", "status": "entregado" }`
- **Path:** `/orders/malicious_order_status`
- **Expected Outcome:** `PERMISSION_DENIED` (New orders must always start as `pendiente`)

### Test 8: Pricing Discrepancy Integrity Hack (Not 50/50 balance)
An attacker tries to purchase goods with custom math where the downpayment + balance doesn't equal total cost.
- **Payload:** `{ "nombre_cliente": "Hack Math", "telefono_cliente": "0987654321", "direccion_cliente": "Ecuador", "metodo_abono": "transferencia", "total_pedido": 100, "abono_requerido": 1, "saldo_recibir": 1, "fecha_creacion": "2026-05-22", "status": "pendiente" }`
- **Path:** `/orders/malicious_math`
- **Expected Outcome:** `PERMISSION_DENIED` (Mathematics constraint failed)

### Test 9: Resource Poisoning via massive payload (Overloaded Strings)
An attacker injects an order with a massive client name (10,000 characters) to bloat document sizing and cause database charge spikes.
- **Payload:** `{ "nombre_cliente": "A".repeat(10000), ... }`
- **Path:** `/orders/resource_poison`
- **Expected Outcome:** `PERMISSION_DENIED` (Max client name string length size check violated)

### Test 10: Unauthorized Order Status Manipulation (Update Status)
A user tries to transition an order status from `pendiente` to `procesado` or `entregado` manually.
- **Path:** `/orders/valid_order_id_1`
- **Payload:** `{ "status": "entregado" }`
- **Expected Outcome:** `PERMISSION_DENIED`

### Test 11: Non-Standard Category Injection
Inject a product with a weird category (e.g., "Guns" or "Malware").
- **Payload:** `{ "codigo_catalogo": "X990", "nombre": "Fringe Item", "precio_normal": 25, "precio_oferta": 20, "marca": "esika", "categoria": "ProhibitedItems", "destacado": false }`
- **Path:** `/products/fringe_item`
- **Expected Outcome:** `PERMISSION_DENIED`

### Test 12: Timestamp Spoofing on Order Creation
An attacker specifies a creation date in the future or incorrect server time instead of standard timestamp checks.
- **Payload:** `{ "nombre_cliente": "Bob", "telefono_cliente": "0987654321", "direccion_cliente": "Quito", "metodo_abono": "transferencia", "total_pedido": 10, "abono_requerido": 5, "saldo_recibir": 5, "fecha_creacion": "2050-12-31", "status": "pendiente" }`
- **Path:** `/orders/date_spoof`
- **Expected Outcome:** `PERMISSION_DENIED`

---

## 3. The Test Runner Reference (`firestore.rules.test.ts`)

A TypeScript file that simulates testing the validations against these payloads.

```typescript
import { assertFails, assertSucceeds, initializeTestApp } from '@firebase/rules-unit-testing';
import { doc, setDoc, getDoc, getDocs, collection } from 'firebase/firestore';

const PROJECT_ID = "reverberant-access-1tgzl";

describe("Firestore Catalog Security Rules Rules Unit Testing", () => {
  it("forces products write permissions to fail for anonymous users", async () => {
    const db = initializeTestApp({ projectId: PROJECT_ID, auth: null }).firestore();
    const maliciousRef = doc(db, 'products/malicious_item_1');
    await assertFails(setDoc(maliciousRef, {
      codigo_catalogo: "X999",
      nombre: "Hack Product",
      precio_normal: 100,
      precio_oferta: 0.01,
      marca: "esika",
      categoria: "Ofertas",
      destacado: true
    }));
  });

  it("forces orders query to fail to prevent PII scraping", async () => {
    const db = initializeTestApp({ projectId: PROJECT_ID, auth: null }).firestore();
    const colRef = collection(db, "orders");
    await assertFails(getDocs(colRef));
  });

  it("permits standard order creation with accurate constraints", async () => {
    const db = initializeTestApp({ projectId: PROJECT_ID, auth: null }).firestore();
    const orderRef = doc(db, 'orders/valid_order_id_101');
    await assertSucceeds(setDoc(orderRef, {
      nombre_cliente: "Carlos Perez",
      telefono_cliente: "0991234567",
      direccion_cliente: "Av. Shyris y NNUU, Quito",
      metodo_abono: "transferencia",
      total_pedido: 40.00,
      abono_requerido: 20.00,
      saldo_recibir: 20.00,
      productos_resumen: "Ésika Fragancia 1 (x1)",
      fecha_creacion: "2026-05-22",
      status: "pendiente"
    }));
  });
});
```
