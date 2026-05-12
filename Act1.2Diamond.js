const canvas = document.getElementById("myCanvas");
  const star = canvas.getContext("2d");


  star.strokeStyle = "grey";   
  star.fillStyle = "blue";    
  star.lineWidth = 5;


  star.beginPath();
  star.moveTo(150, 50);
  star.lineTo(220, 150);
  star.lineTo(150, 250);
  star.lineTo(80, 150);

  star.closePath();

  star.fill();
  star.stroke();