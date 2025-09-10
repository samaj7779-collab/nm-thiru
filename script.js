document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('#navbar a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Remove active class from all links
            document.querySelectorAll('#navbar a').forEach(link => {
                link.classList.remove('active');
            });
            // Add active class to the clicked link
            this.classList.add('active');

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - document.getElementById('navbar').offsetHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Highlight active link on scroll
    const sections = document.querySelectorAll('section');
    const navLi = document.querySelectorAll('#navbar ul li a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - document.getElementById('navbar').offsetHeight - 50) {
                current = section.getAttribute('id');
            }
        });

        navLi.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });

    // Contact Form Submission (Example - replace with actual backend)
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            formStatus.textContent = 'Sending...';
            formStatus.style.color = 'orange';

            // In a real application, you would send this data to a server.
            // For a static GitHub Pages site, you might use a service like Formspree or Netlify Forms.

            const formData = new FormData(contactForm);
            const data = {};
            formData.forEach((value, key) => (data[key] = value));

            console.log('Form Data:', data); // Log data for demonstration

            // Simulate an API call
            try {
                // Replace with actual fetch to your backend or a service like Formspree
                const response = await new Promise(resolve => setTimeout(() => {
                    // Simulate success or failure
                    const success = Math.random() > 0.2; // 80% success rate for demo
                    resolve({ ok: success, status: success ? 200 : 500 });
                }, 1500));

                if (response.ok) {
                    formStatus.textContent = 'Message sent successfully!';
                    formStatus.style.color = 'green';
                    contactForm.reset();
                } else {
                    formStatus.textContent = 'Failed to send message. Please try again later.';
                    formStatus.style.color = 'red';
                }
            } catch (error) {
                console.error('Error:', error);
                formStatus.textContent = 'An error occurred. Please try again.';
                formStatus.style.color = 'red';
            }
        });
    }

    // Set initial active state for the first section if visible on load
    const firstSection = document.querySelector('section');
    if (firstSection) {
        const firstNavLink = document.querySelector(`#navbar a[href="#${firstSection.id}"]`);
        if (firstNavLink) {
            firstNavLink.classList.add('active');
        }
    }
});
