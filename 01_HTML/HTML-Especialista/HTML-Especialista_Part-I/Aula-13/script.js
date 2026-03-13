function gerenciarImagens(c) {
    var x = document.getElementsByClassName("img");

    for (var i = 0; i < x.length; i++) {
        x[i].style.display = "none";
    }

    if (c == 'tudo') {
        for (var i = 0; i < x.length; i++) {
            x[i].style.display = "block";
        }
    } else {
        var y = document.querySelectorAll('.img.' + c);
        for (var i = 0; i < y.length; i++) {
            y[i].style.display = "block";
        }
    }
}

var btns=document.getElementsByClassName("btn");
for(i = 0; i<btns.length; i++){
    btns[i].addEventListener('click', function(){
        var btnAtual=document.getElementsByClassName("ativo")[0];
        btnAtual.className = btnAtual.className.replace("ativo", "");
        this.className+=" ativo";
    });

}

gerenciarImagens("tudo");