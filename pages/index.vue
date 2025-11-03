<template>
  <div class="full-page-bg"> 
    <!-- Overlay бүдэгрүүлэлт -->
    <div class="overlay"></div>

    <!-- Form container, зурагны доор -->
    <div class="form-wrapper">
      <h1 class="title">🎉 Birthday Invite 🎂</h1>
      <InviteForm />
    </div>
  </div>
</template>

<style scoped>
.full-page-bg {
    min-height: 100vh;
    background-image: url('/image/bg10.png');
    background-size: cover;
    background-position: center;
    position: relative;
    display: flex;
    align-items: flex-end; /* Доош нь шахах */
    justify-content: center;
    padding-bottom: 4rem; /* Доош зай */
    overflow: hidden;
}

/* Overlay бүдэгрүүлэлт болон gradient glow effect */
.overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,0,150,0.25), rgba(0, 150, 255,0.25));
    backdrop-filter: brightness(0.6);
    z-index: 1;
}

/* Form-г зурагны доор байрлуулах */
.form-wrapper {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 800px;
    padding: 2rem;
    text-align: center;
    background-color: rgba(0, 0, 0, 0.4); /* Зураг харагдахаар тунгалаг хар */
    border-radius: 1rem;
    backdrop-filter: blur(8px); /* Blur нэмэх */
    box-shadow: 0 8px 30px rgba(0,0,0,0.3);
}

/* Title */
.title {
    font-size: 3rem;
    color: #ff69b4;
    text-shadow: 0 0 10px #ff69b4, 0 0 20px #ff69b4, 0 0 30px #ff69b4;
    margin-bottom: 2rem;
    font-family: 'Arial', sans-serif;
    animation: glowTitle 2s ease-in-out infinite alternate;
}

/* Glow animation */
@keyframes glowTitle {
  from { text-shadow: 0 0 5px #ff69b4, 0 0 10px #ff69b4, 0 0 15px #ff69b4; }
  to   { text-shadow: 0 0 20px #ff69b4, 0 0 40px #ff69b4, 0 0 60px #ff69b4; }
}
</style>
