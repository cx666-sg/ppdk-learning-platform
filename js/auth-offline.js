/* ==========================================================================
 * Module: Authentication (RBAC), Data Persistence & Offline Sync Engine
 * Author: CHEN XING (Leader - USM202504166)
 * Architecture Styles: Layered (Data Layer) + Event-Based & Shared-Data (C&C)
 * Quality Attributes: Security (RBAC), Reliability / Offline Resilience
 * ========================================================================== */

window.PPDK = window.PPDK || {};

(function (PPDK) {
  var STORAGE_KEYS = {
    STUDENTS: "ppdk_students_v2",
    QUEUE: "ppdk_offline_queue_v2",
    SYNC_LOG: "ppdk_sync_log_v2",
    SECURITY_LOG: "ppdk_security_log_v2",
    PERF_LOG: "ppdk_perf_log_v2"
  };

  var DEFAULT_STUDENTS = [
    { id: "stu-1", name: "Amir", avatar: "🦁", stars: 12, completed: 4, correct: 11, totalAttempts: 12, lastActive: "Today, 09:30" },
    { id: "stu-2", name: "Mei Ling", avatar: "🐼", stars: 18, completed: 6, correct: 17, totalAttempts: 18, lastActive: "Today, 10:15" },
    { id: "stu-3", name: "Priya", avatar: "🦋", stars: 9, completed: 3, correct: 8, totalAttempts: 9, lastActive: "Yesterday" },
    { id: "stu-4", name: "Adam", avatar: "🐳", stars: 15, completed: 5, correct: 14, totalAttempts: 15, lastActive: "Today, 11:00" }
  ];

  var TEACHER_CREDENTIALS = {
    username: "teacher",
    password: "ppdk2026"
  };

  var state = {
    currentUser: null, // Volatile session state (Topic 3: Volatile vs Persistent data)
    simulatedOffline: false
  };

  function safeRead(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("LocalStorage unavailable:", e);
    }
  }

  function nowTime() {
    var d = new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }

  function initStorage() {
    if (!safeRead(STORAGE_KEYS.STUDENTS, null)) safeWrite(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    if (!safeRead(STORAGE_KEYS.QUEUE, null)) safeWrite(STORAGE_KEYS.QUEUE, []);
    if (!safeRead(STORAGE_KEYS.SYNC_LOG, null)) {
      safeWrite(STORAGE_KEYS.SYNC_LOG, ["[" + nowTime() + "] Data persistence ready (Online mode)."]);
    }
    if (!safeRead(STORAGE_KEYS.SECURITY_LOG, null)) {
      safeWrite(STORAGE_KEYS.SECURITY_LOG, ["[" + nowTime() + "] RBAC Guard initialized (Child vs Teacher roles)."]);
    }
    if (!safeRead(STORAGE_KEYS.PERF_LOG, null)) safeWrite(STORAGE_KEYS.PERF_LOG, []);
  }

  function isOnline() {
    return navigator.onLine && !state.simulatedOffline;
  }

  function addSyncLog(msg) {
    var logs = safeRead(STORAGE_KEYS.SYNC_LOG, []);
    logs.unshift("[" + nowTime() + "] " + msg);
    if (logs.length > 12) logs.pop();
    safeWrite(STORAGE_KEYS.SYNC_LOG, logs);
  }

  function addSecurityLog(msg) {
    var logs = safeRead(STORAGE_KEYS.SECURITY_LOG, []);
    logs.unshift("[" + nowTime() + "] " + msg);
    if (logs.length > 10) logs.pop();
    safeWrite(STORAGE_KEYS.SECURITY_LOG, logs);
  }

  function recordPerfMetric(actionLabel, ms) {
    var logs = safeRead(STORAGE_KEYS.PERF_LOG, []);
    logs.unshift({
      time: nowTime(),
      action: actionLabel,
      ms: Number(ms.toFixed(2)),
      pass: ms < 100
    });
    if (logs.length > 20) logs.pop();
    safeWrite(STORAGE_KEYS.PERF_LOG, logs);

    var pill = document.getElementById("perf-pill");
    if (pill) {
      pill.textContent = "⚡ Feedback: " + ms.toFixed(1) + " ms (<100ms)";
      pill.className = "pill " + (ms < 100 ? "pill-perf" : "pill-warn");
    }
  }

  function updateNetworkUI() {
    var pill = document.getElementById("network-pill");
    var btn = document.getElementById("btn-toggle-offline");
    var queue = safeRead(STORAGE_KEYS.QUEUE, []);
    var isBM = PPDK.AudioUI && PPDK.AudioUI.getLang() === "bm";

    if (!pill) return;
    if (isOnline()) {
      pill.textContent = isBM ? "🟢 Dalam Talian (Disegerak)" : "🟢 Online (Synced)";
      pill.className = "pill pill-online";
      if (btn) btn.textContent = isBM ? "Simulasi Tiada Wi-Fi" : "Simulate Wi-Fi Drop";
    } else {
      pill.textContent = isBM
        ? "🟠 Mod Luar Talian — " + queue.length + " disimpan"
        : "🟠 Offline Mode — " + queue.length + " saved locally";
      pill.className = "pill pill-offline";
      if (btn) btn.textContent = isBM ? "Sambung Semula Wi-Fi" : "Reconnect Wi-Fi";
    }
  }

  function saveActivityRecord(record) {
    var students = safeRead(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    for (var i = 0; i < students.length; i++) {
      if (students[i].id === record.studentId) {
        students[i].stars += record.starsEarned;
        students[i].completed += 1;
        students[i].correct += record.correctCount;
        students[i].totalAttempts += record.totalQuestions;
        students[i].lastActive = "Just now (" + nowTime() + ")";
        break;
      }
    }
    safeWrite(STORAGE_KEYS.STUDENTS, students);

    if (isOnline()) {
      addSyncLog("Synced '" + record.moduleTitle + "' for " + record.studentName + " (+" + record.starsEarned + "⭐).");
    } else {
      var queue = safeRead(STORAGE_KEYS.QUEUE, []);
      queue.push(record);
      safeWrite(STORAGE_KEYS.QUEUE, queue);
      addSyncLog("OFFLINE: Persisted '" + record.moduleTitle + "' locally (" + queue.length + " pending sync).");
    }
    updateNetworkUI();
  }

  function flushOfflineQueue() {
    if (!isOnline()) {
      addSyncLog("Sync deferred — device is currently offline.");
      updateNetworkUI();
      return 0;
    }
    var queue = safeRead(STORAGE_KEYS.QUEUE, []);
    if (queue.length === 0) {
      updateNetworkUI();
      return 0;
    }
    var count = queue.length;
    safeWrite(STORAGE_KEYS.QUEUE, []);
    addSyncLog("RECONNECTED: Auto-synced " + count + " offline record(s) with zero data loss.");
    updateNetworkUI();
    if (PPDK.AudioUI) PPDK.AudioUI.playChime("success");
    if (PPDK.Dashboard && state.currentUser && state.currentUser.role === "teacher") {
      PPDK.Dashboard.render();
    }
    return count;
  }

  function loginAsChild(studentId) {
    var students = safeRead(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    var found = null;
    for (var i = 0; i < students.length; i++) {
      if (students[i].id === studentId) {
        found = students[i];
        break;
      }
    }
    if (!found) return;
    state.currentUser = { role: "child", id: found.id, name: found.name, avatar: found.avatar };
    addSecurityLog("Child login granted: " + found.name + " (Role: LEARNER, Teacher routes blocked).");
    showView("view-child-home");
    if (PPDK.ActivityCore) PPDK.ActivityCore.renderChildHome();
  }

  function loginAsTeacher(username, password) {
    if (username.trim() === TEACHER_CREDENTIALS.username && password === TEACHER_CREDENTIALS.password) {
      state.currentUser = { role: "teacher", id: "teacher-1", name: "Cikgu PPDK" };
      addSecurityLog("Teacher authentication SUCCESS (Role: TEACHER, Dashboard unlocked).");
      showView("view-teacher");
      if (PPDK.Dashboard) PPDK.Dashboard.render();
      return true;
    }
    addSecurityLog("Teacher authentication FAILED for username '" + username + "'.");
    return false;
  }

  function logout() {
    if (state.currentUser) {
      addSecurityLog("Session closed for " + state.currentUser.name + " (" + state.currentUser.role + ").");
    }
    state.currentUser = null;
    showView("view-login");
    renderLoginAvatars();
  }

  function showView(viewId) {
    if (viewId === "view-teacher" && (!state.currentUser || state.currentUser.role !== "teacher")) {
      addSecurityLog("RBAC BLOCKED unauthorized attempt to open Teacher Dashboard.");
      alert("Access Denied: Teacher login required.");
      return;
    }

    var views = document.querySelectorAll(".view-section");
    for (var i = 0; i < views.length; i++) {
      views[i].classList.add("hidden");
    }
    var target = document.getElementById(viewId);
    if (target) target.classList.remove("hidden");

    var logoutBtn = document.getElementById("btn-logout");
    if (logoutBtn) {
      if (state.currentUser) logoutBtn.classList.remove("hidden");
      else logoutBtn.classList.add("hidden");
    }
  }

  function renderLoginAvatars() {
    var grid = document.getElementById("student-avatar-grid");
    if (!grid) return;
    var students = safeRead(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS);
    grid.innerHTML = "";
    students.forEach(function (stu) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "avatar-card";
      btn.innerHTML =
        '<span class="avatar-emoji">' + stu.avatar + '</span>' +
        '<span class="avatar-name">' + stu.name + '</span>' +
        '<span class="avatar-stars">⭐ ' + stu.stars + '</span>';
      btn.addEventListener("click", function () {
        var t0 = performance.now();
        if (PPDK.AudioUI) {
          PPDK.AudioUI.playChime("tap");
          var greet = PPDK.AudioUI.getLang() === "bm"
            ? "Hai " + stu.name + "! Mari belajar bersama."
            : "Hello " + stu.name + "! Let's learn together.";
          PPDK.AudioUI.speak(greet);
        }
        loginAsChild(stu.id);
        recordPerfMetric("Child Avatar Login", performance.now() - t0);
      });
      grid.appendChild(btn);
    });
  }

  function bindEvents() {
    window.addEventListener("offline", function () {
      addSyncLog("Browser network LOST. Switched to LocalStorage Offline Mode.");
      updateNetworkUI();
    });
    window.addEventListener("online", function () {
      addSyncLog("Browser network RESTORED.");
      flushOfflineQueue();
    });

    var btnSim = document.getElementById("btn-toggle-offline");
    if (btnSim) {
      btnSim.addEventListener("click", function () {
        state.simulatedOffline = !state.simulatedOffline;
        if (state.simulatedOffline) {
          addSyncLog("Simulated Wi-Fi drop active. App continues smoothly offline.");
          updateNetworkUI();
        } else {
          addSyncLog("Simulated Wi-Fi restored. Triggering automatic sync...");
          flushOfflineQueue();
        }
      });
    }

    var openTeacherBtn = document.getElementById("btn-open-teacher-login");
    var teacherForm = document.getElementById("teacher-login-form");
    var cancelTeacherBtn = document.getElementById("btn-cancel-teacher");
    var errText = document.getElementById("teacher-login-error");

    if (openTeacherBtn && teacherForm) {
      openTeacherBtn.addEventListener("click", function () {
        teacherForm.classList.remove("hidden");
        openTeacherBtn.classList.add("hidden");
        document.getElementById("teacher-user").focus();
      });
    }
    if (cancelTeacherBtn && teacherForm) {
      cancelTeacherBtn.addEventListener("click", function () {
        teacherForm.classList.add("hidden");
        openTeacherBtn.classList.remove("hidden");
        errText.classList.add("hidden");
      });
    }
    if (teacherForm) {
      teacherForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var u = document.getElementById("teacher-user").value;
        var p = document.getElementById("teacher-pass").value;
        if (!loginAsTeacher(u, p)) {
          errText.textContent = "Invalid credentials. Please use teacher / ppdk2026.";
          errText.classList.remove("hidden");
        } else {
          teacherForm.reset();
          teacherForm.classList.add("hidden");
          openTeacherBtn.classList.remove("hidden");
          errText.classList.add("hidden");
        }
      });
    }

    var logoutBtn = document.getElementById("btn-logout");
    if (logoutBtn) logoutBtn.addEventListener("click", logout);
  }

  PPDK.AuthOffline = {
    init: function () {
      initStorage();
      bindEvents();
      updateNetworkUI();
      renderLoginAvatars();
    },
    getCurrentUser: function () { return state.currentUser; },
    getStudents: function () { return safeRead(STORAGE_KEYS.STUDENTS, DEFAULT_STUDENTS); },
    saveStudents: function (list) { safeWrite(STORAGE_KEYS.STUDENTS, list); },
    getOfflineQueue: function () { return safeRead(STORAGE_KEYS.QUEUE, []); },
    getSyncLogs: function () { return safeRead(STORAGE_KEYS.SYNC_LOG, []); },
    getSecurityLogs: function () { return safeRead(STORAGE_KEYS.SECURITY_LOG, []); },
    getPerfLogs: function () { return safeRead(STORAGE_KEYS.PERF_LOG, []); },
    isOnline: isOnline,
    updateNetworkUI: updateNetworkUI,
    saveActivityRecord: saveActivityRecord,
    flushOfflineQueue: flushOfflineQueue,
    recordPerfMetric: recordPerfMetric,
    showView: showView,
    addSecurityLog: addSecurityLog
  };

  document.addEventListener("DOMContentLoaded", function () {
    PPDK.AuthOffline.init();
  });
})(window.PPDK);
