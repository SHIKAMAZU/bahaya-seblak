// ===== GLOBAL VARIABLES =====
let currentTestimonial = 0;
let quizScore = 0;
let currentQuestion = 1;
const totalQuestions = 4;

// ===== DOM ELEMENTS =====
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const backToTop = document.getElementById('backToTop');
const closeModal = document.getElementById('closeModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const diseaseModal = document.getElementById('diseaseModal');
const calculateBtn = document.getElementById('calculateBtn');
const resultDiv = document.getElementById('result');
const meterFill = document.getElementById('meterFill');
const frequencyLabel = document.getElementById('frequencyLabel');
const recommendationText = document.getElementById('recommendationText');
const testimonialTrack = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const sliderDots = document.getElementById('sliderDots');
const dots = document.querySelectorAll('.dot');
const quizContainer = document.getElementById('quizContainer');
const nextQuestionBtn = document.getElementById('nextQuestion');
const prevQuestionBtn = document.getElementById('prevQuestion');
const progressFill = document.getElementById('progressFill');
const currentQuestionSpan = document.getElementById('currentQuestion');
const quizResult = document.getElementById('quizResult');
const retryQuizBtn = document.getElementById('retryQuiz');
const optionBtns = document.querySelectorAll('.option-btn');
const resultLevel = document.getElementById('resultLevel');
const levelTitle = document.getElementById('levelTitle');
const levelDescription = document.getElementById('levelDescription');
const scoreValue = document.getElementById('scoreValue');
const scoreFill = document.getElementById('scoreFill');
const resultAdvice = document.getElementById('resultAdvice');

// ===== NAVIGATION MENU TOGGLE (MOBILE) =====
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// ===== BACK TO TOP BUTTON =====
window.addEventListener('scroll', () => {
    // Show/hide back to top button
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
    
    // Add scrolled class to navbar
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== ANIMATED COUNTERS FOR STATISTICS =====
const statNumbers = document.querySelectorAll('.stat-number');
const statsSection = document.querySelector('.stats');

const animateCounters = () => {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current) + '%';
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target + '%';
            }
        };
        
        updateCounter();
    });
};

// Trigger counter animation when stats section is in view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

observer.observe(statsSection);

// ===== FREQUENCY CALCULATOR =====
calculateBtn.addEventListener('click', () => {
    const healthCondition = document.getElementById('healthCondition').value;
    const spicyLevel = document.getElementById('spicyLevel').value;
    
    let frequency = 0;
    let recommendation = '';
    
    // Calculate based on conditions
    if (healthCondition === 'healthy') {
        if (spicyLevel === 'low') {
            frequency = 8;
            recommendation = 'Anda memiliki lambung yang sehat dan memilih level pedas rendah. Anda masih bisa menikmati seblak 8 kali dalam sebulan, tapi tetap perhatikan reaksi tubuh.';
        } else if (spicyLevel === 'medium') {
            frequency = 4;
            recommendation = 'Dengan lambung sehat dan level pedas sedang, batasi konsumsi seblak maksimal 4 kali sebulan untuk mencegah masalah lambung di masa depan.';
        } else {
            frequency = 2;
            recommendation = 'Meski lambung sehat, level pedas tinggi tetap berisiko. Batasi maksimal 2 kali sebulan dan selalu konsumsi susu/yogurt setelahnya.';
        }
    } else if (healthCondition === 'sensitive') {
        if (spicyLevel === 'low') {
            frequency = 4;
            recommendation = 'Lambung Anda sensitif, jadi batasi konsumsi seblak pedas rendah maksimal 4 kali sebulan. Hindari makan saat perut kosong.';
        } else if (spicyLevel === 'medium') {
            frequency = 2;
            recommendation = 'Kombinasi lambung sensitif dan pedas sedang cukup berisiko. Batasi maksimal 2 kali sebulan dan siapkan obat maag jika diperlukan.';
        } else {
            frequency = 1;
            recommendation = 'Sangat tidak disarankan! Jika terpaksa, maksimal 1 kali sebulan dengan persiapan yang matang (setelah makan, minum susu, dll).';
        }
    } else if (healthCondition === 'gerd') {
        if (spicyLevel === 'low') {
            frequency = 2;
            recommendation = 'Dengan riwayat GERD/maag, sebaiknya hindari seblak pedas. Jika terpaksa, pilih yang rendah pedas maksimal 2 kali sebulan dengan pengawasan dokter.';
        } else {
            frequency = 0;
            recommendation = 'SANGAT TIDAK DISARANKAN! Seblak pedas dapat memperparah kondisi GERD/maag Anda. Konsultasi dengan dokter sebelum mengonsumsi makanan pedas.';
        }
    }
    
    // Update UI
    meterFill.style.width = `${(frequency / 8) * 100}%`;
    frequencyLabel.textContent = `${frequency} kali/bulan`;
    recommendationText.textContent = recommendation;
    resultDiv.classList.add('show');
    
    // Animate the meter
    setTimeout(() => {
        meterFill.style.transition = 'width 1.5s ease';
    }, 100);
});

// ===== TESTIMONIAL SLIDER =====
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const totalSlides = testimonialSlides.length;

function updateSlider() {
    testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonial);
    });
}

prevBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + totalSlides) % totalSlides;
    updateSlider();
});

nextBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % totalSlides;
    updateSlider();
});

// Dot click functionality
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        updateSlider();
    });
});

// Auto slide every 5 seconds
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % totalSlides;
    updateSlider();
}, 5000);

// ===== INTERACTIVE QUIZ =====
// Store selected answers
const selectedAnswers = {};

// Option button click handler
optionBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const questionId = this.closest('.quiz-question').id;
        const value = parseInt(this.getAttribute('data-value'));
        
        // Remove selected class from all options in this question
        this.closest('.quiz-options').querySelectorAll('.option-btn').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Add selected class to clicked option
        this.classList.add('selected');
        
        // Store the answer
        selectedAnswers[questionId] = value;
        
        // Enable next button
        nextQuestionBtn.disabled = false;
    });
});

// Next question button
nextQuestionBtn.addEventListener('click', () => {
    if (currentQuestion < totalQuestions) {
        // Hide current question
        document.getElementById(`question${currentQuestion}`).classList.remove('active');
        
        // Show next question
        currentQuestion++;
        document.getElementById(`question${currentQuestion}`).classList.add('active');
        
        // Update progress bar
        progressFill.style.width = `${(currentQuestion / totalQuestions) * 100}%`;
        currentQuestionSpan.textContent = currentQuestion;
        
        // Update button states
        prevQuestionBtn.disabled = false;
        
        // Disable next button until an option is selected
        nextQuestionBtn.disabled = true;
        
        // If we're on the last question, change button text
        if (currentQuestion === totalQuestions) {
            nextQuestionBtn.innerHTML = 'Lihat Hasil <i class="fas fa-chart-bar"></i>';
        }
    } else {
        // Calculate quiz score
        calculateQuizScore();
        
        // Hide all questions and show result
        document.querySelectorAll('.quiz-question').forEach(q => q.classList.remove('active'));
        quizResult.classList.add('show');
        
        // Hide progress and controls
        document.querySelector('.quiz-progress').style.display = 'none';
        document.querySelector('.quiz-controls').style.display = 'none';
    }
});

// Previous question button
prevQuestionBtn.addEventListener('click', () => {
    if (currentQuestion > 1) {
        // Hide current question
        document.getElementById(`question${currentQuestion}`).classList.remove('active');
        
        // Show previous question
        currentQuestion--;
        document.getElementById(`question${currentQuestion}`).classList.add('active');
        
        // Update progress bar
        progressFill.style.width = `${(currentQuestion / totalQuestions) * 100}%`;
        currentQuestionSpan.textContent = currentQuestion;
        
        // If we're on the first question, disable previous button
        if (currentQuestion === 1) {
            prevQuestionBtn.disabled = true;
        }
        
        // Change next button text back if needed
        if (currentQuestion < totalQuestions) {
            nextQuestionBtn.innerHTML = 'Selanjutnya <i class="fas fa-arrow-right"></i>';
        }
        
        // Re-select previously selected option for this question if exists
        const currentQuestionEl = document.getElementById(`question${currentQuestion}`);
        if (selectedAnswers[`question${currentQuestion}`] !== undefined) {
            const options = currentQuestionEl.querySelectorAll('.option-btn');
            options.forEach(option => {
                if (parseInt(option.getAttribute('data-value')) === selectedAnswers[`question${currentQuestion}`]) {
                    option.classList.add('selected');
                }
            });
            nextQuestionBtn.disabled = false;
        }
    }
});

// Calculate quiz score
function calculateQuizScore() {
    quizScore = 0;
    
    // Sum all selected answers
    for (const question in selectedAnswers) {
        quizScore += selectedAnswers[question];
    }
    
    // Update UI with results
    scoreValue.textContent = quizScore;
    scoreFill.style.width = `${(quizScore / 12) * 100}%`;
    
    // Determine risk level
    let level = '';
    let description = '';
    let advice = '';
    let icon = '';
    let color = '';
    
    if (quizScore <= 3) {
        level = 'Risiko Rendah';
        description = 'Kebiasaan makan seblak Anda relatif aman.';
        advice = 'Pertahankan kebiasaan baik Anda! Anda mengonsumsi seblak dengan frekuensi dan level pedas yang wajar, serta memperhatikan kondisi kesehatan. Lanjutkan kebiasaan ini dan tetap perhatikan reaksi tubuh terhadap makanan pedas.';
        icon = 'fas fa-shield-alt';
        color = '#2ED573';
    } else if (quizScore <= 6) {
        level = 'Risiko Sedang';
        description = 'Anda memiliki risiko sedang mengalami masalah kesehatan.';
        advice = 'Hati-hati! Frekuensi atau level pedas seblak yang Anda konsumsi sudah berada di batas aman. Pertimbangkan untuk mengurangi frekuensi atau memilih level pedas yang lebih rendah. Jangan lupa selalu konsumsi susu atau yogurt setelah makan pedas.';
        icon = 'fas fa-exclamation-triangle';
        color = '#FFA502';
    } else if (quizScore <= 9) {
        level = 'Risiko Tinggi';
        description = 'Kebiasaan makan seblak Anda berisiko tinggi!';
        advice = 'Waspada! Kebiasaan makan seblak Anda dapat menyebabkan masalah kesehatan serius seperti GERD, maag kronis, atau gangguan pencernaan. Sangat disarankan untuk mengurangi frekuensi menjadi maksimal 1-2 kali sebulan dan memilih level pedas rendah. Periksa ke dokter jika mengalami gejala sakit perut berulang.';
        icon = 'fas fa-skull-crossbones';
        color = '#FF4757';
    } else {
        level = 'Risiko Sangat Tinggi';
        description = 'Anda dalam bahaya kesehatan yang serius!';
        advice = 'PERINGATAN! Kebiasaan makan seblak Anda sangat berbahaya bagi kesehatan. Segera kurangi konsumsi seblak pedas dan konsultasikan dengan dokter spesialis pencernaan. Gejala seperti nyeri ulu hati, mual, atau gangguan pencernaan yang sering terjadi harus segera diperiksa. Pertimbangkan untuk berhenti mengonsumsi seblak pedas sementara waktu.';
        icon = 'fas fa-biohazard';
        color = '#E84118';
    }
    
    // Update result UI
    levelTitle.textContent = level;
    levelDescription.textContent = description;
    resultAdvice.innerHTML = `<p>${advice}</p>`;
    
    // Update icon and color
    const levelIcon = resultLevel.querySelector('.level-icon i');
    levelIcon.className = icon;
    levelIcon.style.color = color;
}

// Retry quiz button
retryQuizBtn.addEventListener('click', () => {
    // Reset quiz state
    quizScore = 0;
    currentQuestion = 1;
    selectedAnswers = {};
    
    // Reset UI
    document.querySelectorAll('.quiz-question').forEach((q, index) => {
        if (index === 0) {
            q.classList.add('active');
        } else {
            q.classList.remove('active');
        }
    });
    
    // Reset options
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Show first question, hide result
    quizResult.classList.remove('show');
    document.querySelector('.quiz-progress').style.display = 'block';
    document.querySelector('.quiz-controls').style.display = 'flex';
    
    // Reset progress
    progressFill.style.width = `${(1 / totalQuestions) * 100}%`;
    currentQuestionSpan.textContent = '1';
    
    // Reset buttons
    prevQuestionBtn.disabled = true;
    nextQuestionBtn.disabled = true;
    nextQuestionBtn.innerHTML = 'Selanjutnya <i class="fas fa-arrow-right"></i>';
});

// ===== MODAL FUNCTIONS =====
// Open modal when clicking on any danger card
document.querySelectorAll('.danger-card').forEach(card => {
    card.addEventListener('click', () => {
        diseaseModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });
});

// Close modal functions
function closeModalFunction() {
    diseaseModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable scrolling
}

closeModal.addEventListener('click', closeModalFunction);
closeModalBtn.addEventListener('click', closeModalFunction);

// Close modal when clicking outside content
diseaseModal.addEventListener('click', (e) => {
    if (e.target === diseaseModal) {
        closeModalFunction();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && diseaseModal.classList.contains('active')) {
        closeModalFunction();
    }
});

// ===== ANIMATE ELEMENTS ON SCROLL =====
const animatedElements = document.querySelectorAll('.danger-card, .tip-card, .stat-card');

const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Set initial state and observe
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    elementObserver.observe(el);
});

// ===== RANDOM SEBLAK FACT GENERATOR =====
const seblakFacts = [
    "Kandungan capsaicin dalam cabai bisa memicu produksi asam lambung berlebih.",
    "Makan pedas berlebihan dapat merusak lapisan pelindung lambung.",
    "Konsumsi seblak pedas saat perut kosong 5x lebih berbahaya.",
    "Level pedas '10' dalam seblak setara dengan 10 buah cabai rawit per porsi.",
    "Butuh 3 hari bagi lambung untuk pulih dari iritasi akibat makanan sangat pedas.",
    "Minum air setelah makan pedas justru menyebarkan capsaicin ke seluruh mulut.",
    "Susu lebih efektif menetralkan pedas daripada air karena mengandung casein.",
    "Konsumsi pedas berlebihan dapat meningkatkan risiko tukak lambung 3x lipat."
];

// Display random fact in console on page load (could be expanded to show on page)
console.log(`💡 Fakta Seblak: ${seblakFacts[Math.floor(Math.random() * seblakFacts.length)]}`);

// ===== HEARTBEAT ANIMATION FOR WARNING ELEMENTS =====
const warningElements = document.querySelectorAll('.warning-sign, .level.high');
warningElements.forEach(el => {
    setInterval(() => {
        el.style.transform = 'scale(1.1)';
        setTimeout(() => {
            el.style.transform = 'scale(1)';
        }, 300);
    }, 2000);
});

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('Website Bahaya Seblak Pedas telah dimuat! 🚨');
    
    // Initialize testimonial slider
    updateSlider();
    
    // Initialize quiz
    progressFill.style.width = `${(1 / totalQuestions) * 100}%`;
    
    // Add click event to scroll indicator
    document.querySelector('.scroll-indicator').addEventListener('click', () => {
        document.querySelector('#dangers').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Add hover effect to danger cards
    document.querySelectorAll('.danger-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Initialize tooltips for danger levels
    document.querySelectorAll('.level').forEach(level => {
        level.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.classList.contains('high') 
                ? 'Risiko tinggi: Dapat menyebabkan masalah serius' 
                : this.classList.contains('medium') 
                    ? 'Risiko sedang: Perlu perhatian khusus' 
                    : 'Risiko rendah: Masih dalam batas wajar';
            
            tooltip.style.position = 'absolute';
            tooltip.style.background = 'var(--dark)';
            tooltip.style.color = 'white';
            tooltip.style.padding = '8px 12px';
            tooltip.style.borderRadius = '4px';
            tooltip.style.fontSize = '0.8rem';
            tooltip.style.zIndex = '1000';
            tooltip.style.top = '-40px';
            tooltip.style.left = '50%';
            tooltip.style.transform = 'translateX(-50%)';
            tooltip.style.whiteSpace = 'nowrap';
            
            this.appendChild(tooltip);
        });
        
        level.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
});