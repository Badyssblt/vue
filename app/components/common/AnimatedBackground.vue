<template>
  <div class="fixed inset-0 -z-10 overflow-hidden bg-background">
    <div class="absolute w-[500px] h-[500px] rounded-full opacity-60 blur-[80px] animate-float-1"
      :style="{ background: 'var(--mesh-1)', top: '10%', left: '15%' }"
    />
    <div class="absolute w-[400px] h-[400px] rounded-full opacity-50 blur-[80px] animate-float-2"
      :style="{ background: 'var(--mesh-2)', top: '50%', right: '10%' }"
    />
    <div class="absolute w-[450px] h-[450px] rounded-full opacity-40 blur-[80px] animate-float-3"
      :style="{ background: 'var(--mesh-3)', bottom: '10%', left: '40%' }"
    />
    <div class="absolute w-[350px] h-[350px] rounded-full opacity-50 blur-[80px] animate-float-4"
      :style="{ background: 'var(--mesh-4)', top: '30%', left: '60%' }"
    />
  </div>
</template>

<style scoped>
@keyframes float-1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(60px, -40px) scale(1.1); }
  66% { transform: translate(-30px, 30px) scale(0.95); }
}
@keyframes float-2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(-50px, 50px) scale(0.9); }
  66% { transform: translate(40px, -20px) scale(1.05); }
}
@keyframes float-3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, 40px) scale(1.08); }
  66% { transform: translate(-60px, -30px) scale(0.92); }
}
@keyframes float-4 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(-40px, -50px) scale(1.05); }
  66% { transform: translate(50px, 20px) scale(0.95); }
}

.animate-float-1 { animation: float-1 20s ease-in-out infinite; }
.animate-float-2 { animation: float-2 25s ease-in-out infinite; }
.animate-float-3 { animation: float-3 22s ease-in-out infinite; }
.animate-float-4 { animation: float-4 18s ease-in-out infinite; }
</style>
