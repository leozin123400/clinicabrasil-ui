/**
 * generate-pdf.cjs
 * Gera um PDF de portfolio do site Clínica Brasil Dentistas
 * capturando cada seção da página como uma "página" no PDF.
 *
 * Uso: node generate-pdf.cjs
 * O servidor de desenvolvimento deve estar rodando em http://localhost:5173
 */

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const URL = 'http://localhost:5173';
const OUTPUT = path.join(__dirname, 'Clinica-Brasil-Portfolio.pdf');

// Seções do site e seus IDs/seletores para scroll
const SECTIONS = [
  { name: 'Capa — Hero',         selector: '#home',           scrollY: 0      },
  { name: 'Estatísticas',        selector: '.stats-section',  scrollY: null   },
  { name: 'Sobre Nós',           selector: '#sobrenos',       scrollY: null   },
  { name: 'Tratamentos',         selector: '#tratamentos',    scrollY: null   },
  { name: 'Especialidades',      selector: '#especialidades', scrollY: null   },
  { name: 'Diferenciais',        selector: '.diff-section',   scrollY: null   },
  { name: 'Depoimentos',         selector: '#testimonials',   scrollY: null   },
  { name: 'Nossas Unidades',     selector: '#Cidades',        scrollY: null   },
  { name: 'Notícias',            selector: '#blog',           scrollY: null   },
  { name: 'Redes Sociais',       selector: '.social-section', scrollY: null   },
  { name: 'Agendamento / CTA',   selector: '#agendar',        scrollY: null   },
  { name: 'Rodapé',              selector: '#colophon',       scrollY: null   },
];

async function waitForNetworkIdle(page, timeout = 5000) {
  return page.waitForNetworkIdle({ idleTime: 500, timeout }).catch(() => {});
}

(async () => {
  console.log('🚀 Iniciando geração do PDF de portfólio...\n');

  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 2 },
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-web-security',
      '--allow-running-insecure-content',
      '--disable-features=VizDisplayCompositor',
    ],
  });

  const page = await browser.newPage();

  // Configura User-Agent para evitar bloqueios
  await page.setUserAgent(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36'
  );

  // ── 1. Carregar o site ──────────────────────────────────────────────────────
  console.log(`📡 Acessando ${URL} ...`);
  try {
    await page.goto(URL, { waitUntil: 'networkidle2', timeout: 30000 });
  } catch (err) {
    console.error('❌ Erro ao acessar o site. O servidor dev está rodando?');
    console.error('   Execute: npm run dev  (em outra janela do terminal)');
    await browser.close();
    process.exit(1);
  }

  // ── 2. Aguardar carregamento e revelar todos os elementos com fade-in ───────
  console.log('⏳ Aguardando carregamento completo...');
  await new Promise(r => setTimeout(r, 2000));

  // Ativa todos os elementos "fade-in" para não ficarem invisíveis no PDF
  await page.evaluate(() => {
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));

    // Abre todos os acordeões
    document.querySelectorAll('.accordion-item').forEach(item => item.classList.add('open'));

    // Ativa a primeira aba de cada grupo de abas
    document.querySelectorAll('.tab-btn.active').forEach(btn => {
      const tab = btn.dataset.tab;
      const panel = document.getElementById('tab-' + tab);
      if (panel) panel.classList.add('active');
    });

    // Garante que o header não esteja em modo "scrolled" que pode sobrepor conteúdo
    const header = document.getElementById('masthead');
    if (header) header.style.position = 'relative';

    // Remove o botão flutuante de WhatsApp e scroll-top do PDF
    const wz = document.querySelector('.wz-float');
    if (wz) wz.style.display = 'none';
    const st = document.getElementById('scrollTop');
    if (st) st.style.display = 'none';
  });

  await new Promise(r => setTimeout(r, 1500));

  // ── 3. Capturar screenshots de cada seção ───────────────────────────────────
  console.log('\n📸 Capturando seções do site...\n');
  const screenshotPaths = [];
  const tempDir = path.join(__dirname, 'tmp-pdf-screens');
  if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);

  for (let i = 0; i < SECTIONS.length; i++) {
    const sec = SECTIONS[i];
    console.log(`  [${i + 1}/${SECTIONS.length}] ${sec.name}`);

    // Scroll até a seção
    await page.evaluate((selector) => {
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    }, sec.selector);

    await new Promise(r => setTimeout(r, 700));

    // Captura o bounding box da seção para screenshot precisa
    const rect = await page.evaluate((selector) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: 0,
        y: window.scrollY + r.top,
        width: document.documentElement.scrollWidth,
        height: Math.max(r.height, 200),
      };
    }, sec.selector);

    if (!rect) {
      console.log(`     ⚠️  Seção "${sec.name}" não encontrada, pulando...`);
      continue;
    }

    const screenshotPath = path.join(tempDir, `section-${String(i).padStart(2, '0')}-${sec.name.replace(/[^a-z0-9]/gi, '_')}.png`);

    await page.screenshot({
      path: screenshotPath,
      clip: {
        x: rect.x,
        y: rect.y,
        width: Math.min(rect.width, 1440),
        height: Math.min(rect.height, 5000), // limita altura máxima por seção
      },
      fullPage: false,
    });

    screenshotPaths.push({ name: sec.name, path: screenshotPath });
    console.log(`     ✅ Salvo: ${path.basename(screenshotPath)}`);
  }

  // ── 4. Gerar o PDF usando a página completa em múltiplas páginas ────────────
  console.log('\n📄 Gerando PDF de portfólio...');

  // Abre o site de novo com largura A4 para PDF nativo
  const pdfPage = await browser.newPage();
  await pdfPage.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
  await pdfPage.setUserAgent(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36'
  );

  await pdfPage.goto(URL, { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));

  // Preparar página para impressão
  await pdfPage.evaluate(() => {
    // Revelar todos os elementos animados
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    document.querySelectorAll('.accordion-item').forEach(item => item.classList.add('open'));

    // Posicionar header como estático
    const header = document.getElementById('masthead');
    if (header) {
      header.style.position = 'relative';
      header.style.boxShadow = 'none';
    }

    // Remover elementos flutuantes
    const wz = document.querySelector('.wz-float');
    if (wz) wz.style.display = 'none';
    const st = document.getElementById('scrollTop');
    if (st) st.style.display = 'none';
    const mm = document.getElementById('mobileMenu');
    if (mm) mm.style.display = 'none';

    // Forçar cores de fundo nas seções para aparecer corretamente no PDF
    document.querySelectorAll('section, header, footer').forEach(el => {
      el.style.webkitPrintColorAdjust = 'exact';
      el.style.printColorAdjust = 'exact';
    });

    // Adicionar CSS de impressão inline
    const style = document.createElement('style');
    style.textContent = `
      @media print {
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        body { margin: 0 !important; }
        .site-header { position: relative !important; }
        .wz-float, #scrollTop, .mobile-menu { display: none !important; }
        .fade-in { opacity: 1 !important; transform: none !important; }
        .accordion-item .accordion-body { max-height: none !important; overflow: visible !important; }
      }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    `;
    document.head.appendChild(style);

    // Scroll para o topo
    window.scrollTo(0, 0);
  });

  await new Promise(r => setTimeout(r, 1000));

  // Gerar PDF
  await pdfPage.pdf({
    path: OUTPUT,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: false,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
    scale: 0.65, // escala para caber no A4
    displayHeaderFooter: false,
    timeout: 60000,
  });

  await browser.close();

  // ── 5. Limpar temporários ───────────────────────────────────────────────────
  try {
    screenshotPaths.forEach(s => { if (fs.existsSync(s.path)) fs.unlinkSync(s.path); });
    if (fs.existsSync(tempDir)) fs.rmdirSync(tempDir, { recursive: true });
  } catch (_) {}

  // ── 6. Resultado ────────────────────────────────────────────────────────────
  const stat = fs.statSync(OUTPUT);
  const sizeMB = (stat.size / 1024 / 1024).toFixed(2);

  console.log('\n' + '═'.repeat(60));
  console.log('✅  PDF de portfólio gerado com sucesso!');
  console.log(`📁  Arquivo: ${OUTPUT}`);
  console.log(`📏  Tamanho: ${sizeMB} MB`);
  console.log(`📄  Seções capturadas: ${screenshotPaths.length}/${SECTIONS.length}`);
  console.log('═'.repeat(60));
})();
