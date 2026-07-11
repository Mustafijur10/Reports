import { createRouter, createWebHistory } from "vue-router";
import store from "@/store";

import PageNotFound from "@/PageNotFound.vue";

// /***** */

import Home from "@/front/Home.vue";
import List from "@/front/List.vue"; 
import Order from "@/front/OrderList.vue";
import FormOrder from "@/front/OrderListForm.vue"; 

// /***** */

import DashBoard from "@/admin/DashBoard.vue";
import SalesDashBoard from "@/admin/SalesDashBoard.vue";

// /***** */

import Login from "@/admin/auth/Login.vue";
import ForgotPassword from "@/admin/auth/ForgotPassword.vue";
import PasswordReset from "@/admin/auth/PasswordReset.vue";
import Register from "@/admin/auth/Register.vue";
import CreateUser from "@/admin/auth/CreateUser.vue";

import OrderList from "@/admin/Order.vue";
import OrderForm from "@/admin/OrderForm.vue";
import Settings from "@/admin/Settings.vue";

// import Users from '@/admin/auth/Users.vue';

import Auth from "@/auth.js";

// Reports Starts 
import SalesReport from "@/admin/reports/SalesReport.vue";
import PurchaseReport from "@/admin/reports/PurchaseReport.vue";
import InventoryReport from "@/admin/reports/InventoryReport.vue";
import InventoryStockHistory from "@/admin/reports/InventoryStockHistory.vue";
import InvoiceReport from "@/admin/reports/InvoiceReport.vue";

// inventory 
import Products from "@/admin/inventory/Products.vue";
import ProductAdd from "@/admin/inventory/ProductAdd.vue";
import ExpiredProduct from "@/admin/inventory/ExpiredProduct.vue";
import Category from "@/admin/inventory/Category.vue";
import SubCategory from "@/admin/inventory/SubCategory.vue";
import LowStock from "@/admin/inventory/LowStock.vue";
import Brands from "@/admin/inventory/Brands.vue";

// sales 
import Invoices from "@/admin/sales/Invoices.vue";


const routes = [
    // /******** Front Routes */

    { path: "/", name: "home", component: Home, meta: { layout: "front" } },
    { path: "/dash-1", name: "list", component: List, meta: { layout: "front" } },
    { path: "/dash-2", name: "order", component: Order, meta: { layout: "front" } },
    { path: "/dash-3", name: "formorder", component: FormOrder, meta: { layout: "front" } },

    // /******** Admin Routes */

    { path: "/admin/login", component: Login, name: "Login", meta: { layout: "auth" }, },
    { path: "/admin/register", component: Register, name: "Register", meta: { layout: "auth" }, },
    { path: "/admin/create-user", component: CreateUser, name: "Create User", meta: { requiresAuth: true }, },
    // {path: '/admin/users' , component: Users , name: "System User" , meta: { requiresAuth: true },},

    { path: "/admin/forgot-password", component: ForgotPassword, name: "ForgotPassword", meta: { layout: "auth" }, },
    { path: "/password/reset", component: PasswordReset, name: "PasswordReset", meta: { layout: "auth" }, },

    { path: "/admin/settings", name: "Settings", component: Settings, meta: { requiresAuth: true }, },
    { path: "/admin/sales-report", name: "Sales Report", component: SalesReport, meta: { requiresAuth: true }, },
    { path: "/admin/purchase-report", name: "Purchase Report", component: PurchaseReport, meta: { requiresAuth: true }, },
    { path: "/admin/inventory-report", name: "Inventory Report", component: InventoryReport, meta: { requiresAuth: true }, },
    { path: "/admin/inventory-stock-history", name: "Inventory Stock History", component: InventoryStockHistory, meta: { requiresAuth: true }, },
    { path: "/admin/invoice-report", name: "Invoice Report", component: InvoiceReport, meta: { requiresAuth: true }, },

    // /******************** */
    
    { path: "/admin", name: "Dashboard", component: DashBoard, meta: { requiresAuth: true }, },
    { path: "/admin/sales-dashboard", name: "Sales Dashboard", component: SalesDashBoard, meta: { requiresAuth: true }, },
    { path: "/admin/order", name: "OrderForm", component: OrderForm, meta: { requiresAuth: true }, },

    // inventory 
    { path: "/admin/products", name: "Products", component: Products, meta: { requiresAuth: true }, },
    { path: "/admin/products-create", name: "Create Product", component: ProductAdd, meta: { requiresAuth: true }, },
    { path: "/admin/products-expired", name: "Expired Product", component: ExpiredProduct, meta: { requiresAuth: true }, },
    { path: "/admin/category", name: "Category", component: Category, meta: { requiresAuth: true }, },
    { path: "/admin/sub-category", name: "Sub Category", component: SubCategory, meta: { requiresAuth: true }, },
    { path: "/admin/low-stock", name: "LowStock", component: LowStock, meta: { requiresAuth: true }, },
    { path: "/admin/brands", name: "Brands", component: Brands, meta: { requiresAuth: true }, },

    // sales
    { path: "/admin/invoices", name: "Invoices", component: Invoices, meta: { requiresAuth: true }, },
    

    // reports 
    { path: "/admin/sales-orders", name: "Order", component: OrderList, meta: { requiresAuth: true }, },

    // /******************** */

    { path: "/:catchAll(.*)*", name: "PageNotFound", component: PageNotFound, meta: { layout: "front" }, },
];

const router = new createRouter({
    history: createWebHistory(),
    linkExactActiveClass: "active",
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        } else {
            return { left: 0, top: 0 };
        }
    },
});

router.beforeEach((to, from, next) => {
    if (to.meta && to.meta.layout && to.meta.layout == "auth") {
        store.commit("setLayout", "auth");
    } else if (to.meta && to.meta.layout && to.meta.layout == "front") {
        store.commit("setLayout", "front");
    } else {
        store.commit("setLayout", "app");
    }

    if (to.matched.some((record) => record.meta.requiresAuth)) {
        if (Auth.check()) {
            next();
            return;
        } else {
            router.push("admin/login");
        }
    } else {
        next();
    }
});

export default router;
