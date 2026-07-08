<template>
  <div class="report-page">

    <!-- PILL TABS -->
    <div class="d-flex ga-2 mb-4">
      <v-btn
        v-for="tab in reportOptions"
        :key="tab.key"
        class="pill-tab"
        :class="{ 'pill-tab--active': activeReport === tab.key }"
        @click="activeReport = tab.key"
      >
        {{ tab.label }}
      </v-btn>
    </div>

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">{{ activeTab.label }}</h1>
        <div class="page-sub">{{ activeTab.pageSub }}</div>
      </div>
      <div class="d-flex ga-2 align-center">
        <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="refresh">
          <img src="/images/icons/refresh.svg" width="25" height="25" />
        </v-btn>
        <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="collapsed = !collapsed">
          <i class="fas" :class="collapsed ? 'fa-chevron-down' : 'fa-chevron-up'"></i>
        </v-btn>
      </div>
    </div>

    <!-- FILTERS -->
    <v-card class="pa-4 mb-4" variant="elevated" rounded="lg">
      <v-row dense align="end" class="ga-0">

        <v-col cols="12" md="4">
          <label class="filter-label">Choose Date</label>
          <v-text-field
            v-model="dateRangeLabel"
            variant="outlined"
            density="compact"
            hide-details
            readonly
            prepend-inner-icon="mdi-calendar"
          ></v-text-field>
        </v-col>

        <v-col cols="12" md="3">
          <label class="filter-label">Category</label>
          <v-select
            v-model="selectedCategory"
            :items="categoryOptions"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>

        <v-col cols="12" md="3">
          <label class="filter-label">Products</label>
          <v-select
            v-model="selectedProduct"
            :items="productOptions"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>

        <v-col cols="12" md="2">
          <v-btn block class="generate-btn" @click="generateReport">Generate Report</v-btn>
        </v-col>

      </v-row>
    </v-card>

    <!-- TABLE -->
    <v-card class="pa-4" variant="elevated" rounded="lg">
      <div class="d-flex justify-space-between align-center mb-3">
        <div class="chart-title">{{ activeTab.label }}</div>
        <div class="d-flex ga-2">
          <v-btn icon variant="outlined" size="small" class="export-btn export-pdf" @click="exportAs('pdf')">
            <img src="/images/icons/pdf.svg" width="25" height="25" />
          </v-btn>
          <v-btn icon variant="outlined" size="small" class="export-btn export-xls" @click="exportAs('xls')">
            <img src="/images/icons/excel.svg" width="25" height="25" />
          </v-btn>
          <v-btn icon variant="outlined" size="small" class="export-btn" @click="exportAs('print')">
            <img src="/images/icons/printer.svg" width="25" height="25" />
          </v-btn>
        </div>
      </div>

      <!-- STOCK HISTORY: per-product ledger -->
      <EasyDataTable
        v-if="activeReport === 'history'"
        :headers="historyHeaders"
        :items="filteredHistory"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        class="mt-2 border-0"
      >
        <template #header-sku="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-name="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-initialQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-addedQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-soldQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-defectiveQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-finalQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>

        <template #item-sku="item">
          <div class="ref-no text-body-2 my-5">{{ item.sku }}</div>
        </template>
        <template #item-name="item">
          <div class="d-flex align-center ga-2 my-5">
            <div class="product-thumb" :style="{ background: item.thumbBg }">
              <i class="fas fa-box text-grey" style="font-size:14px;"></i>
            </div>
            <span class="product-name">{{ item.name }}</span>
          </div>
        </template>
        <template #item-initialQty="item">
          <div class="text-greymain text-body-2 my-5 text-right">{{ item.initialQty }}</div>
        </template>
        <template #item-addedQty="item">
          <div class="text-greenmain text-body-2 my-5 text-right font-weight-semibold">+{{ item.addedQty }}</div>
        </template>
        <template #item-soldQty="item">
          <div class="text-bluemain text-body-2 my-5 text-right">{{ item.soldQty }}</div>
        </template>
        <template #item-defectiveQty="item">
          <div class="text-redmain text-body-2 my-5 text-right">{{ item.defectiveQty }}</div>
        </template>
        <template #item-finalQty="item">
          <div class="text-greymain text-body-2 my-5 text-right font-weight-bold">{{ item.finalQty }}</div>
        </template>
      </EasyDataTable>

      <!-- INVENTORY REPORT: current stock levels -->
      <EasyDataTable
        v-else-if="activeReport === 'inventory'"
        :headers="inventoryHeaders"
        :items="filteredInventory"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        class="mt-2 border-0"
      >
        <template #header-sku="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-name="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-category="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-warehouse="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-stockQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-stockValue="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-status="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>

        <template #item-sku="item">
          <div class="ref-no text-body-2 my-5">{{ item.sku }}</div>
        </template>
        <template #item-name="item">
          <div class="d-flex align-center ga-2 my-5">
            <div class="product-thumb" :style="{ background: item.thumbBg }">
              <i class="fas fa-box text-grey" style="font-size:14px;"></i>
            </div>
            <span class="product-name">{{ item.name }}</span>
          </div>
        </template>
        <template #item-category="item">
          <div class="text-greymain text-body-2 my-5">{{ item.category }}</div>
        </template>
        <template #item-warehouse="item">
          <div class="text-greymain text-body-2 my-5">{{ item.warehouse }}</div>
        </template>
        <template #item-stockQty="item">
          <div class="text-greymain text-body-2 my-5 text-right font-weight-semibold">{{ item.stockQty }}</div>
        </template>
        <template #item-stockValue="item">
          <div class="text-greymain text-body-2 my-5 text-right">${{ item.stockValue.toLocaleString() }}</div>
        </template>
        <template #item-status="item">
          <div class="my-5">
            <span :class="['status-badge', `status-badge--${item.statusClass}`]">{{ item.status }}</span>
          </div>
        </template>
      </EasyDataTable>

      <!-- SOLD STOCK -->
      <EasyDataTable
        v-else
        :headers="soldHeaders"
        :items="filteredSold"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        class="mt-2 border-0"
      >
        <template #header-sku="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-name="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-warehouse="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-soldQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-soldDate="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-amount="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>

        <template #item-sku="item">
          <div class="ref-no text-body-2 my-5">{{ item.sku }}</div>
        </template>
        <template #item-name="item">
          <div class="d-flex align-center ga-2 my-5">
            <div class="product-thumb" :style="{ background: item.thumbBg }">
              <i class="fas fa-box text-grey" style="font-size:14px;"></i>
            </div>
            <span class="product-name">{{ item.name }}</span>
          </div>
        </template>
        <template #item-warehouse="item">
          <div class="text-greymain text-body-2 my-5">{{ item.warehouse }}</div>
        </template>
        <template #item-soldQty="item">
          <div class="text-greymain text-body-2 my-5 text-right font-weight-semibold">{{ item.soldQty }}</div>
        </template>
        <template #item-soldDate="item">
          <div class="text-greymain text-body-2 my-5">{{ item.soldDate }}</div>
        </template>
        <template #item-amount="item">
          <div class="text-greenmain text-body-2 my-5 text-right">${{ item.amount.toLocaleString() }}</div>
        </template>
      </EasyDataTable>

    </v-card>

  </div>
</template>

<script setup>
document.title = 'Stock History';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      activeReport: 'history', // 'inventory' | 'history' | 'sold'

      dateRangeLabel: '06/27/2026 - 07/03/2026',
      selectedCategory: 'All',
      categoryOptions: ['All', 'Computers', 'Electronics', 'Furniture', 'Bags', 'Phone', 'Shoe'],
      selectedProduct: 'All',
      productOptions: ['All', 'Lenovo IdeaPad 3', 'Sony WH-1000XM4', 'Nike Jordan', 'Apple Series 5 Watch', 'Amazon Echo Dot'],
      rowsPerPage: 10,

      reportOptions: [
        { key: 'inventory', label: 'Inventory Report', pageSub: 'View current stock levels across all warehouses' },
        { key: 'history',   label: 'Stock History',     pageSub: 'View reports of stock history' },
        { key: 'sold',      label: 'Sold Stock',        pageSub: 'View items sold this period' },
      ],

      historyHeaders: [
        { text: 'SKU',                value: 'sku',          sortable: true },
        { text: 'Product',            value: 'name',         sortable: true },
        { text: 'Initial Quantity',   value: 'initialQty',   sortable: true, width: 130 },
        { text: 'Added Quantity',     value: 'addedQty',     sortable: true, width: 130 },
        { text: 'Sold Quantity',      value: 'soldQty',      sortable: true, width: 120 },
        { text: 'Defective Quantity', value: 'defectiveQty', sortable: true, width: 150 },
        { text: 'Final Quantity',     value: 'finalQty',     sortable: true, width: 120 },
      ],
      inventoryHeaders: [
        { text: 'SKU',          value: 'sku',        sortable: true },
        { text: 'Product Name', value: 'name',       sortable: true },
        { text: 'Category',     value: 'category',   sortable: true },
        { text: 'Warehouse',    value: 'warehouse',  sortable: true },
        { text: 'Stock Qty',    value: 'stockQty',   sortable: true, width: 100 },
        { text: 'Stock Value',  value: 'stockValue', sortable: true, width: 120 },
        { text: 'Status',       value: 'status',     sortable: true, width: 110 },
      ],
      soldHeaders: [
        { text: 'SKU',       value: 'sku',       sortable: true },
        { text: 'Product',   value: 'name',      sortable: true },
        { text: 'Warehouse', value: 'warehouse', sortable: true },
        { text: 'Sold Qty',  value: 'soldQty',   sortable: true, width: 100 },
        { text: 'Sold Date', value: 'soldDate',  sortable: true, width: 120 },
        { text: 'Amount',    value: 'amount',    sortable: true, width: 120 },
      ],

      history: [
        { sku: 'PT001', name: 'Lenovo IdeaPad 3',    category: 'Computers',   initialQty: 6000, addedQty: 100, soldQty: 100, defectiveQty: 100, finalQty: 100, thumbBg: '#EFF6FF' },
        { sku: 'PT002', name: 'Sony WH-1000XM4',      category: 'Electronics', initialQty: 240,  addedQty: 60,  soldQty: 45,  defectiveQty: 3,   finalQty: 252, thumbBg: '#F3F4F6' },
        { sku: 'PT003', name: 'Nike Jordan',           category: 'Shoe',        initialQty: 300,  addedQty: 80,  soldQty: 60,  defectiveQty: 5,   finalQty: 315, thumbBg: '#FEF2F2' },
        { sku: 'PT004', name: 'Apple Series 5 Watch',  category: 'Electronics', initialQty: 10,   addedQty: 450, soldQty: 450, defectiveQty: 450, finalQty: 450, thumbBg: '#F3F4F6' },
        { sku: 'PT005', name: 'Amazon Echo Dot',       category: 'Electronics', initialQty: 5,    addedQty: 320, soldQty: 320, defectiveQty: 320, finalQty: 320, thumbBg: '#F3F4F6' },
        { sku: 'PT006', name: 'Sanford Chair Sofa',    category: 'Furniture',   initialQty: 7,    addedQty: 650, soldQty: 650, defectiveQty: 650, finalQty: 650, thumbBg: '#F3F4F6' },
        { sku: 'PT007', name: 'Red Premium Satchel',   category: 'Bags',        initialQty: 15,   addedQty: 700, soldQty: 700, defectiveQty: 700, finalQty: 700, thumbBg: '#FEF2F2' },
        { sku: 'PT008', name: 'iPhone 14 Pro',         category: 'Phone',       initialQty: 12,   addedQty: 630, soldQty: 630, defectiveQty: 630, finalQty: 630, thumbBg: '#EFF6FF' },
        { sku: 'PT009', name: 'Gaming Chair',          category: 'Furniture',   initialQty: 10,   addedQty: 410, soldQty: 410, defectiveQty: 410, finalQty: 410, thumbBg: '#F3F4F6' },
        { sku: 'PT010', name: 'Borealis Backpack',     category: 'Bags',        initialQty: 20,   addedQty: 550, soldQty: 550, defectiveQty: 550, finalQty: 550, thumbBg: '#F3F4F6' },
      ],

      inventory: [
        { sku: 'PT001', name: 'Lenovo IdeaPad 3',    category: 'Computers',   warehouse: 'WH-A', stockQty: 100, stockValue: 60000, status: 'In stock', statusClass: 'received', thumbBg: '#EFF6FF' },
        { sku: 'PT002', name: 'Sony WH-1000XM4',      category: 'Electronics', warehouse: 'WH-A', stockQty: 22,  stockValue: 4840,  status: 'Low stock', statusClass: 'pending', thumbBg: '#F3F4F6' },
        { sku: 'PT003', name: 'Nike Jordan',           category: 'Shoe',        warehouse: 'WH-B', stockQty: 0,   stockValue: 0,     status: 'Out of stock', statusClass: 'returned', thumbBg: '#FEF2F2' },
        { sku: 'PT004', name: 'Apple Series 5 Watch',  category: 'Electronics', warehouse: 'WH-B', stockQty: 450, stockValue: 54000, status: 'In stock', statusClass: 'received', thumbBg: '#F3F4F6' },
      ],

      sold: [
        { sku: 'PT001', name: 'Lenovo IdeaPad 3',   warehouse: 'WH-A', soldQty: 5,  soldDate: '2026-06-21', amount: 3000, thumbBg: '#EFF6FF' },
        { sku: 'PT002', name: 'Sony WH-1000XM4',    warehouse: 'WH-A', soldQty: 9,  soldDate: '2026-06-22', amount: 1980, thumbBg: '#F3F4F6' },
        { sku: 'PT003', name: 'Nike Jordan',         warehouse: 'WH-B', soldQty: 20, soldDate: '2026-06-22', amount: 2200, thumbBg: '#FEF2F2' },
        { sku: 'PT004', name: 'Apple Series 5 Watch',warehouse: 'WH-B', soldQty: 10, soldDate: '2026-06-24', amount: 1200, thumbBg: '#F3F4F6' },
      ],
    };
  },

  computed: {
    activeTab() {
      return this.reportOptions.find(o => o.key === this.activeReport);
    },
    filteredHistory() {
      return this.history.filter(h => {
        if (this.selectedCategory !== 'All' && h.category !== this.selectedCategory) return false;
        if (this.selectedProduct !== 'All' && h.name !== this.selectedProduct) return false;
        return true;
      });
    },
    filteredInventory() {
      return this.inventory.filter(p => {
        if (this.selectedCategory !== 'All' && p.category !== this.selectedCategory) return false;
        if (this.selectedProduct !== 'All' && p.name !== this.selectedProduct) return false;
        return true;
      });
    },
    filteredSold() {
      return this.sold.filter(s => {
        if (this.selectedProduct !== 'All' && s.name !== this.selectedProduct) return false;
        return true;
      });
    },
  },

  methods: {
    refresh() {
      this.selectedCategory = 'All';
      this.selectedProduct  = 'All';
    },
    generateReport() {
      // trigger refetch/filtering here
    },
    exportAs(type) { console.log('export', type); },
  },
};
</script>

<style scoped>
.report-page {
  background: #F9FAFB;
  min-height: 100vh;
  font-family: 'Inter', 'Roboto', sans-serif;
}

/* Pill tabs */
.pill-tab {
  background: #E5E7EB !important;
  color: #4B5563 !important;
  font-weight: 600;
  height: 42px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 20px !important;
  border-radius: 8px !important;
  box-shadow: none !important;
}
.pill-tab--active {
  background: #F97316 !important;
  color: #fff !important;
}

.page-title { font-size: 1.4rem; font-weight: 700; color: #111827; line-height: 1.3; }
.page-sub   { font-size: 0.82rem; color: #9CA3AF; margin-top: 2px; }

.header-icon-btn { border-color: #E5E7EB !important; color: #6B7280; }

/* Filters */
.filter-label {
  display: block;
  font-size: 0.85rem;
  color: #374151;
  font-weight: 500;
  margin-bottom: 4px;
}
.generate-btn {
  background: #F97316 !important;
  color: #fff !important;
  font-weight: 600;
  height: 40px !important;
  text-transform: none;
  letter-spacing: 0;
}

/* Table */
.chart-title { font-size: 1.05rem; font-weight: 700; color: #111827; }

.export-btn { border-color: #E5E7EB !important; color: #6B7280; }
.export-pdf { color: #DC2626; }
.export-xls { color: #16A34A; }

.ref-no       { color: #9CA3AF; }
.product-name { color: #1D4ED8; font-weight: 600; }

.product-thumb {
  width: 32px; height: 32px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  overflow: hidden; background: #F3F4F6;
}

.text-greenmain { color: #16A34A; }
.text-bluemain  { color: #1D4ED8; }
.text-redmain   { color: #DC2626; }

/* Status badges */
.status-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 20px;
}
.status-badge--received { background: #ECFDF5; color: #16A34A; border: 1px solid #86EFAC; }
.status-badge--pending  { background: #FFF7ED; color: #EA580C; border: 1px solid #FDBA74; }
.status-badge--returned { background: #FEF2F2; color: #DC2626; border: 1px solid #FCA5A5; }
</style>