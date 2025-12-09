<template>
  <div class="card shadow-sm p-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3 class="fw-bold">Products</h3>
      <RouterLink to="/admin/products/add" class="btn btn-primary">+ Add Product</RouterLink>
    </div>

    <table class="table table-hover align-middle">
      <thead class="table-light">
        <tr>
          <th>STT</th>
          <th>Tên</th>
          <th>Hình ảnh</th>
          <th>Giá</th>
          <th>Danh mục</th>
          <th>Trạng thái</th>
          <th class="text-end">Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(p, index) in products" :key="p.id">
          
          <td>{{ index + 1 }}</td>

          <td>{{ p.name }}</td>

          <td>
            <img :src="p.image" width="60" class="rounded border" />
          </td>

          <td class="fw-semibold">${{ p.price }}</td>

          <!-- CATEGORY -->
          <td>
            <span class="badge bg-info text-dark">
              {{ getCategoryName(p.category_id) }}
            </span>
          </td>

          <!-- STATUS -->
          <td>
            <span :class="p.quantity > 0 ? 'badge bg-success' : 'badge bg-danger'">
              {{ p.quantity > 0 ? "Còn hàng" : "Hết hàng" }}
            </span>
          </td>

          <!-- ACTION -->
          <td class="text-end">
            <RouterLink 
              :to="`/admin/products/edit/${p.id}`"
              class="btn btn-warning btn-sm me-2"
            >
              Sửa
            </RouterLink>

            <button class="btn btn-danger btn-sm" @click="deleteProduct(p.id)">
              Xóa
            </button>
          </td>

        </tr>
      </tbody>

    </table>
  </div>
</template>

<script setup>
import { ref } from "vue"

// CATEGORY LIST  
const categories = [
  { id: 1, name: "Phone" },
  { id: 2, name: "Laptop" },
  { id: 3, name: "Headphone" },
  { id: 4, name: "Camera" }
]

// DUMMY DATA
const products = ref([
  {
    id: 1,
    name: "iPhone 15",
    image: "https://via.placeholder.com/80",
    price: 25000000,
    quantity: 12,
    category_id: 1
  },
  {
    id: 2,
    name: "Macbook Pro 2023",
    image: "https://via.placeholder.com/80",
    price: 42000000,
    quantity: 3,
    category_id: 2
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    image: "https://via.placeholder.com/80",
    price: 8000000,
    quantity: 0,
    category_id: 3
  }
])

// FUNCTION: Lấy tên danh mục từ id
const getCategoryName = (id) => {
  const cat = categories.find(c => c.id === id)
  return cat ? cat.name : "Unknown"
}

// DELETE PRODUCT
const deleteProduct = (id) => {
  if (!confirm("Bạn chắc muốn xóa?")) return
  products.value = products.value.filter(p => p.id !== id)
}
</script>
