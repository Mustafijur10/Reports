<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Purchase Report</h1>
        <div class="page-sub">Track and analyze your purchase activity</div>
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
      <v-row dense align="end" class="ga-0">

        <!-- Date From -->
        <v-col cols="12" md="4">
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

        <!-- Date To -->
        <v-col cols="12" md="4">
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

        <!-- Supplier -->
        <v-col cols="12" md="4">
          <label class="filter-label">Supplier</label>
          <v-select
            v-model="selectedSupplier"
            :items="supplierOptions"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>

        <!-- Status -->
        <v-col cols="12" md="4">
          <label class="filter-label">Status</label>
          <v-select
            v-model="selectedStatus"
            :items="statusOptions"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>

      </v-row>

      <!-- Date range feedback -->
      <div v-if="dateFrom && dateTo" class="date-feedback mt-3">
        <i class="fas fa-calendar-range mr-1"></i>
        Showing purchases from <strong>{{ formatDisplay(dateFrom) }}</strong> to <strong>{{ formatDisplay(dateTo) }}</strong>
        &nbsp;·&nbsp; <span class="result-count">{{ filteredPurchases.length }} record(s)</span>
      </div>
      <div v-if="dateError" class="date-error mt-2">
        <i class="fas fa-circle-exclamation mr-1"></i> {{ dateError }}
      </div>
    </v-card>

    <!-- PURCHASE TABLE -->
    <v-card class="pa-4 mb-4" variant="elevated" rounded="lg">
      <div class="d-flex justify-space-between align-center mb-3">
        <div class="chart-title">Purchase Records</div>
        <v-text-field
          v-model="searchValue"
          variant="outlined"
          density="compact"
          hide-details
          placeholder="Search"
          prepend-inner-icon="mdi-magnify"
          style="max-width: 260px"
        ></v-text-field>
      </div>

      <EasyDataTable
        v-model:items-selected="selectedItems"
        :headers="headers"
        :items="filteredPurchases"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
        class="mt-2 border-0"
      >
        <!-- Headers -->
        <template #header-refNo="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-date="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-supplier="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-items="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-grandTotal="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-paid="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-due="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-status="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-actions="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>

        <!-- Items -->
        <template #item-refNo="item">
          <div class="ref-no text-body-2 my-5">{{ item.refNo }}</div>
        </template>

        <template #item-date="item">
          <div class="text-greymain text-body-2 my-5">{{ item.date }}</div>
        </template>

        <template #item-supplier="item">
          <div class="d-flex align-center ga-2 my-5">
            <div class="supplier-avatar" :style="{ background: item.supplierBg }">
              <span class="avatar-initials">{{ item.supplierInitials }}</span>
            </div>
            <span class="text-greymain text-body-2">{{ item.supplier }}</span>
          </div>
        </template>

        <template #item-items="item">
          <div class="text-greymain text-body-2 my-5">{{ item.items }} items</div>
        </template>

        <template #item-grandTotal="item">
          <div class="text-greymain text-body-2 my-5 text-right font-weight-semibold">${{ item.grandTotal.toLocaleString() }}</div>
        </template>

        <template #item-paid="item">
          <div class="text-greenmain text-body-2 my-5 text-right">${{ item.paid.toLocaleString() }}</div>
        </template>

        <template #item-due="item">
          <div class="my-5 text-right">
            <span v-if="item.due > 0" class="due-badge">${{ item.due.toLocaleString() }}</span>
            <span v-else class="paid-badge">Paid</span>
          </div>
        </template>

        <template #item-status="item">
          <div class="my-5">
            <span :class="['status-badge', `status-badge--${item.status.toLowerCase()}`]">{{ item.status }}</span>
          </div>
        </template>

        <template #item-actions="item">
          <div class="d-flex align-center ga-1 my-5">
            <v-btn icon size="x-small" variant="text" class="view-icon-btn" title="View" @click="viewPurchase(item)">
              <i class="fas fa-eye"></i>
            </v-btn>
            <v-btn icon size="x-small" variant="text" class="edit-icon-btn" title="Edit" @click="editPurchase(item)">
              <i class="fas fa-pen-to-square"></i>
            </v-btn>
            <v-btn icon size="x-small" variant="text" class="delete-icon-btn" title="Delete" @click="confirmDelete(item)">
              <i class="fas fa-trash-can"></i>
            </v-btn>
          </div>
        </template>

      </EasyDataTable>
      
    </v-card>

    <!-- DELETE DIALOG -->
    <v-dialog v-model="showDeleteDialog" max-width="400">
      <v-card rounded="lg" class="pa-6">
        <div class="d-flex justify-space-between align-center mb-3">
          <div class="chart-title">Delete Purchase</div>
          <v-btn icon size="x-small" variant="text" @click="showDeleteDialog = false">
            <i class="fas fa-times"></i>
          </v-btn>
        </div>
        <div class="delete-icon-wrap mb-3">
          <i class="fas fa-triangle-exclamation" style="font-size: 2rem; color: #DC2626;"></i>
        </div>
        <div class="text-body-2 text-grey-darken-1 text-center mb-5" v-if="itemToDelete">
          Are you sure you want to delete purchase <strong>{{ itemToDelete.refNo }}</strong>?
          This action cannot be undone.
        </div>
        <div class="d-flex ga-2 justify-end">
          <v-btn variant="outlined" @click="showDeleteDialog = false">Cancel</v-btn>
          <v-btn class="delete-confirm-btn" @click="deletePurchase">Delete</v-btn>
        </div>
      </v-card>
    </v-dialog>

  </div>
</template>

<script setup>
document.title = 'Purchase Report';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      searchValue: '',
      selectedSupplier: 'All',
      supplierOptions: ['All', 'Tech Distributors Ltd', 'Global Supplies Co', 'Prime Wholesale', 'Metro Trading', 'Eastern Imports'],
      selectedStatus: 'All',
      statusOptions: ['All', 'Received', 'Ordered', 'Pending', 'Returned'],
      rowsPerPage: 10,
      selectedItems: [],
      showDeleteDialog: false,
      itemToDelete: null,
      dateError: '',
      dateFrom: '',
      dateTo: '',

      headers: [
        { text: 'Ref No',      value: 'refNo',      sortable: true },
        { text: 'Date',        value: 'date',       sortable: true },
        { text: 'Supplier',    value: 'supplier',   sortable: true },
        { text: 'Items',       value: 'items',      sortable: true, width: 80 },
        { text: 'Grand Total', value: 'grandTotal', sortable: true, width: 110 },
        { text: 'Paid',        value: 'paid',       sortable: true, width: 100 },
        { text: 'Due',         value: 'due',        sortable: true, width: 100 },
        { text: 'Status',      value: 'status',     sortable: true, width: 110 },
        { text: 'Actions',     value: 'actions',    sortable: false, width: 110 },
      ],

      purchases: [
        { refNo: 'PO-2025-001', date: '2025-01-05', supplier: 'Tech Distributors Ltd',  supplierInitials: 'TD', supplierBg: '#DBEAFE', items: 12, grandTotal: 8400,  paid: 8400,  due: 0,    status: 'Received' },
        { refNo: 'PO-2025-002', date: '2025-01-10', supplier: 'Global Supplies Co',      supplierInitials: 'GS', supplierBg: '#ECFDF5', items: 5,  grandTotal: 3200,  paid: 2000,  due: 1200, status: 'Received' },
        { refNo: 'PO-2025-003', date: '2025-01-15', supplier: 'Prime Wholesale',          supplierInitials: 'PW', supplierBg: '#FEF3C7', items: 8,  grandTotal: 5600,  paid: 5600,  due: 0,    status: 'Received' },
        { refNo: 'PO-2025-004', date: '2025-01-18', supplier: 'Metro Trading',            supplierInitials: 'MT', supplierBg: '#F3E8FF', items: 3,  grandTotal: 1800,  paid: 0,     due: 1800, status: 'Ordered' },
        { refNo: 'PO-2025-005', date: '2025-01-22', supplier: 'Eastern Imports',          supplierInitials: 'EI', supplierBg: '#FEE2E2', items: 15, grandTotal: 12000, paid: 6000,  due: 6000, status: 'Pending' },
        { refNo: 'PO-2025-006', date: '2025-02-03', supplier: 'Tech Distributors Ltd',   supplierInitials: 'TD', supplierBg: '#DBEAFE', items: 7,  grandTotal: 4900,  paid: 4900,  due: 0,    status: 'Received' },
        { refNo: 'PO-2025-007', date: '2025-02-08', supplier: 'Global Supplies Co',       supplierInitials: 'GS', supplierBg: '#ECFDF5', items: 4,  grandTotal: 2400,  paid: 2400,  due: 0,    status: 'Received' },
        { refNo: 'PO-2025-008', date: '2025-02-14', supplier: 'Prime Wholesale',           supplierInitials: 'PW', supplierBg: '#FEF3C7', items: 9,  grandTotal: 6300,  paid: 3150,  due: 3150, status: 'Pending' },
        { refNo: 'PO-2025-009', date: '2025-02-20', supplier: 'Metro Trading',             supplierInitials: 'MT', supplierBg: '#F3E8FF', items: 2,  grandTotal: 900,   paid: 900,   due: 0,    status: 'Returned' },
        { refNo: 'PO-2025-010', date: '2025-03-02', supplier: 'Eastern Imports',           supplierInitials: 'EI', supplierBg: '#FEE2E2', items: 20, grandTotal: 18000, paid: 18000, due: 0,    status: 'Received' },
        { refNo: 'PO-2025-011', date: '2025-03-09', supplier: 'Tech Distributors Ltd',    supplierInitials: 'TD', supplierBg: '#DBEAFE', items: 6,  grandTotal: 4200,  paid: 2100,  due: 2100, status: 'Ordered' },
        { refNo: 'PO-2025-012', date: '2025-03-15', supplier: 'Global Supplies Co',        supplierInitials: 'GS', supplierBg: '#ECFDF5', items: 11, grandTotal: 7700,  paid: 7700,  due: 0,    status: 'Received' },
      ],
    };
  },

  computed: {
    filteredPurchases() {
      return this.purchases.filter((p) => {
        const pDate = new Date(p.date);
        if (this.dateFrom && new Date(this.dateFrom) > pDate) return false;
        if (this.dateTo   && new Date(this.dateTo)   < pDate) return false;
        if (this.selectedSupplier && this.selectedSupplier !== 'All' && p.supplier !== this.selectedSupplier) return false;
        if (this.selectedStatus   && this.selectedStatus   !== 'All' && p.status   !== this.selectedStatus)   return false;
        return true;
      });
    },

    totalGrand() { return this.filteredPurchases.reduce((s, p) => s + p.grandTotal, 0); },
    totalPaid()  { return this.filteredPurchases.reduce((s, p) => s + p.paid, 0); },
    totalDue()   { return this.filteredPurchases.reduce((s, p) => s + p.due, 0); },

    summaryCards() {
      return [
        { key: 'total',    label: 'Total Purchases', value: `$${this.totalGrand.toLocaleString()}`, sub: `${this.filteredPurchases.length} orders`, icon: 'fa-cart-shopping', iconBg: '#1E3A5F', iconColor: '#fff', borderColor: '#93C5FD', bg: 'rgba(30, 58, 95, 0.08)' },
        { key: 'paid',     label: 'Total Paid',      value: `$${this.totalPaid.toLocaleString()}`,  sub: null, icon: 'fa-circle-check', iconBg: '#16A34A', iconColor: '#fff', borderColor: '#86EFAC', bg: 'rgba(22, 163, 74, 0.08)' },
        { key: 'due',      label: 'Total Due',       value: `$${this.totalDue.toLocaleString()}`,   sub: null, icon: 'fa-clock', iconBg: '#EA580C', iconColor: '#fff', borderColor: '#FDBA74', bg: 'rgba(234, 88, 12, 0.08)' },
        { key: 'returned', label: 'Returned',        value: this.filteredPurchases.filter(p => p.status === 'Returned').length, sub: null, icon: 'fa-rotate-left', iconBg: '#DC2626', iconColor: '#fff', borderColor: '#FCA5A5', bg: 'rgba(220, 38, 38, 0.08)' },
      ];
    },
  },

  methods: {
    toInputDate(d) {
      const date = d instanceof Date ? d : new Date(d);
      return date.toISOString().split('T')[0];
    },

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
      this.selectedSupplier = 'All';
      this.selectedStatus   = 'All';
      this.selectedItems    = [];
      this.dateFrom         = '';
      this.dateTo           = '';
      this.dateError        = '';
    },

    exportAs(type) { console.log('export', type); },

    viewPurchase(item)  { this.$router?.push?.(`/admin/purchase-order/${item.refNo}`); },
    editPurchase(item)  { this.$router?.push?.(`/admin/purchases?ref=${item.refNo}&mode=edit`); },

    confirmDelete(item) {
      this.itemToDelete    = item;
      this.showDeleteDialog = true;
    },
    deletePurchase() {
      if (this.itemToDelete) {
        this.purchases = this.purchases.filter(p => p.refNo !== this.itemToDelete.refNo);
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
.summary-label { font-size: 0.78rem; color: #6B7280; margin-bottom: 1px; }
.summary-value { font-size: 1rem; font-weight: 700; color: #111827; }
.summary-sub   { font-size: 0.72rem; color: #9CA3AF; }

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
.status-badge--ordered  { background: #EFF6FF; color: #1D4ED8; border: 1px solid #93C5FD; }
.status-badge--pending  { background: #FFF7ED; color: #EA580C; border: 1px solid #FDBA74; }
.status-badge--returned { background: #FEF2F2; color: #DC2626; border: 1px solid #FCA5A5; }

/* Due / Paid badges */
.due-badge  { display: inline-block; background: #FEF2F2; color: #DC2626; font-size: 0.78rem; font-weight: 600; padding: 2px 9px; border-radius: 20px; border: 1px solid #FECACA; }
.paid-badge { display: inline-block; background: #ECFDF5; color: #16A34A; font-size: 0.78rem; font-weight: 600; padding: 2px 9px; border-radius: 20px; border: 1px solid #86EFAC; }

/* Totals footer */
.totals-row {
  display: flex;
  justify-content: flex-end;
  gap: 32px;
  padding: 14px 8px 4px;
  border-top: 1px solid #E5E7EB;
}
.totals-item { display: flex; flex-direction: column; align-items: flex-end; }
.totals-label { font-size: 0.75rem; color: #9CA3AF; margin-bottom: 2px; }
.totals-value { font-size: 1rem; font-weight: 700; color: #111827; }
.totals-value.text-green { color: #16A34A; }
.totals-value.text-red   { color: #DC2626; }
.text-greenmain { color: #16A34A; }

/* Action buttons */
.view-icon-btn   { color: #1D4ED8 !important; }
.view-icon-btn:hover   { background: #EFF6FF !important; }
.edit-icon-btn   { color: #F97316 !important; }
.edit-icon-btn:hover   { background: #FFF7ED !important; }
.delete-icon-btn { color: #DC2626 !important; }
.delete-icon-btn:hover { background: #FEF2F2 !important; }

/* Delete dialog */
.delete-icon-wrap { display: flex; justify-content: center; }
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