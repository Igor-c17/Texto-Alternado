const text = document.querySelector(".secondary_text");
const textLoad = () => {
    setTimeout(()=> {
        text.textContent = " " + "Desenvolvedor FullStack"
    }, 0);
    setTimeout(() => {
      text.textContent = " " + "Editor de Video";
    },4000);
    setTimeout(() => {
      text.textContent = " " + "Microempreendedor - Tráfego Pago";
    }, 8000);
}

textLoad();
setInterval(textLoad, 12000);