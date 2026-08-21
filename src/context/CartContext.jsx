import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  // ========================================
  // CART STATE
  // ========================================

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });


  // ========================================
  // SAVE CART
  // ========================================

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);


  // ========================================
  // GET PRODUCT ID
  // ========================================

  const getProductId = (product) => {
    return product._id || product.id;
  };


  // ========================================
  // ADD PRODUCT TO CART
  // ========================================

  const addToCart = (product, quantity = 1) => {
    setCart((currentCart) => {
      const productId = getProductId(product);

      const existingProduct = currentCart.find(
        (item) =>
          getProductId(item) === productId
      );

      const stock = Number(product.stock || 0);
      const addQuantity = Number(quantity);

      // No stock
      if (stock <= 0) {
        alert("This product is out of stock.");
        return currentCart;
      }


      // ======================================
      // PRODUCT ALREADY IN CART
      // ======================================

      if (existingProduct) {
        const newQuantity =
          Number(existingProduct.quantity) +
          addQuantity;


        // Stock limit
        if (newQuantity > stock) {
          alert(
            `Only ${stock} item(s) available in stock.`
          );

          return currentCart;
        }


        return currentCart.map((item) =>
          getProductId(item) === productId
            ? {
                ...item,
                quantity: newQuantity,
              }
            : item
        );
      }


      // ======================================
      // NEW PRODUCT
      // ======================================

      if (addQuantity > stock) {
        alert(
          `Only ${stock} item(s) available in stock.`
        );

        return currentCart;
      }


      return [
        ...currentCart,
        {
          ...product,
          quantity: addQuantity,
        },
      ];
    });
  };


  // ========================================
  // REMOVE PRODUCT
  // ========================================

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter(
        (item) =>
          getProductId(item) !== id
      )
    );
  };


  // ========================================
  // UPDATE PRODUCT QUANTITY
  // ========================================

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    setCart((currentCart) =>
      currentCart.map((item) => {
        const itemId = getProductId(item);

        if (itemId !== id) {
          return item;
        }

        const stock = Number(item.stock || 0);


        // Stock limit
        if (quantity > stock) {
          alert(
            `Only ${stock} item(s) available in stock.`
          );

          return item;
        }


        return {
          ...item,
          quantity: Number(quantity),
        };
      })
    );
  };


  // ========================================
  // CLEAR CART
  // ========================================

  const clearCart = () => {
    setCart([]);
  };


  // ========================================
  // TOTAL ITEMS
  // ========================================

  const cartCount = cart.reduce(
    (total, item) =>
      total + Number(item.quantity),
    0
  );


  // ========================================
  // TOTAL PRICE
  // ========================================

  const cartTotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.price) *
        Number(item.quantity),
    0
  );


  // ========================================
  // PROVIDER
  // ========================================

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}


// ========================================
// CUSTOM HOOK
// ========================================

export function useCart() {
  return useContext(CartContext);
}