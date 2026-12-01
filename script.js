function toggleMenu(){

    document
    .getElementById('sidebar')
    .classList
    .toggle('active');

    const overlay =
    document.getElementById('overlay');

    if(
        document
        .getElementById('sidebar')
        .classList
        .contains('active')
    ){
        overlay.style.display='block';
    }
    else{
        overlay.style.display='none';
    }

}

function openModal(id){

    document
    .getElementById(id)
    .style.display='block';

}

function closeModal(id){

    document
    .getElementById(id)
    .style.display='none';

}

window.onclick=function(event){

    document
    .querySelectorAll('.modal')
    .forEach(function(modal){

        if(event.target===modal){

            modal.style.display='none';

        }

    });

}