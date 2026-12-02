import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import RestaurantList from "./pages/Restaurants/RestaurantList";
import CreateRestaurant from "./pages/Restaurants/CreateRestaurant";
import RestaurantDetails from "./pages/Restaurants/RestaurantDetails";
import EditRestaurant from "./pages/Restaurants/EditRestaurant";
import RestaurantMenu from "./pages/Menus/RestaurantMenu";
import CreateMenuItem from "./pages/Restaurants/CreateMenuItem";

import ApproveRestaurant from "./pages/admin/ApproveRestaurant";
import AdminUsers from "./pages/admin/AdminUsers";
import CreateCategory from "./pages/admin/CreateCategory";
import AllCategory from "./pages/admin/AllCategory";
import EditMenuItem from "./pages/Restaurants/EditMenuItem";
import Cart from "./pages/Cart/Cart";
import EditCategory from "./pages/admin/EditCategory";

import "./App.css";

function App() {
  return (
    <div className="site-app">
      <Navbar />
      <div className="site-content">
        <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/restaurants"
          element={
            <ProtectedRoute>
              <RestaurantList />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/restaurants/create"
          element={
            <ProtectedRoute>
              <CreateRestaurant />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/restaurants/:restaurantID"
          element={
            <ProtectedRoute>
              <RestaurantDetails />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/restaurants/:restaurantID/create-item"
          element={
            <ProtectedRoute>
              <CreateMenuItem />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/restaurants/:restaurantID/edit"
          element={
            <ProtectedRoute>
              <EditRestaurant />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/cart/"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/admin/restaurants"
          element={
            <ProtectedRoute>
              <ApproveRestaurant />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <AdminUsers />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/admin/create/category"
          element={
            <ProtectedRoute>
              <CreateCategory />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/admin/category"
          element={
            <ProtectedRoute>
              <AllCategory />
            </ProtectedRoute>
          }
        ></Route>
        <Route path="/restaurants" element={<ProtectedRoute><RestaurantList/></ProtectedRoute>}></Route>
        <Route path="/restaurants/create" element={<ProtectedRoute><CreateRestaurant/></ProtectedRoute>}></Route>
        <Route path="/restaurants/:restaurantID" element={<ProtectedRoute><RestaurantDetails/></ProtectedRoute>}></Route>
        <Route path="/restaurants/:restaurantID/create-item" element={<ProtectedRoute><CreateMenuItem/></ProtectedRoute>}></Route>
        <Route path="/restaurants/:restaurantID/:menuItemID/edit" element={<ProtectedRoute><EditMenuItem/></ProtectedRoute>}></Route>
        <Route path="/restaurants/:restaurantID/edit" element={<ProtectedRoute><EditRestaurant/></ProtectedRoute>}></Route>
        <Route path="/cart/" element={<ProtectedRoute><Cart/></ProtectedRoute>}></Route>
        </Routes>
      </div>
    </div>
  );
}

export default App;
