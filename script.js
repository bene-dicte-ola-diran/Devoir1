    const btnPrev = document.querySelector('.prev');
    const btnPrev = document.querySelector('.bbb');
    const btnNext = document.querySelector('.next');
    const slideOne = document.querySelector('.slide-one');
    const slideTwo = document.querySelector('.slide-two');


    btnNext.addEventListener('click', () => {
        slideOne.classList.toggle('masque-slide');
        slideTwo.classList.toggle('masque-slide');
    });
    btnPrev.addEventListener('click', () => {
        slideOne.classList.toggle('masque-slide');
        slideTwo.classList.toggle('masque-slide');
    });

    setInterval(() => {
        slideOne.classList.toggle('masque-slide');
        slideTwo.classList.toggle('masque-slide');
    }, 6000);

    
const navBar = document.querySelector('.navigation-bar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navBar.classList.add('nav-links-active');
        navBar.style.top = '0'; 
        navBar.style.paddingTop = '20px';
    } 
    else if (window.scrollY < 20) {
        navBar.classList.remove('nav-links-active');
    }
});

const burger = document.getElementById('burger-menu');
const closeBtn = document.getElementById('close-btn');
const sideMenu = document.getElementById('side-menu');

burger.addEventListener('click', (e) => {
    e.stopPropagation(); 
    sideMenu.classList.add('open');
});

closeBtn.addEventListener('click', () => {
    sideMenu.classList.remove('open');
});

document.addEventListener('click', (e) => {
    if (!sideMenu.contains(e.target) && sideMenu.classList.contains('open')) {
        sideMenu.classList.remove('open');
    }
});



 class Chaise {
        constructor() {
            this.bois = m;
            this.rouge = vernis;
        }
        afficher() {
            console.log("Chaise en bois " + this.bois + " avec vernis " + this.rouge);
        }     
    }

    let maChaise = new Chaise("bois", "rouge"); 
    maChaise.afficher();

    
    class Bro {
        constructor(lol) {
            this.moi = lol;
        }
        static hello() {
            console.log("Hello Bro!");
        }     
    }

    Bro.hello();