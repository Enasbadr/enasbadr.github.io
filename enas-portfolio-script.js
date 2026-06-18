/* ========================================
   ENAS BADR PORTFOLIO - SCRIPTS
   Interactive Elements, Dynamic Translation & Dark Mode Core Engine
   ======================================== */

// ========== TRANSLATION DATABASE ==========
const translations = {
    en: {
        'nav-about': 'About', 'nav-work': 'Work', 'nav-experience': 'Experience', 'nav-skills': 'Skills', 'nav-contact': 'Contact',
        'hero-title': 'Designing Intuitive Digital Products out of Complex Systems',
        'hero-subtitle': 'I am a UX/UI Designer with a foundational background in laboratory science. I specialize in breaking down data-heavy, technical systems into seamless, accessible, and human-centered experiences.',
        'btn-view-work': 'View Case Studies', 'btn-contact': 'Contact Me', 'scroll': 'Scroll to explore',
        'about-title': 'About Me',
        'about-p1': 'I\'m Enas Badr Khalifa, a Microbiology and Chemistry graduate with a unique journey from laboratory precision to digital design.',
        'about-p2': 'My foundation in scientific analysis taught me how to break down complex problems, validate assumptions through research, and pursue accuracy relentlessly. These principles became the backbone of my UX practice.',
        'about-p3': 'After years working in medical laboratory testing and water quality analysis, I discovered that my passion lay in making complex systems understandable to others. This led me to the Google UX Design Certificate, where I mastered user research, wireframing, prototyping, and accessibility standards.',
        'about-p4': 'Today, I combine my analytical mindset with design thinking to create intuitive digital experiences for scientific and technical domains. Whether designing interfaces for data-heavy applications or simplifying educational content, I believe design is a bridge between complex systems and human understanding.',
        'highlight-research': 'User Research & Testing', 'highlight-research-desc': 'Interviews, usability studies, accessibility audits',
        'highlight-design': 'Design & Prototyping', 'highlight-design-desc': 'Figma, Adobe Suite, interaction design, systems',
        'highlight-science': 'Scientific Expertise', 'highlight-science-desc': 'Domain knowledge in lab systems, data viz, quality control',
        
        // Projects
        'work-title': 'Featured Projects',
        'work-subtitle': 'Selected works demonstrating analytical UX research, digital product design, and creative innovation.',
        'pillar-core': '📂 Core UI/UX Products', 'pillar-creative': '🚀 Creative Lab & Ventures',
        'case1-tag': 'Flagship Project',
        'case1-title': 'LabSafe: Safety Training Platform',
        'case1-desc': 'An individual project designing a comprehensive laboratory safety ecosystem. Built a Mobile App for safety training and simulation, alongside an Admin Dashboard for real-time monitoring, integrated with an embedded AI assistant (Dr. Safety AI). Developed from wireframes on Sketch, ideated using Google AI Studio, and refined via VS Code.',
        
        'case2-tag': 'WIP / Concept UI',
        'case2-title': 'Industrial Water Quality Monitoring',
        'case2-desc': 'Designed a high-density data visualization dashboard for real-time water quality monitoring. Focused on cognitive load reduction for quality control specialists, transforming complex biochemical data into actionable system alerts.',
        
        'case3-title': 'Madar: E-Commerce Brand & Strategy',
        'case3-desc': 'Launched a custom youth apparel brand specializing in oversized digital prints for the local Egyptian market. Directed the brand visual identity and optimized marketing copy utilizing PAS, SCQA, and Pixar storytelling frameworks to maximize user engagement.',
        'case4-title': 'AI Video Production & Motion Design',
        'case4-desc': 'Explored the boundaries of interactive digital content using generative AI tools and advanced video creation. Focused on creating fluid micro-interactions and high-impact visual storytelling to elevate digital presence.',
        
        // Buttons Inside Cards
        'btn-live-app': 'Launch Live App', 'btn-view-portfolio': 'View Portfolio', 'btn-not-deployed': 'Not Deployed',
        
        // Timeline 
        'exp-title': 'My Professional Evolution', 'exp-subtitle': 'How scientific precision evolved into human-centered digital experiences.',
        'exp1-title': 'The Analytical Foundation', 'exp1-sub': 'Microbiology & Laboratory Analysis',
        'exp1-desc': 'Spent years in medical laboratories and quality control monitoring. This phase hardwired my brain for relentless user research, data validation, problem isolation, and absolute design precision.',
        'exp2-title': 'The Visual & Creative Leap', 'exp2-sub': 'Graphic Design & E-Commerce Branding',
        'exp2-desc': 'Transitioned into the digital arts through the Digital Egypt Pioneers program. Mastered high-fidelity layout creation, and applied these skills directly by launching "Madar", mastering e-commerce layout psychology, copywriting frameworks, and youth marketing.',
        'exp3-title': 'The Core Synthesis (Present)', 'exp3-sub': 'UI/UX Architecture & AI Integration',
        'exp3-desc': 'Currently synthesizing analytical logic with advanced design interaction as a DEBI Scholar (DigiXperience track). Specializing in designing complex dashboard ecosystems (like LabSafe), writing responsive front-end layouts, and seamlessly embedding AI workflows into applications.',
        
        // Skills & Contact
        'skills-title': 'Skills & Expertise', 'skills-ux': 'UX Research & Design', 'skill-user-research': 'User Research & Interviews', 'skill-personas': 'User Personas & Journeys', 'skill-wireframing': 'Wireframing & Prototyping', 'skill-usability': 'Usability Testing', 'skill-accessibility': 'Accessibility (WCAG 2.1)', 'skill-ia': 'Information Architecture', 'skills-visual': 'UI & Visual Design', 'skill-figma': 'Figma & Design Systems', 'skill-adobe': 'Adobe Suite & Motion Design', 'skill-motion': 'Micro-interactions & Transitions', 'skill-responsive': 'Responsive Layouts', 'skill-typography': 'Typography & Design Tokens', 'skill-web': 'HTML, CSS, JavaScript (Frontend)', 'skills-scientific': 'Scientific & Analytical', 'skill-microbiology': 'Microbiology & Chemistry', 'skill-lab': 'Laboratory Analysis & Testing', 'skill-data-viz': 'Data Visualization', 'skill-quality': 'Quality Systems (ISO/GMP)', 'skill-problem': 'Problem-Solving & Analysis', 'skill-documentation': 'Technical Documentation',
        'contact-title': 'Let\'s Connect', 'contact-subtitle': 'I\'m open to exploring new opportunities and collaborating on meaningful design projects.',
        'contact-email': 'enas.b166@gmail.com', 'contact-linkedin': 'LinkedIn Profile', 'contact-behance': 'Behance Portfolio',
        'form-name': 'Your Name', 'form-email': 'Your Email', 'form-message': 'Your Message', 'form-submit': 'Send Message',
        'form-sending': 'Sending message...', 'form-error': 'Oops! Something went wrong. Please try again.',
        'footer': '© 2026 Enas Badr Khalifa. Designed & developed with precision and care.'
    },
    ar: {
        'nav-about': 'عني', 'nav-work': 'المشاريع', 'nav-experience': 'الخبرة', 'nav-skills': 'المهارات', 'nav-contact': 'تواصل معي',
        'hero-title': 'تصميم منتجات رقمية سلسة من أنظمة معقدة',
        'hero-subtitle': 'مصممة واجهات وتجربة مستخدم (UX/UI) بخلفية في الميكروبيولوجيا والكيمياء والتحليل المخبري. متخصصة في تفكيك البيانات المكثفة والأنظمة التقنية المعقدة وتحويلها إلى تجارب رقمية بديهية وسهلة الاستخدام.',
        'btn-view-work': 'المعرض الإبداعي', 'btn-contact': 'تواصل معي', 'scroll': 'قم بالتمرير للاستكشاف',
        'about-title': 'عني',
        'about-p1': 'أنا إيناس بدر خليفة، خريجة ميكروبيولوجيا وكيمياء برحلة فريدة من الدقة المخبرية إلى التصميم الرقمي والواجهات.',
        'about-p2': 'أساسي في التحليل العلمي علّمني كيفية تفكيك المشاكل المعقدة، والتحقق من الافتراضات من خلال البحث، والسعي للدقة المطلقة. أصبحت هذه المبادئ هي العمود القبلي والأساسي لممارستي في تصميم تجربة المستخدم.',
        'about-p3': 'بعد سنوات من العمل في الاختبارات المخبرية الطبية وتحليل جودة المياه، اكتشفت أن شغفي يكمن في جعل الأنظمة المعقدة مفهومة وسلسة للبشر. قادني هذا للحصول على شهادة Google UX Design، حيث أتقنت أبحاث المستخدم، ورسم الهياكل، وبناء النماذج الأولية، ومعايير الوصول الرقمي الشامل.',
        'about-p4': 'اليوم، أجمع بين عقليتي التحليلية وتفكير التصميم لإنشاء تجارب رقمية بديهية للمجالات العلمية والتقنية المعقدة. سواء كنت أصمم واجهات للتطبيقات كثيفة البيانات أو أبسط المحتوى التعليمي، أعتقد أن التصميم هو جسر حقيقي يربط بين الأنظمة المعقدة والفهم البشري.',
        'highlight-research': 'أبحاث واختبارات المستخدم', 'highlight-research-desc': 'المقابلات، دراسات الاستخدام، وتدقيق الوصول الشامل',
        'highlight-design': 'التصميم والنماذج الأولية', 'highlight-design-desc': 'Figma، وبناء أنظمة التصميم، وتصميم التفاعلات السلسة',
        'highlight-science': 'الخبرة والتحليل العلمي', 'highlight-science-desc': 'المعرفة العميقة بأنظمة المختبرات، تصور البيانات، وضمان الجودة',
        
        // Projects
        'work-title': 'المشاريع المختارة',
        'work-subtitle': 'أعمال مختارة تعرض مهارات البحث التحليلي، تصميم المنتجات الرقمية، والابتكار الإبداعي.',
        'pillar-core': '📂 واجهات وأنظمة تفاعلية أساسية (UI/UX)', 'pillar-creative': '🚀 المعمل الإبداعي والمشاريع الخاصة',
        'case1-tag': 'المشروع الرئيسي النجم',
        'case1-title': 'منصة LabSafe المتكاملة لسلامة المختبرات',
        'case1-desc': 'مشروع فردي لتصميم نظام بيئي متكامل لسلامة المختبرات. يتضمن تطبيق موبايل للتدريب والمحاكاة، بجانب لوحة تحكم إدارية (Admin Dashboard) للمتابعة الفورية، مع دمج مساعد ذكاء اصطناعي تفاعلي (Dr. Safety AI). تم بناؤه كـ Wireframes على Sketch، وتوليد الأفكار عبر Google AI Studio، والتعديل البرمجي اليدوي على VS Code.',
        
        'case2-tag': 'فكرة تصميمية قيد التطوير',
        'case2-title': 'لوحة مراقبة جودة المياه الصناعية',
        'case2-desc': 'تصميم لوحة معلومات متقدمة لتصور البيانات الفورية لمراقبة جودة المياه. ركز المشروع على تقليل الحمل المعرفي للمتخصصين وتحويل البيانات البيوكيميائية المعقدة إلى تنبيهات نظام مباشرة وقابلة للتنفيذ.',
        
        'case3-title': 'براند "مدار" للملابس والتجارة الإلكترونية',
        'case3-desc': 'إطلاق علامة تجارية مخصصة لملابس الشباب تركز على التصاميم الرقمية الكبيرة (Oversized) في السوق المصري. قمت بإخراج الهوية البصرية للبراند وصياغة المحتوى التسويقي باستخدام أطر (PAS, SCQA, Pixar) لرفع التفاعل وجذب فئة الشباب.',
        'case4-title': 'صناعة محتوى الذكاء الاصطناعي والموشن ديزاين',
        'case4-desc': 'استكشاف آفاق جديدة في المحتوى الرقمي التفاعلي باستخدام أدوات الذكاء الاصطناعي التوليدي وصناعة الفيديو المتقدمة. التركيز على بناء التفاعلات الدقيقة (Micro-interactions) والسرد البصري القوي.',
        
        // Buttons Inside Cards
        'btn-live-app': 'تشغيل التطبيق الحي', 'btn-view-portfolio': 'معرض أعمال بيهانس', 'btn-not-deployed': 'غير مرفوع حالياً',
        
        // Timeline
        'exp-title': 'رحلتي المهنية وتطوري الاحترافي', 'exp-subtitle': 'كيف تحولت الدقة العلمية الصارمة والتحليل الصارم إلى تجارب رقمية متمحورة حول الإنسان.',
        'exp1-title': 'الأساس التحليلي المتين (The Analytical Foundation)', 'exp1-sub': 'الميكروبيولوجيا والتحليل المخبري وضمان الجودة',
        'exp1-desc': 'قضيت سنوات في المختبرات الطبية ومراقبة الجودة البيوكيميائية والبيئية. هذه المرحلة أعادت هيكلة تفكيري بالكامل ليركز على أبحاث المستخدم المستمرة، والتحقق من صحة الداتا (Data Validation)، وعزل المشكلات وتفكيكها, مع السعي وراء الدقة المطلقة في التصميم.',
        'exp2-title': 'القفزة البصرية والابتكار الإبداعي (The Creative Leap)', 'exp2-sub': 'التصميم الجرافيكي، بناء الهويات التجارية والتسويق الرقمي',
        'exp2-desc': 'الانتقال الطموح إلى عالم الفنون الرقمية والواجهات عبر منحة رواد مصر الرقمية. أتقنت بناء العناصر والواجهات عالية الدقة (High-Fidelity Layouts)، ووظفت هذه المهارات مباشرة في السوق التجاري الفعلي عبر إطلاق علامتي التجارية "مدار"، متمكنةً من سيكولوجية منصات التجارة الإلكترونية، وأطر كتابة المحتوى التسويقي الإعلاني المتقدم، واستهداف الشباب.',
        'exp3-title': 'الدمج الكامل والتحليق المعاصر (The Core Synthesis)', 'exp3-sub': 'هندسة وعمارة الـ UI/UX ودمج تقنيات الذكاء الاصطناعي',
        'exp3-desc': 'أقوم حالياً بدمج المنطق التحليلي وحل المشكلات مع التصميم التفاعلي المتقدم كباحثة ومصممة في منحة مبادرة بناة مصر الرقمية المرموقة (منحة DEBI - مسار DigiXperience). متخصصة في هندسة لوحات التحكم والأنظمة البيئية المعقدة (مثل مشروع LabSafe المتكامل المرفوع حياً)، وبناء واجهات الويب المتجاوبة برمجياً، ودمج مساعدي وعمليات الذكاء الاصطناعي بسلاسة فائقة داخل المنتجات الرقمية لتلائم الاحتياجات البشرية.',
        
        // Skills & Contact
        'skills-title': 'المهارات والخبرات', 'skills-ux': 'أبحاث وتصميم تجربة المستخدم (UX)', 'skill-user-research': 'أبحاث المستخدم والمقابلات الميدانية', 'skill-personas': 'بناء شخصيات المستخدم ورحلاتهم', 'skill-wireframing': 'رسم الهياكل السلكية والنماذج الأولية', 'skill-usability': 'اختبارات الاستخدام والتحقق الميداني', 'skill-accessibility': 'إمكانية الوصول الرقمي الشامل (WCAG 2.1)', 'skill-ia': 'بناء هندسة وعمارة المعلومات', 'skills-visual': 'واجهات المستخدم والتصميم البصري (UI)', 'skill-figma': 'Figma وبناء أنظمة التصميم الشاملة', 'skill-adobe': 'مجموعة أدوات Adobe والموشن ديزاين', 'skill-motion': 'التفاعلات الدقيقة والانتقالات السلسة', 'skill-responsive': 'تصميم واجهات متجاوبة مع كافة الشاشات', 'skill-typography': 'قواعد الخطوط وتوزيع العناصر البصرية', 'skill-web': 'أساسيات البرمجة (HTML, CSS, JavaScript)', 'skills-scientific': 'المهارات العلمية والتحليلية', 'skill-microbiology': 'الميكروبيولوجيا والكيمياء العامة', 'skill-lab': 'التحليل المخبري الطبي واختبارات الجودة', 'skill-data-viz': 'تصور وتوليد البيانات المعقدة بيانيًا', 'skill-quality': 'أنظمة الجودة والمعايير القياسية (ISO/GMP)', 'skill-problem': 'التفكير النقدي وحل المشكلات المعقدة', 'skill-documentation': 'كتابة التوثيق التقني والـ Deliverables',
        'contact-title': 'دعونا نتواصل', 'contact-subtitle': 'أنا دائماً منفتحة لاستكشاف فرص جديدة والتعاون في بناء منتجات رقمية ذات قيمة حقيقية.',
        'contact-email': 'enas.b166@gmail.com', 'contact-linkedin': 'ملف LinkedIn الشخصي', 'contact-behance': 'ملف Behance الشخصي',
        'form-name': 'اسمك الكريم', 'form-email': 'بريدك الإلكتروني', 'form-message': 'تفاصيل رسالتك', 'form-submit': 'إرسال الرسالة',
        'form-sending': 'جارٍ إرسال رسالتك الحقيقية...', 'form-error': 'عذراً! حدث خطأ في الخادم، يرجى المحاولة لاحقاً.',
        'footer': '© 2026 إيناس بدر خليفة. تم التصميم والتطوير بكل دقة وعناية.'
    }
};

let currentLanguage = 'en';

// ========== APPLICATION INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    initializeLanguage();
    initializeTheme(); 
    initializeNavigation();
    initializeScrollAnimations();
    initializeFormHandling();
    initializeInteractiveElements();
});

// ========== THEME SYSTEM (DARK / LIGHT) ==========
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('portfolio-theme');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    });
}

// ========== LANGUAGE ENGINE ==========
function initializeLanguage() {
    const langToggle = document.getElementById('langToggle');
    langToggle.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
        updateLanguage();
        document.documentElement.lang = currentLanguage;
        document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    });
    updateLanguage();
}

function updateLanguage() {
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });

    document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        if (translations[currentLanguage][key]) {
            element.placeholder = translations[currentLanguage][key];
        }
    });

    document.getElementById('langToggle').textContent = currentLanguage === 'en' ? 'العربية' : 'English';
}

// ========== NAVIGATION ==========
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');
        hamburger.classList.toggle('active'); 
        hamburger.setAttribute('aria-expanded', isActive);
        document.body.classList.toggle('no-scroll', isActive);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });
}

// ========== SCROLL ANIMATIONS ==========
function initializeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.case-card, .skill-category, .timeline-item, .highlight').forEach(el => observer.observe(el));
}

// ========== SECURE FORM HANDLING (REAL LIVE API INTEGRATION) ==========
function initializeFormHandling() {
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    // تم إدراج الـ Access Key الحقيقي والفريد الخاص بكِ هنا بالملّي لمنع الأخطاء التفاعلية
    const web3FormsKey = 'b077ba8d-3e7e-4b26-a49a-d7192371572c';

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const nameVal = document.getElementById('name').value.trim();
        const emailVal = document.getElementById('email').value.trim();
        const messageVal = document.getElementById('message').value.trim();

        if(!nameVal || !emailVal || !messageVal) {
            showFormStatus(currentLanguage === 'en' ? 'Please fill in all fields.' : 'برجاء ملء جميع الحقول المطلوبة.', 'error');
            return;
        }

        showFormStatus(translations[currentLanguage]['form-sending'], 'success');

        const formData = new FormData();
        formData.append('access_key', web3FormsKey);
        formData.append('name', nameVal);
        formData.append('email', emailVal);
        formData.append('message', messageVal);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                showFormStatus(currentLanguage === 'en' ? 'Success! I will get back to you soon.' : 'تم إرسال رسالتك بنجاح! سأتواصل معكِ قريباً.', 'success');
                form.reset();
            } else {
                showFormStatus(translations[currentLanguage]['form-error'], 'error');
            }
        } catch (error) {
            showFormStatus(translations[currentLanguage]['form-error'], 'error');
        }

        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    });

    function showFormStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';
    }
}

// ========== INTERACTIVE ELEMENTS ==========
function initializeInteractiveElements() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}