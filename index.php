<!DOCTYPE html>
<html>
<head>
<title>Kiddo Dashboard</title>
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<link rel="stylesheet" href="style.css">
</head>

<body>
<div id="bgShapes"></div>

<h1>🌐 Kiddo IoT Dashboard</h1>

<button onclick="goGame()" style="
  padding:10px 20px;
  margin-bottom:20px;
  border:none;
  border-radius:10px;
  background:#4CAF50;
  color:white;
  cursor:pointer;
">
🎮 Game Mode
</button>

<h2>📦 Latest Data</h2>
<div id="latest"></div>

<h2>📊 Live Charts</h2>

<canvas id="tempChart"></canvas>
<canvas id="humiChart"></canvas>
<canvas id="gasChart"></canvas>

<script src="app.js"></script>
</body>
</html>