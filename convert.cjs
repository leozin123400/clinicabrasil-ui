const fs = require('fs');
const path = require('path');

const inputHtmlPath = path.join('..', 'clinica-brasil-premium.html');
const outJsxPath = path.join('src', 'App.jsx');

let html = fs.readFileSync(inputHtmlPath, 'utf8');

// Extract body inner HTML
const bodyMatch = html.match(/<body>([\s\S]*?)<\/body>/);
if (!bodyMatch) {
  console.error("No body found");
  process.exit(1);
}

let bodyHtml = bodyMatch[1];

// Remove the script tag
bodyHtml = bodyHtml.replace(/<script>[\s\S]*?<\/script>/g, '');

// Remove HTML comments
bodyHtml = bodyHtml.replace(/<!--[\s\S]*?-->/g, '');

// Convert class to className
bodyHtml = bodyHtml.replace(/class=/g, 'className=');

// Fix unclosed img tags
bodyHtml = bodyHtml.replace(/<img([^>]+?)>/g, (match, attrs) => {
  if (attrs.endsWith('/')) return match;
  return `<img${attrs} />`;
});

// Convert style strings to objects
bodyHtml = bodyHtml.replace(/style="([^"]+)"/g, (match, styleString) => {
  const styles = styleString.split(';').filter(s => s.trim() !== '');
  let styleObj = '';
  styles.forEach(s => {
    let [key, value] = s.split(':');
    if (!key || !value) return;
    key = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
    value = value.trim();
    styleObj += `${key}: "${value}", `;
  });
  return `style={{${styleObj}}}`;
});

// Fix onerror
bodyHtml = bodyHtml.replace(/onerror="([^"]+)"/g, (match, errStr) => {
  // Simple conversion for the specific onerror strings in the file
  if (errStr.includes("nextElementSibling")) {
    return `onError={(e) => { e.currentTarget.style.display='none'; e.currentTarget.nextElementSibling.style.display='flex'; }}`;
  } else {
    return `onError={(e) => { e.currentTarget.style.display='none'; }}`;
  }
});

// Fix onchange
bodyHtml = bodyHtml.replace(/onchange="([^"]+)"/g, `onChange={(e) => { if(e.target.value) window.location.href = e.target.value; }}`);

// Enclose in the App component
const jsxFile = `import React, { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    // ─── NAV scroll ───
    const header = document.getElementById('masthead');
    const scrollTopBtn = document.getElementById('scrollTop');
    
    const handleScroll = () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 40);
      if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
      
      // Active nav link
      let current = '';
      const sections = document.querySelectorAll('section[id], div[id]');
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
      const navLinks = document.querySelectorAll('.nav-links a');
      navLinks.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + current) a.classList.add('active');
      });
    };
    window.addEventListener('scroll', handleScroll, {passive:true});

    // ─── Scroll top ───
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
    }

    // ─── Hamburger ───
    const ham = document.getElementById('hamburger');
    const menu = document.getElementById('mobileMenu');
    if (ham && menu) {
      ham.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        ham.setAttribute('aria-expanded', open);
      });
      menu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => menu.classList.remove('open'));
      });
    }

    // ─── Fade-in on scroll ───
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, {threshold:0.12, rootMargin:'0px 0px -32px 0px'});
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // ─── Tabs ───
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        btn.closest('.tabs').querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.closest('.tabs').querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-' + tab).classList.add('active');
      });
    });

    // ─── Accordion ───
    document.querySelectorAll('.accordion-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.accordion-item');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.accordion-item.open').forEach(i => i.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      ${bodyHtml}
    </>
  );
}
`;

fs.writeFileSync(outJsxPath, jsxFile, 'utf8');
console.log('App.jsx generated successfully.');
