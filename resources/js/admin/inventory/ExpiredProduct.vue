<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Expired Products</h1>
        <div class="page-sub">Manage your expired products</div>
      </div>
      <div class="d-flex ga-2 align-center">
        <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="exportAs('pdf')">
          <img src="/images/icons/pdf.svg" width="25" height="25" />
        </v-btn>
        <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="exportAs('xls')">
          <img src="/images/icons/excel.svg" width="25" height="25" />
        </v-btn>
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

    <!-- FILTERS -->
    <v-card class="pa-4 mb-4" variant="elevated" rounded="lg">
      <v-row dense align="end">
        <v-col cols="12" md="4">
          <v-text-field
            v-model="searchValue"
            variant="outlined"
            density="compact"
            hide-details
            placeholder="Search"
            prepend-inner-icon="mdi-magnify"
          ></v-text-field>
        </v-col>
        <v-col cols="12" md="4">
          <v-select
            v-model="selectedProduct"
            :items="productOptions"
            label="Product"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="12" md="4">
          <v-select
            v-model="selectedSortBy"
            :items="sortByOptions"
            label="Sort By"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
      </v-row>
    </v-card>

    <!-- EXPIRED PRODUCTS TABLE -->
    <v-card class="pa-4" variant="elevated" rounded="lg">
      <EasyDataTable
        v-model:items-selected="selectedItems"
        :headers="headers"
        :items="filteredProducts"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
        class="mt-2 border-0"
      >
        <!-- Header slots -->
        <template #header-sku="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-name="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-manufacturedDate="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-expiredDate="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-actions="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>

        <!-- Item slots -->
        <template #item-sku="item">
          <div class="sku-id text-body-2 my-5">{{ item.sku }}</div>
        </template>

        <template #item-name="item">
          <div class="d-flex align-center ga-2 my-5">
            <div class="product-thumb" :style="{ background: item.thumbBg }">
              <img v-if="item.thumb" :src="item.thumb" width="22" height="22" style="object-fit:contain;" />
              <i v-else class="fas fa-box text-grey" style="font-size:14px;"></i>
            </div>
            <span class="product-name" @click="viewProduct(item)">{{ item.name }}</span>
          </div>
        </template>

        <template #item-manufacturedDate="item">
          <div class="text-greymain text-body-2 my-5">{{ item.manufacturedDate }}</div>
        </template>

        <template #item-expiredDate="item">
          <div class="my-5">
            <span class="expired-badge">{{ item.expiredDate }}</span>
          </div>
        </template>

        <template #item-actions="item">
          <div class="d-flex align-center ga-1 my-5">
            <v-btn
              icon
              size="x-small"
              variant="text"
              class="edit-icon-btn"
              title="Edit product"
              @click="editProduct(item)"
            >
              <i class="fas fa-pen-to-square"></i>
            </v-btn>
            <v-btn
              icon
              size="x-small"
              variant="text"
              class="delete-icon-btn"
              title="Delete product"
              @click="confirmDelete(item)"
            >
              <i class="fas fa-trash-can"></i>
            </v-btn>
          </div>
        </template>

      </EasyDataTable>
    </v-card>

    <!-- DELETE CONFIRMATION DIALOG -->
    <v-dialog v-model="showDeleteDialog" max-width="400">
      <v-card rounded="lg" class="pa-6">
        <div class="d-flex justify-space-between align-center mb-3">
          <div class="chart-title">Delete Product</div>
          <v-btn icon size="x-small" variant="text" @click="showDeleteDialog = false">
            <i class="fas fa-times"></i>
          </v-btn>
        </div>
        <div class="delete-icon-wrap mb-3">
          <i class="fas fa-triangle-exclamation" style="font-size: 2rem; color: #DC2626;"></i>
        </div>
        <div class="text-body-2 text-grey-darken-1 text-center mb-5" v-if="itemToDelete">
          Are you sure you want to delete <strong>{{ itemToDelete.name }}</strong>?
          This action cannot be undone.
        </div>
        <div class="d-flex ga-2 justify-end">
          <v-btn variant="outlined" @click="showDeleteDialog = false">Cancel</v-btn>
          <v-btn class="delete-confirm-btn" @click="deleteProduct">Delete</v-btn>
        </div>
      </v-card>
    </v-dialog>

  </div>
</template>

<script setup>
document.title = 'Expired Products';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      searchValue: '',
      selectedProduct: null,
      productOptions: ['All', 'Lenovo 3rd Generation', 'Sony WH-1000XM4', 'Nike Jordan', 'Apple Series 5 Watch', 'Amazon Echo Dot'],
      selectedSortBy: 'Last 7 Days',
      sortByOptions: ['Last 7 Days', 'Last 30 Days', 'Last 3 Months', 'Last Year'],
      rowsPerPage: 10,
      selectedItems: [],
      showDeleteDialog: false,
      itemToDelete: null,

      headers: [
        { text: 'SKU',               value: 'sku',              sortable: true },
        { text: 'Product',           value: 'name',             sortable: true },
        { text: 'Manufactured Date', value: 'manufacturedDate', sortable: true },
        { text: 'Expired Date',      value: 'expiredDate',      sortable: true },
        { text: '',                  value: 'actions',          sortable: false, width: 100 },
      ],

      summaryCards: [
        { key: 'total',    label: 'Total Expired',      value: '10', icon: 'fa-boxes-stacked',       iconBg: '#DC2626', iconColor: '#fff', borderColor: '#FCA5A5', bg: 'rgba(220, 38, 38, 0.08)' },
        { key: 'week',     label: 'Expired This Week',  value: '3',  icon: 'fa-calendar-xmark',      iconBg: '#EA580C', iconColor: '#fff', borderColor: '#FDBA74', bg: 'rgba(234, 88, 12, 0.08)' },
        { key: 'month',    label: 'Expired This Month', value: '7',  icon: 'fa-calendar-days',       iconBg: '#CA8A04', iconColor: '#fff', borderColor: '#FDE68A', bg: 'rgba(202, 138, 4, 0.08)' },
        { key: 'upcoming', label: 'Expiring Soon',      value: '5',  icon: 'fa-triangle-exclamation', iconBg: '#2563EB', iconColor: '#fff', borderColor: '#93C5FD', bg: 'rgba(37, 99, 235, 0.08)' },
      ],

      products: [
        { sku: 'PT001', name: 'Lenovo 3rd Generation', manufacturedDate: '24 Dec 2024', expiredDate: '20 Dec 2026', thumbBg: '#EFF6FF', thumb: null },
        { sku: 'PT002', name: 'Sony WH-1000XM4',       manufacturedDate: '14 Dec 2024', expiredDate: '10 Dec 2026', thumbBg: '#F3F4F6', thumb: null },
        { sku: 'PT003', name: 'Nike Jordan',            manufacturedDate: '27 Nov 2024', expiredDate: '20 Nov 2026', thumbBg: '#FEF2F2', thumb: null },
        { sku: 'PT004', name: 'Apple Series 5 Watch',   manufacturedDate: '18 Nov 2024', expiredDate: '15 Nov 2026', thumbBg: '#F3F4F6', thumb: null },
        { sku: 'PT005', name: 'Amazon Echo Dot',        manufacturedDate: '06 Nov 2024', expiredDate: '04 Nov 2026', thumbBg: '#F3F4F6', thumb: null },
        { sku: 'PT006', name: 'Sanford Chair Sofa',     manufacturedDate: '25 Oct 2024', expiredDate: '20 Oct 2026', thumbBg: '#F3F4F6', thumb: null },
        { sku: 'PT007', name: 'Red Premium Satchel',    manufacturedDate: '14 Oct 2024', expiredDate: '10 Oct 2026', thumbBg: '#FEF2F2', thumb: null },
        { sku: 'PT008', name: 'iPhone 14 Pro',          manufacturedDate: '03 Oct 2024', expiredDate: '01 Oct 2026', thumbBg: '#EFF6FF', thumb: null },
        { sku: 'PT009', name: 'Gaming Chair',           manufacturedDate: '20 Sep 2024', expiredDate: '16 Sep 2026', thumbBg: '#F3F4F6', thumb: null },
        { sku: 'PT010', name: 'Borealis Backpack',      manufacturedDate: '10 Sep 2024', expiredDate: '06 Sep 2026', thumbBg: '#F3F4F6', thumb: null },
      ],
    };
  },

  computed: {
    filteredProducts() {
      return this.products.filter((p) => {
        if (this.selectedProduct && this.selectedProduct !== 'All' && p.name !== this.selectedProduct) return false;
        return true;
      });
    },
  },

  methods: {
    refresh() {
      this.searchValue     = '';
      this.selectedProduct = null;
      this.selectedSortBy  = 'Last 7 Days';
      this.selectedItems   = [];
    },
    exportAs(type) {
      console.log('export', type);
    },
    viewProduct(item) {
      this.$router?.push?.(`/products/${item.sku}`);
    },
    editProduct(item) {
      this.$router?.push?.(`/admin/products-create?sku=${item.sku}&mode=edit`);
    },
    confirmDelete(item) {
      this.itemToDelete    = item;
      this.showDeleteDialog = true;
    },
    deleteProduct() {
      if (this.itemToDelete) {
        this.products = this.products.filter(p => p.sku !== this.itemToDelete.sku);
      }
      this.showDeleteDialog = false;
      this.itemToDelete    = null;
    },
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

/* Summary Cards */
.summary-card      { border-width: 1px !important; }
.summary-icon-wrap {
  width: 40px; height: 40px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  font-size: 1.05rem;
}
.summary-label { font-size: 0.78rem; color: #6B7280; margin-bottom: 2px; }
.summary-value { font-size: 1rem; font-weight: 700; color: #111827; }

/* Table */
.sku-id       { color: #9CA3AF; }
.product-name { color: #1D4ED8; font-weight: 600; cursor: pointer; }
.product-name:hover { text-decoration: underline; }

.product-thumb {
  width: 32px; height: 32px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  overflow: hidden; background: #F3F4F6;
}

/* Expired date badge */
.expired-badge {
  display: inline-block;
  background: #FEF2F2;
  color: #DC2626;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 20px;
  border: 1px solid #FECACA;
}

/* Action buttons */
.edit-icon-btn {
  color: #F97316 !important;
}
.edit-icon-btn:hover {
  background: #FFF7ED !important;
}
.delete-icon-btn {
  color: #DC2626 !important;
}
.delete-icon-btn:hover {
  background: #FEF2F2 !important;
}

/* Delete dialog */
.chart-title { font-size: 1.05rem; font-weight: 700; color: #111827; }

.delete-icon-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 8px;
}

.delete-confirm-btn {
  background: #DC2626 !important;
  color: #fff !important;
  font-weight: 600;
  height: 38px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 18px !important;
  border-radius: 8px !important;
}
</style>