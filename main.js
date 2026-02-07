let paragrafi = document.querySelectorAll("p")
let btnColor = document.querySelector("#btnColor")
let btnBold = document.querySelector("#btnBold")
let btnHide = document.querySelector("#btnHide")


btnColor.addEventListener("click", () =>{
    paragrafi.forEach(paragrafo => {
        let r = Math.floor(Math.random()*256)
        let g = Math.floor(Math.random()*256)
        let b = Math.floor(Math.random()*256)
        paragrafo.style.color = `rgb(${r}, ${g}, ${b})`
    });
})


let check = false

btnBold.addEventListener("click", () => {
  if (check === false) {
    paragrafi.forEach(paragrafo => {
      paragrafo.style.fontWeight = "bold";
    });
    check = true;
  } else {
    paragrafi.forEach(paragrafo => {
      paragrafo.style.fontWeight = "normal";
    });
    check = false;
  }
});



btnHide.addEventListener("click", () => {
    paragrafi.forEach(paragrafo => {
         if (paragrafo.style.display == "block"){
            paragrafo.style.display = "none"
        } else {
        paragrafo.style.display = "block"
        }

    })

})
