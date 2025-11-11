import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import FarmerPage from "./components/FarmerPage/FarmerPage";
import ProductPage from "./components/ProductPage/ProductPage";
import HomePage from "./components/HomePage/HomePage";
import Sidebar from "./components/SideBar/SideBar";
import ConsumerPage from "./components/ConsumerPage/ConsumerPage";
import ConsumerNavBar from "./components/ConsumerNavBar/ConsumerNavbar";
import FarmerSellerPage from "./components/FarmerSellerPage/FarmerSellerPage";
import SellerOrderPage from "./components/Orders/SellerOrders/SellerOrderPage";
import FarmerOrderPage from "./components/Orders/FarmerOrders/FarmerOrderPage";
import DeliveryPostPage from "./components/Orders/DeliveryPosts/DeliveryPosts";
import DeliverymanPage from "./components/DeliverymanPage/DeliverymanPage";
import ConsumerHomePage from "./components/AfterRegistered/ConsumerHomePage/ConsumerHomePage";
import ConsumerProfilePage from "./components/AfterRegistered/ConsumerProfilePage/ConsumerProfilePage"
import FarmerProfilePage from "./components/AfterRegistered/FarmerProfilePage/FarmerProfilePage";
import StateDistrictSelector from "./components/Register/StateDistrictSelector";
//import Register from "./components/Register/RegisterPage";
import RegisterPage from "./components/Register/RegisterPage";
import VegetablePage from "./components/CatogeryPages/VegetablePage/VegetablePage";
import FruitPage from "./components/CatogeryPages/FruitPage/FruitPage";
import GrainsPage from "./components/CatogeryPages/GrainsPage/GrainsPage";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import SpicesPage from "./components/CatogeryPages/SpicesPage/SpicesPage";
import OtherPage from "./components/CatogeryPages/OtherPage/OtherPage";
import RegUserHomePage from "./components/AfterRegistered/RegUserHomePage/RegUserHomePage";
import Login from "./components/Login/Login";
import OrderPage from "./components/OrderPage/OrderPage";
import AddressPage from "./components/AddressPage/AddressPage";
//import CatogeryPage from "./components/CatogeryPages/CatogeryPage";
import MyOrders from "./components/MyOrders/MyOrders";
import RegFarmer from "./components/AfterRegistered/RegFarmerPage/RegFarmerPage";
import RegVegetablePage from "./components/AfterRegistered/RegVegetablePage/RegVegetablePage";
import RegFruitPage from "./components/AfterRegistered/RegFruitPage/RegFruitPage";
import RegOtherPage from "./components/AfterRegistered/RegOtherPage/RegOtherPage";
import RegSpicesPage from "./components/AfterRegistered/RegSpicesPage/RegSpicesPage";
import RegGrainsPage from "./components/AfterRegistered/RegGrainsPage/RegGrainsPage";
import AddProduct from "./components/CatogeryPages/AddProductPage";
import CartPage from "./components/CartPage/CartPage";
import Payment from "./components/Payment/Payment"; 
import { LanguageProvider } from './contexts/LanguageContext';
import ForgotPassword from "./components/Forgot-Password/ForgotPassword";
function App() {
  return (
    <LanguageProvider>
    <Router>
      <Routes>

        <Route path="/" element={<HomePage />} />
        <Route path="/farmer" element={<FarmerPage />} />
        <Route path="/consumer" element={<ConsumerPage />} />
        <Route path="/both" element={<FarmerSellerPage />} />
        <Route path="/deliveryman" element={<DeliverymanPage />} />
        <Route path="/ConsumerHomePage" element={<ConsumerHomePage />} />
        <Route path="/ConsumerProfilePage" element={<ConsumerProfilePage />} />
        <Route path="/FarmerProfilePage" element={<FarmerProfilePage />} />
        <Route path="/ConsumerNavBar" element={<ConsumerNavBar />} />
        <Route path="/productpage" element={<ProductPage />} />
        <Route path="/sellerorder" element={<SellerOrderPage />} />
        <Route path="/StateDistrictSelector"  element={<StateDistrictSelector/>}/>
        <Route path="/address" element={<AddressPage/>}></Route>
        <Route path="/farmerorder" element={<FarmerOrderPage />} />
        <Route path="/MyOrders" element={<MyOrders />} />
        <Route path="/deliverypost" element={<DeliveryPostPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/vegetable" element={<VegetablePage />} />
        <Route path="/fruit" element={<FruitPage />} />
        <Route path="/sidebar" element={<Sidebar />} />
        <Route path="/grain" element={<GrainsPage />} />
        <Route path="/spices" element={<SpicesPage />} />
        <Route path="/other" element={<OtherPage />} />
        <Route path="/homepage-registeredusers" element={<RegUserHomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/ProductDetails/:item" element={<ProductDetails/>} />
        <Route path="/regfarmer" element={<RegFarmer />} />
        <Route path="/regvegetable" element={<RegVegetablePage />} />
        <Route path="/regfruit" element={<RegFruitPage />} />
        <Route path="/reggrain" element={<RegGrainsPage />} />
        <Route path="/regspices" element={<RegSpicesPage />} />
        <Route path="/regother" element={<RegOtherPage />} />
        <Route path="/cart" element={<CartPage />} /> {/* Route for CartPage */}
       < Route exact path="/forgot-password" element={<ForgotPassword />} />
        {/* New Route for Payment */}
        <Route path="/payment" element={<Payment />} />
      </Routes>
    </Router>
    </LanguageProvider>  );
}

export default App;
