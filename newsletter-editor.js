const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    databaseURL: "YOUR_DATABASE_URL",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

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
let newsletterState = {
    header: {
        logoUrl: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80E40B6E40FE85016E6B17E6B84510',
        logoLink: 'http://www.tjmg.jus.br/portal-tjmg/',
        headerText: 'Informativo Interno - nº 947',
        period: '29/6 a 3/7/2026',
        noticeText: 'Para acessar os links do Boletim, faça login na Rede TJMG.',
        noticeLinkUrl: 'https://rede.tjmg.jus.br/rede-tjmg/',
        noticeLinkText: 'login',
        bannerUrl: 'https://www.tjmg.jus.br/data/files/46/27/E0/50/BF09591024CB88599F28CCA8/topo_novo_formato_boletim_semanal.png'
    },
    footer: {
        text: 'O Boletim Semanal é uma publicação editada pela Coordenação de Apoio Técnico e de Conteúdo para as Mídias Digitais (Comid) da Diretoria Executiva de Comunicação (Dircom). É encaminhado a todos os e-mails com extensão @tjmg.jus.br.',
        logoUrl: 'https://www.tjmg.jus.br/lumis/portal/file/fileDownload.jsp?fileId=8A80E40B6E40FE85016E6B17E6B84510'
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
    generateHtmlBtn: document.getElementById('generateHtmlBtn'),
    clearNewsletterBtn: document.getElementById('clearNewsletterBtn'),
    refreshPreviewBtn: document.getElementById('refreshPreviewBtn'),
    previewArea: document.getElementById('previewArea'),
    generatedHtml: document.getElementById('generatedHtml'),
    newsletterList: document.getElementById('newsletterList')
};

function initFirebase() {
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
        items: []
    };

    if (Array.isArray(section.items) && section.items.length) {
        baseSection.items = section.items.map((item) => ({
            title: item.title || '',
            content: item.content || '<p>Digite o conteúdo da sessão aqui...</p>',
            imageUrl: item.imageUrl || '',
            linkUrl: item.linkUrl || ''
        }));
    } else {
        baseSection.items = [{
            title: '',
            content: section.content || '<p>Digite o conteúdo da sessão aqui...</p>',
            imageUrl: section.imageUrl || '',
            linkUrl: section.linkUrl || ''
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

function createSection(index, sectionData = {}, isExpanded = false) {
    const normalizedSectionData = {
        ...sectionData,
        items: Array.isArray(sectionData.items) && sectionData.items.length
            ? sectionData.items
            : [{
                title: '',
                content: '<p>Digite o conteúdo do assunto aqui...</p>',
                imageUrl: '',
                linkUrl: ''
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
            linkUrl: ''
        });
        newsletterState.sections[index] = section;
        renderSections([index]);
        buildPreview();
    });
    sectionContent.appendChild(addItemButton);

    function createItemRow(itemIndex, itemData) {
        const itemCard = document.createElement('div');
        itemCard.className = 'section-item-card';

        const itemHeader = document.createElement('div');
        itemHeader.className = 'section-item-header';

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

        const removeItemButton = document.createElement('button');
        removeItemButton.type = 'button';
        removeItemButton.textContent = 'Remover assunto';
        removeItemButton.className = 'remove-item-button';
        removeItemButton.addEventListener('click', () => {
            const section = newsletterState.sections[index] || { items: [] };
            section.items = section.items || [];
            section.items.splice(itemIndex, 1);
            if (!section.items.length) {
                section.items.push({
                    title: '',
                    content: '<p>Digite o conteúdo do assunto aqui...</p>',
                    imageUrl: '',
                    linkUrl: ''
                });
            }
            newsletterState.sections[index] = section;
            renderSections([index]);
            buildPreview();
        });
        itemHeader.appendChild(removeItemButton);

        itemCard.appendChild(itemHeader);

        const itemFields = document.createElement('div');
        itemFields.className = 'field-row item-fields';

        const itemImageUrl = document.createElement('input');
        itemImageUrl.type = 'text';
        itemImageUrl.placeholder = 'URL da imagem (opcional)';
        itemImageUrl.value = itemData.imageUrl || '';
        itemImageUrl.className = 'section-field';
        itemFields.appendChild(itemImageUrl);

        itemCard.appendChild(itemFields);

        const itemBody = document.createElement('div');
        itemBody.className = 'section-body section-item-body';
        itemBody.contentEditable = 'true';
        itemBody.dataset.sectionIndex = index;
        itemBody.dataset.itemIndex = itemIndex;
        itemBody.innerHTML = itemData.content || '<p>Digite o conteúdo do assunto aqui...</p>';
        itemCard.appendChild(itemBody);

        function updateItem() {
            const section = newsletterState.sections[index] || { items: [] };
            section.items = section.items || [];
            section.items[itemIndex] = {
                title: itemTitle.value,
                content: itemBody.innerHTML,
                imageUrl: itemImageUrl.value,
                linkUrl: itemLinkUrl.value
            };
            newsletterState.sections[index] = section;
            sectionLabel.textContent = section.badge || `Seção ${index + 1}`;
            buildPreview();
        }

        itemTitle.addEventListener('input', updateItem);
        itemImageUrl.addEventListener('input', updateItem);
        itemLinkUrl.addEventListener('input', updateItem);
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
            linkUrl: ''
        }];
        newsletterState.sections[index] = currentSection;
        sectionLabel.textContent = currentSection.badge || `Seção ${index + 1}`;
        applySectionAccordionTheme(sectionCard, currentSection.badge);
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
        case 'H3':
            document.execCommand('formatBlock', false, 'h3');
            break;
        case 'LI':
            document.execCommand('insertUnorderedList');
            break;
    }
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
        items: [{
            title: '',
            content: '<p>Digite o conteúdo da sessão aqui...</p>',
            imageUrl: '',
            linkUrl: ''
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
        return `<tr><td style="padding:18px 24px 8px;">
                            <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-radius:8px;">
                                <tr><td style="padding:12px 16px; font-size:14px; color:#333333; line-height:20px; text-align:center; font-family: Arial, Helvetica, sans-serif;">${escapeHtml(footer.text || '')}</td></tr>
                            </table>
                        </td></tr>
                        <tr><td style="padding:8px 0 24px; text-align:center;"><img src="${escapeHtml(footer.logoUrl || '')}" alt="logo" style="height:20px; display:inline-block;" /></td></tr>`;
}

function getAccentColor(section) {
    const normalizedCategory = normalizeCategoryName(section.badge);
    if (CATEGORY_STYLES[normalizedCategory] && CATEGORY_STYLES[normalizedCategory].color) {
        return CATEGORY_STYLES[normalizedCategory].color;
    }

    return '#d98341';
}

function getCategoryStyle(categoryName) {
    const normalizedCategory = normalizeCategoryName(categoryName);
    return CATEGORY_STYLES[normalizedCategory] || null;
}

function buildSectionMarkup(section) {
    const accentColor = getAccentColor(section);
    const categoryStyle = getCategoryStyle(section.badge);
    const badge = section.badge ? (categoryStyle
        ? (categoryStyle.imageSrc
            ? `<div style="${categoryStyle.wrapperStyle}"><span style="${categoryStyle.innerStyle || 'display:inline-flex; align-items:center; justify-content:center; gap:8px;'}"><img src="${escapeHtml(categoryStyle.imageSrc)}" alt="${escapeHtml(section.badge)}" width="${categoryStyle.imageWidth}" height="${categoryStyle.imageHeight}" style="${categoryStyle.imageStyle}" /><span style="${categoryStyle.textStyle} color:${categoryStyle.color || accentColor};">${escapeHtml(section.badge)}</span></span></div>`
            : `<div style="text-align:center; margin-bottom:18px;"><span style="display:inline-flex; align-items:center; gap:10px; color:${categoryStyle.color || accentColor}; font-size:12px; font-weight:700; letter-spacing:0.3em; text-transform:uppercase;"><span style="display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:999px; border:1px solid ${categoryStyle.color || accentColor}; color:${categoryStyle.color || accentColor}; font-size:14px;">★</span>${escapeHtml(section.badge)}</span></div>`)
        : `<div style="text-align:center; margin-bottom:18px;"><span style="display:inline-flex; align-items:center; gap:10px; color:${accentColor}; font-size:12px; font-weight:700; letter-spacing:0.3em; text-transform:uppercase;"><span style="display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:999px; border:1px solid ${accentColor}; color:${accentColor}; font-size:14px;">★</span>${escapeHtml(section.badge)}</span></div>`)
        : '';

    const itemsHtml = (section.items || []).map((item) => {
        const itemTitle = item.title ? `<div style="font-size:22px; font-weight:700; margin-bottom:14px;">${item.linkUrl ? `<a href="${escapeHtml(item.linkUrl)}" target="_blank" style="color:${accentColor}; text-decoration:underline; text-decoration-color:${accentColor}; text-decoration-thickness:2px;">${escapeHtml(item.title)}</a>` : `<span style="color:${accentColor}; text-decoration:underline; text-decoration-color:${accentColor}; text-decoration-thickness:2px;">${escapeHtml(item.title)}</span>`}</div>` : '';
        const itemContent = item.content || '<p>Adicione conteúdo para este assunto.</p>';
        const itemImage = item.imageUrl ? `<div style="margin:18px 0 0;"><img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title || 'Imagem do assunto')}" width="100%" style="display:block; border-radius:12px;" /></div>` : '';

        return `<tr>
            <td style="padding:0;">
                <div style="padding:18px 0; font-family:Arial,Helvetica,sans-serif;">
                    ${itemTitle}
                    <div style="font-size:16px; line-height:26px; color:#333333;">${itemContent}</div>
                    ${itemImage}
                </div>
            </td>
        </tr>`;
    }).join('');

    return `<table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom:20px; background:#ffffff; border-radius:18px; border:1px solid #f0e7e0; overflow:hidden;">
        <tr>
            <td style="padding:0;">
                <div style="padding:24px; font-family:Arial,Helvetica,sans-serif;">
                    ${badge}
                    <div style="display:flex; padding-top:10px;">
                        <div style="width:1px; min-height:100%; background:${accentColor}; margin-right:18px; flex-shrink:0; border-radius:999px;"></div>
                        <div style="flex:1;">
                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                ${itemsHtml}
                            </table>
                        </div>
                    </div>
                </div>
            </td>
        </tr>
    </table>`;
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
  <title>Newsletter</title>
</head>
<body style="margin:0; padding:0; background:#f4f2f1; font-family: Arial, Helvetica, sans-serif; color:#333333;">
  <table align="center" bgcolor="#f4f2f1" border="0" cellspacing="0" cellpadding="0" width="700" style="margin:0 auto;">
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
        <td style="padding:0 24px 24px;" colspan="6">${sectionsHtml}</td>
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
                    <img alt="Logotipo do TJMG" src="${escapeHtml(header.logoUrl)}" width="75" height="25" style="display:block;" />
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
    const headerTitle = newsletterState.header.headerText.trim() || 'newsletter';
    const newsletterData = {
        title: headerTitle,
        header: {
            logoUrl: elements.headerLogoUrl.value.trim(),
            logoLink: elements.headerLogoLink.value.trim(),
            headerText: elements.headerText.value.trim(),
            period: elements.headerPeriod.value.trim(),
            noticeText: elements.headerNoticeText.value.trim(),
            noticeLinkUrl: elements.headerNoticeLinkUrl.value.trim(),
            noticeLinkText: newsletterState.header.noticeLinkText || 'login',
            bannerUrl: elements.headerBannerUrl ? elements.headerBannerUrl.value.trim() : (newsletterState.header && newsletterState.header.bannerUrl) || ''
        },
        footer: {
            text: elements.footerText ? elements.footerText.value.trim() : (newsletterState.footer && newsletterState.footer.text) || '',
            logoUrl: elements.footerLogoUrl ? elements.footerLogoUrl.value.trim() : (newsletterState.footer && newsletterState.footer.logoUrl) || ''
        },
        sections: newsletterState.sections.map((section) => ({
            title: section.title,
            badge: section.badge,
            items: (section.items || []).map((item) => ({
                title: item.title,
                content: item.content,
                imageUrl: item.imageUrl,
                linkUrl: item.linkUrl
            }))
        })),
        categories: newsletterState.categories || DEFAULT_CATEGORIES,
        updatedAt: new Date().toISOString()
    };

    const rawKey = newsletterData.title || 'newsletter';
    const newsletterKey = rawKey.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    dbRef.child(newsletterKey).set(newsletterData)
        .then(() => {
            alert('Newsletter salva com sucesso.');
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
        const button = document.createElement('button');
        button.type = 'button';
        const titleText = newsletter.title || (newsletter.header && newsletter.header.headerText) || 'Newsletter sem título';
        button.textContent = `${titleText} (${newsletter.updatedAt ? newsletter.updatedAt.slice(0, 10) : 'sem data'})`;
        button.addEventListener('click', () => loadNewsletter(newsletter));
        item.appendChild(button);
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
    renderSections();
    buildPreview();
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
            noticeLinkText: 'login',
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
    renderSections();
    buildPreview();
}

start();
