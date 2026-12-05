/* =========================================================
   Chaves do topo: modo claro/escuro e idioma PT/EN.
   A escolha fica salva no celular da pessoa (localStorage).
   ========================================================= */

/* ---------- Textos em cada idioma ---------- */
const TEXTOS = {
  pt: {
    cargo: 'Motorista Executivo',
    local: 'Rio de Janeiro',
    ligar: 'Ligar',
    pix: 'Copiar Pix',
    salvar: 'Salvar contato',
    copiado: 'Pix copiado!',
    apresentacao: 'Atendimento personalizado com conforto, pontualidade e discrição para quem busca viagens tranquilas e um serviço de alto padrão.',
    servicos: 'Serviços',
    s1: 'Traslados para aeroportos e hotéis',
    s2: 'City tour pelo Rio de Janeiro',
    s3: 'Viagens intermunicipais e interestaduais',
    s4: 'Transporte para eventos e casamentos',
    s5: 'Motorista à disposição por hora ou diária',
    diferenciais: 'Diferenciais',
    d1: 'Cartão e Pix',
    d1s: 'Pague como preferir',
    d2: 'Veículo climatizado',
    d2s: 'e sempre limpo',
    contato: 'Contato',
    orcamento: 'Pedir orçamento no WhatsApp',
    whats: 'Olá! Gostaria de um orçamento.',
    titulo: 'Matheus Dalmacio | Motorista Executivo',
    temaClaro: 'Modo claro',
    temaEscuro: 'Modo escuro'
  },
  en: {
    cargo: 'Executive Driver',
    local: 'Rio de Janeiro',
    ligar: 'Call',
    pix: 'Copy Pix',
    salvar: 'Save contact',
    copiado: 'Pix copied!',
    apresentacao: 'Personalized service with comfort, punctuality and discretion for those who want a smooth ride and a high-end experience.',
    servicos: 'Services',
    s1: 'Airport and hotel transfers',
    s2: 'City tours around Rio de Janeiro',
    s3: 'Intercity and interstate trips',
    s4: 'Transportation for events and weddings',
    s5: 'Private driver by the hour or by the day',
    diferenciais: 'Highlights',
    d1: 'Card & Pix',
    d1s: 'Pay your way',
    d2: 'Air-conditioned car',
    d2s: 'and always clean',
    contato: 'Contact',
    orcamento: 'Get a quote on WhatsApp',
    whats: "Hello! I'd like a quote.",
    titulo: 'Matheus Dalmacio | Executive Driver',
    temaClaro: 'Light mode',
    temaEscuro: 'Dark mode'
  }
};

const raiz = document.documentElement;
const botoesTema = document.querySelectorAll('[data-tema]');
const botoesIdioma = document.querySelectorAll('[data-lang]');
const corBarra = document.querySelector('meta[name="theme-color"]');
let idioma = 'pt';

/* ---------- Tema ---------- */
function aplicarTema(tema) {
  raiz.dataset.theme = tema;
  corBarra.content = tema === 'dark' ? '#08130f' : '#f9faf6';
  botoesTema.forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.tema === tema);
    const rotulo = b.dataset.tema === 'light' ? TEXTOS[idioma].temaClaro : TEXTOS[idioma].temaEscuro;
    b.setAttribute('aria-label', rotulo);
    b.title = rotulo;
  });
}

botoesTema.forEach(b => b.addEventListener('click', () => {
  localStorage.setItem('tema', b.dataset.tema);
  aplicarTema(b.dataset.tema);
}));

/* ---------- Idioma ---------- */
function aplicarIdioma(lang) {
  idioma = lang;
  const t = TEXTOS[lang];

  raiz.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.title = t.titulo;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t[el.dataset.i18n];
  });

  // Mensagem pronta do WhatsApp também muda de idioma
  document.querySelectorAll('.js-whats').forEach(a => {
    a.href = 'https://wa.me/5521974572662?text=' + encodeURIComponent(t.whats);
  });

  botoesIdioma.forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  aplicarTema(raiz.dataset.theme);
}

botoesIdioma.forEach(b => b.addEventListener('click', () => {
  localStorage.setItem('idioma', b.dataset.lang);
  aplicarIdioma(b.dataset.lang);
}));

/* ---------- Copiar chave Pix ---------- */
function copiarTexto(texto) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(texto);
  }
  // Plano B para navegadores antigos ou página aberta sem https
  const campo = document.createElement('textarea');
  campo.value = texto;
  campo.setAttribute('readonly', '');
  campo.style.position = 'fixed';
  campo.style.opacity = '0';
  document.body.appendChild(campo);
  campo.select();
  document.execCommand('copy');
  campo.remove();
  return Promise.resolve();
}

document.querySelectorAll('.js-pix').forEach(botao => {
  const rotulo = botao.querySelector('.js-pix-rotulo');
  let espera;
  botao.addEventListener('click', () => {
    copiarTexto(botao.dataset.chave).then(() => {
      rotulo.textContent = TEXTOS[idioma].copiado;
      botao.classList.add('acao--ok');
      clearTimeout(espera);
      espera = setTimeout(() => {
        rotulo.textContent = TEXTOS[idioma].pix;
        botao.classList.remove('acao--ok');
      }, 2000);
    });
  });
});

/* ---------- Início: usa o que foi salvo, senão o idioma do celular ---------- */
const salvo = localStorage.getItem('idioma');
aplicarIdioma(salvo || (navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'));
