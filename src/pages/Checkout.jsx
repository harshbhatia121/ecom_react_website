import { useCart } from "../context/CartContext"

// Shop WhatsApp number in international format, digits only.
const SHOP_WHATSAPP_NUMBER = "917999835526"

export default function Checkout(){
    const {getCartItemsWithProduct, updateQuantity, removeFromCart, getCartTotal} = useCart();
    const cartItems = getCartItemsWithProduct();
    const total = getCartTotal();
    function placeOrder(){
        const lines = cartItems.map(({ product, quantity }) =>
            `• ${product.name} × ${quantity} — $${(product.price * quantity).toFixed(2)}`
        );
        const message = [
            "Hi! I'd like to place this order:",
            "",
            ...lines,
            "",
            `Total: $${total.toFixed(2)}`,
        ].join("\n");

        window.open(`https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    }

    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">Checkout</h1>
                {cartItems.length === 0 ? <p className="checkout-empty">Your cart is empty.</p> :
                <div className="checkout-container">
                    <div className="checkout-items">
                        <h2 className="checkout-section-title">Order Summary</h2>
                        {cartItems.map((item)=>(
                            <div className="checkout-item" key={item.id}>
                                <img src={item.product.image} alt={item.product.name} className="checkout-item-image" />
                                <div className="checkout-item-details">
                                    <h3 className="checkout-item-name">{item.product.name}</h3>
                                    <p className="checkout-item-price">${item.product.price} each</p>
                                </div>
                                <div className="checkout-item-controls">
                                    <div className="quantity-controls">
                                        <button className="quantity-btn" aria-label={`Decrease ${item.product.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                        <span className="quantity-value">{item.quantity}</span>
                                        <button className="quantity-btn" aria-label={`Increase ${item.product.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                    <p className="checkout-item-total">${(item.product.price * item.quantity).toFixed(2)}</p>
                                    <button className="btn btn-secondary btn-small" onClick={() => removeFromCart(item.id)}>Remove</button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <aside className="checkout-summary">
                        <h2 className="checkout-section-title">Total</h2>
                        <div className="checkout-total">
                            <p className="checkout-total-label">Subtotal:</p>
                            <p className="checkout-total-value">${total.toFixed(2)}</p>
                        </div>
                        <div className="checkout-total">
                            <p className="checkout-total-label">Total:</p>
                            <p className="checkout-total-value checkout-total-final">${total.toFixed(2)}</p>
                        </div>
                        <p className="whatsapp-help">Your order summary will open in WhatsApp. Review it, then tap Send.</p>
                        <button className="btn btn-whatsapp btn-large btn-block" type="button" onClick={placeOrder}>Place order on WhatsApp</button>
                    </aside>
                </div>}
            </div>
        </div>
    )
}
