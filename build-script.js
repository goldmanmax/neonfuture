const fs = require('fs');
const path = require('path');
const { minify } = require('terser');
const CleanCSS = require('clean-css');

// Конфигурация
const config = {
    src: {
        css: 'css/style.css',
        js: 'js/main.js'
    },
    dist: {
        css: 'css/style.min.css',
        js: 'js/main.min.js'
    }
};

// Минификация CSS
async function minifyCSS() {
    try {
        const css = fs.readFileSync(config.src.css, 'utf8');
        const result = new CleanCSS({
            level: 2,
            rebase: false
        }).minify(css);
        
        fs.writeFileSync(config.dist.css, result.styles);
        console.log(`CSS минифицирован: ${config.src.css} -> ${config.dist.css}`);
        console.log(`Сжато: ${Math.round((1 - result.styles.length / css.length) * 100)}%`);
    } catch (error) {
        console.error('Ошибка минификации CSS:', error);
    }
}

// Минификация JS
async function minifyJS() {
    try {
        const js = fs.readFileSync(config.src.js, 'utf8');
        const result = await minify(js, {
            compress: {
                drop_console: true,
                drop_debugger: true
            },
            mangle: true,
            format: {
                comments: false
            }
        });
        
        fs.writeFileSync(config.dist.js, result.code);
        console.log(`JS минифицирован: ${config.src.js} -> ${config.dist.js}`);
        console.log(`Сжато: ${Math.round((1 - result.code.length / js.length) * 100)}%`);
    } catch (error) {
        console.error('Ошибка минификации JS:', error);
    }
}

// Оптимизация изображений (заглушка)
async function optimizeImages() {
    console.log('Для оптимизации изображений используйте:');
    console.log('  - Sharp (https://sharp.pixelplumbing.com/)');
    console.log('  - ImageMagick (https://imagemagick.org/)');
    console.log('  - Squoosh.app (https://squoosh.app/)');
}

// Создание карты сайта
function createSitemap() {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>https://neonfuture.ru/</loc>
        <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>1.0</priority>
    </url>
    <url>
        <loc>https://neonfuture.ru/#services</loc>
        <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
    </url>
</urlset>`;
    
    fs.writeFileSync('sitemap.xml', sitemap);
    console.log('Sitemap создан: sitemap.xml');
}

// Основная функция
async function build() {
    console.log('🚀 Начало сборки NeonFuture...\n');
    
    // Проверка существования файлов
    if (!fs.existsSync(config.src.css)) {
        console.error(`Файл не найден: ${config.src.css}`);
        return;
    }
    
    if (!fs.existsSync(config.src.js)) {
        console.error(`Файл не найден: ${config.src.js}`);
        return;
    }
    
    // Создание директорий если нет
    ['css', 'js'].forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    });
    
    // Выполнение задач
    await minifyCSS();
    await minifyJS();
    await optimizeImages();
    createSitemap();
    
    console.log('\n✅ Сборка завершена!');
    console.log('\nРекомендации для продакшена:');
    console.log('1. Используйте CDN для статических файлов');
    console.log('2. Настройте кэширование на сервере');
    console.log('3. Включите gzip/brotli сжатие');
    console.log('4. Настройте HTTP/2');
    console.log('5. Добавьте фавиконки разных размеров');
}

// Запуск сборки
build();