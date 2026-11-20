import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Components/Login';
import Register from './Components/Register';
import AdminHome from './Components/AdminHome';
import Dashboard from './Components/Dashboard';
import ShowUser from './Components/ShowUser';
import Home from './Components/Home';
import AddCategory from './Components/AddCategory';
import AddProduct from './Components/AddProduct';
import ShowCategory from './Components/ShowCategory';
import ShowProduct from './Components/ShowProduct';
import Category from './Components/Category';
import Product from './Components/Product';
import EditCategory from './Components/EditCategory';
import EditProduct from './Components/EditProduct';
import AdminProfile from './Components/AdminProfile';
import About from './Components/About';
import Contact from './Components/Contact';
import ProductDetail from './Components/ProductDetail';
import Cart from './Components/Cart';
import ShowOrder from './Components/ShowOrder';
import MyOrder from './Components/MyOrder';
import Checkout from './Components/Checkout';
import ConfirmOrder from './Components/ConfirmOrder';
import UserProfile from './Components/UserProfile';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div className="App">
      <ToastContainer position="top-right" autoClose={2000} />

      <BrowserRouter>
        <Routes>
          <Route path='' Component={Home} />
          <Route path='login' Component={Login} />
          <Route path='register' Component={Register} />
          <Route path='admin' Component={AdminHome} />
          <Route path='dashboard' Component={Dashboard} />
          <Route path='showuser' Component={ShowUser} />
          <Route path='addcategory' element={<AddCategory />} />
          <Route path='showcategory' element={<ShowCategory />} />
          <Route path='editcategory/:id' element={<EditCategory />} />
          <Route path='editproduct/:id' element={<EditProduct />} />


          <Route path='addproduct' element={<AddProduct />} />
          <Route path='showproduct' element={<ShowProduct />} />
          <Route path='category' element={<Category />} />
          <Route path='shop' element={<Product />} />
          <Route path='home' element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='contact' element={<Contact />} />
          <Route path='adminprofile' element={<AdminProfile />} />
          <Route path='profile' element={<UserProfile />} />
          <Route path='userprofile' element={<UserProfile />} />
          <Route path='productdetail/:id' element={<ProductDetail />} />
          <Route path='cart' element={<Cart />} />
          <Route path='showorder' element={<ShowOrder />} />
          <Route path='myorders' element={<MyOrder />} />
          <Route path='my_orders' element={<MyOrder />} />
          <Route path='checkout' element={<Checkout />} />
          <Route path='confirm_order' element={<ConfirmOrder />} />
          <Route path='confirm_order/:id' element={<ConfirmOrder />} />
          <Route path='confirmorder' element={<ConfirmOrder />} />
          <Route path='order_confirm' element={<ConfirmOrder />} />
          <Route path='orderconfirm' element={<ConfirmOrder />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
