/* Module Plugin: Communication PECS (EN/BM) | Author: YANG JINKE (USM202504688) */
window.PPDK.ActivityRegistry.register({
  id: "communication",
  title: "Communication",
  titleBM: "Komunikasi (PECS)",
  icon: "💬",
  description: "Practice expressing needs and feelings with picture cards.",
  descriptionBM: "Berlatih menyatakan keperluan dan perasaan dengan kad gambar.",
  questions: [
    {
      visual: "💧",
      prompt: "If you feel thirsty, which card can you tap?",
      promptBM: "Jika anda rasa dahaga, kad manakah yang perlu disentuh?",
      options: [
        { label: "I want water", labelBM: "Saya mahu air", emoji: "🥤", isCorrect: true, spoken: "I want water, please.", spokenBM: "Saya mahu air, cikgu." },
        { label: "Time to sleep", labelBM: "Masa untuk tidur", emoji: "🛏️", isCorrect: false },
        { label: "Put on shoes", labelBM: "Pakai kasut", emoji: "👟", isCorrect: false }
      ]
    },
    {
      visual: "😊",
      prompt: "Tap a card to tell Cikgu how you feel right now!",
      promptBM: "Sentuh kad untuk beritahu Cikgu perasaan anda sekarang!",
      freeChoice: true,
      options: [
        { label: "I am happy", labelBM: "Saya gembira", emoji: "😊", isCorrect: true, spoken: "I am happy!", spokenBM: "Saya rasa gembira!", feedback: "😊 Thank you for sharing: I am happy!", feedbackBM: "😊 Terima kasih berkongsi: Saya gembira!" },
        { label: "I need a quiet break", labelBM: "Saya mahu rehat sekejap", emoji: "🌿", isCorrect: true, spoken: "I need a quiet break.", spokenBM: "Saya mahu rehat sekejap.", feedback: "🌿 Thank you for telling Cikgu: Quiet break!", feedbackBM: "🌿 Terima kasih beritahu Cikgu: Masa rehat!" },
        { label: "Help me, Cikgu", labelBM: "Tolong saya, Cikgu", emoji: "🙋", isCorrect: true, spoken: "Help me please, teacher.", spokenBM: "Tolong saya, cikgu.", feedback: "🙋 Great communication: Asking Cikgu for help!", feedbackBM: "🙋 Bagus sekali! Meminta bantuan Cikgu." }
      ]
    }
  ]
});
