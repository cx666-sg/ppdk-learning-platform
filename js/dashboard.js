/* ==========================================================================
 * Module: Teacher Dashboard, CSV Export & Moore's Quality Model Evidence
 * Author: CHENG ZIANG (USM202504184)
 * Course Alignment: Lecture 10 (Moore's Quality Model) + Humanising HCI
 * ========================================================================== */

window.PPDK = window.PPDK || {};

(function (PPDK) {
  function render() {
    renderKPIs();
    renderStudentTable();
    renderQAEvidence();
  }

  function renderKPIs() {
    var students = PPDK.AuthOffline.getStudents();
    var totalStars = 0;
    var totalCompleted = 0;
    students.forEach(function (s) {
      totalStars += s.stars;
      totalCompleted += s.completed;
    });

    var modulesCount = PPDK.ActivityRegistry.getAll().length;
    var queueCount = PPDK.AuthOffline.getOfflineQueue().length;

    var grid = document.getElementById("teacher-kpi-grid");
    grid.innerHTML =
      '<div class="kpi-card"><div class="kpi-label">Active PPDK Students</div><div class="kpi-value">' + students.length + '</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">Activities Completed</div><div class="kpi-value">' + totalCompleted + '</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">Total Stars Awarded</div><div class="kpi-value">⭐ ' + totalStars + '</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">Loaded OCP Plugins</div><div class="kpi-value">' + modulesCount + '</div></div>' +
      '<div class="kpi-card"><div class="kpi-label">Pending Offline Queue</div><div class="kpi-value">' + queueCount + '</div></div>';
  }

  function renderStudentTable() {
    var students = PPDK.AuthOffline.getStudents();
    var tbody = document.getElementById("teacher-student-tbody");
    tbody.innerHTML = "";

    students.forEach(function (stu) {
      var acc = stu.totalAttempts > 0 ? Math.round((stu.correct / stu.totalAttempts) * 100) : 100;
      var tr = document.createElement("tr");
      tr.innerHTML =
        '<td><strong>' + stu.avatar + ' ' + stu.name + '</strong></td>' +
        '<td>' + stu.completed + '</td>' +
        '<td>' + acc + '%</td>' +
        '<td>⭐ ' + stu.stars + '</td>' +
        '<td>' + stu.lastActive + '</td>' +
        '<td><button type="button" class="btn-mini" data-award="' + stu.id + '">+1 Bonus ⭐</button></td>';
      tbody.appendChild(tr);
    });

    var awardBtns = tbody.querySelectorAll("[data-award]");
    for (var i = 0; i < awardBtns.length; i++) {
      awardBtns[i].addEventListener("click", function () {
        awardBonusStar(this.getAttribute("data-award"));
      });
    }
  }

  function awardBonusStar(studentId) {
    var students = PPDK.AuthOffline.getStudents();
    for (var i = 0; i < students.length; i++) {
      if (students[i].id === studentId) {
        students[i].stars += 1;
        break;
      }
    }
    PPDK.AuthOffline.saveStudents(students);
    PPDK.AudioUI.playChime("success");
    render();
  }

  function renderQAEvidence() {
    // Moore Cat 1: Observable During Execution (Performance + Reliability)
    var perfLogs = PPDK.AuthOffline.getPerfLogs();
    var perfSummary = document.getElementById("qa-perf-summary");
    var perfUl = document.getElementById("qa-perf-log");
    perfUl.innerHTML = "";
    if (perfLogs.length === 0) {
      perfSummary.textContent = "Interact in Child Mode to capture live <100ms timings.";
    } else {
      var sum = 0;
      perfLogs.forEach(function (p) { sum += p.ms; });
      var avg = (sum / perfLogs.length).toFixed(2);
      perfSummary.textContent = "Avg feedback latency: " + avg + " ms (" + perfLogs.length + " samples, target <100ms).";
      perfLogs.slice(0, 5).forEach(function (p) {
        var li = document.createElement("li");
        li.textContent = "[" + p.time + "] " + p.action + " -> " + p.ms + " ms " + (p.pass ? "✅ PASS" : "⚠️ SLOW");
        perfUl.appendChild(li);
      });
    }

    var queue = PPDK.AuthOffline.getOfflineQueue();
    document.getElementById("qa-offline-summary").textContent =
      "Reliability Status: " + (PPDK.AuthOffline.isOnline() ? "Online" : "Offline") + " | Pending Queue: " + queue.length;
    var syncUl = document.getElementById("qa-sync-log");
    syncUl.innerHTML = "";
    PPDK.AuthOffline.getSyncLogs().slice(0, 5).forEach(function (msg) {
      var li = document.createElement("li");
      li.textContent = msg;
      syncUl.appendChild(li);
    });

    // Moore Cat 2: Not Observable During Execution (Modifiability / Extensibility)
    var mods = PPDK.ActivityRegistry.getAll();
    document.getElementById("qa-mod-summary").textContent =
      mods.length + " decoupled plugin modules registered via PPDK.ActivityRegistry.";
    var modUl = document.getElementById("qa-mod-list");
    modUl.innerHTML = "";
    mods.forEach(function (m) {
      var li = document.createElement("li");
      li.textContent = m.icon + " " + m.title + " (" + m.id + ", " + m.questions.length + " steps)";
      modUl.appendChild(li);
    });

    // Moore Cat 3: Intrinsic to Architecture (Security RBAC + Traceability)
    var secUl = document.getElementById("qa-security-log");
    secUl.innerHTML = "";
    PPDK.AuthOffline.getSecurityLogs().slice(0, 6).forEach(function (msg) {
      var li = document.createElement("li");
      li.textContent = msg;
      secUl.appendChild(li);
    });
  }

  function exportCSV() {
    var students = PPDK.AuthOffline.getStudents();
    var lines = ["Student ID,Name,Completed Activities,Correct,Total Attempts,Total Stars,Last Active"];
    students.forEach(function (s) {
      lines.push([s.id, s.name, s.completed, s.correct, s.totalAttempts, s.stars, '"' + s.lastActive + '"'].join(","));
    });
    var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "PPDK_USM_Student_Progress_Report.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function injectDemoPlugin() {
    PPDK.ActivityRegistry.register({
      id: "music-rhythm-bonus",
      title: "Music & Rhythm (New Plugin)",
      titleBM: "Muzik & Irama (Plugin Baru)",
      icon: "🎵",
      description: "Dynamically registered without modifying core code (OCP Proof)!",
      descriptionBM: "Didaftar secara dinamik tanpa mengubah kod teras!",
      questions: [
        {
          visual: "🥁",
          prompt: "Which instrument do we tap to make a calm drum beat?",
          promptBM: "Alat muzik manakah yang kita ketuk untuk bunyi dram yang tenang?",
          options: [
            { label: "Kompang / Drum", labelBM: "Kompang / Dram", emoji: "🥁", isCorrect: true, spoken: "Tap the drum! Boom boom!", spokenBM: "Ketuk kompang! Sangat merdu!" },
            { label: "Book", labelBM: "Buku", emoji: "📘", isCorrect: false }
          ]
        }
      ]
    });
    PPDK.AudioUI.playChime("success");
    render();
    alert("Success! 'Music & Rhythm' plugin registered dynamically (Open/Closed Principle). Switch to Child Mode to play it!");
  }

  function bindDashboardEvents() {
    var btnCsv = document.getElementById("btn-export-csv");
    if (btnCsv) btnCsv.addEventListener("click", exportCSV);

    var btnSync = document.getElementById("btn-force-sync");
    if (btnSync) {
      btnSync.addEventListener("click", function () {
        PPDK.AuthOffline.flushOfflineQueue();
        render();
      });
    }

    var btnPlugin = document.getElementById("btn-demo-plugin");
    if (btnPlugin) btnPlugin.addEventListener("click", injectDemoPlugin);
  }

  PPDK.Dashboard = { render: render };
  document.addEventListener("DOMContentLoaded", bindDashboardEvents);
})(window.PPDK);
