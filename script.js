let open = false
function toggleMenu(){
    const menu = document.querySelector('div.menu')
    const dropdownMenu = document.querySelector('nav.mobile')
    
    menu.classList.toggle('open')
    
    if(open == false){
      dropdownMenu.style.display = 'flex'
    }else{
      dropdownMenu.style.display = 'none'
    }
    open = !open
}

//muda a estilização do header a página for "scrollada"
document.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;
    const threshold = window.innerHeight * 0.1;
    
    const header = document.querySelector('header');
    const container = document.querySelector('header .container')
    
    if (scrollPosition > threshold) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
  



//main carousel
let index = 1
let html_index = document.querySelector('p.index')
let prev_button = document.querySelector('img.left')
let next_button = document.querySelector('img.right')
let text1 = document.querySelector('.text.one')
let text2 = document.querySelector('.text.two')
let text3 = document.querySelector('.text.three')

function prevButton () {
    index--
    if(index < 1){index = 1}
    else{changeContent()}
}

function nextButton () {
    index++
    if(index > 3){index = 3}
    else{changeContent()}
}

function changeContent(){
    switch(index){
        case 1:
            html_index.innerHTML = index
            prev_button.classList.add('current')
            text1.classList.add('visible')
            text2.classList.remove('visible')
            break;
        case 2:
            html_index.innerHTML = index
            prev_button.classList.remove('current')
            next_button.classList.remove('current')
            text1.classList.remove('visible')
            text2.classList.add('visible')
            text3.classList.remove('visible')
            break;
        case 3:
            html_index.innerHTML = index
            next_button.classList.add('current')
            text2.classList.remove('visible')
            text3.classList.add('visible')
            break;
    }
}
