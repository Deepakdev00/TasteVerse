document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navIcons = document.querySelector('.nav-icons');
  
  if (hamburger) {
    hamburger.addEventListener('click', function() {
      if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
        if (navIcons) navIcons.style.display = 'none';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.backgroundColor = 'white';
        navLinks.style.padding = '2rem';
        navLinks.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        navLinks.style.zIndex = '999';
        
        if (navIcons) {
          navIcons.style.display = 'flex';
          navIcons.style.position = 'absolute';
          navIcons.style.top = '70px';
          navIcons.style.right = '1rem';
          navIcons.style.backgroundColor = 'white';
          navIcons.style.padding = '1rem';
          navIcons.style.borderRadius = '10px';
          navIcons.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        }
      }
    });
  }
  
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
      if (navLinks) navLinks.style.display = '';
      if (navIcons) navIcons.style.display = '';
    }
  });
  
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
          
          navItems.forEach(nav => nav.classList.remove('active'));
          this.classList.add('active');
          
          if (window.innerWidth <= 768 && navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
            if (navIcons) navIcons.style.display = 'none';
          }
        }
      }
    });
  });
  
  const addToCartButtons = document.querySelectorAll('.btn-add');
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
      const productCard = this.closest('.product-card');
      const productName = productCard.querySelector('h3').textContent;
      
      const toast = document.createElement('div');
      toast.textContent = `✓ ${productName} added to cart!`;
      toast.style.position = 'fixed';
      toast.style.bottom = '20px';
      toast.style.right = '20px';
      toast.style.backgroundColor = '#e67e22';
      toast.style.color = 'white';
      toast.style.padding = '12px 24px';
      toast.style.borderRadius = '10px';
      toast.style.zIndex = '1000';
      toast.style.animation = 'slideIn 0.3s ease';
      
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, 2000);
    });
  });
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
  
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      const email = emailInput.value;
      
      if (email && email.includes('@')) {
        alert(`Thank you for subscribing! We'll send delicious recipes to ${email}`);
        emailInput.value = '';
      } else {
        alert('Please enter a valid email address.');
      }
    });
  }
  
  window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom && sectionId) {
        const correspondingLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
        if (correspondingLink) {
          navItems.forEach(link => link.classList.remove('active'));
          correspondingLink.classList.add('active');
        }
      }
    });
  });
});