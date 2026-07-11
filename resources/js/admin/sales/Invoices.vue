<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Balance Sheet</h1>
        <div class="page-sub">View Your Balance Sheet</div>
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
        <v-col cols="12" md="2" offset-md="2">
          <v-select
            v-model="selectedCustomer"
            :items="customerOptions"
            label="Customer"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="12" md="2">
          <v-select
            v-model="selectedStatus"
            :items="statusOptions"
            label="Status"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="12" md="2">
          <v-select
            v-model="sortBy"
            :items="sortOptions"
            label="Sort By"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
      </v-row>
    </v-card>

    <!-- INVOICE TABLE -->
    <v-card class="pa-4" variant="elevated" rounded="lg">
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
        <!-- Header slots -->
        <template #header-invoiceNo="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-customer="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-dueDate="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-amount="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-paid="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-amountDue="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-status="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-actions="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>

        <!-- Item slots -->
        <template #item-invoiceNo="item">
          <div class="invoice-name my-5">{{ item.invoiceNo }}</div>
        </template>

        <template #item-customer="item">
          <div class="d-flex align-center ga-3 my-5">
            <v-avatar size="36">
              <v-img :src="item.customerAvatar" :alt="item.customer" cover></v-img>
            </v-avatar>
            <div class="text-greymain text-body-2 font-weight-medium">{{ item.customer }}</div>
          </div>
        </template>

        <template #item-dueDate="item">
          <div class="text-greymain text-body-2 my-5">{{ item.dueDate }}</div>
        </template>

        <template #item-amount="item">
          <div class="text-greymain text-body-2 my-5">${{ item.amount.toFixed(0) }}</div>
        </template>

        <template #item-paid="item">
          <div class="text-greymain text-body-2 my-5">${{ item.paid.toFixed(2) }}</div>
        </template>

        <template #item-amountDue="item">
          <div class="text-greymain text-body-2 my-5">${{ item.amountDue.toFixed(2) }}</div>
        </template>

        <template #item-status="item">
          <div class="my-5">
            <span class="status-chip" :class="statusClass(item.status)">
              <i class="fas fa-circle status-dot"></i> {{ item.status }}
            </span>
          </div>
        </template>

        <template #item-actions="item">
          <div class="d-flex align-center ga-1 my-5">
            <v-btn
              icon
              size="x-small"
              variant="outlined"
              class="view-icon-btn"
              title="View invoice"
              @click="viewInvoice(item)"
            >
              <i class="fas fa-eye"></i>
            </v-btn>
          </div>
        </template>

      </EasyDataTable>
    </v-card>

    <!-- INVOICE DETAILS PREVIEW MODAL -->
    <v-dialog v-model="previewDialog.show" max-width="1000" scrollable>
      <v-card rounded="lg" v-if="previewDialog.invoice">
        <v-card-title class="d-flex justify-space-between align-center px-6 pb-2">
          <div class="dialog-title">Invoice Details</div>
          <div class="d-flex ga-2 align-center">
            <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="exportAs('pdf')">
              <img src="/images/icons/pdf.svg" width="22" height="22" />
            </v-btn>
            <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="printInvoice">
              <i class="fas fa-print"></i>
            </v-btn>
            <v-btn icon size="x-small" class="close-btn" @click="closePreview">
              <i class="fas fa-times"></i>
            </v-btn>
          </div>
        </v-card-title>

        <v-card-text class="preview-scroll px-6">
        <v-card variant="outlined" class="pa-6" rounded="lg">

          <!-- TOP: LOGO + INVOICE META -->
          <div class="d-flex justify-space-between align-start mb-4">
            <div>
              <img src="/images/logo.png" alt="Company Logo" class="brand-logo-img" />
              <div class="text-body-2 text-greymain mt-2">{{ previewDialog.invoice.companyAddress }}</div>
            </div>
            <div class="text-right">
              <div class="text-body-1">
                Invoice No <span class="invoice-no">#{{ previewDialog.invoice.invoiceNo }}</span>
              </div>
              <div class="text-body-2 text-greymain mt-1">Created Date : <strong class="text-navy">{{ previewDialog.invoice.createdDate }}</strong></div>
              <div class="text-body-2 text-greymain">Due Date : <strong class="text-navy">{{ previewDialog.invoice.dueDate }}</strong></div>
            </div>
          </div>

          <v-divider class="my-4"></v-divider>

          <!-- FROM / TO / PAYMENT STATUS -->
          <v-row class="mb-4">
            <v-col cols="12" md="5">
              <div class="field-label">From</div>
              <div class="party-name">{{ previewDialog.invoice.from.name }}</div>
              <div class="text-body-2 text-greymain">{{ previewDialog.invoice.from.address }}</div>
              <div class="text-body-2 text-greymain">Email : {{ previewDialog.invoice.from.email }}</div>
              <div class="text-body-2 text-greymain">Phone : {{ previewDialog.invoice.from.phone }}</div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="field-label">To</div>
              <div class="party-name">{{ previewDialog.invoice.to.name }}</div>
              <div class="text-body-2 text-greymain">{{ previewDialog.invoice.to.address }}</div>
              <div class="text-body-2 text-greymain">Email : {{ previewDialog.invoice.to.email }}</div>
              <div class="text-body-2 text-greymain">Phone : {{ previewDialog.invoice.to.phone }}</div>
            </v-col>
            <v-col cols="12" md="3" class="text-center">
              <div class="field-label">Payment Status</div>
              <span class="status-chip" :class="statusClass(previewDialog.invoice.status)">
                <i class="fas fa-circle status-dot"></i> {{ previewDialog.invoice.status }}
              </span>
              <div class="qr-wrap mx-auto mt-3">
                <!-- Replace with a real QR component, e.g. qrcode.vue, encoding invoice.invoiceNo -->
                <i class="fas fa-qrcode"></i>
              </div>
            </v-col>
          </v-row>

          <div class="text-body-2 mb-3">
            Invoice For : <span class="text-navy font-weight-medium">{{ previewDialog.invoice.invoiceFor }}</span>
          </div>

          <!-- JOB DESCRIPTION TABLE -->
          <v-table class="job-table mb-4">
            <thead>
              <tr>
                <th class="text-left text-greyheader">Job Description</th>
                <th class="text-right text-greyheader">Qty</th>
                <th class="text-right text-greyheader">Cost</th>
                <th class="text-right text-greyheader">Discount</th>
                <th class="text-right text-greyheader">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="job in previewDialog.invoice.jobs" :key="job.id">
                <td class="font-weight-medium text-navy">{{ job.description }}</td>
                <td class="text-right">{{ job.qty }}</td>
                <td class="text-right">${{ job.cost.toFixed(0) }}</td>
                <td class="text-right">${{ job.discount.toFixed(0) }}</td>
                <td class="text-right">${{ job.total.toFixed(0) }}</td>
              </tr>
            </tbody>
          </v-table>

          <!-- TOTALS -->
          <div class="d-flex justify-end mb-4">
            <div class="totals-box">
              <div class="d-flex justify-space-between text-body-2 text-greymain mb-1">
                <span>Sub Total</span><span>${{ previewDialog.invoice.subTotal.toFixed(0) }}</span>
              </div>
              <div class="d-flex justify-space-between text-body-2 text-greymain mb-1">
                <span>Discount ({{ previewDialog.invoice.discountPct }}%)</span><span>${{ previewDialog.invoice.discount.toFixed(0) }}</span>
              </div>
              <div class="d-flex justify-space-between text-body-2 text-greymain mb-1">
                <span>VAT ({{ previewDialog.invoice.vatPct }}%)</span><span>${{ previewDialog.invoice.vat.toFixed(0) }}</span>
              </div>
              <v-divider class="my-2"></v-divider>
              <div class="d-flex justify-space-between total-amount">
                <span>Total Amount</span><span>${{ previewDialog.invoice.totalAmount.toFixed(0) }}</span>
              </div>
              <div class="text-caption text-greymain mt-1">Amount in Words : {{ previewDialog.invoice.amountInWords }}</div>
            </div>
          </div>

          <v-divider class="my-4"></v-divider>

          <!-- TERMS / NOTES / SIGNATURE -->
          <v-row class="mb-4">
            <v-col cols="12" md="8">
              <div class="field-label">Terms and Conditions</div>
              <div class="text-body-2 text-greymain mb-3">{{ previewDialog.invoice.terms }}</div>
              <div class="field-label">Notes</div>
              <div class="text-body-2 text-greymain">{{ previewDialog.invoice.notes }}</div>
            </v-col>
            <v-col cols="12" md="4" class="text-center">
              <div class="signature">{{ previewDialog.invoice.signatureName }}</div>
              <div class="text-body-2 font-weight-medium mt-1">{{ previewDialog.invoice.signatoryName }}</div>
              <div class="text-body-2 text-greymain">{{ previewDialog.invoice.signatoryTitle }}</div>
            </v-col>
          </v-row>

          <v-divider class="my-4"></v-divider>

          <!-- FOOTER: LOGO + BANK DETAILS -->
          <div class="text-center mb-4">
            <img src="/images/logo.png" alt="Company Logo" class="brand-logo-img mx-auto" />
            <div class="text-body-2 text-greymain mt-2">
              Payment Made Via bank transfer / Cheque in the name of {{ previewDialog.invoice.from.name }}
            </div>
            <div class="text-body-2 text-greymain">
              Bank Name : <strong class="text-navy">{{ previewDialog.invoice.bank.name }}</strong>
              &nbsp;&nbsp;Account Number : <strong class="text-navy">{{ previewDialog.invoice.bank.account }}</strong>
              &nbsp;&nbsp;IFSC : <strong class="text-navy">{{ previewDialog.invoice.bank.ifsc }}</strong>
            </div>
          </div>

        </v-card>
        </v-card-text>

        <!-- ACTIONS -->
        <v-card-actions class="d-flex ga-2 justify-center px-6 py-3">
          <v-btn class="print-btn" @click="printInvoice">
            <i class="fas fa-print mr-1"></i> Print Invoice
          </v-btn>
          <v-btn class="clone-btn" @click="cloneInvoice">
            <i class="fas fa-copy mr-1"></i> Clone Invoice
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </div>
</template>

<script setup>
document.title = 'Balance Sheet';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      searchValue: '',
      selectedCustomer: 'All',
      selectedStatus: 'All',
      sortBy: 'Last 7 Days',
      customerOptions: ['All', 'Carl Evans', 'Minerva Rameriz', 'Robert Lamon', 'Patricia Lewis', 'Mark Joslyn', 'Marsha Betts', 'Daniel Jude', 'Emma Bates', 'Richard Fralick', 'Michelle Robison'],
      statusOptions: ['All', 'Paid', 'Unpaid', 'Overdue'],
      sortOptions: ['Last 7 Days', 'Last 30 Days', 'This Month', 'This Year'],
      rowsPerPage: 10,
      selectedItems: [],

      headers: [
        { text: 'Invoice No',   value: 'invoiceNo',  sortable: true },
        { text: 'Customer',     value: 'customer',   sortable: true },
        { text: 'Due Date',     value: 'dueDate',     sortable: true },
        { text: 'Amount',       value: 'amount',      sortable: true },
        { text: 'Paid',         value: 'paid',         sortable: true },
        { text: 'Amount Due',   value: 'amountDue',    sortable: true },
        { text: 'Status',       value: 'status',       sortable: true, width: 120 },
        { text: '',             value: 'actions',      sortable: false, width: 70 },
      ],

      invoices: [
        { id: 1,  invoiceNo: 'INV001', customer: 'Carl Evans',        customerAvatar: '/images/avatars/carl-evans.jpg',        dueDate: '24 Dec 2024', amount: 1000, paid: 1000, amountDue: 0,    status: 'Paid' },
        { id: 2,  invoiceNo: 'INV002', customer: 'Minerva Rameriz',   customerAvatar: '/images/avatars/minerva-rameriz.jpg',   dueDate: '24 Dec 2024', amount: 1500, paid: 0,    amountDue: 1500, status: 'Unpaid' },
        { id: 3,  invoiceNo: 'INV003', customer: 'Robert Lamon',      customerAvatar: '/images/avatars/robert-lamon.jpg',      dueDate: '24 Dec 2024', amount: 1500, paid: 0,    amountDue: 1500, status: 'Unpaid' },
        { id: 4,  invoiceNo: 'INV004', customer: 'Patricia Lewis',    customerAvatar: '/images/avatars/patricia-lewis.jpg',    dueDate: '24 Dec 2024', amount: 2000, paid: 1000, amountDue: 1000, status: 'Overdue' },
        { id: 5,  invoiceNo: 'INV005', customer: 'Mark Joslyn',       customerAvatar: '/images/avatars/mark-joslyn.jpg',       dueDate: '24 Dec 2024', amount: 800,  paid: 800,  amountDue: 0,    status: 'Paid' },
        { id: 6,  invoiceNo: 'INV006', customer: 'Marsha Betts',      customerAvatar: '/images/avatars/marsha-betts.jpg',      dueDate: '24 Dec 2024', amount: 750,  paid: 0,    amountDue: 750,  status: 'Unpaid' },
        { id: 7,  invoiceNo: 'INV007', customer: 'Daniel Jude',       customerAvatar: '/images/avatars/daniel-jude.jpg',       dueDate: '24 Dec 2024', amount: 1300, paid: 1300, amountDue: 0,    status: 'Paid' },
        { id: 8,  invoiceNo: 'INV008', customer: 'Emma Bates',        customerAvatar: '/images/avatars/emma-bates.jpg',        dueDate: '24 Dec 2024', amount: 1100, paid: 1100, amountDue: 0,    status: 'Paid' },
        { id: 9,  invoiceNo: 'INV009', customer: 'Richard Fralick',   customerAvatar: '/images/avatars/richard-fralick.jpg',   dueDate: '24 Dec 2024', amount: 2300, paid: 2300, amountDue: 0,    status: 'Paid' },
        { id: 10, invoiceNo: 'INV010', customer: 'Michelle Robison',  customerAvatar: '/images/avatars/michelle-robison.jpg',  dueDate: '24 Dec 2024', amount: 1700, paid: 1700, amountDue: 0,    status: 'Paid' },
      ],

      // Preview modal state — holds the fully expanded invoice (job lines, totals, from/to, bank info)
      // for whichever row's eye icon was clicked.
      previewDialog: {
        show: false,
        invoice: null,
      },
    }
  },

  computed: {
    filteredInvoices() {
      return this.invoices.filter((inv) => {
        if (this.selectedCustomer && this.selectedCustomer !== 'All' && inv.customer !== this.selectedCustomer) return false;
        if (this.selectedStatus && this.selectedStatus !== 'All' && inv.status !== this.selectedStatus) return false;
        return true;
      });
    },
  },

  methods: {
    statusClass(status) {
      if (status === 'Paid') return 'status-paid';
      if (status === 'Overdue') return 'status-overdue';
      return 'status-unpaid';
    },

    refresh() {
      this.searchValue      = '';
      this.selectedCustomer = 'All';
      this.selectedStatus   = 'All';
      this.selectedItems    = [];
    },

    exportAs(type) {
      console.log('export', type);
    },

    viewInvoice(item) {
      // Replace with: const { data } = await fetch(`/api/invoices/${item.id}`); this.previewDialog.invoice = data;
      this.previewDialog.invoice = this.buildInvoiceDetails(item);
      this.previewDialog.show = true;
    },

    closePreview() {
      this.previewDialog.show = false;
      this.previewDialog.invoice = null;
    },

    printInvoice() {
      window.print();
    },

    cloneInvoice() {
      // Replace with: await fetch(`/api/invoices/${this.previewDialog.invoice.invoiceNo}/clone`, { method: 'POST' })
      console.log('clone invoice', this.previewDialog.invoice?.invoiceNo);
    },

    // Builds the full invoice detail payload for the modal from a table row.
    // Swap this out for a real API call keyed on item.id.
    buildInvoiceDetails(item) {
      const jobs = [
        { id: 1, description: 'UX Strategy',           qty: 1, cost: 500,  discount: 100, total: 500 },
        { id: 2, description: 'Design System',         qty: 1, cost: 5000, discount: 100, total: 5000 },
        { id: 3, description: 'Brand Guidelines',      qty: 1, cost: 5000, discount: 100, total: 5000 },
        { id: 4, description: 'Social Media Template', qty: 1, cost: 5000, discount: 100, total: 5000 },
      ];
      const subTotal = jobs.reduce((sum, j) => sum + j.total, 0);
      const discount = 400;
      const vatPct = 5;
      const vat = Math.round((subTotal - discount) * (vatPct / 100));
      const totalAmount = subTotal - discount + vat;

      return {
        invoiceNo: item.invoiceNo,
        companyAddress: '3099 Kennedy Court Framingham, MA 01702',
        createdDate: item.dueDate,
        dueDate: item.dueDate,
        status: item.status,
        invoiceFor: 'Design & development of Website',

        from: {
          name: 'Thomas Lawler',
          address: '2077 Chicago Avenue Orosi, CA 93647',
          email: 'Tarala2445@example.com',
          phone: '+1 987 654 3210',
        },
        to: {
          name: item.customer,
          address: '3103 Trainer Avenue Peoria, IL 61602',
          email: 'Sara_inc34@example.com',
          phone: '+1 987 471 6589',
        },

        jobs,
        subTotal,
        discountPct: 0,
        discount,
        vatPct,
        vat,
        totalAmount,
        amountInWords: 'Dollar Five thousand Seven Seventy Five',

        terms: 'Please pay within 15 days from the date of invoice, overdue interest @ 14% will be charged on delayed payments.',
        notes: 'Please quote invoice number when remitting funds.',

        signatureName: 'Muhamad Ali',
        signatoryName: 'Ted M. Davis',
        signatoryTitle: 'Assistant Manager',

        bank: {
          name: 'HDFC Bank',
          account: '45366287987',
          ifsc: 'HDFC0018159',
        },
      };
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

.invoice-name { color: #111827; font-weight: 600; }

.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}
.status-dot { font-size: 0.45rem; }

.status-paid    { background: #DCFCE7; color: #16A34A; }
.status-unpaid  { background: #FEE2E2; color: #EF4444; }
.status-overdue { background: #FEF3C7; color: #D97706; }

.view-icon-btn {
  border-color: #E5E7EB !important;
  color: #374151 !important;
}
.view-icon-btn:hover { background: #FFF7ED !important; border-color: #F97316 !important; color: #F97316 !important; }

/* --- Preview modal --- */
.dialog-title { font-size: 1.15rem; font-weight: 700; color: #111827; }

.preview-scroll {
  max-height: 65vh;
  overflow-y: auto;
  border-top: 1px solid #E5E7EB;
  border-bottom: 1px solid #E5E7EB;
}

.close-btn {
  background: #EF4444 !important;
  color: #fff !important;
  width: 26px !important;
  height: 26px !important;
}
.close-btn:hover { background: #DC2626 !important; }

.brand-logo-img { height: 34px; display: block; }

.invoice-no { color: #F97316; font-weight: 700; }
.text-navy  { color: #1E3A5F; }

.field-label {
  font-size: 0.82rem; font-weight: 600; color: #374151;
  margin-bottom: 6px; display: block;
}

.party-name { font-weight: 700; color: #111827; margin-bottom: 4px; }

.qr-wrap {
  width: 96px; height: 96px;
  display: flex; align-items: center; justify-content: center;
  border: 1px solid #E5E7EB; border-radius: 8px;
  font-size: 2.5rem; color: #111827;
}

.job-table :deep(th) { font-weight: 600; font-size: 0.82rem; }
.job-table :deep(td) { font-size: 0.88rem; padding-top: 12px; padding-bottom: 12px; }

.totals-box { width: 320px; }
.total-amount { font-weight: 700; font-size: 1rem; color: #111827; }

.signature { font-family: 'Brush Script MT', cursive; font-size: 1.8rem; color: #111827; }

.print-btn {
  background: #F97316 !important; color: #fff !important;
  font-weight: 600; height: 40px !important; text-transform: none;
  letter-spacing: 0; padding: 0 18px !important; border-radius: 8px !important;
}
.clone-btn {
  background: #1E3A5F !important; color: #fff !important;
  font-weight: 600; height: 40px !important; text-transform: none;
  letter-spacing: 0; padding: 0 18px !important; border-radius: 8px !important;
}
</style>