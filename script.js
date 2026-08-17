document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Live Clock for Statusbar
  const clockElement = document.querySelector('[data-clock]');
  if (clockElement) {
    const updateClock = () => {
      const now = new Date();
      // IST is UTC+5:30. Let's format the time in user's locale or fixed to IST if preferred.
      // Assuming IST for the portfolio based on location "Madurai, IN"
      const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true };
      const timeString = now.toLocaleTimeString('en-US', options);
      clockElement.textContent = `${timeString} IST`;
    };
    updateClock();
    setInterval(updateClock, 1000 * 60); // Update every minute
  }

  // 2. Mobile Menu Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // 3. Intersection Observer for Scroll Animations
  // Add 'fade-in-section' class to elements you want to fade in
  const sections = document.querySelectorAll('section, .card, .timeline-item');
  sections.forEach(section => {
    // Add the class if it doesn't have it (for automatic animation mapping)
    if (!section.classList.contains('fade-in-section')) {
      section.classList.add('fade-in-section');
    }
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const fadeInElements = document.querySelectorAll('.fade-in-section');
  fadeInElements.forEach(el => {
    observer.observe(el);
  });

  // 4. Dark/Light Mode Theme Toggle
  const themeToggleBtn = document.getElementById('theme-toggle');
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  const htmlElement = document.documentElement;
  
  // Check localStorage or system preference
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
    htmlElement.setAttribute('data-theme', 'dark');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      let theme = htmlElement.getAttribute('data-theme');
      if (theme === 'dark') {
        htmlElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      } else {
        htmlElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  // 5. Contact Form Validation & Submission
  const contactForm = document.getElementById('contact-form');
  const successMsg = document.getElementById('success-message');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      
      let isValid = true;
      const inputs = contactForm.querySelectorAll('input, textarea');
      
      inputs.forEach(input => {
        // Basic required check
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add('is-invalid');
          input.classList.remove('is-valid');
        } else {
          // Email format check if it's an email field
          if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value.trim())) {
              isValid = false;
              input.classList.add('is-invalid');
              input.classList.remove('is-valid');
              return;
            }
          }
          input.classList.remove('is-invalid');
          input.classList.add('is-valid');
        }
      });
      
      // If validation passes, show success and launch mailto
      if (isValid) {
        successMsg.style.display = 'block';
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;
        const body = `From: ${name} (${email})\n\n${message}`;
        
        setTimeout(() => {
          window.location.href = `mailto:thilakeshs007@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          // Reset form after sending
          contactForm.reset();
          inputs.forEach(input => input.classList.remove('is-valid'));
        }, 800);
      }
    });

    // Remove validation errors on input
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          input.classList.remove('is-invalid');
        }
      });
    });
  }

});
