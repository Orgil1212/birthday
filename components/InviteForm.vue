<template>
  <div class="full-page-bg">

    <div v-for="(image, index) in images" :key="index" 
         class="absolute inset-0 transition-opacity duration-1000 ease-in-out">
      <img :src="image" class="w-full h-full object-cover" 
           :class="currentImage === index ? 'opacity-100' : 'opacity-0'" />
    </div>

    <div class="overlay"></div>

    <div class="form-wrapper">
      <h1 class="title">✨ 3-НЭГДЭЛ: CYBER NIGHT! ✨</h1>
      
      <p class="main-text mb-6">
        Эрхэм найз нөхөд өө, энэ жилийн хамгийн **онцгой баярыг** хамтдаа тэмдэглэе!
      </p>

      <div class="info-container"> 
        <div class="info-section">
          <div class="name-list">
              <span class="neon-name neon-blue">Д.Бат-очир</span>
              <span class="neon-name neon-pink">Д.Батдэлгэр</span>
              <span class="neon-name neon-green">Ө.Оргил</span>
          </div>
          
          <div class="details-box">
              <p class="detail-label">ХЭЗЭЭ:</p>
              <p class="detail-value neon-pink">2025.11.29 <span class="text-gray-300">(Бямба гараг)</span></p>
              <p class="detail-label mt-2">ЦАГ:</p>
              <p class="detail-value neon-blue">20:00 цагаас</p>
              <p class="detail-label mt-2">ХААНА:</p>
              <p class="detail-value neon-green">[Хаяг DM-ээр]</p>
          </div>
        </div>
      </div>
      
      <p class="main-text mt-8 mb-4">
        Сэтгэл сэргээсэн хөгжим, тансаг коктейль, мартагдашгүй мөчүүд хүлээж байна!
      </p>

      <div class="form-container">
        <form @submit.prevent="submit" class="space-y-5 text-left">
          <div>
            <label class="block mb-1 text-purple-200">Таны нэр</label>
            <input v-model="yourName" type="text" placeholder="Нэрээ энд бичнэ үү..." required
              class="w-full px-4 py-3 rounded-lg bg-purple-900/30 text-white focus:ring-2 focus:ring-purple-300" />
          </div>

          <div>
            <label class="block mb-1 text-purple-200">Найзын нэр (Таныг хэн урьсан бэ?)</label>
            <select v-model="friendName" required
              class="w-full px-4 py-3 rounded-lg bg-purple-900/30 text-white focus:ring-2 focus:ring-purple-300">
              <option value="" disabled>Сонгоно уу</option>
              <option v-for="name in allowedNames" :key="name" :value="name">{{ name }}</option>
            </select>
          </div>

          <div>
            <label class="block mb-1 text-purple-200">Таны и-мэйл (Хаяг руу илгээгдэх)</label>
            <input v-model="friendEmail" type="email" placeholder="email@example.com" required
              class="w-full px-4 py-3 rounded-lg bg-purple-900/30 text-white focus:ring-2 focus:ring-purple-300" />
          </div>

          <button type="submit"
            :disabled="!yourName || !friendName || !friendEmail"
            class="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-400 rounded-xl text-white font-semibold
                    hover:from-purple-400 hover:to-purple-300 transition duration-300 transform hover:scale-105">
            Урилга баталгаажуулах ✨
          </button>

          <div v-if="successMessage" class="text-green-300 text-center mt-2 font-bold">{{ successMessage }}</div>
          <div v-if="errorMessage" class="text-red-300 text-center mt-2 font-bold">{{ errorMessage }}</div>
        </form>
      </div>
    </div>

  </div>
</template>
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const allowedNames = ['Д.Бат-очир', 'Д.Батдэлгэр', 'Ө.Оргил']
const yourName = ref('')
const friendName = ref('')
const friendEmail = ref('')
const successMessage = ref('')
const errorMessage = ref('')

// const images = [
//   '/image/bg1.JPG','/image/bg2.JPG','/image/bg3.JPG','/image/bg4.jpeg','/image/bg5.jpeg',
//   '/image/bg6.jpeg','/image/bg7.jpeg','/image/bg8.jpeg','/image/bg9.jpg'
// ]
const currentImage = ref(0)
let intervalId = null

onMounted(() => {
  intervalId = setInterval(() => {
    currentImage.value = (currentImage.value + 1) % images.length
  }, 4000)
})
onUnmounted(() => clearInterval(intervalId))

async function submit() {
  try {
    // '/api/sendEmail' руу data илгээх хэсэг
    await $fetch('/api/sendEmail', {
      method: 'POST',
      body: { yourName: yourName.value, friendName: friendName.value, friendEmail: friendEmail.value }
    })
    successMessage.value = 'Имэйлүүд амжилттай илгээгдлээ! 🎉 Та хаягаа шалгана уу.'
    errorMessage.value = ''
    yourName.value = ''
    friendName.value = ''
    friendEmail.value = ''
  } catch (err) {
    errorMessage.value = 'Имэйл илгээхэд алдаа гарлаа 😢 Уг арга хэмжээний зохион байгуулагчтай холбогдоно уу.'
    successMessage.value = ''
  }
}
</script>

<style scoped>
/* (Эхний хэсэг хэвээр) */
.full-page-bg {
  min-height: 100vh;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-end; 
  padding-bottom: 4rem;
  overflow: hidden;
}
.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,0,150,0.25), rgba(0,150,255,0.25));
  backdrop-filter: brightness(0.6); 
  z-index: 1;
}

/* Үндсэн хүрээ - Гэрэлтэлт */
.form-wrapper {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 700px;
  padding: 2rem; /* Бага зэрэг багасгасан */
  text-align: center;
  background-color: rgba(0,0,0,0.5); /* Бага зэрэг тунгалаг */
  border-radius: 1.5rem; 
  backdrop-filter: blur(8px); 
  box-shadow: 0 10px 40px rgba(255,105,180,0.5); 
  border: 1px solid rgba(255, 255, 255, 0.1); 
}

/* Гарчиг (Хэвээр) */
.title {
  font-size: 3.5rem; 
  color: #fff; 
  text-shadow: 0 0 15px #ff69b4, 0 0 30px #ff69b4, 0 0 50px #ff69b4;
  margin-bottom: 2rem;
  font-family: 'Arial Black', sans-serif;
  animation: glowTitle 2.5s ease-in-out infinite alternate;
}
@keyframes glowTitle {
  from { text-shadow: 0 0 5px #ff69b4, 0 0 10px #ff69b4, 0 0 15px #ff69b4; }
  to   { text-shadow: 0 0 20px #ff69b4, 0 0 40px #ff69b4, 0 0 60px #ff69b4; }
}
.main-text {
  color: #d1d5db; 
  font-size: 1.1rem;
  line-height: 1.6;
}

/* ********************************************** */
/* 1. МЭДЭЭЛЛИЙН ХЭСЭГ (INFO CONTAINER) - Тодотгосон */
/* ********************************************** */
.info-container {
    background-color: rgba(0, 0, 0, 0.4); /* Бага зэрэг хар дэвсгэр */
    padding: 1.5rem 1rem;
    border-radius: 0.75rem;
    /* Тод неон хүрээ нэмсэн */
    border: 2px solid #ff69b4; 
    box-shadow: 0 0 15px rgba(255,105,180,0.8);
    margin-bottom: 1.5rem;
}

.info-section {
    display: flex;
    justify-content: space-around;
    align-items: center;
}

.name-list {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding-right: 1.5rem;
    border-right: 1px solid rgba(255, 255, 255, 0.3); /* Тод тусгаарлагч */
}

.details-box {
    text-align: left;
    padding-left: 1.5rem;
}

.detail-label {
    color: #ff69b4;
    font-size: 0.9rem;
    font-weight: bold;
    letter-spacing: 1px;
}
.detail-value {
    font-size: 1.3rem;
    font-weight: 700;
}

/* Нэрс (Хэвээр) */
.neon-name {
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.2;
}
.neon-blue {
    color: #81d4fa;
    text-shadow: 0 0 5px #03a9f4, 0 0 10px #03a9f4;
}
.neon-pink {
    color: #f48fb1;
    text-shadow: 0 0 5px #ff4081, 0 0 10px #ff4081;
}
.neon-green {
    color: #a7ffeb;
    text-shadow: 0 0 5px #00e676, 0 0 10px #00e676;
}

/* ********************************************** */
/* 2. ФОРМЫН ХЭСЭГ (FORM CONTAINER) - Ялгасан */
/* ********************************************** */
.form-container {
    background-color: rgba(0, 0, 0, 0.7); /* Илүү бараан дэвсгэр */
    padding: 1.5rem;
    border-radius: 0.75rem;
    border: 1px solid rgba(255, 255, 255, 0.15); /* Бага зэрэг цагаан хүрээ */
}

/* Баталгаажуулах товчлуур (Хэвээр) */
button[type="submit"]:hover {
    box-shadow: 0 0 15px rgba(255,105,180,0.8);
}

@media (max-width: 640px) {
    .info-section {
        flex-direction: column;
    }
    .name-list {
        padding-right: 0;
        border-right: none;
        margin-bottom: 1.5rem;
    }
    .details-box {
        padding-left: 0;
    }
    .title {
        font-size: 2.5rem;
    }
}
</style>