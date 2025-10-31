document.addEventListener("DOMContentLoaded", () => {
    
    
    const menu = document.querySelector("#navbar");
    const menuToggle = document.createElement("div");
    menuToggle.innerHTML = "&#9776;"; 
    menuToggle.style.cursor = "pointer";
    menuToggle.style.fontSize = "24px";
    menuToggle.style.display = "none"; 

    document.querySelector("#header").prepend(menuToggle);

    menuToggle.addEventListener("click", () => {
        menu.classList.toggle("active");
    });


    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            menuToggle.style.display = "block";
            menu.style.display = "none";
        } else {
            menuToggle.style.display = "none";
            menu.style.display = "flex";
        }
    }
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    const navLinks = document.querySelectorAll("#navbar li a");
    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navLinks.forEach(nav => nav.classList.remove("active"));
            this.classList.add("active");
        });
    });

    
    window.addEventListener("scroll", function () {
        const header = document.querySelector("#header");
        if (window.scrollY > 50) {
            header.style.background = "#d1d5f3";
            header.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.1)";
        } else {
            header.style.background = "#e3e6f3";
            header.style.boxShadow = "none";
        }
    });


    const cartButtons = document.querySelectorAll(".cart");
    let cartCount = 0;

    cartButtons.forEach(button => {
        button.addEventListener("click", () => {
            cartCount++;
            alert(`Item added to cart! Total items: ${cartCount}`);
        });
    });

});
