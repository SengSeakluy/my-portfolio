# Portfolio — DevOps Engineer & Laravel Developer

Responsive portfolio built with **HTML5, CSS3, JavaScript, jQuery 3.7 and Bootstrap 5.3**.

## Structure
```
portfolio/
├── index.html                 # Page markup (sections)
├── assets/
│   ├── css/style.css          # All custom styles (tokens, sections, responsive)
│   ├── js/main.js             # Data + jQuery logic
│   └── images/
│       ├── profile.svg        # Sample profile photo
│       ├── projects/          # project-1..6.svg
│       └── certificates/      # cert-1..4.svg
└── README.md
```

## Run it
Just open `index.html` in a browser, or serve the folder:
```bash
npx serve .        # or: php -S localhost:8000
```

## Customize
1. **Your info** — edit name, intro, email, phone in `index.html`.
2. **Skills, experience, projects, certificates** — edit the `DATA` section at the top of `assets/js/main.js`.
3. **Images** — replace files in `assets/images/` (keep the same names, or update them in `main.js`). JPG/PNG/WebP all work.
4. **Social links** — update the `href`s in the `social-bar` block of `index.html`.
5. **Colors & fonts** — change the variables at the top of `assets/css/style.css` (`--accent`, `--f-head`, …).
6. **Contact form** — currently front-end only. Hook it to a Laravel route (`POST /contact`) or a form service in `main.js`.

## Features
- Sticky navbar with scroll-spy and mobile menu
- Typing headline, animated counters, scroll-reveal
- Social sidebar (vertical on laptop, floating button on iPad/phone)
- Animated skill bars, experience timeline
- Project filter (All / DevOps / Laravel)
- Certificate popup (Bootstrap modal)
- Contact form with validation
- Light/dark mode follows the system setting
- Responsive: laptop ≥ 992px, tablet 768–991px, phone < 768px
