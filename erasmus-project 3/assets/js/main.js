    /**
   * Animation on scroll function and init
   */
  
      /**
   * Init isotope layout and filters
   */
    document.addEventListener('DOMContentLoaded', () => {
        const sections = document.querySelectorAll('.section');
        let scrollPosition = 0;
        
        const updateScrollPosition = () => {
          scrollPosition = window.pageYOffset;
          document.querySelector('.container-fluid').style.transform = `translateY(-${scrollPosition}px)`;
        };
      
        const options = {
          root: null,
          rootMargin: '0px',
          threshold: 1.0 // Ensures the section is fully in view
        };
      
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            } else {
              entry.target.classList.remove('visible');
            }
          });
        }, options);
      
        sections.forEach(section => {
          observer.observe(section);
        });
      
        window.addEventListener('scroll', updateScrollPosition);
      });
      
      

      function scrollToSection() {
        // Scroll smoothly to the section with id "section2"
        document.getElementById('section2').scrollIntoView({
            behavior: 'smooth' // This makes the scroll smooth
        });
    }









    /********* */


    