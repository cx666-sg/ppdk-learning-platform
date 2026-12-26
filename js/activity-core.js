/* ==========================================================================
 * Module: Modular Learning Activity Registry & Execution Core
 * Author: Ma yifei (USM202504455)
 * Design Principles: Open/Closed Principle (OCP), Low Coupling, High Cohesion
 * Quality Attribute: Modifiability & Extensibility (Not Observable at Runtime)
 * ========================================================================== */

window.PPDK = window.PPDK || {};

(function (PPDK) {
  var registeredModules = [];
  var activeSession = null;

  // OCP Plugin Registration API: extend with new modules without modifying core
  function registerModule(moduleConfig) {
    for (var i = 0; i < registeredModules.length; i++) {
      if (registeredModules[i].id === moduleConfig.id) return;
    }
    registeredModules.push(moduleConfig);
  }

  function getModules() {
    return registeredModules.slice();
  }

  function pick(enVal, bmVal) {
    return PPDK.AudioUI ? PPDK.AudioUI.pick(enVal, bmVal) : enVal;
  }

  function renderChildHome() {
    var user = PPDK.AuthOffline.getCurrentUser();
    if (!user || user.role !== "child") return;

    var students = PPDK.AuthOffline.getStudents();
    var currentStu = students.find(function (s) { return s.id === user.id; }) || user;

    var helloWord = pick("Hello", "Hai");
    document.getElementById("child-greeting").textContent = currentStu.avatar + " " + helloWord + ", " + currentStu.name + "!";
    document.getElementById("child-star-count").textContent = currentStu.stars;

    var grid = document.getElementById("module-grid");
    grid.innerHTML = "";

    registeredModules.forEach(function (mod) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "module-card";
      card.innerHTML =
        '<span class="module-icon">' + mod.icon + '</span>' +
        '<span class="module-name">' + pick(mod.title, mod.titleBM) + '</span>' +
        '<span class="module-desc">' + pick(mod.description, mod.descriptionBM) + '</span>';
      card.addEventListener("click", function () {
        var t0 = performance.now();
        PPDK.AudioUI.playChime("tap");
        startModule(mod);
        PPDK.AuthOffline.recordPerfMetric("Open Module: " + mod.title, performance.now() - t0);
      });
      grid.appendChild(card);
    });
  }

  function startModule(mod) {
    activeSession = {
      module: mod,
      index: 0,
      correctCount: 0,
      locked: false
    };
    PPDK.AuthOffline.showView("view-activity");
    renderQuestion();
  }

  function renderQuestion() {
    if (!activeSession) return;
    var mod = activeSession.module;
    var q = mod.questions[activeSession.index];
    var promptText = pick(q.prompt, q.promptBM);

    document.getElementById("activity-title").textContent = mod.icon + " " + pick(mod.title, mod.titleBM);
    var stepWord = pick("Step", "Langkah");
    var ofWord = pick("of", "daripada");
    document.getElementById("activity-step").textContent =
      stepWord + " " + (activeSession.index + 1) + " " + ofWord + " " + mod.questions.length;
    document.getElementById("activity-visual").textContent = q.visual;
    document.getElementById("activity-question").textContent = promptText;

    var fb = document.getElementById("activity-feedback");
    fb.className = "feedback-banner hidden";
    fb.textContent = "";

    var optGrid = document.getElementById("activity-options");
    optGrid.innerHTML = "";
    activeSession.locked = false;

    q.options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML = (opt.emoji ? '<span style="font-size:2.1rem;">' + opt.emoji + '</span>' : "") +
        '<span>' + pick(opt.label, opt.labelBM) + '</span>';

      btn.addEventListener("click", function () {
        if (activeSession.locked) return;
        handleAnswer(btn, opt, q);
      });
      optGrid.appendChild(btn);
    });

    PPDK.AudioUI.speak(promptText);
  }

  function handleAnswer(btn, opt, q) {
    var t0 = performance.now();
    var fb = document.getElementById("activity-feedback");

    if (opt.isCorrect || q.freeChoice) {
      activeSession.locked = true;
      activeSession.correctCount += 1;
      btn.classList.add("opt-correct");
      fb.className = "feedback-banner feedback-success";
      fb.textContent = pick(
        opt.feedback || "🌟 Syabas / Great job! You earned a star!",
        opt.feedbackBM || "🌟 Syabas! Bagus sekali, anda dapat bintang!"
      );
      PPDK.AudioUI.playChime("success");
      PPDK.AudioUI.speak(pick(opt.spoken || "Great job!", opt.spokenBM || "Syabas! Bagus sekali!"));
      PPDK.AuthOffline.recordPerfMetric("Answer Feedback (Correct)", performance.now() - t0);

      setTimeout(function () {
        activeSession.index += 1;
        if (activeSession.index < activeSession.module.questions.length) {
          renderQuestion();
        } else {
          finishModule();
        }
      }, 1100);
    } else {
      // Humanising HCI: Gentle, non-punitive Repair Path microcopy
      btn.classList.add("opt-try-again");
      fb.className = "feedback-banner feedback-encourage";
      fb.textContent = pick(
        "💛 Good try! Take your time and tap another card.",
        "💛 Cuba lagi ya! Tidak mengapa, pilih kad yang lain."
      );
      PPDK.AudioUI.playChime("encourage");
      PPDK.AudioUI.speak(pick("Good try! Let's try another one.", "Cuba lagi ya! Anda boleh buat."));
      PPDK.AuthOffline.recordPerfMetric("Answer Feedback (Repair Path)", performance.now() - t0);
    }
  }

  function finishModule() {
    var user = PPDK.AuthOffline.getCurrentUser();
    var mod = activeSession.module;
    var starsEarned = mod.questions.length;

    PPDK.AuthOffline.saveActivityRecord({
      studentId: user.id,
      studentName: user.name,
      moduleId: mod.id,
      moduleTitle: mod.title,
      starsEarned: starsEarned,
      correctCount: activeSession.correctCount,
      totalQuestions: mod.questions.length,
      timestamp: new Date().toISOString()
    });

    var fb = document.getElementById("activity-feedback");
    fb.className = "feedback-banner feedback-success";
    fb.textContent = pick(
      "🎉 Activity Complete! +" + starsEarned + " Stars added to your profile!",
      "🎉 Tahniah! Aktiviti selesai, +" + starsEarned + " Bintang ditambah!"
    );
    PPDK.AudioUI.speak(pick(
      "Amazing work! You earned " + starsEarned + " stars!",
      "Tahniah! Anda mendapat " + starsEarned + " bintang!"
    ));

    setTimeout(function () {
      activeSession = null;
      PPDK.AuthOffline.showView("view-child-home");
      renderChildHome();
    }, 1500);
  }

  function refreshActiveView() {
    var user = PPDK.AuthOffline ? PPDK.AuthOffline.getCurrentUser() : null;
    if (!user || user.role !== "child") return;
    if (activeSession) renderQuestion();
    else renderChildHome();
  }

  function bindControls() {
    var backBtn = document.getElementById("btn-back-home");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        activeSession = null;
        PPDK.AudioUI.playChime("tap");
        PPDK.AuthOffline.showView("view-child-home");
        renderChildHome();
      });
    }

    var repeatBtn = document.getElementById("btn-repeat-voice");
    if (repeatBtn) {
      repeatBtn.addEventListener("click", function () {
        if (activeSession) {
          var q = activeSession.module.questions[activeSession.index];
          PPDK.AudioUI.speak(pick(q.prompt, q.promptBM));
        }
      });
    }
  }

  PPDK.ActivityRegistry = {
    register: registerModule,
    getAll: getModules
  };

  PPDK.ActivityCore = {
    renderChildHome: renderChildHome,
    refreshActiveView: refreshActiveView
  };

  document.addEventListener("DOMContentLoaded", bindControls);
})(window.PPDK);
