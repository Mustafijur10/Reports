<template>
  <div class="report-page">

    <!-- HEADER -->
    <div class="d-flex justify-space-between align-center mb-5">
      <div>
        <h1 class="page-title">{{ isEditMode ? 'Edit Product' : 'Create Product' }}</h1>
        <div class="page-sub">{{ isEditMode ? 'Update product details' : 'Create new product' }}</div>
      </div>
      <div class="d-flex ga-2 align-center">
        <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="resetForm">
          <i class="fas fa-rotate-right"></i>
        </v-btn>
        <v-btn icon variant="outlined" size="small" class="header-icon-btn" @click="collapsed = !collapsed">
          <i class="fas" :class="collapsed ? 'fa-chevron-down' : 'fa-chevron-up'"></i>
        </v-btn>
        <v-btn class="back-btn" @click="$router?.push?.('/admin/products')">
          <i class="fas fa-arrow-left mr-1"></i> Back to Product
        </v-btn>
      </div>
    </div>

    <v-form ref="formRef" v-model="formValid" @submit.prevent="submitForm">

      <!-- SECTION 1 — Product Information -->
      <v-card class="section-card mb-4" variant="elevated" rounded="lg">
        <div class="section-header" @click="section1Open = !section1Open">
          <div class="d-flex align-center ga-2">
            <div class="section-icon-wrap orange-icon">
              <i class="fas fa-circle-info"></i>
            </div>
            <span class="section-title">Product Information</span>
          </div>
          <i class="fas" :class="section1Open ? 'fa-chevron-up' : 'fa-chevron-down'" style="color:#9CA3AF;"></i>
        </div>

        <v-expand-transition>
          <div v-show="section1Open" class="section-body">
            <v-divider class="mb-5" />

            <v-row dense class="mb-3">
              <v-col cols="12" md="6">
                <div class="field-label">Store <span class="req">*</span></div>
                <v-select v-model="form.store" :items="storeOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
              </v-col>
              <v-col cols="12" md="6">
                <div class="field-label">Warehouse <span class="req">*</span></div>
                <v-select v-model="form.warehouse" :items="warehouseOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
              </v-col>
            </v-row>

            <v-row dense class="mb-3">
              <v-col cols="12" md="6">
                <div class="field-label">Product Name <span class="req">*</span></div>
                <v-text-field v-model="form.productName" variant="outlined" density="compact" hide-details="auto" :rules="[required]" @input="autoSlug"></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <div class="field-label">Slug <span class="req">*</span></div>
                <v-text-field v-model="form.slug" variant="outlined" density="compact" hide-details="auto" :rules="[required]"></v-text-field>
              </v-col>
            </v-row>

            <v-row dense class="mb-3">
              <v-col cols="12" md="6">
                <div class="field-label">SKU <span class="req">*</span></div>
                <div class="d-flex ga-2">
                  <v-text-field v-model="form.sku" variant="outlined" density="compact" hide-details="auto" :rules="[required]" style="flex:1;"></v-text-field>
                  <v-btn class="generate-btn" @click="generateSku">Generate</v-btn>
                </div>
              </v-col>
              <v-col cols="12" md="6">
                <div class="field-label">Selling Type <span class="req">*</span></div>
                <v-select v-model="form.sellingType" :items="sellingTypeOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
              </v-col>
            </v-row>

            <v-row dense class="mb-3">
              <v-col cols="12" md="6">
                <div class="d-flex justify-space-between align-center mb-1">
                  <div class="field-label mb-0">Category <span class="req">*</span></div>
                  <span class="add-new-link" @click="openAddDialog('category')">
                    <i class="fas fa-circle-plus" style="font-size:13px;"></i> Add New
                  </span>
                </div>
                <v-select v-model="form.category" :items="categoryOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
              </v-col>
              <v-col cols="12" md="6">
                <div class="field-label">Sub Category <span class="req">*</span></div>
                <v-select v-model="form.subCategory" :items="subCategoryOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
              </v-col>
            </v-row>

            <v-row dense class="mb-3">
              <v-col cols="12" md="6">
                <div class="d-flex justify-space-between align-center mb-1">
                  <div class="field-label mb-0">Brand <span class="req">*</span></div>
                  <span class="add-new-link" @click="openAddDialog('brand')">
                    <i class="fas fa-circle-plus" style="font-size:13px;"></i> Add New
                  </span>
                </div>
                <v-select v-model="form.brand" :items="brandOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
              </v-col>
              <v-col cols="12" md="6">
                <div class="field-label">Unit <span class="req">*</span></div>
                <v-select v-model="form.unit" :items="unitOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
              </v-col>
            </v-row>

            <v-row dense class="mb-3">
              <v-col cols="12" md="6">
                <div class="field-label">Barcode Symbology <span class="req">*</span></div>
                <v-select v-model="form.barcodeSymbology" :items="barcodeSymbologyOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
              </v-col>
              <v-col cols="12" md="6">
                <div class="field-label">Item Barcode <span class="req">*</span></div>
                <div class="d-flex ga-2">
                  <v-text-field v-model="form.itemBarcode" variant="outlined" density="compact" hide-details="auto" :rules="[required]" style="flex:1;"></v-text-field>
                  <v-btn class="generate-btn" @click="generateBarcode">Generate</v-btn>
                </div>
              </v-col>
            </v-row>

            <v-row dense class="mb-3">
              <v-col cols="12">
                <div class="field-label">Tags</div>
                <v-combobox v-model="form.tags" :items="[]" multiple chips closable-chips variant="outlined" density="compact" hide-details placeholder="Type and press Enter to add tags"></v-combobox>
              </v-col>
            </v-row>

            <v-row dense class="mb-1">
              <v-col cols="12">
                <div class="field-label">Description</div>
                <div class="editor-toolbar">
                  <select class="editor-select" v-model="descFormat">
                    <option>Normal</option>
                    <option>Heading 1</option>
                    <option>Heading 2</option>
                  </select>
                  <button type="button" class="editor-btn" @click="execCmd('bold')"><b>B</b></button>
                  <button type="button" class="editor-btn" @click="execCmd('italic')"><i>I</i></button>
                  <button type="button" class="editor-btn" @click="execCmd('underline')"><u>U</u></button>
                  <button type="button" class="editor-btn" title="Link"><i class="fas fa-link" style="font-size:12px;"></i></button>
                  <button type="button" class="editor-btn" @click="execCmd('insertOrderedList')"><i class="fas fa-list-ol" style="font-size:12px;"></i></button>
                  <button type="button" class="editor-btn" @click="execCmd('insertUnorderedList')"><i class="fas fa-list-ul" style="font-size:12px;"></i></button>
                  <button type="button" class="editor-btn" @click="execCmd('removeFormat')" title="Clear formatting"><i class="fas fa-text-slash" style="font-size:12px;"></i></button>
                </div>
                <div ref="descEditor" contenteditable="true" class="editor-body" @input="onDescInput"></div>
                <div class="editor-hint">Maximum 60 words</div>
              </v-col>
            </v-row>

            <v-row dense class="mt-3">
              <v-col cols="12">
                <div class="field-label">Product Images</div>
                <div class="image-upload-zone" @click="$refs.imageInput.click()" @dragover.prevent @drop.prevent="onImageDrop">
                  <input ref="imageInput" type="file" accept="image/*" multiple hidden @change="onImageSelect" />
                  <i class="fas fa-cloud-arrow-up" style="font-size:1.8rem; color:#F97316;"></i>
                  <div class="mt-2 text-body-2" style="color:#6B7280;">Click or drag images here to upload</div>
                  <div style="font-size:0.72rem; color:#9CA3AF;">PNG, JPG up to 2MB each</div>
                </div>
                <div v-if="form.images.length" class="d-flex flex-wrap ga-2 mt-3">
                  <div v-for="(img, i) in form.images" :key="i" class="img-preview-wrap">
                    <img :src="img.url" class="img-preview" />
                    <button type="button" class="img-remove" @click="removeImage(i)">
                      <i class="fas fa-times"></i>
                    </button>
                  </div>
                </div>
              </v-col>
            </v-row>

          </div>
        </v-expand-transition>
      </v-card>

      <!-- SECTION 2 — Pricing & Stocks -->
      <v-card class="section-card mb-4" variant="elevated" rounded="lg">
        <div class="section-header" @click="section2Open = !section2Open">
          <div class="d-flex align-center ga-2">
            <div class="section-icon-wrap orange-icon">
              <i class="fas fa-circle-dollar-sign"></i>
            </div>
            <span class="section-title">Pricing & Stocks</span>
          </div>
          <i class="fas" :class="section2Open ? 'fa-chevron-up' : 'fa-chevron-down'" style="color:#9CA3AF;"></i>
        </div>

        <v-expand-transition>
          <div v-show="section2Open" class="section-body">
            <v-divider class="mb-5" />

            <div class="field-label mb-2">Product Type <span class="req">*</span></div>
            <div class="d-flex ga-4 mb-5">
              <label class="radio-label">
                <input type="radio" v-model="form.productType" value="single" />
                <span class="radio-dot" :class="{ active: form.productType === 'single' }"></span>
                Single Product
              </label>
              <label class="radio-label">
                <input type="radio" v-model="form.productType" value="variable" />
                <span class="radio-dot" :class="{ active: form.productType === 'variable' }"></span>
                Variable Product
              </label>
            </div>

            <div v-if="form.productType === 'single'">
              <v-row dense class="mb-3">
                <v-col cols="12" md="4">
                  <div class="field-label">Quantity <span class="req">*</span></div>
                  <v-text-field v-model="form.quantity" type="number" variant="outlined" density="compact" hide-details="auto" :rules="[required, positiveNum]" min="0"></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <div class="field-label">Price <span class="req">*</span></div>
                  <v-text-field v-model="form.price" type="number" variant="outlined" density="compact" hide-details="auto" :rules="[required, positiveNum]" min="0" prefix="৳"></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <div class="field-label">Tax Type <span class="req">*</span></div>
                  <v-select v-model="form.taxType" :items="taxTypeOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
                </v-col>
              </v-row>
              <v-row dense class="mb-3">
                <v-col cols="12" md="4">
                  <div class="field-label">Tax <span class="req">*</span></div>
                  <v-select v-model="form.tax" :items="taxOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
                </v-col>
                <v-col cols="12" md="4">
                  <div class="field-label">Discount Type <span class="req">*</span></div>
                  <v-select v-model="form.discountType" :items="discountTypeOptions" variant="outlined" density="compact" hide-details="auto" placeholder="Select" :rules="[required]"></v-select>
                </v-col>
                <v-col cols="12" md="4">
                  <div class="field-label">Discount Value</div>
                  <v-text-field v-model="form.discountValue" type="number" variant="outlined" density="compact" hide-details="auto" min="0"></v-text-field>
                </v-col>
              </v-row>
              <v-row dense class="mb-3">
                <v-col cols="12" md="4">
                  <div class="field-label">Quantity Alert</div>
                  <v-text-field v-model="form.quantityAlert" type="number" variant="outlined" density="compact" hide-details="auto" min="0"></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <div class="field-label">Cost Price</div>
                  <v-text-field v-model="form.costPrice" type="number" variant="outlined" density="compact" hide-details prefix="৳" min="0"></v-text-field>
                </v-col>
                <v-col cols="12" md="4">
                  <div class="field-label">Minimum Selling Price</div>
                  <v-text-field v-model="form.minSellingPrice" type="number" variant="outlined" density="compact" hide-details prefix="৳" min="0"></v-text-field>
                </v-col>
              </v-row>
            </div>

            <div v-if="form.productType === 'variable'">
              <div class="d-flex justify-space-between align-center mb-3">
                <div class="field-label mb-0">Product Variants</div>
                <v-btn size="small" class="generate-btn" @click="addVariant">
                  <i class="fas fa-plus mr-1"></i> Add Variant
                </v-btn>
              </div>
              <div v-for="(variant, vi) in form.variants" :key="vi" class="variant-row mb-3 pa-3">
                <v-row dense>
                  <v-col cols="12" md="2">
                    <div class="field-label">Name</div>
                    <v-text-field v-model="variant.name" placeholder="e.g. Red / L" variant="outlined" density="compact" hide-details></v-text-field>
                  </v-col>
                  <v-col cols="12" md="2">
                    <div class="field-label">SKU</div>
                    <v-text-field v-model="variant.sku" variant="outlined" density="compact" hide-details></v-text-field>
                  </v-col>
                  <v-col cols="12" md="2">
                    <div class="field-label">Price (৳)</div>
                    <v-text-field v-model="variant.price" type="number" variant="outlined" density="compact" hide-details min="0"></v-text-field>
                  </v-col>
                  <v-col cols="12" md="2">
                    <div class="field-label">Qty</div>
                    <v-text-field v-model="variant.qty" type="number" variant="outlined" density="compact" hide-details min="0"></v-text-field>
                  </v-col>
                  <v-col cols="12" md="2">
                    <div class="field-label">Alert Qty</div>
                    <v-text-field v-model="variant.alertQty" type="number" variant="outlined" density="compact" hide-details min="0"></v-text-field>
                  </v-col>
                  <v-col cols="12" md="2" class="d-flex align-end">
                    <v-btn icon size="small" variant="text" color="red" @click="removeVariant(vi)">
                      <i class="fas fa-trash"></i>
                    </v-btn>
                  </v-col>
                </v-row>
              </div>
              <div v-if="!form.variants.length" class="text-center py-4" style="color:#9CA3AF; font-size:0.85rem;">
                No variants added yet. Click "Add Variant" to begin.
              </div>
            </div>

          </div>
        </v-expand-transition>
      </v-card>

      <!-- SECTION 3 — Shipping & Other Details -->
      <v-card class="section-card mb-4" variant="elevated" rounded="lg">
        <div class="section-header" @click="section3Open = !section3Open">
          <div class="d-flex align-center ga-2">
            <div class="section-icon-wrap orange-icon">
              <i class="fas fa-truck"></i>
            </div>
            <span class="section-title">Shipping & Other Details</span>
          </div>
          <i class="fas" :class="section3Open ? 'fa-chevron-up' : 'fa-chevron-down'" style="color:#9CA3AF;"></i>
        </div>

        <v-expand-transition>
          <div v-show="section3Open" class="section-body">
            <v-divider class="mb-5" />
            <v-row dense class="mb-3">
              <v-col cols="12" md="3">
                <div class="field-label">Weight (kg)</div>
                <v-text-field v-model="form.weight" type="number" variant="outlined" density="compact" hide-details min="0"></v-text-field>
              </v-col>
              <v-col cols="12" md="3">
                <div class="field-label">Length (cm)</div>
                <v-text-field v-model="form.length" type="number" variant="outlined" density="compact" hide-details min="0"></v-text-field>
              </v-col>
              <v-col cols="12" md="3">
                <div class="field-label">Width (cm)</div>
                <v-text-field v-model="form.width" type="number" variant="outlined" density="compact" hide-details min="0"></v-text-field>
              </v-col>
              <v-col cols="12" md="3">
                <div class="field-label">Height (cm)</div>
                <v-text-field v-model="form.height" type="number" variant="outlined" density="compact" hide-details min="0"></v-text-field>
              </v-col>
            </v-row>
            <v-row dense class="mb-3">
              <v-col cols="12" md="6">
                <div class="field-label">Warranty</div>
                <v-text-field v-model="form.warranty" variant="outlined" density="compact" hide-details placeholder="e.g. 1 Year Manufacturer Warranty"></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <div class="field-label">Country of Origin</div>
                <v-select v-model="form.countryOfOrigin" :items="countryOptions" variant="outlined" density="compact" hide-details placeholder="Select"></v-select>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="12" md="4">
                <div class="field-label">Status <span class="req">*</span></div>
                <v-select v-model="form.status" :items="['Active', 'Inactive', 'Draft']" variant="outlined" density="compact" hide-details :rules="[required]"></v-select>
              </v-col>
              <v-col cols="12" md="4" class="d-flex align-center">
                <v-switch v-model="form.featured" color="#F97316" hide-details density="compact" class="mt-4">
                  <template #label><span class="field-label mb-0">Featured Product</span></template>
                </v-switch>
              </v-col>
              <v-col cols="12" md="4" class="d-flex align-center">
                <v-switch v-model="form.allowReturn" color="#F97316" hide-details density="compact" class="mt-4">
                  <template #label><span class="field-label mb-0">Allow Return</span></template>
                </v-switch>
              </v-col>
            </v-row>
          </div>
        </v-expand-transition>
      </v-card>

      <!-- ACTION BUTTONS -->
      <div class="d-flex justify-end ga-3 mt-2 mb-8">
        <v-btn class="cancel-btn" @click="$router?.push?.('/products')">Cancel</v-btn>
        <v-btn class="save-draft-btn" @click="saveDraft">
          <i class="fas fa-floppy-disk mr-1"></i> Save as Draft
        </v-btn>
        <v-btn class="submit-btn" type="submit">
          <i class="fas fa-circle-check mr-1"></i>
          {{ isEditMode ? 'Save Changes' : 'Create Product' }}
        </v-btn>
      </div>

    </v-form>

    <!-- ADD NEW DIALOG -->
    <v-dialog v-model="addDialog.show" max-width="400">
      <v-card rounded="lg" class="pa-5">
        <div class="d-flex justify-space-between align-center mb-4">
          <div class="section-title">Add New {{ addDialog.type }}</div>
          <v-btn icon size="x-small" variant="text" @click="addDialog.show = false">
            <i class="fas fa-times"></i>
          </v-btn>
        </div>
        <div class="field-label">{{ addDialog.type }} Name <span class="req">*</span></div>
        <v-text-field v-model="addDialog.value" variant="outlined" density="compact" hide-details class="mb-4"></v-text-field>
        <div class="d-flex ga-2 justify-end">
          <v-btn variant="outlined" class="cancel-btn" @click="addDialog.show = false">Cancel</v-btn>
          <v-btn class="submit-btn" @click="confirmAddNew">Add</v-btn>
        </div>
      </v-card>
    </v-dialog>

    <!-- SNACKBAR -->
    <v-snackbar v-model="snackbar.show" :color="snackbar.color" location="top right" timeout="3000">
      <i class="fas mr-2" :class="snackbar.icon"></i> {{ snackbar.msg }}
    </v-snackbar>

  </div>
</template>

<script>
export default {
  mounted() {
    const params = new URLSearchParams(window.location.search);
    const mode   = params.get('mode');
    const sku    = params.get('sku');

    if (mode === 'edit' && sku) {
      this.isEditMode = true;
      this.editSku    = sku;
      document.title  = 'Edit Product';
      this.loadProduct(sku);
    } else {
      document.title = 'Create Product';
    }
  },

  data() {
    return {
      isEditMode:   false,
      editSku:      null,
      formValid:    false,
      collapsed:    false,
      section1Open: true,
      section2Open: true,
      section3Open: true,
      descFormat:   'Normal',

      form: {
        store:           null,
        warehouse:       null,
        productName:     '',
        slug:            '',
        sku:             '',
        sellingType:     null,
        category:        null,
        subCategory:     null,
        brand:           null,
        unit:            null,
        barcodeSymbology:null,
        itemBarcode:     '',
        tags:            [],
        description:     '',
        images:          [],
        productType:     'single',
        quantity:        '',
        price:           '',
        taxType:         null,
        tax:             null,
        discountType:    null,
        discountValue:   '',
        quantityAlert:   '',
        costPrice:       '',
        minSellingPrice: '',
        variants:        [],
        weight:          '',
        length:          '',
        width:           '',
        height:          '',
        warranty:        '',
        countryOfOrigin: null,
        status:          'Active',
        featured:        false,
        allowReturn:     false,
      },

      storeOptions:            ['Main Store', 'Branch Store A', 'Branch Store B'],
      warehouseOptions:        ['Main Warehouse', 'Warehouse A', 'Warehouse B'],
      sellingTypeOptions:      ['Retail', 'Wholesale', 'Both'],
      categoryOptions:         ['Computers', 'Electronics', 'Furniture', 'Bags', 'Phone', 'Shoe'],
      subCategoryOptions:      ['Laptop', 'Desktop', 'Monitor', 'Headphone', 'Smartwatch', 'Speaker', 'Chair', 'Sofa', 'Backpack', 'Satchel', 'Smartphone', 'Sneakers'],
      brandOptions:            ['Lenovo', 'Sony', 'Nike', 'Apple', 'Amazon', 'Modern Wave', 'Dior', 'Arlime', 'The North Face'],
      unitOptions:             ['Pc', 'Box', 'Kg', 'Litre', 'Dozen', 'Pair'],
      barcodeSymbologyOptions: ['Code128', 'Code39', 'EAN-13', 'EAN-8', 'QR Code', 'UPC-A'],
      taxTypeOptions:          ['Exclusive', 'Inclusive'],
      taxOptions:              ['No Tax', '5%', '10%', '15%', 'Custom'],
      discountTypeOptions:     ['None', 'Fixed (৳)', 'Percentage (%)'],
      countryOptions:          ['Bangladesh', 'China', 'India', 'USA', 'Japan', 'Germany', 'South Korea', 'Vietnam'],

      addDialog: { show: false, type: '', value: '' },
      snackbar:  { show: false, color: 'success', msg: '', icon: 'fa-circle-check' },

      mockProducts: [
        { sku: 'PT001', productName: 'Lenovo IdeaPad 3',    store: 'Main Store',    warehouse: 'Main Warehouse', slug: 'lenovo-ideapad-3',    sellingType: 'Retail',    category: 'Computers',   subCategory: 'Laptop',     brand: 'Lenovo',         unit: 'Pc', barcodeSymbology: 'Code128', itemBarcode: '1234567890123', tags: ['Lenovo', 'Laptop'],           description: 'A reliable everyday laptop.',                productType: 'single', quantity: 100, price: 600, taxType: 'Exclusive', tax: 'No Tax', discountType: 'None', discountValue: 0, quantityAlert: 10, costPrice: 480, minSellingPrice: 550, variants: [], weight: 1.8,  length: 32,   width: 22,   height: 2,    warranty: '1 Year',                       countryOfOrigin: 'China',      status: 'Active',   featured: false, allowReturn: true  },
        { sku: 'PT002', productName: 'Sony WH-1000XM4',     store: 'Main Store',    warehouse: 'Main Warehouse', slug: 'sony-wh-1000xm4',     sellingType: 'Retail',    category: 'Electronics', subCategory: 'Headphone',  brand: 'Sony',           unit: 'Pc', barcodeSymbology: 'EAN-13',  itemBarcode: '2345678901234', tags: ['Sony', 'Headphone'],          description: 'Industry-leading noise cancelling headphones.', productType: 'single', quantity: 240, price: 220, taxType: 'Exclusive', tax: 'No Tax', discountType: 'None', discountValue: 0, quantityAlert: 20, costPrice: 160, minSellingPrice: 190, variants: [], weight: 0.25, length: 19,   width: 16,   height: 8,    warranty: '1 Year',                       countryOfOrigin: 'Japan',      status: 'Active',   featured: true,  allowReturn: true  },
        { sku: 'PT003', productName: 'Nike Jordan',          store: 'Main Store',    warehouse: 'Warehouse A',    slug: 'nike-jordan',          sellingType: 'Retail',    category: 'Shoe',        subCategory: 'Sneakers',   brand: 'Nike',           unit: 'Pc', barcodeSymbology: 'Code128', itemBarcode: '3456789012345', tags: ['Nike', 'Shoe'],               description: 'Iconic basketball sneaker.',                 productType: 'single', quantity: 300, price: 110, taxType: 'Exclusive', tax: 'No Tax', discountType: 'None', discountValue: 0, quantityAlert: 15, costPrice: 75,  minSellingPrice: 95,  variants: [], weight: 0.9,  length: 30,   width: 12,   height: 10,   warranty: '6 Months',                     countryOfOrigin: 'Vietnam',    status: 'Active',   featured: false, allowReturn: false },
        { sku: 'PT004', productName: 'Apple Series 5 Watch', store: 'Main Store',    warehouse: 'Main Warehouse', slug: 'apple-series-5-watch', sellingType: 'Retail',    category: 'Electronics', subCategory: 'Smartwatch', brand: 'Apple',          unit: 'Pc', barcodeSymbology: 'EAN-13',  itemBarcode: '4567890123456', tags: ['Apple', 'Watch'],             description: 'A powerful smartwatch with health tracking.',productType: 'single', quantity: 450, price: 120, taxType: 'Inclusive', tax: '5%',     discountType: 'None', discountValue: 0, quantityAlert: 30, costPrice: 85,  minSellingPrice: 105, variants: [], weight: 0.05, length: 4,    width: 3.5,  height: 1.1,  warranty: '1 Year',                       countryOfOrigin: 'China',      status: 'Active',   featured: true,  allowReturn: true  },
        { sku: 'PT005', productName: 'Amazon Echo Dot',      store: 'Branch Store A',warehouse: 'Warehouse A',    slug: 'amazon-echo-dot',      sellingType: 'Retail',    category: 'Electronics', subCategory: 'Speaker',    brand: 'Amazon',         unit: 'Pc', barcodeSymbology: 'UPC-A',   itemBarcode: '5678901234567', tags: ['Amazon', 'Smart Home'],       description: 'Compact smart speaker with Alexa.',          productType: 'single', quantity: 320, price: 80,  taxType: 'Exclusive', tax: 'No Tax', discountType: 'None', discountValue: 0, quantityAlert: 25, costPrice: 50,  minSellingPrice: 65,  variants: [], weight: 0.3,  length: 10,   width: 10,   height: 8.9,  warranty: '1 Year',                       countryOfOrigin: 'China',      status: 'Active',   featured: false, allowReturn: true  },
        { sku: 'PT006', productName: 'Sanford Chair Sofa',   store: 'Main Store',    warehouse: 'Main Warehouse', slug: 'sanford-chair-sofa',   sellingType: 'Wholesale', category: 'Furniture',   subCategory: 'Chair',      brand: 'Modern Wave',    unit: 'Pc', barcodeSymbology: 'Code39',  itemBarcode: '6789012345678', tags: ['Furniture', 'Sofa'],          description: 'Elegant and comfortable sofa chair.',        productType: 'single', quantity: 650, price: 320, taxType: 'Exclusive', tax: '10%',    discountType: 'None', discountValue: 0, quantityAlert: 5,  costPrice: 220, minSellingPrice: 280, variants: [], weight: 35,   length: 85,   width: 75,   height: 90,   warranty: '2 Years',                      countryOfOrigin: 'Bangladesh', status: 'Active',   featured: false, allowReturn: false },
        { sku: 'PT007', productName: 'Red Premium Satchel',  store: 'Branch Store B',warehouse: 'Warehouse B',    slug: 'red-premium-satchel',  sellingType: 'Retail',    category: 'Bags',        subCategory: 'Satchel',    brand: 'Dior',           unit: 'Pc', barcodeSymbology: 'EAN-13',  itemBarcode: '7890123456789', tags: ['Dior', 'Bag'],                description: 'Luxury red leather satchel bag.',            productType: 'single', quantity: 700, price: 60,  taxType: 'Exclusive', tax: 'No Tax', discountType: 'None', discountValue: 0, quantityAlert: 10, costPrice: 35,  minSellingPrice: 50,  variants: [], weight: 0.6,  length: 30,   width: 8,    height: 22,   warranty: 'No Warranty',                  countryOfOrigin: 'India',      status: 'Active',   featured: true,  allowReturn: false },
        { sku: 'PT008', productName: 'iPhone 14 Pro',        store: 'Main Store',    warehouse: 'Main Warehouse', slug: 'iphone-14-pro',        sellingType: 'Retail',    category: 'Phone',       subCategory: 'Smartphone', brand: 'Apple',          unit: 'Pc', barcodeSymbology: 'EAN-13',  itemBarcode: '7349012347821', tags: ['Apple', 'Smartphone', 'iOS', 'Pro'], description: 'The Apple iPhone 14 Pro features a 48MP camera, Dynamic Island and A16 Bionic chip.', productType: 'single', quantity: 630, price: 540, taxType: 'Exclusive', tax: 'No Tax', discountType: 'None', discountValue: 0, quantityAlert: 20, costPrice: 410, minSellingPrice: 480, variants: [], weight: 0.19, length: 14.7, width: 7.15, height: 0.78, warranty: '1 Year Apple Limited Warranty', countryOfOrigin: 'China',      status: 'Active',   featured: true,  allowReturn: true  },
        { sku: 'PT009', productName: 'Gaming Chair',         store: 'Branch Store A',warehouse: 'Warehouse A',    slug: 'gaming-chair',         sellingType: 'Retail',    category: 'Furniture',   subCategory: 'Chair',      brand: 'Arlime',         unit: 'Pc', barcodeSymbology: 'Code128', itemBarcode: '9012345678901', tags: ['Gaming', 'Chair'],            description: 'Ergonomic gaming chair with lumbar support.',productType: 'single', quantity: 410, price: 200, taxType: 'Exclusive', tax: 'No Tax', discountType: 'None', discountValue: 0, quantityAlert: 8,  costPrice: 140, minSellingPrice: 170, variants: [], weight: 22,   length: 70,   width: 65,   height: 130,  warranty: '1 Year',                       countryOfOrigin: 'China',      status: 'Active',   featured: false, allowReturn: false },
        { sku: 'PT010', productName: 'Borealis Backpack',    store: 'Branch Store B',warehouse: 'Warehouse B',    slug: 'borealis-backpack',    sellingType: 'Retail',    category: 'Bags',        subCategory: 'Backpack',   brand: 'The North Face', unit: 'Pc', barcodeSymbology: 'UPC-A',   itemBarcode: '0123456789012', tags: ['North Face', 'Backpack'],     description: 'Durable hiking backpack built for adventure.',productType: 'single', quantity: 550, price: 45,  taxType: 'Exclusive', tax: 'No Tax', discountType: 'None', discountValue: 0, quantityAlert: 15, costPrice: 28,  minSellingPrice: 38,  variants: [], weight: 1.1,  length: 50,   width: 30,   height: 18,   warranty: 'Lifetime',                     countryOfOrigin: 'Vietnam',    status: 'Active',   featured: false, allowReturn: true  },
      ],
    }
  },

  methods: {
    required:    (v) => !!v || 'This field is required',
    positiveNum: (v) => (!v || Number(v) >= 0) || 'Must be a positive number',

    loadProduct(sku) {
      // Replace mockProducts lookup with your real API call:
      // const res = await fetch(`/api/products/${sku}`);
      // const product = await res.json();
      const product = this.mockProducts.find(p => p.sku === sku);
      if (!product) {
        this.showSnack('Product not found', 'error', 'fa-circle-exclamation');
        return;
      }
      Object.assign(this.form, {
        store:           product.store,
        warehouse:       product.warehouse,
        productName:     product.productName,
        slug:            product.slug,
        sku:             product.sku,
        sellingType:     product.sellingType,
        category:        product.category,
        subCategory:     product.subCategory,
        brand:           product.brand,
        unit:            product.unit,
        barcodeSymbology:product.barcodeSymbology,
        itemBarcode:     product.itemBarcode,
        tags:            [...product.tags],
        description:     product.description,
        images:          [],
        productType:     product.productType,
        quantity:        product.quantity,
        price:           product.price,
        taxType:         product.taxType,
        tax:             product.tax,
        discountType:    product.discountType,
        discountValue:   product.discountValue,
        quantityAlert:   product.quantityAlert,
        costPrice:       product.costPrice,
        minSellingPrice: product.minSellingPrice,
        variants:        product.variants ? [...product.variants] : [],
        weight:          product.weight,
        length:          product.length,
        width:           product.width,
        height:          product.height,
        warranty:        product.warranty,
        countryOfOrigin: product.countryOfOrigin,
        status:          product.status,
        featured:        product.featured,
        allowReturn:     product.allowReturn,
      });
      this.$nextTick(() => {
        if (this.$refs.descEditor) {
          this.$refs.descEditor.innerText = product.description;
        }
      });
    },

    autoSlug() {
      this.form.slug = this.form.productName
        .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    },
    generateSku() {
      this.form.sku = 'PT' + Math.random().toString(36).substring(2, 8).toUpperCase();
    },
    generateBarcode() {
      this.form.itemBarcode = Math.floor(1000000000000 + Math.random() * 9000000000000).toString();
    },
    execCmd(cmd) {
      document.execCommand(cmd, false, null);
    },
    onDescInput() {
      this.form.description = this.$refs.descEditor?.innerText || '';
    },
    onImageSelect(e) {
      Array.from(e.target.files).forEach(f => {
        this.form.images.push({ url: URL.createObjectURL(f), file: f });
      });
    },
    onImageDrop(e) {
      Array.from(e.dataTransfer.files).forEach(f => {
        if (f.type.startsWith('image/')) this.form.images.push({ url: URL.createObjectURL(f), file: f });
      });
    },
    removeImage(i) {
      this.form.images.splice(i, 1);
    },
    addVariant() {
      this.form.variants.push({ name: '', sku: '', price: '', qty: '', alertQty: '' });
    },
    removeVariant(i) {
      this.form.variants.splice(i, 1);
    },
    openAddDialog(type) {
      this.addDialog = { show: true, type: type.charAt(0).toUpperCase() + type.slice(1), value: '' };
    },
    confirmAddNew() {
      if (!this.addDialog.value.trim()) return;
      const t = this.addDialog.type.toLowerCase();
      if (t === 'category') this.categoryOptions.push(this.addDialog.value);
      if (t === 'brand')    this.brandOptions.push(this.addDialog.value);
      this.addDialog.show = false;
      this.showSnack('Added successfully', 'success', 'fa-circle-check');
    },
    resetForm() {
      this.$refs.formRef?.reset?.();
      this.form.images   = [];
      this.form.variants = [];
      this.form.tags     = [];
      if (this.$refs.descEditor) this.$refs.descEditor.innerHTML = '';
    },
    saveDraft() {
      this.form.status = 'Draft';
      this.showSnack('Saved as draft', '#1E3A5F', 'fa-floppy-disk');
    },
    submitForm() {
      if (!this.formValid) {
        this.showSnack('Please fill in all required fields', 'error', 'fa-circle-exclamation');
        return;
      }
      if (this.isEditMode) {
        // Replace with: await fetch(`/api/products/${this.editSku}`, { method: 'PUT', body: JSON.stringify(this.form) })
        this.showSnack('Product updated successfully!', 'success', 'fa-circle-check');
      } else {
        // Replace with: await fetch('/api/products', { method: 'POST', body: JSON.stringify(this.form) })
        this.showSnack('Product created successfully!', 'success', 'fa-circle-check');
      }
      setTimeout(() => this.$router?.push?.('/products'), 1500);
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
.page-title { font-size: 1.4rem; font-weight: 700; color: #111827; }
.page-sub   { font-size: 0.82rem; color: #9CA3AF; margin-top: 2px; }

.header-icon-btn { border-color: #E5E7EB !important; color: #6B7280; }
.back-btn {
  background: #1E3A5F !important; color: #fff !important;
  font-weight: 600; height: 38px !important; text-transform: none;
  letter-spacing: 0; padding: 0 16px !important; border-radius: 8px !important;
}

.section-card { border: 1px solid #E5E7EB !important; }
.section-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 20px; cursor: pointer; user-select: none;
}
.section-header:hover { background: #FFF7ED; border-radius: 12px; }
.section-icon-wrap {
  width: 30px; height: 30px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center; font-size: 0.9rem;
}
.orange-icon { background: #FFF7ED; color: #F97316; }
.section-title { font-size: 1rem; font-weight: 700; color: #111827; }
.section-body  { padding: 0 20px 20px; }

.field-label {
  font-size: 0.78rem; font-weight: 600; color: #374151;
  margin-bottom: 4px; display: block;
}
.req { color: #EF4444; }
.add-new-link {
  font-size: 0.75rem; font-weight: 600; color: #F97316;
  cursor: pointer; display: flex; align-items: center; gap: 4px;
}
.add-new-link:hover { color: #EA580C; }

.generate-btn {
  background: #F97316 !important; color: #fff !important;
  font-weight: 600; height: 40px !important; text-transform: none;
  letter-spacing: 0; padding: 0 14px !important; border-radius: 8px !important;
  flex-shrink: 0;
}

.editor-toolbar {
  display: flex; align-items: center; gap: 2px;
  border: 1px solid #E5E7EB; border-bottom: none;
  border-radius: 8px 8px 0 0; padding: 6px 10px; background: #F9FAFB;
}
.editor-select {
  border: 1px solid #E5E7EB; border-radius: 4px; padding: 2px 6px;
  font-size: 0.8rem; color: #374151; background: #fff; cursor: pointer; margin-right: 4px;
}
.editor-btn {
  width: 28px; height: 28px; border: none; border-radius: 4px;
  background: transparent; cursor: pointer; font-size: 0.82rem;
  color: #374151; display: flex; align-items: center; justify-content: center;
}
.editor-btn:hover { background: #F3F4F6; }
.editor-body {
  border: 1px solid #E5E7EB; border-radius: 0 0 8px 8px;
  min-height: 100px; padding: 10px 12px; font-size: 0.88rem;
  color: #111827; outline: none; background: #fff;
}
.editor-body:focus { border-color: #F97316; }
.editor-hint { font-size: 0.72rem; color: #9CA3AF; margin-top: 5px; }

.image-upload-zone {
  border: 2px dashed #E5E7EB; border-radius: 10px;
  padding: 28px; text-align: center; cursor: pointer; background: #FAFAFA;
  transition: border-color .2s, background .2s;
}
.image-upload-zone:hover { border-color: #F97316; background: #FFF7ED; }
.img-preview-wrap { position: relative; }
.img-preview {
  width: 80px; height: 80px; object-fit: cover;
  border-radius: 8px; border: 1px solid #E5E7EB;
}
.img-remove {
  position: absolute; top: -6px; right: -6px;
  width: 20px; height: 20px; border-radius: 50%;
  background: #EF4444; color: #fff; border: none;
  font-size: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center;
}

.radio-label {
  display: flex; align-items: center; gap: 8px;
  font-size: 0.88rem; color: #374151; cursor: pointer; user-select: none;
}
.radio-label input[type="radio"] { display: none; }
.radio-dot {
  width: 18px; height: 18px; border-radius: 50%;
  border: 2px solid #D1D5DB; background: #fff; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  transition: border-color .2s, background .2s;
}
.radio-dot.active {
  border-color: #F97316; background: #F97316;
  box-shadow: 0 0 0 3px #FFF7ED;
}
.radio-dot.active::after {
  content: ''; width: 7px; height: 7px;
  border-radius: 50%; background: #fff;
}

.variant-row {
  background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px;
}

.cancel-btn {
  background: #fff !important; border: 1px solid #E5E7EB !important;
  color: #374151 !important; font-weight: 600; height: 40px !important;
  text-transform: none; letter-spacing: 0; padding: 0 18px !important; border-radius: 8px !important;
}
.save-draft-btn {
  background: #1E3A5F !important; color: #fff !important;
  font-weight: 600; height: 40px !important; text-transform: none;
  letter-spacing: 0; padding: 0 18px !important; border-radius: 8px !important;
}
.submit-btn {
  background: #F97316 !important; color: #fff !important;
  font-weight: 600; height: 40px !important; text-transform: none;
  letter-spacing: 0; padding: 0 18px !important; border-radius: 8px !important;
}
</style>