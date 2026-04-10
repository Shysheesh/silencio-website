document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 1. Alisin ang 'active' class sa lahat ng links
            navLinks.forEach(item => item.classList.remove('active'));

            // 2. Idagdag ang 'active' class sa link na kinlik
            this.classList.add('active');
            
            // Note: Hayaan lang natin ang default scroll behavior 
            // pero siguraduhin na nadagdag ang class bago lumipat.
        });
    });
});