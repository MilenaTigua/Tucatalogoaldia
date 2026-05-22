import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where,
  addDoc,
  doc,
  getDocFromServer,
  updateDoc,
  deleteDoc,
  Firestore
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with Database ID from the configuration (Critical Constraint)
export const db: Firestore = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

// Test connection on boot according to guidelines
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("Firebase connection verified.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Please check your Firebase configuration or network status.");
    }
  }
}
testConnection();

// Operation types matching structural requirements
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

// Global Custom Error Handler required by Firebase Integration Skill (Pillar 3 Error Handling)
export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
    },
    operationType,
    path
  };
  const stringifiedError = JSON.stringify(errInfo);
  console.error('Firestore Error Detailed Object: ', stringifiedError);
  throw new Error(stringifiedError);
}

// Core Product Interface conforming strictly to firebase-blueprint
export interface Product {
  id?: string;
  codigo_catalogo: string;
  nombre: string;
  descripcion: string;
  precio_normal: number;
  precio_oferta: number;
  imagen_url: string;
  marca: 'esika' | 'cyzone' | 'lbel';
  categoria: string;
  destacado: boolean;
}

// Core Order Interface conforming strictly to firebase-blueprint
export interface Order {
  id?: string;
  nombre_cliente: string;
  telefono_cliente: string;
  direccion_cliente: string;
  metodo_abono: 'transferencia' | 'deposito';
  productos_resumen: string;
  total_pedido: number;
  abono_requerido: number;
  saldo_recibir: number;
  fecha_creacion: string;
  status: 'pendiente' | 'procesado' | 'entregado';
}

/**
 * Fetch all products from firestore. Falls back to empty list on error.
 */
export async function getProducts(): Promise<Product[]> {
  const path = 'products';
  try {
    const querySnapshot = await getDocs(collection(db, path));
    const list: Product[] = [];
    querySnapshot.forEach((d) => {
      list.push({ id: d.id, ...d.data() } as Product);
    });
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

/**
 * Fetch products filtered by Brand
 */
export async function getProductsByBrand(brand: 'esika' | 'cyzone' | 'lbel'): Promise<Product[]> {
  const path = 'products';
  try {
    const q = query(collection(db, path), where('marca', '==', brand));
    const querySnapshot = await getDocs(q);
    const list: Product[] = [];
    querySnapshot.forEach((d) => {
      list.push({ id: d.id, ...d.data() } as Product);
    });
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

/**
 * Inserts a customer order into Firestore
 */
export async function createOrder(orderData: Omit<Order, 'id'>): Promise<string> {
  const path = 'orders';
  try {
    const docRef = await addDoc(collection(db, path), orderData);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
    throw error;
  }
}

/**
 * Specific administrative/developer utility function to safely upload massive items from standard UI seeding (Bulk upload)
 * Direct helper for campaign transitions which is requested.
 */
export async function bulkUploadProduct(prod: Product): Promise<void> {
  const path = `products`;
  try {
    await addDoc(collection(db, path), prod);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Fetch all orders for the administrative console
 */
export async function getOrders(): Promise<Order[]> {
  const path = 'orders';
  try {
    const querySnapshot = await getDocs(collection(db, path));
    const list: Order[] = [];
    querySnapshot.forEach((d) => {
      list.push({ id: d.id, ...d.data() } as Order);
    });
    // Sort chronologically (newest first)
    return list.sort((a, b) => {
      return new Date(b.fecha_creacion).getTime() - new Date(a.fecha_creacion).getTime();
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

/**
 * Update the status of an order
 */
export async function updateOrderStatus(orderId: string, status: 'pendiente' | 'procesado' | 'entregado'): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    const orderRef = doc(db, 'orders', orderId);
    await updateDoc(orderRef, { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/**
 * Delete an order documentation entirely
 */
export async function deleteOrder(orderId: string): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    const orderRef = doc(db, 'orders', orderId);
    await deleteDoc(orderRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * Add a new product manually from administrative module
 */
export async function createProduct(prod: Omit<Product, 'id'>): Promise<string> {
  const path = 'products';
  try {
    const docRef = await addDoc(collection(db, path), prod);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
    throw error;
  }
}

/**
 * Update features of an existing catalog product
 */
export async function updateProduct(productId: string, prodData: Partial<Product>): Promise<void> {
  const path = `products/${productId}`;
  try {
    const prodRef = doc(db, 'products', productId);
    await updateDoc(prodRef, prodData);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/**
 * Delete a product from current distribution catalog
 */
export async function deleteProduct(productId: string): Promise<void> {
  const path = `products/${productId}`;
  try {
    const prodRef = doc(db, 'products', productId);
    await deleteDoc(prodRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
