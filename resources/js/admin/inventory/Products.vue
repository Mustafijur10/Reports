<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Product List</h1>
        <div class="page-sub">Manage your products</div>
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
        <v-btn class="add-product-btn" @click="openAddProduct">
          <i class="fas fa-plus mr-1"></i> Add Product
        </v-btn>
        <v-btn class="import-product-btn" @click="openImportDialog">
          <i class="fas fa-download mr-1"></i> Import Product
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
            v-model="selectedCategory"
            :items="categoryOptions"
            label="Category"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="12" md="4">
          <v-select
            v-model="selectedBrand"
            :items="brandOptions"
            label="Brand"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
      </v-row>
    </v-card>

    <!-- PRODUCT TABLE -->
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
        <template #header-category="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-brand="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-price="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-unit="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-stockQty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-createdBy="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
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

        <template #item-category="item">
          <div class="text-greymain text-body-2 my-5">{{ item.category }}</div>
        </template>

        <template #item-brand="item">
          <div class="text-greymain text-body-2 my-5">{{ item.brand }}</div>
        </template>

        <template #item-price="item">
          <div class="text-greymain text-body-2 my-5">${{ item.price.toLocaleString() }}</div>
        </template>

        <template #item-unit="item">
          <div class="text-greymain text-body-2 my-5">{{ item.unit }}</div>
        </template>

        <template #item-stockQty="item">
          <div class="text-greymain text-body-2 my-5 text-right">{{ item.stockQty }}</div>
        </template>

        <template #item-createdBy="item">
          <div class="d-flex align-center ga-2 my-5">
            <div class="creator-avatar" :style="{ background: item.createdBy.avatarBg }">
              <img v-if="item.createdBy.avatar" :src="item.createdBy.avatar" width="28" height="28" style="border-radius:50%;object-fit:cover;" />
              <span v-else class="avatar-initials">{{ item.createdBy.initials }}</span>
            </div>
            <span class="text-greymain text-body-2">{{ item.createdBy.name }}</span>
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
          </div>
        </template>

      </EasyDataTable>
    </v-card>

    <!-- IMPORT DIALOG -->
    <v-dialog v-model="showImportDialog" max-width="480">
      <v-card rounded="lg" class="pa-6">
        <div class="d-flex justify-space-between align-center mb-4">
          <div class="chart-title">Import Products</div>
          <v-btn icon size="x-small" variant="text" @click="showImportDialog = false">
            <i class="fas fa-times"></i>
          </v-btn>
        </div>
        <div class="import-drop-zone mb-4">
          <i class="fas fa-file-excel" style="font-size:2rem; color:#16A34A;"></i>
          <div class="mt-2 text-body-2 text-grey">Drop your Excel or CSV file here, or click to browse</div>
        </div>
        <div class="d-flex ga-2 justify-end">
          <v-btn variant="outlined" @click="showImportDialog = false">Cancel</v-btn>
          <v-btn class="add-product-btn">Import</v-btn>
        </div>
      </v-card>
    </v-dialog>

  </div>
</template>

<script setup>
document.title = 'Products';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      searchValue: '',
      selectedCategory: null,
      categoryOptions: ['All', 'Computers', 'Electronics', 'Furniture', 'Bags', 'Phone', 'Shoe'],
      selectedBrand: null,
      brandOptions: ['All', 'Lenovo', 'Sony', 'Nike', 'Apple', 'Amazon', 'Modern Wave', 'Dior', 'Arlime', 'The North Face'],
      rowsPerPage: 10,
      selectedItems: [],
      showImportDialog: false,

      headers: [
        { text: 'SKU',          value: 'sku',       sortable: true },
        { text: 'Product Name', value: 'name',      sortable: true },
        { text: 'Category',     value: 'category',  sortable: true },
        { text: 'Brand',        value: 'brand',     sortable: true },
        { text: 'Price',        value: 'price',     sortable: true, width: 100 },
        { text: 'Unit',         value: 'unit',      sortable: true, width: 80 },
        { text: 'Qty',          value: 'stockQty',  sortable: true, width: 80 },
        { text: 'Created By',   value: 'createdBy', sortable: false },
        { text: 'Actions',      value: 'actions',   sortable: false, width: 80 },
      ],

      summaryCards: [
        { key: 'total',   label: 'Total products', value: '142', icon: 'fa-boxes-stacked',       iconBg: '#16A34A', iconColor: '#fff', borderColor: '#86EFAC', bg: 'rgba(22, 163, 74, 0.08)' },
        { key: 'instock', label: 'In stock',        value: '128', icon: 'fa-circle-check',         iconBg: '#2563EB', iconColor: '#fff', borderColor: '#93C5FD', bg: 'rgba(37, 99, 235, 0.08)' },
        { key: 'low',     label: 'Low stock',       value: '9',   icon: 'fa-triangle-exclamation', iconBg: '#EA580C', iconColor: '#fff', borderColor: '#FDBA74', bg: 'rgba(234, 88, 12, 0.08)' },
        { key: 'out',     label: 'Out of stock',    value: '5',   icon: 'fa-circle-xmark',         iconBg: '#DC2626', iconColor: '#fff', borderColor: '#FCA5A5', bg: 'rgba(220, 38, 38, 0.08)' },
      ],

      products: [
        { sku: 'PT001', name: 'Lenovo IdeaPad 3',    brand: 'Lenovo',         category: 'Computers',   price: 600, unit: 'Pc', stockQty: 100, thumbBg: '#EFF6FF', thumb: null, createdBy: { name: 'James Kirwin',  initials: 'JK', avatarBg: '#DBEAFE', avatar: null } },
        { sku: 'PT002', name: 'Sony WH-1000XM4',     brand: 'Sony',           category: 'Electronics', price: 220, unit: 'Pc', stockQty: 240, thumbBg: '#F3F4F6', thumb: null, createdBy: { name: 'Anna Watts',    initials: 'AW', avatarBg: '#FCE7F3', avatar: null } },
        { sku: 'PT003', name: 'Nike Jordan',          brand: 'Nike',           category: 'Shoe',        price: 110, unit: 'Pc', stockQty: 300, thumbBg: '#FEF2F2', thumb: null, createdBy: { name: 'Antonio Eng',   initials: 'AE', avatarBg: '#FEF3C7', avatar: null } },
        { sku: 'PT004', name: 'Apple Series 5 Watch', brand: 'Apple',          category: 'Electronics', price: 120, unit: 'Pc', stockQty: 450, thumbBg: '#F3F4F6', thumb: null, createdBy: { name: 'Leo Kelly',     initials: 'LK', avatarBg: '#ECFDF5', avatar: null } },
        { sku: 'PT005', name: 'Amazon Echo Dot',      brand: 'Amazon',         category: 'Electronics', price: 80,  unit: 'Pc', stockQty: 320, thumbBg: '#F3F4F6', thumb: null, createdBy: { name: 'Annette Ward',  initials: 'AW', avatarBg: '#F3E8FF', avatar: null } },
        { sku: 'PT006', name: 'Sanford Chair Sofa',   brand: 'Modern Wave',    category: 'Furniture',   price: 320, unit: 'Pc', stockQty: 650, thumbBg: '#F3F4F6', thumb: null, createdBy: { name: 'John Weaver',   initials: 'JW', avatarBg: '#DBEAFE', avatar: null } },
        { sku: 'PT007', name: 'Red Premium Satchel',  brand: 'Dior',           category: 'Bags',        price: 60,  unit: 'Pc', stockQty: 700, thumbBg: '#FEF2F2', thumb: null, createdBy: { name: 'Gary Henner',   initials: 'GH', avatarBg: '#FEF9C3', avatar: null } },
        { sku: 'PT008', name: 'iPhone 14 Pro',        brand: 'Apple',          category: 'Phone',       price: 540, unit: 'Pc', stockQty: 630, thumbBg: '#EFF6FF', thumb: null, createdBy: { name: 'Eleanor Park',  initials: 'EP', avatarBg: '#FCE7F3', avatar: null } },
        { sku: 'PT009', name: 'Gaming Chair',         brand: 'Arlime',         category: 'Furniture',   price: 200, unit: 'Pc', stockQty: 410, thumbBg: '#F3F4F6', thumb: null, createdBy: { name: 'William Lev',   initials: 'WL', avatarBg: '#ECFDF5', avatar: null } },
        { sku: 'PT010', name: 'Borealis Backpack',    brand: 'The North Face', category: 'Bags',        price: 45,  unit: 'Pc', stockQty: 550, thumbBg: '#F3F4F6', thumb: null, createdBy: { name: 'Charlotte Kl', initials: 'CK', avatarBg: '#FEE2E2', avatar: null } },
      ],
    }
  },

  computed: {
    filteredProducts() {
      return this.products.filter((p) => {
        if (this.selectedCategory && this.selectedCategory !== 'All' && p.category !== this.selectedCategory) return false;
        if (this.selectedBrand    && this.selectedBrand    !== 'All' && p.brand    !== this.selectedBrand)    return false;
        return true;
      });
    },
  },

  methods: {
    refresh() {
      this.searchValue      = '';
      this.selectedCategory = null;
      this.selectedBrand    = null;
      this.selectedItems    = [];
    },
    exportAs(type) {
      console.log('export', type);
    },
    openAddProduct() {
      this.$router?.push?.('/admin/products-create');
    },
    openImportDialog() {
      this.showImportDialog = true;
    },
    viewProduct(item) {
      this.$router?.push?.(`/products/${item.sku}`);
    },
    editProduct(item) {
      this.$router?.push?.(`/admin/products-create?sku=${item.sku}&mode=edit`);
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
.page-sub   { font-size: 0.82rem; color: #9CA3AF; margin-top: 2px; }

.header-icon-btn { border-color: #E5E7EB !important; color: #6B7280; }

.add-product-btn {
  background: #F97316 !important;
  color: #fff !important;
  font-weight: 600;
  height: 38px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 14px !important;
  border-radius: 8px !important;
}
.import-product-btn {
  background: #1E3A5F !important;
  color: #fff !important;
  font-weight: 600;
  height: 38px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 14px !important;
  border-radius: 8px !important;
}

.summary-card      { border-width: 1px !important; }
.summary-icon-wrap {
  width: 40px; height: 40px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  font-size: 1.05rem;
}
.summary-label { font-size: 0.78rem; color: #6B7280; margin-bottom: 2px; }
.summary-value { font-size: 1rem; font-weight: 700; color: #111827; }

.chart-title { font-size: 1.05rem; font-weight: 700; color: #111827; }

.sku-id       { color: #9CA3AF; }
.product-name { color: #1D4ED8; font-weight: 600; cursor: pointer; }
.product-name:hover { text-decoration: underline; }

.product-thumb {
  width: 32px; height: 32px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  overflow: hidden; background: #F3F4F6;
}

.creator-avatar {
  width: 28px; height: 28px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  overflow: hidden;
}
.avatar-initials {
  font-size: 0.65rem; font-weight: 700; color: #374151;
}

.edit-icon-btn {
  color: #F97316 !important;
}
.edit-icon-btn:hover {
  background: #FFF7ED !important;
}

.import-drop-zone {
  border: 2px dashed #D1D5DB;
  border-radius: 10px;
  padding: 32px;
  text-align: center;
  background: #F9FAFB;
  cursor: pointer;
}
.import-drop-zone:hover { border-color: #F97316; background: #FFF7ED; }
</style>