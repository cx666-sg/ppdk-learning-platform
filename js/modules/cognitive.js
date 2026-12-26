/* Module Plugin: Cognitive Skills (EN/BM) | Author: YANG JINKE (USM202504688) */
window.PPDK.ActivityRegistry.register({
  id: "cognitive",
  title: "Cognitive Skills",
  titleBM: "Kemahiran Kognitif",
  icon: "🧩",
  description: "Match shapes, colors, and simple visual patterns.",
  descriptionBM: "Padankan bentuk, warna, dan corak mudah.",
  questions: [
    {
      visual: "🔵",
      prompt: "Tap the matching Blue Circle.",
      promptBM: "Sentuh Bulatan Biru yang sama.",
      options: [
        { label: "Blue Circle", labelBM: "Bulatan Biru", emoji: "🔵", isCorrect: true, spoken: "Correct! Blue circle!", spokenBM: "Betul! Bulatan biru!" },
        { label: "Red Square", labelBM: "Segi Empat Merah", emoji: "🟥", isCorrect: false },
        { label: "Yellow Star", labelBM: "Bintang Kuning", emoji: "⭐", isCorrect: false }
      ]
    },
    {
      visual: "🟥 🔵 🟥 ❓",
      prompt: "What comes next in the pattern?",
      promptBM: "Apakah bentuk seterusnya dalam corak ini?",
      options: [
        { label: "Blue Circle", labelBM: "Bulatan Biru", emoji: "🔵", isCorrect: true, spoken: "Smart pattern matching! Blue circle!", spokenBM: "Pandai! Seterusnya ialah bulatan biru!" },
        { label: "Green Square", labelBM: "Segi Empat Hijau", emoji: "🟩", isCorrect: false },
        { label: "Red Square", labelBM: "Segi Empat Merah", emoji: "🟥", isCorrect: false }
      ]
    }
  ]
});
