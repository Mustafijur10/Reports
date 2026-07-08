
<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Invoice Report</h1>
        <div class="page-sub">Manage your invoice report</div>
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

    <!-- FILTERS -->
    <v-card class="pa-4 mb-4" variant="elevated" rounded="lg">
      <v-row dense align="end">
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
          <label class="filter-label">Customer</label>
          <v-select
            v-model="selectedCustomer"
            :items="customerOptions"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>

        <v-col cols="12" md="3">
          <label class="filter-label">Status</label>
          <v-select
            v-model="selectedStatus"
            :items="statusOptions"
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

    <!-- INVOICE TABLE -->
    <v-card class="pa-4" variant="elevated" rounded="lg">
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

      <EasyDataTable
        v-model:items-selected="selectedItems"
        :headers="headers"
        :items="filteredInvoices"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
        class="mt-2 border-0"
      >
        <template #header-invoiceId="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-customer="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-date="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-amount="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-paid="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-due="header"><div class="text-greyheader text-body-1 text-right">{{ header.text }}</div></template>
        <template #header-status="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>

        <template #item-invoiceId="item">
          <div class="ref-no text-body-2 my-5">{{ item.invoiceId }}</div>
        </template>

        <template #item-customer="item">
          <div class="d-flex align-center ga-2 my-5">
            <div class="customer-avatar" :style="{ background: item.customerBg }">
              <span class="avatar-initials">{{ item.customerInitials }}</span>
            </div>
            <span class="text-greymain text-body-2">{{ item.customer }}</span>
          </div>
        </template>

        <template #item-date="item">
          <div class="text-greymain text-body-2 my-5">{{ item.date }}</div>
        </template>

        <template #item-amount="item">
          <div class="text-greymain text-body-2 my-5 text-right font-weight-semibold">${{ item.amount.toLocaleString() }}</div>
        </template>

        <template #item-paid="item">
          <div class="text-greenmain text-body-2 my-5 text-right">${{ item.paid.toLocaleString() }}</div>
        </template>

        <template #item-due="item">
          <div class="text-greymain text-body-2 my-5 text-right">${{ item.due.toLocaleString() }}</div>
        </template>

        <template #item-status="item">
          <div class="my-5">
            <span :class="['status-pill', item.status === 'Paid' ? 'status-pill--paid' : 'status-pill--unpaid']">
              <i class="fas fa-circle status-pill-dot"></i>{{ item.status }}
            </span>
          </div>
        </template>

      </EasyDataTable>
    </v-card>

  </div>
</template>

<script setup>
document.title = 'Invoice Report';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      searchValue: '',
      dateRangeLabel: '06/27/2026 - 07/03/2026',
      selectedCustomer: 'All',
      customerOptions: ['All', 'Carl Evans', 'Minerva Rameriz', 'Robert Lamon', 'Patricia Lewis', 'Mark Joslyn', 'Marsha Betts', 'Daniel Jude', 'Emma Bates', 'Richard Fralick', 'Michelle Robison'],
      selectedStatus: 'All',
      statusOptions: ['All', 'Paid', 'Unpaid'],
      rowsPerPage: 10,
      selectedItems: [],

      headers: [
        { text: 'Invoice ID', value: 'invoiceId', sortable: true },
        { text: 'Customer',   value: 'customer',  sortable: true },
        { text: 'Date',       value: 'date',      sortable: true },
        { text: 'Amount',     value: 'amount',    sortable: true, width: 110 },
        { text: 'Paid',       value: 'paid',      sortable: true, width: 110 },
        { text: 'Due',        value: 'due',       sortable: true, width: 110 },
        { text: 'Status',     value: 'status',    sortable: true, width: 110 },
      ],

      invoices: [
        { invoiceId: 'INV001', customer: 'Carl Evans',       customerInitials: 'CE', customerBg: '#DBEAFE', date: '24 Dec 2024', amount: 500,  paid: 500,  due: 0,    status: 'Paid' },
        { invoiceId: 'INV002', customer: 'Minerva Rameriz',  customerInitials: 'MR', customerBg: '#ECFDF5', date: '10 Dec 2024', amount: 1500, paid: 1500, due: 0,    status: 'Paid' },
        { invoiceId: 'INV003', customer: 'Robert Lamon',     customerInitials: 'RL', customerBg: '#FEF3C7', date: '27 Nov 2024', amount: 600,  paid: 600,  due: 0,    status: 'Paid' },
        { invoiceId: 'INV004', customer: 'Patricia Lewis',   customerInitials: 'PL', customerBg: '#F3E8FF', date: '18 Nov 2024', amount: 1000, paid: 1000, due: 0,    status: 'Paid' },
        { invoiceId: 'INV005', customer: 'Mark Joslyn',      customerInitials: 'MJ', customerBg: '#FEE2E2', date: '06 Nov 2024', amount: 1200, paid: 1200, due: 0,    status: 'Paid' },
        { invoiceId: 'INV006', customer: 'Marsha Betts',     customerInitials: 'MB', customerBg: '#DBEAFE', date: '25 Oct 2024', amount: 800,  paid: 800,  due: 0,    status: 'Paid' },
        { invoiceId: 'INV007', customer: 'Daniel Jude',      customerInitials: 'DJ', customerBg: '#ECFDF5', date: '14 Oct 2024', amount: 2000, paid: 2000, due: 0,    status: 'Paid' },
        { invoiceId: 'INV008', customer: 'Emma Bates',       customerInitials: 'EB', customerBg: '#FEF3C7', date: '03 Oct 2024', amount: 100,  paid: 100,  due: 0,    status: 'Paid' },
        { invoiceId: 'INV009', customer: 'Richard Fralick',  customerInitials: 'RF', customerBg: '#F3E8FF', date: '20 Sep 2024', amount: 300,  paid: 300,  due: 0,    status: 'Paid' },
        { invoiceId: 'INV010', customer: 'Michelle Robison', customerInitials: 'MR', customerBg: '#FEE2E2', date: '10 Sep 2024', amount: 5000, paid: 0,    due: 5000, status: 'Unpaid' },
      ],
    };
  },

  computed: {
    filteredInvoices() {
      return this.invoices.filter((inv) => {
        if (this.selectedCustomer !== 'All' && inv.customer !== this.selectedCustomer) return false;
        if (this.selectedStatus !== 'All' && inv.status !== this.selectedStatus) return false;
        return true;
      });
    },

    totalAmount() { return this.filteredInvoices.reduce((s, i) => s + i.amount, 0); },
    totalPaid()   { return this.filteredInvoices.reduce((s, i) => s + i.paid, 0); },
    totalUnpaid() { return this.filteredInvoices.reduce((s, i) => s + i.due, 0); },
    totalOverdue() { return this.filteredInvoices.filter(i => i.status === 'Unpaid').reduce((s, i) => s + i.due, 0); },

    summaryCards() {
      return [
        { key: 'total',   label: 'Total Amount', value: `$${this.totalAmount.toLocaleString()}`, icon: 'fa-file-invoice-dollar', iconBg: '#16A34A', iconColor: '#fff', borderColor: '#86EFAC', bg: 'rgba(22, 163, 74, 0.08)' },
        { key: 'paid',    label: 'Total Paid',   value: `$${this.totalPaid.toLocaleString()}`,   icon: 'fa-circle-check',        iconBg: '#2563EB', iconColor: '#fff', borderColor: '#93C5FD', bg: 'rgba(37, 99, 235, 0.08)' },
        { key: 'unpaid',  label: 'Total Unpaid', value: `$${this.totalUnpaid.toLocaleString()}`, icon: 'fa-hourglass-half',      iconBg: '#EA580C', iconColor: '#fff', borderColor: '#FDBA74', bg: 'rgba(234, 88, 12, 0.08)' },
        { key: 'overdue', label: 'Overdue',      value: `$${this.totalOverdue.toLocaleString()}`,icon: 'fa-triangle-exclamation',iconBg: '#DC2626', iconColor: '#fff', borderColor: '#FCA5A5', bg: 'rgba(220, 38, 38, 0.08)' },
      ];
    },
  },

  methods: {
    refresh() {
      this.searchValue      = '';
      this.selectedCustomer = 'All';
      this.selectedStatus   = 'All';
      this.selectedItems    = [];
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

.ref-no { color: #111827; font-weight: 600; }

.customer-avatar {
  width: 28px; height: 28px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.avatar-initials { font-size: 0.65rem; font-weight: 700; color: #374151; }

.text-greenmain { color: #16A34A; }

/* Status pill (dot + label, matches reference) */
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
}
.status-pill-dot { font-size: 0.4rem; }
.status-pill--paid   { background: #16A34A; color: #fff; }
.status-pill--unpaid { background: #DC2626; color: #fff; }
</style>