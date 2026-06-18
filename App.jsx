import { useState, useEffect, createContext, useContext } from "react";

// ─── CONTEXT ───────────────────────────────────────────────────────
const AppContext = createContext();
const useApp = () => useContext(AppContext);

// ─── MOCK DATABASE ─────────────────────────────────────────────────
const DB = {
  users: [],
  orders: [],
  restaurants: [
    {
      id: 1, name: "Spice Garden", cuisine: "Indian", rating: 4.5, deliveryTime: "25-35", deliveryFee: 30,
      image: "🍛", tags: ["Biryani", "Curry", "Veg"], minOrder: 150, isOpen: true,
      menu: [
        { id: 101, name: "Butter Chicken", price: 280, description: "Creamy tomato gravy with tender chicken", category: "Mains", image: "🍗", veg: false, popular: true },
        { id: 102, name: "Paneer Tikka Masala", price: 240, description: "Cottage cheese in spiced gravy", category: "Mains", image: "🧀", veg: true, popular: true },
        { id: 103, name: "Dal Makhani", price: 180, description: "Slow cooked black lentils", category: "Mains", image: "🫘", veg: true, popular: false },
        { id: 104, name: "Chicken Biryani", price: 320, description: "Fragrant basmati with spiced chicken", category: "Rice", image: "🍚", veg: false, popular: true },
        { id: 105, name: "Garlic Naan", price: 60, description: "Soft bread with garlic butter", category: "Breads", image: "🫓", veg: true, popular: false },
        { id: 106, name: "Raita", price: 60, description: "Cooling yogurt with cucumber", category: "Sides", image: "🥛", veg: true, popular: false },
        { id: 107, name: "Gulab Jamun", price: 80, description: "Soft milk dumplings in sugar syrup", category: "Desserts", image: "🍮", veg: true, popular: false },
        { id: 108, name: "Lassi", price: 70, description: "Chilled yogurt drink", category: "Drinks", image: "🥤", veg: true, popular: false },
      ]
    },
    {
      id: 2, name: "Pizza Hub", cuisine: "Italian", rating: 4.3, deliveryTime: "30-40", deliveryFee: 40,
      image: "🍕", tags: ["Pizza", "Pasta", "Fast Food"], minOrder: 200, isOpen: true,
      menu: [
        { id: 201, name: "Margherita Pizza", price: 250, description: "Classic tomato sauce with mozzarella", category: "Pizza", image: "🍕", veg: true, popular: true },
        { id: 202, name: "Pepperoni Pizza", price: 320, description: "Loaded with pepperoni slices", category: "Pizza", image: "🍕", veg: false, popular: true },
        { id: 203, name: "BBQ Chicken Pizza", price: 350, description: "Smoky BBQ sauce with grilled chicken", category: "Pizza", image: "🍕", veg: false, popular: false },
        { id: 204, name: "Pasta Arrabiata", price: 220, description: "Spicy tomato pasta", category: "Pasta", image: "🍝", veg: true, popular: false },
        { id: 205, name: "Garlic Bread", price: 120, description: "Toasted with herb butter", category: "Sides", image: "🍞", veg: true, popular: true },
        { id: 206, name: "Tiramisu", price: 150, description: "Classic Italian dessert", category: "Desserts", image: "🍰", veg: true, popular: false },
        { id: 207, name: "Coke 500ml", price: 60, description: "Chilled carbonated beverage", category: "Drinks", image: "🥤", veg: true, popular: false },
      ]
    },
    {
      id: 3, name: "Burger Factory", cuisine: "American", rating: 4.1, deliveryTime: "20-30", deliveryFee: 25,
      image: "🍔", tags: ["Burgers", "Fries", "Shakes"], minOrder: 100, isOpen: true,
      menu: [
        { id: 301, name: "Classic Beef Burger", price: 220, description: "Juicy beef patty with fresh veggies", category: "Burgers", image: "🍔", veg: false, popular: true },
        { id: 302, name: "Veggie Burger", price: 180, description: "Crispy plant-based patty", category: "Burgers", image: "🍔", veg: true, popular: false },
        { id: 303, name: "Double Smash Burger", price: 280, description: "Two smashed patties, extra sauce", category: "Burgers", image: "🍔", veg: false, popular: true },
        { id: 304, name: "Loaded Fries", price: 150, description: "Crispy fries with cheese & jalapeños", category: "Sides", image: "🍟", veg: true, popular: true },
        { id: 305, name: "Onion Rings", price: 120, description: "Golden crispy rings", category: "Sides", image: "🧅", veg: true, popular: false },
        { id: 306, name: "Chocolate Shake", price: 140, description: "Thick creamy milkshake", category: "Shakes", image: "🥤", veg: true, popular: true },
        { id: 307, name: "Fried Chicken Strips", price: 200, description: "Tender strips with dipping sauce", category: "Chicken", image: "🍗", veg: false, popular: false },
      ]
    },
    {
      id: 4, name: "Sushi Palace", cuisine: "Japanese", rating: 4.7, deliveryTime: "35-45", deliveryFee: 50,
      image: "🍱", tags: ["Sushi", "Ramen", "Japanese"], minOrder: 300, isOpen: true,
      menu: [
        { id: 401, name: "California Roll (8 pcs)", price: 320, description: "Crab, avocado, cucumber", category: "Rolls", image: "🍣", veg: false, popular: true },
        { id: 402, name: "Spicy Tuna Roll", price: 360, description: "Fresh tuna with spicy mayo", category: "Rolls", image: "🍣", veg: false, popular: true },
        { id: 403, name: "Veggie Roll", price: 260, description: "Cucumber, avocado, carrot", category: "Rolls", image: "🥗", veg: true, popular: false },
        { id: 404, name: "Chicken Ramen", price: 380, description: "Rich broth with noodles", category: "Ramen", image: "🍜", veg: false, popular: true },
        { id: 405, name: "Edamame", price: 120, description: "Steamed salted soybeans", category: "Starters", image: "🫛", veg: true, popular: false },
        { id: 406, name: "Miso Soup", price: 100, description: "Traditional Japanese soup", category: "Soups", image: "🍵", veg: true, popular: false },
        { id: 407, name: "Green Tea Ice Cream", price: 150, description: "Matcha flavored ice cream", category: "Desserts", image: "🍦", veg: true, popular: false },
      ]
    },
    {
      id: 5, name: "Taco Fiesta", cuisine: "Mexican", rating: 4.2, deliveryTime: "25-35", deliveryFee: 35,
      image: "🌮", tags: ["Tacos", "Burritos", "Mexican"], minOrder: 150, isOpen: false,
      menu: [
        { id: 501, name: "Chicken Tacos (3 pcs)", price: 240, description: "Grilled chicken with salsa", category: "Tacos", image: "🌮", veg: false, popular: true },
        { id: 502, name: "Beef Burrito", price: 280, description: "Loaded beef burrito bowl", category: "Burritos", image: "🌯", veg: false, popular: true },
        { id: 503, name: "Veggie Quesadilla", price: 200, description: "Grilled veggies with cheese", category: "Quesadilla", image: "🫔", veg: true, popular: false },
        { id: 504, name: "Nachos Supreme", price: 220, description: "Loaded nachos with guac", category: "Starters", image: "🧆", veg: true, popular: true },
        { id: 505, name: "Churros", price: 120, description: "Fried dough with chocolate dip", category: "Desserts", image: "🍩", veg: true, popular: false },
      ]
    }
  ]
};

// ─── HELPER ────────────────────────────────────────────────────────
const generateOrderId = () => "ORD" + Date.now().toString().slice(-8);
const generateDeliveryBoyId = () => Math.floor(Math.random() * 1000) + 100;

// ─── COMPONENTS ────────────────────────────────────────────────────

function StarRating({ rating }) {
  return (
    <span style={{ color: "#f59e0b", fontSize: 13 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
      <span style={{ color: "#6b7280", marginLeft: 4 }}>{rating}</span>
    </span>
  );
}

function Badge({ children, color = "#e8f5e9", textColor = "#2e7d32" }) {
  return (
    <span style={{
      background: color, color: textColor, fontSize: 11, padding: "2px 8px",
      borderRadius: 12, fontWeight: 600, display: "inline-block"
    }}>{children}</span>
  );
}

// ─── AUTH SCREENS ──────────────────────────────────────────────────

function AuthScreen() {
  const { setUser, setScreen } = useApp();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = () => {
    setError("");
    if (!form.email || !form.password) { setError("Please fill all required fields"); return; }
    if (mode === "signup") {
      if (!form.name || !form.phone) { setError("All fields required for signup"); return; }
      const exists = DB.users.find(u => u.email === form.email);
      if (exists) { setError("Email already registered"); return; }
      const user = { id: Date.now(), ...form, role: "customer", address: "" };
      DB.users.push(user);
      setUser(user);
      setScreen("home");
    } else {
      const user = DB.users.find(u => u.email === form.email && u.password === form.password);
      if (!user) { setError("Invalid email or password"); return; }
      setUser(user);
      setScreen(user.role === "delivery" ? "delivery-dashboard" : user.role === "restaurant" ? "restaurant-dashboard" : "home");
    }
  };

  const loginAsDelivery = () => {
    const demoUser = { id: 9001, name: "Raju Delivery", email: "delivery@demo.com", role: "delivery", phone: "9876543210" };
    if (!DB.users.find(u => u.id === 9001)) DB.users.push(demoUser);
    setUser(demoUser);
    setScreen("delivery-dashboard");
  };
  const loginAsRestaurant = () => {
    const demoUser = { id: 9002, name: "Spice Garden Manager", email: "restaurant@demo.com", role: "restaurant", restaurantId: 1, phone: "9876543211" };
    if (!DB.users.find(u => u.id === 9002)) DB.users.push(demoUser);
    setUser(demoUser);
    setScreen("restaurant-dashboard");
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #ff6b35 0%, #ff8c42 50%, #ffa552 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ background: "#fff", borderRadius: 24, padding: "40px 36px", width: "100%", maxWidth: 420, boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 48 }}>🍽️</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#1a1a1a", margin: "8px 0 4px", letterSpacing: -1 }}>FoodRush</h1>
          <p style={{ color: "#9ca3af", fontSize: 14 }}>Delicious food, delivered fast</p>
        </div>

        <div style={{ display: "flex", background: "#f3f4f6", borderRadius: 12, padding: 4, marginBottom: 24 }}>
          {["login", "signup"].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{
              flex: 1, padding: "10px 0", border: "none", borderRadius: 10, cursor: "pointer",
              background: mode === m ? "#ff6b35" : "transparent",
              color: mode === m ? "#fff" : "#6b7280", fontWeight: 600, fontSize: 14, transition: "all 0.2s"
            }}>{m === "login" ? "Log In" : "Sign Up"}</button>
          ))}
        </div>

        {mode === "signup" && (
          <>
            <input placeholder="Full Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} />
            <input placeholder="Phone Number *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={inputStyle} />
          </>
        )}
        <input type="email" placeholder="Email Address *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={inputStyle} />
        <input type="password" placeholder="Password *" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} style={inputStyle} />

        {error && <p style={{ color: "#ef4444", fontSize: 13, marginBottom: 12 }}>{error}</p>}

        <button onClick={handleSubmit} style={{ ...btnPrimary, width: "100%", marginBottom: 16 }}>
          {mode === "login" ? "Log In" : "Create Account"}
        </button>

        <div style={{ borderTop: "1px solid #f3f4f6", paddingTop: 16 }}>
          <p style={{ color: "#9ca3af", fontSize: 12, textAlign: "center", marginBottom: 10 }}>Demo Logins (No signup needed)</p>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={loginAsDelivery} style={{ ...btnOutline, flex: 1, fontSize: 12 }}>🛵 Delivery Partner</button>
            <button onClick={loginAsRestaurant} style={{ ...btnOutline, flex: 1, fontSize: 12 }}>🏪 Restaurant</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HOME SCREEN ───────────────────────────────────────────────────

function HomeScreen() {
  const { setScreen, setSelectedRestaurant, cart } = useApp();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const cuisines = ["All", "Indian", "Italian", "American", "Japanese", "Mexican"];
  const filtered = DB.restaurants.filter(r =>
    (filter === "All" || r.cuisine === filter) &&
    (r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.toLowerCase().includes(search.toLowerCase()))
  );
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ background: "#ff6b35", padding: "20px 20px 28px", color: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 13, opacity: 0.85 }}>📍 Delivering to</div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Bengaluru, Karnataka</div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button onClick={() => setScreen("profile")} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: "50%", width: 38, height: 38, cursor: "pointer", fontSize: 18 }}>👤</button>
            <button onClick={() => setScreen("orders")} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: "50%", width: 38, height: 38, cursor: "pointer", fontSize: 18 }}>📋</button>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <input placeholder="Search restaurants, cuisines..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", padding: "14px 14px 14px 44px", borderRadius: 14, border: "none", fontSize: 15, boxSizing: "border-box", outline: "none" }} />
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 18 }}>🔍</span>
        </div>
      </div>

      <div style={{ padding: "0 16px" }}>
        {/* Cuisine Filter */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", padding: "16px 0", scrollbarWidth: "none" }}>
          {cuisines.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{
              padding: "8px 18px", borderRadius: 20, border: filter === c ? "none" : "1px solid #e5e7eb",
              background: filter === c ? "#ff6b35" : "#fff", color: filter === c ? "#fff" : "#374151",
              fontWeight: 600, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0
            }}>{c}</button>
          ))}
        </div>

        {/* Promo Banner */}
        <div style={{ background: "linear-gradient(135deg, #667eea, #764ba2)", borderRadius: 16, padding: "18px 20px", marginBottom: 20, color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>50% OFF</div>
            <div style={{ fontSize: 13, opacity: 0.85 }}>On your first 3 orders!</div>
          </div>
          <div style={{ fontSize: 48 }}>🎉</div>
        </div>

        {/* Restaurants */}
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1a1a1a", margin: "4px 0 16px" }}>
          {filter === "All" ? "All Restaurants" : filter + " Restaurants"} ({filtered.length})
        </h2>
        {filtered.map(r => (
          <div key={r.id} onClick={() => { if (r.isOpen) { setSelectedRestaurant(r); setScreen("restaurant"); } }}
            style={{
              background: "#fff", borderRadius: 16, marginBottom: 16, overflow: "hidden",
              border: "1px solid #f3f4f6", cursor: r.isOpen ? "pointer" : "default",
              opacity: r.isOpen ? 1 : 0.6, transition: "transform 0.2s",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
            }}
            onMouseEnter={e => r.isOpen && (e.currentTarget.style.transform = "translateY(-2px)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <div style={{ background: "linear-gradient(135deg, #fff7ed, #fef3c7)", height: 120, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, position: "relative" }}>
              {r.image}
              {!r.isOpen && <div style={{ position: "absolute", top: 10, right: 10, background: "#ef4444", color: "#fff", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 700 }}>Closed</div>}
              {r.isOpen && <div style={{ position: "absolute", top: 10, right: 10, background: "#22c55e", color: "#fff", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 700 }}>Open</div>}
            </div>
            <div style={{ padding: "14px 16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 4px", color: "#1a1a1a" }}>{r.name}</h3>
                <StarRating rating={r.rating} />
              </div>
              <p style={{ color: "#6b7280", fontSize: 13, margin: "0 0 10px" }}>{r.cuisine} • Min ₹{r.minOrder}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
                {r.tags.map(t => <Badge key={t}>{t}</Badge>)}
              </div>
              <div style={{ display: "flex", gap: 16, fontSize: 13, color: "#6b7280" }}>
                <span>🕐 {r.deliveryTime} mins</span>
                <span>🛵 ₹{r.deliveryFee} delivery</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart FAB */}
      {cartCount > 0 && (
        <div onClick={() => setScreen("cart")} style={{
          position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
          background: "#ff6b35", color: "#fff", borderRadius: 50, padding: "14px 28px",
          cursor: "pointer", fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", gap: 10,
          boxShadow: "0 8px 24px rgba(255,107,53,0.4)", zIndex: 100
        }}>
          <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: "50%", width: 26, height: 26, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{cartCount}</span>
          View Cart
          <span>₹{cart.reduce((s, i) => s + i.price * i.qty, 0)}</span>
        </div>
      )}
    </div>
  );
}

// ─── RESTAURANT SCREEN ─────────────────────────────────────────────

function RestaurantScreen() {
  const { selectedRestaurant: r, cart, setCart, setScreen } = useApp();
  const categories = [...new Set(r.menu.map(i => i.category))];
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const getQty = (id) => cart.find(i => i.id === id)?.qty || 0;
  const updateCart = (item, delta) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        const newQty = existing.qty + delta;
        return newQty <= 0 ? prev.filter(i => i.id !== item.id) : prev.map(i => i.id === item.id ? { ...i, qty: newQty } : i);
      }
      return delta > 0 ? [...prev, { ...item, qty: 1, restaurantId: r.id, restaurantName: r.name }] : prev;
    });
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", paddingBottom: 100 }}>
      <div style={{ background: "linear-gradient(135deg, #fff7ed, #fef3c7)", padding: "60px 20px 24px", position: "relative" }}>
        <button onClick={() => setScreen("home")} style={{ position: "absolute", top: 16, left: 16, background: "#fff", border: "none", borderRadius: "50%", width: 40, height: 40, cursor: "pointer", fontSize: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>←</button>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 64 }}>{r.image}</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: "8px 0 4px" }}>{r.name}</h1>
          <p style={{ color: "#6b7280", fontSize: 14, margin: "0 0 8px" }}>{r.cuisine} Cuisine</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 20, fontSize: 13, color: "#374151" }}>
            <span>⭐ {r.rating}</span>
            <span>🕐 {r.deliveryTime} min</span>
            <span>🛵 ₹{r.deliveryFee}</span>
          </div>
        </div>
      </div>

      {/* Category tabs */}
      <div style={{ background: "#fff", borderBottom: "1px solid #f3f4f6", padding: "0 16px", position: "sticky", top: 0, zIndex: 10, display: "flex", gap: 4, overflowX: "auto", scrollbarWidth: "none" }}>
        {categories.map(c => (
          <button key={c} onClick={() => setActiveCategory(c)} style={{
            padding: "14px 16px", border: "none", borderBottom: activeCategory === c ? "3px solid #ff6b35" : "3px solid transparent",
            background: "transparent", color: activeCategory === c ? "#ff6b35" : "#6b7280",
            fontWeight: 600, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap"
          }}>{c}</button>
        ))}
      </div>

      <div style={{ padding: "16px" }}>
        {r.menu.filter(i => i.category === activeCategory).map(item => (
          <div key={item.id} style={{ background: "#fff", borderRadius: 14, padding: "16px", marginBottom: 12, border: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 6px rgba(0,0,0,0.04)" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: item.veg ? "#22c55e" : "#ef4444", border: `2px solid ${item.veg ? "#22c55e" : "#ef4444"}`, width: 16, height: 16, display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: 3 }}>●</span>
                {item.popular && <Badge color="#fff7ed" textColor="#c2410c">🔥 Popular</Badge>}
              </div>
              <h4 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 4px", color: "#1a1a1a" }}>{item.name}</h4>
              <p style={{ fontSize: 12, color: "#9ca3af", margin: "0 0 8px" }}>{item.description}</p>
              <span style={{ fontSize: 16, fontWeight: 700, color: "#ff6b35" }}>₹{item.price}</span>
            </div>
            <div style={{ marginLeft: 16, textAlign: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{item.image}</div>
              {getQty(item.id) === 0 ? (
                <button onClick={() => updateCart(item, 1)} style={{ ...btnPrimary, padding: "8px 20px", fontSize: 13 }}>ADD</button>
              ) : (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button onClick={() => updateCart(item, -1)} style={{ ...qtyBtn, background: "#fff7ed", color: "#ff6b35" }}>−</button>
                  <span style={{ fontWeight: 700, fontSize: 15, minWidth: 20, textAlign: "center" }}>{getQty(item.id)}</span>
                  <button onClick={() => updateCart(item, 1)} style={{ ...qtyBtn, background: "#ff6b35", color: "#fff" }}>+</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {cartCount > 0 && (
        <div onClick={() => setScreen("cart")} style={{
          position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
          background: "#ff6b35", color: "#fff", borderRadius: 50, padding: "14px 32px",
          cursor: "pointer", fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center", gap: 10,
          boxShadow: "0 8px 24px rgba(255,107,53,0.4)", zIndex: 100, whiteSpace: "nowrap"
        }}>
          <span>{cartCount} items</span>
          <span>•</span>
          <span>View Cart ₹{cart.reduce((s, i) => s + i.price * i.qty, 0)}</span>
        </div>
      )}
    </div>
  );
}

// ─── CART SCREEN ───────────────────────────────────────────────────

function CartScreen() {
  const { cart, setCart, setScreen } = useApp();
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const updateQty = (id, delta) => {
    setCart(prev => {
      const item = prev.find(i => i.id === id);
      if (!item) return prev;
      const newQty = item.qty + delta;
      return newQty <= 0 ? prev.filter(i => i.id !== id) : prev.map(i => i.id === id ? { ...i, qty: newQty } : i);
    });
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryFee = cart.length > 0 ? (DB.restaurants.find(r => r.id === cart[0]?.restaurantId)?.deliveryFee || 40) : 0;
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee - discount + tax;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "FIRST10") setCouponApplied(true);
    else alert("Invalid coupon code. Try FIRST10");
  };

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: 800, margin: "0 auto", padding: 20, textAlign: "center", paddingTop: 80 }}>
        <button onClick={() => setScreen("home")} style={{ ...btnOutline, marginBottom: 40 }}>← Back</button>
        <div style={{ fontSize: 80 }}>🛒</div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#1a1a1a", marginTop: 16 }}>Your cart is empty</h2>
        <p style={{ color: "#9ca3af", marginBottom: 24 }}>Add items from a restaurant to get started</p>
        <button onClick={() => setScreen("home")} style={btnPrimary}>Browse Restaurants</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", paddingBottom: 20 }}>
      <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button onClick={() => setScreen("home")} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer" }}>←</button>
        <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Your Cart</h1>
      </div>

      <div style={{ padding: "0 16px" }}>
        {/* Restaurant info */}
        <div style={{ background: "#fff7ed", borderRadius: 12, padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 24 }}>{DB.restaurants.find(r => r.id === cart[0]?.restaurantId)?.image}</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{cart[0]?.restaurantName}</div>
            <div style={{ fontSize: 12, color: "#9ca3af" }}>{cart.length} item(s)</div>
          </div>
        </div>

        {/* Cart items */}
        {cart.map(item => (
          <div key={item.id} style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 10, border: "1px solid #f3f4f6", display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 28 }}>{item.image}</span>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, margin: "0 0 2px" }}>{item.name}</h4>
              <p style={{ fontSize: 13, color: "#ff6b35", fontWeight: 600, margin: 0 }}>₹{item.price} each</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button onClick={() => updateQty(item.id, -1)} style={{ ...qtyBtn, background: "#fee2e2", color: "#ef4444" }}>−</button>
              <span style={{ fontWeight: 700, fontSize: 15, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
              <button onClick={() => updateQty(item.id, 1)} style={{ ...qtyBtn, background: "#ff6b35", color: "#fff" }}>+</button>
              <span style={{ fontWeight: 700, fontSize: 14, minWidth: 50, textAlign: "right" }}>₹{item.price * item.qty}</span>
            </div>
          </div>
        ))}

        {/* Coupon */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 16, border: "1px solid #f3f4f6" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>🏷️ Apply Coupon</h3>
          <div style={{ display: "flex", gap: 8 }}>
            <input placeholder="Enter coupon code (try FIRST10)" value={coupon} onChange={e => setCoupon(e.target.value)} style={{ ...inputStyle, margin: 0, flex: 1 }} />
            <button onClick={applyCoupon} style={{ ...btnPrimary, padding: "10px 16px" }}>Apply</button>
          </div>
          {couponApplied && <p style={{ color: "#22c55e", fontSize: 13, margin: "8px 0 0" }}>✅ 10% discount applied!</p>}
        </div>

        {/* Bill Summary */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 16, border: "1px solid #f3f4f6" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 14px" }}>💰 Bill Summary</h3>
          {[
            ["Item Total", `₹${subtotal}`],
            ["Delivery Fee", `₹${deliveryFee}`],
            couponApplied ? ["Discount (FIRST10)", `-₹${discount}`] : null,
            ["GST & Taxes (5%)", `₹${tax}`],
          ].filter(Boolean).map(([label, value]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#6b7280", marginBottom: 8 }}>
              <span>{label}</span>
              <span style={{ color: label.includes("Discount") ? "#22c55e" : "#374151" }}>{value}</span>
            </div>
          ))}
          <div style={{ borderTop: "2px dashed #f3f4f6", paddingTop: 12, display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 16, color: "#1a1a1a" }}>
            <span>Total</span>
            <span style={{ color: "#ff6b35" }}>₹{total}</span>
          </div>
        </div>

        <button onClick={() => setScreen("checkout")} style={{ ...btnPrimary, width: "100%", fontSize: 16, padding: "16px 0" }}>
          Proceed to Checkout →
        </button>
      </div>
    </div>
  );
}

// ─── CHECKOUT SCREEN ───────────────────────────────────────────────

function CheckoutScreen() {
  const { cart, setCart, setScreen, user, setCurrentOrder } = useApp();
  const [address, setAddress] = useState(user?.address || "");
  const [payMethod, setPayMethod] = useState("cod");
  const [upiId, setUpiId] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [tipDelivery, setTipDelivery] = useState(20);
  const [tipOrg, setTipOrg] = useState(0);
  const [loading, setLoading] = useState(false);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryFee = DB.restaurants.find(r => r.id === cart[0]?.restaurantId)?.deliveryFee || 40;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + tax + tipDelivery + tipOrg;

  const payMethods = [
    { id: "cod", label: "Cash on Delivery", icon: "💵" },
    { id: "upi", label: "UPI Payment", icon: "📱" },
    { id: "credit", label: "Credit Card", icon: "💳" },
    { id: "debit", label: "Debit Card", icon: "🏦" },
  ];

  const placeOrder = () => {
    if (!address) { alert("Please enter delivery address"); return; }
    if (payMethod === "upi" && !upiId) { alert("Please enter UPI ID"); return; }
    if ((payMethod === "credit" || payMethod === "debit") && (!cardNum || !cardExp || !cardCvv)) { alert("Please fill card details"); return; }

    setLoading(true);
    setTimeout(() => {
      const order = {
        id: generateOrderId(),
        userId: user.id,
        items: [...cart],
        address,
        payMethod,
        subtotal,
        deliveryFee,
        tax,
        tipDelivery,
        tipOrg,
        total,
        status: "pending",
        restaurantId: cart[0]?.restaurantId,
        restaurantName: cart[0]?.restaurantName,
        deliveryBoyId: generateDeliveryBoyId(),
        deliveryBoyName: "Raju Kumar",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        timeline: [{ status: "Order Placed", time: new Date().toISOString(), icon: "📋" }]
      };
      DB.orders.push(order);
      setCurrentOrder(order);
      setCart([]);
      setLoading(false);
      setScreen("order-tracking");
    }, 2000);
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", paddingBottom: 20 }}>
      <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button onClick={() => setScreen("cart")} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer" }}>←</button>
        <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Checkout</h1>
      </div>

      <div style={{ padding: "0 16px" }}>
        {/* Delivery Address */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 16, border: "1px solid #f3f4f6" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>📍 Delivery Address</h3>
          <textarea placeholder="Enter full delivery address..." value={address} onChange={e => setAddress(e.target.value)}
            style={{ ...inputStyle, margin: 0, height: 80, resize: "none", fontFamily: "inherit" }} />
        </div>

        {/* Payment Method */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 16, border: "1px solid #f3f4f6" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>💳 Payment Method</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            {payMethods.map(pm => (
              <div key={pm.id} onClick={() => setPayMethod(pm.id)} style={{
                padding: "12px 14px", borderRadius: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
                border: payMethod === pm.id ? "2px solid #ff6b35" : "1px solid #e5e7eb",
                background: payMethod === pm.id ? "#fff7ed" : "#fff"
              }}>
                <span style={{ fontSize: 20 }}>{pm.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: payMethod === pm.id ? "#ff6b35" : "#374151" }}>{pm.label}</span>
              </div>
            ))}
          </div>

          {payMethod === "upi" && (
            <input placeholder="Enter UPI ID (e.g., user@paytm)" value={upiId} onChange={e => setUpiId(e.target.value)} style={inputStyle} />
          )}
          {(payMethod === "credit" || payMethod === "debit") && (
            <>
              <input placeholder="Card Number (16 digits)" value={cardNum} onChange={e => setCardNum(e.target.value.replace(/\D/g, "").slice(0, 16))} style={inputStyle} />
              <div style={{ display: "flex", gap: 10 }}>
                <input placeholder="MM/YY" value={cardExp} onChange={e => setCardExp(e.target.value)} style={{ ...inputStyle, flex: 1 }} />
                <input placeholder="CVV" value={cardCvv} onChange={e => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))} style={{ ...inputStyle, flex: 1 }} />
              </div>
            </>
          )}
        </div>

        {/* Tips & Donations */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 16, border: "1px solid #f3f4f6" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 4px" }}>🎁 Tips & Donations</h3>
          <p style={{ fontSize: 12, color: "#9ca3af", margin: "0 0 14px" }}>100% goes directly to the recipient</p>

          <div style={{ marginBottom: 16 }}>
            <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 8px", color: "#374151" }}>🛵 Tip for Delivery Partner (for fast delivery)</p>
            <div style={{ display: "flex", gap: 8 }}>
              {[0, 10, 20, 50].map(t => (
                <button key={t} onClick={() => setTipDelivery(t)} style={{
                  flex: 1, padding: "8px 4px", borderRadius: 10, border: tipDelivery === t ? "2px solid #ff6b35" : "1px solid #e5e7eb",
                  background: tipDelivery === t ? "#ff6b35" : "#fff", color: tipDelivery === t ? "#fff" : "#374151",
                  fontWeight: 600, fontSize: 13, cursor: "pointer"
                }}>{t === 0 ? "None" : `₹${t}`}</button>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontSize: 14, fontWeight: 600, margin: "0 0 4px", color: "#374151" }}>🏫 Donate to Trusted Organizations</p>
            <p style={{ fontSize: 12, color: "#9ca3af", margin: "0 0 8px" }}>Govt. Schools Midday Meal, PM CARES, UNICEF India</p>
            <div style={{ display: "flex", gap: 8 }}>
              {[0, 5, 10, 20].map(t => (
                <button key={t} onClick={() => setTipOrg(t)} style={{
                  flex: 1, padding: "8px 4px", borderRadius: 10, border: tipOrg === t ? "2px solid #6366f1" : "1px solid #e5e7eb",
                  background: tipOrg === t ? "#6366f1" : "#fff", color: tipOrg === t ? "#fff" : "#374151",
                  fontWeight: 600, fontSize: 13, cursor: "pointer"
                }}>{t === 0 ? "None" : `₹${t}`}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div style={{ background: "#fff7ed", borderRadius: 14, padding: 16, marginBottom: 20, border: "1px solid #fed7aa" }}>
          {[
            ["Food Total", `₹${subtotal}`],
            ["Delivery Fee", `₹${deliveryFee}`],
            ["GST (5%)", `₹${tax}`],
            tipDelivery > 0 ? ["Delivery Tip", `₹${tipDelivery}`] : null,
            tipOrg > 0 ? ["Donation", `₹${tipOrg}`] : null,
          ].filter(Boolean).map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#6b7280", marginBottom: 8 }}>
              <span>{l}</span><span>{v}</span>
            </div>
          ))}
          <div style={{ borderTop: "2px dashed #fed7aa", paddingTop: 12, display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18, color: "#ff6b35" }}>
            <span>Total</span><span>₹{total}</span>
          </div>
        </div>

        <button onClick={placeOrder} disabled={loading} style={{ ...btnPrimary, width: "100%", fontSize: 16, padding: "16px 0", opacity: loading ? 0.7 : 1 }}>
          {loading ? "Placing Order..." : `Place Order ₹${total}`}
        </button>
      </div>
    </div>
  );
}

// ─── ORDER TRACKING ────────────────────────────────────────────────

function OrderTracking() {
  const { currentOrder, setScreen } = useApp();
  const [order, setOrder] = useState(currentOrder);
  const [step, setStep] = useState(1);

  const steps = [
    { label: "Order Placed", icon: "📋", desc: "Restaurant received your order" },
    { label: "Confirmed", icon: "✅", desc: "Restaurant is preparing your food" },
    { label: "Preparing", icon: "👨‍🍳", desc: "Chef is cooking your meal" },
    { label: "Picked Up", icon: "🛵", desc: "Delivery partner picked up" },
    { label: "Delivered", icon: "🎉", desc: "Enjoy your meal!" },
  ];

  useEffect(() => {
    if (step < 5) {
      const t = setTimeout(() => setStep(s => s + 1), 4000);
      return () => clearTimeout(t);
    }
  }, [step]);

  if (!order) return <div style={{ padding: 40, textAlign: "center" }}>No active order. <button onClick={() => setScreen("home")} style={btnPrimary}>Go Home</button></div>;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <div style={{ background: step === 5 ? "linear-gradient(135deg, #22c55e, #16a34a)" : "linear-gradient(135deg, #ff6b35, #ff8c42)", padding: "28px 20px 24px", color: "#fff", textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>{steps[step - 1].icon}</div>
        <h2 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 4px" }}>{steps[step - 1].label}</h2>
        <p style={{ opacity: 0.85, fontSize: 14, margin: 0 }}>{steps[step - 1].desc}</p>
        <div style={{ marginTop: 16, background: "rgba(255,255,255,0.2)", borderRadius: 20, padding: "6px 16px", display: "inline-block", fontSize: 13, fontWeight: 600 }}>
          Order ID: {order.id}
        </div>
      </div>

      <div style={{ padding: "24px 16px" }}>
        {/* Progress Bar */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
            <div style={{ position: "absolute", top: 20, left: "10%", right: "10%", height: 4, background: "#e5e7eb", borderRadius: 4, zIndex: 0 }}>
              <div style={{ height: "100%", background: "#ff6b35", borderRadius: 4, width: `${((step - 1) / 4) * 100}%`, transition: "width 0.5s" }} />
            </div>
            {steps.map((s, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", zIndex: 1, flex: 1 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: i < step ? "#ff6b35" : "#f3f4f6", fontSize: 18,
                  border: i === step - 1 ? "3px solid #ff6b35" : "none",
                  boxShadow: i === step - 1 ? "0 0 0 4px rgba(255,107,53,0.2)" : "none",
                  transition: "all 0.3s"
                }}>{s.icon}</div>
                <span style={{ fontSize: 10, marginTop: 6, color: i < step ? "#ff6b35" : "#9ca3af", fontWeight: 600, textAlign: "center" }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Partner */}
        {step >= 4 && (
          <div style={{ background: "#fff7ed", borderRadius: 14, padding: 16, marginBottom: 16, border: "1px solid #fed7aa", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 50, height: 50, borderRadius: "50%", background: "#ff6b35", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🛵</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{order.deliveryBoyName}</div>
              <div style={{ fontSize: 13, color: "#9ca3af" }}>Delivery Partner • {order.deliveryBoyId}</div>
            </div>
            <div>
              <button style={{ background: "#22c55e", color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", cursor: "pointer", fontWeight: 600, fontSize: 14 }}>📞 Call</button>
            </div>
          </div>
        )}

        {/* Order Summary */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 16, border: "1px solid #f3f4f6" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>📦 Order Details</h3>
          {order.items.map(item => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#374151", marginBottom: 6 }}>
              <span>{item.image} {item.name} × {item.qty}</span>
              <span style={{ fontWeight: 600 }}>₹{item.price * item.qty}</span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid #f3f4f6", paddingTop: 10, marginTop: 8, display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 16, color: "#ff6b35" }}>
            <span>Total Paid</span><span>₹{order.total}</span>
          </div>
          <div style={{ fontSize: 13, color: "#6b7280", marginTop: 6 }}>
            Payment: {order.payMethod === "cod" ? "Cash on Delivery" : order.payMethod.toUpperCase()}
          </div>
        </div>

        {step === 5 && (
          <div style={{ textAlign: "center" }}>
            <div style={{ background: "#f0fdf4", borderRadius: 14, padding: 20, marginBottom: 16, border: "1px solid #bbf7d0" }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>🎉</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "#16a34a" }}>Order Delivered!</h3>
              <p style={{ fontSize: 14, color: "#6b7280", margin: 0 }}>Rate your experience and help us improve</p>
            </div>
            <button onClick={() => setScreen("home")} style={{ ...btnPrimary, marginRight: 10 }}>Order Again</button>
            <button onClick={() => setScreen("orders")} style={btnOutline}>View All Orders</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ORDERS HISTORY ────────────────────────────────────────────────

function OrdersScreen() {
  const { user, setScreen } = useApp();
  const myOrders = DB.orders.filter(o => o.userId === user?.id).reverse();

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "20px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <button onClick={() => setScreen("home")} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer" }}>←</button>
        <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>My Orders</h1>
      </div>
      {myOrders.length === 0 ? (
        <div style={{ textAlign: "center", paddingTop: 60 }}>
          <div style={{ fontSize: 64 }}>📭</div>
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: "16px 0 8px" }}>No orders yet</h3>
          <p style={{ color: "#9ca3af", marginBottom: 24 }}>Your order history will appear here</p>
          <button onClick={() => setScreen("home")} style={btnPrimary}>Start Ordering</button>
        </div>
      ) : myOrders.map(order => (
        <div key={order.id} style={{ background: "#fff", borderRadius: 16, padding: 16, marginBottom: 14, border: "1px solid #f3f4f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 2px" }}>{order.restaurantName}</h3>
              <p style={{ fontSize: 12, color: "#9ca3af", margin: 0 }}>{order.id} • {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <span style={{ background: order.status === "delivered" ? "#f0fdf4" : "#fff7ed", color: order.status === "delivered" ? "#16a34a" : "#c2410c", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
              {order.status === "pending" ? "Processing" : order.status}
            </span>
          </div>
          <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 10px" }}>{order.items.map(i => `${i.name} × ${i.qty}`).join(", ")}</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: "#ff6b35" }}>₹{order.total}</span>
            <span style={{ fontSize: 13, color: "#9ca3af" }}>{order.payMethod.toUpperCase()}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── PROFILE ───────────────────────────────────────────────────────

function ProfileScreen() {
  const { user, setUser, setScreen } = useApp();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "", address: user?.address || "" });

  const save = () => {
    if (user) {
      Object.assign(user, form);
      setUser({ ...user, ...form });
      alert("Profile updated!");
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "20px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <button onClick={() => setScreen("home")} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer" }}>←</button>
        <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>My Profile</h1>
      </div>
      <div style={{ background: "#fff7ed", borderRadius: 20, padding: "28px 20px", textAlign: "center", marginBottom: 24 }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#ff6b35", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 12px" }}>👤</div>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 4px" }}>{user?.name}</h2>
        <p style={{ color: "#9ca3af", fontSize: 14, margin: 0 }}>{user?.email}</p>
      </div>
      <div style={{ background: "#fff", borderRadius: 16, padding: 20, border: "1px solid #f3f4f6" }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 16px" }}>Edit Details</h3>
        <label style={labelStyle}>Full Name</label>
        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} />
        <label style={labelStyle}>Phone</label>
        <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={inputStyle} />
        <label style={labelStyle}>Default Address</label>
        <textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} style={{ ...inputStyle, height: 70, resize: "none" }} />
        <button onClick={save} style={{ ...btnPrimary, width: "100%" }}>Save Changes</button>
      </div>
      <button onClick={() => { setUser(null); setScreen("auth"); }} style={{ ...btnOutline, width: "100%", marginTop: 12, color: "#ef4444", borderColor: "#fee2e2" }}>Logout</button>
    </div>
  );
}

// ─── DELIVERY DASHBOARD ────────────────────────────────────────────

function DeliveryDashboard() {
  const { user, setScreen, setUser } = useApp();
  const [orders, setOrders] = useState(DB.orders.filter(o => o.status === "pending" || o.status === "accepted-delivery"));
  const [refresh, setRefresh] = useState(0);

  const pendingOrders = DB.orders.filter(o => o.status === "pending");
  const accepted = DB.orders.filter(o => o.deliveryBoyId === user?.id && o.status === "accepted-delivery");

  const accept = (orderId) => {
    const o = DB.orders.find(o => o.id === orderId);
    if (o) { o.status = "accepted-delivery"; o.deliveryBoyId = user.id; setRefresh(r => r + 1); }
  };
  const reject = (orderId) => {
    const o = DB.orders.find(o => o.id === orderId);
    if (o) { o.status = "rejected"; setRefresh(r => r + 1); }
  };
  const markDelivered = (orderId) => {
    const o = DB.orders.find(o => o.id === orderId);
    if (o) { o.status = "delivered"; setRefresh(r => r + 1); }
  };

  const fresh = DB.orders.filter(o => o.status === "pending");
  const myActive = DB.orders.filter(o => o.deliveryBoyId === user?.id && o.status === "accepted-delivery");

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "20px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 2px" }}>🛵 Delivery Dashboard</h1>
          <p style={{ color: "#9ca3af", fontSize: 14, margin: 0 }}>{user?.name}</p>
        </div>
        <button onClick={() => { setUser(null); setScreen("auth"); }} style={{ ...btnOutline, fontSize: 13 }}>Logout</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 24 }}>
        {[["📦", "Pending", fresh.length], ["🏃", "My Active", myActive.length], ["✅", "Delivered", DB.orders.filter(o => o.deliveryBoyId === user?.id && o.status === "delivered").length]].map(([icon, label, count]) => (
          <div key={label} style={{ background: "#fff", borderRadius: 14, padding: 16, textAlign: "center", border: "1px solid #f3f4f6" }}>
            <div style={{ fontSize: 24 }}>{icon}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#1a1a1a" }}>{count}</div>
            <div style={{ fontSize: 12, color: "#9ca3af" }}>{label}</div>
          </div>
        ))}
      </div>

      {myActive.length > 0 && (
        <>
          <h2 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 12px", color: "#374151" }}>🏃 My Active Deliveries</h2>
          {myActive.map(order => (
            <div key={order.id} style={{ background: "#f0fdf4", borderRadius: 14, padding: 16, marginBottom: 12, border: "1px solid #bbf7d0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div><div style={{ fontWeight: 700, fontSize: 15 }}>{order.restaurantName}</div><div style={{ fontSize: 12, color: "#9ca3af" }}>{order.id}</div></div>
                <span style={{ background: "#22c55e", color: "#fff", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 700 }}>Active</span>
              </div>
              <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 8px" }}>📍 {order.address}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, color: "#ff6b35" }}>₹{order.total}</span>
                <button onClick={() => markDelivered(order.id)} style={{ background: "#22c55e", color: "#fff", border: "none", borderRadius: 10, padding: "8px 18px", cursor: "pointer", fontWeight: 600 }}>Mark Delivered ✅</button>
              </div>
            </div>
          ))}
        </>
      )}

      <h2 style={{ fontSize: 16, fontWeight: 700, margin: "16px 0 12px", color: "#374151" }}>📦 Available Orders</h2>
      {fresh.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "#9ca3af" }}>
          <div style={{ fontSize: 48 }}>😴</div>
          <p style={{ marginTop: 12 }}>No pending orders right now. Check back soon!</p>
        </div>
      ) : fresh.map(order => (
        <div key={order.id} style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 12, border: "1px solid #f3f4f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{order.restaurantName}</div>
              <div style={{ fontSize: 12, color: "#9ca3af" }}>{order.id} • {new Date(order.createdAt).toLocaleTimeString()}</div>
            </div>
            <span style={{ fontWeight: 700, color: "#ff6b35", fontSize: 16 }}>₹{order.total}</span>
          </div>
          <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 4px" }}>🏪 {order.restaurantName}</p>
          <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 12px" }}>📍 {order.address || "Customer address"}</p>
          <p style={{ fontSize: 13, color: "#374151", margin: "0 0 12px" }}>{order.items?.map(i => `${i.name} × ${i.qty}`).join(", ")}</p>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => accept(order.id)} style={{ flex: 1, background: "#22c55e", color: "#fff", border: "none", borderRadius: 10, padding: "10px 0", cursor: "pointer", fontWeight: 700, fontSize: 14 }}>✅ Accept</button>
            <button onClick={() => reject(order.id)} style={{ flex: 1, background: "#fee2e2", color: "#ef4444", border: "none", borderRadius: 10, padding: "10px 0", cursor: "pointer", fontWeight: 700, fontSize: 14 }}>❌ Reject</button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── RESTAURANT DASHBOARD ──────────────────────────────────────────

function RestaurantDashboard() {
  const { user, setScreen, setUser } = useApp();
  const [refresh, setRefresh] = useState(0);
  const myOrders = DB.orders.filter(o => o.restaurantId === user?.restaurantId);
  const pending = myOrders.filter(o => o.status === "pending");
  const preparing = myOrders.filter(o => o.status === "preparing");
  const done = myOrders.filter(o => ["accepted-delivery", "delivered"].includes(o.status));
  const todayRevenue = done.reduce((s, o) => s + o.total, 0);

  const accept = (orderId) => {
    const o = DB.orders.find(o => o.id === orderId);
    if (o) { o.status = "preparing"; setRefresh(r => r + 1); }
  };
  const reject = (orderId) => {
    const o = DB.orders.find(o => o.id === orderId);
    if (o) { o.status = "rejected"; setRefresh(r => r + 1); }
  };
  const ready = (orderId) => {
    const o = DB.orders.find(o => o.id === orderId);
    if (o) { o.status = "pending"; setRefresh(r => r + 1); }
  };

  const restaurant = DB.restaurants.find(r => r.id === user?.restaurantId);

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "20px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 2px" }}>{restaurant?.image} {restaurant?.name}</h1>
          <p style={{ color: "#9ca3af", fontSize: 14, margin: 0 }}>Restaurant Dashboard</p>
        </div>
        <button onClick={() => { setUser(null); setScreen("auth"); }} style={{ ...btnOutline, fontSize: 13 }}>Logout</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginBottom: 24 }}>
        {[["📬", "New", pending.length, "#fff7ed"], ["👨‍🍳", "Preparing", preparing.length, "#eff6ff"], ["✅", "Done", done.length, "#f0fdf4"], ["💰", `₹${todayRevenue}`, "Revenue", "#fdf4ff"]].map(([icon, label, sub, bg]) => (
          <div key={label} style={{ background: bg, borderRadius: 14, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 22 }}>{icon}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#1a1a1a" }}>{label}</div>
            <div style={{ fontSize: 11, color: "#9ca3af" }}>{sub}</div>
          </div>
        ))}
      </div>

      {pending.length > 0 && (
        <>
          <h2 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 12px", color: "#ef4444" }}>🔴 New Orders ({pending.length})</h2>
          {pending.map(order => (
            <div key={order.id} style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 12, border: "2px solid #fee2e2", boxShadow: "0 2px 8px rgba(239,68,68,0.1)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div><div style={{ fontWeight: 700, fontSize: 15 }}>Order #{order.id}</div><div style={{ fontSize: 12, color: "#9ca3af" }}>{new Date(order.createdAt).toLocaleTimeString()}</div></div>
                <span style={{ fontWeight: 700, color: "#ff6b35", fontSize: 16 }}>₹{order.total}</span>
              </div>
              <p style={{ fontSize: 13, color: "#374151", margin: "0 0 12px" }}>{order.items?.map(i => `${i.name} × ${i.qty}`).join(", ")}</p>
              <p style={{ fontSize: 13, color: "#9ca3af", margin: "0 0 12px" }}>📍 {order.address || "Delivery address"}</p>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => accept(order.id)} style={{ flex: 1, background: "#22c55e", color: "#fff", border: "none", borderRadius: 10, padding: "10px 0", cursor: "pointer", fontWeight: 700 }}>✅ Accept</button>
                <button onClick={() => reject(order.id)} style={{ flex: 1, background: "#fee2e2", color: "#ef4444", border: "none", borderRadius: 10, padding: "10px 0", cursor: "pointer", fontWeight: 700 }}>❌ Reject</button>
              </div>
            </div>
          ))}
        </>
      )}

      {preparing.length > 0 && (
        <>
          <h2 style={{ fontSize: 16, fontWeight: 700, margin: "16px 0 12px", color: "#2563eb" }}>👨‍🍳 Preparing ({preparing.length})</h2>
          {preparing.map(order => (
            <div key={order.id} style={{ background: "#eff6ff", borderRadius: 14, padding: 16, marginBottom: 12, border: "1px solid #bfdbfe" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div><div style={{ fontWeight: 700, fontSize: 15 }}>Order #{order.id}</div></div>
                <span style={{ fontWeight: 700, color: "#ff6b35" }}>₹{order.total}</span>
              </div>
              <p style={{ fontSize: 13, color: "#374151", margin: "0 0 12px" }}>{order.items?.map(i => `${i.name} × ${i.qty}`).join(", ")}</p>
              <button onClick={() => ready(order.id)} style={{ background: "#2563eb", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", cursor: "pointer", fontWeight: 700 }}>
                🚀 Ready for Pickup
              </button>
            </div>
          ))}
        </>
      )}

      {myOrders.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "#9ca3af" }}>
          <div style={{ fontSize: 48 }}>🏪</div>
          <p style={{ marginTop: 12 }}>No orders yet. Orders from customers will appear here.</p>
        </div>
      )}
    </div>
  );
}

// ─── SHARED STYLES ─────────────────────────────────────────────────

const inputStyle = {
  width: "100%", padding: "12px 14px", borderRadius: 12, border: "1.5px solid #e5e7eb",
  fontSize: 14, marginBottom: 12, boxSizing: "border-box", outline: "none", fontFamily: "inherit",
  transition: "border-color 0.2s"
};
const labelStyle = { fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 };
const btnPrimary = {
  background: "linear-gradient(135deg, #ff6b35, #ff8c42)", color: "#fff", border: "none",
  borderRadius: 12, padding: "12px 24px", cursor: "pointer", fontWeight: 700, fontSize: 15,
  transition: "all 0.2s"
};
const btnOutline = {
  background: "#fff", color: "#374151", border: "1.5px solid #e5e7eb",
  borderRadius: 12, padding: "12px 24px", cursor: "pointer", fontWeight: 600, fontSize: 15
};
const qtyBtn = {
  width: 32, height: 32, borderRadius: "50%", border: "none", cursor: "pointer",
  fontWeight: 700, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center"
};

// ─── APP ROOT ──────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("auth");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [currentOrder, setCurrentOrder] = useState(null);

  const ctx = { screen, setScreen, user, setUser, cart, setCart, selectedRestaurant, setSelectedRestaurant, currentOrder, setCurrentOrder };

  const screens = {
    auth: AuthScreen,
    home: HomeScreen,
    restaurant: RestaurantScreen,
    cart: CartScreen,
    checkout: CheckoutScreen,
    "order-tracking": OrderTracking,
    orders: OrdersScreen,
    profile: ProfileScreen,
    "delivery-dashboard": DeliveryDashboard,
    "restaurant-dashboard": RestaurantDashboard,
  };

  const Screen = screens[screen] || HomeScreen;

  return (
    <AppContext.Provider value={ctx}>
      <div style={{ minHeight: "100vh", background: "#f9fafb", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
        <Screen />
      </div>
    </AppContext.Provider>
  );
}
