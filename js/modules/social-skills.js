/* Module Plugin: Social Skills — Malaysian Culture (EN/BM) | Author: YANG JINKE (USM202504688) */
window.PPDK.ActivityRegistry.register({
  id: "social-skills",
  title: "Social Skills",
  titleBM: "Kemahiran Sosial",
  icon: "🤝",
  description: "Practice respectful Malaysian greetings, sharing, and taking turns.",
  descriptionBM: "Berlatih ucapan sopan, berkongsi, dan bergilir dengan kawan.",
  questions: [
    {
      visual: "👋",
      prompt: "You arrive at PPDK USM and see Cikgu in the morning. What is polite?",
      promptBM: "Anda sampai di PPDK USM dan nampak Cikgu pada waktu pagi. Apakah yang sopan?",
      options: [
        { label: "Smile & say Good Morning, Cikgu!", labelBM: "Senyum & ucap Selamat Pagi, Cikgu!", emoji: "👋", isCorrect: true, spoken: "Good morning, Cikgu! Very polite!", spokenBM: "Selamat pagi, Cikgu! Sangat sopan!" },
        { label: "Hide behind chair", labelBM: "Sembunyi di belakang kerusi", emoji: "🪑", isCorrect: false },
        { label: "Push friend", labelBM: "Tolak kawan", emoji: "🚫", isCorrect: false }
      ]
    },
    {
      visual: "🧸",
      prompt: "Both you and your friend want to play with the blocks. What is friendly?",
      promptBM: "Anda dan kawan mahu bermain blok bersama. Apakah sikap yang baik?",
      options: [
        { label: "Take turns & share", labelBM: "Bergilir & berkongsi", emoji: "🤝", isCorrect: true, spoken: "Taking turns and sharing makes everyone happy!", spokenBM: "Bergilir dan berkongsi membuat semua gembira!" },
        { label: "Shout loudly", labelBM: "Menjerit kuat", emoji: "📢", isCorrect: false },
        { label: "Run away", labelBM: "Lari jauh", emoji: "🏃", isCorrect: false }
      ]
    }
  ]
});
