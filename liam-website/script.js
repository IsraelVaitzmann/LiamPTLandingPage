// ============================================
// FORM DATA COLLECTION OPTIONS
// Choose ONE of these methods below
// ============================================

// OPTION 1: WhatsApp (Simplest - Current)
// OPTION 2: Google Sheets (Free, needs setup)
// OPTION 3: Email Service (EmailJS - Free tier)
// OPTION 4: Netlify Forms (If hosting on Netlify)

// ============================================
// Configuration - EDIT THIS SECTION
// ============================================

const CONFIG = {
    // WhatsApp Configuration
    whatsappNumber: '972546461638', // Your number without + or leading 0
    
    // Google Sheets Configuration (if using Option 2)
    googleScriptURL: 'YOUR_GOOGLE_SCRIPT_URL_HERE',
    
    // EmailJS Configuration (if using Option 3)
    emailJS: {
        serviceID: 'YOUR_SERVICE_ID',
        templateID: 'YOUR_TEMPLATE_ID',
        userID: 'YOUR_USER_ID'
    }
};

// ============================================
// Smooth Scrolling
// ============================================

function scrollToContact() {
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Form Handler Functions
// ============================================

// OPTION 1: WhatsApp Handler (Currently Active)
function sendToWhatsApp(formData) {
  const message = `
שלום ליאם   
קיבלתי פנייה חדשה מהאתר שלך!  

━━━━━━━━━━━━━━━  
 *פרטי הלקוח:*  
 שם: ${formData.name}  
 טלפון: ${formData.phone}  
${formData.email ? ` אימייל: ${formData.email}` : ''}

${formData.message 
  ? ` *הודעת הלקוח:*  
${formData.message}` 
  : ' הלקוח מעוניין בשיחת ייעוץ לגבי שיפוץ/בנייה.'}

━━━━━━━━━━━━━━━  
נשלח בתאריך: ${new Date().toLocaleDateString('he-IL')}  
 בשעה: ${new Date().toLocaleTimeString('he-IL')}  

נא ליצור קשר בהקדם 
  `.trim();

  const whatsappLink = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappLink, '_blank');
}

// OPTION 2: Google Sheets Handler (Requires Setup)
async function sendToGoogleSheets(formData) {
    /* 
    SETUP INSTRUCTIONS:
    1. Create a Google Sheet
    2. Go to Extensions > Apps Script
    3. Paste this code in Apps Script:
    
    function doPost(e) {
        var sheet = SpreadsheetApp.getActiveSheet();
        var data = JSON.parse(e.postData.contents);
        sheet.appendRow([
            new Date(),
            data.name,
            data.phone,
            data.email || '',
            data.message || '',
            data.source || 'Website'
        ]);
        return ContentService.createTextOutput(JSON.stringify({success: true}))
            .setMimeType(ContentService.MimeType.JSON);
    }
    
    4. Deploy as Web App, get the URL
    5. Add the URL to CONFIG.googleScriptURL above
    */
    
    try {
        const response = await fetch(CONFIG.googleScriptURL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ...formData,
                timestamp: new Date().toISOString(),
                source: 'Landing Page'
            })
        });
        return true;
    } catch (error) {
        console.error('Error sending to Google Sheets:', error);
        return false;
    }
}

// OPTION 3: Email Handler using EmailJS (Free tier available)
async function sendViaEmail(formData) {
    /*
    SETUP INSTRUCTIONS:
    1. Sign up at https://www.emailjs.com
    2. Create email service and template
    3. Get your IDs and add to CONFIG above
    4. Add EmailJS script to HTML: <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
    */
    
    if (typeof emailjs === 'undefined') {
        console.error('EmailJS not loaded');
        return false;
    }
    
    emailjs.init(CONFIG.emailJS.userID);
    
    try {
        await emailjs.send(
            CONFIG.emailJS.serviceID,
            CONFIG.emailJS.templateID,
            {
                from_name: formData.name,
                phone: formData.phone,
                email: formData.email || 'לא סופק',
                message: formData.message || 'אין הודעה',
                date: new Date().toLocaleDateString('he-IL')
            }
        );
        return true;
    } catch (error) {
        console.error('Email sending failed:', error);
        return false;
    }
}

// OPTION 4: Save to Local Storage (Backup)
function saveToLocalStorage(formData) {
    const leads = JSON.parse(localStorage.getItem('leads') || '[]');
    leads.push({
        ...formData,
        timestamp: new Date().toISOString(),
        id: Date.now()
    });
    localStorage.setItem('leads', JSON.stringify(leads));
}

// ============================================
// Form Submission Handlers
// ============================================

// Main Contact Form (inline)
document.getElementById('mainContactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('fullName').value,
        phone: document.getElementById('phoneNumber').value,
        source: 'Main Form'
    };
    
    // Show loading state
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'שולח...';
    submitButton.disabled = true;
    
    // METHOD: Choose which method to use (uncomment one)
    
    // Method 1: WhatsApp (Default)
    sendToWhatsApp(formData);
    showNotification('הטופס נשלח בהצלחה! נחזור אליכם בהקדם', 'success');
    
    // Method 2: Google Sheets
    // const success = await sendToGoogleSheets(formData);
    // if (success) {
    //     showNotification('הטופס נשלח בהצלחה! נחזור אליכם בהקדם', 'success');
    // }
    
    // Method 3: Email
    // const success = await sendViaEmail(formData);
    // if (success) {
    //     showNotification('הטופס נשלח בהצלחה! נחזור אליכם בהקדם', 'success');
    // }
    
    // Always save backup to localStorage
    saveToLocalStorage(formData);
    
    // Reset form
    this.reset();
    submitButton.textContent = originalText;
    submitButton.disabled = false;
});

// Final Contact Form
document.getElementById('finalContactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('contactName').value,
        phone: document.getElementById('contactPhone').value,
        email: document.getElementById('contactEmail').value,
        message: document.getElementById('contactMessage').value,
        source: 'Contact Form'
    };
    
    // Show loading state
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'שולח...';
    submitButton.disabled = true;
    
    // Send using selected method
    sendToWhatsApp(formData);
    showNotification('ההודעה נשלחה בהצלחה! נחזור אליכם בהקדם', 'success');
    
    // Save backup
    saveToLocalStorage(formData);
    
    // Reset form
    this.reset();
    submitButton.textContent = originalText;
    submitButton.disabled = false;
});

// ============================================
// Notification System
// ============================================

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    const styles = {
        success: 'background: #27ae60;',
        error: 'background: #e74c3c;',
        info: 'background: #3498db;'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        ${styles[type]}
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 3px 15px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
        font-family: 'Heebo', sans-serif;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ============================================
// Admin Panel (View Saved Leads)
// ============================================

// Add this to your page to view saved leads: ?admin=true
if (window.location.search.includes('admin=true')) {
    const password = prompt('Enter admin password:');
    if (password === '1234') { // Change this password!
        const leads = JSON.parse(localStorage.getItem('leads') || '[]');
        console.table(leads);
        
        // Create download link for CSV
        const csv = convertToCSV(leads);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `leads_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    }
}

function convertToCSV(data) {
    if (!data || data.length === 0) return '';
    
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(obj => 
        Object.values(obj).map(val => 
            typeof val === 'string' ? `"${val}"` : val
        ).join(',')
    );
    
    return [headers, ...rows].join('\n');
}

// ============================================
// Scroll Animations
// ============================================

function handleScrollAnimations() {
    const elements = document.querySelectorAll('.service-item, .feature-card, .gallery-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

// ============================================
// Mobile Menu Toggle
// ============================================

function createMobileMenu() {
    const menuHTML = `
        <button class="mobile-menu-toggle" id="menuToggle">
            <span></span>
            <span></span>
            <span></span>
        </button>
        <nav class="mobile-menu" id="mobileMenu">
            <a href="#hero">בית</a>
            <a href="#services">שירותים</a>
            <a href="#gallery">גלריה</a>
            <a href="#contact">צור קשר</a>
        </nav>
    `;
    
    const header = document.querySelector('.top-header .container');
    header.insertAdjacentHTML('beforeend', menuHTML);
    
    const toggle = document.getElementById('menuToggle');
    const menu = document.getElementById('mobileMenu');
    
    toggle.addEventListener('click', () => {
        menu.classList.toggle('active');
        toggle.classList.toggle('active');
    });
    
    // Close menu on link click
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            toggle.classList.remove('active');
        });
    });
}

// ============================================
// Initialize Everything
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    handleScrollAnimations();
    
    // Add mobile menu styles
    const mobileMenuStyles = `
        .mobile-menu-toggle {
            display: none;
            flex-direction: column;
            background: none;
            border: none;
            cursor: pointer;
            padding: 5px;
        }
        
        .mobile-menu-toggle span {
            width: 25px;
            height: 3px;
            background: var(--dark-blue);
            margin: 3px 0;
            transition: 0.3s;
        }
        
        .mobile-menu {
            display: none;
            position: fixed;
            top: 70px;
            right: -100%;
            width: 250px;
            background: white;
            box-shadow: -2px 0 10px rgba(0,0,0,0.1);
            transition: right 0.3s;
            z-index: 999;
            padding: 20px;
        }
        
        .mobile-menu.active {
            right: 0;
        }
        
        .mobile-menu a {
            display: block;
            padding: 15px;
            color: var(--dark-blue);
            text-decoration: none;
            border-bottom: 1px solid #eee;
            transition: background 0.3s;
        }
        
        .mobile-menu a:hover {
            background: var(--bg-light);
        }
        
        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: flex;
            }
            
            .mobile-menu {
                display: block;
            }
        }
        
        .mobile-menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(8px, 8px);
        }
        
        .mobile-menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(8px, -8px);
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = mobileMenuStyles;
    document.head.appendChild(style);
    
    // Initialize mobile menu
    if (window.innerWidth <= 768) {
        createMobileMenu();
    }
});

// ============================================
// Phone Number Formatter
// ============================================

document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) value = value.substr(0, 10);
        
        // Format as 054-646-1638
        if (value.length >= 6) {
            value = value.substr(0, 3) + '-' + value.substr(3, 3) + '-' + value.substr(6);
        } else if (value.length >= 3) {
            value = value.substr(0, 3) + '-' + value.substr(3);
        }
        
        e.target.value = value;
    });
});

// ============================================
// Accessibility Features (Israeli Law Compliance)
// ============================================

// Toggle accessibility panel
document.querySelector('.accessibility-toggle').addEventListener('click', function() {
    const panel = document.querySelector('.accessibility-panel');
    panel.classList.toggle('active');
    panel.setAttribute('aria-hidden', panel.classList.contains('active') ? 'false' : 'true');
});

// Font size adjustment
let currentFontSize = 100;
function adjustFontSize(change) {
    if (change === 0) {
        currentFontSize = 100;
    } else {
        currentFontSize += (change * 10);
        currentFontSize = Math.max(80, Math.min(150, currentFontSize));
    }
    document.documentElement.style.fontSize = currentFontSize + '%';
    localStorage.setItem('fontSize', currentFontSize);
}

// High contrast mode
function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
    localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
}

// Grayscale mode
function toggleGrayscale() {
    document.body.classList.toggle('grayscale');
    localStorage.setItem('grayscale', document.body.classList.contains('grayscale'));
}

// Underline links
function toggleUnderlineLinks() {
    document.body.classList.toggle('underline-links');
    localStorage.setItem('underlineLinks', document.body.classList.contains('underline-links'));
}

// Readable font
function toggleReadableFont() {
    document.body.classList.toggle('readable-font');
    localStorage.setItem('readableFont', document.body.classList.contains('readable-font'));
}

// Reset all accessibility settings
function resetAccessibility() {
    currentFontSize = 100;
    document.documentElement.style.fontSize = '100%';
    document.body.classList.remove('high-contrast', 'grayscale', 'underline-links', 'readable-font');
    localStorage.removeItem('fontSize');
    localStorage.removeItem('highContrast');
    localStorage.removeItem('grayscale');
    localStorage.removeItem('underlineLinks');
    localStorage.removeItem('readableFont');
}

// Load saved preferences
window.addEventListener('DOMContentLoaded', function() {
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
        currentFontSize = parseInt(savedFontSize);
        document.documentElement.style.fontSize = currentFontSize + '%';
    }
    
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }
    if (localStorage.getItem('grayscale') === 'true') {
        document.body.classList.add('grayscale');
    }
    if (localStorage.getItem('underlineLinks') === 'true') {
        document.body.classList.add('underline-links');
    }
    if (localStorage.getItem('readableFont') === 'true') {
        document.body.classList.add('readable-font');
    }
});

// Accessibility statement
function openAccessibilityStatement() {
    const statement = `
        <div style="direction: rtl; padding: 20px; max-width: 800px; margin: 0 auto;">
            <h2>הצהרת נגישות</h2>
            <p>אנו בליאם פיתוח ואחזקה מחויבים להנגיש את האתר לאנשים עם מוגבלויות.</p>
            <p>האתר עומד בדרישות תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג-2013.</p>
            <p>האתר מותאם לרמת AA על פי הנחיות WCAG 2.1.</p>
            <h3>פרטי רכז הנגישות:</h3>
            <p>טלפון: 054-6461638</p>
            <p>אימייל: liam.pt.israel@gmail.com</p>
        </div>
    `;
    
    const modal = document.createElement('div');
    modal.innerHTML = statement;
    modal.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:white;padding:20px;border-radius:10px;box-shadow:0 0 30px rgba(0,0,0,0.3);z-index:10002;max-height:80vh;overflow-y:auto;';
    
    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'סגור';
    closeBtn.onclick = () => modal.remove();
    closeBtn.style.cssText = 'margin-top:20px;padding:10px 30px;background:var(--primary-blue);color:white;border:none;border-radius:5px;cursor:pointer;';
    
    modal.appendChild(closeBtn);
    document.body.appendChild(modal);
}

// Keyboard navigation improvements
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-nav');
});

// Improve skip link visibility on keyboard navigation
document.addEventListener('keydown', function(e) {
    // Show skip link when Tab is pressed at the top of the page
    if (e.key === 'Tab' && window.scrollY < 100) {
        const skipLink = document.querySelector('.skip-to-content');
        if (skipLink && !skipLink.matches(':focus')) {
            skipLink.style.top = '0';
            setTimeout(() => {
                if (!skipLink.matches(':focus')) {
                    skipLink.style.top = '-50px';
                }
            }, 3000);
        }
    }
});

// Hide skip link when it loses focus
document.querySelector('.skip-to-content').addEventListener('blur', function() {
    this.style.top = '-50px';
});

// ============================================
// iOS Gallery Touch Support
// ============================================

// Detect iOS devices
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

if (isIOS || 'ontouchstart' in window) {
    // Add touch support for gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        let touchTimer;
        
        item.addEventListener('touchstart', function(e) {
            // Clear any existing timer
            clearTimeout(touchTimer);
            
            // Remove active class from other items
            document.querySelectorAll('.gallery-item').forEach(other => {
                if (other !== this) {
                    other.classList.remove('touch-active');
                }
            });
            
            // Add active class to current item
            this.classList.add('touch-active');
            
            // Remove the class after 3 seconds
            touchTimer = setTimeout(() => {
                this.classList.remove('touch-active');
            }, 3000);
        }, {passive: true});
    });
    
    // Close overlay when tapping outside
    document.addEventListener('touchstart', function(e) {
        if (!e.target.closest('.gallery-item')) {
            document.querySelectorAll('.gallery-item').forEach(item => {
                item.classList.remove('touch-active');
            });
        }
    }, {passive: true});
}

if ('ontouchstart' in window) {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('touchstart', function() {
            // Remove active class from other items
            document.querySelectorAll('.gallery-item').forEach(other => {
                if (other !== this) {
                    other.classList.remove('active-touch');
                }
            });
            // Toggle active class on this item
            this.classList.toggle('active-touch');
        });
    });
    
    // Close overlay when clicking outside
    document.addEventListener('touchstart', function(e) {
        if (!e.target.closest('.gallery-item')) {
            document.querySelectorAll('.gallery-item').forEach(item => {
                item.classList.remove('active-touch');
            });
        }
    });
}

// ============================================
// WhatsApp Reviews Scrolling
// ============================================

function scrollReviews(direction) {
    const container = document.getElementById('reviewsScroll');
    const scrollAmount = container.offsetWidth / 3; // Scroll by 1/3 of container width
    
    if (direction === 'left') {
        container.scrollLeft -= scrollAmount;
    } else {
        container.scrollLeft += scrollAmount;
    }
}

// Modal functionality
function openReviewModal(img) {
    const modal = document.getElementById('reviewModal');
    const modalImg = document.getElementById('modalImage');
    modal.classList.add('active');
    modalImg.src = img.src;
    document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function closeReviewModal() {
    const modal = document.getElementById('reviewModal');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scroll
}

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeReviewModal();
    }
});

// Update scroll button visibility based on scroll position
document.addEventListener('DOMContentLoaded', function() {
    const scrollContainer = document.getElementById('reviewsScroll');
    const leftBtn = document.querySelector('.scroll-btn.scroll-left');
    const rightBtn = document.querySelector('.scroll-btn.scroll-right');
    
    if (scrollContainer && leftBtn && rightBtn) {
        function updateScrollButtons() {
            const isAtStart = scrollContainer.scrollLeft <= 0;
            const isAtEnd = scrollContainer.scrollLeft >= 
                scrollContainer.scrollWidth - scrollContainer.offsetWidth - 10;
            
            leftBtn.style.opacity = isAtStart ? '0.3' : '1';
            leftBtn.style.pointerEvents = isAtStart ? 'none' : 'auto';
            
            rightBtn.style.opacity = isAtEnd ? '0.3' : '1';
            rightBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';
        }
        
        scrollContainer.addEventListener('scroll', updateScrollButtons);
        updateScrollButtons(); // Initial check
    }
});

// Touch/Swipe support for mobile
let isDown = false;
let startX;
let scrollLeft;

const scrollElement = document.getElementById('reviewsScroll');

if (scrollElement) {
    scrollElement.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - scrollElement.offsetLeft;
        scrollLeft = scrollElement.scrollLeft;
    });

    scrollElement.addEventListener('mouseleave', () => {
        isDown = false;
    });

    scrollElement.addEventListener('mouseup', () => {
        isDown = false;
    });

    scrollElement.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollElement.offsetLeft;
        const walk = (x - startX) * 2;
        scrollElement.scrollLeft = scrollLeft - walk;
    });
}

console.log('🚀 Liam Pituach website loaded successfully!');
console.log('📱 WhatsApp integration active');
console.log('💾 Local backup enabled');
console.log('📊 To view leads, add ?admin=true to URL');