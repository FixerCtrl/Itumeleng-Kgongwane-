import { cp, mkdir, readdir } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const outputDirectory = resolve(process.argv[2] || 'dist');
const rootDirectory = process.cwd();
if (outputDirectory === rootDirectory || !outputDirectory.startsWith(`${rootDirectory}/`)) {
  throw new Error('Build output must be a directory inside the repository and cannot be the repository root.');
}

await mkdir(outputDirectory, { recursive: true });
const copyFiles = async (sourceDirectory, extensions) => {
  const entries = await readdir(sourceDirectory, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile() || !extensions.has(extname(entry.name))) continue;
    await cp(join(sourceDirectory, entry.name), join(outputDirectory, entry.name));
  }
};

await copyFiles(join(rootDirectory, 'pages'), new Set(['.html']));
await copyFiles(join(rootDirectory, 'assets', 'js'), new Set(['.js']));
await cp(join(rootDirectory, 'assets', 'css', 'style.css'), join(outputDirectory, 'style.css'));
await cp(join(rootDirectory, 'data', 'content.json'), join(outputDirectory, 'content.json'));
await cp(join(rootDirectory, 'assets', 'images'), join(outputDirectory, 'images'), { recursive: true });

const rootFiles = await readdir(rootDirectory, { withFileTypes: true });
for (const entry of rootFiles) {
  if (!entry.isFile() || !['.xml', '.txt'].includes(extname(entry.name))) continue;
  await cp(join(rootDirectory, entry.name), join(outputDirectory, entry.name));
}

console.log(`Assembled the public site in ${outputDirectory}.`);
