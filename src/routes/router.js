import { createRouter, createWebHistory } from 'vue-router'

/* CLIENT */
import DefaultLayout from '../views/client/DefaultLayout.vue'
import Home from '../views/client/Home.vue'
import Product from '../views/client/Product.vue'
import ProductDetail from '../views/client/ProductDetail.vue'

/* AUTH */
import Login from '../views/client/Login.vue'
import Register from '../views/client/Register.vue'
import Cart from '../views/client/Cart.vue'

/* ADMIN */
import AdminLayout from '../views/admin/AdminLayout.vue'
import Dashbroad from '../views/admin/Dashbroad.vue'


const routes = [
    {
        path: "/",
        component: DefaultLayout,
        children: [
            { path: '', component: Home },
            { path: 'product', component: Product, name: 'product-list' },
            { path: 'product/:id', component: ProductDetail, name: 'product-detail', props: true },
            // Auth
            { path: "login", component: Login, name: "login" },
            { path: "register", component: Register, name: "register" },

            // Cart
            { path: "cart", component: Cart, name: "cart" },
              //checkout
            { path: "checkout", component: () => import("../views/client/Checkout.vue"), name: "checkout" }

        ]
    },

    {
        path: "/admin",
        component: AdminLayout,
        children: [
            { path: "", component: Dashbroad },
            //categories
            { path: "categories", component: () => import("../views/admin/Categories.vue") },
            { path: "categories/add", component: () => import("../views/admin/addCategory.vue") },
            { path: "categories/edit/:id", component: () => import("../views/admin/editCategory.vue") },


            // Products
            { path: "products", component: () => import("../views/admin/Products.vue") },
            { path: "products/add", component: () => import("../views/admin/addProducts.vue") },

            // Users
            { path: "users", component: () => import("../views/admin/Users.vue") },

            // Orders
            { path: "orders", component: () => import("../views/admin/Orders.vue") },
            { path: "orders/:id", component: () => import("../views/admin/OrderDetail.vue") },
          

        ]
    },




]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})
