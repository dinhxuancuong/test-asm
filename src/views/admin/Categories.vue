<template>
  <div class="container-fluid px-4">
    <h1 class="mt-4">Categories</h1>

    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Category List</h4>
      <RouterLink
        to="/admin/categories/add"
        class="btn btn-primary"
      >
        + Add Category
      </RouterLink>
    </div>

    <div class="card shadow">
      <div class="card-body">

        <table class="table table-bordered table-hover text-center">
          <thead class="table-dark">
            <tr>
              <th style="width: 60px">STT</th>
              <th>Name</th>
              <th style="width: 200px">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(cate, index) in categories" :key="cate.id">
              <td>{{ index + 1 }}</td>
              <td>{{ cate.name }}</td>

              <td>
                <RouterLink
                  :to="`/admin/categories/edit/${cate.id}`"
                  class="btn btn-warning btn-sm me-2"
                >
                  Edit
                </RouterLink>

                <button
                  class="btn btn-danger btn-sm"
                  @click="deleteCategory(cate.id)"
                >
                  Delete
                </button>
              </td>
            </tr>

            <tr v-if="categories.length === 0">
              <td colspan="3">No categories found.</td>
            </tr>
          </tbody>
        </table>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const categories = ref([]);

// Lấy danh sách category
const loadCategories = async () => {
  try {
    const res = await axios.get("http://localhost:3000/categories");
    categories.value = res.data;
  } catch (error) {
    console.log("Error loading categories:", error);
  }
};

// Xóa danh mục
const deleteCategory = async (id) => {
  if (!confirm("Are you sure you want to delete this category?")) return;

  try {
    await axios.delete(`http://localhost:3000/categories/${id}`);
    loadCategories(); // load lại danh sách
  } catch (error) {
    console.error("Delete failed:", error);
  }
};

onMounted(() => {
  loadCategories();
});
</script>

<style scoped>
.table th, .table td {
  vertical-align: middle;
}
</style>
