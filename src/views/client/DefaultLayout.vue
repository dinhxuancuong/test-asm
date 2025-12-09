<script setup>
import Header from '../../components/Header.vue';
import Footer from '../../components/Footer.vue';
import Banner from '../../components/Banner.vue';

</script>

<template>
  <Header />
  <Banner />
  <div  class="container-fluid px-4">
    <!-- <Home /> -->
     <RouterView> </RouterView>
  </div>
  <Footer />
</template>