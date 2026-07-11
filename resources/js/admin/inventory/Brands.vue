<template>
  <div class="brand-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Brand</h1>
        <div class="page-sub">Manage your brands</div>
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
        <v-btn class="add-brand-btn" @click="openAddBrand">
          <i class="fas fa-circle-plus mr-1"></i> Add Brand
        </v-btn>
      </div>
    </div>

    <!-- FILTERS -->
    <v-card class="pa-4 mb-4" variant="elevated" rounded="lg">
      <v-row dense align="end">
        <v-col cols="12" md="6">
          <v-text-field
            v-model="searchValue"
            variant="outlined"
            density="compact"
            hide-details
            placeholder="Search"
            prepend-inner-icon="mdi-magnify"
          ></v-text-field>
        </v-col>
        <v-col cols="12" md="3">
          <v-select
            v-model="selectedStatus"
            :items="statusOptions"
            label="Status"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
        <v-col cols="12" md="3">
          <v-select
            v-model="selectedSort"
            :items="sortOptions"
            label="Sort By"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
      </v-row>
    </v-card>

    <!-- BRAND TABLE -->
    <v-card v-show="!collapsed" class="pa-4" variant="elevated" rounded="lg">
      <EasyDataTable
        v-model:items-selected="selectedItems"
        :headers="headers"
        :items="filteredBrands"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
        class="mt-2 border-0"
      >
        <!-- Header slots -->
        <template #header-name="header">
          <div class="text-greyheader text-body-1">{{ header.text }}</div>
        </template>
        <template #header-createdDate="header">
          <div class="text-greyheader text-body-1">{{ header.text }}</div>
        </template>
        <template #header-status="header">
          <div class="text-greyheader text-body-1">{{ header.text }}</div>
        </template>
        <template #header-actions="header">
          <div class="text-greyheader text-body-1">{{ header.text }}</div>
        </template>

        <!-- Brand name + logo -->
        <template #item-name="item">
          <div class="d-flex align-center ga-3 my-4">
            <div
              class="brand-logo-box"
              :style="{ background: item.logoBg, color: item.logoColor }"
            >
              <img
                v-if="item.logo"
                :src="item.logo"
                :alt="item.name"
                class="brand-logo-img"
                @error="item.logo = null"
              />
              <span v-else class="brand-abbr">{{ item.abbr }}</span>
            </div>
            <span class="brand-name">{{ item.name }}</span>
          </div>
        </template>

        <!-- Created date -->
        <template #item-createdDate="item">
          <div class="text-greymain text-body-2 my-4">{{ item.createdDate }}</div>
        </template>

        <!-- Status badge -->
        <template #item-status="item">
          <div class="my-4">
            <span
              class="status-chip"
              :class="item.status === 'Active' ? 'status-active' : 'status-inactive'"
            >
              <span class="status-dot"></span>{{ item.status }}
            </span>
          </div>
        </template>

        <!-- Actions -->
        <template #item-actions="item">
          <div class="d-flex align-center ga-1 my-4">
            <v-btn
              icon
              size="x-small"
              variant="outlined"
              class="edit-icon-btn"
              title="Edit brand"
              @click="editBrand(item)"
            >
              <i class="fas fa-pen-to-square"></i>
            </v-btn>
            <v-btn
              icon
              size="x-small"
              variant="outlined"
              class="delete-icon-btn"
              title="Delete brand"
              @click="confirmDelete(item)"
            >
              <i class="fas fa-trash"></i>
            </v-btn>
          </div>
        </template>

      </EasyDataTable>
    </v-card>

    <!-- ADD / EDIT BRAND DIALOG -->
    <v-dialog v-model="dialog.show" max-width="520" persistent>
      <v-card rounded="lg" class="brand-dialog-card">

        <div class="d-flex justify-space-between align-center dialog-header">
          <div class="dialog-title">{{ dialog.isEdit ? 'Edit Brand' : 'Add Brand' }}</div>
          <v-btn icon size="x-small" class="close-btn" @click="closeDialog">
            <i class="fas fa-times"></i>
          </v-btn>
        </div>

        <div class="dialog-body">
          <!-- Image upload -->
          <div class="d-flex align-center ga-4 mb-6 flex-wrap">
            <div class="image-upload-box" @click="triggerFileInput">
              <img
                v-if="dialog.form.imagePreview"
                :src="dialog.form.imagePreview"
                class="preview-img"
                alt="Brand preview"
              />
              <template v-else>
                <i class="fas fa-circle-plus upload-plus-icon"></i>
                <span class="upload-label">Add Image</span>
              </template>
            </div>
            <div>
              <v-btn class="upload-image-btn" elevation="0" @click="triggerFileInput">
                Upload Image
              </v-btn>
              <div class="upload-hint">JPEG, PNG up to 2 MB</div>
              <input
                ref="fileInput"
                type="file"
                accept="image/jpeg,image/png"
                class="d-none"
                @change="handleFileChange"
              />
            </div>
          </div>

          <!-- Brand name field -->
          <v-form ref="formRef" v-model="formValid">
            <div class="field-label">Brand <span class="req">*</span></div>
            <v-text-field
              v-model="dialog.form.name"
              variant="outlined"
              density="compact"
              hide-details="auto"
              :rules="[required]"
              placeholder="Enter brand name"
              class="mb-4"
            ></v-text-field>

            <!-- Status toggle -->
            <div class="d-flex justify-space-between align-center">
              <div class="field-label mb-0">Status</div>
              <v-switch
                v-model="dialog.form.active"
                color="#16A34A"
                hide-details
                density="compact"
                inset
              ></v-switch>
            </div>
          </v-form>
        </div>

        <div class="d-flex ga-2 justify-end dialog-footer">
          <v-btn class="cancel-btn" @click="closeDialog">Cancel</v-btn>
          <v-btn class="submit-btn" @click="saveBrand">
            {{ dialog.isEdit ? 'Save Changes' : 'Add Brand' }}
          </v-btn>
        </div>

      </v-card>
    </v-dialog>

    <!-- DELETE CONFIRM DIALOG -->
    <v-dialog v-model="deleteDialog.show" max-width="380">
      <v-card rounded="lg" class="pa-6 text-center">
        <div class="delete-icon-wrap mx-auto mb-3">
          <i class="fas fa-trash"></i>
        </div>
        <div class="dialog-title mb-2">Delete Brand</div>
        <div class="text-body-2 text-grey mb-5">
          Are you sure you want to delete
          <strong>{{ deleteDialog.item?.name }}</strong>? This action cannot be undone.
        </div>
        <div class="d-flex ga-2 justify-center">
          <v-btn class="cancel-btn" @click="deleteDialog.show = false">Cancel</v-btn>
          <v-btn class="delete-confirm-btn" @click="deleteBrand">Delete</v-btn>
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
document.title = 'Brand';
</script>

<script>
const LOGO_COLORS = [
  { bg: '#e8f0fe', color: '#1d4ed8' },
  { bg: '#fee2e2', color: '#dc2626' },
  { bg: '#f3f4f6', color: '#374151' },
  { bg: '#fff7ed', color: '#c2410c' },
  { bg: '#f0fdf4', color: '#15803d' },
  { bg: '#e0f2fe', color: '#0369a1' },
  { bg: '#ede9fe', color: '#7c3aed' },
  { bg: '#fce7f3', color: '#be185d' },
];

function makeAbbr(name) {
  return name.trim().slice(0, 3).toUpperCase();
}

function pickColor(index) {
  return LOGO_COLORS[index % LOGO_COLORS.length];
}

export default {
  name: 'BrandList',

  data() {
    return {
      collapsed: false,
      searchValue: '',
      selectedStatus: 'All',
      selectedSort: 'Latest',
      statusOptions: ['All', 'Active', 'Inactive'],
      sortOptions: ['Latest', 'Oldest', 'A-Z', 'Z-A'],
      rowsPerPage: 10,
      selectedItems: [],
      formValid: false,

      headers: [
        { text: 'Brand',        value: 'name',        sortable: true  },
        { text: 'Created Date', value: 'createdDate', sortable: true  },
        { text: 'Status',       value: 'status',      sortable: true, width: 130 },
        { text: 'Actions',      value: 'actions',     sortable: false, width: 100 },
      ],

      brands: [
        {
          id: 1,  name: 'Lenovo',         abbr: 'LEN', logo: null,
          logoBg: '#e8f0fe', logoColor: '#1d4ed8',
          createdDate: '24 Dec 2024', status: 'Active',
        },
        {
          id: 2,  name: 'Beats',          abbr: 'BEA', logo: null,
          logoBg: '#fee2e2', logoColor: '#dc2626',
          createdDate: '10 Dec 2024', status: 'Active',
        },
        {
          id: 3,  name: 'Nike',           abbr: 'NIK', logo: null,
          logoBg: '#f3f4f6', logoColor: '#374151',
          createdDate: '27 Nov 2024', status: 'Active',
        },
        {
          id: 4,  name: 'Apple',          abbr: 'APP', logo: null,
          logoBg: '#f3f4f6', logoColor: '#374151',
          createdDate: '18 Nov 2024', status: 'Active',
        },
        {
          id: 5,  name: 'Amazon',         abbr: 'AMZ', logo: null,
          logoBg: '#fff7ed', logoColor: '#c2410c',
          createdDate: '06 Nov 2024', status: 'Active',
        },
        {
          id: 6,  name: 'Woodmart',       abbr: 'WOO', logo: null,
          logoBg: '#f0fdf4', logoColor: '#15803d',
          createdDate: '25 Oct 2024', status: 'Active',
        },
        {
          id: 7,  name: 'Dior',           abbr: 'DIO', logo: null,
          logoBg: '#f3f4f6', logoColor: '#374151',
          createdDate: '14 Oct 2024', status: 'Active',
        },
        {
          id: 8,  name: 'Lava',           abbr: 'LAV', logo: null,
          logoBg: '#fee2e2', logoColor: '#dc2626',
          createdDate: '03 Oct 2024', status: 'Active',
        },
        {
          id: 9,  name: 'Nilkamal',       abbr: 'NIL', logo: null,
          logoBg: '#e0f2fe', logoColor: '#0369a1',
          createdDate: '20 Sep 2024', status: 'Active',
        },
        {
          id: 10, name: 'The North Face', abbr: 'TNF', logo: null,
          logoBg: '#f3f4f6', logoColor: '#374151',
          createdDate: '10 Sep 2024', status: 'Active',
        },
      ],

      dialog: {
        show: false,
        isEdit: false,
        editId: null,
        form: { name: '', active: true, image: null, imagePreview: null },
      },

      deleteDialog: { show: false, item: null },
      snackbar: { show: false, color: 'success', msg: '', icon: 'fa-circle-check' },
    };
  },

  computed: {
    filteredBrands() {
      let list = [...this.brands];

      if (this.selectedStatus && this.selectedStatus !== 'All') {
        list = list.filter(b => b.status === this.selectedStatus);
      }

      switch (this.selectedSort) {
        case 'A-Z':
          list.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'Z-A':
          list.sort((a, b) => b.name.localeCompare(a.name));
          break;
        case 'Oldest':
          list.sort((a, b) => new Date(a.createdDate) - new Date(b.createdDate));
          break;
        case 'Latest':
        default:
          list.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
          break;
      }

      return list;
    },
  },

  methods: {
    required: (v) => !!v || 'This field is required',

    refresh() {
      this.searchValue   = '';
      this.selectedStatus = 'All';
      this.selectedSort  = 'Latest';
      this.selectedItems = [];
    },

    exportAs(type) {
      // Replace with: generate PDF/XLS from this.filteredBrands
      console.log('export', type, this.filteredBrands);
    },

    // ── Add / Edit dialog ─────────────────────────
    openAddBrand() {
      this.dialog = {
        show: true,
        isEdit: false,
        editId: null,
        form: { name: '', active: true, image: null, imagePreview: null },
      };
    },

    editBrand(item) {
      this.dialog = {
        show: true,
        isEdit: true,
        editId: item.id,
        form: {
          name: item.name,
          active: item.status === 'Active',
          image: null,
          imagePreview: item.logo || null,
        },
      };
    },

    closeDialog() {
      this.dialog.show = false;
    },

    triggerFileInput() {
      this.$refs.fileInput.click();
    },

    handleFileChange(e) {
      const file = e.target.files[0];
      if (!file) return;
      if (!['image/jpeg', 'image/png'].includes(file.type)) return;
      if (file.size > 2 * 1024 * 1024) return;
      this.dialog.form.image = file;
      this.dialog.form.imagePreview = URL.createObjectURL(file);
    },

    saveBrand() {
      if (!this.dialog.form.name.trim()) {
        this.showSnack('Please enter a brand name', 'error', 'fa-circle-exclamation');
        return;
      }

      if (this.dialog.isEdit) {
        // Replace with: await fetch(`/api/brands/${this.dialog.editId}`, { method: 'PUT', body: JSON.stringify(this.dialog.form) })
        const brand = this.brands.find(b => b.id === this.dialog.editId);
        if (brand) {
          brand.name   = this.dialog.form.name;
          brand.abbr   = makeAbbr(this.dialog.form.name);
          brand.status = this.dialog.form.active ? 'Active' : 'Inactive';
          if (this.dialog.form.imagePreview) brand.logo = this.dialog.form.imagePreview;
        }
        this.showSnack('Brand updated', 'success', 'fa-circle-check');
      } else {
        // Replace with: await fetch('/api/brands', { method: 'POST', body: JSON.stringify(this.dialog.form) })
        const colorIndex = this.brands.length % LOGO_COLORS.length;
        const { bg, color } = pickColor(colorIndex);
        this.brands.unshift({
          id: Date.now(),
          name: this.dialog.form.name,
          abbr: makeAbbr(this.dialog.form.name),
          logo: this.dialog.form.imagePreview || null,
          logoBg: bg,
          logoColor: color,
          createdDate: new Date().toLocaleDateString('en-GB', {
            day: '2-digit', month: 'short', year: 'numeric',
          }),
          status: this.dialog.form.active ? 'Active' : 'Inactive',
        });
        this.showSnack('Brand added', 'success', 'fa-circle-check');
      }

      this.dialog.show = false;
    },

    // ── Delete ────────────────────────────────────
    confirmDelete(item) {
      this.deleteDialog = { show: true, item };
    },

    deleteBrand() {
      // Replace with: await fetch(`/api/brands/${this.deleteDialog.item.id}`, { method: 'DELETE' })
      this.brands = this.brands.filter(b => b.id !== this.deleteDialog.item.id);
      this.deleteDialog.show = false;
      this.showSnack('Brand deleted', 'success', 'fa-circle-check');
    },

    showSnack(msg, color, icon) {
      this.snackbar = { show: true, msg, color, icon };
    },
  },
};
</script>

<style scoped>
.brand-page {
  background: #f9fafb;
  min-height: 100vh;
  font-family: 'Inter', 'Roboto', sans-serif;
}

/* ── Page header ───────────────────────────────── */
.page-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #111827;
  line-height: 1.3;
}
.page-sub {
  font-size: 0.82rem;
  color: #9ca3af;
  margin-top: 2px;
}

.header-icon-btn {
  border-color: #e5e7eb !important;
  color: #6b7280;
}

.add-brand-btn {
  background: #f97316 !important;
  color: #fff !important;
  font-weight: 600;
  height: 38px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 16px !important;
  border-radius: 8px !important;
}
.add-brand-btn:hover {
  background: #ea580c !important;
}

/* ── Brand logo box ────────────────────────────── */
.brand-logo-box {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}
.brand-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.brand-abbr {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.brand-name {
  font-weight: 600;
  color: #111827;
  font-size: 0.9rem;
}

/* ── Status badge ──────────────────────────────── */
.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
}
.status-active {
  background: #dcfce7;
  color: #16a34a;
}
.status-inactive {
  background: #fee2e2;
  color: #dc2626;
}
.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex-shrink: 0;
}

/* ── Action buttons ────────────────────────────── */
.edit-icon-btn {
  border-color: #e5e7eb !important;
  color: #374151 !important;
}
.edit-icon-btn:hover {
  background: #fff7ed !important;
  border-color: #f97316 !important;
  color: #f97316 !important;
}
.delete-icon-btn {
  border-color: #e5e7eb !important;
  color: #374151 !important;
}
.delete-icon-btn:hover {
  background: #fef2f2 !important;
  border-color: #ef4444 !important;
  color: #ef4444 !important;
}

/* ── Add / Edit dialog ─────────────────────────── */
.brand-dialog-card {
  overflow: hidden;
}
.dialog-header {
  padding: 18px 24px;
  border-bottom: 1px solid #f1f1f1;
}
.dialog-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #111827;
}
.close-btn {
  background: #ef4444 !important;
  color: #fff !important;
  width: 26px !important;
  height: 26px !important;
}
.close-btn:hover {
  background: #dc2626 !important;
}
.dialog-body {
  padding: 22px 24px 8px;
}
.dialog-footer {
  padding: 14px 24px 22px;
}

/* ── Image upload ──────────────────────────────── */
.image-upload-box {
  width: 96px;
  height: 96px;
  border: 2px dashed #d1d5db;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  overflow: hidden;
  background: #fafafa;
  transition: border-color 0.15s;
}
.image-upload-box:hover {
  border-color: #f97316;
}
.upload-plus-icon {
  font-size: 1.4rem;
  color: #9ca3af;
  margin-bottom: 4px;
}
.upload-label {
  font-size: 0.75rem;
  color: #6b7280;
}
.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.upload-image-btn {
  background: #f97316 !important;
  color: #fff !important;
  text-transform: none;
  font-weight: 600;
  border-radius: 8px;
  height: 36px !important;
}
.upload-image-btn:hover {
  background: #ea580c !important;
}
.upload-hint {
  font-size: 0.75rem;
  color: #9ca3af;
  margin-top: 6px;
}

/* ── Form fields ───────────────────────────────── */
.field-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
  display: block;
}
.req {
  color: #ef4444;
}

/* ── Dialog buttons ────────────────────────────── */
.cancel-btn {
  background: #1e3a5f !important;
  color: #fff !important;
  font-weight: 600;
  height: 40px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 18px !important;
  border-radius: 8px !important;
}
.submit-btn {
  background: #f97316 !important;
  color: #fff !important;
  font-weight: 600;
  height: 40px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 18px !important;
  border-radius: 8px !important;
}
.delete-confirm-btn {
  background: #ef4444 !important;
  color: #fff !important;
  font-weight: 600;
  height: 40px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 18px !important;
  border-radius: 8px !important;
}

/* ── Delete confirm icon ───────────────────────── */
.delete-icon-wrap {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #fef2f2;
  color: #ef4444;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
}
</style>