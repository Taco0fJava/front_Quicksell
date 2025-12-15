import React, { useState } from 'react';
import './Carrito.css'; 
import './App.css';
import 'boxicons/css/boxicons.min.css';

export default function Carrito() {
  
    const userData = {
        name: "Alex",
        isLoggedIn: true,
        id_usuario: 1, // ← IMPORTANTE: CAMBIA A TU ID REAL
    };

    const mockProducts = [
        {
            id: 1,
            name: "Chiwaka Collection Japanese",
            desc: "Amigos tiernos",
            price: 799,
            stock: 12,
            img: "../img/chikawa_pluches.webp",
        },
        {
            id: 2,
            name: "Kirby",
            desc: "Peluche suave oficial nintendo",
            price: 499,
            stock: 8,
            img: "../img/kirby_pluche.png",
        },
        {
            id: 3,
            name: "Tenis Converse Rojos",
            desc: "Comodidad con cada paso que das",
            price: 11499,
            stock: 5,
            img: "../img/tnis.jpg",
        },
    ];

    const [cartItems, setCartItems] = useState([]); 
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleLogout = () => alert("Sesión cerrada (simulado)");

    const handleAddToCart = (product) => {
        const existingItemIndex = cartItems.findIndex(item => item.id === product.id);

        if (existingItemIndex !== -1) {
            const updatedCartItems = cartItems.map((item, index) => {
                if (index === existingItemIndex) {
                    return { ...item, cantidad: item.cantidad + 1 };
                }
                return item;
            });
            setCartItems(updatedCartItems);
        } else {
            const newItem = {
                id: product.id,
                name: product.name,
                price: product.price,
                img: product.img,
                cantidad: 1,
            };
            setCartItems([...cartItems, newItem]);
        }
    };

    const handleEmptyCart = () => {
        setCartItems([]);
        alert("Carrito vaciado");
    };

    const totalCarrito = cartItems.reduce(
        (acc, item) => acc + item.price * item.cantidad,
        0
    );

    const formatCurrency = (amount) => {
        return amount.toLocaleString('es-MX', {
            style: 'decimal',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // 🟣🟣🟣 FUNCIÓN PARA CREAR COMPRA REAL
    const handlePurchase = async () => {
        if (cartItems.length === 0) {
            alert("Tu carrito está vacío");
            return;
        }

        try {
            const response = await fetch("http://localhost:5038/api/Compras", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id_usuario: userData.id_usuario,
                    id_proveedor: 1, // ← cambia si ocupas otro proveedor real
                    nota_seguimiento: "",
                    detalles: cartItems.map(item => ({
                        id_producto: item.id,
                        cantidad: item.cantidad,
                    })),
                }),
            });

            if (!response.ok) {
                const err = await response.text();
                throw new Error("Error en compra: " + err);
            }

            const data = await response.json();
            alert(`✔ Compra realizada con éxito. Solicitud #${data.id_solicitud}`);

            setCartItems([]); // Limpia carrito

        } catch (error) {
            console.error(error);
            alert("❌ No se pudo completar la compra.");
        }
    };

    return (
        <div className="carrito-page">

            <header className="header">
                <div className="logo">QuickSell</div>

                <div className="search-bar">
                    <input type="text" placeholder="Buscar productos..." />
                    <i className="bx bx-search"></i>
                </div>

                <div className="header-actions">

                    <div className="user-area">
                        <span>Hola, {userData.name}</span>

                        <i
                            className="bx bx-user-circle icon"
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                        ></i>

                        {isProfileOpen && (
                            <div className="dropdown">
                                <button onClick={handleLogout}>Cerrar Sesión</button>
                            </div>
                        )}
                    </div>

                    <div className="cart-area">
                        <i
                            className="bx bx-cart icon"
                            onClick={() => setIsCartOpen(!isCartOpen)}
                        ></i>

                        <span className="cart-count">{cartItems.length}</span>

                        {isCartOpen && (
                            <div className="cart-dropdown">
                                <h4>Mi Carrito</h4>

                                {cartItems.length === 0 ? (
                                    <p className="empty">Carrito vacío</p>
                                ) : (
                                    <div className="cart-list">
                                        {cartItems.map((item) => (
                                            <div className="cart-item" key={item.id}>
                                                <img src={item.img} alt={item.name} />
                                                <div>
                                                    <p className="item-name">{item.name}</p>
                                                    <span className="item-details">
                                                        ${formatCurrency(item.price)} x {item.cantidad}
                                                    </span>
                                                    <strong className="item-subtotal">
                                                        ${formatCurrency(item.price * item.cantidad)}
                                                    </strong>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div className="cart-total">
                                    Total: <strong>${formatCurrency(totalCarrito)}</strong>
                                </div>

                                {/* 🔥 BOTÓN FINAL: ENVÍA LA COMPRA REAL */}
                                <button className="btn buy" onClick={handlePurchase}>
                                    Comprar ahora
                                </button>

                                <button className="btn empty" onClick={handleEmptyCart}>
                                    Vaciar Carrito
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="carousel">
                <div className="carousel-track">
                    <img src="../img/banner.webp" alt="Banner 1" />
                    <img src="../img/hero.jpg" alt="Hero" />
                    <img src="../img/curso1.jpg" alt="Curso 1" />
                </div>
            </div>

            <h2 className="title">Artículos que te gustarían</h2>

            <div className="products-grid">
                {mockProducts.map((p) => (
                    <div className="product-card" key={p.id}>
                        <img src={p.img} alt={p.name} />

                        <h3>{p.name}</h3>
                        <p className="desc">{p.desc}</p>

                        <div className="price">${formatCurrency(p.price)}</div>
                        <div className="stock">Stock: {p.stock}</div>

                        <button
                            className="btn add"
                            onClick={() => handleAddToCart(p)}
                        >
                            Agregar al carrito
                        </button>
                    </div>
                ))}
            </div>

        </div>
    );
}
