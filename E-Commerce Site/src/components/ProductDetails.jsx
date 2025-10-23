import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'
import { setSelectedProduct } from '../redux/slices/productSlice';
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { addToBasket, calculateBasket } from '../redux/slices/basketSlice';


function ProductDetails() {
    const { id } = useParams();
    const { products, selectedProduct } = useSelector((store) => store.product)

    const { price, image, title, description } = selectedProduct;
    const [count, setCount] = useState(0);

    const dispatch = useDispatch();

    const increment = () => {
        setCount(count + 1)
    }
    const decrement = () => {
        setCount(count - 1)
    }

    const addBasket = () => {
        const payload = {
            id,
            price,
            image,
            title,
            description,
            count
        }

        dispatch(addToBasket(payload));
        dispatch(calculateBasket());
    }

    useEffect(() => {
        getProductById();
    }, [])

    const getProductById = () => {
        products && products.map((product) => {
            if (product.id == id) {
                dispatch(setSelectedProduct(product));
            }
        })
    }

    return (
        <div style={{ marginTop: "30px", display: "flex", justifyContent: "center" }}>
            <div style={{ marginRight: "30px" }}>
                <img src={image} width={300} height={400} alt="" />
            </div>
            <div style={{ marginTop: "30px", fontFamily: "arial" }}>
                <h2>{title}</h2>
                <p>{description}</p>
                <h1 style={{ color: "red" }}>{price + "$"}</h1>
                <div style={{ display: "flex" }}>
                    <CiCirclePlus onClick={increment} style={{ marginRight: "5px", fontSize: "30px" }} />
                    <span style={{ fontSize: "25px" }}>{count}</span>
                    <CiCircleMinus onClick={decrement} style={{ marginLeft: "5px", fontSize: "30px" }} />
                </div>
                <div>
                    <button onClick={addBasket} className='detail-sepet' style={{ background: "light-gray", border: "none", marginTop: "20px", padding: "10px", borderRadius: "10px" }}>Sepete Ekle</button>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails