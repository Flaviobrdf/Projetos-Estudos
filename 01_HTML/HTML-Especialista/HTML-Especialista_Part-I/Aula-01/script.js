function mostrarDropDown(){
    document.getElementsByClassName("menudropdown-conteudo")[0].classList.toggle("mostrarMenuDropDown");
    // alert('oi');
}

window.onclick = function(event) {
    if (!event.target.matches('.btndropdown')) {
        var dropdowns = document.getElementsByClassName("menudropdown-conteudo");
        for (var i = 0; i < dropdowns.length; i++) {
            var abertoDropdown = dropdowns[i];
            if (abertoDropdown.classList.contains('mostrarMenuDropdown')) {
                abertoDropdown.classList.remove('mostrarMenuDropdown');
            }
        }
    }
}
