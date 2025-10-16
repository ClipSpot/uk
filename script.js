// British Video Rewards - JavaScript for dynamic payments

class PaymentManager {
    constructor() {
        this.paymentsList = document.getElementById('paymentsList');
        this.payments = [];
        this.userNames = [
            'James Smith', 'Emma Wilson', 'Oliver Brown', 'Sophie Davis', 'William Taylor',
            'Charlotte Johnson', 'Harry Anderson', 'Amelia White', 'George Miller', 'Isabella Jones',
            'Jack Thompson', 'Grace Williams', 'Charlie Moore', 'Ruby Lewis', 'Alfie Clark',
            'Poppy Walker', 'Archie Hall', 'Evie Young', 'Oscar Allen', 'Mia King',
            'Theo Wright', 'Lily Scott', 'Leo Turner', 'Freya Green', 'Arthur Adams',
            'Maya Baker', 'Henry Nelson', 'Chloe Hill', 'Freddie Carter', 'Daisy Mitchell'
        ];
        
        this.ukCities = [
            'London', 'Manchester', 'Birmingham', 'Liverpool', 'Leeds', 'Sheffield',
            'Bristol', 'Nottingham', 'Leicester', 'Coventry', 'Bradford', 'Cardiff',
            'Belfast', 'Newcastle', 'Southampton', 'Portsmouth', 'Brighton', 'Plymouth',
            'Northampton', 'Reading', 'Luton', 'Wolverhampton', 'Bolton', 'Bournemouth',
            'Norwich', 'Swindon', 'Huddersfield', 'York', 'Ipswich', 'Blackpool'
        ];
        
        this.initialPayments();
        this.startPaymentUpdates();
    }
    
    initialPayments() {
        // Generate initial 10 payments
        for (let i = 0; i < 10; i++) {
            this.addPayment();
        }
    }
    
    generatePayment() {
        const userName = this.userNames[Math.floor(Math.random() * this.userNames.length)];
        const city = this.ukCities[Math.floor(Math.random() * this.ukCities.length)];
        const amount = (Math.random() * 150 + 10).toFixed(2);
        const timeAgo = Math.floor(Math.random() * 60) + 1;
        
        return {
            id: Date.now() + Math.random(),
            userName: userName,
            city: city,
            amount: amount,
            timeAgo: timeAgo
        };
    }
    
    addPayment() {
        const payment = this.generatePayment();
        this.payments.unshift(payment);
        
        // Keep only last 20 payments
        if (this.payments.length > 20) {
            this.payments.pop();
        }
        
        this.renderPayments();
    }
    
    formatTimeAgo(minutes) {
        if (minutes === 1) return '1 minute ago';
        if (minutes < 60) return `${minutes} minutes ago`;
        
        const hours = Math.floor(minutes / 60);
        if (hours === 1) return '1 hour ago';
        if (hours < 24) return `${hours} hours ago`;
        
        const days = Math.floor(hours / 24);
        if (days === 1) return '1 day ago';
        return `${days} days ago`;
    }
    
    getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }
    
    renderPayments() {
        this.paymentsList.innerHTML = '';
        
        this.payments.forEach((payment, index) => {
            const paymentElement = document.createElement('div');
            paymentElement.className = 'payment-item';
            paymentElement.style.animationDelay = `${index * 0.1}s`;
            
            paymentElement.innerHTML = `
                <div class="payment-user">
                    <div class="user-avatar">
                        ${this.getInitials(payment.userName)}
                    </div>
                    <div class="user-info">
                        <div class="user-name">${payment.userName}</div>
                        <div class="user-location">
                            <i class="fas fa-map-marker-alt"></i>
                            ${payment.city}
                        </div>
                    </div>
                </div>
                <div class="payment-amount">
                    <i class="fas fa-pound-sign"></i>
                    <span>£${payment.amount}</span>
                </div>
                <div class="payment-time">
                    ${this.formatTimeAgo(payment.timeAgo)}
                </div>
            `;
            
            this.paymentsList.appendChild(paymentElement);
        });
    }
    
    updatePaymentTimes() {
        // Update time for all payments
        this.payments.forEach(payment => {
            payment.timeAgo += 1;
        });
        
        this.renderPayments();
    }
    
    startPaymentUpdates() {
        // Add new payment every 3-7 seconds
        setInterval(() => {
            this.addPayment();
        }, Math.random() * 4000 + 3000);
        
        // Update payment times every minute
        setInterval(() => {
            this.updatePaymentTimes();
        }, 60000);
    }
}

// Counter animation for stats
class StatsCounter {
    constructor() {
        this.initCounters();
    }
    
    initCounters() {
        const userCountElement = document.querySelector('.header-stats .stat:first-child span');
        const payoutElement = document.querySelector('.header-stats .stat:last-child span');
        
        if (userCountElement) {
            this.animateCounter(userCountElement, 15247, '15,247 active users');
        }
        
        if (payoutElement) {
            this.animateCounter(payoutElement, 2847392, '£2,847,392 paid out');
        }
    }
    
    animateCounter(element, targetValue, suffix) {
        const startValue = 0;
        const duration = 2000;
        const startTime = performance.now();
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(startValue + (targetValue - startValue) * easeOutQuart);
            
            if (suffix.includes('£')) {
                element.textContent = `£${currentValue.toLocaleString()} paid out`;
            } else {
                element.textContent = `${currentValue.toLocaleString()} active users`;
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        requestAnimationFrame(updateCounter);
    }
}

// Smooth scrolling for CTA button
document.addEventListener('DOMContentLoaded', function() {
    // Initialize payment manager
    const paymentManager = new PaymentManager();
    
    // Initialize stats counter
    const statsCounter = new StatsCounter();
    
    // CTA button click handler
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Simulate redirect (replace with actual bot link)
            setTimeout(() => {
                alert('Redirecting to Telegram bot...\n(In the real version there will be a bot link here)');
            }, 300);
        });
    }
    
    // Add hover effects to payment items
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('.payment-item')) {
            e.target.closest('.payment-item').style.background = 'rgba(255, 255, 255, 0.15)';
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        if (e.target.closest('.payment-item')) {
            e.target.closest('.payment-item').style.background = 'rgba(255, 255, 255, 0.1)';
        }
    });
    
    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
    
    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-title span');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
});

// Add some British-themed easter eggs
document.addEventListener('keydown', function(e) {
    // Konami code for British flag animation
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    window.konamiIndex = window.konamiIndex || 0;
    
    if (e.keyCode === konamiCode[window.konamiIndex]) {
        window.konamiIndex++;
        if (window.konamiIndex === konamiCode.length) {
            window.konamiIndex = 0;
            showBritishFlag();
        }
    } else {
        window.konamiIndex = 0;
    }
});

function showBritishFlag() {
    const flag = document.createElement('div');
    flag.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 200px;
        height: 120px;
        background: linear-gradient(45deg, #012169 25%, transparent 25%), 
                    linear-gradient(-45deg, #012169 25%, transparent 25%), 
                    linear-gradient(45deg, transparent 75%, #012169 75%), 
                    linear-gradient(-45deg, transparent 75%, #012169 75%),
                    #C8102E;
        background-size: 60px 60px;
        background-position: 0 0, 0 30px, 30px -30px, -30px 0px;
        border: 3px solid #fff;
        border-radius: 10px;
        z-index: 9999;
        animation: britishFlag 2s ease-in-out;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    `;
    
    document.body.appendChild(flag);
    
    setTimeout(() => {
        flag.remove();
    }, 2000);
}

// Add CSS for British flag animation
const style = document.createElement('style');
style.textContent = `
    @keyframes britishFlag {
        0% { transform: translate(-50%, -50%) scale(0) rotate(0deg); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.2) rotate(180deg); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(1) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);
