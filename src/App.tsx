import { useState, useEffect, FormEvent } from 'react';
import {
  getProducts,
  getProductsByBrand,
  createOrder,
  bulkUploadProduct,
  Product,
  Order
} from './firebase';
import { SEED_PRODUCTS } from './data/products';

// Modular Component Imports
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import BrandSelectors from './components/BrandSelectors';
import CategoryList from './components/CategoryList';
import ConsoleSeeder from './components/ConsoleSeeder';
import ProductGrid from './components/ProductGrid';
import CartDrawer, { CartItem } from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import CompletedOrderModal from './components/CompletedOrderModal';
import ConfigModal from './components/ConfigModal';
import FloatingWhatsappButton from './components/FloatingWhatsappButton';
import FooterBar from './components/FooterBar';
import AdminPanel from './components/AdminPanel';

// Utility Imports
import { generateOrderWhatsAppMessage, buildWhatsAppLink } from './utils/whatsapp';

export default function App() {
  // Application settings
  const [vendorPhone, setVendorPhone] = useState<string>(() => {
    return localStorage.getItem('vendor_phone_number') || '593987654321'; // Default Ecuador phone
  });
  const [vendorName, setVendorName] = useState<string>(() => {
    return localStorage.getItem('vendor_name_ecu') || 'Sofía Alvear'; // Default name
  });
  const [showConfig, setShowConfig] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  // Firestore & Filter states
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentBrand, setCurrentBrand] = useState<'esika' | 'cyzone' | 'lbel' | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [dbEmpty, setDbEmpty] = useState(false);
  const [seedingProgress, setSeedingProgress] = useState<string | null>(null);

  // Cart state persisted via localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('ecu_shop_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Checkout states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [clientCity, setClientCity] = useState('Quito');
  const [paymentMethod, setPaymentMethod] = useState<'transferencia' | 'deposito'>('transferencia');
  const [checkoutSubmitting, setCheckoutSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<{ id: string; msg: string } | null>(null);

  // Categories list
  const categories = [
    'Todas',
    'Ofertas',
    'Fragancias',
    'Maquillaje',
    'Cuidado Personal',
    'Tratamiento Facial',
    'Hombres',
    'Niños'
  ];

  // Persist configurations
  const saveConfig = (e: FormEvent) => {
    e.preventDefault();
    localStorage.setItem('vendor_phone_number', vendorPhone);
    localStorage.setItem('vendor_name_ecu', vendorName);
    setShowConfig(false);
  };

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('ecu_shop_cart', JSON.stringify(cart));
  }, [cart]);

  // Fetch products from Firestore on mount & when currentBrand changes
  const fetchProductsList = async () => {
    setLoading(true);
    try {
      let data: Product[] = [];
      if (currentBrand) {
        data = await getProductsByBrand(currentBrand);
      } else {
        data = await getProducts();
      }
      setProducts(data);
      setDbEmpty(data.length === 0);
    } catch (err) {
      console.error("Error fetching products: ", err);
      setDbEmpty(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductsList();
  }, [currentBrand]);

  // Mass database seeder implementation
  const seedFirestoreDatabase = async () => {
    try {
      setSeedingProgress("Preparando carga masiva...");
      let counter = 1;
      for (const item of SEED_PRODUCTS) {
        setSeedingProgress(`Cargando producto ${counter} de ${SEED_PRODUCTS.length}: ${item.nombre}...`);
        await bulkUploadProduct(item);
        counter++;
      }
      setSeedingProgress("¡Sincronización completada con éxito!");
      setTimeout(() => setSeedingProgress(null), 3000);
      fetchProductsList();
    } catch (err) {
      console.error("Error seeding products: ", err);
      setSeedingProgress("Error al seedear base de datos");
    }
  };

  // Cart operations
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const idx = prevCart.findIndex((item) => item.product.codigo_catalogo === product.codigo_catalogo);
      if (idx > -1) {
        const next = [...prevCart];
        next[idx].cantidad += 1;
        return next;
      } else {
        return [...prevCart, { product, cantidad: 1 }];
      }
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (codigo: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.codigo_catalogo === codigo) {
            const nextQty = item.cantidad + delta;
            return { ...item, cantidad: nextQty };
          }
          return item;
        })
        .filter((item) => item.cantidad > 0);
    });
  };

  const removeFromCart = (codigo: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.codigo_catalogo !== codigo));
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.product.precio_oferta * item.cantidad, 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((sum, item) => sum + item.cantidad, 0);
  };

  // 50/50 Payment calculations
  const total = getCartTotal();
  const abono50 = total / 2;
  const saldo50 = total / 2;

  // Handle Order Submit & Redirecting to WhatsApp
  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!clientName.trim() || !clientPhone.trim() || !clientAddress.trim() || !clientCity.trim()) {
      alert("Por favor completa todos los campos requeridos.");
      return;
    }

    setCheckoutSubmitting(true);
    try {
      // Create readable products array summary
      const itemsSummary = cart
        .map(
          (item) =>
            `- [Cód. ${item.product.codigo_catalogo}] ${item.product.nombre} (Marca: ${item.product.marca.toUpperCase()}) | Cant: ${item.cantidad} x $${item.product.precio_oferta.toFixed(2)} = $${(item.product.precio_oferta * item.cantidad).toFixed(2)}`
        )
        .join('\n');

      const fecha_now = new Date().toLocaleString('es-EC', { timeZone: 'America/Guayaquil' });

      // Perfecting the Firestore schema structure
      const orderData: Omit<Order, 'id'> = {
        nombre_cliente: clientName.trim(),
        telefono_cliente: clientPhone.trim(),
        direccion_cliente: `${clientAddress.trim()},<sup>Ciudad: ${clientCity.trim()}</sup>`,
        metodo_abono: paymentMethod,
        productos_resumen: itemsSummary,
        total_pedido: Number(total.toFixed(2)),
        abono_requerido: Number(abono50.toFixed(2)),
        saldo_recibir: Number(saldo50.toFixed(2)),
        fecha_creacion: fecha_now,
        status: 'pendiente'
      };

      // Push custom order request directly to Google Firestore
      const docId = await createOrder(orderData);

      // Structure campaign WhatsApp message through modular helper
      const orderMessage = generateOrderWhatsAppMessage({
        clientName: clientName.trim(),
        clientPhone: clientPhone.trim(),
        clientCity: clientCity.trim(),
        clientAddress: clientAddress.trim(),
        paymentMethod,
        itemsSummary,
        total,
        abono50,
        saldo50,
        docId,
      });

      // Wrap correct Ecuadorian phone numbers & generate standard link
      const waURL = buildWhatsAppLink(vendorPhone, orderMessage);

      setCompletedOrder({ id: docId, msg: waURL });
      
      // Clean up inputs and shopping state
      setCart([]);
      setClientName('');
      setClientPhone('');
      setClientAddress('');
      setIsCheckoutOpen(false);
    } catch (err) {
      console.error("Error creating shopping checkout: ", err);
      alert("Hubo un error procesando tu pedido en la base de datos.");
    } finally {
      setCheckoutSubmitting(false);
    }
  };

  // Filter products by UI selectors
  const filteredProducts = products.filter((prod) => {
    if (selectedCategory === 'Todas') return true;
    return prod.categoria.toLowerCase().trim() === selectedCategory.toLowerCase().trim();
  });

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#2D2B2A] font-sans transition-all relative">
      {/* 1. Ecuador Promo Notification Ribbon */}
      <div className="bg-[#121E19] text-[#F3EFE0] py-2 px-4 text-center text-xs tracking-wider uppercase font-medium flex items-center justify-between">
        <span className="hidden md:inline">🇪🇨 Distribuidora Directa en Todo El Ecuador (Ésika * Cyzone * L'bel)</span>
        <span className="md:hidden">🇪🇨 Catálogo Ecuador - Despacho Seguro</span>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowAdminPanel(true)}
            className="hover:text-amber-300 font-bold cursor-pointer text-[11px] flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-sm"
          >
            👑 Portal Admin
          </button>
          <span className="bg-amber-400 text-slate-900 rounded-sm px-1.5 py-0.5 font-bold text-[10px]">PAGO 50/50</span>
          <button 
            onClick={() => setShowConfig(!showConfig)}
            className="underline hover:text-amber-300 font-bold cursor-pointer text-[11px]"
          >
            ⚙️ Configurar Whatsapp
          </button>
        </div>
      </div>

      {/* WhatsApp vendor configuration popup */}
      <ConfigModal
        isOpen={showConfig}
        onClose={() => setShowConfig(false)}
        vendorName={vendorName}
        setVendorName={setVendorName}
        vendorPhone={vendorPhone}
        setVendorPhone={setVendorPhone}
        onSave={saveConfig}
      />

      {/* Header Grid */}
      <Header
        currentBrand={currentBrand}
        setCurrentBrand={setCurrentBrand}
        setSelectedCategory={setSelectedCategory}
        vendorName={vendorName}
        onOpenCart={() => setIsCartOpen(true)}
        cartItemsCount={getCartItemsCount()}
      />

      {/* 2. MODERN BRAND WELCOME HERO BANNER */}
      <HeroBanner />

      {/* 3. MULTI-BRAND RAPID SELECTORS */}
      <BrandSelectors
        currentBrand={currentBrand}
        setCurrentBrand={setCurrentBrand}
        setSelectedCategory={setSelectedCategory}
      />

      {/* 4. MAIN STOREFRONT GRID (Sidebar + Products) */}
      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side menu for categories */}
        <aside className="lg:col-span-3 space-y-6">
          <CategoryList
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            categories={categories}
          />

          {/* FIRESTORE ADMIN ACTIONS SEEDER BLOCK */}
          <ConsoleSeeder
            dbEmpty={dbEmpty}
            seedingProgress={seedingProgress}
            onSeed={seedFirestoreDatabase}
            seedLength={SEED_PRODUCTS.length}
          />
        </aside>

        {/* Right side for Products view */}
        <ProductGrid
          products={filteredProducts}
          loading={loading}
          dbEmpty={dbEmpty}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          currentBrand={currentBrand}
          onAddToCart={addToCart}
          onSeed={seedFirestoreDatabase}
        />
      </main>

      {/* 5. MEMORY LOCALSTORAGE SHOPPING CART DRAWER PANEL */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveFromCart={removeFromCart}
        onCheckoutStart={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        total={total}
        abono50={abono50}
        saldo50={saldo50}
      />

      {/* 6. COMFORT WEB FORMULARIO DE CHECKOUT MODAL */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onSubmit={handleCheckoutSubmit}
        total={total}
        abono50={abono50}
        clientName={clientName}
        setClientName={setClientName}
        clientPhone={clientPhone}
        setClientPhone={setClientPhone}
        clientAddress={clientAddress}
        setClientAddress={setClientAddress}
        clientCity={clientCity}
        setClientCity={setClientCity}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        submitting={checkoutSubmitting}
      />

      {/* 7. PERFECT WHATSAPP REDIRECTION BANNER AT END SUCCESS OF THE FLOW */}
      <CompletedOrderModal
        completedOrder={completedOrder}
        onClose={() => setCompletedOrder(null)}
        vendorName={vendorName}
      />

      {/* 8. FOOTER BAR */}
      <FooterBar
        vendorName={vendorName}
        vendorPhone={vendorPhone}
      />

      {/* 9. PERSISTENT FLOATING WHATSAPP BUTTON (PILLAR 1 REQ) */}
      <FloatingWhatsappButton
        vendorPhone={vendorPhone}
        vendorName={vendorName}
      />

      {/* 10. ADMIN PANEL SPECIALIZED VIEW FOR OWNER MILE.TIGUA@GMAIL.COM */}
      {showAdminPanel && (
        <AdminPanel 
          onClose={() => setShowAdminPanel(false)} 
          onRefreshCatalog={fetchProductsList} 
        />
      )}
    </div>
  );
}
