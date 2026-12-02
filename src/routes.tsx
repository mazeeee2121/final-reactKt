import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/Layout";
import { PrivateRoute } from "./components/PrivateRoute";
import LoginPage from "./pages/LoginPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import OrdersPage from "./pages/OrdersPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Layout,
        children: [
            { 
                index: true, 
                Component: ProductsPage 
            },
            { 
                path: "products/:id",
                Component: ProductDetailPage 
            },
            {
                path: "orders",
                element: (
                    <PrivateRoute>
                        <OrdersPage />
                    </PrivateRoute>
                ),
            },
            { 
                path: "login", 
                Component: LoginPage 
            },
            { 
                path: "*", 
                Component: NotFoundPage 
            },
        ],
    },
]);