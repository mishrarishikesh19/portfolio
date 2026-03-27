document.addEventListener('DOMContentLoaded', () => {
    // Hamburger Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Animate hamburger lines
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 2rem';
            navbar.style.background = 'rgba(5, 5, 5, 0.85)';
        } else {
            navbar.style.padding = '1.5rem 2rem';
            navbar.style.background = 'rgba(5, 5, 5, 0.7)';
        }
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        revealElements.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    
    // Trigger once on load to show visible elements
    setTimeout(revealOnScroll, 100);

    // Custom Cursor Logic
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (cursor && follower) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Add a slight delay for the follower
            setTimeout(() => {
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            }, 50);
        });

        // Hover effects on interactive elements
        document.querySelectorAll('a, button, input, textarea, .glass-card, .project-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                follower.style.width = '50px';
                follower.style.height = '50px';
                follower.style.borderColor = '#00dfd8';
                follower.style.backgroundColor = 'rgba(0, 223, 216, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                follower.style.width = '30px';
                follower.style.height = '30px';
                follower.style.borderColor = '#007cf0';
                follower.style.backgroundColor = 'transparent';
            });
        });
    }

    // Typewriter Effect
    const texts = ["Frontend Developer", "UI/UX Designer", "Creative Thinker", "Freelancer"];
    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";
    const typeText = document.querySelector('.typewriter');

    function type() {
        if (!typeText) return;
        
        if (count === texts.length) {
            count = 0;
            // Or stop if you just want one cycle, but looping is better.
        }
        currentText = texts[count];
        letter = currentText.slice(0, ++index);
        
        typeText.textContent = letter;
        
        if (letter.length === currentText.length) {
            setTimeout(() => {
                // erase effect can be added, but here we just jump to next text
                index = 0;
                count++;
                type();
            }, 2000);
        } else {
            setTimeout(type, 100); // typing speed
        }
    }
    
    // Start typing effect immediately
    type();

    // Form Submission Handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            try {
                const response = await fetch('http://localhost:5000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, email, message })
                });

                const data = await response.json();

                if (response.ok) {
                    alert('Thanks! Your message has been sent successfully.');
                    contactForm.reset();
                } else {
                    alert('Oops! ' + (data.error || 'Something went wrong.'));
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Failed to send message. Is the backend server running?');
            } finally {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});
