import { useState } from "react";

const products = [
    { id: 1, name: "Pasta", price: 3.99 },
    { id: 2, name: "Ground Beef", price: 10.99 },
    { id: 3, name: "Gum", price: 1.99 }
];

function Cart(props) {
    let total = 0;

    for (let i = 0; i < props.cart.length; i++) {
        total = total + props.cart[i].price;
    }

    return (
        <div>
            {props.cart.length === 0 ? (
                <p>Your cart is empty. Add some products!</p>
            ) : (
                <div>
                    <ul>
                        {props.cart.map((product) => (
                            <li key={product.id}>
                                {product.name} - ${product.price.toFixed(2)}
                                <button
                                    onClick={() => props.onRemove(product.id)}
                                    style={{ marginLeft: "10px" }}
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>

                    <p>Total price: ${total.toFixed(2)}</p>

                    <button onClick={() => props.onClear()}>
                        Clear Cart
                    </button>
                </div>
            )}
        </div>
    );
}

function App() {
    const [cart, setCart] = useState([]);

    function addToCart(product) {
        const newProduct = {
            ...product,
            id: Date.now()
        };

        setCart([...cart, newProduct]);
    }

    function removeFromCart(id) {
        const updatedCart = cart.filter((product) => product.id !== id);
        setCart(updatedCart);
    }

    function clearCart() {
        setCart([]);
    }

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h1>Products</h1>

            <div style={{ display: "flex", gap: "15px" }}>
                {products.map((product) => (
                    <div
                        key={product.id}
                        style={{
                            border: "1px solid lightgray",
                            borderRadius: "5px",
                            padding: "15px",
                            width: "150px"
                        }}
                    >
                        <h2>{product.name}</h2>

                        <p>Price: ${product.price.toFixed(2)}</p>

                        <button onClick={() => addToCart(product)}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>

            <h2>Shopping Cart</h2>

            <Cart
                cart={cart}
                onRemove={removeFromCart}
                onClear={clearCart}
            />
        </div>
    );
}

export default App;