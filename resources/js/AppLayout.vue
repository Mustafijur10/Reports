<template>
    <sidebar-menu
        :menu="menu"
        @update:collapsed="onToggleCollapse"
        v-model:collapsed="collapsed"
        :theme="menutheme"
        :show-one-child="true"
       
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
                // {
                //     title: "Create New",
                //     icon: "fa fa-edit",
                //     child: [
                //         {
                //             href: "/admin/order",
                //             title: "Order",
                //         },
                        
                //     ],
                // },
                {
                    header: 'Main',
                    hiddenOnCollapse: true,
                },
                {
                    href: "/admin",
                    title: "Dashboard",
                    icon: "fa fa-clipboard",
                },
                // {
                //     title: "Sales",
                //     icon: "fa fa-bar-chart",
                //     child: [
                //         {
                //             href: "/admin/sales-orders",
                //             title: "Orders",
                //         },
                        
                //     ],
                // },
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
                    icon: "fa fa-th-large",
                    href: "/admin/products-create",
                },
                {
                    title: "Expired Products",
                    icon: "fa fa-exclamation-circle",
                    href: "/admin/products-expired",
                },
                {
                    title: "Low Stocks",
                    icon: "fa fa-line-chart",
                    href: "/admin/products-low-stock",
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
                    icon: "fa fa-clock-o",
                    href: "/admin/purchase-report",
                },
                {
                    title: "Inventory Report",
                    icon: "fa fa-filter",
                    child: [
                        {                            
                            title: "Inventory Report",
                            icon: "fa fa-filter",
                            href: "/admin/inventory-report",
                        },
                        {                            
                            title: "Stock History",
                            icon: "fa fa-filter",
                            href: "/admin/stock-history",
                        },
                        {                            
                            title: "Sold Stock",
                            icon: "fa fa-filter",
                            href: "/admin/sold-stock",
                        },
                        
                    ],
                },
                {
                    title: "Invoice Report",
                    icon: "fa fa-money",
                    href: "/admin/invoice-report",
                },
                {
                    title: "Supplier Report",
                    icon: "fa fa-user-circle-o",                    
                    child: [
                        {                            
                            title: "Supplier Report",
                            icon: "fa fa-filter",
                            href: "/admin/supplier-report",
                        },
                        {                            
                            title: "Supplier Due Report",
                            icon: "fa fa-filter",
                            href: "/admin/supplier-due-report",
                        },                                                
                    ],
                },
                {
                    title: "Customer Report",
                    icon: "fa fa-address-card-o",                    
                    child: [
                        {                            
                            title: "Customer Report",
                            icon: "fa fa-filter",
                            href: "/admin/customer-report",
                        },
                        {                            
                            title: "Customer Due Report",
                            icon: "fa fa-filter",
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
                            icon: "fa fa-filter",
                            href: "/admin/product-report",
                        },
                        {                            
                            title: "Product Expiry Report",
                            icon: "fa fa-filter",
                            href: "/admin/product-expiry-report",
                        }, 
                        {                            
                            title: "Product Quality Alert",
                            icon: "fa fa-filter",
                            href: "/admin/product-quality-alert",
                        },                                               
                    ],
                },
                {
                    title: "Expense Report",
                    icon: "fa fa-file-text-o",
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
                    icon: "fa fa-area-chart",
                    href: "/admin/manage-stock",
                },
                {
                    title: "Stock Adjustment",
                    icon: "fa fa-pie-chart",
                    href: "/admin/stock-adjustment",
                },
                {
                    title: "Stock Transfer",
                    icon: "fa fa-file-text",
                    href: "/admin/stock-transfer",
                },                    
                {
                    header: 'Sales',
                    hiddenOnCollapse: true,
                },
                {
                    title: "Sales",
                    icon: "fa fa-th-large",                    
                    child: [
                        {
                            title: "Online Orders",
                            icon: "fa fa-th-large",
                            href: "/admin/sales/online-orders",
                        },
                        {
                            title: "POS Orders",
                            icon: "fa fa-th-large",
                            href: "/admin/sales/pos-orders",
                        },
                    ],
                },
                {
                    title: "Invoices",
                    icon: "fa fa-file-text-o",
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
                    icon: "fa fa-file-text-o",
                    href: "/admin/purchase-order",
                },
                {
                    title: "Purchase Return",
                    icon: "fa fa-file-text-o",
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
                            href: "/admin/expenses",
                        },
                        {
                            title: "Expense Category",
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
                            href: "/admin/income",
                        },
                        {
                            title: "Income Category",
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
                    icon: "fa fa-user-o",
                    href: "/admin/money-transfer",
                },
                {
                    title: "Balance Sheet",
                    icon: "fa fa-money",
                    href: "/admin/balance-sheet",
                },
                {
                    title: "Trial Balance",
                    icon: "fa fa-exclamation-circle",
                    href: "/admin/trial-balance",
                },
                {
                    title: "Cash Flow",
                    icon: "fa fa-search",
                    href: "/admin/cash-flow",
                },
                {
                    title: "Account Statement",
                    icon: "fa fa-file-text-o",
                    href: "/admin/account-statement",
                },
                {
                    header: 'HRM',
                    hiddenOnCollapse: true,
                },
                {
                    title: "Employees",
                    icon: "fa fa-user-o",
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
                            href: "/admin/attendance-employee",
                        },
                        {
                            title: "Admin",
                            href: "/admin/attendance-admin",
                        },
                    ],
                },
                {
                    title: "Leaves",
                    icon: "fa fa-calendar-o",
                    child: [
                        {
                            title: "Admin Leaves",
                            href: "/admin/admin-leaves",
                        },
                        {
                            title: "Employee Leave",
                            href: "/admin/employee-leaves",
                        },
                        {
                            title: "Leave Types",
                            href: "/admin/leave-types",
                        },
                    ],
                },
                {
                    title: "Holidays",
                    icon: "fa fa-calendar-check-o",
                    href: "/admin/holidays",
                },
                {
                    title: "Payroll",
                    icon: "fa fa-money",
                    child: [
                        {
                            title: "Employee Salary",
                            href: "/admin/employee-salary",
                        },
                        {
                            title: "Payslip",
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
    padding-left: 290px;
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
