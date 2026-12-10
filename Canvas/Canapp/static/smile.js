var c = document.getElementById("smile");
var ctx = c.getContext("2d");


ctx.beginPath();
ctx.arc(270, 215, 150, 0, 2 * Math.PI);
ctx.fillStyle = "yellow";
ctx.fill();
ctx.stroke();


ctx.beginPath();
ctx.arc(200,160, 21, 0, 2 * Math.PI);
ctx.fillStyle = "black";
ctx.fill();
ctx.stroke();


ctx.beginPath();
ctx.arc(340,160, 21, 0, 2 * Math.PI);
ctx.fillStyle = "black";
ctx.fill();
ctx.stroke();

 

ctx.beginPath();
ctx.arc(270, 220, 21, 0, Math.PI);
ctx.strokeStyle = "red";
ctx.lineWidth = 60;
ctx.stroke();


ctx.fillStyle = "blue";
ctx.font = "32px Arial";
ctx.textAlign = "center";
ctx.fillText("Surajkanth S - 26014162", 270, 465);