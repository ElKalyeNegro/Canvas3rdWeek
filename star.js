const canvas = document.getElementById("myCanvas");
const star = canvas.getContext("2d");

  star.strokeStyle = "black";
  star.fillStyle = "blue";
  star.lineWidth = 5;

  star.beginPath();
  star.moveTo(150, 25);   
  star.lineTo(179, 111);
  star.lineTo(269, 111);
  star.lineTo(197, 165);
  star.lineTo(223, 251);
  star.lineTo(150, 200);
  star.lineTo(77, 251);
  star.lineTo(103, 165);
  star.lineTo(31, 111);
  star.lineTo(121, 111);

  star.closePath();
  star.fill();
  star.stroke();

