<template>
  <section class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-5">

        <h2 class="fw-bold mb-4 text-center">Đăng nhập</h2>

        <form @submit.prevent="handleLogin">

          <div class="mb-3">
            <label class="form-label">Email</label>
            <input v-model="email" type="email" class="form-control" placeholder="email@example.com" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Mật khẩu</label>
            <input v-model="password" type="password" class="form-control" required />
          </div>

          <div class="d-flex justify-content-between align-items-center mb-3">
            <div>
              <input type="checkbox" id="rememberMe" v-model="rememberMe" />
              <label for="rememberMe">Ghi nhớ đăng nhập</label>
            </div>
            <RouterLink to="/forgot-password" class="text-decoration-none">Quên mật khẩu?</RouterLink>
          </div>

          <button type="submit" class="btn btn-primary w-100 py-2 fw-semibold">Đăng nhập</button>

          <p class="text-center mt-3">
            Chưa có tài khoản?
            <RouterLink to="/register" class="fw-semibold">Đăng ký</RouterLink>
          </p>

        </form>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const email = ref("");
const password = ref("");
const rememberMe = ref(false);

const handleLogin = () => {
  console.log("Login info:", email.value, password.value, rememberMe.value);
  // gọi API login thực tế tại đây
};
</script>
