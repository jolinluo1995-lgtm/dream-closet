function changeItem(item){


let dress =
document.getElementById("dress");


if(item=="粉色洋裝"){

dress.src="images/dress01.png";

}


if(item=="白色洋裝"){

dress.src="images/dress02.png";

}


document.getElementById("message").innerHTML=
"✨ 已換上："+item;


}



function changeHair(){

document.getElementById("hair").src=
"images/hair02.png";

}
