<template>
  <nav class="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
    <div class="container px-4">
      
      <!-- Logo -->
      <RouterLink class="navbar-brand fw-bold fs-4 brand-logo" to="/">
        <span class="brand-gradient">XuanCuong</span>
      </RouterLink>

      <!-- Toggle mobile -->
      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNav">

        <!-- LEFT: MENU -->
        <ul class="navbar-nav mb-2 mb-lg-0 d-flex gap-2 ms-auto me-auto">
          <li class="nav-item">
            <RouterLink class="nav-link px-3 py-2 rounded-pill" to="/">
              <i class="fa-solid fa-house me-1"></i> Trang chủ
            </RouterLink>
          </li>

          <li class="nav-item">
            <RouterLink class="nav-link px-3 py-2 rounded-pill" to="/product">
              <i class="fa-solid fa-box-open me-1"></i> Sản phẩm
            </RouterLink>
          </li>

          <li class="nav-item">
            <RouterLink class="nav-link px-3 py-2 rounded-pill" to="/about">
              <i class="fa-solid fa-circle-info me-1"></i> Giới thiệu
            </RouterLink>
          </li>

          <li class="nav-item">
            <RouterLink class="nav-link px-3 py-2 rounded-pill" to="/contact">
              <i class="fa-solid fa-phone me-1"></i> Liên hệ
            </RouterLink>
          </li>
        </ul>

        <!-- RIGHT: USER / CART -->
        <ul class="navbar-nav d-flex align-items-center gap-2">

          <!-- Search -->
          <li class="nav-item d-none d-lg-block">
            <button class="btn btn-light rounded-pill px-3">
              <i class="fa-solid fa-magnifying-glass"></i>
            </button>
          </li>

          <!-- Cart -->
          <li class="nav-item position-relative">
            <RouterLink class="btn btn-light rounded-pill px-3 cart-btn" to="/cart">
              <i class="fa-solid fa-cart-shopping"></i>
              <!-- Badge giỏ hàng -->
              <span 
                v-if="cartQty > 0"
                class="badge bg-danger rounded-pill position-absolute cart-badge"
              >
                {{ cartQty }}
              </span>
            </RouterLink>
          </li>

          <!-- Nếu CHƯA đăng nhập -->
          <template v-if="!isLoggedIn">
            <li class="nav-item">
              <RouterLink class="btn btn-outline-primary rounded-pill px-4" to="/login">
                <i class="fa-solid fa-right-to-bracket me-1"></i> Đăng nhập
              </RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="btn btn-primary rounded-pill px-4 btn-gradient" to="/register">
                <i class="fa-solid fa-user-plus me-1"></i> Đăng ký
              </RouterLink>
            </li>
          </template>

          <!-- Nếu ĐÃ đăng nhập -->
          <template v-else>
            <li class="nav-item dropdown">
              <a 
                class="btn btn-light rounded-pill px-3 dropdown-toggle user-dropdown" 
                href="#" 
                role="button"
                data-bs-toggle="dropdown"
              >
                <i class="fa-solid fa-user-circle me-2"></i>
                <span class="fw-semibold">{{ user.name }}</span>
              </a>

              <ul class="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-3 mt-2">
                <li class="dropdown-header text-muted small">
                  <i class="fa-solid fa-circle-user me-1"></i> Tài khoản
                </li>
                
                <li>
                  <RouterLink class="dropdown-item rounded-2 my-1" to="/profile">
                    <i class="fa-solid fa-id-card me-2 text-primary"></i> Hồ sơ cá nhân
                  </RouterLink>
                </li>

                <li>
                  <RouterLink class="dropdown-item rounded-2 my-1" to="/orders">
                    <i class="fa-solid fa-clipboard-list me-2 text-success"></i> Đơn hàng của tôi
                  </RouterLink>
                </li>

                <li>
                  <RouterLink class="dropdown-item rounded-2 my-1" to="/wishlist">
                    <i class="fa-solid fa-heart me-2 text-danger"></i> Yêu thích
                  </RouterLink>
                </li>

                <li>
                  <RouterLink class="dropdown-item rounded-2 my-1" to="/settings">
                    <i class="fa-solid fa-gear me-2 text-secondary"></i> Cài đặt
                  </RouterLink>
                </li>

                <li><hr class="dropdown-divider my-2" /></li>

                <li>
                  <button class="dropdown-item rounded-2 text-danger fw-semibold" @click="logout">
                    <i class="fa-solid fa-right-from-bracket me-2"></i> Đăng xuất
                  </button>
                </li>
              </ul>
            </li>
          </template>

        </ul>
      </div>

    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";

// GIẢ LẬP (bạn kết nối API thật sau)
const isLoggedIn = ref(true); // Đổi thành true để xem dropdown
const user = ref({ name: "Xuân Cường" });

// Số lượng giỏ hàng
const cartQty = ref(5);

// Logout
const logout = () => {
  isLoggedIn.value = false;
  alert("Bạn đã đăng xuất thành công!");
};
</script>

<style scoped>
.navbar {
  font-size: 15px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

/* Brand Logo */
.brand-logo {
  transition: transform 0.3s ease;
}

.brand-logo:hover {
  transform: scale(1.05);
}

.brand-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Nav Links */
.nav-link {
  font-weight: 500;
  color: #495057;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link:hover {
  background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
  color: #667eea;
  transform: translateY(-2px);
}

.nav-link.router-link-active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white !important;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

/* Buttons */
.btn {
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

.btn-gradient:hover {
  background: linear-gradient(135deg, #5568d3 0%, #653a8b 100%);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.btn-outline-primary {
  border-width: 2px;
}

.btn-outline-primary:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
}

/* Cart Button */
.cart-btn {
  position: relative;
  transition: all 0.3s ease;
}

.cart-btn:hover {
  background: #f8f9fa;
  transform: translateY(-2px);
}

.cart-badge {
  top: -5px;
  right: -5px;
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 600;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

/* User Dropdown */
.user-dropdown {
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.user-dropdown:hover {
  border-color: #667eea;
  background: white;
}

/* Dropdown Menu */
.dropdown-menu {
  min-width: 260px;
  padding: 12px;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-header {
  padding: 8px 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.dropdown-item {
  padding: 10px 16px;
  font-size: 14px;
  transition: all 0.2s ease;
  margin: 0 4px;
}

.dropdown-item:hover {
  background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
  transform: translateX(5px);
}

.dropdown-item i {
  width: 20px;
  text-align: center;
}

/* Responsive */
@media (max-width: 991px) {
  .navbar-nav {
    padding: 16px 0;
  }
  
  .nav-item {
    margin: 4px 0;
  }

  .btn {
    width: 100%;
    margin: 4px 0;
  }
}

/* Sticky Navbar Effect */
.sticky-top {
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.08);
}
</style>