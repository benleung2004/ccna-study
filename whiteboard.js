window.CCNA.showWhiteboard = function (app, state, io, id) {
  var course = window.CCNA.whiteboard;
  var lesson = id ? course.lessons.find(function (item) { return item.id === id; }) : course.lessons[0];
  var esc = io.escape;
  if (!lesson) {
    app.innerHTML = '<p>請由課程入口揀一課。 <a href="#whiteboard">返互動白板</a></p>';
    return;
  }

  var run = state.whiteboard[lesson.id];
  if (!run || !Number.isInteger(run.index) || !Array.isArray(run.warmup) || !run.answers || typeof run.answers !== "object") {
    run = { warmup: [], answers: {}, index: -1 };
  }
  var review = lesson.recall.filter(function (item) { return run.warmup.includes(item.concept); });
  var steps = review.concat(lesson.frames, lesson.practice);

  function persist() {
    state.whiteboard[lesson.id] = run;
    io.save();
  }
  function missingConcepts() {
    return Array.from(new Set(steps.filter(function (item) {
      return Number.isInteger(run.answers[item.id]) && run.answers[item.id] !== item.correct;
    }).map(function (item) { return item.concept; })));
  }
  function ordered(items) {
    return '<ol>' + items.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join("") + '</ol>';
  }
  function topology(step, answered) {
    var arriving = step && step.arrival && !answered;
    var reply = step && answered && step.reply;
    var move = step && (reply || (arriving ? step.arrival : step.move));
    var label = step && (reply ? "回覆" : arriving ? "入站" : step.label);
    var branch = lesson.branch;
    var point = function (position) { return (position + 0.5) * 100 / lesson.nodes.length; };
    function icon(node) {
      return '<i class="wb-device wb-device-' + esc(node.icon) + '" aria-hidden="true"></i>';
    }
    var board = '<figure class="wb-board' + (state.whiteboard.motionOff ? ' wb-motion-off' : '') + '" style="--nodes:' +
      lesson.nodes.length + (branch ? ';--branch:' + point(branch.from) + '%' : '') +
      (lesson.networks ? ';--boundary:' + point(lesson.boundary) + '%' : '') +
      '"><figcaption>網絡拓撲</figcaption><div class="wb-track' +
      (branch ? ' wb-has-branch' : '') + (lesson.networks ? ' wb-has-networks' : '') + '">' +
      (branch ? '<span class="wb-branch-line" aria-hidden="true"></span>' : '') +
      (move ? '<span class="wb-packet" aria-hidden="true" style="--from:' + point(move[0]) + '%;--to:' + point(move[1]) + '%">' +
        esc(label) + '</span>' : '') +
      (branch && step && step.branch && !reply ? '<span class="wb-packet wb-packet-flood" aria-hidden="true">ARP</span>' : '') +
      '<ol class="wb-nodes" aria-label="由 PC-A 經 SW1 同 R1 連接 Server">';
    board += lesson.nodes.map(function (node, i) {
      return '<li' + (move && i >= Math.min(...move) && i <= Math.max(...move) ? ' class="wb-active"' : '') + '>' +
        icon(node) + '<b>' + esc(node.name) + '</b></li>';
    }).join("") + '</ol>' + (branch ? '<div class="wb-branch-node">' + icon(branch) + '<b>' + esc(branch.name) + '</b></div>' : '') +
      '</div><ul class="wb-addresses">';
    board += lesson.nodes.concat(branch || []).map(function (node) {
      return '<li><b>' + esc(node.name) + '</b> ' + esc(node.details.join(' · ')) + '</li>';
    }).join("") + '</ul>';
    if (lesson.networks) board += '<p class="wb-networks">' + lesson.networks.map(esc).join(' <span aria-hidden="true">|</span> ') + '</p>';
    if (step && step.headers) board += '<ol class="wb-headers" aria-label="封裝次序">' + step.headers.map(function (label) {
      return '<li>' + esc(label) + '</li>';
    }).join("") + '</ol>';
    return board + '</figure>';
  }
  function addressTable() {
    return '<details class="wb-address-table"><summary>查看裝置嘅 IP 同 MAC</summary>' +
      '<table class="wb-table"><thead><tr><th scope="col">裝置／介面</th><th scope="col">IP</th><th scope="col">MAC</th></tr></thead><tbody>' +
      lesson.addresses.map(function (row) {
        return '<tr><th scope="row">' + esc(row[0]) + '</th><td><code>' + esc(row[1]) + '</code></td><td><code>' +
          esc(row[2]) + '</code></td></tr>';
      }).join("") + '</tbody></table></details>';
  }
  function table(rows, caption) {
    return '<table class="wb-table"><caption>' + esc(caption) + '</caption><tbody>' + rows.map(function (row) {
      return '<tr><th scope="row">' + esc(row[0]) + '</th><td>' + row.slice(1).map(esc).join(" · ") + '</td></tr>';
    }).join("") + '</tbody></table>';
  }
  function comparePacket(rows) {
    return '<table class="wb-table wb-compare"><caption>封包欄位 · R1 入站與出站</caption>' +
      '<thead><tr><th scope="col">欄位</th><th scope="col">入站</th><th scope="col">出站</th></tr></thead><tbody>' +
      rows.map(function (row) {
        var changed = row[1] !== row[2];
        return '<tr><th scope="row">' + esc(row[0]) + '</th><td><code>' + esc(row[1]) + '</code>' +
          (row[3] ? '<small>' + esc(row[3]) + '</small>' : '') + '</td><td' +
          (changed ? ' class="wb-changed"' : '') + '><code>' + esc(row[2]) + '</code>' +
          (row[4] ? '<small>' + esc(row[4]) + '</small>' : '') +
          '<small class="wb-change-label">' + (changed ? "已改" : "相同") + '</small></td></tr>';
      }).join("") + '</tbody></table>';
  }
  function focusElement(id) {
    document.getElementById(id).focus();
  }
  function render(focus) {
    var intro = run.index < 0;
    var end = run.index >= steps.length;
    var step = intro || end ? null : steps[run.index];
    app.innerHTML = io.storageNotice() + '<a href="#home">返今日</a><h1>' + esc(lesson.title) + '</h1>';
    if (intro) {
      app.innerHTML += '<section class="card"><h2>學習目標</h2>' + ordered(lesson.goals) +
        topology() + '<button id="wb-start" class="primary">開始第一格</button></section>' +
        '<details class="card"><summary>CCNA 課程次序</summary>' + ordered(course.order) +
        '<p>目前互動課程由 ' + esc(lesson.domain) + ' 開始。</p></details>';
      document.getElementById("wb-start").onclick = function () {
        run.index = 0;
        persist();
        render("wb-title");
      };
    } else if (end) {
      var weak = missingConcepts();
      var right = lesson.practice.filter(function (item) { return run.answers[item.id] === item.correct; }).length;
      app.innerHTML += '<section class="card"><h2 id="wb-title" tabindex="-1">今課總結</h2><p>5 條練習答啱 ' + right + ' 條。</p>' +
        (weak.length ? '<p>下次重開會先考以下觀念。</p>' + ordered(weak.map(function (key) { return lesson.concepts[key]; })) :
          '<p>今輪嘅白板提問同練習都答啱。</p>') +
        '<div class="row"><button class="primary" id="wb-retry">' + (weak.length ? '開始弱點溫習' : '重開本課') +
        '</button><a class="btn" href="#answers">查看作答紀錄</a></div></section>';
      document.getElementById("wb-retry").onclick = function () {
        run = { index: 0, answers: {}, warmup: weak };
        review = lesson.recall.filter(function (item) { return run.warmup.includes(item.concept); });
        steps = review.concat(lesson.frames, lesson.practice);
        persist();
        render("wb-title");
      };
    } else {
      var selected = run.answers[step.id];
      var answered = Number.isInteger(selected);
      var part = run.index < review.length ? "弱點熱身 " + (run.index + 1) + " / " + review.length :
        run.index < review.length + lesson.frames.length ? "白板 " + (run.index - review.length + 1) + " / " + lesson.frames.length :
        "練習 " + (run.index - review.length - lesson.frames.length + 1) + " / " + lesson.practice.length;
      var content = '<section class="card wb-step"><p class="muted">' + esc(part) + '</p>';
      if (step.title) content += '<h2 id="wb-title" tabindex="-1">' + esc(step.title) + '</h2>';
      if (step.move) content += '<div id="wb-scene">' + topology(step, answered) + '</div>' +
        '<div class="row wb-controls"><button id="wb-replay">重播動畫</button>' +
        '<button id="wb-motion" aria-label="動畫" aria-pressed="true">動畫：開</button></div>' +
        (lesson.addresses ? addressTable() : '');
      if (step.text) content += '<p>' + esc(step.text) + '</p>';
      if (step.layers && answered) content += table(step.layers, "TCP/IP 同 OSI 對照");
      if (step.cli) content += step.cli.map(function (output) { return '<pre>' + esc(output) + '</pre>'; }).join("");
      content += '<h3 class="wb-question"' + (!step.title ? ' id="wb-title" tabindex="-1"' : '') + '>' + esc(step.prompt) + '</h3>';
      content += step.options.map(function (option, i) {
        var label = answered && i === selected ? "（你揀嘅答案）" : "";
        var status = answered && i === step.correct ? " right" : answered && i === selected ? " wrong" : "";
        return '<button class="opt' + status + '" data-wb-option="' + i + '"' + (answered ? ' disabled' : '') + '>' + esc(option + label) + '</button>';
      }).join("");
      if (answered) {
        var ok = selected === step.correct;
        content += '<div class="result ' + (ok ? "right" : "wrong") + '" id="wb-feedback" tabindex="-1"><b>' +
          (ok ? "答啱" : "正確答案係 " + esc(step.options[step.correct])) + '</b><p>' + esc(step.feedback) +
          '</p></div>' + (step.comparison ? comparePacket(step.comparison) : '') +
          '<div class="row"><button class="primary" id="wb-next">' +
          (run.index === steps.length - 1 ? "睇本課總結" : "下一步") + '</button></div>';
      }
      app.innerHTML += content + '</section>';
      if (step.move) {
        var scene = document.getElementById("wb-scene");
        var replay = document.getElementById("wb-replay");
        var toggle = document.getElementById("wb-motion");
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var updateControls = function () {
          var enabled = !reduce && !state.whiteboard.motionOff;
          replay.disabled = !enabled;
          toggle.disabled = reduce;
          toggle.setAttribute("aria-pressed", String(enabled));
          toggle.textContent = reduce ? "已減少動態效果" : enabled ? "動畫：開" : "動畫：關";
        };
        replay.onclick = function () { scene.innerHTML = topology(step, answered); };
        toggle.onclick = function () {
          state.whiteboard.motionOff = !state.whiteboard.motionOff;
          persist();
          scene.innerHTML = topology(step, answered);
          updateControls();
        };
        updateControls();
      }
      app.querySelectorAll("[data-wb-option]").forEach(function (button) {
        button.onclick = function () {
          if (Number.isInteger(run.answers[step.id])) return;
          var choice = Number(button.dataset.wbOption);
          run.answers[step.id] = choice;
          io.addAnswer(lesson.id + "-WB-" + step.id, lesson.title, step.prompt, step.options[choice],
            choice === step.correct ? "白板答啱" : "白板答錯");
          persist();
          render("wb-feedback");
        };
      });
      if (answered) document.getElementById("wb-next").onclick = function () {
        run.index++;
        persist();
        render("wb-title");
      };
    }
    if (focus) focusElement(focus);
  }

  render();
};
