Superheroes=["https://hips.hearstapps.com/digitalspyuk.cdnds.net/18/14/1522871998-aif13.jpg?crop=1xw:0.6774744027303754xh;center,top&resize=1200:*",
    "https://heroichollywood.com/wp-content/uploads/2019/07/Avengers_Endgame_Captain_America_Thanos_Chris_Evans.jpg",
    "https://images.hindustantimes.com/rf/image_size_640x362/HT/p1/2015/04/22/Incoming/Pictures/1339893_Wallpaper2.jpg",
    "https://i.ndtvimg.com/i/2015-04/black-widow_640x480_41429782763.jpg"]
var Number=0
function Marvel(){
    Number=Number+1
    if(Number>3){
        Number=0
    }
    document.getElementById("Thor_Odinson").src=Superheroes[Number];
    document.getElementById("Thor_Odinson").style.width="900px";
    document.getElementById("Thor_Odinson").style.height="600px";
}