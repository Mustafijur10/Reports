<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Low Stocks</h1>
        <div class="page-sub">Manage your low stocks</div>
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
        <v-btn class="send-email-btn" @click="sendEmail">
          <i class="fas fa-envelope mr-1"></i> Send Email
        </v-btn>
      </div>
    </div>

    <!-- TAB SWITCH + NOTIFY -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div class="d-flex ga-2">
        <v-btn class="tab-btn" :class="{ 'tab-btn-active': activeTab === 'low' }" @click="activeTab = 'low'">
          Low Stocks
        </v-btn>
        <v-btn class="tab-btn" :class="{ 'tab-btn-active': activeTab === 'out' }" @click="activeTab = 'out'">
          Out of Stocks
        </v-btn>
      </div>
      <div class="d-flex align-center ga-2">
        <v-switch v-model="notify" color="#16A34A" hide-details density="compact" inset></v-switch>
        <span class="notify-label">Notify</span>
      </div>
    </div>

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
        <v-col cols="6" md="2">
          <v-select
            v-model="selectedWarehouse"
            :items="warehouseOptions"
            label="Warehouse"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="6" md="2">
          <v-select
            v-model="selectedStore"
            :items="storeOptions"
            label="Store"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="6" md="2">
          <v-select
            v-model="selectedCategory"
            :items="categoryOptions"
            label="Category"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col v-if="activeTab === 'out'" cols="6" md="2">
          <v-select
            v-model="sortBy"
            :items="sortByOptions"
            label="Sort By"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
      </v-row>
    </v-card>

    <!-- STOCK TABLE -->
    <v-card class="pa-4" variant="elevated" rounded="lg">
      <EasyDataTable
        v-model:items-selected="selectedItems"
        :headers="headers"
        :items="filteredStocks"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
        class="mt-2 border-0"
      >
        <!-- Header slots -->
        <template #header-warehouse="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-store="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-name="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-category="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-sku="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-qty="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-qtyAlert="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-actions="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>

        <!-- Item slots -->
        <template #item-warehouse="item">
          <div class="text-greymain text-body-2 my-5">{{ item.warehouse }}</div>
        </template>

        <template #item-store="item">
          <div class="text-greymain text-body-2 my-5">{{ item.store }}</div>
        </template>

        <template #item-name="item">
          <div class="d-flex align-center ga-2 my-5">
            <div class="product-thumb" :style="{ background: item.thumbBg }">
              <img v-if="item.thumb" :src="item.thumb" width="22" height="22" style="object-fit:contain;" />
              <i v-else class="fas fa-box text-grey" style="font-size:14px;"></i>
            </div>
            <span class="product-name">{{ item.name }}</span>
          </div>
        </template>

        <template #item-category="item">
          <div class="text-greymain text-body-2 my-5">{{ item.category }}</div>
        </template>

        <template #item-sku="item">
          <div class="sku-id text-body-2 my-5">{{ item.sku }}</div>
        </template>

        <template #item-qty="item">
          <div class="text-greymain text-body-2 my-5 text-right" :class="{ 'qty-zero': item.qty === 0 }">{{ item.qty }}</div>
        </template>

        <template #item-qtyAlert="item">
          <div class="text-greymain text-body-2 my-5 text-right">{{ item.qtyAlert }}</div>
        </template>

        <template #item-actions="item">
          <div class="d-flex align-center ga-1 my-5">
            <v-btn
              icon
              size="x-small"
              variant="outlined"
              class="edit-icon-btn"
              title="Edit stock"
              @click="editStock(item)"
            >
              <i class="fas fa-pen-to-square"></i>
            </v-btn>
            <v-btn
              icon
              size="x-small"
              variant="outlined"
              class="delete-icon-btn"
              title="Delete"
              @click="confirmDelete(item)"
            >
              <i class="fas fa-trash"></i>
            </v-btn>
          </div>
        </template>

      </EasyDataTable>
    </v-card>

    <!-- EDIT LOW STOCK DIALOG -->
    <v-dialog v-model="dialog.show" max-width="560" persistent>
      <v-card rounded="lg" class="pa-6">
        <div class="d-flex justify-space-between align-center mb-5">
          <div class="dialog-title">Edit Low Stocks</div>
          <v-btn icon size="x-small" class="close-btn" @click="closeDialog">
            <i class="fas fa-times"></i>
          </v-btn>
        </div>

        <v-form ref="formRef" v-model="formValid">
          <v-row dense class="mb-1">
            <v-col cols="12" md="6">
              <div class="field-label">Warehouse <span class="req">*</span></div>
              <v-select v-model="dialog.form.warehouse" :items="warehouseSelectOptions" variant="outlined" density="compact" hide-details="auto" :rules="[required]"></v-select>
            </v-col>
            <v-col cols="12" md="6">
              <div class="field-label">Store <span class="req">*</span></div>
              <v-select v-model="dialog.form.store" :items="storeSelectOptions" variant="outlined" density="compact" hide-details="auto" :rules="[required]"></v-select>
            </v-col>
          </v-row>

          <v-row dense class="mb-1">
            <v-col cols="12" md="6">
              <div class="field-label">SKU <span class="req">*</span></div>
              <v-text-field v-model="dialog.form.sku" variant="outlined" density="compact" hide-details="auto" :rules="[required]"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <div class="field-label">Category <span class="req">*</span></div>
              <v-select v-model="dialog.form.category" :items="categorySelectOptions" variant="outlined" density="compact" hide-details="auto" :rules="[required]"></v-select>
            </v-col>
          </v-row>

          <div class="field-label">Product Name <span class="req">*</span></div>
          <v-text-field v-model="dialog.form.name" variant="outlined" density="compact" hide-details="auto" :rules="[required]" class="mb-1"></v-text-field>

          <v-row dense class="mt-1">
            <v-col cols="12" md="6">
              <div class="field-label">Qty <span class="req">*</span></div>
              <v-text-field v-model="dialog.form.qty" type="number" variant="outlined" density="compact" hide-details="auto" :rules="[required, positiveNum]" min="0"></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <div class="field-label">Qty Alert <span class="req">*</span></div>
              <v-text-field v-model="dialog.form.qtyAlert" type="number" variant="outlined" density="compact" hide-details="auto" :rules="[required, positiveNum]" min="0"></v-text-field>
            </v-col>
          </v-row>
        </v-form>

        <div class="d-flex ga-2 justify-end mt-5">
          <v-btn class="cancel-btn" @click="closeDialog">Cancel</v-btn>
          <v-btn class="submit-btn" @click="saveStock">Save Changes</v-btn>
        </div>
      </v-card>
    </v-dialog>

    <!-- DELETE CONFIRM DIALOG -->
    <v-dialog v-model="deleteDialog.show" max-width="380">
      <v-card rounded="lg" class="pa-6 text-center">
        <div class="delete-icon-wrap mx-auto mb-3">
          <i class="fas fa-trash"></i>
        </div>
        <div class="dialog-title mb-2">Delete Product</div>
        <div class="text-body-2 text-grey mb-5">
          Are you sure you want to delete product from low stock?
        </div>
        <div class="d-flex ga-2 justify-center">
          <v-btn class="cancel-btn" @click="deleteDialog.show = false">Cancel</v-btn>
          <v-btn class="delete-confirm-btn" @click="deleteStock">Yes Delete</v-btn>
        </div>
      </v-card>
    </v-dialog>

    <!-- SNACKBAR -->
    <v-snackbar v-model="snackbar.show" :color="snackbar.color" location="top right" timeout="3000">
      <i class="fas mr-2" :class="snackbar.icon"></i> {{ snackbar.msg }}
    </v-snackbar>

  </div>
</template>

<script setup>
document.title = 'Low Stocks';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      activeTab: 'low',
      notify: true,
      searchValue: '',
      selectedWarehouse: 'All',
      selectedStore: 'All',
      selectedCategory: 'All',
      sortBy: 'Last 7 Days',
      sortByOptions: ['Last 7 Days', 'Last 30 Days', 'Last 90 Days'],
      warehouseOptions: ['All', 'Lavish Warehouse', 'Traditional Warehouse', 'Cool Warehouse', 'Overflow Warehouse', 'Nova Storage Hub', 'Retail Supply Hub', 'EdgeWare Solutions', 'North Zone Warehouse', 'Fulfillment Hub'],
      warehouseSelectOptions: ['Lavish Warehouse', 'Traditional Warehouse', 'Cool Warehouse', 'Overflow Warehouse', 'Nova Storage Hub', 'Retail Supply Hub', 'EdgeWare Solutions', 'North Zone Warehouse', 'Fulfillment Hub'],
      storeOptions: ['All', 'Electro Mart', 'Prime Bazaar', 'Gadget World', 'Volt Vault', 'Elite Retail', 'Prime Mart', 'NeoTech Store', 'Urban Mart', 'Travel Mart'],
      storeSelectOptions: ['Electro Mart', 'Prime Bazaar', 'Gadget World', 'Volt Vault', 'Elite Retail', 'Prime Mart', 'NeoTech Store', 'Urban Mart', 'Travel Mart'],
      categoryOptions: ['All', 'Computers', 'Shoe', 'Electronics', 'Furniture', 'Bags', 'Phone'],
      categorySelectOptions: ['Laptop', 'Desktop', 'Shoe', 'Electronics', 'Furniture', 'Bags', 'Phone'],
      rowsPerPage: 10,
      selectedItems: [],
      formValid: false,

      headers: [
        { text: 'Warehouse',    value: 'warehouse', sortable: true },
        { text: 'Store',        value: 'store',     sortable: true },
        { text: 'Product Name', value: 'name',      sortable: true },
        { text: 'Category',     value: 'category',  sortable: true },
        { text: 'SKU',          value: 'sku',       sortable: true },
        { text: 'Qty',          value: 'qty',       sortable: true, width: 80 },
        { text: 'Qty Alert',    value: 'qtyAlert',  sortable: true, width: 100 },
        { text: 'Actions',      value: 'actions',   sortable: false, width: 100 },
      ],

      lowStocks: [
        { id: 1,  warehouse: 'Lavish Warehouse',       store: 'Electro Mart',  name: 'Lenovo IdeaPad 3',    category: 'Computers',   sku: 'PT001', qty: 20, qtyAlert: 15, thumbBg: '#EFF6FF', thumb: null },
        { id: 2,  warehouse: 'Traditional Warehouse',  store: 'Prime Bazaar',  name: 'Nike Jordan',          category: 'Shoe',        sku: 'PT003', qty: 40, qtyAlert: 35, thumbBg: '#FEF2F2', thumb: null },
        { id: 3,  warehouse: 'Cool Warehouse',         store: 'Gadget World',  name: 'Apple Series 5 Watch', category: 'Electronics', sku: 'PT004', qty: 50, qtyAlert: 45, thumbBg: '#F3F4F6', thumb: null },
        { id: 4,  warehouse: 'Overflow Warehouse',     store: 'Volt Vault',    name: 'Amazon Echo Dot',      category: 'Electronics', sku: 'PT005', qty: 30, qtyAlert: 25, thumbBg: '#F3F4F6', thumb: null },
        { id: 5,  warehouse: 'Nova Storage Hub',       store: 'Elite Retail',  name: 'Sanford Chair Sofa',   category: 'Furniture',   sku: 'PT006', qty: 10, qtyAlert: 8,  thumbBg: '#F3F4F6', thumb: null },
        { id: 6,  warehouse: 'Retail Supply Hub',      store: 'Prime Mart',    name: 'Red Premium Satchel',  category: 'Bags',        sku: 'PT007', qty: 70, qtyAlert: 60, thumbBg: '#FEF2F2', thumb: null },
        { id: 7,  warehouse: 'EdgeWare Solutions',     store: 'NeoTech Store', name: 'iPhone 14 Pro',        category: 'Phone',       sku: 'PT008', qty: 35, qtyAlert: 30, thumbBg: '#EFF6FF', thumb: null },
        { id: 8,  warehouse: 'North Zone Warehouse',   store: 'Urban Mart',    name: 'Gaming Chair',         category: 'Furniture',   sku: 'PT009', qty: 15, qtyAlert: 10, thumbBg: '#F3F4F6', thumb: null },
        { id: 9,  warehouse: 'Fulfillment Hub',        store: 'Travel Mart',   name: 'Borealis Backpack',    category: 'Bags',        sku: 'PT010', qty: 45, qtyAlert: 40, thumbBg: '#F3F4F6', thumb: null },
      ],

      outOfStocks: [
        { id: 10, warehouse: 'Lavish Warehouse',       store: 'Electro Mart',  name: 'Lenovo IdeaPad 3',    category: 'Computers',   sku: 'PT011', qty: 0, qtyAlert: 15, thumbBg: '#EFF6FF', thumb: null },
        { id: 11, warehouse: 'Traditional Warehouse',  store: 'Prime Bazaar',  name: 'Nike Jordan',          category: 'Shoe',        sku: 'PT012', qty: 0, qtyAlert: 35, thumbBg: '#FEF2F2', thumb: null },
        { id: 12, warehouse: 'Cool Warehouse',         store: 'Gadget World',  name: 'Apple Series 5 Watch', category: 'Electronics', sku: 'PT013', qty: 0, qtyAlert: 45, thumbBg: '#F3F4F6', thumb: null },
      ],

      dialog: {
        show: false,
        editId: null,
        form: { warehouse: null, store: null, sku: '', category: null, name: '', qty: '', qtyAlert: '' },
      },

      deleteDialog: { show: false, item: null },
      snackbar: { show: false, color: 'success', msg: '', icon: 'fa-circle-check' },
    }
  },

  computed: {
    activeList() {
      return this.activeTab === 'low' ? this.lowStocks : this.outOfStocks;
    },
    filteredStocks() {
      return this.activeList.filter((s) => {
        if (this.selectedWarehouse && this.selectedWarehouse !== 'All' && s.warehouse !== this.selectedWarehouse) return false;
        if (this.selectedStore     && this.selectedStore     !== 'All' && s.store     !== this.selectedStore)     return false;
        if (this.selectedCategory  && this.selectedCategory  !== 'All' && s.category  !== this.selectedCategory)  return false;
        return true;
      });
    },
  },

  methods: {
    required:    (v) => !!v || 'This field is required',
    positiveNum: (v) => (v === '' || Number(v) >= 0) || 'Must be a positive number',

    refresh() {
      this.searchValue       = '';
      this.selectedWarehouse = 'All';
      this.selectedStore     = 'All';
      this.selectedCategory  = 'All';
      this.selectedItems     = [];
    },
    exportAs(type) {
      console.log('export', type);
    },
    sendEmail() {
      // Replace with: await fetch('/api/low-stocks/notify', { method: 'POST', body: JSON.stringify({ ids: this.selectedItems }) })
      this.showSnack('Low stock report emailed successfully!', 'success', 'fa-circle-check');
    },

    editStock(item) {
      this.dialog = {
        show: true,
        editId: item.id,
        form: {
          warehouse: item.warehouse,
          store: item.store,
          sku: item.sku,
          category: item.category,
          name: item.name,
          qty: item.qty,
          qtyAlert: item.qtyAlert,
        },
      };
    },

    closeDialog() {
      this.dialog.show = false;
    },

    saveStock() {
      const f = this.dialog.form;
      if (!f.warehouse || !f.store || !f.sku.trim() || !f.category || !f.name.trim() || f.qty === '' || f.qtyAlert === '') {
        this.showSnack('Please fill in all required fields', 'error', 'fa-circle-exclamation');
        return;
      }
      // Replace with: await fetch(`/api/low-stocks/${this.dialog.editId}`, { method: 'PUT', body: JSON.stringify(f) })
      const list = this.activeList;
      const stock = list.find(s => s.id === this.dialog.editId);
      if (stock) {
        stock.warehouse = f.warehouse;
        stock.store     = f.store;
        stock.sku       = f.sku;
        stock.category  = f.category;
        stock.name      = f.name;
        stock.qty       = Number(f.qty);
        stock.qtyAlert  = Number(f.qtyAlert);
      }
      this.showSnack('Stock updated successfully!', 'success', 'fa-circle-check');
      this.dialog.show = false;
    },

    confirmDelete(item) {
      this.deleteDialog = { show: true, item };
    },

    deleteStock() {
      // Replace with: await fetch(`/api/low-stocks/${this.deleteDialog.item.id}`, { method: 'DELETE' })
      if (this.activeTab === 'low') {
        this.lowStocks = this.lowStocks.filter(s => s.id !== this.deleteDialog.item.id);
      } else {
        this.outOfStocks = this.outOfStocks.filter(s => s.id !== this.deleteDialog.item.id);
      }
      this.deleteDialog.show = false;
      this.showSnack('Product deleted', 'success', 'fa-circle-check');
    },

    showSnack(msg, color, icon) {
      this.snackbar = { show: true, msg, color, icon };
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

.send-email-btn {
  background: #1E3A5F !important;
  color: #fff !important;
  font-weight: 600;
  height: 38px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 16px !important;
  border-radius: 8px !important;
}

.tab-btn {
  background: #E5E7EB !important;
  color: #374151 !important;
  font-weight: 600;
  height: 40px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 20px !important;
  border-radius: 8px !important;
  box-shadow: none !important;
}
.tab-btn-active {
  background: #F97316 !important;
  color: #fff !important;
}

.notify-label { font-size: 0.9rem; font-weight: 600; color: #374151; }

.sku-id       { color: #9CA3AF; }
.product-name { color: #111827; font-weight: 600; }

.product-thumb {
  width: 32px; height: 32px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  overflow: hidden; background: #F3F4F6;
}

.qty-zero { color: #EF4444; font-weight: 700; }

.edit-icon-btn {
  border-color: #E5E7EB !important;
  color: #374151 !important;
}
.edit-icon-btn:hover { background: #FFF7ED !important; border-color: #F97316 !important; color: #F97316 !important; }

.delete-icon-btn {
  border-color: #E5E7EB !important;
  color: #374151 !important;
}
.delete-icon-btn:hover { background: #FEF2F2 !important; border-color: #EF4444 !important; color: #EF4444 !important; }

.dialog-title { font-size: 1.15rem; font-weight: 700; color: #111827; }

.close-btn {
  background: #EF4444 !important;
  color: #fff !important;
  width: 26px !important;
  height: 26px !important;
}
.close-btn:hover { background: #DC2626 !important; }

.field-label {
  font-size: 0.82rem; font-weight: 600; color: #374151;
  margin-bottom: 6px; display: block;
}
.req { color: #EF4444; }

.cancel-btn {
  background: #1E3A5F !important; color: #fff !important;
  font-weight: 600; height: 40px !important; text-transform: none;
  letter-spacing: 0; padding: 0 18px !important; border-radius: 8px !important;
}
.submit-btn {
  background: #F97316 !important; color: #fff !important;
  font-weight: 600; height: 40px !important; text-transform: none;
  letter-spacing: 0; padding: 0 18px !important; border-radius: 8px !important;
}
.delete-confirm-btn {
  background: #F97316 !important; color: #fff !important;
  font-weight: 600; height: 40px !important; text-transform: none;
  letter-spacing: 0; padding: 0 18px !important; border-radius: 8px !important;
}

.delete-icon-wrap {
  width: 56px; height: 56px; border-radius: 50%;
  background: #FEF2F2; color: #EF4444;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.4rem;
}
</style>