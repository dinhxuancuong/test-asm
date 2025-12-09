<template>
  <footer class="bg-dark text-light pt-5 pb-3 mt-5">
    <div class="container">
      <div class="row">
        <!-- Cột 1: Giới thiệu -->
        <div class="col-md-4 mb-4">
          <h5 class="text-uppercase mb-3">Về chúng tôi</h5>
          <p>
            Chúng tôi mang đến những sản phẩm và dịch vụ tốt nhất cho khách hàng, 
            hướng đến trải nghiệm và sự hài lòng tối đa.
          </p>
        </div>

        <!-- Cột 2: Liên kết nhanh -->
        <div class="col-md-4 mb-4">
          <h5 class="text-uppercase mb-3">Liên kết nhanh</h5>
          <ul class="list-unstyled">
            <li><a href="#" class="footer-link">Trang chủ</a></li>
            <li><a href="#" class="footer-link">Giới thiệu</a></li>
            <li><a href="#" class="footer-link">Sản phẩm</a></li>
            <li><a href="#" class="footer-link">Liên hệ</a></li>
          </ul>
        </div>

        <!-- Cột 3: Liên hệ -->
        <div class="col-md-4 mb-4">
          <h5 class="text-uppercase mb-3">Liên hệ</h5>
          <p><i class="bi bi-geo-alt"></i> 123 Đường ABC, TP. CT</p>
          <p><i class="bi bi-telephone"></i> 0123 456 789</p>
          <p><i class="bi bi-envelope"></i> cuongdxpc10808@example.com</p>

          <div class="d-flex gap-3 mt-3">
            <a href="#" class="social-icon"><i class="bi bi-facebook"></i></a>
            <a href="#" class="social-icon"><i class="bi bi-instagram"></i></a>
            <a href="#" class="social-icon"><i class="bi bi-twitter"></i></a>
            <a href="#" class="social-icon"><i class="bi bi-youtube"></i></a>
          </div>
        </div>
      </div>

      <div class="text-center mt-4 border-top border-secondary pt-3">
        <small>© 2025 ASM Company. All rights reserved.</small>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Không cần logic gì thêm
</script>

<style scoped>
.footer-link {
  color: #bbb;
  text-decoration: none;
}
.footer-link:hover {
  color: #fff;
  text-decoration: underline;
}
.social-icon {
  color: #bbb;
  font-size: 1.3rem;
  transition: 0.3s;
}
.social-icon:hover {
  color: #0d6efd;
}
.bi {
  margin-right: 8px;
}
</style>
