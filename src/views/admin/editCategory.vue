<template>
  <div class="container-fluid px-4">
    <h2 class="mt-4">Edit Category</h2>

    <div class="card mt-3">
      <div class="card-body">

        <form @submit.prevent="updateCategory">
          <div class="mb-3">
            <label class="form-label">Category Name</label>
            <input
              v-model="name"
              type="text"
              class="form-control"
              required
            />
          </div>

          <button class="btn btn-primary">Update</button>

          <RouterLink to="/admin/categories" class="btn btn-secondary ms-2">
            Cancel
          </RouterLink>
        </form>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";

const route = useRoute();
const id = route.params.id;

const name = ref("");

const loadCategory = async () => {
  try {
    const res = await axios.get(`http://localhost:3000/categories/${id}`);
    name.value = res.data.name;
  } catch (error) {
    console.log("Error loading category:", error);
  }
};

const updateCategory = async () => {
  await axios.put(`http://localhost:3000/categories/${id}`, {
    name: name.value,
  });

  alert("Category updated successfully!");
  window.location.href = "/admin/categories";
};

onMounted(() => {
  loadCategory();
});
</script>
