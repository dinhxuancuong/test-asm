<template>
  <div class="banner-wrapper mb-5">
    <div id="bannerCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="4000">
      
      <!-- Indicators -->
      <div class="carousel-indicators">
        <button type="button" data-bs-target="#bannerCarousel" data-bs-slide-to="0" class="active"></button>
        <button type="button" data-bs-target="#bannerCarousel" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#bannerCarousel" data-bs-slide-to="2"></button>
      </div>

      <div class="carousel-inner">
        <!-- Slide 1 -->
        <div class="carousel-item active">
          <img src="https://picsum.photos/1200/500?random=1" class="d-block w-100" alt="Banner 1">
          <div class="carousel-overlay"></div>
          <div class="carousel-caption-custom">
            <h1 class="display-4 fw-bold mb-3 animate-slide-up">Giảm giá mùa hè 🔥</h1>
            <p class="lead mb-4 animate-slide-up-delay">Giảm đến 50% cho tất cả sản phẩm công nghệ</p>
            <button class="btn btn-light btn-lg rounded-pill px-5 animate-slide-up-delay-2">
              Mua ngay <i class="fa-solid fa-arrow-right ms-2"></i>
            </button>
          </div>
        </div>

        <!-- Slide 2 -->
        <div class="carousel-item">
          <img src="https://picsum.photos/1200/500?random=2" class="d-block w-100" alt="Banner 2">
          <div class="carousel-overlay"></div>
          <div class="carousel-caption-custom">
            <h1 class="display-4 fw-bold mb-3 animate-slide-up">Sản phẩm mới 2024 ✨</h1>
            <p class="lead mb-4 animate-slide-up-delay">Khám phá những công nghệ tiên tiến nhất</p>
            <button class="btn btn-light btn-lg rounded-pill px-5 animate-slide-up-delay-2">
              Khám phá <i class="fa-solid fa-arrow-right ms-2"></i>
            </button>
          </div>
        </div>

        <!-- Slide 3 -->
        <div class="carousel-item">
          <img src="https://picsum.photos/1200/500?random=3" class="d-block w-100" alt="Banner 3">
          <div class="carousel-overlay"></div>
          <div class="carousel-caption-custom">
            <h1 class="display-4 fw-bold mb-3 animate-slide-up">Miễn phí vận chuyển 🚚</h1>
            <p class="lead mb-4 animate-slide-up-delay">Áp dụng cho mọi đơn hàng từ 500.000đ</p>
            <button class="btn btn-light btn-lg rounded-pill px-5 animate-slide-up-delay-2">
              Xem thêm <i class="fa-solid fa-arrow-right ms-2"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Navigation Buttons -->
      <button class="carousel-control-prev" type="button" data-bs-target="#bannerCarousel" data-bs-slide="prev">
        <span class="carousel-control-icon">
          <i class="fa-solid fa-chevron-left"></i>
        </span>
        <span class="visually-hidden">Trước</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#bannerCarousel" data-bs-slide="next">
        <span class="carousel-control-icon">
          <i class="fa-solid fa-chevron-right"></i>
        </span>
        <span class="visually-hidden">Sau</span>
      </button>
    </div>
  </div>
</template>

<script setup>
// Bootstrap tự xử lý carousel
</script>

<style scoped>
.banner-wrapper {
  padding: 0 15px;
}

.carousel {
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  position: relative;
}

/* Carousel Fade Effect */
.carousel-fade .carousel-item {
  opacity: 0;
  transition: opacity 0.8s ease-in-out;
}

.carousel-fade .carousel-item.active {
  opacity: 1;
}

/* Images */
.carousel img {
  object-fit: cover;
  height: 500px;
  width: 100%;
  filter: brightness(0.85);
}

/* Overlay */
.carousel-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.6) 0%, rgba(118, 75, 162, 0.6) 100%);
  z-index: 1;
}

/* Custom Caption */
.carousel-caption-custom {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  z-index: 2;
  width: 80%;
  max-width: 800px;
}

.carousel-caption-custom h1 {
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  font-size: 3.5rem;
}

.carousel-caption-custom p {
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  font-size: 1.5rem;
}

.carousel-caption-custom .btn {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  font-weight: 600;
}

.carousel-caption-custom .btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
}

/* Animations */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.carousel-item.active .animate-slide-up {
  animation: slideUp 0.8s ease-out;
}

.carousel-item.active .animate-slide-up-delay {
  animation: slideUp 0.8s ease-out 0.2s both;
}

.carousel-item.active .animate-slide-up-delay-2 {
  animation: slideUp 0.8s ease-out 0.4s both;
}

/* Indicators */
.carousel-indicators {
  z-index: 3;
  margin-bottom: 30px;
}

.carousel-indicators button {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid white;
  background-color: transparent;
  opacity: 0.5;
  transition: all 0.3s ease;
}

.carousel-indicators button.active {
  opacity: 1;
  background-color: white;
  width: 40px;
  border-radius: 10px;
}

/* Navigation Buttons */
.carousel-control-prev,
.carousel-control-next {
  width: 60px;
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 3;
}

.carousel:hover .carousel-control-prev,
.carousel:hover .carousel-control-next {
  opacity: 1;
}

.carousel-control-icon {
  background: rgba(255, 255, 255, 0.9);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #667eea;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.carousel-control-icon:hover {
  background: white;
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

/* Responsive */
@media (max-width: 768px) {
  .carousel img {
    height: 350px;
  }

  .carousel-caption-custom h1 {
    font-size: 2rem;
  }

  .carousel-caption-custom p {
    font-size: 1rem;
  }

  .carousel-caption-custom .btn {
    font-size: 0.9rem;
    padding: 10px 30px;
  }
}

@media (max-width: 576px) {
  .carousel img {
    height: 300px;
  }

  .carousel-caption-custom h1 {
    font-size: 1.5rem;
  }

  .carousel-caption-custom p {
    font-size: 0.9rem;
  }
}
</style>