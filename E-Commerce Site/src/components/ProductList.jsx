import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllProducts } from '../redux/slices/productSlice';
import Product from './Product';

function ProductList() {
    const dispatch = useDispatch();
    const { products, searchTerm } = useSelector((store) => store.product);

    // 🔍 Arama filtresi
    const filteredProducts = (products || []).filter((product) => {
        const title = product?.title?.toLowerCase() || "";
        const term = searchTerm?.toLowerCase() || "";
        return title.includes(term);
    });

    useEffect(() => {
        dispatch(getAllProducts())
    }, [dispatch]);

    return (
        <div className='flex-row' style={{ flexWrap: "wrap" }}>
            {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                    <Product key={product.id} product={product} />
                ))
            ) : (
                <p style={{ margin: "20px auto", fontSize: "18px" }}>Ürün Bulunamadı</p>
            )}
        </div>
    )
}

export default ProductList
