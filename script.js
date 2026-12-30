function selectCategory(name){

document.getElementById("message").innerHTML =
"✨ 目前選擇：" + name;

}



function changeItem(item){

document.getElementById("message").innerHTML =
"👗 已換上：" + item;

}



function randomStyle(){

let styles=[

"甜美公主風",

"櫻花少女風",

"黑白優雅風",

"可愛休閒風"

];


let random=
styles[Math.floor(Math.random()*styles.length)];


document.getElementById("message").innerHTML=
"🎲 今日穿搭：" + random;


}



function resetGame(){

document.getElementById("message").innerHTML=
"請選擇想更換的造型 ✨";

}
