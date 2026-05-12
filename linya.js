var canvas = document.getElementById("myCanvas");
var linya = canvas.getContext("2d");

linya.moveTo(200, 300);
linya.lineTo(100, 300);
linya.lineTo(150, 200);
linya.lineTo(250, 200);
linya.closePath();

linya.lineWidth = 10;
linya.strokeStyle = "#221f1f";
linya.fillStyle = "#1665f8";
linya.fill();
linya.stroke();