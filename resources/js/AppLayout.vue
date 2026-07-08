<template>
    <sidebar-menu
        :menu="menu"
        @update:collapsed="onToggleCollapse"
        v-model:collapsed="collapsed"
        :theme="menutheme"
        :show-one-child="true"
        width="250px" width-collapsed="50px"       
    >
        <template v-slot:header>
            <v-container class="align-self-center side-header" color="white" contain>
                <router-link to="/admin" tag="span" style="cursor: pointer; text-align: center">
                    <v-img src="/images/logo.png" max-width="100" class="mx-auto"></v-img>
                </router-link>
            </v-container>
        </template>
        
    </sidebar-menu>

    <v-app :theme="theme" id="main" :class="{ collapsed: collapsed }">
        <v-header>
            <Header></Header>
        </v-header>
        <v-main>
            <v-container fluid>
                <router-view></router-view>
            </v-container>
        </v-main>
        <v-footer> </v-footer>
    </v-app>
</template>

<script setup>
import Auth from "@/auth.js";
import Header from "@/admin/Header.vue";
import Footer from "@/admin/Footer.vue";
</script>

<script>
import { ref } from "vue";
const theme = ref("light");
export default {
    mounted() {
        theme.value = window.localStorage.getItem("theme_mode");
        if (theme.value == "light") this.menutheme = "white-theme";
        else this.menutheme = "";
    },
    data() {
        return {
            collapsed: false,
            menutheme: "white-theme",

            isOnMobile: false,

            showsidebar: false,

            menu: [
                {
                    hiddenOnCollapse: true,
                },

                {
                    header: 'Main',
                    hiddenOnCollapse: true,
                },
                {
                    title: "Dashboard",
                    icon: "fa fa-bars",
                    child: [
                        {
                            title: "Admin Dashboard",
                            icon: "fa fa-user-shield",
                            href: "/admin",
                        },
                        {
                            title: "Sales Dashboard",
                            icon: "fa fa-line-chart",
                            href: "/admin/sales-dashboard",
                        },

                    ],
                },
                {
                    header: 'Inventory',
                    hiddenOnCollapse: true,
                },
                {
                    title: "Products",
                    icon: "fa fa-cube",
                    href: "/admin/products",
                },
                {
                    title: "Create Product",
                    icon: "fa fa-plus-circle",
                    href: "/admin/products-create",
                },
                {
                    title: "Expired Products",
                    icon: "fa fa-exclamation-circle",
                    href: "/admin/products-expired",
                },
                {
                    title: "Low Stocks",
                    icon: "fa fa-arrow-down",
                    href: "/admin/low-stock",
                },
                {
                    title: "Category",
                    icon: "fa fa-list-alt",
                    href: "/admin/category",
                },
                {
                    title: "Sub Category",
                    icon: "fa fa-sitemap",
                    href: "/admin/sub-category",
                },
                {
                    title: "Brands",
                    icon: "fa fa-tag",
                    href: "/admin/brands",
                },
                {
                    title: "Units",
                    icon: "fa fa-cubes",
                    href: "/admin/units",
                },
                {
                    title: "Variant Attributes",
                    icon: "fa fa-sliders",
                    href: "/admin/variant-attributes",
                },
                {
                    title: "Warranties",
                    icon: "fa fa-shield",
                    href: "/admin/warranties",
                },
                {
                    title: "Print Barcode",
                    icon: "fa fa-barcode",
                    href: "/admin/print-barcode",
                },
                {
                    title: "Print QR Code",
                    icon: "fa fa-qrcode",
                    href: "/admin/print-qrcode",
                },
                {
                    header: 'Reports',
                    hiddenOnCollapse: true,
                },
                {
                    title: "Sales Report",
                    icon: "fa fa-bar-chart",
                    href: "/admin/sales-report",
                },
                {
                    title: "Purchase Report",
                    icon: "fa fa-shopping-cart",
                    href: "/admin/purchase-report",
                },
                {
                    title: "Inventory Report",
                    icon: "fa fa-cubes",
                    child: [
                        {
                            title: "Inventory Report",
                            icon: "fa fa-bar-chart",
                            href: "/admin/inventory-report",
                        },
                        {
                            title: "Stock History",
                            icon: "fa fa-history",
                            href: "/admin/inventory-stock-history",
                        },

                    ],
                },
                {
                    title: "Invoice Report",
                    icon: "fa fa-credit-card",
                    href: "/admin/invoice-report",
                },
                {
                    title: "Supplier Report",
                    icon: "fa fa-truck",
                    child: [
                        {
                            title: "Supplier Report",
                            icon: "fa fa-chart-bar",
                            href: "/admin/supplier-report",
                        },
                        {
                            title: "Supplier Due Report",
                            icon: "fa fa-money-bill",
                            href: "/admin/supplier-due-report",
                        },
                    ],
                },
                {
                    title: "Customer Report",
                    icon: "fa fa-address-card",
                    child: [
                        {
                            title: "Customer Report",
                            icon: "fa fa-bar-chart",
                            href: "/admin/customer-report",
                        },
                        {
                            title: "Customer Due Report",
                            icon: "fa fa-money-bill",
                            href: "/admin/customer-due-report",
                        },
                    ],
                },
                {
                    title: "Product Report",
                    icon: "fa fa-clipboard",
                    child: [
                        {
                            title: "Product Report",
                            icon: "fa fa-bar-chart",
                            href: "/admin/product-report",
                        },
                        {
                            title: "Product Expiry Report",
                            icon: "fa fa-hourglass-end",
                            href: "/admin/product-expiry-report",
                        },
                        {
                            title: "Product Quality Alert",
                            icon: "fa fa-exclamation-triangle",
                            href: "/admin/product-quality-alert",
                        },
                    ],
                },
                {
                    title: "Expense Report",
                    icon: "fa fa-receipt",
                    href: "/admin/expense-report",
                },
                {
                    title: "Income Report",
                    icon: "fa fa-line-chart",
                    href: "/admin/income-report",
                },
                {
                    title: "Tax Report",
                    icon: "fa fa-area-chart",
                    href: "/admin/tax-report",
                },
                {
                    title: "Profit & Loss",
                    icon: "fa fa-pie-chart",
                    href: "/admin/profit-and-loss",
                },
                {
                    title: "Annual Report",
                    icon: "fa fa-file-text",
                    href: "/admin/annual-report",
                },
                {
                    header: 'Stock',
                    hiddenOnCollapse: true,
                },
                {
                    title: "Manage Stock",
                    icon: "fa fa-archive",
                    href: "/admin/manage-stock",
                },
                {
                    title: "Stock Adjustment",
                    icon: "fa fa-exchange",
                    href: "/admin/stock-adjustment",
                },
                {
                    title: "Stock Transfer",
                    icon: "fa fa-arrows-h",
                    href: "/admin/stock-transfer",
                },
                {
                    header: 'Sales',
                    hiddenOnCollapse: true,
                },
                {
                    title: "Sales",
                    icon: "fa fa-shopping-cart",
                    child: [
                        {
                            title: "Online Orders",
                            icon: "fa fa-globe",
                            href: "/admin/sales/online-orders",
                        },
                        {
                            title: "POS Orders",
                            icon: "fa fa-calculator",
                            href: "/admin/sales/pos-orders",
                        },
                    ],
                },
                {
                    title: "Invoices",
                    icon: "fa fa-credit-card",
                    href: "/admin/invoices",
                },
                {
                    title: "Sales Return",
                    icon: "fa fa-undo",
                    href: "/admin/sales-return",
                },
                {
                    title: "Quotation",
                    icon: "fa fa-clone",
                    href: "/admin/quotation",
                },
                {
                    header: 'Purchases',
                    hiddenOnCollapse: true,
                },
                {
                    title: "Purchases",
                    icon: "fa fa-shopping-bag",
                    href: "/admin/purchases",
                },
                {
                    title: "Purchase Order",
                    icon: "fa fa-clipboard-list",
                    href: "/admin/purchase-order",
                },
                {
                    title: "Purchase Return",
                    icon: "fa fa-rotate-left",
                    href: "/admin/purchase-return",
                },

                {
                    header: 'Finance & Accounts',
                    hiddenOnCollapse: true,
                },
                {
                    title: "Expenses",
                    icon: "fa fa-file-text",
                    child: [
                        {
                            title: "All Expenses",
                            icon: "fas fa-list",
                            href: "/admin/expenses",
                        },
                        {
                            title: "Expense Category",
                            icon: "fas fa-layer-group",
                            href: "/admin/expense-category",
                        },
                    ],
                },
                {
                    title: "Income",
                    icon: "fa fa-file-text",
                    child: [
                        {
                            title: "Income",
                            icon: "fas fa-list",
                            href: "/admin/income",
                        },
                        {
                            title: "Income Category",
                            icon: "fas fa-layer-group",
                            href: "/admin/income-category",
                        },
                    ],
                },
                {
                    title: "Bank Accounts",
                    icon: "fa fa-university",
                    href: "/admin/bank-accounts",
                },
                {
                    title: "Money Transfer",
                    icon: "fa fa-money-bill-transfer",
                    href: "/admin/money-transfer",
                },
                {
                    title: "Balance Sheet",
                    icon: "fa fa-scale-balanced",
                    href: "/admin/balance-sheet",
                },
                {
                    title: "Trial Balance",
                    icon: "fa fa-exclamation-circle",
                    href: "/admin/trial-balance",
                },
                {
                    title: "Cash Flow",
                    icon: "fa fa-money-bill-trend-up",
                    href: "/admin/cash-flow",
                },
                {
                    title: "Account Statement",
                    icon: "fa fa-file-invoice-dollar",
                    href: "/admin/account-statement",
                },
                {
                    header: 'HRM',
                    hiddenOnCollapse: true,
                },
                {
                    title: "Employees",
                    icon: "fa fa-users",
                    href: "/admin/employees",
                },
                {
                    title: "Departments",
                    icon: "fa fa-compass",
                    href: "/admin/departments",
                },
                {
                    title: "Designation",
                    icon: "fa fa-sitemap",
                    href: "/admin/designation",
                },
                {
                    title: "Shifts",
                    icon: "fa fa-random",
                    href: "/admin/shifts",
                },
                {
                    title: "Attendence",
                    icon: "fa fa-user-plus",
                    child: [
                        {
                            title: "Employee",
                            icon: "fas fa-id-badge",
                            href: "/admin/attendance-employee",
                        },
                        {
                            title: "Admin",
                            icon: "fas fa-user-shield",
                            href: "/admin/attendance-admin",
                        },
                    ],
                },
                {
                    title: "Leaves",
                    icon: "fa fa-calendar-days",
                    child: [
                        {
                            title: "Admin Leaves",
                            icon: "fas fa-user-tie",
                            href: "/admin/admin-leaves",
                        },
                        {
                            title: "Employee Leave",
                            icon: "fas fa-user-clock",
                            href: "/admin/employee-leaves",
                        },
                        {
                            title: "Leave Types",
                            icon: "fas fa-list-ul",
                            href: "/admin/leave-types",
                        },
                    ],
                },
                {
                    title: "Holidays",
                    icon: "fa fa-umbrella-beach",
                    href: "/admin/holidays",
                },
                {
                    title: "Payroll",
                    icon: "fa fa-money-check-dollar",
                    child: [
                        {
                            title: "Employee Salary",
                            icon: "fas fa-sack-dollar",
                            href: "/admin/employee-salary",
                        },
                        {
                            title: "Payslip",
                            icon: "fas fa-file-invoice",
                            href: "/admin/payslip",
                        },
                    ],
                },
            ],

            loggedUser: Auth.user,
        };
    },
    methods: {
        themeSwitch() {
            theme.value = theme.value === "light" ? "dark" : "light";

            this.menutheme =
                this.menutheme === "white-theme" ? "" : "white-theme";

            window.localStorage.setItem("theme_mode", theme.value);
        },
        onToggleCollapse(collapsed) {
            this.collapsed = collapsed;
        },
        logout() {
            this.axios
                .post("/api/logout")
                .then(({ data }) => {
                    Auth.logout();
                    window.location.href = "/admin/login";
                })
                .catch((error) => {
                    console.log(error);
                });
        },
    },
};
</script>
<style scoped>
#main {
    padding-left: 250px;
    -webkit-transition: 0.3s ease;
    transition: 0.3s ease;
    background-color: #f9fafb;
}
#main.collapsed,
#main.onmobile {
    padding-left: 65px;
}

.v-footer {
    flex: initial;
}

/* .v-sidebar-menu {
    --vsm-primary-color: #FFFFFF ;
    --vsm-item-active-color: #04A9F5 ;
    --vsm-item-hover-color: #04A9F5 ;
    --vsm-item-open-color: #04A9F5 ;
    --vsm-dropdown-bg: #FFFFFF;
    --vsm-item-hover-bg: #E4F5FD;
    --vsm-item-active-bg: #E4F5FD;
    --vsm-icon-bg: #FFFFFF;
    --vsm-icon-active-bg: #E4F5FD;
    --vsm-icon-active-color: #04A9F5;
} */
</style>
