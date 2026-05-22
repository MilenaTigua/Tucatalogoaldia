/**
 * SCRIPT DE CARGA MASIVA DE PRODUCTOS (FIRESTORE) PARA ÉSIKA, CYZONE Y L'BEL
 * 
 * Este script utiliza el SDK de Administración de Firebase (firebase-admin) para conectarse
 * de forma directa y segura a tu base de datos de Cloud Firestore desde tu computador local,
 * omitiendo cualquier regla de seguridad (ya que utiliza credenciales de administrador).
 * 
 * REQUISITOS PARA EJECUTAR LOCALMENTE:
 * 1. Abre tu terminal en la carpeta donde guardes este archivo.
 * 2. Instala el módulo oficial de Firebase Admin ejecutando:
 *    npm install firebase-admin
 * 
 * 3. Descarga la llave de tu cuenta de servicio de Firebase:
 *    - Entra a la consola de Firebase: https://console.firebase.google.com/
 *    - Ve a Ajustes del Proyecto (icono de engranaje) -> Cuentas de Servicio.
 *    - Haz clic en "Generar nueva clave privada" y descárgala.
 *    - Cambia el nombre de la clave descargada a `serviceAccountKey.json` y colócala en el mismo directorio que este script.
 * 
 * 4. Ejecuta el script con:
 *    node firebase_seeder_script.js
 */

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// 1. Ruta de tu archivo de credenciales de Firebase
const SERVICE_ACCOUNT_PATH = path.join(__dirname, 'serviceAccountKey.json');

if (!fs.existsSync(SERVICE_ACCOUNT_PATH)) {
  console.error('❌ Error: No se encontró el archivo serviceAccountKey.json.');
  console.log('Por favor, descárgalo desde la consola de Firebase y guárdalo en esta misma carpeta para ejecutar el script.');
  process.exit(1);
}

// Inicializar el SDK de Administración
const serviceAccount = require(SERVICE_ACCOUNT_PATH);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// Obtener instancia de Firestore
const db = admin.firestore();

// 2. Definición del catálogo de productos de la Nueva Campaña
// Puedes editar este array de productos con los precios del nuevo mes
const NUEVOS_PRODUCTOS = [
  {
    codigo_catalogo: "12301",
    nombre: "Ésika Red Power Parfum",
    descripcion: "Perfume de mujer de aroma floriental frutado de muy alta concentración y larga duración. Deliciosas notas de néctar de grosella negra y absolut de rosa.",
    precio_normal: 42.00,
    precio_oferta: 24.99,
    imagen_url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=400",
    marca: "esika",
    categoria: "Fragancias",
    destacado: true
  },
  {
    codigo_catalogo: "12302",
    nombre: "Labial Ésika Colorfixt Duo Tattoo",
    descripcion: "Labial 24 horas de duración a prueba de todo: besos, comida, agua y ejercicio. Color intenso por un lado y brillo hidratante por el otro.",
    precio_normal: 16.50,
    precio_oferta: 9.99,
    imagen_url: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=400",
    marca: "esika",
    categoria: "Maquillaje",
    destacado: true
  },
  {
    codigo_catalogo: "23401",
    nombre: "Cyzone Sweet Black Intense",
    descripcion: "Perfume juvenil dulce y atrevido con notas de fresa y vainilla de Madagascar. Marca tendencia a donde vayas con este aroma icónico.",
    precio_normal: 28.00,
    precio_oferta: 16.99,
    imagen_url: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=400",
    marca: "cyzone",
    categoria: "Fragancias",
    destacado: true
  },
  {
    codigo_catalogo: "34501",
    nombre: "L'Bel Concentré Total Rostro",
    descripcion: "Tratamiento global antiedad que afirma, alisa, aclara, hidrata e ilumina el rostro con extracto concentrado de maitake sagrado.",
    precio_normal: 86.00,
    precio_oferta: 49.99,
    imagen_url: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=400",
    marca: "lbel",
    categoria: "Tratamiento Facial",
    destacado: true
  }
  // Añade tantos productos de catálogo como desees aquí...
];

async function subirCatalogo() {
  console.log('🚀 Iniciando sincronización del catálogo en Firestore...');
  const productosCollection = db.collection('products');

  let cargados = 0;
  for (const producto of NUEVOS_PRODUCTOS) {
    try {
      // Opcional: Evitar duplicados consultando por código de catálogo antes de registrar el producto
      const querySnapshot = await productosCollection
        .where('codigo_catalogo', '==', producto.codigo_catalogo)
        .get();

      if (!querySnapshot.empty) {
        // Si existe, actualizamos su información para mantener el catálogo actualizado del nuevo mes sin duplicarlo
        const docId = querySnapshot.docs[0].id;
        await productosCollection.doc(docId).set(producto);
        console.log(`🔄 Actualizado correctamente: ${producto.nombre} [Código: ${producto.codigo_catalogo}]`);
      } else {
        // Si no existe, creamos un nuevo documento
        await productosCollection.add(producto);
        console.log(`✅ Registrado correctamente: ${producto.nombre} [Código: ${producto.codigo_catalogo}]`);
      }
      cargados++;
    } catch (err) {
      console.error(`❌ Error registrando el producto ${producto.nombre}:`, err.message);
    }
  }

  console.log(`\n🎉 ¡Carga finalizada con éxito! Se procesaron ${cargados} productos en Firestore.`);
  process.exit(0);
}

subirCatalogo();
