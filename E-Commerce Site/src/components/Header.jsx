import React, { useState } from 'react'
import '../css/Header.css';
import { CiShoppingBasket } from "react-icons/ci";
import { CiLight } from "react-icons/ci";
import { IoIosMoon } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import Badge from '@mui/material/Badge';
import { useDispatch, useSelector } from 'react-redux';
import { store } from '../redux/store';
// import { setDrawer, setSearchTerm } from '../redux/slices/basketSlice';
import { setDrawer } from '../redux/slices/basketSlice';
import { setSearchTerm } from '../redux/slices/productSlice';




function Header() {

    const [theme, setTheme] = useState(false);

    const dispatch = useDispatch();

    const navigate = useNavigate();

    // const { products, searchTerm } = useSelector((store) => store.basket);
    const { products } = useSelector((store) => store.basket);
    const { searchTerm } = useSelector((store) => store.product);

    const changeTheme = () => {

        const root = document.getElementById("root");
        if (theme) {
            root.style.backgroundColor = "black";
            root.style.color = "white";
        } else {
            root.style.backgroundColor = "white";
            root.style.color = "black";
        }
        setTheme(!theme);
    }

    return (
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <div onClick={() => navigate("/")} className='flex-row'>
                <img className='logo' src="./src/images/logo.png" />
                <p className='logo-text'>ERT-ART</p>
            </div>
            <div className='flex-row'>
                <input className='search-input' type="text" placeholder='search...' value={searchTerm} onChange={(e) => dispatch(setSearchTerm(e.target.value))} />
                <div>

                    {
                        theme ? <IoIosMoon className='icon' onClick={changeTheme} /> : <CiLight className='icon' onClick={changeTheme} />
                    }

                    <Badge onClick={() => dispatch(setDrawer())} style={{ fontSize: "30px", marginLeft: "20px" }} badgeContent={products.length} color="error">
                        <CiShoppingBasket style={{ marginRight: "5px", marginTop: "-5px" }} className='icon' />
                    </Badge>

                </div>
            </div>
        </div>

    )
}

export default Header