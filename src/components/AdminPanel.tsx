import { useState, useEffect, FormEvent } from 'react';
import { 
  auth, 
  getOrders, 
  updateOrderStatus, 
  deleteOrder, 
  getProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct, 
  Product, 
  Order 
} from '../firebase';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged, 
  User 
} from 'firebase/auth';
import { 
  X, Check, Trash2, Edit2, Plus, LogOut, ShieldAlert, ShoppingBag, 
  Package, Calendar, MapPin, Phone, CreditCard, ChevronDown, RefreshCw, Sparkles, Filter
} from 'lucide-react';

interface AdminPanelProps {
  onClose: () => void;
  onRefreshCatalog: () => void;
}

export default function AdminPanel({ onClose, onRefreshCatalog }: AdminPanelProps) {
  // Authentication states
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Dashboard navigation tab
  const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');

  // Firestore operational states
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  
  // Tab filters
  const [orderFilter, setOrderFilter] = useState<'todos' | 'pendiente' | 'procesado' | 'entregado'>('todos');
  const [productBrandFilter, setProductBrandFilter] = useState<'todas' | 'esika' | 'cyzone' | 'lbel'>('todas');

  // Product Form modal states
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);

  // Product Form values
  const [formData, setFormData] = useState({
    codigo_catalogo: '',
    nombre: '',
    descripcion: '',
    precio_normal: '',
    precio_oferta: '',
    marca: 'esika' as 'esika' | 'cyzone' | 'lbel',
    categoria: 'Maquillaje',
    imagen_url: '',
    destacado: false
  });

  // Pre-configured elegant stock image URLs for cosmetics
  const sampleImages = [
    { name: 'Perfume Lujo', url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=400' },
    { name: 'Paleta Maquillaje', url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=400' },
    { name: 'Labial Matte', url: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=400' },
    { name: 'Loción Masculina', url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=400' },
    { name: 'Tratamiento Piel', url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400' }
  ];

  // Auth observer
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currUser) => {
      setUser(currUser);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  const isAdminUser = user !== null && user.email === 'mile.tigua@gmail.com';

  // Load backend data if authenticated as verified admin
  const loadAdminData = async () => {
    if (!isAdminUser) return;
    setDataLoading(true);
    try {
      const [allOrders, allProducts] = await Promise.all([
        getOrders(),
        getProducts()
      ]);
      setOrders(allOrders);
      setProducts(allProducts);
    } catch (err) {
      console.error("Error loading administration data: ", err);
      setErrorMsg("Error al obtener los datos de la base de datos.");
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    if (isAdminUser) {
      loadAdminData();
    }
  }, [user]);

  // Sign In using Firebase Google Provider
  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    setErrorMsg(null);
    try {
      const provider = new GoogleAuthProvider();
      // Safe config to force selecting account if necessary
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      console.error("Login auth failure: ", err);
      setErrorMsg(err.message || "Error al iniciar sesión con Google.");
    } finally {
      setAuthLoading(false);
    }
  };

  // Sign Out
  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setOrders([]);
      setProducts([]);
    } catch (err) {
      console.error("Logout failure: ", err);
    }
  };

  // Change Order Status
  const handleUpdateOrderStatus = async (orderId: string, newStatus: 'pendiente' | 'procesado' | 'entregado') => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) => 
        prev.map((ord) => ord.id === orderId ? { ...ord, status: newStatus } : ord)
      );
    } catch (err) {
      alert("Error al actualizar estado del pedido.");
    }
  };

  // Delete Order Record
  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm("¿Está seguro de eliminar completamente este pedido? Esta acción es irreversible.")) return;
    try {
      await deleteOrder(orderId);
      setOrders((prev) => prev.filter((ord) => ord.id !== orderId));
    } catch (err) {
      alert("Error al eliminar el pedido.");
    }
  };

  // Delete Catalog Product
  const handleDeleteProduct = async (productDocId: string | undefined) => {
    if (!productDocId) return;
    if (!confirm("¿Está seguro de eliminar este producto del catálogo?")) return;
    try {
      await deleteProduct(productDocId);
      setProducts((prev) => prev.filter((prd) => prd.id !== productDocId));
      onRefreshCatalog();
    } catch (err) {
      alert("Error al eliminar producto.");
    }
  };

  // Edit Triggering
  const handleStartEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setFormData({
      codigo_catalogo: prod.codigo_catalogo,
      nombre: prod.nombre,
      descripcion: prod.descripcion,
      precio_normal: String(prod.precio_normal),
      precio_oferta: String(prod.precio_oferta),
      marca: prod.marca,
      categoria: prod.categoria,
      imagen_url: prod.imagen_url,
      destacado: prod.destacado
    });
    setShowProductForm(true);
  };

  const handleStartNewProduct = () => {
    setEditingProduct(null);
    setFormData({
      codigo_catalogo: '',
      nombre: '',
      descripcion: '',
      precio_normal: '',
      precio_oferta: '',
      marca: 'esika',
      categoria: 'Maquillaje',
      imagen_url: sampleImages[0].url,
      destacado: false
    });
    setShowProductForm(true);
  };

  // Submit Product Creation/Update
  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.codigo_catalogo || !formData.nombre || !formData.precio_normal || !formData.precio_oferta) {
      alert("Por favor rellene los campos obligatorios (*)");
      return;
    }

    setFormSubmitting(true);
    try {
      const productPayload: Omit<Product, 'id'> = {
        codigo_catalogo: formData.codigo_catalogo.trim(),
        nombre: formData.nombre.trim(),
        descripcion: formData.descripcion.trim(),
        precio_normal: Number(formData.precio_normal),
        precio_oferta: Number(formData.precio_oferta),
        marca: formData.marca,
        categoria: formData.categoria,
        imagen_url: formData.imagen_url.trim() || sampleImages[0].url,
        destacado: formData.destacado
      };

      if (editingProduct && editingProduct.id) {
        await updateProduct(editingProduct.id, productPayload);
        alert("¡Producto actualizado exitosamente!");
      } else {
        await createProduct(productPayload);
        alert("¡Producto agregado exitosamente al catálogo!");
      }

      setShowProductForm(false);
      setEditingProduct(null);
      loadAdminData();
      onRefreshCatalog();
    } catch (err) {
      console.error("Error saving product: ", err);
      alert("Hubo un error al guardar el producto en Firestore. Revise sus permisos o la conexión.");
    } finally {
      setFormSubmitting(false);
    }
  };

  // Filter orders
  const filteredOrders = orders.filter((ord) => {
    if (orderFilter === 'todos') return true;
    return ord.status === orderFilter;
  });

  // Filter products for the admin panel search view
  const filteredProducts = products.filter((prd) => {
    if (productBrandFilter === 'todas') return true;
    return prd.marca === productBrandFilter;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity" 
      />

      {/* Main Admin Console Container */}
      <div className="relative w-full max-w-5xl bg-[#FAF9F5] h-full shadow-2xl flex flex-col z-10 animate-fade-in border-l border-stone-200">
        
        {/* TOP STATUS BAR & HEADER */}
        <div className="bg-[#121E19] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center font-bold text-sm">
              👑
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">Panel Administrador Exclusivo</h2>
              <p className="text-[10px] text-stone-300 font-mono uppercase tracking-wide">
                Control de Catálogo y Pedidos • Milena Tigua
              </p>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="text-stone-300 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* LOADING AUTH */}
        {authLoading ? (
          <div className="flex-1 flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#121E19] mb-4" />
            <p className="text-stone-500 text-xs font-mono uppercase tracking-wider">Verificando Credenciales del Propietario...</p>
          </div>
        ) : !user ? (
          /* LOGIN PROMPT */
          <div className="flex-1 flex items-center justify-center p-6 bg-[#FAF9F5]">
            <div className="bg-white rounded-2xl border border-stone-200 shadow-xl max-w-md w-full p-8 text-center space-y-6">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-600 border border-amber-200">
                <ShieldAlert size={28} />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-stone-800">Acceso Restringido</h3>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Para ver pedidos de clientes y administrar el stock de Ésika, Cyzone y L'bel, por favor inicia sesión con tu cuenta de Google autorizada.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-50 text-rose-700 text-xs rounded-lg border border-rose-100 font-mono text-left leading-tight break-all">
                  ⚠ Error: {errorMsg}
                </div>
              )}

              <button
                onClick={handleGoogleLogin}
                className="w-full bg-[#121E19] text-amber-300 py-3 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-slate-800 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md border border-white/5"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google Logo" className="w-4 h-4 bg-white rounded-full p-0.5" />
                Iniciar Sesión con Google
              </button>
              <div className="text-[10px] text-stone-400 uppercase tracking-widest font-mono">
                Solo mile.tigua@gmail.com
              </div>
            </div>
          </div>
        ) : !isAdminUser ? (
          /* ACCESS DENIED USER LOGGED IN IS NOT MILE */
          <div className="flex-1 flex items-center justify-center p-6 bg-[#FAF9F5]">
            <div className="bg-white rounded-2xl border border-rose-300/60 shadow-xl max-w-md w-full p-8 text-center space-y-6">
              <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto text-rose-600 border border-rose-200">
                <ShieldAlert size={28} />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-rose-900">Usted No Es Administradora</h3>
                <p className="text-xs text-stone-500 leading-relaxed">
                  El panel está protegido para uso exclusivo de <strong className="text-stone-800">Milena Tigua</strong> (<em className="text-stone-600 font-medium">mile.tigua@gmail.com</em>).
                </p>
                <p className="text-[11px] text-slate-400">
                  Usted inició sesión con la cuenta: <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-rose-700 font-bold">{user.email}</span>
                </p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleSignOut}
                  className="w-full py-2.5 border border-stone-300 rounded-lg text-xs font-bold hover:bg-stone-50 transition-all cursor-pointer flex items-center justify-center gap-1 text-stone-700"
                >
                  <LogOut size={14} /> Cambiar de Cuenta
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* VERIFIED ADMIN MODE INTERFACE */
          <div className="flex-1 flex flex-col overflow-hidden">
            
            {/* ADMIN NAV BAR */}
            <div className="bg-stone-100 border-b border-stone-200 py-3 px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex gap-3">
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`px-4 py-2 text-xs uppercase tracking-wider font-bold rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === 'orders' 
                      ? 'bg-rose-500 text-white shadow-xs' 
                      : 'bg-white hover:bg-stone-50 text-stone-700 border border-stone-200'
                  }`}
                >
                  <ShoppingBag size={14} />
                  <span>Pedidos Recibidos ({orders.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className={`px-4 py-2 text-xs uppercase tracking-wider font-bold rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === 'products' 
                      ? 'bg-rose-500 text-white shadow-xs' 
                      : 'bg-white hover:bg-stone-50 text-stone-700 border border-stone-200'
                  }`}
                >
                  <Package size={14} />
                  <span>Gestionar Catálogo ({products.length})</span>
                </button>
              </div>

              {/* LOGOUT INFO BUTTON */}
              <div className="flex items-center gap-3">
                <div className="text-right hidden md:block">
                  <div className="text-[10px] font-bold text-stone-500">Sesión iniciada con:</div>
                  <div className="text-xs font-mono text-stone-700 font-semibold">{user.email}</div>
                </div>
                <button
                  onClick={handleSignOut}
                  className="px-3 py-1.5 bg-stone-200 hover:bg-rose-100 hover:text-rose-700 text-stone-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                  title="Cerrar Sesión Administración"
                >
                  <LogOut size={13} />
                  <span>Salir</span>
                </button>
              </div>
            </div>

            {/* TAB CONTENT SCROLLABLE AREA */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* STATUS INDICATOR OR WARNINGS */}
              {errorMsg && (
                <div className="p-3 bg-rose-50 text-rose-700 text-xs rounded-lg border border-rose-100 flex items-center gap-2 animate-fade-in">
                  <ShieldAlert size={16} />
                  <span>{errorMsg}</span>
                  <button onClick={() => setErrorMsg(null)} className="ml-auto text-rose-400 hover:text-rose-600"><X size={14} /></button>
                </div>
              )}

              {/* TAB 1: ORDERS CONTROL MODULE */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  {/* Filters and Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border shadow-2xs">
                    <div className="flex items-center gap-2">
                      <Filter size={14} className="text-stone-400" />
                      <span className="text-xs uppercase tracking-wider font-bold text-stone-500">Filtrar Pedidos:</span>
                      <select
                        value={orderFilter}
                        onChange={(e: any) => setOrderFilter(e.target.value)}
                        className="p-1 border border-stone-200 rounded text-xs focus:outline-hidden bg-stone-50"
                      >
                        <option value="todos">Todos los Estados</option>
                        <option value="pendiente">Pendientes</option>
                        <option value="procesado">Procesados</option>
                        <option value="entregado">Entregados</option>
                      </select>
                    </div>

                    <button
                      onClick={loadAdminData}
                      disabled={dataLoading}
                      className="px-3 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
                    >
                      <RefreshCw size={12} className={dataLoading ? "animate-spin" : ""} />
                      <span>Actualizar Datos</span>
                    </button>
                  </div>

                  {/* Loading data state */}
                  {dataLoading && orders.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-2xl border border-stone-200">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500 mx-auto mb-3" />
                      <p className="text-stone-400 text-xs">Cargando base de datos de órdenes...</p>
                    </div>
                  )}

                  {/* Empty state orders list */}
                  {!dataLoading && filteredOrders.length === 0 && (
                    <div className="text-center py-16 bg-white rounded-2xl border border-stone-200/60 text-stone-400 text-xs">
                      No se encontraron pedidos con el estado seleccionado ({orderFilter}).
                    </div>
                  )}

                  {/* Orders loop */}
                  {filteredOrders.map((ord) => (
                    <div 
                      key={ord.id}
                      className={`bg-white rounded-2xl border ${
                        ord.status === 'pendiente' ? 'border-amber-300 bg-amber-50/5' :
                        ord.status === 'procesado' ? 'border-blue-200' : 'border-stone-200'
                      } shadow-xs p-5 space-y-4`}
                    >
                      {/* Order top line info */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between border-b pb-3 gap-2">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-stone-400 text-xs font-semibold">
                              ID: #{ord.id?.slice(-6).toUpperCase() || 'N/A'}
                            </span>
                            <span className={`text-[10px] font-black uppercase rounded-full px-2.5 py-0.5 ${
                              ord.status === 'pendiente' ? 'bg-amber-100 text-amber-800' :
                              ord.status === 'procesado' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                            }`}>
                              {ord.status}
                            </span>
                          </div>
                          <div className="text-[10px] text-stone-400 font-mono flex items-center gap-1">
                            <Calendar size={11} />
                            <span>Fecha: {ord.fecha_creacion}</span>
                          </div>
                        </div>

                        {/* Order action status buttons */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] uppercase font-bold text-stone-400 mr-1 hidden sm:inline">Acción:</span>
                          {ord.status !== 'pendiente' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(ord.id!, 'pendiente')}
                              className="px-2 py-1 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-200 rounded-md text-[10px] font-bold transition-all cursor-pointer"
                            >
                              Volver a Pendiente
                            </button>
                          )}
                          {ord.status !== 'procesado' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(ord.id!, 'procesado')}
                              className="px-2 py-1 bg-blue-100 hover:bg-blue-200 text-blue-900 border border-blue-200 rounded-md text-[10px] font-bold transition-all cursor-pointer"
                            >
                              Marcar Procesado
                            </button>
                          )}
                          {ord.status !== 'entregado' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(ord.id!, 'entregado')}
                              className="px-2 py-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-200 rounded-md text-[10px] font-bold transition-all cursor-pointer"
                            >
                              Marcar Entregado ✓
                            </button>
                          )}
                          
                          <button
                            onClick={() => handleDeleteOrder(ord.id!)}
                            className="p-1 px-2.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-md border border-stone-200 hover:border-rose-300 transition-all cursor-pointer ml-auto"
                            title="Eliminar de base de datos"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      {/* Detail customer metadata */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        <div className="space-y-1">
                          <span className="font-bold text-stone-500 uppercase text-[9px] block">Cliente</span>
                          <strong className="text-stone-800 text-sm block">{ord.nombre_cliente}</strong>
                          <div className="flex items-center gap-1 text-stone-500 select-all">
                            <Phone size={12} className="text-stone-400" />
                            <span>{ord.telefono_cliente}</span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="font-bold text-stone-500 uppercase text-[9px] block">Dirección de Despacho</span>
                          <div 
                            className="text-stone-700 leading-normal"
                            dangerouslySetInnerHTML={{ __html: ord.direccion_cliente }}
                          />
                        </div>

                        <div className="space-y-1.5 p-3 rounded-xl border border-stone-200 bg-stone-50">
                          <span className="font-bold text-stone-500 uppercase text-[9px] block">Detalle de Cobro (50% / 50%)</span>
                          <div className="flex justify-between items-center text-stone-600">
                            <span>Subtotal:</span>
                            <span className="font-semibold">${ord.total_pedido.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between items-center text-amber-800 font-bold">
                            <span>Abonado hoy (50%):</span>
                            <span>${ord.abono_requerido.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between items-center text-stone-700 font-semibold border-t pt-1 border-dashed">
                            <span>Cobrar al entregar:</span>
                            <span>${ord.saldo_recibir.toFixed(2)}</span>
                          </div>
                          <div className="text-[9px] uppercase tracking-wider font-black text-stone-400 mt-1 flex items-center gap-1 leading-none pt-0.5">
                            <CreditCard size={10} />
                            <span>Abono: {ord.metodo_abono === 'transferencia' ? 'BANCO (TRANS)' : 'CORRESPONSAL'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Detalle Products text description */}
                      <div className="bg-stone-100 rounded-xl p-3 border">
                        <span className="font-bold text-stone-500 uppercase text-[9px] block mb-1">Productos de la Orden</span>
                        <pre className="font-sans text-xs text-stone-700 whitespace-pre-wrap leading-relaxed select-all">
                          {ord.productos_resumen}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 2: PRODUCT MANAGEMENT MODULE */}
              {activeTab === 'products' && (
                <div className="space-y-4">
                  {/* Actions Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border shadow-2xs">
                    <div className="flex items-center gap-2">
                      <Filter size={14} className="text-stone-400" />
                      <span className="text-xs uppercase tracking-wider font-bold text-stone-500">Filtrar Marca:</span>
                      <select
                        value={productBrandFilter}
                        onChange={(e: any) => setProductBrandFilter(e.target.value)}
                        className="p-1 border border-stone-200 rounded text-xs focus:outline-hidden bg-stone-50"
                      >
                        <option value="todas">Todas las Marcas</option>
                        <option value="esika">Ésika</option>
                        <option value="cyzone">Cyzone</option>
                        <option value="lbel">L'Bel</option>
                      </select>
                    </div>

                    <button
                      onClick={handleStartNewProduct}
                      className="px-3.5 py-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Plus size={14} />
                      <span>Agregar Producto Al Catálogo</span>
                    </button>
                  </div>

                  {/* Catalog display list */}
                  <div className="bg-white rounded-2xl border shadow-xs overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-stone-100 border-b border-stone-200 text-stone-500 text-[10px] uppercase font-bold tracking-wider">
                          <th className="p-4">Imagen / Producto</th>
                          <th className="p-4">Cód. Catálogo</th>
                          <th className="p-4">Marca & Categoría</th>
                          <th className="p-4">Precios (Reg / List)</th>
                          <th className="p-4 text-center">Destacado</th>
                          <th className="p-4 text-right">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 text-xs">
                        {filteredProducts.map((prd) => (
                          <tr key={prd.id} className="hover:bg-stone-50 transition-colors">
                            <td className="p-4 flex items-center gap-3">
                              <img src={prd.imagen_url} alt={prd.nombre} className="w-10 h-10 object-cover rounded-md border" />
                              <div className="space-y-0.5">
                                <strong className="text-stone-800 font-bold block leading-snug line-clamp-1">{prd.nombre}</strong>
                                <span className="text-stone-400 text-[10px] block line-clamp-1">{prd.descripcion}</span>
                              </div>
                            </td>
                            <td className="p-4 font-mono font-bold text-stone-600">{prd.codigo_catalogo}</td>
                            <td className="p-4 space-y-0.5">
                              <span className={`text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-xs inline-block text-white ${
                                prd.marca === 'esika' ? 'bg-[#bd1f2d]' :
                                prd.marca === 'cyzone' ? 'bg-[#fa2a74]' : 'bg-[#151515]'
                              }`}>
                                {prd.marca.toUpperCase()}
                              </span>
                              <span className="text-[10px] text-stone-400 block">{prd.categoria}</span>
                            </td>
                            <td className="p-4">
                              <span className="text-stone-400 line-through text-[10px] block">${prd.precio_normal.toFixed(2)}</span>
                              <span className="text-rose-600 font-black">${prd.precio_oferta.toFixed(2)}</span>
                            </td>
                            <td className="p-4 text-center">
                              {prd.destacado ? (
                                <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 font-black text-[9px] uppercase px-1.5 py-0.5 rounded-sm">
                                  <Sparkles size={10} /> SÍ
                                </span>
                              ) : <span className="text-stone-300 text-[10px]">No</span>}
                            </td>
                            <td className="p-4 text-right">
                              <div className="inline-flex gap-1">
                                <button
                                  onClick={() => handleStartEditProduct(prd)}
                                  className="p-1 px-2 border border-stone-300 rounded hover:bg-stone-100 text-slate-700 transition"
                                  title="Editar"
                                >
                                  <Edit2 size={12} />
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(prd.id)}
                                  className="p-1 px-2 border border-stone-300 rounded hover:bg-rose-50 text-rose-600 hover:border-rose-300 transition"
                                  title="Eliminar"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                </div>
              )}

            </div>
          </div>
        )}

        {/* MODAL FORM FOR NEW/EDIT PRODUCT */}
        {showProductForm && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden max-h-[90vh] flex flex-col justify-between border border-stone-200 animate-fade-in">
              
              <div className="p-5 border-b border-stone-100 flex justify-between items-center bg-[#FAF9F5]">
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
                  {editingProduct ? 'Editar Producto del Catálogo' : 'Añadir Nuevo Producto al Inventario'}
                </h4>
                <button 
                  onClick={() => setShowProductForm(false)}
                  className="text-stone-400 hover:text-stone-600 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="p-6 space-y-4 overflow-y-auto max-h-[65vh]">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">Cód. Catálogo *</label>
                    <input 
                      type="text"
                      required
                      value={formData.codigo_catalogo}
                      onChange={(e) => setFormData({ ...formData, codigo_catalogo: e.target.value })}
                      className="w-full p-2 border border-stone-300 rounded-lg text-xs"
                      placeholder="Ej: 32675"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">Nombre Comercial *</label>
                    <input 
                      type="text"
                      required
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full p-2 border border-stone-300 rounded-lg text-xs"
                      placeholder="Ej: Perfume Red Power"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">Marca del Catálogo *</label>
                    <select
                      value={formData.marca}
                      onChange={(e) => setFormData({ ...formData, marca: e.target.value as any })}
                      className="w-full p-2 border border-stone-300 rounded-lg text-xs bg-white"
                    >
                      <option value="esika">Ésika</option>
                      <option value="cyzone">Cyzone</option>
                      <option value="lbel">L'Bel</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">Categoría del Producto *</label>
                    <select
                      value={formData.categoria}
                      onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                      className="w-full p-2 border border-stone-300 rounded-lg text-xs bg-white"
                    >
                      <option value="Ofertas">Ofertas</option>
                      <option value="Fragancias">Fragancias</option>
                      <option value="Maquillaje">Maquillaje</option>
                      <option value="Cuidado Personal">Cuidado Personal</option>
                      <option value="Tratamiento Facial">Tratamiento Facial</option>
                      <option value="Hombres">Hombres</option>
                      <option value="Niños">Niños</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">Precio Normal / Catálogo *</label>
                    <input 
                      type="number"
                      step="0.01"
                      required
                      value={formData.precio_normal}
                      onChange={(e) => setFormData({ ...formData, precio_normal: e.target.value })}
                      className="w-full p-2 border border-stone-300 rounded-lg text-xs"
                      placeholder="Ej: 32.50"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">Precio Oferta de Venta *</label>
                    <input 
                      type="number"
                      step="0.01"
                      required
                      value={formData.precio_oferta}
                      onChange={(e) => setFormData({ ...formData, precio_oferta: e.target.value })}
                      className="w-full p-2 border border-stone-300 rounded-lg text-xs bg-rose-50 border-rose-300 text-rose-950 font-bold"
                      placeholder="Ej: 16.25 (Pata 50/50)"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">URL de la Imagen *</label>
                  <input 
                    type="text"
                    required
                    value={formData.imagen_url}
                    onChange={(e) => setFormData({ ...formData, imagen_url: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded-lg text-xs"
                    placeholder="Ingrese enlace de imagen del producto"
                  />
                  {/* Stock selections */}
                  <div className="pt-2 flex flex-wrap gap-1 items-center">
                    <span className="text-[10px] text-stone-400 uppercase font-mono mr-1">Rápidos:</span>
                    {sampleImages.map((samp, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFormData({ ...formData, imagen_url: samp.url })}
                        className="text-[9px] bg-stone-100 border text-stone-600 p-1 rounded-sm hover:bg-rose-50 transition cursor-pointer"
                      >
                        {samp.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">Descripción del Catálogo</label>
                  <textarea 
                    value={formData.descripcion}
                    onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded-lg text-xs h-20 resize-none"
                    placeholder="Propiedades, beneficios, tono, etc."
                  />
                </div>

                <div className="p-3 bg-stone-50 rounded-xl border flex items-center justify-between">
                  <div>
                    <strong className="text-xs text-stone-800 block">¿Producto Destacado del Mes?</strong>
                    <span className="text-[10px] text-stone-400">Mostrará un ícono de estrellas doradas en la portada del catálogo</span>
                  </div>
                  <input 
                    type="checkbox"
                    checked={formData.destacado}
                    aria-label="Destacar producto"
                    onChange={(e) => setFormData({ ...formData, destacado: e.target.checked })}
                    className="w-4 h-4 text-rose-500 focus:ring-rose-400 select-none cursor-pointer"
                  />
                </div>

                <div className="pt-4 border-t flex gap-2">
                  <button 
                    type="button" 
                    onClick={() => setShowProductForm(false)}
                    className="w-1/3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg text-xs font-bold cursor-pointer"
                  >
                    Regresar
                  </button>
                  <button 
                    type="submit" 
                    disabled={formSubmitting}
                    className="w-2/3 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-xs font-bold transition-all text-center flex items-center justify-center cursor-pointer disabled:opacity-50"
                  >
                    {formSubmitting ? 'Guardando en base de datos...' : 'Guardar Producto ✓'}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
