/* Module Plugin: Basic Living Skills (EN/BM) | Author: YANG JINKE (USM202504688) */
window.PPDK.ActivityRegistry.register({
  id: "basic-living",
  title: "Basic Living",
  titleBM: "Pengurusan Diri",
  icon: "🪥",
  description: "Learn everyday self-care and daily routine steps.",
  descriptionBM: "Belajar langkah penjagaan diri dan rutin harian.",
  questions: [
    {
      visual: "🍽️",
      prompt: "What should we do right before eating a meal?",
      promptBM: "Apakah yang perlu kita lakukan sebelum makan?",
      options: [
        { label: "Wash hands", labelBM: "Basuh tangan", emoji: "🧼", isCorrect: true, spoken: "Yes! Always wash hands with soap before eating!", spokenBM: "Betul! Sentiasa basuh tangan sebelum makan!" },
        { label: "Jump on bed", labelBM: "Lompat atas katil", emoji: "🛏️", isCorrect: false },
        { label: "Throw toys", labelBM: "Baling mainan", emoji: "🧸", isCorrect: false }
      ]
    },
    {
      visual: "🌙",
      prompt: "Before going to sleep, how do we keep our teeth clean?",
      promptBM: "Sebelum tidur, bagaimanakah kita menjaga kebersihan gigi?",
      options: [
        { label: "Eat candy", labelBM: "Makan gula-gula", emoji: "🍬", isCorrect: false },
        { label: "Brush teeth", labelBM: "Gosok gigi", emoji: "🪥", isCorrect: true, spoken: "Great routine! Brush your teeth before bed!", spokenBM: "Rutin yang hebat! Gosok gigi sebelum tidur!" },
        { label: "Wear a hat", labelBM: "Pakai topi", emoji: "🧢", isCorrect: false }
      ]
    }
  ]
});
