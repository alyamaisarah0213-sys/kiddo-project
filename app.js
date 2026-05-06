async function loadLatest(){

  let res = await fetch("api/latest.php");
  let d = await res.json();

  document.getElementById("latest").innerHTML = `
    <div class="card">🌡 Temp: ${d.temperature}°C</div>
    <div class="card">💧 Humi: ${d.humidity}%</div>
    <div class="card">🌫 Gas: ${d.gas}</div>
  `;
}

//CHART SET UP
let tempChart = new Chart(document.getElementById("tempChart"), {
  type: "line",
  data: { labels: [], datasets: [{ label: "Temperature", data: [] }] }
});

let humiChart = new Chart(document.getElementById("humiChart"), {
  type: "line",
  data: { labels: [], datasets: [{ label: "Humidity", data: [] }] }
});

let gasChart = new Chart(document.getElementById("gasChart"), {
  type: "line",
  data: { labels: [], datasets: [{ label: "Gas", data: [] }] }
});

//UPDATE CHARTS

async function loadCharts(){

  let res = await fetch("api/history.php");
  let data = await res.json();

  let labels = data.map(d => d.id);

  tempChart.data.labels = labels;
  tempChart.data.datasets[0].data = data.map(d => d.temperature);
  tempChart.update();

  humiChart.data.labels = labels;
  humiChart.data.datasets[0].data = data.map(d => d.humidity);
  humiChart.update();

  gasChart.data.labels = labels;
  gasChart.data.datasets[0].data = data.map(d => d.gas);
  gasChart.update();
}

function goGame(){
  window.location.href = "games/game1.html";
}


//shapes
const shapes = ["▲","★","⬟","◆","●","■","⬢","⬣","▲"];
//function shapes
function createShapes(){

  const container = document.getElementById("bgShapes");

  for(let i=0;i<12;i++){

    let el = document.createElement("div");
    el.className = "shape";
    el.innerHTML = shapes[i % shapes.length];

    el.style.position = "absolute";
    el.style.left = Math.random()*100 + "vw";
    el.style.bottom = "-50px";

    el.style.fontSize = (20 + Math.random()*30) + "px";
    el.style.opacity = "0.2";

    let duration = 8 + Math.random()*10;

    el.style.animation = `floatUp ${duration}s linear infinite`;

    container.appendChild(el);
  }
}

createShapes();




//Auto Refresh loop

function loop(){
  loadLatest();
  loadCharts();
}

setInterval(loop, 2000);
loop();