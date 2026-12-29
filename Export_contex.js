
const fs = require('fs');
const path = require('path');

// Nombre del archivo final
const OUTPUT_FILE = 'contexto_proyecto_react.md';
const ROOT_DIR = __dirname;

// Carpetas que no queremos incluir
const IGNORE_DIRS = [
    'node_modules',
    'dist',
    'build',
    '.git',
    '.vscode',
    '.idea',
    '.vite',
    '.cache',
    '.next',
    'coverage',
    'out',
    '.vercel',
    '.netlify',
    'assets',
    '__tests__'
];

// Archivos que no queremos incluir
const IGNORE_FILES = [
    'package-lock.json',
    'yarn.lock',
    'pnpm-lock.yaml',
    'bun.lock',
    'bun.lockb',
    'export_context.js',
    'export_context.cjs',
    OUTPUT_FILE
];

// Extensiones permitidas
const ALLOWED_EXTENSIONS = [
    '.js',
    '.jsx',
    '.ts',
    '.tsx',
    '.css',
    '.scss',
    '.json',
    '.html',
    '.md',
    '.svg',
    '.yaml',
    '.yml'
];

function buildContext(currentPath) {
    const items = fs.readdirSync(currentPath);

    for (const item of items) {
        const itemPath = path.join(currentPath, item);

        try {
            const stat = fs.lstatSync(itemPath);

            // Evitar enlaces simbolicos
            if (stat.isSymbolicLink()) continue;

            // Evitar archivos de variables de entorno
            if (item.startsWith('.env')) continue;

            if (stat.isDirectory()) {
                if (!IGNORE_DIRS.includes(item)) {
                    buildContext(itemPath);
                }
            } else {
                const ext = path.extname(item).toLowerCase();

                const isAllowedExtension =
                    ALLOWED_EXTENSIONS.includes(ext);

                // Archivos especiales de configuracion
                const isConfigFile = [
                    '.gitignore',
                    '.npmrc',
                    '.prettierrc',
                    '.eslintrc'
                ].includes(item);

                if (
                    !IGNORE_FILES.includes(item) &&
                    (isAllowedExtension || isConfigFile)
                ) {
                    const content = fs.readFileSync(itemPath, 'utf8');

                    const relativePath = path.relative(
                        ROOT_DIR,
                        itemPath
                    );

                    const separator =
                        '\n\n================================================\n';

                    const fileHeader =
                        `\nARCHIVO: ${relativePath}\n` +
                        '================================================\n\n';

                    fs.appendFileSync(
                        path.join(ROOT_DIR, OUTPUT_FILE),
                        separator + fileHeader + content
                    );
                }
            }
        } catch (error) {
            console.error(
                `Error leyendo ${itemPath}:`,
                error.message
            );
        }
    }
}

// 1. Inicializar el archivo de salida
fs.writeFileSync(
    path.join(ROOT_DIR, OUTPUT_FILE),
    '# Contexto Completo del Proyecto React + Vite + Tailwind CSS\n'
);

console.log('Recopilando codigo del proyecto...');

// 2. Ejecutar la lectura
buildContext(ROOT_DIR);

// 3. Mostrar resultado
console.log(
    `Listo! Todo el contexto se ha guardado en: ${OUTPUT_FILE}`
);
