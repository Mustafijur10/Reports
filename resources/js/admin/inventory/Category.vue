<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Category</h1>
        <div class="page-sub">Manage your categories</div>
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
        <v-btn class="add-category-btn" @click="openAddCategory">
          <i class="fas fa-circle-plus mr-1"></i> Add Category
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
        <v-col cols="12" md="3" offset-md="3">
          <v-select
            v-model="selectedStatus"
            :items="statusOptions"
            label="Status"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
        </v-col>
      </v-row>
    </v-card>

    <!-- CATEGORY TABLE -->
    <v-card class="pa-4" variant="elevated" rounded="lg">
      <EasyDataTable
        v-model:items-selected="selectedItems"
        :headers="headers"
        :items="filteredCategories"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
        class="mt-2 border-0"
      >
        <!-- Header slots -->
        <template #header-name="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-slug="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-createdOn="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-status="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-actions="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>

        <!-- Item slots -->
        <template #item-name="item">
          <div class="category-name my-5">{{ item.name }}</div>
        </template>

        <template #item-slug="item">
          <div class="text-greymain text-body-2 my-5">{{ item.slug }}</div>
        </template>

        <template #item-createdOn="item">
          <div class="text-greymain text-body-2 my-5">{{ item.createdOn }}</div>
        </template>

        <template #item-status="item">
          <div class="my-5">
            <span class="status-chip" :class="item.status === 'Active' ? 'status-active' : 'status-inactive'">
              {{ item.status }}
            </span>
          </div>
        </template>

        <template #item-actions="item">
          <div class="d-flex align-center ga-1 my-5">
            <v-btn
              icon
              size="x-small"
              variant="outlined"
              class="edit-icon-btn"
              title="Edit category"
              @click="editCategory(item)"
            >
              <i class="fas fa-pen-to-square"></i>
            </v-btn>
            <v-btn
              icon
              size="x-small"
              variant="outlined"
              class="delete-icon-btn"
              title="Delete category"
              @click="confirmDelete(item)"
            >
              <i class="fas fa-trash"></i>
            </v-btn>
          </div>
        </template>

      </EasyDataTable>
    </v-card>

    <!-- ADD / EDIT CATEGORY DIALOG -->
    <v-dialog v-model="dialog.show" max-width="480" persistent>
      <v-card rounded="lg" class="pa-6">
        <div class="d-flex justify-space-between align-center mb-5">
          <div class="dialog-title">{{ dialog.isEdit ? 'Edit Category' : 'Add Category' }}</div>
          <v-btn icon size="x-small" class="close-btn" @click="closeDialog">
            <i class="fas fa-times"></i>
          </v-btn>
        </div>

        <v-form ref="formRef" v-model="formValid">
          <div class="field-label">Category <span class="req">*</span></div>
          <v-text-field
            v-model="dialog.form.name"
            variant="outlined"
            density="compact"
            hide-details="auto"
            :rules="[required]"
            class="mb-4"
            @input="autoSlug"
          ></v-text-field>

          <div class="field-label">Category Slug <span class="req">*</span></div>
          <v-text-field
            v-model="dialog.form.slug"
            variant="outlined"
            density="compact"
            hide-details="auto"
            :rules="[required]"
            class="mb-4"
          ></v-text-field>

          <div class="d-flex justify-space-between align-center mb-2">
            <div class="field-label mb-0">Status <span class="req">*</span></div>
            <v-switch
              v-model="dialog.form.active"
              color="#16A34A"
              hide-details
              density="compact"
              inset
            ></v-switch>
          </div>
        </v-form>

        <div class="d-flex ga-2 justify-end mt-4">
          <v-btn class="cancel-btn" @click="closeDialog">Cancel</v-btn>
          <v-btn class="submit-btn" @click="saveCategory">
            {{ dialog.isEdit ? 'Save Changes' : 'Add Category' }}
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
        <div class="dialog-title mb-2">Delete Category</div>
        <div class="text-body-2 text-grey mb-5">
          Are you sure you want to delete
          <strong>{{ deleteDialog.item?.name }}</strong>? This action cannot be undone.
        </div>
        <div class="d-flex ga-2 justify-center">
          <v-btn class="cancel-btn" @click="deleteDialog.show = false">Cancel</v-btn>
          <v-btn class="delete-confirm-btn" @click="deleteCategory">Delete</v-btn>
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
document.title = 'Category';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      searchValue: '',
      selectedStatus: 'All',
      statusOptions: ['All', 'Active', 'Inactive'],
      rowsPerPage: 10,
      selectedItems: [],
      formValid: false,

      headers: [
        { text: 'Category',      value: 'name',      sortable: true },
        { text: 'Category Slug', value: 'slug',      sortable: true },
        { text: 'Created On',    value: 'createdOn', sortable: true },
        { text: 'Status',        value: 'status',    sortable: true, width: 110 },
        { text: 'Actions',       value: 'actions',   sortable: false, width: 100 },
      ],

      categories: [
        { id: 1, name: 'Computers', slug: 'computers', createdOn: '24 Dec 2024', status: 'Active' },
        { id: 2, name: 'Electronics', slug: 'electronics', createdOn: '10 Dec 2024', status: 'Active' },
        { id: 3, name: 'Shoe', slug: 'shoe', createdOn: '27 Nov 2024', status: 'Active' },
        { id: 4, name: 'Cosmetics', slug: 'cosmetics', createdOn: '18 Nov 2024', status: 'Active' },
        { id: 5, name: 'Groceries', slug: 'groceries', createdOn: '06 Nov 2024', status: 'Active' },
        { id: 6, name: 'Furniture', slug: 'furniture', createdOn: '25 Oct 2024', status: 'Active' },
        { id: 7, name: 'Bags', slug: 'bags', createdOn: '14 Oct 2024', status: 'Active' },
        { id: 8, name: 'Phone', slug: 'phone', createdOn: '03 Oct 2024', status: 'Active' },
        { id: 9, name: 'Appliances', slug: 'appliances', createdOn: '20 Sep 2024', status: 'Active' },
        { id: 10, name: 'Clothing', slug: 'clothing', createdOn: '10 Sep 2024', status: 'Inactive' },
      ],

      dialog: {
        show: false,
        isEdit: false,
        editId: null,
        form: { name: '', slug: '', active: true },
      },

      deleteDialog: { show: false, item: null },
      snackbar: { show: false, color: 'success', msg: '', icon: 'fa-circle-check' },
    }
  },

  computed: {
    filteredCategories() {
      return this.categories.filter((c) => {
        if (this.selectedStatus && this.selectedStatus !== 'All' && c.status !== this.selectedStatus) return false;
        return true;
      });
    },
  },

  methods: {
    required: (v) => !!v || 'This field is required',

    refresh() {
      this.searchValue    = '';
      this.selectedStatus = 'All';
      this.selectedItems  = [];
    },
    exportAs(type) {
      console.log('export', type);
    },

    autoSlug() {
      this.dialog.form.slug = this.dialog.form.name
        .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    },

    openAddCategory() {
      this.dialog = {
        show: true,
        isEdit: false,
        editId: null,
        form: { name: '', slug: '', active: true },
      };
    },

    editCategory(item) {
      this.dialog = {
        show: true,
        isEdit: true,
        editId: item.id,
        form: { name: item.name, slug: item.slug, active: item.status === 'Active' },
      };
    },

    closeDialog() {
      this.dialog.show = false;
    },

    saveCategory() {
      if (!this.dialog.form.name.trim() || !this.dialog.form.slug.trim()) {
        this.showSnack('Please fill in all required fields', 'error', 'fa-circle-exclamation');
        return;
      }

      if (this.dialog.isEdit) {
        // Replace with: await fetch(`/api/categories/${this.dialog.editId}`, { method: 'PUT', body: JSON.stringify(this.dialog.form) })
        const cat = this.categories.find(c => c.id === this.dialog.editId);
        if (cat) {
          cat.name   = this.dialog.form.name;
          cat.slug   = this.dialog.form.slug;
          cat.status = this.dialog.form.active ? 'Active' : 'Inactive';
        }
        this.showSnack('Category updated successfully!', 'success', 'fa-circle-check');
      } else {
        // Replace with: await fetch('/api/categories', { method: 'POST', body: JSON.stringify(this.dialog.form) })
        this.categories.push({
          id: Date.now(),
          name: this.dialog.form.name,
          slug: this.dialog.form.slug,
          createdOn: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          status: this.dialog.form.active ? 'Active' : 'Inactive',
        });
        this.showSnack('Category added successfully!', 'success', 'fa-circle-check');
      }

      this.dialog.show = false;
    },

    confirmDelete(item) {
      this.deleteDialog = { show: true, item };
    },

    deleteCategory() {
      // Replace with: await fetch(`/api/categories/${this.deleteDialog.item.id}`, { method: 'DELETE' })
      this.categories = this.categories.filter(c => c.id !== this.deleteDialog.item.id);
      this.deleteDialog.show = false;
      this.showSnack('Category deleted', 'success', 'fa-circle-check');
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

.add-category-btn {
  background: #F97316 !important;
  color: #fff !important;
  font-weight: 600;
  height: 38px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 16px !important;
  border-radius: 8px !important;
}

.category-name { color: #111827; font-weight: 600; }

.status-chip {
  display: inline-block;
  padding: 3px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #fff;
}
.status-active   { background: #16A34A; }
.status-inactive { background: #9CA3AF; }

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
  background: #EF4444 !important; color: #fff !important;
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