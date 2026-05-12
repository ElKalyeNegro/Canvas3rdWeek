var canvas = document.getElementById("myCanvas");
var context = canvas.getContext("2d");

function drawTriangle() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    
    context.fillStyle = "#FFFFFF";
    context.fillRect(0, 0, canvas.width, canvas.height);

    let height = 200 * Math.cos(Math.PI / 6);

context.beginPath();
context.moveTo(100, 100);
context.lineTo(300, 100);
context.lineTo(300, 300);
context.closePath();

context.lineWidth = 10;
context.strokeStyle = '#a837dd';
context.stroke();

context.fillStyle = "#0b19da";
context.fill();
}
drawTriangle();