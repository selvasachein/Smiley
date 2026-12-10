# Ex07 Smiley Drawing using HTML5 Canvas
## Date: 10-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
smile.html
<html>
<head>
    <title>Smiley</title>
</head>
<body>

    <center>
        <canvas id="smile" width="490" height="500"
        style="border:2px solid black;">
        </canvas>
    </center>

    <script src="smile.js"></script>

</body>
</html>

smile.js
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

```

## OUTPUT

![alt text](image.png)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
