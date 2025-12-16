function carregar() {
   
    const msg = document.getElementById('msg')
    const img = document.getElementById('imagem')
    const data = new Date();
    const hora = data.getHours();

    msg.innerHTML = `Agora são ${hora} horas.`

    if (hora >= 0 && hora < 12) {
        // BOM DIA
        img.src = 'img/fotomanha.png'
        document.body.style.background = '#5395ad'
    } else if (hora >= 12 && hora < 18) {
        // BOA TARDE
        img.src = 'img/fototarde.png'
        document.body.style.background = '#eb8d3d'
    } else {
        // BOA NOITE
        img.src = 'img/fotonoite.png'
        document.body.style.background = '#a586bf'
    }


}