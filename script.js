// Interactive Digital Portfolio - Main JavaScript File
// Enhanced with smooth animations, scroll effects, and interactive features
// Portfolio for Katakam Lokesh Kumar Reddy - Software Developer

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    initializeAnimations();
    initializeSkillBars();
    initializeCounters();
    initializeContactForm();
    initializeScrollEffects();
    initializeScrollToTop();
    initializeProjectModals();
    initializeResumeViewer();
    initializeDeviceOptimizations();
    initializePerformanceOptimizations();
    initializeViewportFix();
    initializeServiceWorker();
    
    console.log('Lokesh Portfolio loaded successfully! 🚀');
});

// Service Worker Registration for PWA
function initializeServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then((registration) => {
                    console.log('ServiceWorker registration successful');
                })
                .catch((error) => {
                    console.log('ServiceWorker registration failed');
                });
        });
    }
}

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        // Toggle mobile menu
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Update active nav link based on scroll position
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        }
    });
}

// Update active navigation link based on current section
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Initialize scroll-based animations
function initializeAnimations() {
    // AOS (Animate On Scroll) initialization
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => observer.observe(el));
}

// Initialize skill bars animation
function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width');
                setTimeout(() => {
                    skillBar.style.width = width;
                }, 200);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => skillObserver.observe(bar));
}

// Initialize counters animation
function initializeCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const increment = target / 100;
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 20);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
}

// Initialize contact form
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

// Handle contact form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    try {
        // Simulate form submission (replace with actual endpoint)
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Show success message
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        form.reset();
        
    } catch (error) {
        showNotification('Failed to send message. Please try again.', 'error');
    } finally {
        // Reset button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: 'white',
        background: type === 'success' ? '#10b981' : '#ef4444',
        zIndex: '9999',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Initialize scroll effects
function initializeScrollEffects() {
    // Check if device supports smooth scrolling and parallax
    const supportsParallax = !(/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    
    if (supportsParallax) {
        // Parallax effect for hero section (only on desktop)
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            
            if (hero) {
                const rate = scrolled * -0.5;
                hero.style.transform = `translateY(${rate}px)`;
            }
        });
    }
}

// Initialize scroll to top button
function initializeScrollToTop() {
    // Create scroll to top button
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
}

// Project modal functionality
function initializeProjectModals() {
    // Project details data
    const projectDetails = {
        modernization: {
            title: 'Legacy Application Modernization',
            duration: 'July 2023 - Present',
            organization: 'Lumen Technologies',
            technologies: ['Java', 'Angular', 'Node.js', 'TypeScript', 'REST APIs'],
            description: `Led the comprehensive transformation of a tightly coupled legacy Java application 
                         into a modern, modular architecture. This involved redesigning the entire system 
                         with Angular for the front-end and Node.js for the backend.`,
            responsibilities: [
                'Analyzed existing legacy Java applications to understand architecture and dependencies',
                'Designed modern microservices architecture using Node.js',
                'Developed responsive Angular UI components with TypeScript',
                'Implemented RESTful APIs for seamless data exchange',
                'Ensured backward compatibility during migration process',
                'Conducted performance optimization resulting in 50% improvement in user engagement'
            ],
            results: [
                'Reduced server load by 60%',
                'Improved application access speed by 75%',
                '50% increase in user engagement',
                'Enhanced maintainability and scalability',
                'Reduced development time for new features by 40%'
            ]
        },
        chatbot: {
            title: 'AI Chatbot Interface',
            duration: 'July 2024 - October 2024',
            organization: 'Lumen Technologies',
            technologies: ['Angular', 'AWS Bedrock', 'GenAI', 'Power BI', 'TypeScript'],
            description: `Developed an interactive chatbot interface for the CMS Viewer application using 
                         Amazon Bedrock, enabling seamless retrieval of relevant information through 
                         GenAI-powered responses.`,
            responsibilities: [
                'Integrated Amazon Bedrock for GenAI capabilities',
                'Developed Angular-based chatbot interface',
                'Integrated Power BI reports within the chat interface',
                'Implemented natural language processing for user queries',
                'Created responsive UI for optimal user experience',
                'Automated information retrieval processes'
            ],
            results: [
                'Reduced query resolution time by 92%',
                'Improved operational efficiency significantly',
                'Enhanced user satisfaction through instant responses',
                'Automated repetitive information retrieval tasks'
            ]
        },
        employee: {
            title: 'Employee Clarity Allocation Report',
            duration: 'March 2024 - May 2024',
            organization: 'Lumen Technologies',
            technologies: ['Angular', 'TypeScript', 'HTML/CSS', 'REST APIs'],
            description: `Developed an interactive interface using the Angular framework for obtaining 
                         employee details and fetching clarity timesheets with enhanced user experience.`,
            responsibilities: [
                'Enhanced UI to provide seamless and intuitive user experiences',
                'Integrated clarity time sheets with employee details',
                'Developed comprehensive data views for time tracking',
                'Optimized interface for accessibility and efficiency',
                'Implemented responsive design principles'
            ],
            results: [
                'Streamlined employee time tracking process',
                'Improved data accuracy and accessibility',
                'Enhanced user interface satisfaction',
                'Reduced manual data entry time'
            ]
        },
        customer: {
            title: 'Customer Base Report',
            duration: 'October 2024 - November 2024',
            organization: 'Lumen Technologies',
            technologies: ['Power BI Desktop', 'BI Service', 'Power Query', 'DAX', 'Oracle'],
            description: `Created comprehensive BI reports to visualize customer data at different stages, 
                         facilitating quick identification and resolution of data issues.`,
            responsibilities: [
                'Created insightful reports to view customer data at different stages',
                'Designed BI Reports to visualize customer data and identify breakpoints',
                'Developed DAX expressions for complex data calculations',
                'Integrated Oracle database connections',
                'Enabled quick identification and resolution of data issues'
            ],
            results: [
                'Improved operational efficiency in data analysis',
                'Enhanced data visualization capabilities',
                'Faster identification of data inconsistencies',
                'Reduced time for data issue resolution'
            ]
        }
    };

    // Make openProjectModal globally available
    window.openProjectModal = function(projectKey) {
        const project = projectDetails[projectKey];
        if (!project) return;

        const modal = document.getElementById('projectModal');
        const modalContent = document.getElementById('modalContent');
        const modalTitle = document.getElementById('modalTitle');

        modalTitle.textContent = project.title;
        
        modalContent.innerHTML = `
            <div class="project-detail-header">
                <div class="project-meta">
                    <div class="meta-item">
                        <i class="fas fa-calendar"></i>
                        <span>${project.duration}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-building"></i>
                        <span>${project.organization}</span>
                    </div>
                </div>
                <div class="project-tech-stack">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
            
            <div class="project-description">
                <h3>Project Overview</h3>
                <p>${project.description}</p>
            </div>
            
            <div class="project-responsibilities">
                <h3>Key Responsibilities</h3>
                <ul>
                    ${project.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                </ul>
            </div>
            
            <div class="project-results">
                <h3>Results & Impact</h3>
                <ul class="results-list">
                    ${project.results.map(result => `<li>${result}</li>`).join('')}
                </ul>
            </div>
        `;

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    // Make closeProjectModal globally available
    window.closeProjectModal = function() {
        const modal = document.getElementById('projectModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('projectModal');
        if (e.target === modal) {
            closeProjectModal();
        }
    });
}

// Resume functionality
function initializeResumeViewer() {
    // Make viewResume globally available
    window.viewResume = function() {
        const modal = document.getElementById('resumeModal');
        const iframe = document.getElementById('resumeViewer');
        
        // Generate resume content
        const resumeHTML = generateResumeHTML();
        const blob = new Blob([resumeHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        
        iframe.src = url;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    // Make closeResumeModal globally available
    window.closeResumeModal = function() {
        const modal = document.getElementById('resumeModal');
        const iframe = document.getElementById('resumeViewer');
        
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Clean up blob URL
        if (iframe.src.startsWith('blob:')) {
            URL.revokeObjectURL(iframe.src);
        }
    };

    // Make downloadResume globally available
    window.downloadResume = function() {
        // Generate PDF using jsPDF if available, otherwise download HTML
        if (typeof window.jsPDF !== 'undefined') {
            generatePDFResume();
        } else {
            downloadHTMLResume();
        }
    };
}

// Generate HTML resume content
function generateResumeHTML() {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Katakam Lokesh Kumar Reddy - Resume</title>
        <style>
            body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
            .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #667eea; padding-bottom: 20px; }
            .header h1 { margin: 0; color: #667eea; font-size: 2.5rem; }
            .contact-info { margin: 10px 0; }
            .contact-info span { margin: 0 15px; }
            .section { margin: 25px 0; }
            .section h2 { color: #667eea; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-bottom: 15px; }
            .job-title { font-weight: bold; color: #333; }
            .company { color: #667eea; font-style: italic; }
            .duration { color: #666; font-size: 0.9rem; }
            ul { margin: 10px 0; padding-left: 20px; }
            .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; }
            .skill-category h3 { color: #667eea; margin-bottom: 10px; }
            .skills-list { display: flex; flex-wrap: wrap; gap: 8px; }
            .skill-item { background: #f0f0f0; padding: 4px 8px; border-radius: 4px; font-size: 0.9rem; }
            .education-item { margin: 15px 0; }
            .cert-item { margin: 10px 0; padding: 10px; background: #f9f9f9; border-left: 3px solid #667eea; }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>Katakam Lokesh Kumar Reddy</h1>
            <div class="contact-info">
                <span>📧 lokeshkatakam.7032@gmail.com</span>
                <span>📱 +91 7032909965</span>
                <span>📍 Kadiri, Andhra Pradesh, 515521</span>
                <span>💼 LinkedIn</span>
            </div>
        </div>

        <div class="section">
            <h2>Professional Summary</h2>
            <p>Software Development Engineer with over 2.3+ years of experience in managing diverse applications and efficiently resolving complex issues. Skilled in debugging and optimizing Java-based systems, with a strong passion for AWS services and Power BI tools. Proven ability to deliver customized, customer-centric solutions and consistently drive improvements in user engagement and system performance.</p>
        </div>

        <div class="section">
            <h2>Professional Experience</h2>
            <div>
                <div class="job-title">Software Developer</div>
                <div class="company">Lumen Technologies</div>
                <div class="duration">July 2023 - Present</div>
                <ul>
                    <li>Analyzed and modernized legacy Java-based applications by converting them into lightweight Angular front-end applications with Node.js backend</li>
                    <li>Enhanced user engagement by 50% through improved performance, scalability, and user experience</li>
                    <li>Collaborated with cross-functional teams to ensure timely delivery and boost customer satisfaction by 20%</li>
                    <li>Designed reports and dashboards for quick insights into application productivity</li>
                    <li>Worked on 10+ legacy applications providing production support, monitoring, and resolving incidents</li>
                </ul>
            </div>
        </div>

        <div class="section">
            <h2>Key Projects</h2>
            
            <div style="margin-bottom: 20px;">
                <h3>1. Legacy Application Modernization</h3>
                <p><strong>Duration:</strong> July 2023 - Present | <strong>Role:</strong> Full Stack Developer</p>
                <p>Led transformation of tightly coupled legacy Java application into modern Angular + Node.js architecture, resulting in 50% increase in user engagement and enhanced performance.</p>
            </div>

            <div style="margin-bottom: 20px;">
                <h3>2. AI Chatbot Interface</h3>
                <p><strong>Duration:</strong> July 2024 - October 2024 | <strong>Role:</strong> Frontend Developer</p>
                <p>Developed interactive chatbot using Amazon Bedrock, reducing query resolution time by 92% and improving operational efficiency.</p>
            </div>

            <div style="margin-bottom: 20px;">
                <h3>3. Employee Clarity Allocation Report</h3>
                <p><strong>Duration:</strong> March 2024 - May 2024 | <strong>Role:</strong> Angular Developer</p>
                <p>Built interactive interface for employee details and timesheet integration with enhanced UX.</p>
            </div>

            <div style="margin-bottom: 20px;">
                <h3>4. Customer Base Report</h3>
                <p><strong>Duration:</strong> October 2024 - November 2024 | <strong>Role:</strong> BI Developer</p>
                <p>Created comprehensive Power BI reports for customer data visualization and operational efficiency.</p>
            </div>
        </div>

        <div class="section">
            <h2>Technical Skills</h2>
            <div class="skills-grid">
                <div class="skill-category">
                    <h3>Programming Languages</h3>
                    <div class="skills-list">
                        <span class="skill-item">Java</span>
                        <span class="skill-item">Angular</span>
                        <span class="skill-item">Node.js</span>
                        <span class="skill-item">TypeScript</span>
                        <span class="skill-item">Shell Scripting</span>
                    </div>
                </div>
                <div class="skill-category">
                    <h3>Data & BI Tools</h3>
                    <div class="skills-list">
                        <span class="skill-item">Power BI</span>
                        <span class="skill-item">ETL</span>
                        <span class="skill-item">DAX</span>
                        <span class="skill-item">Power Apps</span>
                    </div>
                </div>
                <div class="skill-category">
                    <h3>AWS Services</h3>
                    <div class="skills-list">
                        <span class="skill-item">IAM</span>
                        <span class="skill-item">EC2</span>
                        <span class="skill-item">VPC</span>
                        <span class="skill-item">S3</span>
                        <span class="skill-item">Lambda</span>
                        <span class="skill-item">Bedrock</span>
                        <span class="skill-item">Terraform</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>Education</h2>
            <div class="education-item">
                <div class="job-title">Bachelor's in Computer Science and Engineering</div>
                <div class="company">Sri Venkateswara University</div>
                <div class="duration">June 2020 - June 2023</div>
            </div>
            <div class="education-item">
                <div class="job-title">Diploma in Computer Engineering</div>
                <div class="company">Loyola Polytechnic, Pulivendula</div>
                <div class="duration">June 2017 - June 2020</div>
            </div>
        </div>

        <div class="section">
            <h2>Certifications</h2>
            <div class="cert-item">
                <strong>AWS Certified Cloud Practitioner (CCP)</strong> - Amazon Web Services
            </div>
            <div class="cert-item">
                <strong>Power BI Professional</strong> - Udemy Certification
            </div>
            <div class="cert-item">
                <strong>AngularJS Development</strong> - Udemy Certification
            </div>
            <div class="cert-item">
                <strong>Linux Programming and Shell Scripting</strong> - Lumen Technologies
            </div>
        </div>
    </body>
    </html>
    `;
}

// Generate PDF resume using jsPDF
function generatePDFResume() {
    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();
    
    // Add content to PDF
    doc.setFontSize(20);
    doc.setTextColor(102, 126, 234);
    doc.text('Katakam Lokesh Kumar Reddy', 20, 30);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text('Software Development Engineer', 20, 40);
    
    doc.text('📧 lokeshkatakam.7032@gmail.com  📱 +91 7032909965', 20, 50);
    doc.text('📍 Kadiri, Andhra Pradesh, 515521', 20, 60);
    
    // Add sections
    let yPos = 80;
    
    // Professional Summary
    doc.setFontSize(14);
    doc.setTextColor(102, 126, 234);
    doc.text('Professional Summary', 20, yPos);
    yPos += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    const summaryText = doc.splitTextToSize(
        'Software Development Engineer with over 2.3+ years of experience in managing diverse applications and efficiently resolving complex issues. Skilled in debugging and optimizing Java-based systems, with strong passion for AWS services and Power BI tools.',
        170
    );
    doc.text(summaryText, 20, yPos);
    yPos += summaryText.length * 5 + 10;
    
    // Experience
    doc.setFontSize(14);
    doc.setTextColor(102, 126, 234);
    doc.text('Professional Experience', 20, yPos);
    yPos += 15;
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text('Software Developer - Lumen Technologies', 20, yPos);
    yPos += 10;
    
    doc.setFontSize(10);
    doc.text('July 2023 - Present', 20, yPos);
    yPos += 10;
    
    const achievements = [
        '• Enhanced user engagement by 50% through application modernization',
        '• Collaborated with cross-functional teams, boosting customer satisfaction by 20%',
        '• Modernized 10+ legacy applications using Java, Angular, and Node.js'
    ];
    
    achievements.forEach(achievement => {
        doc.text(achievement, 25, yPos);
        yPos += 7;
    });
    
    // Add more sections as space permits
    yPos += 10;
    doc.setFontSize(14);
    doc.setTextColor(102, 126, 234);
    doc.text('Technical Skills', 20, yPos);
    yPos += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text('Programming: Java, Angular, Node.js, TypeScript, Shell Scripting', 20, yPos);
    yPos += 7;
    doc.text('Data & BI: Power BI, ETL, DAX, Power Apps', 20, yPos);
    yPos += 7;
    doc.text('AWS: IAM, EC2, VPC, S3, Lambda, Bedrock, Terraform', 20, yPos);
    
    // Save the PDF
    doc.save('Katakam_Lokesh_Kumar_Reddy_Resume.pdf');
}

// Download HTML resume
function downloadHTMLResume() {
    const resumeHTML = generateResumeHTML();
    const blob = new Blob([resumeHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Katakam_Lokesh_Kumar_Reddy_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Utility function to handle responsive navigation
function handleResponsiveNav() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    if (window.innerWidth > 991.98) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
}

// Device detection and optimization
function initializeDeviceOptimizations() {
    // Detect touch device
    const isTouchDevice = ('ontouchstart' in window) || 
                         (navigator.maxTouchPoints > 0) || 
                         (navigator.msMaxTouchPoints > 0);
    
    if (isTouchDevice) {
        document.body.classList.add('touch-device');
        
        // Optimize touch interactions
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            card.addEventListener('touchend', function() {
                this.style.transform = '';
            });
        });
    }
    
    // Detect mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        document.body.classList.add('mobile-device');
        
        // Disable parallax and heavy animations on mobile
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = 'none';
        }
        
        // Optimize modal for mobile
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.addEventListener('touchmove', (e) => {
                e.preventDefault();
            }, { passive: false });
        });
    }
    
    // Detect screen size and orientation
    function handleOrientationChange() {
        setTimeout(() => {
            // Refresh AOS on orientation change
            if (typeof AOS !== 'undefined') {
                AOS.refresh();
            }
            
            // Recalculate timeline positions
            const timelineItems = document.querySelectorAll('.timeline-item');
            timelineItems.forEach((item, index) => {
                if (window.innerWidth <= 768) {
                    item.style.animationDelay = `${index * 0.1}s`;
                }
            });
        }, 100);
    }
    
    // Listen for orientation changes
    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleOrientationChange);
}

// Performance optimization for low-end devices
function initializePerformanceOptimizations() {
    // Reduce animations on slower devices
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    
    if (connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g')) {
        document.body.classList.add('slow-connection');
        
        // Disable heavy animations
        const style = document.createElement('style');
        style.textContent = `
            .slow-connection * {
                animation-duration: 0.1s !important;
                transition-duration: 0.1s !important;
            }
            .slow-connection .floating-icon {
                animation: none !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize viewport height fix for mobile browsers
function initializeViewportFix() {
    function setViewportHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
    window.addEventListener('orientationchange', () => {
        setTimeout(setViewportHeight, 100);
    });
}

// Add resize listener
window.addEventListener('resize', handleResponsiveNav);

// Add smooth scrolling for all anchor links
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        scrollToSection(targetId);
    }
});

// Initialize typing effect for hero section
function initializeTypingEffect() {
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const text = subtitle.textContent;
        subtitle.textContent = '';
        
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                subtitle.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, 100);
    }
}

// Call typing effect after page load
setTimeout(initializeTypingEffect, 1000);

// Add CSS for modal styling
const modalStyles = `
    .project-detail-header {
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #eee;
    }
    
    .project-meta {
        display: flex;
        gap: 2rem;
        margin-bottom: 1rem;
        flex-wrap: wrap;
    }
    
    .meta-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: #666;
    }
    
    .meta-item i {
        color: #667eea;
    }
    
    .project-tech-stack {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }
    
    .tech-tag {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 500;
    }
    
    .project-description,
    .project-responsibilities,
    .project-results {
        margin-bottom: 2rem;
    }
    
    .project-description h3,
    .project-responsibilities h3,
    .project-results h3 {
        color: #333;
        margin-bottom: 1rem;
        font-size: 1.2rem;
    }
    
    .project-responsibilities ul,
    .project-results ul {
        list-style: none;
        padding: 0;
    }
    
    .project-responsibilities li,
    .project-results li {
        position: relative;
        padding-left: 1.5rem;
        margin-bottom: 0.5rem;
        line-height: 1.6;
    }
    
    .project-responsibilities li::before {
        content: '▶';
        position: absolute;
        left: 0;
        color: #667eea;
        font-size: 0.8rem;
    }
    
    .results-list li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: #10b981;
        font-weight: bold;
    }
    
    @media (max-width: 768px) {
        .project-meta {
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .project-tech-stack {
            justify-content: center;
        }
    }
`;

// Inject modal styles
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);
