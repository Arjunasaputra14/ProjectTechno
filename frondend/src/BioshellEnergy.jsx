import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Phone, Mail, MapPin, ChevronRight } from 'lucide-react';

export default function PalmShellWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const products = [
    {
      id: 1,
      name: "Cangkang Kelapa Sawit Dura",
      type: "Dura",
      price: "Rp 850.000/ton",
      priceNum: 850000,
      image: "https://images.unsplash.com/photo-1587049352846-4a222e784e38?w=400&h=300&fit=crop",
      description: "Cangkang tebal, kualitas premium"
    },
    {
      id: 2,
      name: "Cangkang Kelapa Sawit Tenera",
      type: "Tenera",
      price: "Rp 750.000/ton",
      priceNum: 750000,
      image: "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=400&h=300&fit=crop",
      description: "Cangkang sedang, paling umum digunakan"
    },
    {
      id: 3,
      name: "Cangkang Kelapa Sawit Pisifera",
      type: "Pisifera",
      price: "Rp 650.000/ton",
      priceNum: 650000,
      image: "https://images.unsplash.com/photo-1599509518485-f13e5ff97a74?w=400&h=300&fit=crop",
      description: "Cangkang tipis, untuk industri khusus"
    }
  ];

  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(cart.map(item => 
      item.cartId === cartId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.priceNum * item.quantity), 0);
  };

  const getTotalTons = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Keranjang belanja masih kosong!');
      return;
    }
    setShowCart(false);
    setShowCheckout(true);
  };

  const handleSubmitOrder = async (e) => {
  e.preventDefault();

  if (!orderForm.name || !orderForm.email || !orderForm.phone || !orderForm.address) {
    alert("Mohon lengkapi semua field yang wajib diisi!");
    return;
  }

  setIsSubmitting(true);

  try {
    const response = await fetch("http://localhost:3001/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customer: orderForm,
        cart,
        totalPrice: getTotalPrice(),
        totalTons: getTotalTons(),
        orderDate: new Date().toLocaleString("id-ID"),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengirim email");
    }


    setOrderForm({
      name: "",
      company: "",
      email: "",
      phone: "",
      address: "",
      notes: "",
    });

    setCart([]);
    setShowCheckout(false);

  } catch (error) {
    console.error(error);
    alert("❌ Terjadi kesalahan saat mengirim pesanan");
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <header className="bg-green-800 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <img src="Logo 1.png" alt="" width="80" />
              <h1 className="text-2xl font-bold">BioShell Energy</h1>
            </div>
            
            <div className="ml-auto flex items-center space-x-6">
  {/* NAV */}
  <nav className="hidden md:flex space-x-6">
    <a href="#home" className="hover:text-green-300 transition">Beranda</a>
    <a href="#products" className="hover:text-green-300 transition">Produk</a>
    <a href="#about" className="hover:text-green-300 transition">Tentang</a>
    <a href="#contact" className="hover:text-green-300 transition">Kontak</a>
  </nav>

  {/* CART */}
  <div className="relative">
    <ShoppingCart
      className="w-6 h-6 cursor-pointer hover:text-green-300"
      onClick={() => setShowCart(!showCart)}
    />
    {cart.length > 0 && (
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
        {cart.length}
      </span>
    )}
  </div>

  {/* HAMBURGER */}
  <button
    className="md:hidden"
    onClick={() => setIsMenuOpen(!isMenuOpen)}
  >
    {isMenuOpen ? <X /> : <Menu />}
  </button>
</div>

          </div>

          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-2">
              <a href="#home" className="block py-2 hover:text-green-300">Beranda</a>
              <a href="#products" className="block py-2 hover:text-green-300">Produk</a>
              <a href="#about" className="block py-2 hover:text-green-300">Tentang</a>
              <a href="#contact" className="block py-2 hover:text-green-300">Kontak</a>
            </nav>
          )}
        </div>
      </header>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setShowCart(false)}>
          <div 
            className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-green-800">Keranjang Belanja</h2>
                <button onClick={() => setShowCart(false)}>
                  <X className="w-6 h-6 text-gray-600 hover:text-red-600" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">Keranjang masih kosong</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map((item) => (
                      <div key={item.cartId} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1">
                            <h3 className="font-bold text-green-800">{item.name}</h3>
                            <p className="text-sm text-gray-600">{item.type}</p>
                            <p className="text-sm text-gray-600 mt-1">{item.price} / ton</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.cartId)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-3">
                            <span className="text-sm text-gray-600 font-semibold">Tonase:</span>
                            <div className="flex items-center border border-gray-300 rounded-lg">
                              <button
                                onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                                className="px-3 py-1 hover:bg-gray-200 transition"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => updateQuantity(item.cartId, parseInt(e.target.value) || 1)}
                                className="w-16 text-center border-x border-gray-300 py-1 focus:outline-none"
                                min="1"
                              />
                              <button
                                onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                                className="px-3 py-1 hover:bg-gray-200 transition"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-sm text-gray-600">ton</span>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-green-700">{formatRupiah(item.priceNum * item.quantity)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Total Tonase:</span>
                      <span className="font-semibold">{getTotalTons()} ton</span>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-bold">Total Harga:</span>
                      <span className="text-2xl font-bold text-green-700">
                        {formatRupiah(getTotalPrice())}
                      </span>
                    </div>
                    <button 
                      onClick={handleCheckout}
                      className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition"
                    >
                      Checkout Sekarang
                    </button>
                    <button 
                      onClick={() => setShowCart(false)}
                      className="w-full mt-2 bg-gray-200 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-300 transition"
                    >
                      Lanjut Belanja
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto">
          <div className="min-h-screen px-4 py-8 flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full">
              <div className="p-6 border-b">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-green-800">Checkout Pesanan</h2>
                  <button onClick={() => setShowCheckout(false)}>
                    <X className="w-6 h-6 text-gray-600 hover:text-red-600" />
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmitOrder} className="p-6">
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {/* Data Pelanggan */}
                  <div className="md:col-span-2 bg-green-50 p-4 rounded-lg">
                    <h3 className="font-bold text-green-800 mb-4">Informasi Pelanggan</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Nama Lengkap <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={orderForm.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Masukkan nama lengkap"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Nama Perusahaan
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={orderForm.company}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Masukkan nama perusahaan"
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={orderForm.email}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="ap0901466@gmail.com"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            No. Telepon <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={orderForm.phone}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            placeholder="08xx-xxxx-xxxx"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Alamat Lengkap <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          name="address"
                          value={orderForm.address}
                          onChange={handleInputChange}
                          required
                          rows="3"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Masukkan alamat lengkap pengiriman"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Catatan Tambahan
                        </label>
                        <textarea
                          name="notes"
                          value={orderForm.notes}
                          onChange={handleInputChange}
                          rows="2"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Catatan khusus untuk pesanan (opsional)"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Ringkasan Pesanan */}
                  <div className="md:col-span-2 bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-800 mb-4">Ringkasan Pesanan</h3>
                    
                    <div className="space-y-3 mb-4">
                      {cart.map((item, index) => (
                        <div key={item.cartId} className="flex justify-between items-center py-2 border-b">
                          <div>
                            <p className="font-semibold text-gray-800">{item.name}</p>
                            <p className="text-sm text-gray-600">{item.price} x {item.quantity} ton</p>
                          </div>
                          <p className="font-bold text-green-700">{formatRupiah(item.priceNum * item.quantity)}</p>
                        </div>
                      ))}
                    </div>

                    <div className="border-t-2 pt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">Total Tonase:</span>
                        <span className="font-semibold">{getTotalTons()} ton</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">Subtotal:</span>
                        <span className="font-semibold">{formatRupiah(getTotalPrice())}</span>
                      </div>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-gray-600">Jumlah Item:</span>
                        <span className="font-semibold">{cart.length} produk</span>
                      </div>
                      <div className="flex justify-between items-center text-xl">
                        <span className="font-bold">Total:</span>
                        <span className="font-bold text-green-700">{formatRupiah(getTotalPrice())}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tombol Submit */}
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowCheckout(false)}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-300 transition"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Memproses...' : 'Kirim Pesanan via Email'}
                  </button>
                </div>

                <p className="text-sm text-gray-500 text-center mt-4">
                  * Pesanan akan dikirim ke email perusahaan kami untuk diproses lebih lanjut
                </p>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-r from-green-700 to-green-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Supplier Cangkang Kelapa Sawit Terpercaya
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Kualitas Premium untuk Kebutuhan Industri Anda
          </p>
          <a 
            href="#products" 
            className="bg-white text-green-800 px-8 py-3 rounded-full font-semibold hover:bg-green-100 transition inline-flex items-center"
          >
            Lihat Produk <ChevronRight className="ml-2" />
          </a>
        </div>
      </section>

      {/* Penjelasan Jenis Cangkang */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-green-800">
            Jenis-Jenis Cangkang Kelapa Sawit
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Dura */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition border-4 border-yellow-400">
              <div className="mb-4">
                <img 
                  src="Dura.jpg" 
                  alt="Cangkang Kelapa Sawit Dura"
                  className="w-full h-48 object-cover rounded-lg shadow-md"
                />
              </div>
              <div className="bg-green-700 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                D
              </div>
              <h3 className="text-2xl font-bold text-green-800 mb-4 text-center">Dura</h3>
              <div className="space-y-3 text-gray-700">
                <p className="font-semibold text-green-700">Karakteristik:</p>
                <ul className="space-y-2 pl-4">
                  <li>• Cangkang sangat tebal (2-8 mm)</li>
                  <li>• Daging buah tipis (35-55%)</li>
                  <li>• Inti besar</li>
                  <li>• Kandungan minyak rendah</li>
                </ul>
                <p className="font-semibold text-green-700 mt-4">Kegunaan:</p>
                <p>Digunakan sebagai bahan bakar boiler, media tanam, dan bahan baku karbon aktif. Cocok untuk industri yang membutuhkan cangkang keras dan tahan lama.</p>
                <div className="bg-yellow-200 p-2 rounded mt-2 text-center">
                  <span className="font-bold text-yellow-800">⭐ PALING POPULER</span>
                </div>
              </div>
            </div>

            {/* Tenera */}
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition border-4 border-yellow-400">
              <div className="mb-4">
                <img 
                  src="Tenera.png" 
                  alt="Cangkang Kelapa Sawit Tenera"
                  className="w-full h-48 object-cover rounded-lg shadow-md"
                />
              </div>
              <div className="bg-yellow-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                T
              </div>
              <h3 className="text-2xl font-bold text-yellow-800 mb-4 text-center">Tenera</h3>
              <div className="space-y-3 text-gray-700">
                <p className="font-semibold text-yellow-700">Karakteristik:</p>
                <ul className="space-y-2 pl-4">
                  <li>• Cangkang sedang (0.5-4 mm)</li>
                  <li>• Daging buah tebal (60-96%)</li>
                  <li>• Inti sedang</li>
                  <li>• Kandungan minyak tinggi</li>
                  <li>• Hasil persilangan Dura × Pisifera</li>
                </ul>
                <p className="font-semibold text-yellow-700 mt-4">Kegunaan:</p>
                <p>Paling banyak dibudidayakan untuk produksi minyak sawit komersial. Cangkangnya digunakan untuk bahan bakar industri dan pupuk organik.</p>
                
              </div>
            </div>

            {/* Pisifera */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition border-4 border-yellow-400">
              <div className="mb-4">
                <img 
                  src="Pisifera.jpeg" 
                  alt="Cangkang Kelapa Sawit Pisifera"
                  className="w-full h-48 object-cover rounded-lg shadow-md"
                />
              </div>
              <div className="bg-blue-700 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                P
              </div>
              <h3 className="text-2xl font-bold text-blue-800 mb-4 text-center">Pisifera</h3>
              <div className="space-y-3 text-gray-700">
                <p className="font-semibold text-blue-700">Karakteristik:</p>
                <ul className="space-y-2 pl-4">
                  <li>• Cangkang sangat tipis/tanpa cangkang</li>
                  <li>• Daging buah sangat tebal</li>
                  <li>• Inti kecil atau tidak ada</li>
                  <li>• Jarang menghasilkan buah</li>
                  <li>• Steril atau semi-steril</li>
                </ul>
                <p className="font-semibold text-blue-700 mt-4">Kegunaan:</p>
                <p>Terutama digunakan sebagai tetua jantan dalam persilangan untuk menghasilkan varietas Tenera. Cangkangnya sangat terbatas dan digunakan untuk penelitian.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-green-800">
            Produk Kami
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {products.map(product => (
              <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <img src="Logo 1.png" alt="" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-green-800">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-green-700">{product.price}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition flex items-center"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Pesan
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-green-800 text-center">Tentang Kami</h2>
            
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 rounded-lg shadow-lg mb-8">
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                <span className="font-bold text-green-800">BioShell Energy</span> adalah perusahaan pelopor dalam penyediaan cangkang kelapa sawit berkualitas premium untuk berbagai kebutuhan industri di Indonesia. Berdiri sejak tahun 2024, kami telah membangun reputasi sebagai supplier terpercaya dengan komitmen tinggi terhadap kualitas produk dan kepuasan pelanggan.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Dengan fasilitas pengolahan modern dan jaringan perkebunan yang luas di Sumatera dan Kalimantan, kami mampu menyediakan pasokan cangkang kelapa sawit secara konsisten dengan standar kualitas internasional.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-green-600">
                <div className="text-4xl font-bold text-green-700 mb-2">2tahun+</div>
                <div className="text-gray-600 font-semibold">Tahun Pengalaman</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-yellow-600">
                <div className="text-4xl font-bold text-yellow-700 mb-2">50+</div>
                <div className="text-gray-600 font-semibold">Klien Terpercaya</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-600">
                <div className="text-4xl font-bold text-blue-700 mb-2">50K+</div>
                <div className="text-gray-600 font-semibold">Ton/Tahun Kapasitas</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-green-800 mb-4">🎯 Visi Kami</h3>
                <p className="text-gray-700 leading-relaxed">
                  Menjadi perusahaan terdepan dalam penyediaan bahan bakar biomassa berkelanjutan yang mendukung transisi energi hijau di Indonesia dan Asia Tenggara.
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-green-800 mb-4">💡 Misi Kami</h3>
                <p className="text-gray-700 leading-relaxed">
                  Menyediakan cangkang kelapa sawit berkualitas tinggi dengan harga kompetitif, pelayanan profesional, dan praktik bisnis yang berkelanjutan untuk mendukung industri energi terbarukan.
                </p>
              </div>
            </div>

            <div className="mt-8 bg-gradient-to-r from-green-700 to-green-900 text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-center">Keunggulan BioShell Energy</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <span className="text-green-300 text-xl">✓</span>
                  <p>Sertifikasi ISCC (International Sustainability & Carbon Certification)</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-300 text-xl">✓</span>
                  <p>Kontrol kualitas ketat di setiap tahap produksi</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-300 text-xl">✓</span>
                  <p>Pengiriman tepat waktu ke seluruh Indonesia</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-300 text-xl">✓</span>
                  <p>Tim profesional dengan pengalaman lebih dari 10 tahun</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-300 text-xl">✓</span>
                  <p>Harga kompetitif dengan sistem pembayaran fleksibel</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-300 text-xl">✓</span>
                  <p>Dukungan teknis dan konsultasi aplikasi produk</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5/ bg-green-800 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Hubungi Kami</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <Phone className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Telepon</h3>
              <p>+62 82152002029</p>
            </div>
            
            <div className="text-center">
              <Mail className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Email</h3>
              <p>ap0901466@gmail.com</p>
            </div>
            
            <div className="text-center">
              <MapPin className="w-12 h-12 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Alamat</h3>
              <p>Pangkalanbun, Kalimantan Tengah</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2026 BioShell Energy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}