function submenu() {
    var submenu = document.getElementsByClassName('nav-submenu');
    for (element of submenu) {
        if (element.style.display === "flex") {
            element.style.display = "none";
        }
        else {
            element.style.display = "flex";
        }
    }
}

function langMenu() {
    var lang_menu = document.getElementsByClassName('lang-submenu');
    for (element of lang_menu) {
        if (element.style.display === "flex") {
            element.style.display = "none";
        }
        else {
            element.style.display = "flex";
        }
    }
}

const floating_window = document.querySelector('.floating-window');

function closeFloatingButton() {
    floating_window.style.display = 'none';
}