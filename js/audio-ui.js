/* ==========================================================================
 * Module: Humanising HCI (EN/BM Culture & Social Cues) + <100ms Audio Engine
 * Author: Li Jianzheng (USM202504353)
 * Course Alignment: Humanising HCI (Dr. Nursakirah) + Performance (<100ms)
 * ========================================================================== */

window.PPDK = window.PPDK || {};

(function (PPDK) {
  var audioCtx = null;
  var soundEnabled = true;
  var currentLang = "en"; // "en" (English) or "bm" (Bahasa Melayu)

  var UI_TEXT = {
    en: {
      welcomeTitle: "Welcome to PPDK USM Learning Space",
      welcomeSub: "Tap your picture to start learning, or sign in as Cikgu (Teacher).",
      studentPickLabel: "Student Learners (Tap Your Avatar — Minimal Input)",
      teacherDivider: "Cikgu / Teacher Access (RBAC Protected)",
      teacherLoginBtn: "👩‍🏫 Teacher Dashboard Login",
      usernameLabel: "Username",
      passwordLabel: "Password",
      signInBtn: "Sign In as Teacher",
      cancelBtn: "Cancel",
      childHomeSub: "Choose a calm activity to play and earn stars.",
      starsWord: "Stars",
      backBtn: "⬅ Back",
      hearAgainBtn: "🔊 Hear Again",
      dashTitle: "PPDK Cikgu / Teacher Dashboard",
      dashSub: "Track student progress, award stars, and verify quality attributes via Moore's Quality Model.",
      switchUser: "Switch User",
      langBtn: "🌐 Bahasa: EN"
    },
    bm: {
      welcomeTitle: "Selamat Datang ke Ruang Belajar PPDK USM",
      welcomeSub: "Sentuh gambar anda untuk mula belajar, atau log masuk sebagai Cikgu.",
      studentPickLabel: "Murid PPDK (Sentuh Gambar Anda)",
      teacherDivider: "Akses Cikgu / Guru (Dilindungi RBAC)",
      teacherLoginBtn: "👩‍🏫 Log Masuk Papan Pemuka Cikgu",
      usernameLabel: "Nama Pengguna",
      passwordLabel: "Kata Laluan",
      signInBtn: "Log Masuk Cikgu",
      cancelBtn: "Batal",
      childHomeSub: "Pilih aktiviti yang tenang untuk bermain dan kumpul bintang.",
      starsWord: "Bintang",
      backBtn: "⬅ Kembali",
      hearAgainBtn: "🔊 Dengar Lagi",
      dashTitle: "Papan Pemuka Cikgu PPDK USM",
      dashSub: "Pantau kemajuan murid, beri bintang galakan, dan semak bukti kualiti (Moore's Quality Model).",
      switchUser: "Tukar Pengguna",
      langBtn: "🌐 Bahasa: BM"
    }
  };

  function ensureAudioContext() {
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }

  // Synthesize instant local chime (0ms network overhead, <10ms execution)
  function playChime(type) {
    if (!soundEnabled) return;
    ensureAudioContext();
    if (!audioCtx) return;

    var now = audioCtx.currentTime;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === "success") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === "encourage") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(330, now);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    }
  }

  // Culturally responsive voice feedback (en-US / ms-MY)
  function speak(text) {
    if (!soundEnabled) return;
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        var utter = new SpeechSynthesisUtterance(text);
        utter.lang = currentLang === "bm" ? "ms-MY" : "en-US";
        utter.rate = 0.88;
        utter.pitch = 1.05;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    }
  }

  function applyLanguage() {
    var dict = UI_TEXT[currentLang] || UI_TEXT.en;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key]) nodes[i].textContent = dict[key];
    }
    var btnLang = document.getElementById("btn-toggle-lang");
    if (btnLang) btnLang.textContent = dict.langBtn;

    var btnLogout = document.getElementById("btn-logout");
    if (btnLogout) btnLogout.textContent = dict.switchUser;

    if (PPDK.AuthOffline) PPDK.AuthOffline.updateNetworkUI();
    if (PPDK.ActivityCore) PPDK.ActivityCore.refreshActiveView();
  }

  function bindAccessibilityControls() {
    var btnLang = document.getElementById("btn-toggle-lang");
    if (btnLang) {
      btnLang.addEventListener("click", function () {
        var t0 = performance.now();
        currentLang = currentLang === "en" ? "bm" : "en";
        applyLanguage();
        playChime("tap");
        if (PPDK.AuthOffline) {
          PPDK.AuthOffline.recordPerfMetric("Switch Culture/Lang (" + currentLang.toUpperCase() + ")", performance.now() - t0);
        }
      });
    }

    var btnContrast = document.getElementById("btn-toggle-contrast");
    if (btnContrast) {
      btnContrast.addEventListener("click", function () {
        var t0 = performance.now();
        document.body.classList.toggle("high-contrast");
        var isHC = document.body.classList.contains("high-contrast");
        btnContrast.textContent = isHC ? "Calm Theme" : "High Contrast";
        playChime("tap");
        if (PPDK.AuthOffline) {
          PPDK.AuthOffline.recordPerfMetric("Toggle High Contrast", performance.now() - t0);
        }
      });
    }

    var btnSound = document.getElementById("btn-toggle-sound");
    if (btnSound) {
      btnSound.addEventListener("click", function () {
        soundEnabled = !soundEnabled;
        btnSound.textContent = soundEnabled ? "🔊 Sound: ON" : "🔇 Sound: OFF";
        if (soundEnabled) playChime("tap");
      });
    }

    applyLanguage();
  }

  PPDK.AudioUI = {
    playChime: playChime,
    speak: speak,
    getLang: function () { return currentLang; },
    pick: function (enText, bmText) {
      return currentLang === "bm" && bmText ? bmText : enText;
    },
    isSoundEnabled: function () { return soundEnabled; }
  };

  document.addEventListener("DOMContentLoaded", bindAccessibilityControls);
})(window.PPDK);
