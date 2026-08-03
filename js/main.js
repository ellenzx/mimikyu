const linkDiscord = "https://discord.gg/CES8TCFZM";


const botao = document.querySelector(".start-button");
const musica = document.querySelector("#bg-music");


botao.addEventListener("click", () => {


    musica.play();


    botao.innerHTML = "abrindo aventura...";


    setTimeout(() => {

        window.open(linkDiscord, "_blank");

    }, 2000);


});