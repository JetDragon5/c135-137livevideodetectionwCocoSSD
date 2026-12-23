const elementStatus = document.getElementById("status");
const elementNumberOfObjects = document.getElementById("numberOfObjects");
const elementObjects = document.getElementById("detectedObjects");
var video = "";
var statuss = false;
var objects = [];

function preload(){
    video = createVideo("video.mp4");
    video.hide();
}

function setup() {
    canvas = createCanvas(480,380);
    canvas.center();
}

function start(){
    objectDetectorr = ml5.objectDetector("cocossd", modelLoaded);
    elementStatus.innerHTML = "Status : Detecting Objects";
}

function modelLoaded(){
    console.log("Model Loaded!");
    statuss = true;
    objectDetectorr.detect(video, gotResult);
    video.loop();
    video.rate(1);
    video.volume(0);
}

function gotResult(error, results){
    if(error){
        console.error(error);
    } else
        console.log(results);
        objects = results;
}

function draw(){
    canvas.center();
    image(video, 0, 0, 480, 380);
    let string1 = "Detected Objects: "

    for(i = 0; i < objects.length; i++){
        string1 = string1 + "Object " + i + " = " + objects[i].label + " ; "; 
        elementObjects.innerHTML = string1;
    }

    if(statuss){
        objectDetectorr.detect(video ,gotResult);
        for(i = 0; i < objects.length; i++){
            console.log(i);
            console.log("Object " + i + " = " + objects[i].label);
            console.log("Object " + i + "'s X = " + objects[i].x);
            console.log("Object " + i + "'s Y = " + objects[i].y);
            console.log("Object " + i + "'s Width = " + objects[i].width);
            console.log("Object " + i + "'s Height = " + objects[i].height);

            let r = random(255);
            let g = random(255);
            let b = random(255);

            elementStatus.innerHTML = "Status : Object(s) Detected"
            elementNumberOfObjects.innerHTML = "Number of Detected Objects: " + objects.length;


            
            fill(r, g, b);
            strokeWeight(1);
            let percent = floor(objects[i].confidence * 100);
            text(objects[i].label + " " + percent + "%", objects[i].x + 15, objects[i].y + 15)
            noFill();
            strokeWeight(5);
            stroke(r, g, b);
            rect(objects[i].x, objects[i].y, objects[i].width, objects[i].height);
        }

    }
    //fill("#000000");text("dog", 250, 55);noFill();stroke("#ff0000");rect(250, 60, 235, 380);
}