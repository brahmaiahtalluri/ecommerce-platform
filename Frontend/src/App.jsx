import { useState, useEffect } from 'react'
import './App.css' // THIS LINKS OUR NEW STYLES!

function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  
  const [currentView, setCurrentView] = useState('dashboard')
  const [profileData, setProfileData] = useState({ email: '', newPassword: '' })

  const [products, setProducts] = useState([])
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', imageUrl: '' })

  const fetchProducts = () => {
    fetch('http://localhost:8080/api/products')
      .then(response => response.json())
      .then(data => setProducts(data))
      .catch(error => console.error("Error:", error))
  }

  const fetchProfile = () => {
    fetch('http://localhost:8080/api/users/me', {
      headers: { 'Authorization': `Basic ${currentUser.authKey}` }
    })
    .then(response => response.json())
    .then(data => setProfileData({ email: data.email || '', newPassword: '' }))
    .catch(error => console.error("Error:", error))
  }

  useEffect(() => { fetchProducts() }, [])
  useEffect(() => { if (currentView === 'profile' && currentUser) fetchProfile() }, [currentView])

  const handleLogin = (e) => {
    e.preventDefault();
    const encodedCredentials = btoa(`${loginForm.username}:${loginForm.password}`);
    setCurrentUser({
      username: loginForm.username,
      role: loginForm.username === 'admin' ? 'ADMIN' : 'USER',
      authKey: encodedCredentials
    });
    setCurrentView('dashboard');
  }

  const handleLogout = () => {
    setCurrentUser(null);
    setLoginForm({ username: '', password: '' });
    setCurrentView('dashboard');
  }

  const handleAddProduct = (e) => {
    e.preventDefault(); 
    fetch('http://localhost:8080/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Basic ${currentUser.authKey}` },
      body: JSON.stringify(newProduct)
    })
    .then(response => {
      if (!response.ok) throw new Error('Not authorized to add products!');
      return response.json();
    })
    .then(() => {
      fetchProducts(); 
      setNewProduct({ name: '', description: '', price: '', imageUrl: '' }); 
    })
    .catch(error => alert(error.message))
  }

  const handleDeleteProduct = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    fetch(`http://localhost:8080/api/products/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Basic ${currentUser.authKey}` }
    })
    .then(response => {
      if (!response.ok) throw new Error('Not authorized to delete products!');
      fetchProducts();
    })
    .catch(error => alert(error.message))
  }

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    fetch('http://localhost:8080/api/users/me', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Basic ${currentUser.authKey}` },
      body: JSON.stringify({ email: profileData.email, password: profileData.newPassword })
    })
    .then(response => {
      if (!response.ok) throw new Error("Failed to update profile");
      alert("Profile updated successfully!");
      if (profileData.newPassword) {
        alert("Password changed. Please log in again.");
        handleLogout();
      }
    })
    .catch(error => alert(error.message))
  }

  // ==========================================
  // VIEW 1: THE LOGIN SCREEN
  // ==========================================
  if (!currentUser) {
    return (
      <div className="login-wrapper">
        <div className="login-card">
          <h2>Store Login 🔐</h2>
          <form className="login-form" onSubmit={handleLogin}>
            <input type="text" placeholder="Username" value={loginForm.username} onChange={(e) => setLoginForm({...loginForm, username: e.target.value})} required />
            <input type="password" placeholder="Password" value={loginForm.password} onChange={(e) => setLoginForm({...loginForm, password: e.target.value})} required />
            <button type="submit" className="btn-primary">Log In Securely</button>
          </form>
          <p style={{ marginTop: '20px', fontSize: '13px', color: '#94a3b8' }}>Admin: admin / admin123 <br/> User: user / user123</p>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: MAIN DASHBOARD & NAVIGATION
  // ==========================================
  return (
    <div className="app-container">
      
      {/* HEADER NAVBAR */}
      <nav className="navbar">
        <h1>TechMarket 🛒</h1>
        <div className="nav-controls">
          <div className={`user-badge ${currentUser.role === 'ADMIN' ? 'admin' : ''}`}>
            Hi, <span>{currentUser.username.toUpperCase()}</span>
          </div>
          <button className={`btn-nav ${currentView === 'dashboard' ? 'active' : ''}`} onClick={() => setCurrentView('dashboard')}>Dashboard</button>
          <button className={`btn-nav ${currentView === 'profile' ? 'active' : ''}`} onClick={() => setCurrentView('profile')}>My Profile</button>
          <button className="btn-nav" onClick={handleLogout} style={{color: '#ef4444'}}>Logout</button>
        </div>
      </nav>

      {/* DASHBOARD VIEW */}
      {currentView === 'dashboard' && (
        <>
          {currentUser.role === 'ADMIN' && (
            <div className="admin-panel">
              <h3 style={{ marginTop: 0, color: 'var(--primary)' }}>⚙️ Admin Control Panel</h3>
              <form onSubmit={handleAddProduct}>
                <div className="form-row">
                  <input type="text" placeholder="Product Name" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} required />
                  <input type="number" placeholder="Price ($)" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} required style={{maxWidth: '150px'}}/>
                  <input type="text" placeholder="Image URL" value={newProduct.imageUrl} onChange={(e) => setNewProduct({...newProduct, imageUrl: e.target.value})} />
                </div>
                <div className="form-row">
                  <input type="text" placeholder="Detailed Description" value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} />
                  <button type="submit" className="btn-success">+ Publish Product</button>
                </div>
              </form>
            </div>
          )}

          {products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px', color: 'var(--gray)' }}><h3>No products found in inventory.</h3></div>
          ) : (
            <div className="product-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="image-container">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.name} className="product-image" />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray)' }}>No Image Provided</div>
                    )}
                  </div>
                  
                  <div className="product-info">
                    <h2 className="product-title">{product.name}</h2>
                    <p className="product-desc">{product.description}</p>
                    <h3 className="product-price">${parseFloat(product.price).toFixed(2)}</h3>
                    
                    {currentUser.role === 'ADMIN' && (
                      <button className="btn-danger" onClick={() => handleDeleteProduct(product.id)}>
                        🗑️ Remove Item
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* PROFILE VIEW */}
      {currentView === 'profile' && (
        <div className="profile-panel" style={{ maxWidth: '500px', margin: '0 auto' }}>
          <h2 style={{ marginTop: 0 }}>Account Settings ⚙️</h2>
          <p style={{ color: 'var(--gray)', marginBottom: '25px' }}>Update your secure information below.</p>
          
          <form onSubmit={handleProfileUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ fontWeight: '600', fontSize: '14px', marginBottom: '8px', display: 'block' }}>Email Address</label>
              <input type="email" value={profileData.email} onChange={(e) => setProfileData({...profileData, email: e.target.value})} />
            </div>
            
            <div>
              <label style={{ fontWeight: '600', fontSize: '14px', marginBottom: '8px', display: 'block' }}>New Password (leave blank to keep current)</label>
              <input type="password" placeholder="••••••••" value={profileData.newPassword} onChange={(e) => setProfileData({...profileData, newPassword: e.target.value})} />
            </div>
            
            <button type="submit" className="btn-success" style={{ marginTop: '10px' }}>Save Changes</button>
          </form>
        </div>
      )}

    </div>
  )
}

export default App