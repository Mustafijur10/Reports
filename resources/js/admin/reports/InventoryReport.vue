<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Inventory Report</h1>
        <div class="page-sub">Track stock levels, movement and sold inventory</div>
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

    <!-- REPORT TYPE CARDS (Inventory Report / Stock History / Sold Stock) -->
    <!-- <div class="section-label mb-2">REPORT TYPE</div>
    <v-row dense class="mb-4">
      <v-col v-for="opt in reportOptions" :key="opt.key" cols="12" sm="6" md="4">
        <v-card
          class="pa-4 report-option-card"
          variant="outlined"
          rounded="lg"
          :class="{ 'report-option-card--active': activeReport === opt.key }"
          :style="{ borderColor: activeReport === opt.key ? opt.iconBg : '#E5E7EB' }"
          @click="activeReport = opt.key"
        >
          <div class="d-flex align-center ga-3">
            <div class="summary-icon-wrap" :style="{ background: opt.iconBg }">
              <i class="fas" :class="opt.icon" :style="{ color: '#fff' }"></i>
            </div>
            <div class="flex-grow-1">
              <div class="report-option-title">{{ opt.label }}</div>
              <div class="report-option-sub">{{ opt.sub }}</div>
            </div>
            <i v-if="activeReport === opt.key" class="fas fa-circle-check report-option-check" :style="{ color: opt.iconBg }"></i>
          </div>
        </v-card>
      </v-col>
    </v-row> -->

    <!-- FILTERS -->
    <v-card class="pa-4 mb-4" variant="elevated" rounded="lg">
      <v-row dense align="end" class="ga-0">

        <v-col cols="12" md="3">
          <label class="filter-label">Date From</label>
          <v-text-field
            v-model="dateFrom"
            type="date"
            variant="outlined"
            density="compact"
            hide-details
            @change="onDateChange"
          ></v-text-field>
        </v-col>

        <v-col cols="12" md="3">
          <label class="filter-label">Date To</label>
          <v-text-field
            v-model="dateTo"
            type="date"
            variant="outlined"
            density="compact"
            hide-details
            :min="dateFrom"
            @change="onDateChange"
          ></v-text-field>
        </v-col>

        <v-col cols="12" md="3">
          <label class="filter-label">Warehouse</label>
          <v-select
            v-model="selectedWarehouse"
            :items="warehouseOptions"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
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

      </v-row>

      <div v-if="dateFrom && dateTo" class="date-feedback mt-3">
        <i class="fas fa-calendar-range mr-1"></i>
        Showing records from <strong>{{ formatDisplay(dateFrom) }}</strong> to <strong>{{ formatDisplay(dateTo) }}</strong>
        &nbsp;·&nbsp; <span class="result-count">{{ currentTableItems.length }} record(s)</span>
      </div>
      <div v-if="dateError" class="date-error mt-2">
        <i class="fas fa-circle-exclamation mr-1"></i> {{ dateError }}
      </div>
    </v-card>

    <!-- TABLE -->
    <v-card class="pa-4 mb-4" variant="elevated" rounded="lg">
      <div class="d-flex justify-space-between align-center mb-3">
        <!-- <div class="chart-title">{{ activeReportLabel }}</div> -->
        <v-text-field
          v-model="searchValue"
          variant="outlined"
          density="compact"
          hide-details
          placeholder="Search"
          prepend-inner-icon="mdi-magnify"
          style="max-width: 260px"
        ></v-text-field>
        <div class="d-flex ga-2 align-center">
            <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="exportAs('pdf')">
            <img src="/images/icons/pdf.svg" width="25" height="25" />
            </v-btn>
            <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="exportAs('xls')">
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

      <!-- INVENTORY REPORT TABLE -->
      <EasyDataTable
        v-if="activeReport === 'inventory'"
        :headers="inventoryHeaders"
        :items="filteredInventory"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
        class="mt-2 border-0"
      >
        <template #header-sku="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-name="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-category="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-warehouse="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-stockQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-reorderLevel="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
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
            <span class="text-greymain text-body-2">{{ item.name }}</span>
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
        <template #item-reorderLevel="item">
          <div class="text-greymain text-body-2 my-5 text-right">{{ item.reorderLevel }}</div>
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

      <!-- STOCK HISTORY TABLE -->
      <EasyDataTable
        v-else-if="activeReport === 'history'"
        :headers="historyHeaders"
        :items="filteredHistory"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
        class="mt-2 border-0"
      >
        <template #header-refNo="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-date="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-item="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-warehouse="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-qty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-type="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-by="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>

        <template #item-refNo="item">
          <div class="ref-no text-body-2 my-5">{{ item.refNo }}</div>
        </template>
        <template #item-date="item">
          <div class="text-greymain text-body-2 my-5">{{ item.date }}</div>
        </template>
        <template #item-item="item">
          <div class="text-greymain text-body-2 my-5">{{ item.item }}</div>
        </template>
        <template #item-warehouse="item">
          <div class="text-greymain text-body-2 my-5">{{ item.warehouse }}</div>
        </template>
        <template #item-qty="item">
          <div class="text-greymain text-body-2 my-5 text-right font-weight-semibold">
            {{ item.type === 'In' ? '+' : '-' }}{{ item.qty }}
          </div>
        </template>
        <template #item-type="item">
          <div class="my-5">
            <span :class="['status-badge', item.type === 'In' ? 'status-badge--received' : 'status-badge--returned']">{{ item.type }}</span>
          </div>
        </template>
        <template #item-by="item">
          <div class="d-flex align-center ga-2 my-5">
            <div class="supplier-avatar" :style="{ background: item.byBg }">
              <span class="avatar-initials">{{ item.byInitials }}</span>
            </div>
            <span class="text-greymain text-body-2">{{ item.by }}</span>
          </div>
        </template>
      </EasyDataTable>

      <!-- SOLD STOCK TABLE -->
      <EasyDataTable
        v-else
        :headers="soldHeaders"
        :items="filteredSold"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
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
            <span class="text-greymain text-body-2">{{ item.name }}</span>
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
document.title = 'Inventory Report';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      searchValue: '',
      activeReport: 'inventory', // 'inventory' | 'history' | 'sold'
      selectedWarehouse: 'All',
      warehouseOptions: ['All', 'WH-A', 'WH-B', 'WH-C'],
      selectedCategory: 'All',
      categoryOptions: ['All', 'Computers', 'Electronics', 'Furniture', 'Bags', 'Phone', 'Shoe'],
      rowsPerPage: 10,
      dateError: '',
      dateFrom: '',
      dateTo: '',

    //   reportOptions: [
    //     { key: 'inventory', label: 'Inventory Report', sub: 'Current stock levels',      icon: 'fa-warehouse',      iconBg: '#2563EB' },
    //     { key: 'history',   label: 'Stock History',     sub: 'Stock in / out log',        icon: 'fa-clock-rotate-left', iconBg: '#7C3AED' },
    //     { key: 'sold',      label: 'Sold Stock',        sub: 'Items sold this period',     icon: 'fa-cart-flatbed',   iconBg: '#16A34A' },
    //   ],

      inventoryHeaders: [
        { text: 'SKU',           value: 'sku',           sortable: true },
        { text: 'Product Name',  value: 'name',          sortable: true },
        { text: 'Category',      value: 'category',      sortable: true },
        { text: 'Warehouse',     value: 'warehouse',     sortable: true },
        { text: 'Stock Qty',     value: 'stockQty',      sortable: true, width: 100 },
        { text: 'Reorder Level', value: 'reorderLevel',  sortable: true, width: 120 },
        { text: 'Stock Value',   value: 'stockValue',    sortable: true, width: 120 },
        { text: 'Status',        value: 'status',        sortable: true, width: 110 },
      ],
      historyHeaders: [
        { text: 'Ref No',    value: 'refNo',    sortable: true },
        { text: 'Date',      value: 'date',     sortable: true },
        { text: 'Item',      value: 'item',     sortable: true },
        { text: 'Warehouse', value: 'warehouse',sortable: true },
        { text: 'Qty',       value: 'qty',      sortable: true, width: 90 },
        { text: 'Type',      value: 'type',     sortable: true, width: 100 },
        { text: 'By',        value: 'by',       sortable: false },
      ],
      soldHeaders: [
        { text: 'SKU',        value: 'sku',       sortable: true },
        { text: 'Product',    value: 'name',      sortable: true },
        { text: 'Warehouse',  value: 'warehouse', sortable: true },
        { text: 'Sold Qty',   value: 'soldQty',   sortable: true, width: 100 },
        { text: 'Sold Date',  value: 'soldDate',  sortable: true, width: 120 },
        { text: 'Amount',     value: 'amount',    sortable: true, width: 120 },
      ],

      inventory: [
        { sku: 'PT001', name: 'Lenovo IdeaPad 3',    category: 'Computers',   warehouse: 'WH-A', stockQty: 100, reorderLevel: 30, stockValue: 60000, status: 'In stock', statusClass: 'received', thumbBg: '#EFF6FF' },
        { sku: 'PT002', name: 'Sony WH-1000XM4',      category: 'Electronics', warehouse: 'WH-A', stockQty: 22,  reorderLevel: 25, stockValue: 4840,  status: 'Low stock', statusClass: 'pending', thumbBg: '#F3F4F6' },
        { sku: 'PT003', name: 'Nike Jordan',           category: 'Shoe',        warehouse: 'WH-B', stockQty: 0,   reorderLevel: 20, stockValue: 0,     status: 'Out of stock', statusClass: 'returned', thumbBg: '#FEF2F2' },
        { sku: 'PT004', name: 'Apple Series 5 Watch',  category: 'Electronics', warehouse: 'WH-B', stockQty: 450, reorderLevel: 50, stockValue: 54000, status: 'In stock', statusClass: 'received', thumbBg: '#F3F4F6' },
        { sku: 'PT005', name: 'Amazon Echo Dot',       category: 'Electronics', warehouse: 'WH-C', stockQty: 320, reorderLevel: 40, stockValue: 25600, status: 'In stock', statusClass: 'received', thumbBg: '#F3F4F6' },
        { sku: 'PT006', name: 'Sanford Chair Sofa',    category: 'Furniture',   warehouse: 'WH-C', stockQty: 12,  reorderLevel: 15, stockValue: 3840,  status: 'Low stock', statusClass: 'pending', thumbBg: '#F3F4F6' },
        { sku: 'PT007', name: 'Red Premium Satchel',   category: 'Bags',        warehouse: 'WH-A', stockQty: 700, reorderLevel: 60, stockValue: 42000, status: 'In stock', statusClass: 'received', thumbBg: '#FEF2F2' },
        { sku: 'PT008', name: 'iPhone 14 Pro',         category: 'Phone',       warehouse: 'WH-B', stockQty: 0,   reorderLevel: 20, stockValue: 0,     status: 'Out of stock', statusClass: 'returned', thumbBg: '#EFF6FF' },
      ],

      history: [
        { refNo: 'SH-3301', date: '2026-06-20', item: 'Lenovo IdeaPad 3',   warehouse: 'WH-A', qty: 50, type: 'In',  by: 'James Kirwin', byInitials: 'JK', byBg: '#DBEAFE' },
        { refNo: 'SH-3302', date: '2026-06-21', item: 'Sony WH-1000XM4',    warehouse: 'WH-A', qty: 12, type: 'Out', by: 'Anna Watts',   byInitials: 'AW', byBg: '#FCE7F3' },
        { refNo: 'SH-3303', date: '2026-06-22', item: 'Nike Jordan',         warehouse: 'WH-B', qty: 20, type: 'Out', by: 'Antonio Eng',  byInitials: 'AE', byBg: '#FEF3C7' },
        { refNo: 'SH-3304', date: '2026-06-23', item: 'Apple Series 5 Watch',warehouse: 'WH-B', qty: 100,type: 'In',  by: 'Leo Kelly',    byInitials: 'LK', byBg: '#ECFDF5' },
        { refNo: 'SH-3305', date: '2026-06-24', item: 'Amazon Echo Dot',     warehouse: 'WH-C', qty: 30, type: 'Out', by: 'Annette Ward', byInitials: 'AW', byBg: '#F3E8FF' },
        { refNo: 'SH-3306', date: '2026-06-25', item: 'iPhone 14 Pro',       warehouse: 'WH-B', qty: 40, type: 'Out', by: 'Eleanor Park', byInitials: 'EP', byBg: '#FCE7F3' },
      ],

      sold: [
        { sku: 'PT001', name: 'Lenovo IdeaPad 3',   warehouse: 'WH-A', soldQty: 5,  soldDate: '2026-06-21', amount: 3000, thumbBg: '#EFF6FF' },
        { sku: 'PT002', name: 'Sony WH-1000XM4',    warehouse: 'WH-A', soldQty: 9,  soldDate: '2026-06-22', amount: 1980, thumbBg: '#F3F4F6' },
        { sku: 'PT003', name: 'Nike Jordan',         warehouse: 'WH-B', soldQty: 20, soldDate: '2026-06-22', amount: 2200, thumbBg: '#FEF2F2' },
        { sku: 'PT004', name: 'Apple Series 5 Watch',warehouse: 'WH-B', soldQty: 10, soldDate: '2026-06-24', amount: 1200, thumbBg: '#F3F4F6' },
        { sku: 'PT008', name: 'iPhone 14 Pro',       warehouse: 'WH-B', soldQty: 12, soldDate: '2026-06-25', amount: 6480, thumbBg: '#EFF6FF' },
      ],
    };
  },

  computed: {
    // activeReportLabel() {
    //   return this.reportOptions.find(o => o.key === this.activeReport)?.label || '';
    // },

    filteredInventory() {
      return this.inventory.filter(p => {
        if (this.selectedWarehouse !== 'All' && p.warehouse !== this.selectedWarehouse) return false;
        if (this.selectedCategory !== 'All' && p.category !== this.selectedCategory) return false;
        return true;
      });
    },
    filteredHistory() {
      return this.history.filter(h => {
        if (this.selectedWarehouse !== 'All' && h.warehouse !== this.selectedWarehouse) return false;
        const hDate = new Date(h.date);
        if (this.dateFrom && new Date(this.dateFrom) > hDate) return false;
        if (this.dateTo && new Date(this.dateTo) < hDate) return false;
        return true;
      });
    },
    filteredSold() {
      return this.sold.filter(s => {
        if (this.selectedWarehouse !== 'All' && s.warehouse !== this.selectedWarehouse) return false;
        const sDate = new Date(s.soldDate);
        if (this.dateFrom && new Date(this.dateFrom) > sDate) return false;
        if (this.dateTo && new Date(this.dateTo) < sDate) return false;
        return true;
      });
    },

    currentTableItems() {
      if (this.activeReport === 'inventory') return this.filteredInventory;
      if (this.activeReport === 'history') return this.filteredHistory;
      return this.filteredSold;
    },

    totalStockValue() {
      return this.inventory.reduce((s, p) => s + p.stockValue, 0);
    },
    lowStockCount() {
      return this.inventory.filter(p => p.status === 'Low stock').length;
    },
    outOfStockCount() {
      return this.inventory.filter(p => p.status === 'Out of stock').length;
    },

    summaryCards() {
      return [
        { key: 'total',   label: 'Total Products',  value: this.inventory.length, icon: 'fa-boxes-stacked',       iconBg: '#16A34A', iconColor: '#fff', borderColor: '#86EFAC', bg: 'rgba(22, 163, 74, 0.08)' },
        { key: 'value',   label: 'Total Stock Value', value: `$${this.totalStockValue.toLocaleString()}`, icon: 'fa-warehouse', iconBg: '#2563EB', iconColor: '#fff', borderColor: '#93C5FD', bg: 'rgba(37, 99, 235, 0.08)' },
        { key: 'low',     label: 'Low Stock',        value: this.lowStockCount, icon: 'fa-triangle-exclamation', iconBg: '#EA580C', iconColor: '#fff', borderColor: '#FDBA74', bg: 'rgba(234, 88, 12, 0.08)' },
        { key: 'out',     label: 'Out of Stock',     value: this.outOfStockCount, icon: 'fa-circle-xmark',       iconBg: '#DC2626', iconColor: '#fff', borderColor: '#FCA5A5', bg: 'rgba(220, 38, 38, 0.08)' },
      ];
    },
  },

  methods: {
    formatDisplay(dateStr) {
      if (!dateStr) return '';
      return new Date(dateStr).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    },
    onDateChange() {
      this.dateError = '';
      if (this.dateFrom && this.dateTo && new Date(this.dateFrom) > new Date(this.dateTo)) {
        this.dateError = '"Date From" cannot be after "Date To".';
      }
    },
    refresh() {
      this.searchValue      = '';
      this.selectedWarehouse = 'All';
      this.selectedCategory = 'All';
      this.dateFrom         = '';
      this.dateTo           = '';
      this.dateError        = '';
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

.page-title { font-size: 1.4rem; font-weight: 700; color: #111827; line-height: 1.3; }
.page-sub   { font-size: 0.82rem; color: #9CA3AF; margin-top: 2px; }

.header-icon-btn { border-color: #E5E7EB !important; color: #6B7280; }

.section-label {
  font-size: 0.72rem;
  font-weight: 700;
  color: #9CA3AF;
  letter-spacing: 0.06em;
}

/* Summary Cards */
.summary-card      { border-width: 1px !important; }
.summary-icon-wrap {
  width: 40px; height: 40px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  font-size: 1.05rem;
}
.summary-label { font-size: 0.78rem; color: #6B7280; margin-bottom: 1px; }
.summary-value { font-size: 1rem; font-weight: 700; color: #111827; }

/* Report option cards */
.report-option-card {
  border-width: 1.5px !important;
  cursor: pointer;
  transition: box-shadow 0.15s, border-color 0.15s;
  background: #fff;
}
.report-option-card:hover {
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
}
.report-option-card--active {
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
}
.report-option-title { font-size: 0.92rem; font-weight: 700; color: #111827; }
.report-option-sub   { font-size: 0.76rem; color: #9CA3AF; margin-top: 1px; }
.report-option-check { font-size: 1.1rem; }

/* Filters */
.filter-label {
  display: block;
  font-size: 0.75rem;
  color: #6B7280;
  font-weight: 600;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

/* Date feedback */
.date-feedback {
  font-size: 0.82rem;
  color: #374151;
  background: #EFF6FF;
  border: 1px solid #BFDBFE;
  border-radius: 8px;
  padding: 7px 12px;
  display: inline-block;
}
.result-count { color: #1D4ED8; font-weight: 600; }
.date-error {
  font-size: 0.82rem;
  color: #DC2626;
  background: #FEF2F2;
  border: 1px solid #FCA5A5;
  border-radius: 8px;
  padding: 7px 12px;
  display: inline-block;
}

/* Table */
.chart-title { font-size: 1.05rem; font-weight: 700; color: #111827; }

.ref-no { color: #1D4ED8; font-weight: 600; }

.product-thumb {
  width: 32px; height: 32px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  overflow: hidden; background: #F3F4F6;
}

.supplier-avatar {
  width: 28px; height: 28px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.avatar-initials { font-size: 0.65rem; font-weight: 700; color: #374151; }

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

.text-greenmain { color: #16A34A; }
</style>