(function () {
  var D = window.CSI;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var label = { ongoing: "Ongoing", completed: "Completed", upcoming: "Upcoming" };

  function progress(a) {
    if (a.status === "completed") return 100;
    if (!a.phases || !a.phases.length) return 0;
    var done = a.phases.filter(function (p) { return p.state === "done"; }).length;
    var active = a.phases.some(function (p) { return p.state === "active"; }) ? 0.5 : 0;
    return Math.round(((done + active) / a.phases.length) * 100);
  }
  function currentPhase(a) {
    var p = (a.phases || []).filter(function (p) { return p.state === "active"; })[0];
    return p ? p.name : (a.status === "completed" ? "Completed" : "Not started");
  }

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- home: assignment list ---------- */
  var list = document.getElementById("assignment-list");
  if (list) {
    var render = function (f) {
      var items = D.ASSIGNMENTS.filter(function (a) { return f === "all" || a.status === f; });
      if (!items.length) { list.innerHTML = '<div class="card empty">No ' + esc(f) + ' assignments to show yet.</div>'; return; }
      list.innerHTML = items.map(function (a) {
        var pct = progress(a);
        return '<article class="card assign">' +
          '<div>' +
            '<span class="badge ' + a.status + '">' + label[a.status] + '</span>' +
            '<h3 style="margin-top:10px"><a href="assignment.html?id=' + encodeURIComponent(a.id) + '">' + esc(a.title) + '</a></h3>' +
            '<div class="client">Client: ' + esc(a.client) + '</div>' +
            '<p style="color:var(--muted)">' + esc(a.summary) + '</p>' +
            '<div class="meta">' +
              '<div><span>Location</span>' + esc(a.location) + '</div>' +
              '<div><span>Period</span>' + esc(a.year) + '</div>' +
              '<div><span>Current stage</span>' + esc(currentPhase(a)) + '</div>' +
            '</div>' +
            (a.status === "ongoing" ? '<div class="progress" title="' + pct + '% of planned phases"><i style="width:' + pct + '%"></i></div>' : '') +
            '<div class="tags">' + a.sector.map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join("") + '</div>' +
          '</div>' +
          '<a class="btn btn-ghost" href="assignment.html?id=' + encodeURIComponent(a.id) + '">Details →</a>' +
        '</article>';
      }).join("");
    };
    render("all");
    document.getElementById("filter").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      this.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
      render(b.dataset.f);
    });
  }

  /* ---------- contact form -> mailto ---------- */
  var form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = document.getElementById("cf-name").value, o = document.getElementById("cf-org").value, m = document.getElementById("cf-msg").value;
    var subject = "Enquiry from " + n + (o ? " (" + o + ")" : "");
    location.href = "mailto:" + D.company.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(m + "\n\n— " + n + (o ? ", " + o : ""));
  });

  /* ---------- assignment detail page ---------- */
  var detail = document.getElementById("assignment-detail");
  if (detail) {
    var id = new URLSearchParams(location.search).get("id");
    var a = D.ASSIGNMENTS.filter(function (x) { return x.id === id; })[0] || D.ASSIGNMENTS[0];
    document.title = a.short + " — " + a.clientShort + " | CSI Nepal";
    var pct = progress(a);
    var li = function (arr) { return arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); };

    detail.innerHTML =
      '<div class="dhero"><div class="wrap">' +
        '<div class="crumb"><a href="index.html">Home</a> / <a href="index.html#assignments">Assignments</a> / ' + esc(a.short) + '</div>' +
        '<span class="badge ' + a.status + '">' + label[a.status] + ' assignment</span>' +
        '<h1 style="margin-top:14px">' + esc(a.title) + '</h1>' +
        '<p class="lead">' + esc(a.summary) + '</p>' +
        '<div class="dmeta">' +
          '<div class="fact"><b>' + esc(a.clientShort) + '</b><span>Client</span></div>' +
          '<div class="fact"><b>' + esc(a.role) + '</b><span>Our role</span></div>' +
          '<div class="fact"><b>' + esc(a.duration) + '</b><span>Duration</span></div>' +
          '<div class="fact"><b>' + esc(currentPhase(a)) + '</b><span>Current stage</span></div>' +
        '</div>' +
      '</div></div>' +

      '<div class="wrap" style="padding-top:56px;padding-bottom:40px"><div class="dlayout"><div>' +
        '<section><span class="eyebrow">Context</span><h2>The challenge</h2><p>' + esc(a.problem) + '</p></section>' +
        '<section><span class="eyebrow">Approach</span><h2>How we are solving it</h2><div class="approach">' +
          a.approach.map(function (x, i) { return '<div><i>' + (i + 1) + '</i><div><b>' + esc(x[0]) + '</b><p>' + esc(x[1]) + '</p></div></div>'; }).join("") +
        '</div></section>' +
        '<section><span class="eyebrow">Scope</span><h2>' + a.modules.length + ' functional modules</h2><div class="modgrid">' +
          a.modules.map(function (m) { return "<div>" + esc(m) + "</div>"; }).join("") +
        '</div></section>' +
        '<section><span class="eyebrow">Access control</span><h2>Four user levels</h2><div class="rolegrid">' +
          a.roles.map(function (r) { return '<div class="card"><b>' + esc(r[0]) + '</b><p>' + esc(r[1]) + '</p></div>'; }).join("") +
        '</div></section>' +
        '<section><span class="eyebrow">Work plan</span><h2>Phases &amp; progress</h2><ol class="timeline">' +
          a.phases.map(function (p, i) {
            var mark = p.state === "done" ? "✓" : (i + 1);
            var tag = p.state === "active" ? ' <span class="badge ongoing" style="margin-left:6px">In progress</span>' : (p.state === "done" ? ' <span class="badge completed" style="margin-left:6px">Done</span>' : "");
            return '<li class="' + p.state + '"><span class="dot">' + mark + '</span><div class="days">' + esc(p.days) + '</div><h4>' + esc(p.name) + tag + '</h4><p>' + esc(p.detail) + '</p></li>';
          }).join("") +
        '</ol></section>' +
        '<section><span class="eyebrow">Outputs</span><h2>Deliverables</h2><ul class="ticks">' + li(a.deliverables) + '</ul></section>' +
      '</div>' +

      '<aside class="side">' +
        '<div class="card"><h3>Progress</h3><div style="display:flex;justify-content:space-between;font-size:.9rem"><span>' + esc(currentPhase(a)) + '</span><b>' + pct + '%</b></div><div class="progress"><i style="width:' + pct + '%"></i></div><p style="font-size:.8rem;color:var(--muted);margin:.8em 0 0">Share of planned phases completed.</p></div>' +
        '<div class="card"><h3>Assignment team</h3>' + a.team.map(function (t) { return '<p style="margin:0 0 .8em"><b>' + esc(t[0]) + '</b><br><span style="color:var(--muted);font-size:.88rem">' + esc(t[1]) + '</span></p>'; }).join("") + '</div>' +
        '<div class="card"><h3>Technology</h3><div class="tags">' + a.stack.map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join("") + '</div></div>' +
        '<div class="card"><h3>Location</h3><p style="margin:0;color:var(--muted);font-size:.92rem">' + esc(a.location) + '</p></div>' +
      '</aside></div></div>';
  }
})();
