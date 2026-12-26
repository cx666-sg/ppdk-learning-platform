/* Module Plugin: Basic Literacy (EN/BM) | Author: Ma yifei (USM202504455) */
window.PPDK.ActivityRegistry.register({
  id: "basic-literacy",
  title: "Basic Literacy",
  titleBM: "Literasi Asas",
  icon: "📖",
  description: "Match everyday words and letters with clear pictures.",
  descriptionBM: "Padankan perkataan harian dengan gambar yang jelas.",
  questions: [
    {
      visual: "🍎",
      prompt: "Which word matches this picture?",
      promptBM: "Perkataan manakah yang padan dengan gambar ini?",
      options: [
        { label: "Apple", labelBM: "Epal", emoji: "🍎", isCorrect: true, spoken: "A is for Apple! Great job!", spokenBM: "Betul! Ini buah Epal!" },
        { label: "Ball", labelBM: "Bola", emoji: "⚽", isCorrect: false },
        { label: "Cat", labelBM: "Kucing", emoji: "🐱", isCorrect: false }
      ]
    },
    {
      visual: "🐱",
      prompt: "Find the word for this friendly animal.",
      promptBM: "Cari perkataan untuk haiwan comel ini.",
      options: [
        { label: "Sun", labelBM: "Matahari", emoji: "☀️", isCorrect: false },
        { label: "Cat", labelBM: "Kucing", emoji: "🐱", isCorrect: true, spoken: "Yes! That is a Cat!", spokenBM: "Syabas! Itu ialah Kucing!" },
        { label: "Cup", labelBM: "Cawan", emoji: "🥤", isCorrect: false }
      ]
    },
    {
      visual: "☀️",
      prompt: "What shines bright in the sky?",
      promptBM: "Apakah yang bersinar terang di langit?",
      options: [
        { label: "Bus", labelBM: "Bas", emoji: "🚌", isCorrect: false },
        { label: "Book", labelBM: "Buku", emoji: "📘", isCorrect: false },
        { label: "Sun", labelBM: "Matahari", emoji: "☀️", isCorrect: true, spoken: "Wonderful! It is the Sun!", spokenBM: "Hebat! Itu ialah Matahari!" }
      ]
    }
  ]
});
