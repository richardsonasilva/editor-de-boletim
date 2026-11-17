const firebaseConfig = {
  apiKey: "AIzaSyBlqUFExGulDgarfbiRPK4lwyRdjczZuQc",
  authDomain: "newsletter-editor-431e8.firebaseapp.com",
  projectId: "newsletter-editor-431e8",
  storageBucket: "newsletter-editor-431e8.firebasestorage.app",
  messagingSenderId: "276774125407",
  appId: "1:276774125407:web:3201a1afca365e6d0040ea"
};

function isFirebaseConfigured() {
    return Object.values(firebaseConfig).every((value) => {
        const text = String(value || '').trim();
        return text && !text.startsWith('YOUR_');
    });
}

const RANDOM_CATEGORY_COLORS = [
    '#e05c97', '#3db87a', '#5c8ae0', '#e0a03d', '#9b5ce0',
    '#e05c5c', '#3db8b8', '#8ae05c', '#c45ce0', '#3de08a',
    '#e0c45c', '#5ce0c4', '#e05c3d', '#5c9be0', '#d4b800'
];

const RANDOM_CATEGORY_ICONS = ['★', '●', '◆', '▲', '☸︎', '☀', '⚡', '✦', '❋', '✿', '◉', '✪', '⬟', '⬡', '⬢'];

const DEFAULT_CATEGORIES = [
    'ESPECIAL',
    'PESSOAL',
    'JUDICIAL',
    'ADMINISTRATIVO',
    'INFORMATIVO',
    'CAMPANHAS',
    'CORREGEDORIA',
    'CLASSIFICADOS',
    'SEXTÔ',
    'EJEF',
    'EPROC',
    'PROCESSOS ELETRÔNICOS',
    'ONDE ENCONTRAR'
];

const CATEGORY_STYLES = {
    ESPECIAL: {
        color: '#fb9e37',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80BCE67649AC1801764E704025613A',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    PESSOAL: {
        color: '#48b6df',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80E40B6E40FE85016E6B17E66C44D0',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    JUDICIAL: {
        color: '#e86d6d',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80E40B6E40FE85016E6B17E64944B0',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    ADMINISTRATIVO: {
        color: '#b870c8',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80E40B6E40FE85016E6B17E59A4432',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    INFORMATIVO: {
        color: '#eb6219',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80BCE679A50ABB017A9BCE9CA1405A',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    CAMPANHAS: {
        color: '#d98341',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80E40B6E40FE85016E6B17E5D74450',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    CORREGEDORIA: {
        color: '#808040',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80BCE57431EBED017459945E044606',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    CLASSIFICADOS: {
        color: '#7E3466',
        imageSrc: 'https://www.tjmg.jus.br/data/files/82/75/DC/CC/D10E491041C3FB499518CCA8/icone_classificados%20_1_.png',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    'SEXTÔ': {
        color: '#39bfc4',
        imageSrc: 'https://www.tjmg.jus.br/data/files/5A/E2/FD/7F/F5D998101992A6982C08CCA8/icone_sexto_verde.png',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    EJEF: {
        color: '#0088cf',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80BCE57A9CC0A5017AA55A76D03790',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    EPROC: {
        color: '#64c162',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80E40B6E40FE85016E6B17E68F44F0',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    'PROCESSOS ELETRÔNICOS': {
        color: '#64c162',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80E40B6E40FE85016E6B17E68F44F0',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    'PROCESSOS ELETRONICOS': {
        color: '#64c162',
        imageSrc: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80E40B6E40FE85016E6B17E68F44F0',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    },
    'ONDE ENCONTRAR': {
        color: '#6E2673',
        imageSrc: 'http://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80BCE679A50ABB017A9BCE9C1F3FCA',
        imageWidth: 34,
        imageHeight: 34,
        imageStyle: 'display:block;',
        wrapperStyle: 'width:100%; margin-bottom:18px; text-align:center;',
        innerStyle: 'display:inline-flex; align-items:center; justify-content:center; gap:8px;',
        textStyle: 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'
    }
};

function getStoredCategories() {
    try {
        const stored = localStorage.getItem('newsletter-editor-categories');
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length) {
                const mergedCategories = [...DEFAULT_CATEGORIES];
                parsed.forEach((category) => {
                    const normalizedCategory = normalizeCategoryName(category);
                    if (normalizedCategory && !mergedCategories.includes(normalizedCategory)) {
                        mergedCategories.push(normalizedCategory);
                    }
                });
                return mergedCategories;
            }
        }
    } catch (error) {
        console.warn('Não foi possível carregar categorias salvas:', error);
    }

    return [...DEFAULT_CATEGORIES];
}

function normalizeCategoryName(value) {
    return String(value || '').trim().toUpperCase();
}

function loadCustomCategoryStyles() {
    try {
        const stored = localStorage.getItem('newsletter-editor-custom-category-styles');
        if (stored) return JSON.parse(stored);
    } catch (e) { /* ignore */ }
    return {};
}

function saveCustomCategoryStyles(styles) {
    try {
        localStorage.setItem('newsletter-editor-custom-category-styles', JSON.stringify(styles));
    } catch (e) { /* ignore */ }
}

const customCategoryStyles = loadCustomCategoryStyles();

function isClassifiedCategory(categoryName) {
    return normalizeCategoryName(categoryName) === 'CLASSIFICADOS';
}

function isEjefCategory(categoryName) {
    return normalizeCategoryName(categoryName) === 'EJEF';
}

function addCategory(categoryName) {
    const normalizedCategory = normalizeCategoryName(categoryName);
    if (!normalizedCategory) {
        return null;
    }

    const categories = Array.isArray(newsletterState.categories) ? newsletterState.categories : [];
    if (!categories.includes(normalizedCategory)) {
        newsletterState.categories = [...categories, normalizedCategory];
        try {
            localStorage.setItem('newsletter-editor-categories', JSON.stringify(newsletterState.categories));
        } catch (error) {
            console.warn('Não foi possível salvar categorias:', error);
        }

        // Assign random style if not already defined
        if (!CATEGORY_STYLES[normalizedCategory] && !customCategoryStyles[normalizedCategory]) {
            const color = RANDOM_CATEGORY_COLORS[Math.floor(Math.random() * RANDOM_CATEGORY_COLORS.length)];
            const icon = RANDOM_CATEGORY_ICONS[Math.floor(Math.random() * RANDOM_CATEGORY_ICONS.length)];
            customCategoryStyles[normalizedCategory] = { color, icon };
            saveCustomCategoryStyles(customCategoryStyles);
        }
    }

    return normalizedCategory;
}

function populateCategorySelect(selectElement, currentValue) {
    const categories = Array.isArray(newsletterState.categories) ? [...newsletterState.categories] : [];
    const currentCategory = normalizeCategoryName(currentValue || '');

    if (currentCategory && !categories.includes(currentCategory)) {
        categories.push(currentCategory);
    }

    selectElement.innerHTML = '';
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Selecione uma categoria';
    selectElement.appendChild(defaultOption);

    categories.forEach((category) => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        selectElement.appendChild(option);
    });

    selectElement.value = currentCategory || '';
}

function saveCategories() {
    try {
        localStorage.setItem('newsletter-editor-categories', JSON.stringify(newsletterState.categories || []));
    } catch (error) {
        console.warn('Não foi possível salvar categorias:', error);
    }
}

let dbRef;
let manualHtmlEdit = false;
let draggedSectionIndex = null;
let draggedItemState = null;
let linkModalState = null;
let confirmModalState = null;
let newsletterState = {
    header: {        
        logoUrl: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8ACC82BBA1A3BE5C01A1A7EE7EE14F76&inline=1',
        logoLink: 'http://www.tjmg.jus.br/portal-tjmg/',
        headerText: 'Informativo Interno - nº 947',
        period: '29/6 a 3/7/2026',
        noticeText: 'Para acessar os links do Boletim, faça',
        noticeLinkUrl: 'https://rede.tjmg.jus.br/rede-tjmg/',
        noticeLinkText: 'login na Rede TJMG',
        bannerUrl: 'https://www.tjmg.jus.br/data/files/46/27/E0/50/BF09591024CB88599F28CCA8/topo_novo_formato_boletim_semanal.png'
    },
    footer: {
        text: 'O Boletim Semanal é uma publicação editada pela Coordenação de Apoio Técnico e de Conteúdo para as Mídias Digitais (Comid) da Diretoria Executiva de Comunicação (Dircom). É encaminhado a todos os e-mails com extensão @tjmg.jus.br.',
        logoUrl: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8ACC82BBA1A3BE5C01A1A7EE7EE14F76&inline=1',
    },
    sections: [],
    categories: getStoredCategories()
};

const elements = {
    headerLogoUrl: document.getElementById('headerLogoUrl'),
    headerLogoLink: document.getElementById('headerLogoLink'),
    headerText: document.getElementById('headerText'),
    headerPeriod: document.getElementById('headerPeriod'),
    headerNoticeText: document.getElementById('headerNoticeText'),
    headerNoticeLinkUrl: document.getElementById('headerNoticeLinkUrl'),
    headerBannerUrl: document.getElementById('headerBannerUrl'),
    footerText: document.getElementById('footerText'),
    footerLogoUrl: document.getElementById('footerLogoUrl'),
    sectionsContainer: document.getElementById('sectionsContainer'),
    addSectionBtn: document.getElementById('addSectionBtn'),
    saveNewsletterBtn: document.getElementById('saveNewsletterBtn'),
    saveGeneratedHtmlBtn: document.getElementById('saveGeneratedHtmlBtn'),
    generateHtmlBtn: document.getElementById('generateHtmlBtn'),
    clearNewsletterBtn: document.getElementById('clearNewsletterBtn'),
    refreshPreviewBtn: document.getElementById('refreshPreviewBtn'),
    previewArea: document.getElementById('previewArea'),
    generatedHtml: document.getElementById('generatedHtml'),
    newsletterList: document.getElementById('newsletterList'),
    backToTopBtn: document.getElementById('backToTopBtn')
};

function updateBackToTopVisibility() {
    if (!elements.backToTopBtn) {
        return;
    }

    const shouldShow = window.scrollY > Math.max(220, window.innerHeight * 0.45);
    elements.backToTopBtn.classList.toggle('is-visible', shouldShow);
}

function syncHeaderFooterInputsFromState() {
    const header = newsletterState.header || {};
    const footer = newsletterState.footer || {};

    if (elements.headerLogoUrl) elements.headerLogoUrl.value = header.logoUrl || '';
    if (elements.headerLogoLink) elements.headerLogoLink.value = header.logoLink || '';
    if (elements.headerText) elements.headerText.value = header.headerText || '';
    if (elements.headerPeriod) elements.headerPeriod.value = header.period || '';
    if (elements.headerNoticeText) elements.headerNoticeText.value = header.noticeText || '';
    if (elements.headerNoticeLinkUrl) elements.headerNoticeLinkUrl.value = header.noticeLinkUrl || '';
    if (elements.headerBannerUrl) elements.headerBannerUrl.value = header.bannerUrl || '';
    if (elements.footerText) elements.footerText.value = footer.text || '';
    if (elements.footerLogoUrl) elements.footerLogoUrl.value = footer.logoUrl || '';
}

function initFirebase() {
    if (!isFirebaseConfigured()) {
        console.warn('Firebase não configurado. Preencha firebaseConfig em newsletter-editor.js.');
        alert('Configure as credenciais do Firebase em newsletter-editor.js antes de usar o salvamento online.');
        return;
    }

    try {
        firebase.initializeApp(firebaseConfig);
        dbRef = firebase.database().ref('/newsletters');
        loadSavedNewsletters();
    } catch (error) {
        console.error('Erro ao inicializar Firebase:', error);
    }
}

function hexToRgba(hex, alpha) {
    const cleanHex = String(hex || '').replace('#', '').trim();
    if (![3, 6].includes(cleanHex.length)) {
        return null;
    }

    const fullHex = cleanHex.length === 3
        ? cleanHex.split('').map((char) => char + char).join('')
        : cleanHex;

    const r = parseInt(fullHex.slice(0, 2), 16);
    const g = parseInt(fullHex.slice(2, 4), 16);
    const b = parseInt(fullHex.slice(4, 6), 16);

    if ([r, g, b].some(Number.isNaN)) {
        return null;
    }

    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function applySectionAccordionTheme(sectionCard, categoryName) {
    const normalizedCategory = normalizeCategoryName(categoryName);
    if (!normalizedCategory) {
        sectionCard.classList.remove('category-themed');
        sectionCard.style.removeProperty('--category-soft');
        sectionCard.style.removeProperty('--category-soft-hover');
        sectionCard.style.removeProperty('--category-soft-content');
        sectionCard.style.removeProperty('--category-border');
        return;
    }

    const accentColor = getAccentColor({ badge: normalizedCategory });
    const softColor = hexToRgba(accentColor, 0.08) || '#f8fafc';
    const softHoverColor = hexToRgba(accentColor, 0.14) || '#eef4ff';
    const softContentColor = hexToRgba(accentColor, 0.05) || '#ffffff';
    const borderColor = hexToRgba(accentColor, 0.32) || '#d1d9e6';

    sectionCard.classList.add('category-themed');
    sectionCard.style.setProperty('--category-soft', softColor);
    sectionCard.style.setProperty('--category-soft-hover', softHoverColor);
    sectionCard.style.setProperty('--category-soft-content', softContentColor);
    sectionCard.style.setProperty('--category-border', borderColor);
}

function normalizeSectionData(section = {}) {
    const baseSection = {
        title: section.title || '',
        badge: section.badge || '',
        items: [],
        classifiedItems: Array.isArray(section.classifiedItems)
            ? section.classifiedItems.map((item) => ({
                product: item.product || '',
                productLink: item.productLink || '',
                imageUrl: item.imageUrl || ''
            }))
            : [],
        courseEventsItems: Array.isArray(section.courseEventsItems)
            ? section.courseEventsItems.map((item) => ({
                courseName: item.courseName || '',
                courseLink: item.courseLink || '',
                enrollment: item.enrollment || '',
                audience: item.audience || '',
                realization: item.realization || ''
            }))
            : []
    };

    if (Array.isArray(section.items)) {
        baseSection.items = section.items.map((item) => ({
            title: item.title || '',
            content: item.content ?? '<p>Digite o conteúdo da sessão aqui...</p>',
            imageUrl: item.imageUrl || '',
            linkUrl: item.linkUrl || '',
            isColumn: Boolean(item.isColumn),
            hideColumnDivider: Boolean(item.hideColumnDivider)
        }));
    } else {
        baseSection.items = [{
            title: '',
            content: section.content ?? '<p>Digite o conteúdo da sessão aqui...</p>',
            imageUrl: section.imageUrl || '',
            linkUrl: section.linkUrl || '',
            isColumn: false,
            hideColumnDivider: false
        }];
    }

    return baseSection;
}

function getExpandedSectionsSnapshot() {
    const expandedSections = new Set();
    document.querySelectorAll('.section-card.expanded').forEach((card) => {
        const sectionIndex = Number(card.dataset.sectionIndex);
        const section = newsletterState.sections[sectionIndex];
        if (section) {
            expandedSections.add(section);
        }
    });

    return expandedSections;
}

function getExpandedIndexesFromSnapshot(expandedSections) {
    const expandedIndexes = [];
    newsletterState.sections.forEach((section, index) => {
        if (expandedSections.has(section)) {
            expandedIndexes.push(index);
        }
    });

    return expandedIndexes;
}

function reorderSections(fromIndex, toIndex) {
    if (fromIndex === toIndex) {
        return;
    }

    if (fromIndex < 0 || toIndex < 0 || fromIndex >= newsletterState.sections.length || toIndex >= newsletterState.sections.length) {
        return;
    }

    const expandedSections = getExpandedSectionsSnapshot();
    const reorderedSections = [...newsletterState.sections];
    const [movedSection] = reorderedSections.splice(fromIndex, 1);
    reorderedSections.splice(toIndex, 0, movedSection);
    newsletterState.sections = reorderedSections;

    const expandedIndexes = getExpandedIndexesFromSnapshot(expandedSections);
    renderSections(expandedIndexes);
    buildPreview();
}

function reorderSectionItems(sectionIndex, fromItemIndex, toItemIndex, placeAfter = false) {
    const section = newsletterState.sections[sectionIndex];
    if (!section || !Array.isArray(section.items)) {
        return;
    }

    if (fromItemIndex < 0 || toItemIndex < 0 || fromItemIndex >= section.items.length || toItemIndex >= section.items.length) {
        return;
    }

    const movedItems = [...section.items];
    const [movedItem] = movedItems.splice(fromItemIndex, 1);

    let insertIndex = toItemIndex + (placeAfter ? 1 : 0);
    if (fromItemIndex < insertIndex) {
        insertIndex -= 1;
    }

    if (insertIndex === fromItemIndex) {
        return;
    }

    movedItems.splice(insertIndex, 0, movedItem);

    newsletterState.sections[sectionIndex] = {
        ...section,
        items: movedItems
    };

    renderSections([sectionIndex]);
    buildPreview();
}

function closeLinkModal() {
    if (linkModalState && linkModalState.onKeyDown) {
        document.removeEventListener('keydown', linkModalState.onKeyDown);
    }
    if (linkModalState && linkModalState.overlay) {
        linkModalState.overlay.remove();
    }
    linkModalState = null;
}

function closeConfirmModal(confirmed = false) {
    if (!confirmModalState) {
        return;
    }

    const { overlay, onKeyDown, resolve } = confirmModalState;
    document.removeEventListener('keydown', onKeyDown);
    if (overlay) {
        overlay.remove();
    }

    confirmModalState = null;
    resolve(Boolean(confirmed));
}

function openConfirmModal({
    title = 'Confirmar ação',
    message = 'Deseja continuar?',
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    showCancel = true
} = {}) {
    if (confirmModalState) {
        closeConfirmModal(false);
    }

    return new Promise((resolve) => {
        const overlay = document.createElement('div');
        overlay.className = 'link-modal-overlay';

        const modal = document.createElement('div');
        modal.className = 'link-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', title);

        const header = document.createElement('div');
        header.className = 'link-modal-header';
        header.innerHTML = `<strong>${escapeHtml(title)}</strong>`;

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'link-modal-close';
        closeBtn.textContent = 'x';
        closeBtn.setAttribute('aria-label', 'Fechar confirmação');
        closeBtn.addEventListener('click', () => closeConfirmModal(false));
        header.appendChild(closeBtn);
        modal.appendChild(header);

        const body = document.createElement('div');
        body.className = 'link-modal-body';

        const text = document.createElement('p');
        text.style.margin = '0';
        text.style.color = '#334155';
        text.style.lineHeight = '1.5';
        text.textContent = message;
        body.appendChild(text);
        modal.appendChild(body);

        const footer = document.createElement('div');
        footer.className = 'link-modal-footer';

        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'secondary';
        cancelBtn.textContent = cancelText;
        cancelBtn.addEventListener('click', () => closeConfirmModal(false));

        const confirmBtn = document.createElement('button');
        confirmBtn.type = 'button';
        confirmBtn.className = 'primary';
        confirmBtn.textContent = confirmText;
        confirmBtn.addEventListener('click', () => closeConfirmModal(true));

        if (showCancel) {
            footer.appendChild(cancelBtn);
        }
        footer.appendChild(confirmBtn);
        modal.appendChild(footer);

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) {
                closeConfirmModal(false);
            }
        });

        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                closeConfirmModal(false);
            }
        };

        document.addEventListener('keydown', onKeyDown);

        confirmModalState = {
            overlay,
            onKeyDown,
            resolve
        };

        confirmBtn.focus();
    });
}

function openInfoModal({
    title = 'Informação',
    message = '',
    buttonText = 'OK'
} = {}) {
    return openConfirmModal({
        title,
        message,
        confirmText: buttonText,
        showCancel: false
    });
}

function openClassifiedItemsModal(sectionIndex) {
    const section = newsletterState.sections[sectionIndex];
    if (!section) {
        return;
    }

    const overlay = document.createElement('div');
    overlay.className = 'link-modal-overlay';
    let draggedClassifiedIndex = null;

    const modal = document.createElement('div');
    modal.className = 'link-modal classified-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Cadastrar classificados');

    const header = document.createElement('div');
    header.className = 'link-modal-header';
    header.innerHTML = '<strong>Classificados</strong>';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'link-modal-close';
    closeBtn.textContent = 'x';

    const closeModal = () => {
        document.removeEventListener('keydown', onKeyDown);
        overlay.remove();
        buildPreview();
    };

    closeBtn.addEventListener('click', closeModal);
    header.appendChild(closeBtn);
    modal.appendChild(header);

    const body = document.createElement('div');
    body.className = 'link-modal-body classified-modal-body';

    const helpText = document.createElement('p');
    helpText.className = 'classified-modal-help';
    helpText.textContent = 'Cadastre os itens com produto, link do produto e link da imagem. Os cartões serão exibidos em até 3 colunas por linha.';
    body.appendChild(helpText);

    const list = document.createElement('div');
    list.className = 'classified-items-list';
    body.appendChild(list);

    const footer = document.createElement('div');
    footer.className = 'link-modal-footer classified-modal-footer';

    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.className = 'secondary';
    addButton.textContent = 'Adicionar item';

    const doneButton = document.createElement('button');
    doneButton.type = 'button';
    doneButton.className = 'primary';
    doneButton.textContent = 'Concluir';
    doneButton.addEventListener('click', closeModal);

    footer.appendChild(addButton);
    footer.appendChild(doneButton);
    modal.appendChild(body);
    modal.appendChild(footer);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    function ensureClassifiedItems() {
        const currentSection = newsletterState.sections[sectionIndex] || { items: [], classifiedItems: [] };
        currentSection.classifiedItems = Array.isArray(currentSection.classifiedItems) ? currentSection.classifiedItems : [];
        newsletterState.sections[sectionIndex] = currentSection;
        return currentSection.classifiedItems;
    }

    function clearClassifiedDropMarkers() {
        list.querySelectorAll('.classified-item-card').forEach((card) => {
            card.classList.remove('drop-before', 'drop-after', 'dragging');
        });
    }

    function reorderClassifiedItems(fromIndex, toIndex, placeAfter) {
        const sectionState = newsletterState.sections[sectionIndex];
        if (!sectionState || !Array.isArray(sectionState.classifiedItems)) {
            return;
        }

        if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= sectionState.classifiedItems.length || toIndex >= sectionState.classifiedItems.length) {
            return;
        }

        const items = [...sectionState.classifiedItems];
        const [movedItem] = items.splice(fromIndex, 1);

        let insertIndex = toIndex + (placeAfter ? 1 : 0);
        if (fromIndex < insertIndex) {
            insertIndex -= 1;
        }

        if (insertIndex === fromIndex) {
            return;
        }

        items.splice(insertIndex, 0, movedItem);
        sectionState.classifiedItems = items;
        renderClassifiedItems();
        buildPreview();
    }

    function renderClassifiedItems() {
        const items = ensureClassifiedItems();
        list.innerHTML = '';

        if (!items.length) {
            const emptyState = document.createElement('p');
            emptyState.className = 'classified-modal-empty';
            emptyState.textContent = 'Nenhum item cadastrado.';
            list.appendChild(emptyState);
            return;
        }

        items.forEach((item, itemIndex) => {
            const card = document.createElement('div');
            card.className = 'classified-item-card';

            const topRow = document.createElement('div');
            topRow.className = 'classified-item-toprow';

            card.addEventListener('dragover', (event) => {
                if (draggedClassifiedIndex === null || draggedClassifiedIndex === itemIndex) {
                    return;
                }

                event.preventDefault();
                if (event.dataTransfer) {
                    event.dataTransfer.dropEffect = 'move';
                }

                const rect = card.getBoundingClientRect();
                const placeAfter = event.clientY > rect.top + rect.height / 2;
                card.classList.toggle('drop-before', !placeAfter);
                card.classList.toggle('drop-after', placeAfter);
            });

            card.addEventListener('dragleave', () => {
                card.classList.remove('drop-before', 'drop-after');
            });

            card.addEventListener('drop', (event) => {
                if (draggedClassifiedIndex === null || draggedClassifiedIndex === itemIndex) {
                    return;
                }

                event.preventDefault();
                const rect = card.getBoundingClientRect();
                const placeAfter = event.clientY > rect.top + rect.height / 2;
                reorderClassifiedItems(draggedClassifiedIndex, itemIndex, placeAfter);
                draggedClassifiedIndex = null;
                clearClassifiedDropMarkers();
            });

            const dragHandle = document.createElement('button');
            dragHandle.type = 'button';
            dragHandle.className = 'classified-drag-handle';
            dragHandle.textContent = 'Arrastar';
            dragHandle.title = 'Arraste para reordenar';
            dragHandle.draggable = true;

            dragHandle.addEventListener('dragstart', (event) => {
                draggedClassifiedIndex = itemIndex;
                card.classList.add('dragging');

                if (event.dataTransfer) {
                    event.dataTransfer.effectAllowed = 'move';
                    event.dataTransfer.setData('text/plain', String(itemIndex));
                }
            });

            dragHandle.addEventListener('dragend', () => {
                draggedClassifiedIndex = null;
                clearClassifiedDropMarkers();
            });

            const productInput = document.createElement('input');
            productInput.type = 'text';
            productInput.placeholder = 'Produto';
            productInput.value = item.product || '';
            productInput.className = 'section-field';

            const productLinkInput = document.createElement('input');
            productLinkInput.type = 'text';
            productLinkInput.placeholder = 'Link do produto';
            productLinkInput.value = item.productLink || '';
            productLinkInput.className = 'section-field';

            const imageUrlInput = document.createElement('input');
            imageUrlInput.type = 'text';
            imageUrlInput.placeholder = 'Link da imagem';
            imageUrlInput.value = item.imageUrl || '';
            imageUrlInput.className = 'section-field';

            const removeButton = document.createElement('button');
            removeButton.type = 'button';
            removeButton.className = 'remove-item-button';
            removeButton.textContent = 'Remover item';

            function syncItem() {
                const sectionState = newsletterState.sections[sectionIndex];
                if (!sectionState || !Array.isArray(sectionState.classifiedItems) || !sectionState.classifiedItems[itemIndex]) {
                    return;
                }

                sectionState.classifiedItems[itemIndex] = {
                    product: productInput.value.trim(),
                    productLink: productLinkInput.value.trim(),
                    imageUrl: imageUrlInput.value.trim()
                };
                buildPreview();
            }

            productInput.addEventListener('input', syncItem);
            productLinkInput.addEventListener('input', syncItem);
            imageUrlInput.addEventListener('input', syncItem);
            removeButton.addEventListener('click', () => {
                const sectionState = newsletterState.sections[sectionIndex];
                sectionState.classifiedItems.splice(itemIndex, 1);
                renderClassifiedItems();
                buildPreview();
            });

            topRow.appendChild(dragHandle);
            topRow.appendChild(productInput);

            card.appendChild(topRow);
            card.appendChild(productLinkInput);
            card.appendChild(imageUrlInput);
            card.appendChild(removeButton);
            list.appendChild(card);
        });
    }

    addButton.addEventListener('click', () => {
        const items = ensureClassifiedItems();
        items.push({
            product: '',
            productLink: '',
            imageUrl: ''
        });
        renderClassifiedItems();
        buildPreview();
    });

    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) {
            closeModal();
        }
    });

    const onKeyDown = (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    };
    document.addEventListener('keydown', onKeyDown);

    renderClassifiedItems();
}

function openCourseEventsModal(sectionIndex) {
    const section = newsletterState.sections[sectionIndex];
    if (!section) {
        return;
    }

    const overlay = document.createElement('div');
    overlay.className = 'link-modal-overlay';
    let draggedCourseEventIndex = null;

    const modal = document.createElement('div');
    modal.className = 'link-modal classified-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Cadastrar cursos e eventos');

    const header = document.createElement('div');
    header.className = 'link-modal-header';
    header.innerHTML = '<strong>Cursos e Eventos</strong>';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'link-modal-close';
    closeBtn.textContent = 'x';

    const closeModal = () => {
        document.removeEventListener('keydown', onKeyDown);
        overlay.remove();
        buildPreview();
    };

    closeBtn.addEventListener('click', closeModal);
    header.appendChild(closeBtn);
    modal.appendChild(header);

    const body = document.createElement('div');
    body.className = 'link-modal-body classified-modal-body';

    const helpText = document.createElement('p');
    helpText.className = 'classified-modal-help';
    helpText.textContent = 'Cadastre nome, link, inscrições, público-alvo e realização para cada curso/evento.';
    body.appendChild(helpText);

    const list = document.createElement('div');
    list.className = 'classified-items-list';
    body.appendChild(list);

    const footer = document.createElement('div');
    footer.className = 'link-modal-footer classified-modal-footer';

    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.className = 'secondary';
    addButton.textContent = 'Adicionar curso';

    const doneButton = document.createElement('button');
    doneButton.type = 'button';
    doneButton.className = 'primary';
    doneButton.textContent = 'Concluir';
    doneButton.addEventListener('click', closeModal);

    footer.appendChild(addButton);
    footer.appendChild(doneButton);
    modal.appendChild(body);
    modal.appendChild(footer);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    function ensureCourseEventsItems() {
        const currentSection = newsletterState.sections[sectionIndex] || { items: [], courseEventsItems: [] };
        currentSection.courseEventsItems = Array.isArray(currentSection.courseEventsItems) ? currentSection.courseEventsItems : [];
        newsletterState.sections[sectionIndex] = currentSection;
        return currentSection.courseEventsItems;
    }

    function clearCourseEventsDropMarkers() {
        list.querySelectorAll('.classified-item-card').forEach((card) => {
            card.classList.remove('drop-before', 'drop-after', 'dragging');
        });
    }

    function reorderCourseEventsItems(fromIndex, toIndex, placeAfter) {
        const sectionState = newsletterState.sections[sectionIndex];
        if (!sectionState || !Array.isArray(sectionState.courseEventsItems)) {
            return;
        }

        if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= sectionState.courseEventsItems.length || toIndex >= sectionState.courseEventsItems.length) {
            return;
        }

        const items = [...sectionState.courseEventsItems];
        const [movedItem] = items.splice(fromIndex, 1);

        let insertIndex = toIndex + (placeAfter ? 1 : 0);
        if (fromIndex < insertIndex) {
            insertIndex -= 1;
        }

        if (insertIndex === fromIndex) {
            return;
        }

        items.splice(insertIndex, 0, movedItem);
        sectionState.courseEventsItems = items;
        renderCourseEventsItems();
        buildPreview();
    }

    function renderCourseEventsItems() {
        const items = ensureCourseEventsItems();
        list.innerHTML = '';

        if (!items.length) {
            const emptyState = document.createElement('p');
            emptyState.className = 'classified-modal-empty';
            emptyState.textContent = 'Nenhum curso/evento cadastrado.';
            list.appendChild(emptyState);
            return;
        }

        items.forEach((item, itemIndex) => {
            const card = document.createElement('div');
            card.className = 'classified-item-card';

            const topRow = document.createElement('div');
            topRow.className = 'classified-item-toprow';

            card.addEventListener('dragover', (event) => {
                if (draggedCourseEventIndex === null || draggedCourseEventIndex === itemIndex) {
                    return;
                }

                event.preventDefault();
                if (event.dataTransfer) {
                    event.dataTransfer.dropEffect = 'move';
                }

                const rect = card.getBoundingClientRect();
                const placeAfter = event.clientY > rect.top + rect.height / 2;
                card.classList.toggle('drop-before', !placeAfter);
                card.classList.toggle('drop-after', placeAfter);
            });

            card.addEventListener('dragleave', () => {
                card.classList.remove('drop-before', 'drop-after');
            });

            card.addEventListener('drop', (event) => {
                if (draggedCourseEventIndex === null || draggedCourseEventIndex === itemIndex) {
                    return;
                }

                event.preventDefault();
                const rect = card.getBoundingClientRect();
                const placeAfter = event.clientY > rect.top + rect.height / 2;
                reorderCourseEventsItems(draggedCourseEventIndex, itemIndex, placeAfter);
                draggedCourseEventIndex = null;
                clearCourseEventsDropMarkers();
            });

            const dragHandle = document.createElement('button');
            dragHandle.type = 'button';
            dragHandle.className = 'classified-drag-handle';
            dragHandle.textContent = 'Arrastar';
            dragHandle.title = 'Arraste para reordenar';
            dragHandle.draggable = true;

            dragHandle.addEventListener('dragstart', (event) => {
                draggedCourseEventIndex = itemIndex;
                card.classList.add('dragging');

                if (event.dataTransfer) {
                    event.dataTransfer.effectAllowed = 'move';
                    event.dataTransfer.setData('text/plain', String(itemIndex));
                }
            });

            dragHandle.addEventListener('dragend', () => {
                draggedCourseEventIndex = null;
                clearCourseEventsDropMarkers();
            });

            const courseNameInput = document.createElement('input');
            courseNameInput.type = 'text';
            courseNameInput.placeholder = 'Nome do curso/evento';
            courseNameInput.value = item.courseName || '';
            courseNameInput.className = 'section-field';

            const courseLinkInput = document.createElement('input');
            courseLinkInput.type = 'text';
            courseLinkInput.placeholder = 'Link do curso/evento';
            courseLinkInput.value = item.courseLink || '';
            courseLinkInput.className = 'section-field';

            const enrollmentInput = document.createElement('input');
            enrollmentInput.type = 'text';
            enrollmentInput.placeholder = 'Inscrições';
            enrollmentInput.value = item.enrollment || '';
            enrollmentInput.className = 'section-field';

            const audienceInput = document.createElement('input');
            audienceInput.type = 'text';
            audienceInput.placeholder = 'Público-alvo';
            audienceInput.value = item.audience || '';
            audienceInput.className = 'section-field';

            const realizationInput = document.createElement('input');
            realizationInput.type = 'text';
            realizationInput.placeholder = 'Realização';
            realizationInput.value = item.realization || '';
            realizationInput.className = 'section-field';

            const removeButton = document.createElement('button');
            removeButton.type = 'button';
            removeButton.className = 'remove-item-button';
            removeButton.textContent = 'Remover curso';

            function syncItem() {
                const sectionState = newsletterState.sections[sectionIndex];
                if (!sectionState || !Array.isArray(sectionState.courseEventsItems) || !sectionState.courseEventsItems[itemIndex]) {
                    return;
                }

                sectionState.courseEventsItems[itemIndex] = {
                    courseName: courseNameInput.value.trim(),
                    courseLink: courseLinkInput.value.trim(),
                    enrollment: enrollmentInput.value.trim(),
                    audience: audienceInput.value.trim(),
                    realization: realizationInput.value.trim()
                };
                buildPreview();
            }

            courseNameInput.addEventListener('input', syncItem);
            courseLinkInput.addEventListener('input', syncItem);
            enrollmentInput.addEventListener('input', syncItem);
            audienceInput.addEventListener('input', syncItem);
            realizationInput.addEventListener('input', syncItem);
            removeButton.addEventListener('click', () => {
                const sectionState = newsletterState.sections[sectionIndex];
                sectionState.courseEventsItems.splice(itemIndex, 1);
                renderCourseEventsItems();
                buildPreview();
            });

            topRow.appendChild(dragHandle);
            topRow.appendChild(courseNameInput);

            card.appendChild(topRow);
            card.appendChild(courseLinkInput);
            card.appendChild(enrollmentInput);
            card.appendChild(audienceInput);
            card.appendChild(realizationInput);
            card.appendChild(removeButton);
            list.appendChild(card);
        });
    }

    addButton.addEventListener('click', () => {
        const items = ensureCourseEventsItems();
        items.push({
            courseName: '',
            courseLink: '',
            enrollment: '',
            audience: '',
            realization: ''
        });
        renderCourseEventsItems();
        buildPreview();
    });

    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) {
            closeModal();
        }
    });

    const onKeyDown = (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    };
    document.addEventListener('keydown', onKeyDown);

    renderCourseEventsItems();
}

function findAnchorForRange(editorBody, range) {
    if (!range) {
        return null;
    }

    const startNode = range.startContainer.nodeType === Node.TEXT_NODE
        ? range.startContainer.parentElement
        : range.startContainer;
    const endNode = range.endContainer.nodeType === Node.TEXT_NODE
        ? range.endContainer.parentElement
        : range.endContainer;

    const startAnchor = startNode && startNode.closest ? startNode.closest('a') : null;
    const endAnchor = endNode && endNode.closest ? endNode.closest('a') : null;

    if (startAnchor && editorBody.contains(startAnchor)) {
        return startAnchor;
    }

    if (endAnchor && editorBody.contains(endAnchor)) {
        return endAnchor;
    }

    return null;
}

function applyLinkFromModal() {
    if (!linkModalState) {
        return;
    }

    const {
        editorBody,
        range,
        onContentChange,
        displayTextInput,
        linkTypeSelect,
        selectedAnchor,
        urlInput
    } = linkModalState;

    const displayText = (displayTextInput.value || '').trim();
    const selectedType = linkTypeSelect.value;
    const rawUrl = (urlInput.value || '').trim();

    if (!displayText) {
        alert('Informe o texto do link.');
        return;
    }

    editorBody.focus();

    const selection = window.getSelection();
    if (!selection || !range) {
        closeLinkModal();
        return;
    }

    selection.removeAllRanges();
    selection.addRange(range);

    if (!rawUrl) {
        if (selectedAnchor && editorBody.contains(selectedAnchor)) {
            const textNode = document.createTextNode(displayText);
            selectedAnchor.replaceWith(textNode);

            const caretRange = document.createRange();
            caretRange.setStartAfter(textNode);
            caretRange.collapse(true);
            selection.removeAllRanges();
            selection.addRange(caretRange);

            if (typeof onContentChange === 'function') {
                onContentChange();
            }
            closeLinkModal();
            return;
        }

        alert('Informe a URL do link.');
        return;
    }

    let href = rawUrl;
    if (selectedType === 'email') {
        href = rawUrl.startsWith('mailto:') ? rawUrl : `mailto:${rawUrl}`;
    } else if (!/^https?:\/\//i.test(rawUrl)) {
        alert('Informe a URL completa com http:// ou https://.');
        return;
    }

    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = displayText;

    range.deleteContents();
    range.insertNode(anchor);

    const caretRange = document.createRange();
    caretRange.setStartAfter(anchor);
    caretRange.collapse(true);
    selection.removeAllRanges();
    selection.addRange(caretRange);

    if (typeof onContentChange === 'function') {
        onContentChange();
    }

    closeLinkModal();
}

function openLinkModal(editorBody, onContentChange) {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
        alert('Selecione uma palavra ou trecho para inserir o link.');
        return;
    }

    const selectedRange = selection.getRangeAt(0);
    if (!editorBody.contains(selectedRange.commonAncestorContainer)) {
        alert('Selecione um texto dentro do conteúdo do assunto.');
        return;
    }

    const selectedAnchor = findAnchorForRange(editorBody, selectedRange);

    closeLinkModal();

    const overlay = document.createElement('div');
    overlay.className = 'link-modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'link-modal';

    const header = document.createElement('div');
    header.className = 'link-modal-header';
    header.innerHTML = '<strong>Inserir link</strong>';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'link-modal-close';
    closeBtn.textContent = 'x';
    closeBtn.addEventListener('click', closeLinkModal);
    header.appendChild(closeBtn);
    modal.appendChild(header);

    const body = document.createElement('div');
    body.className = 'link-modal-body';

    const displayTextLabel = document.createElement('label');
    displayTextLabel.textContent = 'Exibir Texto';
    const displayTextInput = document.createElement('input');
    displayTextInput.type = 'text';
    displayTextInput.value = selectedAnchor
        ? (selectedAnchor.textContent || '').trim()
        : selection.toString().trim();

    const linkTypeLabel = document.createElement('label');
    linkTypeLabel.textContent = 'Tipo de hiperlink';
    const linkTypeSelect = document.createElement('select');
    linkTypeSelect.innerHTML = '<option value="url">URL</option><option value="email">E-mail</option>';

    const urlWrap = document.createElement('div');
    const urlLabel = document.createElement('label');
    urlLabel.textContent = 'URL';
    const urlInput = document.createElement('input');
    urlInput.type = 'text';
    urlInput.placeholder = 'https://www.exemplo.com.br';

    if (selectedAnchor) {
        const href = (selectedAnchor.getAttribute('href') || '').trim();
        if (href.toLowerCase().startsWith('mailto:')) {
            linkTypeSelect.value = 'email';
            urlInput.value = href.slice(7);
            urlInput.placeholder = 'nome@dominio.com';
        } else {
            linkTypeSelect.value = 'url';
            urlInput.value = href;
        }
    }

    urlWrap.appendChild(urlLabel);
    urlWrap.appendChild(urlInput);

    body.appendChild(displayTextLabel);
    body.appendChild(displayTextInput);
    body.appendChild(linkTypeLabel);
    body.appendChild(linkTypeSelect);
    body.appendChild(urlWrap);
    modal.appendChild(body);

    const footer = document.createElement('div');
    footer.className = 'link-modal-footer';

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'secondary';
    cancelBtn.textContent = 'Cancelar';
    cancelBtn.addEventListener('click', closeLinkModal);

    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'primary';
    okBtn.textContent = 'OK';
    okBtn.addEventListener('click', applyLinkFromModal);

    footer.appendChild(cancelBtn);
    footer.appendChild(okBtn);
    modal.appendChild(footer);

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) {
            closeLinkModal();
        }
    });

    const onKeyDown = (event) => {
        if (event.key === 'Escape') {
            closeLinkModal();
        }
    };
    document.addEventListener('keydown', onKeyDown);

    linkTypeSelect.addEventListener('change', () => {
        const isEmail = linkTypeSelect.value === 'email';
        if (isEmail) {
            urlInput.placeholder = 'nome@dominio.com';
        } else {
            urlInput.placeholder = 'https://www.exemplo.com.br';
        }
    });

    linkModalState = {
        overlay,
        editorBody,
        range: selectedRange.cloneRange(),
        onContentChange,
        displayTextInput,
        linkTypeSelect,
        selectedAnchor,
        urlInput,
        onKeyDown
    };

    displayTextInput.focus();
    displayTextInput.select();
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function getToolbarIconMarkup(command) {
    switch (command) {
        case 'FS_MINUS':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 18 8.2 6l4.7 12"/><path d="M5.2 13h5.9"/><path d="M14.5 12h6"/></svg>';
        case 'FS_PLUS':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 18 8.2 6l4.7 12"/><path d="M5.2 13h5.9"/><path d="M17.5 9v6"/><path d="M14.5 12h6"/></svg>';
        case 'OL':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6h10"/><path d="M10 12h10"/><path d="M10 18h10"/><path d="M4 6h2"/><path d="M4 12h2"/><path d="M4 18h2"/></svg>';
        case 'UL':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6h10"/><path d="M10 12h10"/><path d="M10 18h10"/><circle cx="5" cy="6" r="1.2"/><circle cx="5" cy="12" r="1.2"/><circle cx="5" cy="18" r="1.2"/></svg>';
        case 'AL':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16"/><path d="M4 10h11"/><path d="M4 14h16"/><path d="M4 18h11"/></svg>';
        case 'AC':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16"/><path d="M7 10h10"/><path d="M4 14h16"/><path d="M7 18h10"/></svg>';
        case 'AR':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16"/><path d="M9 10h11"/><path d="M4 14h16"/><path d="M9 18h11"/></svg>';
        case 'AJ':
            return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16"/><path d="M4 10h16"/><path d="M4 14h16"/><path d="M4 18h16"/></svg>';
        default:
            return null;
    }
}

function isDefaultEditorPlaceholderContent(rawHtml) {
    const container = document.createElement('div');
    container.innerHTML = rawHtml || '';
    const normalizedText = (container.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();

    return normalizedText === 'digite o conteúdo da sessão aqui...'
        || normalizedText === 'digite o conteúdo do assunto aqui...';
}

function buildEditorImageBlock(imageUrl) {
    const imageBlock = document.createElement('div');
    imageBlock.className = 'editor-image-block align-center';
    imageBlock.contentEditable = 'false';

    const image = document.createElement('img');
    image.src = imageUrl;
    image.alt = 'Imagem do assunto';
    image.loading = 'lazy';
    image.draggable = false;

    imageBlock.appendChild(image);
    return imageBlock;
}

function clearSelectedImage(sectionBody) {
    sectionBody.querySelectorAll('.editor-image-block.is-selected').forEach((block) => {
        block.classList.remove('is-selected');
    });
}

function selectImageBlock(sectionBody, imageBlock) {
    clearSelectedImage(sectionBody);
    if (imageBlock) {
        imageBlock.classList.add('is-selected');
    }
}

function getSelectedImageBlock(sectionBody) {
    return sectionBody.querySelector('.editor-image-block.is-selected');
}

function removeSelectedImageBlock(sectionBody) {
    const imageBlock = getSelectedImageBlock(sectionBody);
    if (!imageBlock) {
        return false;
    }

    imageBlock.remove();
    clearSelectedImage(sectionBody);
    return true;
}

function applyImageAlignment(sectionBody, align) {
    const imageBlock = getSelectedImageBlock(sectionBody);
    if (!imageBlock) {
        alert('Selecione uma imagem para reposicionar.');
        return false;
    }

    imageBlock.classList.remove('align-left', 'align-center', 'align-right');
    imageBlock.classList.add(`align-${align}`);
    return true;
}

function resizeSelectedImage(sectionBody, deltaPercent) {
    const imageBlock = getSelectedImageBlock(sectionBody);
    if (!imageBlock) {
        alert('Selecione uma imagem para redimensionar.');
        return false;
    }

    const currentWidth = imageBlock.offsetWidth || 320;
    const nextWidth = clamp(Math.round(currentWidth * (1 + deltaPercent)), 140, 900);
    imageBlock.style.width = `${nextWidth}px`;
    return true;
}

function sanitizePastedHtml(rawHtml) {
    const sourceHtml = String(rawHtml || '');
    if (!sourceHtml.trim()) {
        return '';
    }

    let sanitizedInput = sourceHtml
        .replace(/<!--\[if[\s\S]*?<!\[endif\]-->/gi, '')
        .replace(/<\/?(?:xml|w:[^>\s/]+|o:[^>\s/]+|m:[^>\s/]+|v:[^>\s/]+|st1:[^>\s/]+)[^>]*>/gi, '');

    const container = document.createElement('div');
    container.innerHTML = sanitizedInput;

    const allowedTags = new Set(['P', 'BR', 'UL', 'OL', 'LI', 'B', 'STRONG', 'I', 'EM', 'U', 'A', 'IMG', 'DIV', 'SPAN']);
    const removableTags = new Set(['STYLE', 'SCRIPT', 'META', 'LINK', 'XML', 'IFRAME', 'OBJECT']);

    const commentsToRemove = [];
    const commentWalker = document.createTreeWalker(container, NodeFilter.SHOW_COMMENT);
    while (commentWalker.nextNode()) {
        commentsToRemove.push(commentWalker.currentNode);
    }
    commentsToRemove.forEach((commentNode) => commentNode.remove());

    const elements = Array.from(container.querySelectorAll('*'));
    elements.forEach((element) => {
        const tagName = element.tagName;

        if (removableTags.has(tagName)) {
            element.remove();
            return;
        }

        if (!allowedTags.has(tagName)) {
            const parent = element.parentNode;
            if (!parent) {
                return;
            }

            while (element.firstChild) {
                parent.insertBefore(element.firstChild, element);
            }
            parent.removeChild(element);
            return;
        }

        Array.from(element.attributes).forEach((attr) => {
            const name = attr.name.toLowerCase();
            const value = attr.value || '';

            const isEventHandler = name.startsWith('on');
            const isOfficeAttr = name.startsWith('mso-') || name.startsWith('xmlns') || name.includes(':');
            const isVisualNoise = ['class', 'style', 'lang', 'align', 'valign'].includes(name);

            if (isEventHandler || isOfficeAttr || isVisualNoise) {
                element.removeAttribute(attr.name);
                return;
            }

            if (tagName === 'A' && name === 'href') {
                const href = value.trim();
                const isSafeHref = /^(https?:|mailto:|tel:|#)/i.test(href);
                if (!isSafeHref) {
                    element.removeAttribute('href');
                }
                return;
            }

            if (tagName === 'IMG' && name === 'src') {
                const src = value.trim();
                const isSafeSrc = /^(https?:|data:image\/)/i.test(src);
                if (!isSafeSrc) {
                    element.remove();
                }
                return;
            }

            const allowedAttrs = {
                A: new Set(['href', 'target', 'rel', 'title']),
                IMG: new Set(['src', 'alt', 'title'])
            };

            if (!allowedAttrs[tagName] || !allowedAttrs[tagName].has(name)) {
                element.removeAttribute(attr.name);
            }
        });
    });

    return container.innerHTML.trim();
}

function insertHtmlAtCursor(html) {
    const safeHtml = String(html || '');
    if (!safeHtml) {
        return;
    }

    if (document.queryCommandSupported && document.queryCommandSupported('insertHTML')) {
        document.execCommand('insertHTML', false, safeHtml);
        return;
    }

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
        return;
    }

    const range = selection.getRangeAt(0);
    range.deleteContents();

    const temp = document.createElement('div');
    temp.innerHTML = safeHtml;
    const fragment = document.createDocumentFragment();
    let node;
    while ((node = temp.firstChild)) {
        fragment.appendChild(node);
    }

    range.insertNode(fragment);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
}

function handleEditorPaste(event, sectionBody, onContentChange) {
    const clipboardData = event.clipboardData || window.clipboardData;
    if (!clipboardData) {
        return;
    }

    event.preventDefault();

    const pastedHtml = clipboardData.getData('text/html');
    const pastedText = clipboardData.getData('text/plain');

    let outputHtml = sanitizePastedHtml(pastedHtml);
    if (!outputHtml) {
        outputHtml = escapeHtml(String(pastedText || '')).replace(/\n/g, '<br>');
    }

    insertHtmlAtCursor(outputHtml);
    ensureEditorImageBehaviors(sectionBody, onContentChange);
    onContentChange();
}

function ensureEditorImageBehaviors(sectionBody, onContentChange) {
    sectionBody.querySelectorAll('img').forEach((image) => {
        if (image.closest('.editor-image-block')) {
            return;
        }

        const imageBlock = buildEditorImageBlock(image.getAttribute('src') || '');
        imageBlock.style.width = `${Math.max(220, Math.min(680, image.clientWidth || 380))}px`;
        image.replaceWith(imageBlock);
    });

    sectionBody.querySelectorAll('.editor-image-block').forEach((imageBlock) => {
        if (imageBlock.dataset.behaviorBound === 'true') {
            return;
        }

        imageBlock.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            selectImageBlock(sectionBody, imageBlock);
        });
        imageBlock.dataset.behaviorBound = 'true';
    });

    if (sectionBody.dataset.imageHandlersBound !== 'true') {
        sectionBody.addEventListener('click', (event) => {
            if (!event.target.closest('.editor-image-block')) {
                clearSelectedImage(sectionBody);
            }
        });

        sectionBody.addEventListener('keydown', (event) => {
            if (!['Backspace', 'Delete'].includes(event.key)) {
                return;
            }

            const imageBlock = getSelectedImageBlock(sectionBody);
            if (!imageBlock) {
                return;
            }

            event.preventDefault();
            event.stopPropagation();

            if (removeSelectedImageBlock(sectionBody)) {
                onContentChange();
            }
        });

        // Sync after manual resize using the native CSS resize handle.
        sectionBody.addEventListener('mouseup', () => {
            if (sectionBody.isConnected) {
                onContentChange();
            }
        });

        sectionBody.dataset.imageHandlersBound = 'true';
    }
}

function createSection(index, sectionData = {}, isExpanded = false) {
    const normalizedSectionData = {
        ...sectionData,
        items: Array.isArray(sectionData.items)
            ? sectionData.items
            : [{
                title: '',
                content: '<p>Digite o conteúdo do assunto aqui...</p>',
                imageUrl: '',
                linkUrl: '',
                isColumn: false,
                hideColumnDivider: false
            }]
    };

    if (normalizedSectionData.badge) {
        addCategory(normalizedSectionData.badge);
    }

    const sectionCard = document.createElement('div');
    sectionCard.className = 'section-card accordion-item';
    sectionCard.dataset.sectionIndex = String(index);

    sectionCard.addEventListener('dragover', (event) => {
        if (draggedSectionIndex === null || draggedSectionIndex === index) {
            return;
        }

        event.preventDefault();
        sectionCard.classList.add('drop-target');

        if (event.dataTransfer) {
            event.dataTransfer.dropEffect = 'move';
        }
    });

    sectionCard.addEventListener('dragleave', () => {
        sectionCard.classList.remove('drop-target');
    });

    sectionCard.addEventListener('drop', (event) => {
        event.preventDefault();
        sectionCard.classList.remove('drop-target');

        if (draggedSectionIndex === null || draggedSectionIndex === index) {
            return;
        }

        reorderSections(draggedSectionIndex, index);
    });

    const sectionToggle = document.createElement('button');
    sectionToggle.type = 'button';
    sectionToggle.className = 'accordion-toggle';
    sectionToggle.setAttribute('aria-expanded', String(isExpanded));
    sectionToggle.draggable = true;

    sectionToggle.addEventListener('dragstart', (event) => {
        draggedSectionIndex = index;
        sectionCard.classList.add('dragging');

        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('text/plain', String(index));
        }
    });

    sectionToggle.addEventListener('dragend', () => {
        draggedSectionIndex = null;
        sectionCard.classList.remove('dragging');
        document.querySelectorAll('.section-card.drop-target').forEach((card) => {
            card.classList.remove('drop-target');
        });
    });

    const sectionLabel = document.createElement('span');
    sectionLabel.textContent = normalizedSectionData.badge || `Seção ${index + 1}`;
    sectionLabel.className = 'accordion-title-text';

    const sectionIcon = document.createElement('span');
    sectionIcon.className = 'accordion-icon';
    sectionIcon.textContent = '▾';

    sectionToggle.appendChild(sectionLabel);
    sectionToggle.appendChild(sectionIcon);
    sectionCard.appendChild(sectionToggle);

    if (isExpanded) {
        sectionCard.classList.add('expanded');
    }

    const sectionContent = document.createElement('div');
    sectionContent.className = 'accordion-content';

    applySectionAccordionTheme(sectionCard, normalizedSectionData.badge || '');

    const sectionHeaderRow = document.createElement('div');
    sectionHeaderRow.className = 'section-header-row';

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remover';
    removeButton.type = 'button';
    removeButton.className = 'remove-section-button';
    removeButton.addEventListener('click', () => {
        newsletterState.sections.splice(index, 1);
        renderSections();
        buildPreview();
    });
    sectionHeaderRow.appendChild(removeButton);

    const classifiedButton = document.createElement('button');
    classifiedButton.type = 'button';
    classifiedButton.textContent = 'CLASSIFICADOS';
    classifiedButton.className = 'secondary classified-open-button';
    classifiedButton.addEventListener('click', () => {
        openClassifiedItemsModal(index);
    });
    sectionHeaderRow.appendChild(classifiedButton);

    const courseEventsButton = document.createElement('button');
    courseEventsButton.type = 'button';
    courseEventsButton.textContent = 'CURSOS E EVENTOS';
    courseEventsButton.className = 'secondary classified-open-button';
    courseEventsButton.addEventListener('click', () => {
        openCourseEventsModal(index);
    });
    sectionHeaderRow.appendChild(courseEventsButton);
    sectionContent.appendChild(sectionHeaderRow);

    const categoryField = document.createElement('div');
    categoryField.className = 'field-row section-category-row';

    const categoryLabel = document.createElement('label');
    categoryLabel.textContent = 'Categoria';
    categoryField.appendChild(categoryLabel);

    const categoryControls = document.createElement('div');
    categoryControls.className = 'section-category-controls';

    const sectionBadge = document.createElement('select');
    sectionBadge.className = 'section-field section-category-select';
    populateCategorySelect(sectionBadge, normalizedSectionData.badge || '');
    categoryControls.appendChild(sectionBadge);

    const categoryInput = document.createElement('input');
    categoryInput.type = 'text';
    categoryInput.placeholder = 'Nova categoria';
    categoryInput.className = 'section-field section-category-new';
    categoryControls.appendChild(categoryInput);

    const addCategoryButton = document.createElement('button');
    addCategoryButton.type = 'button';
    addCategoryButton.textContent = 'Adicionar';
    addCategoryButton.className = 'secondary add-category-button';
    addCategoryButton.addEventListener('click', () => {
        const newCategory = addCategory(categoryInput.value);
        if (newCategory) {
            populateCategorySelect(sectionBadge, newCategory);
            const section = newsletterState.sections[index] || { items: [] };
            section.badge = newCategory;
            newsletterState.sections[index] = section;
            sectionLabel.textContent = section.badge || `Seção ${index + 1}`;
            applySectionAccordionTheme(sectionCard, section.badge);
            categoryInput.value = '';
            saveCategories();
            buildPreview();
        }
    });
    categoryControls.appendChild(addCategoryButton);

    categoryField.appendChild(categoryControls);
    sectionContent.appendChild(categoryField);

    const itemsContainer = document.createElement('div');
    itemsContainer.className = 'section-items-container';
    sectionContent.appendChild(itemsContainer);

    const classifiedHint = document.createElement('p');
    classifiedHint.className = 'classified-editor-hint';
    classifiedHint.textContent = 'Use o botão CLASSIFICADOS para cadastrar produto, link do produto e imagem.';
    sectionContent.appendChild(classifiedHint);

    const courseEventsHint = document.createElement('p');
    courseEventsHint.className = 'classified-editor-hint';
    courseEventsHint.textContent = 'Use o botão CURSOS E EVENTOS para cadastrar nome, link, inscrições, público-alvo e realização.';
    sectionContent.appendChild(courseEventsHint);

    const addItemButton = document.createElement('button');
    addItemButton.type = 'button';
    addItemButton.textContent = 'Adicionar assunto';
    addItemButton.className = 'secondary add-item-button';
    addItemButton.addEventListener('click', () => {
        const section = newsletterState.sections[index] || { items: [] };
        section.items = section.items || [];
        section.items.push({
            title: '',
            content: '<p>Digite o conteúdo do assunto aqui...</p>',
            imageUrl: '',
            linkUrl: '',
            isColumn: false,
            hideColumnDivider: false
        });
        newsletterState.sections[index] = section;
        renderSections([index]);
        buildPreview();
    });
    sectionContent.appendChild(addItemButton);

    function createItemRow(itemIndex, itemData) {
        const itemCard = document.createElement('div');
        itemCard.className = 'section-item-card';
        itemCard.dataset.itemIndex = String(itemIndex);

        itemCard.addEventListener('dragover', (event) => {
            if (!draggedItemState || draggedItemState.sectionIndex !== index || draggedItemState.itemIndex === itemIndex) {
                return;
            }

            event.preventDefault();
            if (event.dataTransfer) {
                event.dataTransfer.dropEffect = 'move';
            }

            const rect = itemCard.getBoundingClientRect();
            const shouldPlaceAfter = event.clientY > rect.top + rect.height / 2;
            itemCard.classList.toggle('drop-before', !shouldPlaceAfter);
            itemCard.classList.toggle('drop-after', shouldPlaceAfter);
        });

        itemCard.addEventListener('dragleave', () => {
            itemCard.classList.remove('drop-before', 'drop-after');
        });

        itemCard.addEventListener('drop', (event) => {
            if (!draggedItemState || draggedItemState.sectionIndex !== index || draggedItemState.itemIndex === itemIndex) {
                return;
            }

            event.preventDefault();

            const rect = itemCard.getBoundingClientRect();
            const shouldPlaceAfter = event.clientY > rect.top + rect.height / 2;
            reorderSectionItems(index, draggedItemState.itemIndex, itemIndex, shouldPlaceAfter);
        });

        const itemHeader = document.createElement('div');
        itemHeader.className = 'section-item-header';

        const dragItemHandle = document.createElement('button');
        dragItemHandle.type = 'button';
        dragItemHandle.textContent = 'Arrastar';
        dragItemHandle.className = 'drag-item-handle';
        dragItemHandle.draggable = true;
        dragItemHandle.title = 'Arraste para reordenar o assunto';
        dragItemHandle.addEventListener('dragstart', (event) => {
            draggedItemState = { sectionIndex: index, itemIndex };
            itemCard.classList.add('dragging');

            if (event.dataTransfer) {
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', `${index}:${itemIndex}`);
            }
        });
        dragItemHandle.addEventListener('dragend', () => {
            draggedItemState = null;
            itemCard.classList.remove('dragging');
            itemsContainer.querySelectorAll('.section-item-card').forEach((card) => {
                card.classList.remove('drop-before', 'drop-after');
            });
        });
        itemHeader.appendChild(dragItemHandle);

        const itemTitle = document.createElement('input');
        itemTitle.type = 'text';
        itemTitle.placeholder = 'Título do assunto';
        itemTitle.value = itemData.title || '';
        itemTitle.className = 'section-field section-item-title';
        itemHeader.appendChild(itemTitle);

        const itemLinkUrl = document.createElement('input');
        itemLinkUrl.type = 'text';
        itemLinkUrl.placeholder = 'Link do título (opcional)';
        itemLinkUrl.value = itemData.linkUrl || '';
        itemLinkUrl.className = 'section-field section-item-link-url';
        itemHeader.appendChild(itemLinkUrl);

        const itemLayoutOptions = document.createElement('div');
        itemLayoutOptions.className = 'item-layout-options';

        const itemColumnToggleLabel = document.createElement('label');
        itemColumnToggleLabel.className = 'item-column-toggle';
        const itemColumnToggle = document.createElement('input');
        itemColumnToggle.type = 'checkbox';
        itemColumnToggle.checked = Boolean(itemData.isColumn);
        itemColumnToggleLabel.appendChild(itemColumnToggle);
        itemColumnToggleLabel.appendChild(document.createTextNode(' Exibir em coluna (metade)'));
        itemLayoutOptions.appendChild(itemColumnToggleLabel);

        const itemHideDividerToggleLabel = document.createElement('label');
        itemHideDividerToggleLabel.className = 'item-column-toggle';
        const itemHideDividerToggle = document.createElement('input');
        itemHideDividerToggle.type = 'checkbox';
        itemHideDividerToggle.checked = Boolean(itemData.hideColumnDivider);
        itemHideDividerToggleLabel.appendChild(itemHideDividerToggle);
        itemHideDividerToggleLabel.appendChild(document.createTextNode(' Sem linha divisoria'));
        itemLayoutOptions.appendChild(itemHideDividerToggleLabel);

        itemHeader.appendChild(itemLayoutOptions);

        const removeItemButton = document.createElement('button');
        removeItemButton.type = 'button';
        removeItemButton.textContent = 'Remover assunto';
        removeItemButton.className = 'remove-item-button';
        removeItemButton.addEventListener('click', () => {
            const section = newsletterState.sections[index] || { items: [] };
            section.items = section.items || [];
            section.items = section.items.filter((_, currentIndex) => currentIndex !== itemIndex);
            newsletterState.sections[index] = section;
            renderSections([index]);
            buildPreview();
        });
        itemHeader.appendChild(removeItemButton);

        itemCard.appendChild(itemHeader);

        const legacyImageUrl = itemData.imageUrl || '';

        const itemToolbar = document.createElement('div');
        itemToolbar.className = 'editor-toolbar';

        const toolbarButtons = [
            { label: 'B', title: 'Negrito', command: 'B' },
            { label: 'I', title: 'Italico', command: 'I' },
            { label: 'U', title: 'Sublinhado', command: 'U' },
            { label: 'A-', title: 'Diminuir fonte', command: 'FS_MINUS' },
            { label: 'A+', title: 'Aumentar fonte', command: 'FS_PLUS' },
            { label: '1.', title: 'Lista numerada', command: 'OL' },
            { label: '•', title: 'Lista sem numeros', command: 'UL' },
            { label: 'E', title: 'Alinhar a esquerda', command: 'AL' },
            { label: 'C', title: 'Centralizar', command: 'AC' },
            { label: 'D', title: 'Alinhar a direita', command: 'AR' },
            { label: 'J', title: 'Justificar', command: 'AJ' }
        ];

        const itemBody = document.createElement('div');
        itemBody.className = 'section-body section-item-body';
        itemBody.contentEditable = 'true';
        itemBody.dataset.sectionIndex = index;
        itemBody.dataset.itemIndex = itemIndex;
        itemBody.innerHTML = itemData.content ?? '<p>Digite o conteúdo do assunto aqui...</p>';
        ensureEditorImageBehaviors(itemBody, updateItem);

        toolbarButtons.forEach(({ label, title, command }) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.title = title;
            button.setAttribute('aria-label', title);

            const iconMarkup = getToolbarIconMarkup(command);
            if (iconMarkup) {
                button.classList.add('toolbar-icon-button');
                button.innerHTML = iconMarkup;
            } else {
                button.textContent = label;
            }

            // Keep text selection in the editor when toolbar buttons are clicked.
            button.addEventListener('mousedown', (event) => {
                event.preventDefault();
            });

            button.addEventListener('click', () => {
                applyFormat(itemBody, command);
                updateItem();
            });
            itemToolbar.appendChild(button);
        });

        const linkButton = document.createElement('button');
        linkButton.type = 'button';
        linkButton.textContent = 'Link';
        linkButton.title = 'Inserir link';
        linkButton.addEventListener('click', () => {
            openLinkModal(itemBody, updateItem);
        });
        itemToolbar.appendChild(linkButton);

        const imageButton = document.createElement('button');
        imageButton.type = 'button';
        imageButton.textContent = 'Imagem';
        imageButton.title = 'Inserir imagem por URL';
        imageButton.addEventListener('click', () => {
            if (insertImageFromUrl(itemBody)) {
                ensureEditorImageBehaviors(itemBody, updateItem);
                updateItem();
            }
        });
        itemToolbar.appendChild(imageButton);

        const imageAlignLeftButton = document.createElement('button');
        imageAlignLeftButton.type = 'button';
        imageAlignLeftButton.textContent = 'Img Esq';
        imageAlignLeftButton.title = 'Alinhar imagem a esquerda';
        imageAlignLeftButton.addEventListener('click', () => {
            if (applyImageAlignment(itemBody, 'left')) {
                updateItem();
            }
        });
        itemToolbar.appendChild(imageAlignLeftButton);

        const imageAlignCenterButton = document.createElement('button');
        imageAlignCenterButton.type = 'button';
        imageAlignCenterButton.textContent = 'Img Centro';
        imageAlignCenterButton.title = 'Alinhar imagem ao centro';
        imageAlignCenterButton.addEventListener('click', () => {
            if (applyImageAlignment(itemBody, 'center')) {
                updateItem();
            }
        });
        itemToolbar.appendChild(imageAlignCenterButton);

        const imageAlignRightButton = document.createElement('button');
        imageAlignRightButton.type = 'button';
        imageAlignRightButton.textContent = 'Img Dir';
        imageAlignRightButton.title = 'Alinhar imagem a direita';
        imageAlignRightButton.addEventListener('click', () => {
            if (applyImageAlignment(itemBody, 'right')) {
                updateItem();
            }
        });
        itemToolbar.appendChild(imageAlignRightButton);

        const imageSmallerButton = document.createElement('button');
        imageSmallerButton.type = 'button';
        imageSmallerButton.textContent = 'Img -';
        imageSmallerButton.title = 'Diminuir imagem';
        imageSmallerButton.addEventListener('click', () => {
            if (resizeSelectedImage(itemBody, -0.12)) {
                updateItem();
            }
        });
        itemToolbar.appendChild(imageSmallerButton);

        const imageLargerButton = document.createElement('button');
        imageLargerButton.type = 'button';
        imageLargerButton.textContent = 'Img +';
        imageLargerButton.title = 'Aumentar imagem';
        imageLargerButton.addEventListener('click', () => {
            if (resizeSelectedImage(itemBody, 0.12)) {
                updateItem();
            }
        });
        itemToolbar.appendChild(imageLargerButton);

        itemCard.appendChild(itemToolbar);
        itemCard.appendChild(itemBody);

        function updateItem() {
            if (!itemCard.isConnected) {
                return;
            }

            const section = newsletterState.sections[index] || { items: [] };
            section.items = section.items || [];

            if (itemIndex < 0 || itemIndex >= section.items.length) {
                return;
            }

            section.items[itemIndex] = {
                title: itemTitle.value,
                content: itemBody.innerHTML,
                imageUrl: legacyImageUrl,
                linkUrl: itemLinkUrl.value,
                isColumn: itemColumnToggle.checked,
                hideColumnDivider: itemHideDividerToggle.checked
            };
            newsletterState.sections[index] = section;
            sectionLabel.textContent = section.badge || `Seção ${index + 1}`;
            buildPreview();
        }

        function clearDefaultEditorPlaceholder() {
            if (!isDefaultEditorPlaceholderContent(itemBody.innerHTML)) {
                return;
            }

            itemBody.innerHTML = '';
            updateItem();
        }

        itemTitle.addEventListener('input', updateItem);
        itemLinkUrl.addEventListener('input', updateItem);
        itemColumnToggle.addEventListener('change', updateItem);
        itemHideDividerToggle.addEventListener('change', updateItem);
        itemBody.addEventListener('focus', clearDefaultEditorPlaceholder);
        itemBody.addEventListener('click', clearDefaultEditorPlaceholder);
        itemBody.addEventListener('paste', (event) => {
            clearDefaultEditorPlaceholder();
            handleEditorPaste(event, itemBody, updateItem);
        });
        itemBody.addEventListener('input', updateItem);

        return itemCard;
    }

    function updateSection() {
        const currentSection = newsletterState.sections[index] || { items: [] };
        currentSection.title = '';
        currentSection.badge = sectionBadge.value || '';
        currentSection.items = currentSection.items || [{
            title: '',
            content: '<p>Digite o conteúdo do assunto aqui...</p>',
            imageUrl: '',
            linkUrl: '',
            isColumn: false,
            hideColumnDivider: false
        }];
        currentSection.classifiedItems = Array.isArray(currentSection.classifiedItems) ? currentSection.classifiedItems : [];
        currentSection.courseEventsItems = Array.isArray(currentSection.courseEventsItems) ? currentSection.courseEventsItems : [];
        newsletterState.sections[index] = currentSection;
        sectionLabel.textContent = currentSection.badge || `Seção ${index + 1}`;
        applySectionAccordionTheme(sectionCard, currentSection.badge);
        const isClassified = isClassifiedCategory(currentSection.badge);
        const isEjef = isEjefCategory(currentSection.badge);
        classifiedButton.hidden = !isClassified;
        classifiedHint.hidden = !isClassified;
        courseEventsButton.hidden = !isEjef;
        courseEventsHint.hidden = !isEjef;
        itemsContainer.hidden = false;
        addItemButton.hidden = false;
        buildPreview();
    }

    normalizedSectionData.items.forEach((itemData, itemIndex) => {
        itemsContainer.appendChild(createItemRow(itemIndex, itemData));
    });

    sectionBadge.addEventListener('change', updateSection);
    updateSection();
    sectionCard.appendChild(sectionContent);
    return sectionCard;
}

function applyFormat(sectionBody, command) {
    sectionBody.focus();
    switch (command) {
        case 'B':
            document.execCommand('bold');
            break;
        case 'I':
            document.execCommand('italic');
            break;
        case 'U':
            document.execCommand('underline');
            break;
        case 'FS_MINUS':
            changeSelectedTextFontSize(sectionBody, -2);
            break;
        case 'FS_PLUS':
            changeSelectedTextFontSize(sectionBody, 2);
            break;
        case 'OL':
            document.execCommand('insertOrderedList');
            break;
        case 'UL':
            document.execCommand('insertUnorderedList');
            break;
        case 'AL':
            document.execCommand('justifyLeft');
            break;
        case 'AC':
            document.execCommand('justifyCenter');
            break;
        case 'AR':
            document.execCommand('justifyRight');
            break;
        case 'AJ':
            document.execCommand('justifyFull');
            break;
    }
}

function getSelectionRangeInside(sectionBody) {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
        return null;
    }

    const range = selection.getRangeAt(0);
    if (!sectionBody.contains(range.commonAncestorContainer)) {
        return null;
    }

    return range;
}

function getCurrentSelectionFontSize(sectionBody, range) {
    const selectionNode = range.startContainer.nodeType === Node.TEXT_NODE
        ? range.startContainer.parentElement
        : range.startContainer;

    const baseElement = selectionNode && selectionNode.nodeType === Node.ELEMENT_NODE
        ? selectionNode
        : sectionBody;

    const computed = window.getComputedStyle(baseElement);
    const parsed = Number.parseFloat(computed.fontSize || '16');
    return Number.isFinite(parsed) ? parsed : 16;
}

function findClosestFontSizeSpan(node, sectionBody) {
    let current = node && node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
    while (current && current !== sectionBody) {
        if (current.nodeType === Node.ELEMENT_NODE
            && current.tagName === 'SPAN'
            && current.style
            && current.style.fontSize) {
            return current;
        }
        current = current.parentElement;
    }
    return null;
}

function hasMeaningfulAttributes(element) {
    if (!element || !element.attributes) {
        return false;
    }

    return Array.from(element.attributes).some((attribute) => {
        if (attribute.name !== 'style') {
            return true;
        }

        return Boolean((attribute.value || '').trim());
    });
}

function isEmptyFormattingSpan(span) {
    if (!span || span.tagName !== 'SPAN') {
        return false;
    }

    const text = (span.textContent || '').replace(/\u200B/g, '').trim();
    if (text) {
        return false;
    }

    return !span.querySelector('img,br,.editor-image-block');
}

function cleanupFontSizeSpans(sectionBody) {
    let updated = true;
    while (updated) {
        updated = false;

        sectionBody.querySelectorAll('span[style*="font-size"]').forEach((span) => {
            if (!span.isConnected) {
                return;
            }

            const parent = span.parentElement;
            if (!parent || parent.tagName !== 'SPAN') {
                return;
            }

            const parentFontSize = parent.style ? parent.style.fontSize : '';
            const spanFontSize = span.style ? span.style.fontSize : '';

            if (!parentFontSize || !spanFontSize || parentFontSize !== spanFontSize) {
                return;
            }

            span.style.removeProperty('font-size');
            if (!hasMeaningfulAttributes(span)) {
                while (span.firstChild) {
                    parent.insertBefore(span.firstChild, span);
                }
                span.remove();
            }

            updated = true;
        });
    }

    sectionBody.querySelectorAll('span').forEach((span) => {
        if (!span.isConnected) {
            return;
        }

        if (isEmptyFormattingSpan(span)) {
            span.remove();
            return;
        }

        if (!hasMeaningfulAttributes(span)) {
            while (span.firstChild) {
                span.parentNode.insertBefore(span.firstChild, span);
            }
            span.remove();
        }
    });
}

function changeSelectedTextFontSize(sectionBody, deltaPx) {
    const range = getSelectionRangeInside(sectionBody);
    if (!range) {
        alert('Selecione um texto para alterar o tamanho da fonte.');
        return false;
    }

    const startSpan = findClosestFontSizeSpan(range.startContainer, sectionBody);
    const endSpan = findClosestFontSizeSpan(range.endContainer, sectionBody);

    if (startSpan && endSpan && startSpan === endSpan) {
        const current = Number.parseFloat(window.getComputedStyle(startSpan).fontSize || '16');
        const next = clamp(Math.round((Number.isFinite(current) ? current : 16) + deltaPx), 10, 42);
        startSpan.style.fontSize = `${next}px`;
        cleanupFontSizeSpans(sectionBody);

        const selection = window.getSelection();
        const newRange = document.createRange();
        newRange.selectNodeContents(startSpan);
        selection.removeAllRanges();
        selection.addRange(newRange);
        return true;
    }

    const currentSize = getCurrentSelectionFontSize(sectionBody, range);
    const nextSize = clamp(Math.round(currentSize + deltaPx), 10, 42);

    const selectedContent = range.extractContents();
    const wrapper = document.createElement('span');
    wrapper.style.fontSize = `${nextSize}px`;
    wrapper.appendChild(selectedContent);

    wrapper.querySelectorAll('span[style*="font-size"]').forEach((nested) => {
        nested.style.removeProperty('font-size');
        if (!hasMeaningfulAttributes(nested)) {
            while (nested.firstChild) {
                nested.parentNode.insertBefore(nested.firstChild, nested);
            }
            nested.remove();
        }
    });

    range.insertNode(wrapper);
    cleanupFontSizeSpans(sectionBody);

    const selection = window.getSelection();
    const newRange = document.createRange();
    newRange.selectNodeContents(wrapper);
    selection.removeAllRanges();
    selection.addRange(newRange);

    return true;
}

function normalizeEditorFontTags(sectionBody) {
    const sizeToPx = {
        1: 10,
        2: 13,
        3: 16,
        4: 18,
        5: 24,
        6: 32,
        7: 48
    };

    sectionBody.querySelectorAll('font').forEach((fontElement) => {
        const span = document.createElement('span');
        const fontSize = Number(fontElement.getAttribute('size'));
        const fontColor = fontElement.getAttribute('color');
        const fontFace = fontElement.getAttribute('face');

        if (sizeToPx[fontSize]) {
            span.style.fontSize = `${sizeToPx[fontSize]}px`;
        }
        if (fontColor) {
            span.style.color = fontColor;
        }
        if (fontFace) {
            span.style.fontFamily = fontFace;
        }

        while (fontElement.firstChild) {
            span.appendChild(fontElement.firstChild);
        }

        fontElement.replaceWith(span);
    });
}

function insertImageFromUrl(sectionBody) {
    const rawImageUrl = window.prompt('Informe a URL da imagem:');
    const imageUrl = String(rawImageUrl || '').trim();

    if (!imageUrl) {
        return false;
    }

    sectionBody.focus();

    const selection = window.getSelection();
    const imageBlock = buildEditorImageBlock(imageUrl);
    imageBlock.style.width = '420px';

    if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        if (sectionBody.contains(range.commonAncestorContainer)) {
            range.deleteContents();
            range.insertNode(imageBlock);
            const caret = document.createRange();
            caret.setStartAfter(imageBlock);
            caret.collapse(true);
            selection.removeAllRanges();
            selection.addRange(caret);

            selectImageBlock(sectionBody, imageBlock);
            return true;
        }
    }

    sectionBody.appendChild(imageBlock);
    selectImageBlock(sectionBody, imageBlock);
    return true;
}

function prepareEditorContentForOutput(rawHtml) {
    const container = document.createElement('div');
    container.innerHTML = rawHtml || '';

    container.querySelectorAll('.editor-image-block').forEach((imageBlock) => {
        const image = imageBlock.querySelector('img');
        if (!image) {
            imageBlock.remove();
            return;
        }

        const outputWrap = document.createElement('div');
        outputWrap.style.margin = '14px 0';

        if (imageBlock.classList.contains('align-left')) {
            outputWrap.style.textAlign = 'left';
        } else if (imageBlock.classList.contains('align-right')) {
            outputWrap.style.textAlign = 'right';
        } else {
            outputWrap.style.textAlign = 'center';
        }

        const outputImage = image.cloneNode(true);
        outputImage.style.display = 'inline-block';
        outputImage.style.maxWidth = '100%';
        outputImage.style.height = 'auto';
        if (imageBlock.style.width) {
            outputImage.style.width = imageBlock.style.width;
        }

        outputWrap.appendChild(outputImage);
        imageBlock.replaceWith(outputWrap);
    });

    container.querySelectorAll('.editor-image-block.is-selected').forEach((element) => {
        element.classList.remove('is-selected');
    });

    return container.innerHTML;
}

function renderSections(expandedSectionIndexes = []) {
    elements.sectionsContainer.innerHTML = '';
    newsletterState.sections = newsletterState.sections || [];
    newsletterState.sections = newsletterState.sections.map(normalizeSectionData);

    if (newsletterState.sections.length === 0) {
        elements.sectionsContainer.innerHTML = '<p>Adicione uma seção para começar a criar.</p>';
        return;
    }

    const expandedIndexes = new Set(expandedSectionIndexes);

    newsletterState.sections.forEach((section, index) => {
        const sectionCard = createSection(index, section, expandedIndexes.has(index));
        elements.sectionsContainer.appendChild(sectionCard);
    });
}

function addSection() {
    newsletterState.sections.push({
        title: '',
        badge: '',
        classifiedItems: [],
        courseEventsItems: [],
        items: [{
            title: '',
            content: '<p>Digite o conteúdo da sessão aqui...</p>',
            imageUrl: '',
            linkUrl: '',
            isColumn: false,
            hideColumnDivider: false
        }]
    });
    renderSections();
    buildPreview();
}

function buildPreview() {
    const emailHtml = buildEmailHtml();
    elements.generatedHtml.value = emailHtml;
    previewFromHtml(emailHtml);
}

function buildHeaderPreview() {
    return buildEmailHeader();
}

function buildFooterPreview() {
        const footer = newsletterState.footer || {};
        return `
        <footer class="newsletter-footer" style="margin-top:18px;">
            <div style="padding:18px; border-radius:12px; text-align:center; color:#333333; font-family: Arial, Helvetica, sans-serif;">
                <div style="max-width:700px; margin:0 auto; font-size:14px; line-height:20px;">${escapeHtml(footer.text || '')}</div>
            </div>
            <div style="text-align:center; margin-top:12px;"><img src="${escapeHtml(footer.logoUrl || '')}" alt="logo" style="height:20px; display:inline-block;" /></div>
        </footer>`;
}

function buildEmailFooter() {
        const footer = newsletterState.footer || {};
        const footerText = escapeHtml(footer.text || '')
            .replace(/\bComid\b/g, '<strong>Comid</strong>')
            .replace(/\bDircom\b/g, '<strong>Dircom</strong>');
        return `<tr><td style="padding:18px 24px 8px;">
                            <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-radius:8px;">
                                <tr><td style="padding:12px 16px; font-size:14px; color:#333333; line-height:20px; text-align:center; font-family: Arial, Helvetica, sans-serif;">${footerText}</td></tr>
                            </table>
                        </td></tr>
                        <tr><td style="padding:8px 0 24px; text-align:center;"><a href="https://www.tjmg.jus.br/portal-tjmg/" target="_blank" style="display:inline-block;"><img src="${escapeHtml(footer.logoUrl || '')}" alt="logo" style="height:40px; display:block;" /></a></td></tr>`;
}

function getAccentColor(section) {
    const normalizedCategory = normalizeCategoryName(section.badge);
    if (CATEGORY_STYLES[normalizedCategory] && CATEGORY_STYLES[normalizedCategory].color) {
        return CATEGORY_STYLES[normalizedCategory].color;
    }
    if (customCategoryStyles[normalizedCategory] && customCategoryStyles[normalizedCategory].color) {
        return customCategoryStyles[normalizedCategory].color;
    }
    return '#d98341';
}

function getCategoryStyle(categoryName) {
    const normalizedCategory = normalizeCategoryName(categoryName);
    return CATEGORY_STYLES[normalizedCategory] || customCategoryStyles[normalizedCategory] || null;
}

function applyAccentColorToContentLinks(rawHtml, accentColor) {
    const container = document.createElement('div');
    container.innerHTML = rawHtml || '';

    container.querySelectorAll('a').forEach((anchor) => {
        anchor.style.color = accentColor;
        anchor.style.textDecoration = 'underline';
        anchor.style.textDecorationColor = accentColor;
        anchor.style.textDecorationThickness = '2px';
    });

    return container.innerHTML;
}

function buildClassifiedMarkup(section, accentColor, badge, includeBadge = true) {
    const items = Array.isArray(section.classifiedItems) ? section.classifiedItems.filter((item) => item && (item.product || item.productLink || item.imageUrl)) : [];

    if (!items.length) {
        if (!includeBadge) {
            return '';
        }

        return `<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom:20px; background:#ffffff; border-radius:18px; border:1px solid #f0e7e0; overflow:hidden;">
        <tr>
            <td style="padding:24px; font-family:Arial,Helvetica,sans-serif;">
                ${includeBadge ? badge : ''}
                <div style="font-size:15px; line-height:24px; color:#666666; text-align:center;">Nenhum item de classificado cadastrado.</div>
            </td>
        </tr>
    </table>`;
    }

    const rows = [];
    for (let index = 0; index < items.length; index += 3) {
        const rowItems = items.slice(index, index + 3);
        const cells = rowItems.map((item) => `
            <td valign="top" width="33.33%" bgcolor="#FFFFFF" style="padding:0 10px 16px; line-height:22px; text-align:center; font-family:Arial,Helvetica,sans-serif; color:#666666;">
                ${item.imageUrl ? `<div align="center"><img alt="${escapeHtml(item.product || 'Classificado')}" src="${escapeHtml(item.imageUrl)}" style="display:block; width:177px; max-width:100%; height:auto; margin:0 auto; border-radius:0; box-shadow:none;" /></div>` : ''}
                <div align="center" style="margin-top:8px; font-size:15px; line-height:22px; color:#666666;">
                    ${item.productLink ? `<a href="${escapeHtml(item.productLink)}" target="_blank" style="color:${accentColor}; text-decoration:underline; text-decoration-color:${accentColor}; text-decoration-thickness:1.5px;">${escapeHtml(item.product || 'Produto')}</a>` : escapeHtml(item.product || 'Produto')}
                </div>
            </td>`).join('');
        rows.push(`<tr>
            <td align="center" style="padding:0 0 4px;">
                <table border="0" cellspacing="0" cellpadding="0" style="margin:0 auto; width:auto;">
                    <tr>${cells}</tr>
                </table>
            </td>
        </tr>`);
    }

    if (!includeBadge) {
        return `<div style="padding-top:18px; margin-top:8px;">
            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                ${rows.join('')}
            </table>
        </div>`;
    }

    return `<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom:20px; background:#ffffff; border-radius:18px; border:1px solid #f0e7e0; overflow:hidden;">
        <tr>
            <td style="padding:24px; font-family:Arial,Helvetica,sans-serif;">
                ${includeBadge ? badge : ''}
                <table width="100%" border="0" cellspacing="0" cellpadding="0">
                    ${rows.join('')}
                </table>
            </td>
        </tr>
    </table>`;
}

function buildCourseEventsMarkup(section, accentColor) {
    const items = Array.isArray(section.courseEventsItems)
        ? section.courseEventsItems.filter((item) => item && (item.courseName || item.courseLink || item.enrollment || item.audience || item.realization))
        : [];

    if (!items.length) {
        return '';
    }

    const rows = items.map((item) => {
        const courseName = escapeHtml(item.courseName || 'Curso sem nome');
        const courseTitle = item.courseLink
            ? `<a href="${escapeHtml(item.courseLink)}" target="_blank" style="color:${accentColor}; text-decoration:underline; text-decoration-color:${accentColor}; text-decoration-thickness:1.5px; font-weight:700;">${courseName}</a>`
            : `<span style="color:${accentColor}; text-decoration:underline; font-weight:700;">${courseName}</span>`;

        const enrollmentLine = item.enrollment
            ? `<div style="margin:2px 0;"><span style="display:inline-block; width:18px; margin-right:6px;">&#128197;</span><strong>Inscrições:</strong> ${escapeHtml(item.enrollment)}</div>`
            : '';
        const audienceLine = item.audience
            ? `<div style="margin:2px 0;"><span style="display:inline-block; width:18px; margin-right:6px;">&#127919;</span><strong>Público-alvo:</strong> ${escapeHtml(item.audience)}</div>`
            : '';
        const realizationLine = item.realization
            ? `<div style="margin:2px 0;"><span style="display:inline-block; width:18px; margin-right:6px;">&#128467;</span><strong>Realização:</strong> ${escapeHtml(item.realization)}</div>`
            : '';

        return `<tr>
            <td style="padding:0 0 18px; font-family:Arial,Helvetica,sans-serif; font-size:16px; line-height:1.25; color:#444444;">
                <div style="margin:0 0 6px;"><span style="display:inline-block; width:18px; margin-right:6px;">&#128421;&#65039;</span>${courseTitle}</div>
                ${enrollmentLine}
                ${audienceLine}
                ${realizationLine}
            </td>
        </tr>`;
    }).join('');

    return `<div style="padding-top:10px;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0">
            ${rows}
        </table>
    </div>`;
}

function buildSectionMarkup(section) {
    const accentColor = getAccentColor(section);
    const categoryStyle = getCategoryStyle(section.badge);
    const badge = section.badge ? (categoryStyle
        ? (categoryStyle.imageSrc
            ? `<div style="width:100%; margin-bottom:18px; text-align:center;"><table border="0" cellspacing="0" cellpadding="0" role="presentation" style="margin:0 auto; border-collapse:collapse;"><tr><td valign="middle" style="padding:0 8px 0 0; line-height:0;"><img src="${escapeHtml(categoryStyle.imageSrc)}" alt="${escapeHtml(section.badge)}" width="${categoryStyle.imageWidth}" height="${categoryStyle.imageHeight}" style="${categoryStyle.imageStyle || 'display:block;'}" /></td><td valign="middle" style="padding:0; ${categoryStyle.textStyle || 'font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1;'} color:${categoryStyle.color || accentColor};">${escapeHtml(section.badge)}</td></tr></table></div>`
            : `<div style="width:100%; margin-bottom:18px; text-align:center;"><table border="0" cellspacing="0" cellpadding="0" role="presentation" style="margin:0 auto; border-collapse:collapse;"><tr><td valign="middle" style="padding:0 8px 0 0;"><span style="display:inline-block; width:38px; height:38px; line-height:35px; text-align:center; border-radius:999px; border:1.5px solid ${categoryStyle.color || accentColor}; background:#ffffff; color:${categoryStyle.color || accentColor}; font-size:26px;">${categoryStyle.icon || '★'}</span></td><td valign="middle" style="padding:0; font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1; color:${categoryStyle.color || accentColor};">${escapeHtml(section.badge)}</td></tr></table></div>`)
        : `<div style="width:100%; margin-bottom:18px; text-align:center;"><table border="0" cellspacing="0" cellpadding="0" role="presentation" style="margin:0 auto; border-collapse:collapse;"><tr><td valign="middle" style="padding:0 8px 0 0;"><span style="display:inline-block; width:38px; height:38px; line-height:35px; text-align:center; border-radius:999px; border:1.5px solid ${accentColor}; background:#ffffff; color:${accentColor}; font-size:26px;">★</span></td><td valign="middle" style="padding:0; font-size:12px; font-family:Arial,Helvetica,sans-serif; text-transform:uppercase; letter-spacing:0; line-height:1; color:${accentColor};">${escapeHtml(section.badge)}</td></tr></table></div>`)
        : '';

    function buildItemInner(item) {
        const itemTitle = item.title ? `<div style="font-size:22px; font-weight:700; margin-bottom:14px;">${item.linkUrl ? `<a href="${escapeHtml(item.linkUrl)}" target="_blank" style="color:${accentColor}; text-decoration:underline; text-decoration-color:${accentColor}; text-decoration-thickness:2px;">${escapeHtml(item.title)}</a>` : `<span style="color:${accentColor}; text-decoration:underline; text-decoration-color:${accentColor}; text-decoration-thickness:2px;">${escapeHtml(item.title)}</span>`}</div>` : '';
        const rawItemContent = prepareEditorContentForOutput(item.content || '');
        const itemContent = applyAccentColorToContentLinks(rawItemContent, accentColor);
        const itemImage = item.imageUrl ? `<div style="margin:18px 0 0;"><img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title || 'Imagem do assunto')}" width="100%" style="display:block; border-radius:12px;" /></div>` : '';

        return `<div style="padding:18px 0; font-family:Arial,Helvetica,sans-serif;">
            ${itemTitle}
            <div style="font-size:16px; line-height:26px; color:#333333;">${itemContent}</div>
            ${itemImage}
        </div>`;
    }

    const sectionItems = section.items || [];
    const rows = [];
    for (let index = 0; index < sectionItems.length; index += 1) {
        const currentItem = sectionItems[index];
        const nextItem = sectionItems[index + 1];
        const shouldRenderColumns = Boolean(currentItem && currentItem.isColumn && nextItem && nextItem.isColumn);
        const hideColumnDivider = Boolean(currentItem && currentItem.hideColumnDivider) || Boolean(nextItem && nextItem.hideColumnDivider);

        if (shouldRenderColumns) {
            rows.push(`<tr>
                <td style="padding:0;">
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                            <td valign="top" width="50%" style="padding:0 18px 0 0;">${buildItemInner(currentItem)}</td>
                            <td valign="top" width="50%" style="padding:0 0 0 18px;${hideColumnDivider ? '' : ` border-left:1px solid ${accentColor};`}">${buildItemInner(nextItem)}</td>
                        </tr>
                    </table>
                </td>
            </tr>`);
            index += 1;
            continue;
        }

        rows.push(`<tr>
            <td style="padding:0;">
                ${buildItemInner(currentItem)}
            </td>
        </tr>`);
    }

    const itemsHtml = rows.join('');

    const classifiedHtml = isClassifiedCategory(section.badge)
        ? buildClassifiedMarkup(section, accentColor, '', false)
        : '';
    const courseEventsHtml = isEjefCategory(section.badge)
        ? buildCourseEventsMarkup(section, accentColor)
        : '';

    const regularSectionHtml = `<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom:20px; background:#ffffff; border-radius:18px; border:1px solid #f0e7e0; overflow:hidden;">
        <tr>
            <td style="padding:0;">
                <div style="padding:24px; font-family:Arial,Helvetica,sans-serif;">
                    ${badge}
                    <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation" style="padding-top:10px;">
                        <tr>
                            <td valign="top" width="1" style="width:1px; background:${accentColor}; border-radius:999px; font-size:0; line-height:0;">&nbsp;</td>
                            <td valign="top" style="padding-left:18px;">
                                <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                    ${itemsHtml}
                                </table>
                                ${classifiedHtml}
                                ${courseEventsHtml}
                            </td>
                        </tr>
                    </table>
                </div>
            </td>
        </tr>
    </table>`;

    return regularSectionHtml;
}

function getBodyContentFromHtml(html) {
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch && bodyMatch[1]) {
        return bodyMatch[1];
    }
    const htmlMatch = html.match(/<html[^>]*>([\s\S]*?)<\/html>/i);
    return htmlMatch && htmlMatch[1] ? htmlMatch[1] : html;
}

function previewFromHtml(html) {
    const content = getBodyContentFromHtml(html);
    elements.previewArea.innerHTML = content;
}

function setPanelVisibility(panelKey, visible) {
    const panelButton = document.querySelector(`.panel-toggle[data-panel="${panelKey}"]`);
    const panelElement = document.querySelector(`.panel[data-panel="${panelKey}"]`);
    if (!panelElement || !panelButton) return;

    const isOpen = Boolean(visible);
    panelElement.classList.toggle('collapsed', !isOpen);
    panelButton.classList.toggle('active', isOpen);
    panelButton.setAttribute('aria-pressed', String(isOpen));
    panelElement.setAttribute('aria-hidden', String(!isOpen));
}

function togglePanel(panelKey) {
    const panelElement = document.querySelector(`.panel[data-panel="${panelKey}"]`);
    if (!panelElement) return;
    const currentlyCollapsed = panelElement.classList.contains('collapsed');
    setPanelVisibility(panelKey, currentlyCollapsed);
    // keep icon states synchronized with all currently open panels
    updateRailCurrent();
}

function updateRailCurrent() {
    document.querySelectorAll('.panel-rail-menu .panel-toggle').forEach((button) => {
        const panelKey = button.dataset.panel;
        const panelElement = document.querySelector(`.panel[data-panel="${panelKey}"]`);
        const isOpen = Boolean(panelElement && !panelElement.classList.contains('collapsed'));

        button.classList.toggle('active', isOpen);
        button.setAttribute('aria-pressed', String(isOpen));
    });
}

function buildEmailHtml() {
    const headerHtml = buildEmailHeader();
    const sectionsHtml = newsletterState.sections.map((section) => {
        if (!section) return '';
        return buildSectionMarkup(section);
    }).join('');

    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Boletim Semanal</title>
</head>
<body style="margin:0; padding:0; background:#f4f2f1; font-family: Arial, Helvetica, sans-serif; color:#333333;">
  <!-- outer 100%-wide table preserves background when Gmail strips <body> -->
  <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#f4f2f1" style="background:#f4f2f1;">
    <tbody>
      <tr>
        <td align="center" bgcolor="#f4f2f1" style="background:#f4f2f1;">
          <table align="center" bgcolor="#f4f2f1" border="0" cellspacing="0" cellpadding="0" width="700" style="margin:0 auto; max-width:700px;">
            <tbody>
              <tr>
                <td bgcolor="#f4f2f1" colspan="6" height="30">&nbsp;</td>
              </tr>
              <tr>
                <td style="padding:0;" colspan="6">${headerHtml}</td>
              </tr>
              <tr>
                <td bgcolor="#f4f2f1" colspan="6" height="30">&nbsp;</td>
              </tr>
              <tr>
                <td style="padding:0 0 24px;" colspan="6">${sectionsHtml}</td>
              </tr>
              <tr>
                <td style="padding:0 24px 24px;" colspan="6">
                  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-radius:18px;">
                    ${buildEmailFooter()}
                  </table>
                </td>
              </tr>
              <tr>
                <td bgcolor="#f4f2f1" colspan="6" height="30">&nbsp;</td>
              </tr>
            </tbody>
          </table>
        </td>
      </tr>
    </tbody>
  </table>
</body>
</html>`;
}

function buildEmailHeader() {
    const header = newsletterState.header;
    return `<table width="100%" border="0" cellspacing="0" cellpadding="0" style="background:#f4f2f1;">
        <tbody>
          <tr>
            <td bgcolor="#f4f2f1" colspan="6" height="30">&nbsp;</td>
          </tr>
          <tr>
            <td colspan="3" height="90" style="padding: 10px; line-height: 22px;">
                <a href="${escapeHtml(header.logoLink)}" target="_blank">
                    <img alt="Logotipo do TJMG" src="${escapeHtml(header.logoUrl)}" width="75" height="auto" style="display:block;" />
                </a>
            </td>
            <td align="right" colspan="3" height="90" style="padding: 10px; line-height: 22px;">
                <span style="color:#333333; font-size:12px; text-transform:uppercase; font-family:Arial,Helvetica,sans-serif; font-weight:700;">
                    ${escapeHtml(header.headerText)} - ${escapeHtml(header.period)}
                </span><br>
                <span style="font-size:11px; color:#898989; font-family:Arial,Helvetica,sans-serif;">
                    ${escapeHtml(header.noticeText)} <a href="${escapeHtml(header.noticeLinkUrl)}" style="font-size:11px; color:#898989; text-decoration:underline; font-family:Arial,Helvetica,sans-serif;" target="_blank"><em>${escapeHtml(header.noticeLinkText)}</em></a>.
                </span>
            </td>
          </tr>
          <tr>
            <td bgcolor="#f4f2f1" colspan="6" height="15">&nbsp;</td>
          </tr>
          ${header.bannerUrl ? `
          <tr>
            <td align="center" bgcolor="#f4f2f1" colspan="6" style="padding:0;">
              <img src="${escapeHtml(header.bannerUrl)}" alt="Boletim Semanal" width="700" style="display:block; max-width:700px;" />
            </td>
          </tr>
          <tr>
            <td bgcolor="#f4f2f1" colspan="6" height="30">&nbsp;</td>
          </tr>
          ` : ''}
        </tbody>
      </table>`;
}

function escapeHtml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function saveNewsletter() {
    if (!dbRef) {
        alert('Firebase não configurado. Preencha as credenciais em newsletter-editor.js.');
        return;
    }

    const headerState = newsletterState.header || {};
    const footerState = newsletterState.footer || {};
    const headerTitle = newsletterState.header.headerText.trim() || 'newsletter';
    const newsletterData = {
        title: headerTitle,
        header: {
            logoUrl: elements.headerLogoUrl.value.trim() || headerState.logoUrl || '',
            logoLink: elements.headerLogoLink.value.trim() || headerState.logoLink || '',
            headerText: elements.headerText.value.trim() || headerState.headerText || '',
            period: elements.headerPeriod.value.trim() || headerState.period || '',
            noticeText: elements.headerNoticeText.value.trim() || headerState.noticeText || '',
            noticeLinkUrl: elements.headerNoticeLinkUrl.value.trim() || headerState.noticeLinkUrl || '',
            noticeLinkText: headerState.noticeLinkText || 'login na Rede TJMG',
            bannerUrl: elements.headerBannerUrl ? (elements.headerBannerUrl.value.trim() || headerState.bannerUrl || '') : (headerState.bannerUrl || '')
        },
        footer: {
            text: elements.footerText ? (elements.footerText.value.trim() || footerState.text || '') : (footerState.text || ''),
            logoUrl: elements.footerLogoUrl ? (elements.footerLogoUrl.value.trim() || footerState.logoUrl || '') : (footerState.logoUrl || '')
        },
        sections: newsletterState.sections.map((section) => ({
            title: section.title,
            badge: section.badge,
            classifiedItems: (section.classifiedItems || []).map((item) => ({
                product: item.product,
                productLink: item.productLink,
                imageUrl: item.imageUrl
            })),
            courseEventsItems: (section.courseEventsItems || []).map((item) => ({
                courseName: item.courseName,
                courseLink: item.courseLink,
                enrollment: item.enrollment,
                audience: item.audience,
                realization: item.realization
            })),
            items: (section.items || []).map((item) => ({
                title: item.title,
                content: item.content,
                imageUrl: item.imageUrl,
                linkUrl: item.linkUrl,
                isColumn: Boolean(item.isColumn),
                hideColumnDivider: Boolean(item.hideColumnDivider)
            }))
        })),
        categories: newsletterState.categories || DEFAULT_CATEGORIES,
        updatedAt: new Date().toISOString()
    };

    const rawKey = newsletterData.title || 'newsletter';
    const newsletterKey = rawKey.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const newsletterRef = dbRef.child(newsletterKey);

    newsletterRef.once('value')
        .then((snapshot) => {
            if (snapshot.exists()) {
                const existingData = snapshot.val() || {};
                const existingTitle = existingData.title || rawKey;

                return openConfirmModal({
                    title: 'Sobrescrever newsletter',
                    message: `Já existe uma newsletter com o nome "${existingTitle}". Deseja sobrescrever?`,
                    confirmText: 'Sobrescrever',
                    cancelText: 'Cancelar'
                }).then((shouldOverwrite) => {
                    if (!shouldOverwrite) {
                        return { saved: false };
                    }

                    return newsletterRef.set(newsletterData).then(() => ({ saved: true }));
                });
            }

            return newsletterRef.set(newsletterData).then(() => ({ saved: true }));
        })
        .then((saveResult) => {
            if (!saveResult || !saveResult.saved) {
                return;
            }

            openInfoModal({
                title: 'Newsletter salva com sucesso',
                message: 'A newsletter foi salva e já está disponível na lista de newsletters salvas.',
                buttonText: 'Fechar'
            });
            loadSavedNewsletters();
        })
        .catch((error) => {
            console.error('Erro ao salvar no Firebase:', error);
            alert('Falha ao salvar. Verifique o console e as credenciais do Firebase.');
        });
}

function loadSavedNewsletters() {
    if (!dbRef) {
        return;
    }

    dbRef.once('value')
        .then((snapshot) => {
            const data = snapshot.val() || {};
            renderSavedNewsletters(data);
        })
        .catch((error) => {
            console.error('Erro ao carregar newsletters:', error);
        });
}

function renderSavedNewsletters(data) {
    elements.newsletterList.innerHTML = '';
    const keys = Object.keys(data || {});
    if (!keys.length) {
        elements.newsletterList.innerHTML = '<li>Nenhuma newsletter salva encontrada.</li>';
        return;
    }

    keys.sort();
    keys.forEach((key) => {
        const newsletter = data[key];
        const item = document.createElement('li');
        const row = document.createElement('div');
        row.className = 'newsletter-list-row';

        const button = document.createElement('button');
        button.type = 'button';
        const titleText = newsletter.title || (newsletter.header && newsletter.header.headerText) || 'Newsletter sem título';
        button.textContent = `${titleText} (${newsletter.updatedAt ? newsletter.updatedAt.slice(0, 10) : 'sem data'})`;
        button.addEventListener('click', () => loadNewsletter(newsletter));

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'newsletter-delete-btn';
        deleteButton.textContent = 'Excluir';
        deleteButton.addEventListener('click', () => {
            openConfirmModal({
                title: 'Excluir newsletter',
                message: `Excluir a newsletter "${titleText}"? Esta ação não pode ser desfeita.`,
                confirmText: 'Excluir',
                cancelText: 'Cancelar'
            }).then((confirmed) => {
                if (!confirmed) {
                    return;
                }

                if (!dbRef) {
                    openInfoModal({
                        title: 'Firebase não configurado',
                        message: 'Não foi possível excluir porque o Firebase não está configurado.',
                        buttonText: 'Fechar'
                    });
                    return;
                }

                dbRef.child(key).remove()
                    .then(() => {
                        openInfoModal({
                            title: 'Newsletter excluída com sucesso',
                            message: 'A newsletter foi removida da lista de newsletters salvas.',
                            buttonText: 'Fechar'
                        });
                        loadSavedNewsletters();
                    })
                    .catch((error) => {
                        console.error('Erro ao excluir newsletter:', error);
                        openInfoModal({
                            title: 'Falha ao excluir newsletter',
                            message: 'Não foi possível excluir a newsletter. Verifique o console para mais detalhes.',
                            buttonText: 'Fechar'
                        });
                    });
            });
        });

        row.appendChild(button);
        row.appendChild(deleteButton);
        item.appendChild(row);
        elements.newsletterList.appendChild(item);
    });
}

function loadNewsletter(newsletter) {
    newsletterState.header = newsletter.header || newsletterState.header;
    elements.headerLogoUrl.value = newsletterState.header.logoUrl || '';
    elements.headerLogoLink.value = newsletterState.header.logoLink || '';
    elements.headerText.value = newsletterState.header.headerText || '';
    elements.headerPeriod.value = newsletterState.header.period || '';
    elements.headerNoticeText.value = newsletterState.header.noticeText || '';
    elements.headerNoticeLinkUrl.value = newsletterState.header.noticeLinkUrl || '';
    if (elements.headerBannerUrl) elements.headerBannerUrl.value = newsletterState.header.bannerUrl || '';
    // load footer if present
    newsletterState.footer = newsletter.footer || newsletterState.footer;
    if (elements.footerText) elements.footerText.value = (newsletterState.footer && newsletterState.footer.text) || '';
    if (elements.footerLogoUrl) elements.footerLogoUrl.value = (newsletterState.footer && newsletterState.footer.logoUrl) || '';
    newsletterState.sections = Array.isArray(newsletter.sections) ? newsletter.sections.map(normalizeSectionData) : [];
    if (Array.isArray(newsletter.categories) && newsletter.categories.length) {
        newsletterState.categories = newsletter.categories;
        saveCategories();
    }

    setPanelVisibility('sections', true);
    renderSections();
    buildPreview();

    const sectionsPanel = document.querySelector('.panel[data-panel="sections"]');
    if (sectionsPanel) {
        sectionsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function clearNewsletter() {
    elements.headerLogoUrl.value = '';
    elements.headerLogoLink.value = '';
    elements.headerText.value = '';
    elements.headerPeriod.value = '';
    elements.headerNoticeText.value = '';
    elements.headerNoticeLinkUrl.value = '';
    newsletterState = {
        header: {
            logoUrl: '',
            logoLink: '',
            headerText: '',
            period: '',
            noticeText: '',
            noticeLinkUrl: '',
            noticeLinkText: 'login na Rede TJMG',
            bannerUrl: ''
        },
        footer: {
            text: '',
            logoUrl: ''
        },
        sections: [],
        categories: newsletterState.categories || DEFAULT_CATEGORIES
    };
    renderSections();
    buildPreview();
}

async function saveGeneratedHtml() {
    const html = elements.generatedHtml.value;

    if (typeof window.showSaveFilePicker === 'function') {
        try {
            const fileHandle = await window.showSaveFilePicker({
                suggestedName: 'boletim-semanal.html',
                types: [{
                    description: 'Arquivo HTML',
                    accept: { 'text/html': ['.html'] }
                }]
            });
            const writable = await fileHandle.createWritable();
            await writable.write(html);
            await writable.close();
            alert('HTML salvo com sucesso.');
        } catch (error) {
            if (error.name !== 'AbortError') {
                console.error('Erro ao salvar o HTML:', error);
                alert('Não foi possível salvar o HTML. Verifique as permissões e tente novamente.');
            }
        }
        return;
    }

    const fileUrl = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
    const downloadLink = document.createElement('a');
    downloadLink.href = fileUrl;
    downloadLink.download = 'boletim-semanal.html';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
}

function initEventListeners() {
    const menuHomeBtn = document.getElementById('menuHomeBtn');
    if (menuHomeBtn) {
        menuHomeBtn.addEventListener('click', () => {
            const nav = document.querySelector('.panel-nav');
            if (!nav) return;

            const isRolledUp = nav.classList.toggle('rolled-up');
            menuHomeBtn.setAttribute('aria-expanded', String(!isRolledUp));
        });
    }

    elements.addSectionBtn.addEventListener('click', addSection);
    elements.saveNewsletterBtn.addEventListener('click', saveNewsletter);
    elements.saveGeneratedHtmlBtn.addEventListener('click', saveGeneratedHtml);
    elements.generateHtmlBtn.addEventListener('click', () => {
        manualHtmlEdit = false;
        buildPreview();
        elements.generatedHtml.select();
    });
    const copyButton = document.getElementById('copyHtmlBtn');
    if (copyButton) {
        copyButton.addEventListener('click', () => {
            buildPreview();
            navigator.clipboard.writeText(elements.generatedHtml.value)
                .then(() => alert('HTML copiado para a área de transferência.'))
                .catch((error) => console.error('Erro ao copiar HTML:', error));
        });
    }
    document.querySelectorAll('.panel-toggle').forEach((button) => {
        const panelKey = button.dataset.panel;
        const panelElement = document.querySelector(`.panel[data-panel="${panelKey}"]`);
        if (!panelElement) return;

        button.setAttribute('aria-pressed', String(!panelElement.classList.contains('collapsed')));
        button.addEventListener('click', () => {
            togglePanel(panelKey);
        });
    });

    // initialize the rail current indicator to the first open panel
    updateRailCurrent();

    elements.generatedHtml.addEventListener('input', () => {
        manualHtmlEdit = true;
        previewFromHtml(elements.generatedHtml.value);
    });

    // footer inputs
    if (elements.footerText) {
        elements.footerText.addEventListener('input', () => {
            newsletterState.footer = newsletterState.footer || {};
            newsletterState.footer.text = elements.footerText.value;
            if (!manualHtmlEdit) buildPreview();
        });
    }
    if (elements.footerLogoUrl) {
        elements.footerLogoUrl.addEventListener('input', () => {
            newsletterState.footer = newsletterState.footer || {};
            newsletterState.footer.logoUrl = elements.footerLogoUrl.value;
            if (!manualHtmlEdit) buildPreview();
        });
    }

    document.querySelectorAll('.panel-collapse-btn').forEach((button) => {
        button.addEventListener('click', () => {
            togglePanel(button.dataset.panel);
        });
    });

    elements.headerLogoUrl.addEventListener('input', () => {
        newsletterState.header.logoUrl = elements.headerLogoUrl.value;
        if (!manualHtmlEdit) buildPreview();
    });
    elements.headerLogoLink.addEventListener('input', () => {
        newsletterState.header.logoLink = elements.headerLogoLink.value;
        if (!manualHtmlEdit) buildPreview();
    });
    elements.headerText.addEventListener('input', () => {
        newsletterState.header.headerText = elements.headerText.value;
        if (!manualHtmlEdit) buildPreview();
    });
    elements.headerPeriod.addEventListener('input', () => {
        newsletterState.header.period = elements.headerPeriod.value;
        if (!manualHtmlEdit) buildPreview();
    });
    elements.headerNoticeText.addEventListener('input', () => {
        newsletterState.header.noticeText = elements.headerNoticeText.value;
        if (!manualHtmlEdit) buildPreview();
    });
    elements.headerNoticeLinkUrl.addEventListener('input', () => {
        newsletterState.header.noticeLinkUrl = elements.headerNoticeLinkUrl.value;
        if (!manualHtmlEdit) buildPreview();
    });
    if (elements.headerBannerUrl) {
        elements.headerBannerUrl.addEventListener('input', () => {
            newsletterState.header.bannerUrl = elements.headerBannerUrl.value;
            if (!manualHtmlEdit) buildPreview();
        });
    }
    elements.clearNewsletterBtn.addEventListener('click', clearNewsletter);
    elements.refreshPreviewBtn.addEventListener('click', () => {
        if (!manualHtmlEdit) {
            buildPreview();
        } else {
            previewFromHtml(elements.generatedHtml.value);
        }
    });

    if (elements.backToTopBtn) {
        elements.backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
    window.addEventListener('resize', updateBackToTopVisibility);
    updateBackToTopVisibility();

    document.addEventListener('click', (event) => {
        const toggle = event.target.closest('.accordion-toggle');
        if (!toggle) return;
        const accordionItem = toggle.closest('.accordion-item');
        if (!accordionItem) return;

        const expanded = accordionItem.classList.toggle('expanded');
        toggle.setAttribute('aria-expanded', String(expanded));
    });
}

function start() {
    initFirebase();
    initEventListeners();
    syncHeaderFooterInputsFromState();
    renderSections();
    buildPreview();
}

start();
