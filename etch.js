creategrid(16);

let user = document.querySelector(".btn");
user.addEventListener('click', (e) => {
  let usize = Number(prompt("Size of Grid: "));
  console.log(e.target);
  if(usize>0&&usize<101){
    remove();
    creategrid(usize);
  }
  
});
function random_color(r2,g2,b2,dark){
  return `rgba(${r2}, ${g2}, ${b2}, ${dark})`;

}
function creategrid(size){

  let tble = document.querySelector("#table");

  let cont = document.createElement("div");
  cont.setAttribute("id","container");
  tble.appendChild(cont);

  for(let i = 0;i<size;i++){

    let horizontal = document.createElement("div");
    horizontal.classList.add("line");
    cont.appendChild(horizontal);

    for(let j = 0;j<size;j++){
      let grid = document.createElement("div");
      grid.classList.add("pixel");
      grid.dataset.darkness = 0;
      horizontal.appendChild(grid);
    }
  }


let mouse = document.querySelectorAll(".pixel");
mouse.forEach(element => {
  element.addEventListener('mouseenter',(e) => {

    let dark1 = Number(e.target.dataset.darkness);

    if(dark1 == 0){
      e.target.dataset.r = Math.floor(Math.random()*256);
      e.target.dataset.g = Math.floor(Math.random()*256);
      e.target.dataset.b = Math.floor(Math.random()*256);
    }

    if(dark1<10){
      dark1 = dark1+0.1;
      e.target.dataset.darkness = dark1;
    }

    let r1 = e.target.dataset.r;
    let g1 = e.target.dataset.g;
    let b1= e.target.dataset.b;

    e.target.style.backgroundColor = random_color(r1,g1,b1,dark1);


  })
});
}

function remove(){
  let tble = document.querySelector("#table");
  let cont = document.querySelector("#container");
  tble.removeChild(cont);
}

