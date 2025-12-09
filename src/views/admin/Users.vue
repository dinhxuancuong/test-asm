<template>
  <div class="card shadow-sm p-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3 class="fw-bold">Users</h3>
      <RouterLink to="/admin/users/add" class="btn btn-primary">+ Add User</RouterLink>
    </div>

    <table class="table table-hover align-middle">
      <thead class="table-light">
        <tr>
          <th>STT</th>
          
          <th>Tên</th>
          <th>Email</th>
          <th>Role</th>
         
          <th class="text-end">Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(u, index) in users" :key="u.id">
          
          <td>{{ index + 1 }}</td>

          

          <td class="fw-semibold">{{ u.name }}</td>

          <td>{{ u.email }}</td>

          <td>
            <span :class="u.role === 'admin' ? 'badge bg-danger' : 'badge bg-secondary'">
              {{ u.role }}
            </span>
          </td>

          

          <td class="text-end">
            <RouterLink 
              :to="`/admin/users/edit/${u.id}`"
              class="btn btn-warning btn-sm me-2"
            >
              Sửa
            </RouterLink>

            <button class="btn btn-danger btn-sm" @click="deleteUser(u.id)">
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

const users = ref([
  {
    id: 1,
    name: "Nguyễn Văn A",
    email: "a@example.com",
    avatar: "https://i.pravatar.cc/150?img=1",
    role: "admin",
    active: true
  },
  {
    id: 2,
    name: "Trần Văn B",
    email: "b@example.com",
    avatar: "https://i.pravatar.cc/150?img=5",
    role: "user",
    active: false
  },
  {
    id: 3,
    name: "Lê Mỹ C",
    email: "c@example.com",
    avatar: "https://i.pravatar.cc/150?img=12",
    role: "user",
    active: true
  }
])

const deleteUser = (id) => {
  if (!confirm("Bạn muốn xóa user này?")) return
  users.value = users.value.filter(u => u.id !== id)
}
</script>
