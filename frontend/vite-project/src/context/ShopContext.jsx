import { create } from "zustand";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import Product from "../pages/Product";

const useShopStore = create((set, get) => ({

    products: products,
    currency: 'Rs',
    delivery_fee: 10,
    catgories: ['Men', 'Women', 'Kids'],
    // loggin 
    loggedIn: false,

    // State variables for search/visibility
    search: '',
    showSearch: true,
  


    //   for cart
    cartItems: {},
    // ... (inside useShopStore)

    // Renamed the action for clarity: addToCart

    addToCart: (itemId) => set((state) => {
        const cartData = { ...state.cartItems };

        if (!cartData[itemId]) {
            cartData[itemId] = 0;
        }

        cartData[itemId] += 1;

        console.log("Updated cart:", cartData);

        return { cartItems: cartData };
    }),

    getCartCount: () => {
        const state = get();
        const cartData = state.cartItems;
        let totalCount = 0;

        for (const itemId in cartData) {
            totalCount += cartData[itemId];
        }

        return totalCount;
    },

    getCartAmount: () => {
        const state = get();
        const cartData = state.cartItems;
        const productsList = state.products;

        let totalAmount = 0;

        for (const itemId in cartData) {
            const productInfo = productsList.find((p) => p._id === itemId);
            if (productInfo) {
                totalAmount += productInfo.price * cartData[itemId];
            }
        }

        return totalAmount;
    },



   updateQuantity: (itemId, quantity) => {
  set((state) => {
    const updatedCart = { ...state.cartItems };

    if (quantity <= 0) {
      // remove the item entirely
      delete updatedCart[itemId];
    } else {
      // update the quantity
      updatedCart[itemId] = quantity;
    }

    return { cartItems: updatedCart };
  });
},


    // --- Actions (Setters) ---
    setLogin: (value) => set({ loggedIn: value }),
    // A function to update the search state
    setSearch: (newSearch) => set({ search: newSearch }),
    // A function to toggle or set the showSearch state
    setShowSearch: (value) => set({ showSearch: value }),


   
}));

export default useShopStore;