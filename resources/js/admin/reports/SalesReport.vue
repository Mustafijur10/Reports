<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Sales report</h1>
        <div class="page-sub">Manage your sales report</div>
      </div>
      <div class="d-flex ga-2">
        <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="refresh">
          <img src="/images/icons/refresh.svg" width="25" height="25" />
        </v-btn>
        <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="collapsed = !collapsed">
          <i class="fa" :class="collapsed ? 'fa-chevron-down' : 'fa-chevron-up'"></i>
        </v-btn>
      </div>
    </div>

    <!-- SUMMARY CARDS -->
    <v-row dense class="mb-4">
      <v-col v-for="card in summaryCards" :key="card.key" cols="12" sm="6" md="3">
        <v-card
          class="pa-4 summary-card"
          variant="outlined"
          rounded="lg"
          :style="{ borderColor: card.borderColor, background: card.bg }"
        >
          <div class="d-flex align-center ga-3">
            <div class="summary-icon-wrap" :style="{ background: card.iconBg }">
              <i class="fas" :class="card.icon" :style="{ color: card.iconColor }"></i>
            </div>
            <div>
              <div class="summary-label">{{ card.label }}</div>
              <div class="summary-value">{{ card.value }}</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- FILTERS -->
    <v-card class="pa-4 mb-4" variant="elevated" rounded="lg">
      <v-row dense align="end">
        <v-col cols="12" md="4">
          <div class="filter-label mb-1">Choose date</div>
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
          <div class="filter-label mb-1">Store</div>
          <v-select
            v-model="selectedStore"
            :items="storeOptions"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="12" md="3">
          <div class="filter-label mb-1">Products</div>
          <v-select
            v-model="selectedProduct"
            :items="productOptions"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="12" md="2">
          <v-btn block class="generate-btn" @click="generateReport">Generate report</v-btn>
        </v-col>
      </v-row>
    </v-card>

    <!-- REPORT TABLE -->
    <v-card class="pa-4" variant="elevated" rounded="lg">
      <div class="d-flex justify-space-between align-center mb-3">
        <div class="chart-title">Sales report</div>
        <div class="d-flex ga-2">
            <v-btn icon variant="outlined" size="small" class="export-btn export-pdf" @click="exportAs('pdf')">
                <img src="/images/icons/pdf.svg" width="25" height="25" />
            </v-btn>
            <v-btn icon variant="outlined" size="small" class="export-btn export-xls" @click="exportAs('xls')">
                <img src="/images/icons/excel.svg" width="25" height="25" />
            </v-btn>
            <v-btn icon variant="outlined" size="small" class="export-btn" @click="exportAs('print')">
                <img src="/images/icons/printer.svg" width="250" height="25" />
            </v-btn>
            <v-btn icon variant="outlined" size="small" class="export-btn" @click="previewReport">
                <img src="/images/icons/preview.svg" width="25" height="25" />
            </v-btn>
            
        </div>
      </div>

      <EasyDataTable
        :headers="headers"
        :items="products"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
        class="mt-2 border-0"
      >
        <template #header-sku="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-name="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-brand="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-category="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-soldQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-soldAmount="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-instockQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>

        <template #item-sku="item">
          <div class="sku-id text-body-2 my-5">{{ item.sku }}</div>
        </template>

        <template #item-name="item">
          <div class="d-flex align-center ga-2 my-5">
            <div class="product-thumb" :style="{ background: item.thumbBg }">
              <img v-if="item.thumb" :src="item.thumb" width="22" height="22" />
            </div>
            <span class="product-name">{{ item.name }}</span>
          </div>
        </template>

        <template #item-brand="item">
          <div class="text-greymain text-body-2 my-5">{{ item.brand }}</div>
        </template>

        <template #item-category="item">
          <div class="text-greymain text-body-2 my-5">{{ item.category }}</div>
        </template>

        <template #item-soldQty="item">
          <div class="text-greymain text-body-2 my-5 text-right">{{ String(item.soldQty).padStart(2, '0') }}</div>
        </template>

        <template #item-soldAmount="item">
          <div class="text-greymain text-body-2 my-5 text-right">৳{{ item.soldAmount.toLocaleString() }}</div>
        </template>

        <template #item-instockQty="item">
          <div class="text-greymain text-body-2 my-5 text-right">{{ item.instockQty }}</div>
        </template>
      </EasyDataTable>
    </v-card>

  </div>
</template>

<script setup>
document.title = 'Sales report';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      dateRangeLabel: '06/21/2026 - 06/27/2026',
      selectedStore: 'All',
      storeOptions: ['All', 'Freshmart Dhanmondi', 'Freshmart Gulshan', 'Freshmart Online'],
      selectedProduct: 'All',
      productOptions: ['All', 'Computers', 'Electronics', 'Furniture', 'Bags', 'Phone'],
      rowsPerPage: 10,
      searchValue: '',

      headers: [
        { text: 'SKU', value: 'sku', sortable: true },
        { text: 'Product Name', value: 'name', sortable: true },
        { text: 'Brand', value: 'brand', sortable: true },
        { text: 'Category', value: 'category', sortable: true },
        { text: 'Sold Qty', value: 'soldQty', sortable: true, width: 110 },
        { text: 'Sold Amount', value: 'soldAmount', sortable: true, width: 130 },
        { text: 'Instock Qty', value: 'instockQty', sortable: true, width: 120 },
      ],

      summaryCards: [
        { key: 'total',   label: 'Total amount', value: '৳4,56,000', icon: 'fa-sack-dollar',    iconBg: '#16A34A', iconColor: '#fff', borderColor: '#86EFAC', bg: 'rgba(22, 163, 74, 0.08)' },
        { key: 'paid',    label: 'Total paid',   value: '৳2,56,42',  icon: 'fa-check-circle',   iconBg: '#2563EB', iconColor: '#fff', borderColor: '#93C5FD', bg: 'rgba(37, 99, 235, 0.08)' },
        { key: 'unpaid',  label: 'Total unpaid', value: '৳1,52,45',  icon: 'fa-clock',          iconBg: '#EA580C', iconColor: '#fff', borderColor: '#FDBA74', bg: 'rgba(234, 88, 12, 0.08)' },
        { key: 'overdue', label: 'Overdue',      value: '৳2,56,12',  icon: 'fa-calendar-times', iconBg: '#DC2626', iconColor: '#fff', borderColor: '#FCA5A5', bg: 'rgba(220, 38, 38, 0.08)' },
      ],

      products: [
        { sku: 'PT001', name: 'Lenovo IdeaPad 3', brand: 'Lenovo', category: 'Computers', soldQty: 5, soldAmount: 3000, instockQty: 100, thumbBg: '#EFF6FF', thumb: null },
        { sku: 'PT002', name: 'Sony WH-1000XM4', brand: 'Sony', category: 'Electronics', soldQty: 9, soldAmount: 1980, instockQty: 240, thumbBg: '#F3F4F6', thumb: null },
        { sku: 'PT003', name: 'Nike Jordan', brand: 'Nike', category: 'Shoe', soldQty: 8, soldAmount: 880, instockQty: 300, thumbBg: '#FEF2F2', thumb: null },
        { sku: 'PT004', name: 'Apple Series 5 Watch', brand: 'Apple', category: 'Electronics', soldQty: 10, soldAmount: 1200, instockQty: 450, thumbBg: '#F3F4F6', thumb: null },
        { sku: 'PT005', name: 'Amazon Echo Dot', brand: 'Amazon', category: 'Electronics', soldQty: 5, soldAmount: 400, instockQty: 320, thumbBg: '#F3F4F6', thumb: null },
        { sku: 'PT006', name: 'Sanford Chair Sofa', brand: 'Modern Wave', category: 'Furniture', soldQty: 7, soldAmount: 2240, instockQty: 650, thumbBg: '#F3F4F6', thumb: null },
        { sku: 'PT007', name: 'Red Premium Satchel', brand: 'Dior', category: 'Bags', soldQty: 15, soldAmount: 900, instockQty: 700, thumbBg: '#FEF2F2', thumb: null },
        { sku: 'PT008', name: 'iPhone 14 Pro', brand: 'Apple', category: 'Phone', soldQty: 12, soldAmount: 6480, instockQty: 630, thumbBg: '#EFF6FF', thumb: null },
        { sku: 'PT009', name: 'Gaming Chair', brand: 'Arlime', category: 'Furniture', soldQty: 10, soldAmount: 2000, instockQty: 410, thumbBg: '#F3F4F6', thumb: null },
        { sku: 'PT010', name: 'Borealis Backpack', brand: 'The North Face', category: 'Bags', soldQty: 20, soldAmount: 900, instockQty: 550, thumbBg: '#F3F4F6', thumb: null },
      ],
    }
  },

  methods: {
    refresh() {
      this.searchValue = '';
    },
    generateReport() {
      this.searchValue = '';
    },
    exportAs(type) {
      console.log('export', type);
    },
    previewReport() {
        // open a dialog/new tab showing the report before export
        this.showPreviewDialog = true;
    },
  },
}
</script>

<style scoped>
.report-page {
  background: #F9FAFB;
  min-height: 100vh;
  font-family: 'Inter', 'Roboto', sans-serif;
}

.page-title { font-size: 1.4rem; font-weight: 700; color: #111827; line-height: 1.3; }
.page-sub { font-size: 0.82rem; color: #9CA3AF; margin-top: 2px; }

.header-icon-btn { border-color: #E5E7EB !important; color: #6B7280; }

/* Summary cards */
.summary-card { border-width: 1px !important; }
.summary-icon-wrap {
  width: 40px; height: 40px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  font-size: 1.05rem;
}
.summary-label { font-size: 0.78rem; color: #6B7280; margin-bottom: 2px; }
.summary-value { font-size: 1rem; font-weight: 700; color: #111827; }

/* Filters */
.filter-label { font-size: 0.78rem; font-weight: 500; color: #374151; }
.generate-btn {
  background: #F97316 !important;
  color: #fff !important;
  font-weight: 600;
  height: 40px !important;
  text-transform: none;
  letter-spacing: 0;
}

/* Section title reused from dashboard */
.chart-title { font-size: 1.05rem; font-weight: 700; color: #111827; }

/* Export buttons */
.export-btn { border-color: #E5E7EB !important; color: #6B7280; }
.export-pdf { color: #DC2626; }
.export-xls { color: #16A34A; }

/* Product cell */
.sku-id { color: #9CA3AF; }
.product-name { color: #1D4ED8; font-weight: 600; }
.product-thumb {
  width: 32px; height: 32px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  overflow: hidden;
}
.export-pdf { color: #DC2626; }
.export-xls { color: #16A34A; }

</style>