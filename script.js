document.addEventListener('DOMContentLoaded', () => {
    // Form submission handlers
    const forms = document.querySelectorAll('.quote-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real scenario, this would send data to a server
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = 'Submitting...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.textContent = 'Quote Requested!';
                btn.style.backgroundColor = '#10B981'; // Success green
                btn.style.borderColor = '#10B981';
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.borderColor = '';
                    btn.disabled = false;
                    form.reset();
                }, 3000);
            }, 1000);
        });
    });

    // Header scroll effect (optional enhancement since it's already using backdrop-filter)
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
        }
    });
});
