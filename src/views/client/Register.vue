<template>
  <section class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-6">

        <h2 class="fw-bold mb-4 text-center">Đăng ký tài khoản</h2>

        <form @submit.prevent="handleRegister">
          <div class="mb-3">
            <label class="form-label">Họ và tên</label>
            <input v-model="name" type="text" class="form-control" placeholder="Nguyen Van A" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Email</label>
            <input v-model="email" type="email" class="form-control" placeholder="email@example.com" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Mật khẩu</label>
            <input v-model="password" type="password" class="form-control" minlength="6" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Xác nhận mật khẩu</label>
            <input v-model="confirmPassword" type="password" class="form-control" minlength="6" required />
          </div>

          <button type="submit" class="btn btn-success w-100 py-2 fw-semibold">
            Tạo tài khoản
          </button>

          <p class="text-center mt-3">
            Đã có tài khoản?
            <RouterLink to="/login" class="fw-semibold">Đăng nhập</RouterLink>
          </p>

        </form>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const name = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");

const handleRegister = () => {
  if (password.value !== confirmPassword.value) {
    alert("Mật khẩu không khớp!");
    return;
  }
  console.log("Register:", name.value, email.value, password.value);
  // API register thực tế tại đây
};
</script>
