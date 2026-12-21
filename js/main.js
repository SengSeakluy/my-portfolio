/* =========================================================
   Portfolio — main script (jQuery)
   Edit the DATA section to put in your own content.
   ========================================================= */
$(function () {
  'use strict';

  /* ---------------- DATA ---------------- */
  // certificates: img = full image (popup), thumb = optional card image
  // icon = Devicon class name (https://devicon.dev)
  // img  = your own logo file in assets/images/skills/ (used instead of icon)


  const skills = {
    devops: [
      { name: 'Jenkins',        tag: 'Automation',      img:  'jenkins.svg' },
      { name: 'Docker',         tag: 'Containers',      icon: 'devicon-docker-plain' },
      { name: 'Kubernetes',     tag: 'Orchestration',   icon: 'devicon-kubernetes-plain' },
      { name: 'GitHub',         tag: 'Code hosting',    icon: 'devicon-github-original' },
      { name: 'GitLab',         tag: 'CI/CD',           icon: 'devicon-gitlab-plain' },
      { name: 'Bitbucket',      tag: 'Code',            icon: 'devicon-bitbucket-original' },
      { name: 'Ansible',        tag: 'Configuration',   icon: 'devicon-ansible-plain' },
      { name: 'AWS',            tag: 'Cloud',           icon: 'devicon-amazonwebservices-plain' },
      { name: 'DigitalOcean',   tag: 'Cloud',           icon: 'devicon-digitalocean-original' },
      { name: 'Google Cloud',   tag: 'Cloud',           img:  'googlecloud.png' },
      { name: 'Hostinger',      tag: 'DNS Config',      img:  'hostinger.png' },
      { name: 'Cloudflare',     tag: 'CDN & DNS',       icon: 'devicon-cloudflare-plain' },
      { name: 'Helm',           tag: 'K8s packages',    icon: 'devicon-helm-original' },
      { name: 'Elasticsearch',  tag: 'K8s logs',        img: 'elasticsearch.jpg' },
      { name: 'Grafana',        tag: 'Dashboards',      icon: 'devicon-grafana-plain' },
      { name: 'Nginx',          tag: 'Web server',      icon: 'devicon-nginx-original' },
      { name: 'Linux',          tag: 'Servers',         icon: 'devicon-linux-plain' },
      { name: 'Bash',           tag: 'Scripting',       icon: 'devicon-bash-plain' },
      { name: 'Harbor',         tag: 'Docker Registry', img:  'harbor.png' },
      { name: 'SonarQube',      tag: 'Code quality',    icon: 'devicon-sonarqube-original' },
      { name: 'MobSF',          tag: 'Mobile security', img:  'mobsf.png' },
      { name: 'Fastlane',       tag: 'App automation',  img:  'fastlane.svg' },
      { name: 'Nexus',          tag: 'Artifact repo',   img:  'nexus.svg' },



    ],
    web: [
      { name: 'Laravel',        tag: 'PHP framework',   icon: 'devicon-laravel-original' },
      { name: 'PHP',            tag: 'Backend',         icon: 'devicon-php-plain' },
      { name: 'Node.js',        tag: 'Runtime',         icon: 'devicon-nodejs-plain' },
      { name: 'MySQL',          tag: 'Database',        icon: 'devicon-mysql-original' },
      { name: 'PostgreSQL',     tag: 'Database',        icon: 'devicon-postgresql-plain' },
      { name: 'Redis',          tag: 'Cache & queues',  icon: 'devicon-redis-plain' },
      { name: 'phpMyAdmin',     tag: 'DB admin',        img:  'phpMyAdmin.png' },
      { name: 'JavaScript',     tag: 'Frontend',        icon: 'devicon-javascript-plain' },
      { name: 'jQuery',         tag: 'DOM & AJAX',      icon: 'devicon-jquery-plain' },
      { name: 'HTML',           tag: 'Markup',          icon: 'devicon-html5-plain' },
      { name: 'Bootstrap',      tag: 'UI framework',    icon: 'devicon-bootstrap-plain' },
      { name: 'CSS',            tag: 'Styling',         icon: 'devicon-css3-plain' },
      { name: 'Git',            tag: 'Version control', icon: 'devicon-git-plain' }
    ]
  };

  const experience = [
    { date: '2025 — Present', role: 'DevOps Engineer', company: 'AMK Bank',
      points: ['Build, maintain, and continuously improve CI/CD pipelines to automate deployment of frontend, backend, android,  iOS, and flutter for applications, services, and APIs',
               'Lead and supervise the DevOps team, assigning work, coaching staff, and ensuring delivery quality.',
               'Define, document, and enforce DevOps standards, procedures, and controls across the SDLC.',
               'Plan and manage releases and deployments with proper change control and minimal/zero-downtime strategies.',
               'Ensure consistent environment management across DEV/UAT/PROD (configuration, access, and secrets).',
               'Monitor production systems and ensure high availability, performance, and service reliability.',
               'Collaborate with Infrastructure, Security, business teams, and vendors to ensure secure, compliant, and timely delivery.',
               'Strong analytical and problem-solving skills with the ability to work under pressure during incidents.'
              ] },
    { date: '2023 — 2025', role: 'Freelance Web Developer', company: 'DRC COMPANY',
      points: ['Experience with Developed applications using Laravel.',
               'Built POS systems for retail shops to manage sales and inventory.',
               'Managed database administration and maintenance.',
               'Deployed and hosted POS systems on web servers.'
              ] },
    { date: '2024 — 2025', role: 'Senior Backend Developer', company: 'Z VALLEY COMPANY',
      points: ['Experienced in developing backend systems for e-commerce platforms, including The Brick LEGO Website, and provincial management systems, including the Kampong Cham Province Project.',
               'Excellent communication and teamwork skills.',
               'Strong analytical and problem-solving skills, with the ability to work effectively under pressure, particularly during technical incidents.',
               'Experienced in web and API configuration, service deployment, and application maintenance.'
              ] },
    { date: '2022 — 2024', role: 'Junior Web Developer', company: 'Z VALLEY COMPANY',
      points: ['Developed frontend and backend systems for educational platforms using Laravel, including the Z Valley School Project.',
               'Developed sender and receiver item management features for the Post Cambodia Project.',
               'Contributed to the development of ERP-Finance system features using PHP.'
              ] },
    { date: '2021 — 2022', role: 'Intern Web Developer', company: 'Z VALLEY COMPANY',
      points: ['Developed frontend interfaces for the Trading Project using HTML, CSS, Bootstrap, JavaScript, and jQuery.'] }
  ];

  const projects = [
    // DevOps
    {
      title: 'CI/CD Pipeline',
      cat: 'DevOps',
      img: 'dev1-jenkins.png',
      desc: 'Automated application build, testing, and deployment pipelines using Jenkins, Ansible, and Git.',
      stack: ['Jenkins', 'Ansible', 'Git']
    },

    {
      title: 'Code Quality & Security Scan',
      cat: 'DevOps',
      img: 'dev2-sonarqube.png',
      desc: 'Automated source code analysis to detect bugs, code smells, vulnerabilities, and maintain code quality using SonarQube.',
      stack: ['SonarQube', 'Code Analysis', 'Security']
    },

    {
      title: 'Harbor Container Registry',
      cat: 'DevOps',
      img: 'dev3-harbor.png',
      desc: 'Managed a private Docker image registry for securely storing, managing, and distributing container images.',
      stack: ['Harbor', 'Docker', 'Container Registry']
    },

    {
      title: 'Mobile App Security Scan',
      cat: 'DevOps',
      img: 'dev4-MobSF.png',
      desc: 'Performed automated mobile application security analysis to identify potential vulnerabilities in Android and iOS applications.',
      stack: ['MobSF', 'Android', 'iOS']
    },

    {
      title: 'Kubernetes Dashboard',
      cat: 'DevOps',
      img: 'dev5-k8s-dashboard.png',
      desc: 'Managed and monitored Kubernetes cluster resources, workloads, deployments, and application services through the Kubernetes Dashboard.',
      stack: ['Kubernetes', 'Docker', 'Container Management']
    },

    {
      title: 'Monitoring Stack',
      cat: 'DevOps',
      img: 'dev6-signoz.png',
      desc: 'Implemented application observability with real-time metrics, distributed tracing, and logs to monitor system performance and troubleshoot issues.',
      stack: ['SigNoz', 'OpenTelemetry', 'Observability']
    },

    // Web Development
    {
      title: 'Trade & Market',
      cat: 'Laravel',
      img: 'p1-trading.png',
      desc: 'Developed responsive web interfaces for a trading platform, providing market-related information and user-friendly features.',
      stack: ['HTML', 'CSS', 'JavaScript']
    },

    {
      title: 'ShopRunBack System',
      cat: 'Laravel',
      img: 'p2-shoprunback.png',
      desc: 'Developed a web-based shop management system to manage shopping operations, product information, and business activities.',
      stack: ['Laravel', 'Voyager', 'jQuery', 'MySQL']
    },

    {
      title: 'School Management',
      cat: 'Laravel',
      img: 'p3-zvalleySchool.png',
      desc: 'Developed a school management platform to manage students, classes, academic, scholarship and exam.',
      stack: ['Laravel', 'HTML', 'CSS', 'Bootstrap']
    },

    {
      title: 'The Brick LEGO',
      cat: 'Laravel',
      img: 'p4-brickLego.png',
      desc: 'Developed an e-commerce website for LEGO products, including product listings, shopping features, and online store management.',
      stack: ['Laravel', 'HTML', 'jQuery', 'Bootstrap']
    },

    {
      title: 'Cambodia Post',
      cat: 'Laravel',
      img: 'p5-cambodiapost.png',
      desc: 'Contributed to the development of an item management system for tracking and managing sender and receiver information.',
      stack: ['Laravel', 'HTML', 'jQuery', 'Bootstrap']
    },

    {
      title: 'The POS System',
      cat: 'Laravel',
      img: 'p6-posSystem.png',
      desc: 'Developed a Point of Sale (POS) system to manage sales transactions, products, inventory, and daily business operations.',
      stack: ['Laravel', 'HTML', 'jQuery', 'Bootstrap']
    },

    {
      title: 'The Medical System',
      cat: 'Laravel',
      img: 'p7-medical.png',
      desc: 'Developed a medical management system to support patient records, medical information, and healthcare administrative operations.',
      stack: ['Laravel', 'HTML', 'jQuery', 'Bootstrap']
    },

    {
      title: 'ATS E-Commerce',
      cat: 'Laravel',
      img: 'p8-ats-ecommerce.png',
      desc: 'Developed an e-commerce platform with product management, shopping features, and order processing functionality.',
      stack: ['Laravel', 'HTML', 'jQuery', 'Bootstrap']
    },

    {
      title: 'Kampongcham Management System',
      cat: 'Laravel',
      img: 'p9-kampongcham.png',
      desc: 'Developed a provincial management system to support administrative operations, information management, and data organization.',
      stack: ['Laravel', 'HTML', 'jQuery', 'Bootstrap']
    },

    // Development
    {
      title: 'Flutter Mobile App Development',
      cat: 'Development',
      img: 'development-1.png',
      desc: 'Learned and developed a mobile application using Flutter as part of my university studies.',
      stack: ['Flutter', 'Dart']
    },

    {
      title: 'POS System Project',
      cat: 'Development',
      img: 'development-2.png',
      desc: 'Designed and developed a Point of Sale (POS) system as a practical project to improve my software development skills.',
      stack: ['PHP', 'MySQL', 'HTML', 'CSS']
    },

    {
      title: 'Continuous Learning & Growth',
      cat: 'Development',
      img: 'development-3.png',
      desc: 'Continuously improving my technical skills, exploring new technologies, and learning through hands-on projects and practical experience.',
      stack: []
    },

    {
      title: 'Work Experience',
      cat: 'Development',
      img: 'development-4.png',
      desc: 'Gaining experience by working on real-world projects, collaborating with team members, and solving technical challenges.',
      stack: []
    },

    {
      title: 'University Education',
      cat: 'Development',
      img: 'development-5.png',
      desc: 'Studied Computer Science with a major in Software Development at Norton University, building a strong foundation in programming and software engineering.',
      stack: ['Computer Science', 'Software Development']
    },

    {
      title: 'Academic Assignments',
      cat: 'Development',
      img: 'development-6.png',
      desc: 'Completed academic assignments and practical projects to strengthen programming knowledge, problem-solving abilities, and teamwork skills.',
      stack: []
    }
  ];

  const certificates = [
    { title: 'Certificates DevOps Essential (S.D.O.E)', org: 'SalaCyber', year: 2025, img: 'cert_1.png' },
    { title: 'Bachelor of Science in Software Development', org: 'Norton University', year: 2023, img: 'cert_2.png' },
    { title: 'C / C++ / OOP & Project Courses', org: 'ETEC Center', year: 2020, img: 'cert_3.png' },
    { title: 'High School Diploma', org: 'Ministry of Education, Youth and Sport', year: 2019, img: 'cert_4.png' },
    { title: 'Certificate of Honor: 1st Place, Grade 11', org: 'Hun Sen 1 Mithona', year: 2018, img: 'cert_5.png' },
    { title: 'English Course: Up and Away III', org: 'KFS', year: 2011, img: 'cert_6.png' }
  ];

  /* ---------------- HELPERS ---------------- */
  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------- RENDER ---------------- */
  const skillHTML = list => list.map(s => `
    <div class="skill-tile">
      <div class="skill-logo">${s.img
        ? `<img src="assets/images/skills/${esc(s.img)}" alt="" loading="lazy">`
        : `<i class="${esc(s.icon)} colored" aria-hidden="true"></i>`}</div>
      <div class="skill-name">${esc(s.name)}</div>
      <span class="skill-tag">${esc(s.tag)}</span>
    </div>`).join('');

  $('#skillsDevops').html(skillHTML(skills.devops));
  $('#skillsWeb').html(skillHTML(skills.web));

  $('#timeline').html(experience.map(e => `
    <div class="tl-item reveal">
      <div class="tl-card">
        <span class="tl-date">${esc(e.date)}</span>
        <h3>${esc(e.role)}</h3>
        <div class="tl-company">${esc(e.company)}</div>
        <ul>${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>
    </div>`).join(''));

  $('#projectGrid').html(projects.map(p => `
    <div class="col-sm-6 col-lg-4 project-item" data-cat="${esc(p.cat)}">
      <article class="project-card">
        <div class="project-thumb">
          <img src="assets/images/projects/${esc(p.img)}" alt="${esc(p.title)} preview" loading="lazy">
          <span class="project-cat">${esc(p.cat)}</span>
        </div>
        <div class="project-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc)}</p>
          <div class="project-stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
        </div>
      </article>
    </div>`).join(''));

  $('#certGrid').html(certificates.map((c, i) => `
    <div class="cert-slide">
      <button class="cert-card" data-index="${i}">
        <img src="assets/images/certificates/${esc(c.thumb || c.img)}" alt="${esc(c.title)} certificate" loading="lazy">
        <div class="cert-info"><h3>${esc(c.title)}</h3><span>${esc(c.org)} · ${c.year}</span></div>
      </button>
    </div>`).join(''));

  $('#year').text(new Date().getFullYear());
  

  /* ---------------- TYPING EFFECT ---------------- */
  const words = ['reliable infrastructure', 'CI/CD pipelines', 'Laravel applications', 'scalable APIs'];
  const $typed = $('#typed');
  let w = 0, ch = words[0].length, deleting = true;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function type() {
    const word = words[w];
    ch += deleting ? -1 : 1;
    $typed.text(word.slice(0, ch));
    let delay = deleting ? 45 : 90;
    if (!deleting && ch === word.length) { deleting = true; delay = 1800; }
    else if (deleting && ch === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
    setTimeout(type, delay);
  }
  if (!reduceMotion) setTimeout(type, 2200);

  /* ---------------- DARK / LIGHT MODE ---------------- */
  const root = document.documentElement;
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const currentTheme = () => root.dataset.mode || root.dataset.theme || (darkQuery.matches ? 'dark' : 'light');

  function applyTheme(theme, save) {
    root.dataset.mode = theme;                           // own attribute, so hosts can't override it
    root.setAttribute('data-bs-theme', theme);          // Bootstrap components follow too
    const dark = theme === 'dark';
    $('#themeToggle')
      .attr('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode')
      .find('i').attr('class', dark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill');
    if (save) { try { localStorage.setItem('theme', theme); } catch (err) { /* storage unavailable */ } }
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem('theme'); } catch (err) { /* storage unavailable */ }
  applyTheme(savedTheme || currentTheme(), false);

  $('#themeToggle').on('click', () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true));

  /* ---------------- NAVBAR & BACK TO TOP ---------------- */
  const $nav = $('#mainNav'), $toTop = $('#toTop');
  function onScroll() {
    const y = $(window).scrollTop();
    $nav.toggleClass('scrolled', y > 40);
    $toTop.toggleClass('show', y > 500);
  }
  $(window).on('scroll', onScroll);
  onScroll();

  $toTop.on('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Close mobile menu after clicking a link
  $('#navMenu .nav-link').on('click', function () {
    const menu = bootstrap.Collapse.getInstance('#navMenu');
    if (menu) menu.hide();
  });

  /* ---------------- PROJECT FILTER ---------------- */
  // $('#projectFilters').on('click', 'button', function () {
  //   const filter = $(this).data('filter');
  //   $(this).addClass('active').siblings().removeClass('active');
  //   $('.project-item').each(function () {
  //     const match = filter === 'all' || $(this).data('cat') === filter;
  //     match ? $(this).fadeIn(250) : $(this).hide();
  //   });
  // });

  // Default filter when page loads
  const defaultFilter = 'Laravel';

  function filterProjects(filter, animate = false) {
    $('#projectFilters button')
      .removeClass('active')
      .filter(`[data-filter="${filter}"]`)
      .addClass('active');

    $('.project-item').each(function () {
      const match = filter === 'all' || $(this).data('cat') === filter;

      if (animate) {
        match ? $(this).stop(true, true).fadeIn(250) : $(this).stop(true, true).fadeOut(250);
      } else {
        $(this).toggle(match);
      }
    });
  }

  // Apply default filter immediately
  filterProjects(defaultFilter);

  // Handle filter button clicks
  $('#projectFilters').on('click', 'button', function () {
    const filter = $(this).data('filter');
    filterProjects(filter, true);
  });


  

  /* ---------------- CERTIFICATE SLIDER ---------------- */
  const $slider = $('#certGrid');
  const slideStep = () => ($slider.find('.cert-slide').outerWidth(true) || 300);
  const slideBy = dir => $slider[0].scrollBy({ left: dir * slideStep(), behavior: 'smooth' });

  function updateSliderButtons() {
    const el = $slider[0], max = el.scrollWidth - el.clientWidth - 2;
    $('#certPrev').prop('disabled', el.scrollLeft <= 2);
    $('#certNext').prop('disabled', el.scrollLeft >= max);
  }
  $('#certPrev').on('click', () => slideBy(-1));
  $('#certNext').on('click', () => slideBy(1));
  $slider.on('keydown', e => {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); slideBy(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); slideBy(1); }
  });
  $slider.on('scroll', updateSliderButtons);
  $(window).on('resize', updateSliderButtons);
  updateSliderButtons();

  /* ---------------- CERTIFICATE MODAL ---------------- */
  const certModal = new bootstrap.Modal('#certModal');
  $('#certGrid').on('click', '.cert-card', function () {
    const c = certificates[$(this).data('index')];
    $('#certModalTitle').text(`${c.title} — ${c.org}`);
    $('#certModalImg').attr({ src: `assets/images/certificates/${c.img}`, alt: c.title });
    certModal.show();
  });


  /* ---------------- SCROLL REVEAL & COUNTERS ---------------- */
  $('.section-title, .skill-tile, .project-card, .cert-card, .contact-form').addClass('reveal');

  // Stagger skill tiles so they pop in one after another
  $('.skill-grid').each(function () {
    $(this).children().each(function (i) { $(this).css('transition-delay', (i % 8) * 60 + 'ms'); });
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      $(entry.target).addClass('show');
      setTimeout(() => { entry.target.style.transitionDelay = ''; }, 1000);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  $('.reveal').each(function () { io.observe(this); });

  // Animated counters in hero
  $('.counter').each(function () {
    const $c = $(this), to = +$c.data('to');
    if (reduceMotion) { $c.text(to); return; }
    $({ n: 0 }).animate({ n: to }, {
      duration: 1600, easing: 'swing',
      step: now => $c.text(Math.ceil(now))
    });
  });

  /* ---------------- CONTACT FORM (sends to your email via FormSubmit) ---------------- */
  // After the first message, FormSubmit emails you an activation link — click it once.
  // Then you can replace the email below with the random alias FormSubmit gives you
  // so your address is hidden from spam bots.
  const CONTACT_EMAIL = 'seakluyseng456@gmail.com';
  const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

  const $form = $('#contactForm'), $status = $('#formStatus'), $btn = $form.find('[type=submit]');
  const setStatus = (msg, ok) => $status.text(msg).toggleClass('error', !ok);

  $form.on('submit', function (e) {
    e.preventDefault();
    const form = this;
    if (!form.checkValidity()) { $form.addClass('was-validated'); return; }
    if ($('#cHoney').val()) return;            // bot filled the hidden field

    const btnHTML = $btn.html();
    $btn.prop('disabled', true).html('Sending… <span class="spinner-border spinner-border-sm ms-1"></span>');
    setStatus('', true);

    $.ajax({
      url: FORM_ENDPOINT,
      method: 'POST',
      dataType: 'json',
      contentType: 'application/json',
      data: JSON.stringify({
        name: $('#cName').val().trim(),
        email: $('#cEmail').val().trim(),
        message: $('#cMsg').val().trim(),
        _subject: 'Portfolio: ' + ($('#cSubject').val().trim() || 'New message'),
        _replyto: $('#cEmail').val().trim(),
        _template: 'table',
        _captcha: 'false'
      })
    })
      .done(() => {
        setStatus('Thank you! Your message has been sent.', true);
        form.reset();
        $form.removeClass('was-validated');
      })
      .fail(() => setStatus('Sorry, the message could not be sent. Please email me directly.', false))
      .always(() => $btn.prop('disabled', false).html(btnHTML));
  });
});
