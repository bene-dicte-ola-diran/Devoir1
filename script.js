    const btnPrev = document.querySelector('.prev');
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
    // Dès que le scroll commence (plus de 20px)
    if (window.scrollY > 20) {
        navBar.classList.add('nav-links-active');
        navBar.style.top = '0'; // Fixe la barre de navigation en haut  
        navBar.style.paddingTop = '20px';
    } 
    else if (window.scrollY < 20) {
        // Retour à la transparence quand on est tout en haut
        navBar.classList.remove('nav-links-active');
    }
});

const burger = document.getElementById('burger-menu');
const closeBtn = document.getElementById('close-btn');
const sideMenu = document.getElementById('side-menu');

// Ouvrir
burger.addEventListener('click', (e) => {
    e.stopPropagation(); // Empêche la propagation au window
    sideMenu.classList.add('open');
});

// Fermer avec le bouton
closeBtn.addEventListener('click', () => {
    sideMenu.classList.remove('open');
});

// Fermer si on clique n'importe où ailleurs sur l'écran
document.addEventListener('click', (e) => {
    if (!sideMenu.contains(e.target) && sideMenu.classList.contains('open')) {
        sideMenu.classList.remove('open');
    }
});



    class Chaise {
        constructor(natbois, vernis) {
            this.bois = natbois;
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