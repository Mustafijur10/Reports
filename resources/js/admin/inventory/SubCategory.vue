<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-4">
      <div>
        <h1 class="page-title">Sub Category</h1>
        <div class="page-sub">Manage your sub categories</div>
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
        <v-btn class="add-subcategory-btn" @click="openAddSubCategory">
          <i class="fas fa-circle-plus mr-1"></i> Add Sub Category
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
            v-model="selectedCategory"
            :items="categoryOptions"
            label="Category"
            variant="outlined"
            density="compact"
            hide-details
          ></v-select>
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
      </v-row>
    </v-card>

    <!-- SUB CATEGORY TABLE -->
    <v-card class="pa-4" variant="elevated" rounded="lg">
      <EasyDataTable
        v-model:items-selected="selectedItems"
        :headers="headers"
        :items="filteredSubCategories"
        table-class-name="customize-table"
        buttons-pagination
        :rows-per-page="rowsPerPage"
        :rows-items="[10, 25, 50]"
        :search-value="searchValue"
        class="mt-2 border-0"
      >
        <!-- Header slots -->
        <template #header-image="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-name="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-category="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-code="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-description="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-status="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>
        <template #header-actions="header"><div class="text-greyheader text-body-1">{{ header.text }}</div></template>

        <!-- Item slots -->
        <template #item-image="item">
          <div class="subcat-thumb my-5">
            <img v-if="item.image" :src="item.image" width="36" height="36" style="object-fit:cover;border-radius:6px;" />
            <i v-else class="fas fa-image text-grey" style="font-size:14px;"></i>
          </div>
        </template>

        <template #item-name="item">
          <div class="subcat-name my-5">{{ item.name }}</div>
        </template>

        <template #item-category="item">
          <div class="text-greymain text-body-2 my-5">{{ item.category }}</div>
        </template>

        <template #item-code="item">
          <div class="text-greymain text-body-2 my-5">{{ item.code }}</div>
        </template>

        <template #item-description="item">
          <div class="text-greymain text-body-2 my-5">{{ item.description }}</div>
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
              title="Edit sub category"
              @click="editSubCategory(item)"
            >
              <i class="fas fa-pen-to-square"></i>
            </v-btn>
            <v-btn
              icon
              size="x-small"
              variant="outlined"
              class="delete-icon-btn"
              title="Delete sub category"
              @click="confirmDelete(item)"
            >
              <i class="fas fa-trash"></i>
            </v-btn>
          </div>
        </template>

      </EasyDataTable>
    </v-card>

    <!-- ADD / EDIT SUB CATEGORY DIALOG -->
    <v-dialog v-model="dialog.show" max-width="520" persistent>
      <v-card rounded="lg" class="pa-6">
        <div class="d-flex justify-space-between align-center mb-5">
          <div class="dialog-title">{{ dialog.isEdit ? 'Edit Sub Category' : 'Add Sub Category' }}</div>
          <v-btn icon size="x-small" class="close-btn" @click="closeDialog">
            <i class="fas fa-times"></i>
          </v-btn>
        </div>

        <v-form ref="formRef" v-model="formValid">

          <!-- IMAGE UPLOAD -->
          <div class="d-flex ga-4 align-start mb-5">
            <div class="image-drop-zone" @click="$refs.imageInput.click()">
              <template v-if="!dialog.form.imagePreview">
                <i class="fas fa-circle-plus" style="font-size:1.3rem; color:#9CA3AF;"></i>
                <div class="mt-1 text-body-2" style="color:#6B7280;">Add Image</div>
              </template>
              <img v-else :src="dialog.form.imagePreview" class="image-preview" />
            </div>
            <div>
              <input ref="imageInput" type="file" accept="image/jpeg,image/png" hidden @change="onImageSelect" />
              <v-btn class="upload-btn mb-1" @click="$refs.imageInput.click()">Upload Image</v-btn>
              <div class="upload-hint">JPEG, PNG up to 2 MB</div>
            </div>
          </div>

          <div class="field-label">Category <span class="req">*</span></div>
          <v-select
            v-model="dialog.form.category"
            :items="categorySelectOptions"
            variant="outlined"
            density="compact"
            hide-details="auto"
            placeholder="Select"
            :rules="[required]"
            class="mb-4"
          ></v-select>

          <div class="field-label">Sub Category <span class="req">*</span></div>
          <v-text-field
            v-model="dialog.form.name"
            variant="outlined"
            density="compact"
            hide-details="auto"
            :rules="[required]"
            class="mb-4"
          ></v-text-field>

          <div class="field-label">Category Code <span class="req">*</span></div>
          <v-text-field
            v-model="dialog.form.code"
            variant="outlined"
            density="compact"
            hide-details="auto"
            :rules="[required]"
            class="mb-4"
          ></v-text-field>

          <div class="field-label">Description <span class="req">*</span></div>
          <v-textarea
            v-model="dialog.form.description"
            variant="outlined"
            density="compact"
            rows="3"
            hide-details="auto"
            :rules="[required]"
            class="mb-4"
          ></v-textarea>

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
          <v-btn class="submit-btn" @click="saveSubCategory">
            {{ dialog.isEdit ? 'Save Changes' : 'Add Sub Category' }}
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
        <div class="dialog-title mb-2">Delete Sub Category</div>
        <div class="text-body-2 text-grey mb-5">
          Are you sure you want to delete
          <strong>{{ deleteDialog.item?.name }}</strong>? This action cannot be undone.
        </div>
        <div class="d-flex ga-2 justify-center">
          <v-btn class="cancel-btn" @click="deleteDialog.show = false">Cancel</v-btn>
          <v-btn class="delete-confirm-btn" @click="deleteSubCategory">Delete</v-btn>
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
document.title = 'Sub Category';
</script>

<script>
export default {
  data() {
    return {
      collapsed: false,
      searchValue: '',
      selectedCategory: 'All',
      categoryOptions: ['All', 'Computers', 'Electronics', 'Shoe', 'Bags', 'Furniture'],
      categorySelectOptions: ['Computers', 'Electronics', 'Shoe', 'Bags', 'Furniture'],
      selectedStatus: 'All',
      statusOptions: ['All', 'Active', 'Inactive'],
      rowsPerPage: 10,
      selectedItems: [],
      formValid: false,

      headers: [
        { text: 'Image',        value: 'image',       sortable: false, width: 80 },
        { text: 'Sub Category', value: 'name',        sortable: true },
        { text: 'Category',     value: 'category',    sortable: true },
        { text: 'Category Code',value: 'code',        sortable: true },
        { text: 'Description',  value: 'description', sortable: false },
        { text: 'Status',       value: 'status',      sortable: true, width: 110 },
        { text: 'Actions',      value: 'actions',     sortable: false, width: 100 },
      ],

      subCategories: [
        { id: 1,  name: 'Laptop',    category: 'Computers',   code: 'CT001',  description: 'Efficient Productivity',  image: null, status: 'Active' },
        { id: 2,  name: 'Desktop',   category: 'Computers',   code: 'CT002',  description: 'Compact Design',          image: null, status: 'Active' },
        { id: 3,  name: 'Formals',   category: 'Shoe',        code: 'CT004',  description: 'Stylish Comfort',         image: null, status: 'Active' },
        { id: 4,  name: 'Wearables', category: 'Electronics', code: 'CT005',  description: 'Seamless Connectivity',   image: null, status: 'Active' },
        { id: 5,  name: 'Speakers',  category: 'Electronics', code: 'CT006',  description: 'Reliable Sound',          image: null, status: 'Active' },
        { id: 6,  name: 'Handbags',  category: 'Bags',        code: 'CT007',  description: 'Compact Carry',           image: null, status: 'Active' },
        { id: 7,  name: 'Travel',    category: 'Bags',        code: 'CT008',  description: 'Travel Ready',            image: null, status: 'Active' },
        { id: 8,  name: 'Sofa',      category: 'Furniture',   code: 'CT009',  description: 'Cozy Comfort',            image: null, status: 'Active' },
        { id: 9,  name: 'Chair',     category: 'Furniture',   code: 'CT0010', description: 'Stylish Comfort',         image: null, status: 'Active' },
      ],

      dialog: {
        show: false,
        isEdit: false,
        editId: null,
        form: { category: null, name: '', code: '', description: '', active: true, image: null, imagePreview: null },
      },

      deleteDialog: { show: false, item: null },
      snackbar: { show: false, color: 'success', msg: '', icon: 'fa-circle-check' },
    }
  },

  computed: {
    filteredSubCategories() {
      return this.subCategories.filter((s) => {
        if (this.selectedCategory && this.selectedCategory !== 'All' && s.category !== this.selectedCategory) return false;
        if (this.selectedStatus   && this.selectedStatus   !== 'All' && s.status   !== this.selectedStatus)   return false;
        return true;
      });
    },
  },

  methods: {
    required: (v) => !!v || 'This field is required',

    refresh() {
      this.searchValue      = '';
      this.selectedCategory = 'All';
      this.selectedStatus   = 'All';
      this.selectedItems    = [];
    },
    exportAs(type) {
      console.log('export', type);
    },

    onImageSelect(e) {
      const file = e.target.files[0];
      if (!file) return;
      this.dialog.form.image        = file;
      this.dialog.form.imagePreview = URL.createObjectURL(file);
    },

    openAddSubCategory() {
      this.dialog = {
        show: true,
        isEdit: false,
        editId: null,
        form: { category: null, name: '', code: '', description: '', active: true, image: null, imagePreview: null },
      };
    },

    editSubCategory(item) {
      this.dialog = {
        show: true,
        isEdit: true,
        editId: item.id,
        form: {
          category: item.category,
          name: item.name,
          code: item.code,
          description: item.description,
          active: item.status === 'Active',
          image: null,
          imagePreview: item.image,
        },
      };
    },

    closeDialog() {
      this.dialog.show = false;
    },

    saveSubCategory() {
      const f = this.dialog.form;
      if (!f.category || !f.name.trim() || !f.code.trim() || !f.description.trim()) {
        this.showSnack('Please fill in all required fields', 'error', 'fa-circle-exclamation');
        return;
      }

      if (this.dialog.isEdit) {
        // Replace with: await fetch(`/api/sub-categories/${this.dialog.editId}`, { method: 'PUT', body: formData })
        const sub = this.subCategories.find(s => s.id === this.dialog.editId);
        if (sub) {
          sub.category    = f.category;
          sub.name        = f.name;
          sub.code        = f.code;
          sub.description = f.description;
          sub.status      = f.active ? 'Active' : 'Inactive';
          if (f.imagePreview) sub.image = f.imagePreview;
        }
        this.showSnack('Sub category updated successfully!', 'success', 'fa-circle-check');
      } else {
        // Replace with: await fetch('/api/sub-categories', { method: 'POST', body: formData })
        this.subCategories.push({
          id: Date.now(),
          category: f.category,
          name: f.name,
          code: f.code,
          description: f.description,
          image: f.imagePreview,
          status: f.active ? 'Active' : 'Inactive',
        });
        this.showSnack('Sub category added successfully!', 'success', 'fa-circle-check');
      }

      this.dialog.show = false;
    },

    confirmDelete(item) {
      this.deleteDialog = { show: true, item };
    },

    deleteSubCategory() {
      // Replace with: await fetch(`/api/sub-categories/${this.deleteDialog.item.id}`, { method: 'DELETE' })
      this.subCategories = this.subCategories.filter(s => s.id !== this.deleteDialog.item.id);
      this.deleteDialog.show = false;
      this.showSnack('Sub category deleted', 'success', 'fa-circle-check');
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

.add-subcategory-btn {
  background: #F97316 !important;
  color: #fff !important;
  font-weight: 600;
  height: 38px !important;
  text-transform: none;
  letter-spacing: 0;
  padding: 0 16px !important;
  border-radius: 8px !important;
}

.subcat-thumb {
  width: 36px; height: 36px; border-radius: 6px;
  background: #F3F4F6; display: flex; align-items: center; justify-content: center;
  overflow: hidden;
}
.subcat-name { color: #111827; font-weight: 600; }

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

.image-drop-zone {
  width: 100px; height: 100px;
  border: 2px dashed #E5E7EB; border-radius: 10px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  cursor: pointer; flex-shrink: 0; background: #FAFAFA; overflow: hidden;
  transition: border-color .2s, background .2s;
}
.image-drop-zone:hover { border-color: #F97316; background: #FFF7ED; }
.image-preview { width: 100%; height: 100%; object-fit: cover; }

.upload-btn {
  background: #F97316 !important; color: #fff !important;
  font-weight: 600; height: 40px !important; text-transform: none;
  letter-spacing: 0; padding: 0 18px !important; border-radius: 8px !important;
}
.upload-hint { font-size: 0.75rem; color: #9CA3AF; margin-top: 6px; }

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