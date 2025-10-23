import { useEffect, useState } from 'react'
import './App.css'
import Container from '@mui/material/Container';
import PageContainer from './container/PageContainer';
import Header from './components/Header';
import RouterConfig from './config/RouterConfig';
import Loading from './components/Loading';
import Drawer from '@mui/material/Drawer';
import { useDispatch, useSelector } from 'react-redux';
import { store } from './redux/store';
import { GoTrash } from "react-icons/go";
import { setDrawer, calculateBasket, removeFromBasket } from './redux/slices/basketSlice';


function App() {

  const { products, drawer, totalAmount } = useSelector((store) => store.basket);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(calculateBasket());
  }, [])

  return (
    <div>
      <PageContainer>
        <Loading />
        <Header />
        <RouterConfig />
        <Drawer onClose={() => dispatch(setDrawer())} anchor='right' open={drawer} >
          {
            products && products.map((products) => {
              return (
                <div key={products.id}>
                  <div style={{ padding: "15px" }} className='flex-row' >
                    <img style={{ marginRight: "5px" }} src={products.image} width={50} height={50} />
                    <p style={{ width: "350px" }}>{products.title} ({products.count})</p>
                    <p style={{ fontWeight: "bold", marginRight: "5px", width: "50px" }}>{products.price}{"$"}</p>
                    <GoTrash onClick={() => dispatch(removeFromBasket(products.id))} style={{ width: "15px", color: "rgb(185,76,76)" }} />
                  </div>

                </div>
              )
            })
          }
          <div>
            <p className='tutar'>Toplam Tutar : {totalAmount}$</p>
          </div>
        </Drawer>

      </PageContainer>
    </div>
  )
}

export default App
