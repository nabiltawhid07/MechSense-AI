const $ = s => document.querySelector(s);
const LABEL = {running:"Running", warning:"Warning", maintenance:"Maintenance", breakdown:"Breakdown"};
const ALERT = {critical:["ti-alert-circle","c-red"], warning:["ti-alert-triangle","c-amber"], info:["ti-info-circle","c-blue"]};

function renderKpis(){
  const m = DEMO.machines, n = s => m.filter(x => x.status === s).length;
  const down = m.reduce((t, x) => t + x.downtimeH, 0);
  const items = [
    ["Total machines", m.length, "Across 5 lines", "ti-building-factory-2", "c-blue"],
    ["Running", n("running"), "Operating normally", "ti-circle-check", "c-green"],
    ["Breakdowns", n("breakdown"), "Need attention now", "ti-alert-octagon", "c-red"],
    ["Downtime today", down.toFixed(1) + " h", "Sample value", "ti-clock-pause", "c-amber"]
  ];
  $("#kpis").innerHTML = items.map(([l, v, note, icon, c]) => `
    <div class="card kpi"><div class="kpi-icon ${c}"><i class="ti ${icon}"></i></div>
    <div><div class="kpi-label">${l}</div><div class="kpi-value">${v}</div><div class="kpi-note">${note}</div></div></div>`).join("");
}

function renderTable(){
  const f = $("#statusFilter").value, q = $("#search").value.toLowerCase();
  const rows = DEMO.machines.filter(m => (f === "all" || m.status === f) &&
    (m.name + m.id + m.line).toLowerCase().includes(q));
  $("#machineBody").innerHTML = rows.length ? rows.map(m => {
    const col = m.health >= 75 ? "var(--ok)" : m.health >= 55 ? "var(--warn)" : "var(--bad)";
    return `<tr><td><div class="m-name">${m.name}</div><div class="m-sub">${m.id}</div></td>
      <td>${m.line}</td><td><span class="badge b-${m.status}">${LABEL[m.status]}</span></td>
      <td><div class="health"><div class="bar"><span style="width:${m.health}%;background:${col}"></span></div>${m.health}%</div></td>
      <td>${m.service}</td></tr>`;}).join("")
    : `<tr><td colspan="5" class="m-sub">No machines match your search.</td></tr>`;
}

function renderAlerts(){
  $("#alerts").innerHTML = DEMO.alerts.map(a => `
    <div class="alert"><div class="alert-icon ${ALERT[a.sev][1]}"><i class="ti ${ALERT[a.sev][0]}"></i></div>
    <div><div class="alert-title">${a.title}</div><div class="alert-meta">${a.detail} · ${a.time}</div></div></div>`).join("");
}

function renderCharts(){
  Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
  Chart.defaults.color = "#5d6b7d";
  new Chart($("#weeklyChart"), {type:"bar",
    data:{labels:DEMO.weekly.labels, datasets:[{label:"Downtime (hours)", data:DEMO.weekly.hours, backgroundColor:"#2f6fb0", borderRadius:5, maxBarThickness:32}]},
    options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{x:{grid:{display:false}}, y:{grid:{color:"#e8edf3"}, title:{display:true, text:"Hours"}}}}});
  new Chart($("#causeChart"), {type:"doughnut",
    data:{labels:DEMO.causes.labels, datasets:[{data:DEMO.causes.values, backgroundColor:["#2f6fb0","#1f9a8a","#d79a1c","#d9694a","#9aa7b8"], borderWidth:2, borderColor:"#fff"}]},
    options:{responsive:true, maintainAspectRatio:false, cutout:"62%", plugins:{legend:{position:"bottom", labels:{boxWidth:12, usePointStyle:true}}}}});
}

function setupShell(){
  const sb = $("#sidebar");
  $("#menuBtn").onclick = () => sb.classList.toggle("open");
  $("#overlay").onclick = () => sb.classList.remove("open");
  document.querySelectorAll(".nav a[data-soon]").forEach(a => a.onclick = e => {
    e.preventDefault(); const t = $("#toast");
    t.textContent = a.firstChild.nextSibling.textContent + " page is coming soon";
    t.style.display = "block"; setTimeout(() => t.style.display = "none", 2200);
  });
  $("#statusFilter").onchange = renderTable; $("#search").oninput = renderTable;
}

renderKpis(); renderTable(); renderAlerts(); setupShell();
if (window.Chart) renderCharts();
