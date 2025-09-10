const goUpBtn = document.getElementById("goUpBtn");
window.addEventListener ("scroll", () =>{

    if(window.scrollY > 200){
        goUpBtn.style.display = 'block';
    } else{
        goUpBtn.style.display = 'none';
    }
});

goUpBtn.addEventListener('click', () =>{
window.scrollTo({
    top:0,
    behavior:"smooth"
});

});