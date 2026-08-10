import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Plus, 
  Minus, 
  Star, 
  Check, 
  QrCode, 
  CreditCard, 
  Receipt, 
  Tag, 
  Sparkles, 
  Package, 
  Trash2,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ShopProduct, CartItem, UserRole, Order, Student } from '../types';

interface ShopViewProps {
  products: ShopProduct[];
  cartItems: CartItem[];
  role: UserRole;
  currentStudent: Student;
  onAddToCart: (product: ShopProduct, size?: string, flavor?: string) => void;
  onUpdateCartQuantity: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  onAddNewProduct: (product: ShopProduct) => void;
  onCompleteOrder: (order: Order) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  products,
  cartItems,
  role,
  currentStudent,
  onAddToCart,
  onUpdateCartQuantity,
  onRemoveFromCart,
  onClearCart,
  onAddNewProduct,
  onCompleteOrder
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Product details modal
  const [activeProduct, setActiveProduct] = useState<ShopProduct | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedFlavor, setSelectedFlavor] = useState<string>('');

  // Cart & Checkout drawer
  const [showCartDrawer, setShowCartDrawer] = useState<boolean>(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card' | 'gym_invoice'>('pix');
  const [couponCode, setCouponCode] = useState<string>('');
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [orderCompleted, setOrderCompleted] = useState<Order | null>(null);

  // Instructor Add Product Modal
  const [showAddProdModal, setShowAddProdModal] = useState<boolean>(false);
  const [newProdName, setNewProdName] = useState<string>('');
  const [newProdCat, setNewProdCat] = useState<'Vestuário' | 'Acessórios' | 'Suplementos' | 'Equipamentos'>('Vestuário');
  const [newProdPrice, setNewProdPrice] = useState<number>(79.90);
  const [newProdDesc, setNewProdDesc] = useState<string>('');
  const [newProdImage, setNewProdImage] = useState<string>('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80');

  const categories = ['Todos', 'Vestuário', 'Acessórios', 'Suplementos', 'Equipamentos'];

  const filteredProducts = products.filter(p => {
    const matchesCat = selectedCategory === 'Todos' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = subtotal * couponDiscount;
  const grandTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'PULSE10') {
      setCouponDiscount(0.10); // 10% off
    } else {
      alert('Cupom inválido. Experimente usar "PULSE10" para 10% de desconto!');
    }
  };

  const handleOpenProductModal = (product: ShopProduct) => {
    setActiveProduct(product);
    setSelectedSize(product.sizes ? product.sizes[0] : '');
    setSelectedFlavor(product.flavors ? product.flavors[0] : '');
  };

  const handleConfirmAddToCart = () => {
    if (!activeProduct) return;
    onAddToCart(activeProduct, selectedSize, selectedFlavor);
    setActiveProduct(null);
  };

  const handleProcessCheckout = () => {
    if (cartItems.length === 0) return;

    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      items: [...cartItems],
      totalAmount: grandTotal,
      paymentMethod,
      status: 'completed',
      createdAt: new Date().toISOString().split('T')[0]
    };

    onCompleteOrder(newOrder);
    setOrderCompleted(newOrder);
    onClearCart();
    setShowCheckoutModal(false);

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#f97316', '#eab308', '#22c55e', '#ffffff']
    });
  };

  const handleSaveNewProduct = () => {
    if (!newProdName) return;

    const newProd: ShopProduct = {
      id: `prod_${Date.now()}`,
      name: newProdName,
      category: newProdCat,
      price: newProdPrice,
      image: newProdImage,
      description: newProdDesc || 'Produto oficial Pulse Gym.',
      inStock: 25,
      rating: 5.0,
      badge: 'Novo'
    };

    onAddNewProduct(newProd);
    setShowAddProdModal(false);
    setNewProdName('');
    setNewProdDesc('');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-[#1F1F1F] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-[#F27D26] uppercase tracking-widest mb-1">
            <ShoppingBag className="w-4 h-4 text-[#F27D26]" />
            <span>Loja Oficial Pulse Gym</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-tight">
            Vestuário, Acessórios & Suplementos
          </h1>
          <p className="text-sm text-zinc-400 mt-0.5">
            Artigos de alta performance com a identidade visual preta & laranja da academia.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {role === 'instructor' && (
            <button
              onClick={() => setShowAddProdModal(true)}
              className="px-4 py-2.5 bg-[#111111] hover:bg-[#1A1A1A] text-white font-bold text-xs rounded-full border border-[#1F1F1F] flex items-center space-x-1.5 cursor-pointer uppercase tracking-wider"
            >
              <Plus className="w-4 h-4 text-[#F27D26]" />
              <span>Cadastrar Novo Produto</span>
            </button>
          )}

          <button
            onClick={() => setShowCartDrawer(true)}
            className="px-5 py-2.5 bg-[#F27D26] hover:opacity-90 text-black font-black text-xs uppercase tracking-wider rounded-full shadow-lg flex items-center space-x-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-black" />
            <span>Ver Carrinho ({cartItems.reduce((sum, i) => sum + i.quantity, 0)})</span>
          </button>
        </div>
      </div>

      {/* Categories & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1A1A1A] text-[#F27D26] border border-[#F27D26]/40 font-black shadow-md'
                  : 'bg-[#0A0A0A] text-zinc-500 hover:text-white hover:bg-[#111111] border border-[#1F1F1F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Buscar camisetas, garrafas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0A0A0A] border border-[#1F1F1F] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#F27D26]"
          />
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div
            key={product.id}
            className="bg-[#0A0A0A] border border-[#1F1F1F] hover:border-[#F27D26]/40 rounded-3xl overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            {/* Image Container */}
            <div className="relative h-52 overflow-hidden bg-[#050505]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {product.badge && (
                <span className="absolute top-3 left-3 bg-[#F27D26] text-black font-black text-[10px] uppercase px-2.5 py-1 rounded-full shadow-md">
                  {product.badge}
                </span>
              )}
              <div className="absolute top-3 right-3 bg-[#050505]/80 backdrop-blur-md px-2 py-1 rounded-lg text-amber-400 text-[11px] font-bold flex items-center space-x-1 border border-[#1F1F1F]">
                <Star className="w-3 h-3 fill-amber-400" />
                <span>{product.rating}</span>
              </div>
            </div>

            {/* Details */}
            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#F27D26] tracking-wider">{product.category}</span>
                <h3 className="text-sm font-bold text-white mt-1 group-hover:text-[#F27D26] transition-colors line-clamp-1">{product.name}</h3>
                <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">{product.description}</p>
              </div>

              <div>
                <div className="flex items-baseline space-x-2 my-2">
                  <span className="text-lg font-black text-white">R$ {product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-zinc-500 line-through">R$ {product.originalPrice.toFixed(2)}</span>
                  )}
                </div>

                <button
                  onClick={() => handleOpenProductModal(product)}
                  className="w-full py-2.5 bg-[#111111] hover:bg-[#F27D26] text-zinc-200 hover:text-black font-extrabold text-xs rounded-xl border border-[#1F1F1F] hover:border-[#F27D26] transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Selecionar & Adicionar</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Product Detail Modal */}
      {activeProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setActiveProduct(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex gap-4 items-start">
              <img src={activeProduct.image} alt={activeProduct.name} className="w-28 h-28 rounded-2xl object-cover shrink-0" />
              <div>
                <span className="text-[10px] font-bold uppercase text-orange-400">{activeProduct.category}</span>
                <h3 className="text-lg font-black text-white">{activeProduct.name}</h3>
                <p className="text-lg font-black text-orange-400 mt-1">R$ {activeProduct.price.toFixed(2)}</p>
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950 p-3 rounded-xl border border-zinc-800">
              {activeProduct.description}
            </p>

            {/* Size Selector */}
            {activeProduct.sizes && (
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase">Escolha o Tamanho:</label>
                <div className="flex gap-2">
                  {activeProduct.sizes.map(sz => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-orange-500 text-zinc-950 border-orange-500'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Flavor Selector */}
            {activeProduct.flavors && (
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase">Escolha o Sabor:</label>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.flavors.map(fl => (
                    <button
                      key={fl}
                      onClick={() => setSelectedFlavor(fl)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        selectedFlavor === fl
                          ? 'bg-orange-500 text-zinc-950 border-orange-500'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      {fl}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleConfirmAddToCart}
              className="w-full py-3.5 bg-orange-500 hover:bg-orange-400 text-zinc-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Adicionar ao Carrinho</span>
            </button>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {showCartDrawer && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="bg-zinc-900 w-full max-w-md h-full p-6 flex flex-col justify-between shadow-2xl border-l border-zinc-800">
            
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <h3 className="text-lg font-black text-white flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-orange-500" />
                  <span>Seu Carrinho de Compras</span>
                </h3>
                <button onClick={() => setShowCartDrawer(false)} className="text-zinc-400 hover:text-white cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart List */}
              <div className="mt-4 space-y-3 max-h-[50vh] overflow-y-auto pr-1">
                {cartItems.length === 0 ? (
                  <p className="text-xs text-zinc-500 text-center py-12">Seu carrinho está vazio.</p>
                ) : (
                  cartItems.map(item => (
                    <div key={item.product.id} className="p-3 bg-zinc-950 rounded-2xl border border-zinc-800 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                          <p className="text-xs font-bold text-white line-clamp-1">{item.product.name}</p>
                          <p className="text-[10px] text-orange-400 font-semibold">
                            R$ {item.product.price.toFixed(2)} {item.selectedSize ? `• Tam: ${item.selectedSize}` : ''} {item.selectedFlavor ? `• ${item.selectedFlavor}` : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => onUpdateCartQuantity(item.product.id, item.quantity - 1)}
                          className="w-6 h-6 bg-zinc-800 text-zinc-300 rounded flex items-center justify-center font-bold text-xs"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold text-white">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateCartQuantity(item.product.id, item.quantity + 1)}
                          className="w-6 h-6 bg-zinc-800 text-zinc-300 rounded flex items-center justify-center font-bold text-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-zinc-800">
                {/* Coupon Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Cupom (use PULSE10)"
                    value={couponCode}
                    onChange={e => setCouponCode(e.target.value)}
                    className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-orange-400 font-bold text-xs rounded-xl border border-zinc-700 cursor-pointer"
                  >
                    Aplicar
                  </button>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-zinc-400">
                    <span>Subtotal:</span>
                    <span>R$ {subtotal.toFixed(2)}</span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>Desconto (10%):</span>
                      <span>- R$ {discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-white font-black text-sm pt-2 border-t border-zinc-800">
                    <span>Total Final:</span>
                    <span className="text-orange-400">R$ {grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowCartDrawer(false);
                    setShowCheckoutModal(true);
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-600 text-zinc-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-xl cursor-pointer"
                >
                  Ir para o Pagamento
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <h3 className="text-lg font-black text-white">Finalizar Pedido na Loja</h3>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-zinc-400 uppercase">Selecione a Forma de Pagamento:</label>
              
              <button
                onClick={() => setPaymentMethod('pix')}
                className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between cursor-pointer ${
                  paymentMethod === 'pix' ? 'bg-orange-500/10 border-orange-500 text-white' : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <QrCode className="w-4 h-4 text-orange-500" />
                  <span className="text-xs font-bold">PIX Instantâneo (Retirada na Recepção)</span>
                </div>
              </button>

              <button
                onClick={() => setPaymentMethod('gym_invoice')}
                className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between cursor-pointer ${
                  paymentMethod === 'gym_invoice' ? 'bg-orange-500/10 border-orange-500 text-white' : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Receipt className="w-4 h-4 text-orange-500" />
                  <span className="text-xs font-bold">Lançar na Próxima Fatura da Academia</span>
                </div>
              </button>
            </div>

            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 text-xs">
              <p className="text-zinc-400">Total a pagar: <strong className="text-orange-400 text-sm">R$ {grandTotal.toFixed(2)}</strong></p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="flex-1 py-3 bg-zinc-800 text-zinc-300 font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleProcessCheckout}
                className="flex-1 py-3 bg-orange-500 text-zinc-950 font-black text-xs uppercase rounded-xl shadow-lg cursor-pointer"
              >
                Confirmar Compra
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Instructor Add Product Modal */}
      {showAddProdModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-black text-white">Cadastrar Produto na Loja</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Nome do Produto</label>
                <input
                  type="text"
                  placeholder="Ex: Regata Fit Black"
                  value={newProdName}
                  onChange={e => setNewProdName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">Categoria</label>
                  <select
                    value={newProdCat}
                    onChange={e => setNewProdCat(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  >
                    <option value="Vestuário">Vestuário</option>
                    <option value="Acessórios">Acessórios</option>
                    <option value="Suplementos">Suplementos</option>
                    <option value="Equipamentos">Equipamentos</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">Preço (R$)</label>
                  <input
                    type="number"
                    value={newProdPrice}
                    onChange={e => setNewProdPrice(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Descrição</label>
                <textarea
                  placeholder="Detalhes do material, tecnologia..."
                  value={newProdDesc}
                  onChange={e => setNewProdDesc(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white h-20"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowAddProdModal(false)}
                className="px-4 py-2 bg-zinc-800 text-zinc-300 font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveNewProduct}
                className="px-5 py-2 bg-orange-500 text-zinc-950 font-bold text-xs rounded-xl shadow-lg cursor-pointer"
              >
                Cadastrar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
