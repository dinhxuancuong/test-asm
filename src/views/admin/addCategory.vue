<template>
  <div class="container-fluid px-4">
    <h2 class="mt-4">Add Category</h2>

    <div class="card mt-3">
      <div class="card-body">

        <form @submit.prevent="addCategory">
          <div class="mb-3">
            <label class="form-label">Category Name</label>
            <input v-model="name" type="text" class="form-control" required />
          </div>

          <button class="btn btn-primary">Save</button>
          <RouterLink to="/admin/categories" class="btn btn-secondary ms-2">
            Cancel
          </RouterLink>
        </form>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const name = ref("");

const addCategory = async () => {
  await axios.post("http://localhost:3000/categories", {
    name: name.value,
  });

  alert("Category added successfully!");
  window.location.href = "/admin/categories";
};
</script>
