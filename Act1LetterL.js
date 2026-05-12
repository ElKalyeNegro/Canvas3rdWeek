const canvas = document.getElementById("myCanvas");
const Lebron = canvas.getContext("2d");

Lebron.strokeStyle = "blue";
Lebron.lineWidth = 10;

Lebron.beginPath();
Lebron.moveTo(50, 50);
Lebron.lineTo(50, 150);
Lebron.lineTo(150, 150);

Lebron.stroke();