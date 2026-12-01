window.addEventListener('load', () => {
    document.body.classList.add('is-loaded');
});

(() => {
    const explorer = document.querySelector('[data-continent-explorer]');
    if (!explorer) return;

    const continents = [
        {
            name: 'América do Sul',
            slug: 'south-america',
            description:
                'Florestas tropicais, grandes rios e ecossistemas diversos convivem com desafios de conservação em toda a região.',
            countries: [
                'Argentina',
                'Bolivia',
                'Brazil',
                'Chile',
                'Colombia',
                'Ecuador',
                'French Guiana',
                'Guyana',
                'Paraguay',
                'Peru',
                'Suriname',
                'Uruguay',
                'Venezuela',
            ],
            codes: [
                'ar',
                'bo',
                'br',
                'cl',
                'co',
                'ec',
                'gf',
                'gy',
                'py',
                'pe',
                'sr',
                'uy',
                've',
                'fk',
            ],
            mapPosition: [31, 66],
        },
        {
            name: 'América do Norte',
            slug: 'north-america',
            description:
                'Do Ártico ao Caribe, a região reúne florestas, zonas úmidas e cidades que enfrentam riscos climáticos crescentes.',
            countries: [
                'Canada',
                'United States',
                'Mexico',
                'Greenland',
                'Central America',
                'Caribbean',
                'Costa Rica',
                'Guatemala',
                'Honduras',
                'Nicaragua',
                'Panama',
                'Cuba',
                'Haiti',
                'Dominican Republic',
                'Jamaica',
            ],
            codes: [
                'ca',
                'us',
                'mx',
                'gl',
                'bz',
                'cr',
                'sv',
                'gt',
                'hn',
                'ni',
                'pa',
                'ag',
                'bs',
                'bb',
                'cu',
                'dm',
                'do',
                'gd',
                'ht',
                'jm',
                'kn',
                'lc',
                'vc',
                'tt',
                'aw',
                'bq',
                'ky',
                'ms',
                'pr',
                'tc',
                'vg',
                'vi',
            ],
            mapPosition: [22, 33],
        },
        {
            name: 'África',
            slug: 'africa',
            description:
                'Uma diversidade de paisagens e espécies sustenta comunidades em todo o continente, ao lado de iniciativas locais de adaptação e preservação.',
            countries: [
                'Africa',
                'Algeria',
                'Angola',
                'Democratic Republic of the Congo',
                'Egypt',
                'Ethiopia',
                'Ghana',
                'Kenya',
                'Madagascar',
                'Morocco',
                'Nigeria',
                'Senegal',
                'South Africa',
                'Tanzania',
                'Uganda',
                'Zambia',
            ],
            codes: [
                'dz',
                'ao',
                'bj',
                'bw',
                'bf',
                'bi',
                'cv',
                'cm',
                'cf',
                'td',
                'km',
                'cd',
                'cg',
                'ci',
                'dj',
                'eg',
                'gq',
                'er',
                'sz',
                'et',
                'ga',
                'gm',
                'gh',
                'gn',
                'gw',
                'ke',
                'ls',
                'lr',
                'ly',
                'mg',
                'mw',
                'ml',
                'mr',
                'mu',
                'ma',
                'mz',
                'na',
                'ne',
                'ng',
                'rw',
                'st',
                'sn',
                'sc',
                'sl',
                'so',
                'za',
                'ss',
                'sd',
                'tz',
                'tg',
                'tn',
                'ug',
                'eh',
                'zm',
                'zw',
            ],
            mapPosition: [51, 53],
        },
        {
            name: 'Ásia',
            slug: 'asia',
            description:
                'Montanhas, florestas e extensos litorais conectam alguns dos ecossistemas mais diversos e vulneráveis do planeta.',
            countries: [
                'Asia',
                'Afghanistan',
                'Bangladesh',
                'China',
                'India',
                'Indonesia',
                'Japan',
                'Pakistan',
                'Philippines',
                'Russia',
                'Thailand',
                'Vietnam',
            ],
            codes: [
                'af',
                'am',
                'az',
                'bh',
                'bd',
                'bt',
                'bn',
                'kh',
                'cn',
                'cy',
                'ge',
                'in',
                'id',
                'ir',
                'iq',
                'il',
                'jp',
                'jo',
                'kz',
                'kw',
                'kg',
                'la',
                'lb',
                'my',
                'mv',
                'mn',
                'mm',
                'np',
                'kp',
                'om',
                'pk',
                'ps',
                'ph',
                'qa',
                'sa',
                'sg',
                'kr',
                'lk',
                'sy',
                'tw',
                'tj',
                'th',
                'tl',
                'tr',
                'tm',
                'ae',
                'uz',
                'vn',
                'ye',
                'ru',
            ],
            mapPosition: [73, 35],
        },
        {
            name: 'Europa',
            slug: 'europe',
            description:
                'A transformação das cidades, a transição energética e a proteção de habitats estão no centro de debates ambientais europeus.',
            countries: [
                'Europe',
                'Albania',
                'Austria',
                'Belgium',
                'France',
                'Germany',
                'Greece',
                'Italy',
                'Netherlands',
                'Norway',
                'Poland',
                'Portugal',
                'Spain',
                'Sweden',
                'Ukraine',
                'United Kingdom',
            ],
            codes: [
                'al',
                'ad',
                'at',
                'by',
                'be',
                'ba',
                'bg',
                'hr',
                'cz',
                'dk',
                'ee',
                'fi',
                'fr',
                'de',
                'gr',
                'hu',
                'is',
                'ie',
                'it',
                'lv',
                'li',
                'lt',
                'lu',
                'mt',
                'md',
                'mc',
                'me',
                'nl',
                'mk',
                'no',
                'pl',
                'pt',
                'ro',
                'sm',
                'rs',
                'sk',
                'si',
                'es',
                'se',
                'ch',
                'ua',
                'gb',
                'va',
                'xk',
            ],
            mapPosition: [51, 30],
        },
        {
            name: 'Oceania',
            slug: 'oceania',
            description:
                'Ilhas, recifes e grandes áreas naturais tornam a conservação marinha e a resiliência costeira temas centrais na Oceania.',
            countries: [
                'Australia',
                'New Zealand',
                'Papua New Guinea',
                'Fiji',
                'Solomon Islands',
                'Vanuatu',
                'Samoa',
                'Tonga',
                'Pacific Islands',
            ],
            codes: [
                'au',
                'nz',
                'pg',
                'fj',
                'sb',
                'vu',
                'fm',
                'ki',
                'mh',
                'nr',
                'pw',
                'ws',
                'to',
                'tv',
                'ck',
                'nu',
                'tk',
            ],
            mapPosition: [84, 70],
        },
        {
            name: 'Antártida',
            slug: 'antarctica',
            description:
                'O gelo marinho, a vida selvagem e as pesquisas polares ajudam a revelar mudanças que influenciam o clima do planeta inteiro.',
            countries: ['Antarctica', 'Antarctic'],
            codes: ['aq'],
            mapPosition: [53, 91],
        },
    ];

    const storyRegion = explorer.querySelector('[data-stories]');
    const heading = explorer.querySelector('#continentes-heading');
    const description = explorer.querySelector('[data-continent-description]');
    const currentIndex = explorer.querySelector('[data-current-index]');
    const navButtons = [...explorer.querySelectorAll('[data-continent-index]')];
    const previousButton = explorer.querySelector('[data-previous]');
    const nextButton = explorer.querySelector('[data-next]');
    const progress = explorer.querySelector('[data-progress]');
    const progressFill = explorer.querySelector('[data-progress-fill]');
    const mapContainer = explorer.querySelector('[data-map]');
    const menuToggle = document.querySelector('#menu-toggle');
    const menu = document.querySelector('#site-menu');

    const newsCache = new Map();
    let selectedIndex = 0;
    let selectionId = 0;
    let menuCloseTimer = 0;
    let changeTimer = 0;

    function updateMap(index) {
        const continent = continents[index];
        mapContainer.setAttribute(
            'aria-label',
            `Mapa-múndi com destaque para ${continent.name}. Mapa baseado em dados do Natural Earth.`
        );
        mapContainer.style.setProperty('--map-x', `${continent.mapPosition[0]}%`);
        mapContainer.style.setProperty('--map-y', `${continent.mapPosition[1]}%`);

        const codes = new Set(continent.codes);
        mapContainer.querySelectorAll('.continentes__map-svg path[id]').forEach((path) => {
            path.classList.toggle('is-active', codes.has(path.id.toLowerCase()));
        });
    }

    async function loadWorldMap() {
        try {
            const scriptURL = document.currentScript?.src || window.location.href;
            const mapURL = new URL('../images/world-map.svg', scriptURL);
            const response = await fetch(mapURL);
            if (!response.ok) throw new Error('O arquivo do mapa não pôde ser carregado.');

            const svgText = await response.text();
            const parsed = new DOMParser().parseFromString(svgText, 'image/svg+xml');
            const svg = parsed.documentElement;
            if (parsed.querySelector('parsererror') || svg.localName !== 'svg') {
                throw new Error('O arquivo do mapa SVG é inválido.');
            }

            svg.querySelectorAll('script, foreignObject').forEach((element) => element.remove());
            svg.removeAttribute('id');
            svg.setAttribute('class', 'continentes__map-svg');
            svg.setAttribute('aria-hidden', 'true');
            svg.setAttribute('focusable', 'false');

            mapContainer.insertBefore(document.importNode(svg, true), mapContainer.firstChild);
            mapContainer.classList.add('has-map-svg');
            updateMap(selectedIndex);
        } catch (error) {
            console.warn('EcoTech: usando o mapa estático de fallback.', error);
        }
    }

    function setMenuOpen(open, restoreFocus = false) {
        window.clearTimeout(menuCloseTimer);
        menuToggle.setAttribute('aria-expanded', String(open));

        if (open) {
            menu.hidden = false;
            requestAnimationFrame(() => menu.classList.add('is-open'));
            return;
        }

        menu.classList.remove('is-open');
        menuCloseTimer = window.setTimeout(() => {
            menu.hidden = true;
            if (restoreFocus) menuToggle.focus();
        }, 190);
    }

    function makeMessage(message, actionLabel = '') {
        const wrapper = document.createElement('div');
        wrapper.className = 'continentes__message-content';

        const text = document.createElement('p');
        text.textContent = message;
        wrapper.append(text);

        if (actionLabel) {
            const retry = document.createElement('button');
            retry.type = 'button';
            retry.className = 'continentes__retry';
            retry.dataset.retry = '';
            retry.textContent = actionLabel;
            wrapper.append(retry);
        }

        const region = document.createElement('div');
        region.className = 'continentes__message';
        region.setAttribute('role', actionLabel ? 'alert' : 'status');
        region.append(wrapper);
        storyRegion.replaceChildren(region);
    }

    function formatDate(publishedDate) {
        const match =
            typeof publishedDate === 'string' && publishedDate.match(/^(\d{4})(\d{2})(\d{2})/);
        if (!match) return '';

        const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
        return new Intl.DateTimeFormat('pt-BR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            timeZone: 'UTC',
        })
            .format(date)
            .replace('.', '')
            .toUpperCase();
    }

    function safeHttpURL(value) {
        if (typeof value !== 'string') return '';
        try {
            const url = new URL(value);
            return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
        } catch {
            return '';
        }
    }

    function safeImageURL(value) {
        if (typeof value !== 'string') return '';
        try {
            const isRelativePath = !/^[a-z][a-z\d+.-]*:/i.test(value) && !value.startsWith('//');
            const url = new URL(value, document.baseURI);
            const isWebURL = url.protocol === 'https:' || url.protocol === 'http:';
            const isLocalFile = url.protocol === 'file:' && isRelativePath;
            return isWebURL || isLocalFile ? url.href : '';
        } catch {
            return '';
        }
    }

    function createStoryCard(article) {
        const articleURL = safeHttpURL(article.url);
        const title = typeof article.title === 'string' ? article.title.trim() : '';
        if (!articleURL || !title) return null;

        const card = document.createElement('article');
        card.className = 'story-card';

        const imageURL = safeImageURL(article.socialimage);
        if (imageURL) {
            const image = document.createElement('img');
            image.className = 'story-card__image';
            image.src = imageURL;
            image.alt = '';
            image.loading = 'lazy';
            image.decoding = 'async';
            image.referrerPolicy = 'no-referrer';
            image.addEventListener(
                'error',
                () => {
                    image.remove();
                    card.classList.add('story-card--no-image');
                },
                { once: true }
            );
            card.append(image);
        } else {
            const fallback = document.createElement('div');
            fallback.className = 'story-card__image-fallback';
            fallback.setAttribute('aria-hidden', 'true');
            card.append(fallback);
        }

        const content = document.createElement('div');
        content.className = 'story-card__content';

        const eyebrow = document.createElement('p');
        eyebrow.className = 'story-card__eyebrow';
        eyebrow.textContent = 'Notícia ambiental';

        const heading = document.createElement('h3');
        heading.className = 'story-card__title';
        const link = document.createElement('a');
        link.className = 'story-card__link';
        link.href = articleURL;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = title;
        heading.append(link);

        const meta = document.createElement('p');
        meta.className = 'story-card__meta';

        const domain = document.createElement('span');
        domain.className = 'story-card__domain';
        const rawDomain = typeof article.domain === 'string' ? article.domain : '';
        domain.textContent = rawDomain || new URL(articleURL).hostname.replace(/^www\./, '');
        meta.append(domain);

        const date = formatDate(article.publishedAt);
        if (date) {
            const dateLabel = document.createElement('span');
            dateLabel.textContent = `· Publicado em ${date}`;
            meta.append(dateLabel);
        }

        content.append(eyebrow, heading, meta);
        card.append(content);
        return card;
    }

    function renderStories(articles) {
        const validArticles = articles.map(createStoryCard).filter(Boolean).slice(0, 3);
        if (!validArticles.length) {
            storyRegion.setAttribute('aria-busy', 'false');
            makeMessage('Não há notícias cadastradas para este continente no arquivo local.');
            return;
        }

        storyRegion.replaceChildren(...validArticles);
        storyRegion.setAttribute('aria-busy', 'false');
    }

    function loadStories(index, requestId, retry = false) {
        if (!retry && newsCache.has(index)) {
            renderStories(newsCache.get(index));
            return;
        }

        storyRegion.setAttribute('aria-busy', 'true');
        makeMessage('Carregando notícias ambientais…');

        try {
            const articles = window.ecotechNewsData?.[continents[index].slug];
            if (!Array.isArray(articles)) {
                throw new Error(`Não há notícias cadastradas para ${continents[index].name}.`);
            }
            if (requestId !== selectionId) return;

            newsCache.set(index, articles);
            renderStories(articles);
        } catch (error) {
            if (requestId !== selectionId) return;

            storyRegion.setAttribute('aria-busy', 'false');
            const message = error.message || 'Não foi possível carregar as notícias locais.';
            makeMessage(message, 'Tentar novamente');
        }
    }

    function selectContinent(index, retry = false) {
        const nextIndex = (index + continents.length) % continents.length;
        if (nextIndex === selectedIndex && newsCache.has(nextIndex) && !retry) return;

        const continent = continents[nextIndex];
        selectedIndex = nextIndex;
        selectionId += 1;

        heading.textContent = continent.name;
        description.textContent = continent.description;
        currentIndex.textContent = String(nextIndex + 1).padStart(2, '0');
        navButtons.forEach((button, buttonIndex) => {
            const isActive = buttonIndex === nextIndex;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
        progress.setAttribute('aria-valuenow', String(nextIndex + 1));
        progressFill.style.width = `${((nextIndex + 1) / continents.length) * 100}%`;
        updateMap(nextIndex);

        window.clearTimeout(changeTimer);
        storyRegion.classList.add('is-changing');
        changeTimer = window.setTimeout(() => storyRegion.classList.remove('is-changing'), 220);

        loadStories(nextIndex, selectionId, retry);
    }

    navButtons.forEach((button) => {
        button.addEventListener('click', () =>
            selectContinent(Number(button.dataset.continentIndex))
        );
    });
    previousButton.addEventListener('click', () => selectContinent(selectedIndex - 1));
    nextButton.addEventListener('click', () => selectContinent(selectedIndex + 1));

    storyRegion.addEventListener('click', (event) => {
        if (event.target.closest('[data-retry]')) selectContinent(selectedIndex, true);
    });

    storyRegion.addEventListener('keydown', (event) => {
        if (event.target.closest('a, button')) return;
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            selectContinent(selectedIndex - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            selectContinent(selectedIndex + 1);
        }
    });

    let touchStartX = null;
    let touchStartedInStories = false;
    explorer.addEventListener(
        'touchstart',
        (event) => {
            if (event.target.closest('.continentes__nav, .continentes__arrows')) {
                return;
            }
            touchStartedInStories = Boolean(event.target.closest('.continentes__stories'));
            touchStartX = event.changedTouches[0].clientX;
        },
        { passive: true }
    );
    explorer.addEventListener(
        'touchend',
        (event) => {
            if (touchStartX === null) return;
            const delta = event.changedTouches[0].clientX - touchStartX;
            touchStartX = null;
            if (Math.abs(delta) < 55) return;

            if (touchStartedInStories) {
                const atStart = storyRegion.scrollLeft <= 2;
                const atEnd =
                    storyRegion.scrollLeft + storyRegion.clientWidth >= storyRegion.scrollWidth - 2;
                if ((delta > 0 && atStart) || (delta < 0 && atEnd)) {
                    selectContinent(selectedIndex + (delta < 0 ? 1 : -1));
                }
                touchStartedInStories = false;
                return;
            }

            selectContinent(selectedIndex + (delta < 0 ? 1 : -1));
        },
        { passive: true }
    );
    explorer.addEventListener('touchcancel', () => {
        touchStartX = null;
        touchStartedInStories = false;
    });

    menuToggle.addEventListener('click', () => {
        setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', (event) => {
        if (event.target.closest('a')) setMenuOpen(false);
    });
    document.addEventListener('click', (event) => {
        if (
            menuToggle.getAttribute('aria-expanded') === 'true' &&
            !menu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            setMenuOpen(false);
        }
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false, true);
        }
    });

    updateMap(selectedIndex);
    loadWorldMap();
    selectContinent(selectedIndex);
})();
