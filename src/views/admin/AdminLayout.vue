<template>
  <div class="d-flex" id="wrapper">

    <!-- SIDEBAR -->
    <div class="border-end bg-dark text-white" id="sidebar-wrapper">
      <div class="sidebar-heading text-center py-4 fs-4 fw-bold border-bottom">
        ADMIN PANEL
      </div>

      <div class="list-group list-group-flush mt-3">
  <RouterLink to="/admin" class="list-group-item list-group-item-action bg-dark text-white">Dashboard</RouterLink>

  <RouterLink to="/admin/categories" class="list-group-item list-group-item-action bg-dark text-white">Categories</RouterLink>

  <RouterLink to="/admin/products" class="list-group-item list-group-item-action bg-dark text-white">Products</RouterLink>

  <RouterLink to="/admin/products/add" class="list-group-item list-group-item-action bg-dark text-white">Add Product</RouterLink>

  <RouterLink to="/admin/users" class="list-group-item list-group-item-action bg-dark text-white">Users</RouterLink>

  <RouterLink to="/admin/orders" class="list-group-item list-group-item-action bg-dark text-white">Orders</RouterLink>
</div>

    </div>

    <!-- PAGE CONTENT -->
    <div id="page-content-wrapper" class="flex-grow-1">

      <!-- TOP NAVBAR -->
      <nav class="navbar navbar-expand-lg navbar-light bg-white border-bottom px-4 shadow-sm">
        <button class="btn btn-primary" id="menu-toggle">☰</button>

        <div class="ms-auto d-flex align-items-center">
          <span class="me-3 fw-semibold">Admin</span>
          <img src="https://i.pravatar.cc/40" class="rounded-circle" />
        </div>
      </nav>

      <!-- MAIN CONTENT -->
      <div class="container-fluid p-4">
        <RouterView />
      </div>

    </div>

  </div>
</template>

<script setup>
</script>

<style scoped>
#wrapper {
  height: 100vh;
  overflow: hidden;
}
#sidebar-wrapper {
  width: 260px;
}
#page-content-wrapper {
  overflow-y: auto;
  height: 100vh;
}
.list-group-item:hover {
  background: #495057 !important;
}
</style>
