

function mostraMenu(){

$('header nav#nav-esquerda ul#menu-principal').css('display','flex');
$('header nav#nav-esquerda ul#menu-principal').addClass('animate__animated animate__fadeInRight animate__slow');

$('header nav#nav-esquerda ul#icone-menu li#menu').css('display','none');
$('header nav#nav-esquerda ul#icone-menu li#menuX').css('display','flex');

}

function escondeMenu(){

$('header nav#nav-esquerda ul#menu-principal').css('display','none');

$('header nav#nav-esquerda ul#icone-menu li#menu').css('display','flex');
$('header nav#nav-esquerda ul#icone-menu li#menuX').css('display','none');

}

let controle = true;

$('header nav#nav-esquerda ul#icone-menu').click(function(){

    if( controle = true){
        mostraMenu();
        controle = false
    }else{
        escondeMenu();
        controle = true;
    }

}


)

