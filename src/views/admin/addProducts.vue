<template>
  <div class="card shadow-sm p-4">
    <h3 class="fw-bold mb-4">Add New Product</h3>

    <form @submit.prevent="addProduct">

      <!-- NAME -->
      <div class="mb-3">
        <label class="form-label fw-semibold">Product Name</label>
        <input type="text" class="form-control" v-model="form.name" required>
      </div>

      <!-- IMAGE -->
      <div class="mb-3">
        <label class="form-label fw-semibold">Image URL</label>
        <input type="text" class="form-control" v-model="form.image" placeholder="https://..." required>
      </div>

      <!-- PRICE + QUANTITY -->
      <div class="row mb-3">
        <div class="col-md-6">
          <label class="form-label fw-semibold">Price</label>
          <input type="number" class="form-control" v-model="form.price" min="0" required>
        </div>

        <div class="col-md-6">
          <label class="form-label fw-semibold">Quantity</label>
          <input type="number" class="form-control" v-model="form.quantity" min="0" required>
        </div>
      </div>

      <!-- CATEGORY -->
      <div class="mb-3">
        <label class="form-label fw-semibold">Category</label>
        <select class="form-select" v-model="form.category" required>
          <option disabled value="">Select category</option>
          <option v-for="cat in categories" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>
      </div>

      <!-- BUTTON -->
      <button class="btn btn-primary px-4 mt-3" type="submit">Add Product</button>

    </form>

    <!-- PREVIEW -->
    <div class="mt-4" v-if="preview">
      <h5 class="fw-bold">Preview</h5>
      <pre>{{ form }}</pre>
    </div>

  </div>
</template>

<script setup>
import { reactive, ref } from "vue"

const categories = ["Phone", "Laptop", "Headphone", "Camera"]

const form = reactive({
  name: "",
  image: "",
  price: "",
  quantity: "",
  category: ""
})

const preview = ref(false)

const addProduct = () => {
  preview.value = true

  // If anh dùng API, gửi như thế này:
  // await axios.post("/api/products", form)

  alert("Product added successfully!")
}
</script>
