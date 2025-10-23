import { createSlice } from '@reduxjs/toolkit'
import Product from '../../components/Product';

const getBasketFromStorage = () => {
    if (localStorage.getItem("basket")) {
        return JSON.parse(localStorage.getItem("basket"));
    }
    return [];
}

const initialState = {
    products: getBasketFromStorage(),
    drawer: false,
    totalAmount: 0,
    searchTerm: ""


}

const writeFromBasketToStorage = (basket) => {
    localStorage.setItem("basket", JSON.stringify(basket))
}

export const basketSlice = createSlice({
    name: "basket",
    initialState,
    reducers: {

        addToBasket: (state, action) => {
            const findProduct = state.products && state.products.find((product) => product.id === action.payload.id);
            if (findProduct) {

                const extractedProducts = state.products.filter((product) => product.id != action.payload.id);

                findProduct.count += action.payload.count;
                state.products = [...extractedProducts, findProduct];
                writeFromBasketToStorage(state.products);

            } else {
                state.products = [...state.products, action.payload];
                writeFromBasketToStorage(state.products);
            }
        },

        setDrawer: (state, action) => {
            state.drawer = !state.drawer;
        },

        calculateBasket: (state, action) => {
            state.totalAmount = 0;
            state.products && state.products.map((product) => {
                state.totalAmount += product.price * product.count;
            })
            state.totalAmount = parseFloat(state.totalAmount.toFixed(2));
        },

        removeFromBasket: (state, action) => {
            // action.payload = silinecek ürünün id'si
            const filtered = state.products.filter(product => product.id !== action.payload);
            state.products = filtered;
            localStorage.setItem("basket", JSON.stringify(filtered));

            // toplam tutarı yeniden hesapla
            let total = 0;
            state.products.forEach((product) => {
                total += product.price * (product.count || 1);
            });
            state.totalAmount = total;
        },

        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        }


    }
})

export const { addToBasket, setDrawer, calculateBasket, removeFromBasket, setSearchTerm } = basketSlice.actions

export default basketSlice.reducer