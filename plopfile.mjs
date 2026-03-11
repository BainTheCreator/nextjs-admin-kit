import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname);

/** Base directory for generated slices (e.g. '' or 'src'). */
const BASE_DIR = '';

function dashCase(str) {
    if (!str || typeof str !== 'string') return '';
    return str
        .trim()
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/[\s_]+/g, '-')
        .toLowerCase();
}

export default function (plop) {
    plop.setHelper('dashCasePath', (p) => {
        if (!p) return '';
        return p
            .split('/')
            .filter(Boolean)
            .map((s) => dashCase(s))
            .join('/');
    });

    plop.setHelper('constantCase', (str) => {
        if (!str || typeof str !== 'string') return '';
        return str
            .replace(/([a-z])([A-Z])/g, '$1_$2')
            .replace(/[\s-]+/g, '_')
            .toUpperCase();
    });

    plop.setActionType('updateParentIndices', function (answers) {
        const layer = answers.layer;
        const pathInput = answers.path ?? '';
        const name = answers.name;
        const dashCaseName = dashCase(name);
        const pathSegments = pathInput
            ? pathInput
                  .split('/')
                  .filter(Boolean)
                  .map((s) => dashCase(s))
            : [];
        const allSegments = [...pathSegments, dashCaseName];

        const root = path.join(projectRoot, BASE_DIR, layer);

        for (let i = 0; i < allSegments.length; i++) {
            const segmentToAdd = allSegments[i];
            const parentDir =
                i === 0 ? root : path.join(root, ...allSegments.slice(0, i));
            const indexPath = path.join(parentDir, 'index.ts');

            const exportLine = `export * from './${segmentToAdd}';\n`;
            const exportLineTrimmed = exportLine.trim();

            let content = '';
            try {
                content = fs.readFileSync(indexPath, 'utf8');
            } catch {
                content = '';
            }

            if (content.includes(exportLineTrimmed)) continue;

            fs.mkdirSync(parentDir, { recursive: true });
            const newContent =
                content.trimEnd() + (content ? '\n' : '') + exportLine;
            fs.writeFileSync(indexPath, newContent, 'utf8');
        }

        return 'Обновлены родительские index.ts до корня слоя';
    });

    plop.setGenerator('slice', {
        description:
            'Создание FSD-слайса для Next.js: подпапки и индексация до корня слоя',
        prompts: [
            {
                type: 'list',
                name: 'layer',
                message: 'Выберите слой:',
                choices: ['features', 'entities', 'widgets', 'shared/ui'],
            },
            {
                type: 'input',
                name: 'path',
                message:
                    'Путь внутри слоя (подпапки через /, например admin или admin/panel):',
                default: '',
            },
            {
                type: 'input',
                name: 'name',
                message: 'Название slice (компонента):',
                validate: (value) =>
                    value ? true : 'Название slice обязательно',
            },
            {
                type: 'checkbox',
                name: 'segments',
                message: 'Выберите сегменты:',
                choices: [
                    { name: 'ui', checked: true },
                    { name: 'types', checked: true },
                    { name: 'api', checked: false },
                    { name: 'config', checked: false },
                ],
            },
        ],
        actions: (data) => {
            const actions = [];
            const basePath = BASE_DIR ? `${BASE_DIR}/` : '';
            const base = data.path
                ? `${basePath}{{layer}}/{{dashCasePath path}}/{{dashCase name}}`
                : `${basePath}{{layer}}/{{dashCase name}}`;

            // ─── UI (основной компонент в ui/, Tailwind CSS) ───
            if (data.segments.includes('ui')) {
                actions.push({
                    type: 'add',
                    path: `${base}/ui/{{dashCase name}}.tsx`,
                    template: [
                        '"use client";',
                        '',
                        'export const {{pascalCase name}} = () => {',
                        '    return (',
                        '        <div className="">',
                        '            <p>{{dashCase name}} works!</p>',
                        '        </div>',
                        '    );',
                        '};',
                        '',
                    ].join('\n'),
                });
            }

            // ─── Types ───
            if (data.segments.includes('types')) {
                actions.push({
                    type: 'add',
                    path: `${base}/types/{{dashCase name}}.props.ts`,
                    template: [
                        'export interface {{pascalCase name}}Props {',
                        '    className?: string;',
                        '}',
                        '',
                    ].join('\n'),
                });
                actions.push({
                    type: 'add',
                    path: `${base}/types/index.ts`,
                    template:
                        "export * from './{{dashCase name}}.props';\n",
                });
            }

            // ─── API (React Query / data hook) ───
            if (data.segments.includes('api')) {
                actions.push({
                    type: 'add',
                    path: `${base}/api/use-{{dashCase name}}.ts`,
                    template: [
                        "import { useQuery } from '@tanstack/react-query';",
                        '',
                        'export const use{{pascalCase name}} = () => {',
                        '    return useQuery({',
                        "        queryKey: ['{{dashCase name}}'],",
                        '        queryFn: async () => {',
                        "            // TODO: fetch data",
                        '            return null;',
                        '        },',
                        '    });',
                        '};',
                        '',
                    ].join('\n'),
                });
            }

            // ─── Config ───
            if (data.segments.includes('config')) {
                actions.push({
                    type: 'add',
                    path: `${base}/config/index.ts`,
                    template: [
                        'export const {{constantCase name}}_CONFIG = {};',
                        '',
                    ].join('\n'),
                });
            }

            // ─── Index: только публичный экспорт UI ───
            if (data.segments.includes('ui')) {
                actions.push({
                    type: 'add',
                    path: `${base}/index.ts`,
                    template:
                        "export * from './ui/{{dashCase name}}';\n",
                });
            }

            // ─── Дополнение родительских index.ts до корня слоя ───
            actions.push({
                type: 'updateParentIndices',
            });

            return actions;
        },
    });
}
