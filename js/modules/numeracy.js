/* Module Plugin: Numeracy (EN/BM) | Author: Ma yifei (USM202504455) */
window.PPDK.ActivityRegistry.register({
  id: "numeracy",
  title: "Numeracy",
  titleBM: "Numerasi (Mengira)",
  icon: "🔢",
  description: "Count calm visual objects and tap the matching number.",
  descriptionBM: "Kira objek dengan tenang dan sentuh nombor yang betul.",
  questions: [
    {
      visual: "⭐ ⭐",
      prompt: "How many stars do you see?",
      promptBM: "Berapakah bilangan bintang yang anda lihat?",
      options: [
        { label: "1", labelBM: "1 (Satu)", isCorrect: false },
        { label: "2", labelBM: "2 (Dua)", isCorrect: true, spoken: "Two stars! Awesome counting!", spokenBM: "Dua bintang! Pandai mengira!" },
        { label: "4", labelBM: "4 (Empat)", isCorrect: false }
      ]
    },
    {
      visual: "🍌 🍌 🍌",
      prompt: "Count the bananas.",
      promptBM: "Kira bilangan pisang ini.",
      options: [
        { label: "3", labelBM: "3 (Tiga)", isCorrect: true, spoken: "Three bananas! Well done!", spokenBM: "Tiga biji pisang! Syabas!" },
        { label: "5", labelBM: "5 (Lima)", isCorrect: false },
        { label: "2", labelBM: "2 (Dua)", isCorrect: false }
      ]
    },
    {
      visual: "🎈 🎈 🎈 🎈",
      prompt: "How many balloons are floating?",
      promptBM: "Berapakah belon yang terapung?",
      options: [
        { label: "2", labelBM: "2 (Dua)", isCorrect: false },
        { label: "3", labelBM: "3 (Tiga)", isCorrect: false },
        { label: "4", labelBM: "4 (Empat)", isCorrect: true, spoken: "Four balloons! You did it!", spokenBM: "Empat belon! Bagus sekali!" }
      ]
    }
  ]
});
