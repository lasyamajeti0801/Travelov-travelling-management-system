import * as fs from 'fs';
import * as path from 'path';

interface LocResult {
  frontendLoc: number;
  backendLoc: number;
  adminLoc: number;
  partnerLoc: number;
  aiLoc: number;
  sharedLoc: number;
  testsLoc: number;
  infraLoc: number;
  totalLoc: number;
  totalFiles: number;
  totalModules: number;
  totalTestFiles: number;
}

const EXCLUDED_DIRS = new Set([
  'node_modules',
  'build',
  'dist',
  '.next',
  'coverage',
  '.git',
  '.idea',
  '.vscode',
  'temp',
  'tmp',
  'scratch'
]);

const VALID_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.json',
  '.sql',
  '.css',
  '.scss',
  '.html',
  '.yaml',
  '.yml',
  '.sh',
  '.ps1',
  '.dockerfile',
  'Dockerfile'
]);

function countLinesInFile(filePath: string): number {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split(/\r\n|\r|\n/);
    let meaningfulLines = 0;
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.length > 0) {
        meaningfulLines++;
      }
    }
    return meaningfulLines;
  } catch {
    return 0;
  }
}

function scanDirectory(dir: string, categoryMap: { [cat: string]: number }, stats: { files: number; testFiles: number }): void {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relativePath = path.relative(process.cwd(), fullPath).replace(/\\/g, '/');

    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name)) continue;
      scanDirectory(fullPath, categoryMap, stats);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      const isDockerfile = entry.name.toLowerCase() === 'dockerfile';
      if (!VALID_EXTENSIONS.has(ext) && !isDockerfile) continue;

      const lines = countLinesInFile(fullPath);
      stats.files++;

      const isTest = relativePath.includes('test') || entry.name.includes('.test.') || entry.name.includes('.spec.');
      if (isTest) {
        stats.testFiles++;
        categoryMap['tests'] = (categoryMap['tests'] || 0) + lines;
      } else if (relativePath.startsWith('apps/web') || relativePath.startsWith('apps/mobile')) {
        categoryMap['frontend'] = (categoryMap['frontend'] || 0) + lines;
      } else if (relativePath.startsWith('apps/admin')) {
        categoryMap['admin'] = (categoryMap['admin'] || 0) + lines;
      } else if (relativePath.startsWith('apps/partner')) {
        categoryMap['partner'] = (categoryMap['partner'] || 0) + lines;
      } else if (relativePath.includes('ai-planner') || relativePath.includes('algorithms') || relativePath.includes('recommendations')) {
        categoryMap['ai'] = (categoryMap['ai'] || 0) + lines;
      } else if (relativePath.startsWith('backend/')) {
        categoryMap['backend'] = (categoryMap['backend'] || 0) + lines;
      } else if (relativePath.startsWith('packages/')) {
        categoryMap['shared'] = (categoryMap['shared'] || 0) + lines;
      } else if (relativePath.startsWith('infrastructure/') || relativePath.startsWith('docker')) {
        categoryMap['infra'] = (categoryMap['infra'] || 0) + lines;
      } else {
        categoryMap['shared'] = (categoryMap['shared'] || 0) + lines;
      }
    }
  }
}

export function calculateLoc(): LocResult {
  const categoryMap: { [cat: string]: number } = {
    frontend: 0,
    backend: 0,
    admin: 0,
    partner: 0,
    ai: 0,
    shared: 0,
    tests: 0,
    infra: 0
  };
  const stats = { files: 0, testFiles: 0 };

  const targets = ['apps', 'backend', 'packages', 'data', 'tests', 'infrastructure', 'scripts'];
  for (const target of targets) {
    scanDirectory(path.join(process.cwd(), target), categoryMap, stats);
  }

  const totalLoc = Object.values(categoryMap).reduce((a, b) => a + b, 0);

  // Count distinct module directories in backend and packages
  let totalModules = 0;
  const backendSrc = path.join(process.cwd(), 'backend', 'src');
  if (fs.existsSync(backendSrc)) {
    totalModules += fs.readdirSync(backendSrc).filter(f => fs.statSync(path.join(backendSrc, f)).isDirectory()).length;
  }
  const packagesDir = path.join(process.cwd(), 'packages');
  if (fs.existsSync(packagesDir)) {
    totalModules += fs.readdirSync(packagesDir).filter(f => fs.statSync(path.join(packagesDir, f)).isDirectory()).length;
  }

  return {
    frontendLoc: categoryMap['frontend'] || 0,
    backendLoc: categoryMap['backend'] || 0,
    adminLoc: categoryMap['admin'] || 0,
    partnerLoc: categoryMap['partner'] || 0,
    aiLoc: categoryMap['ai'] || 0,
    sharedLoc: categoryMap['shared'] || 0,
    testsLoc: categoryMap['tests'] || 0,
    infraLoc: categoryMap['infra'] || 0,
    totalLoc,
    totalFiles: stats.files,
    totalModules,
    totalTestFiles: stats.testFiles
  };
}

export function printLocMetrics(): void {
  const metrics = calculateLoc();
  console.log('================================================');
  console.log('TRAVELOV CODEBASE METRICS');
  console.log('================================================\n');
  console.log(`Frontend LOC:         ${metrics.frontendLoc.toLocaleString()}`);
  console.log(`Backend LOC:          ${metrics.backendLoc.toLocaleString()}`);
  console.log(`Admin LOC:            ${metrics.adminLoc.toLocaleString()}`);
  console.log(`Partner LOC:          ${metrics.partnerLoc.toLocaleString()}`);
  console.log(`AI LOC:               ${metrics.aiLoc.toLocaleString()}`);
  console.log(`Shared LOC:           ${metrics.sharedLoc.toLocaleString()}`);
  console.log(`Tests LOC:            ${metrics.testsLoc.toLocaleString()}`);
  console.log(`Infrastructure LOC:   ${metrics.infraLoc.toLocaleString()}\n`);
  console.log(`TOTAL SOURCE LOC:     ${metrics.totalLoc.toLocaleString()}\n`);
  console.log(`Files:                ${metrics.totalFiles.toLocaleString()}`);
  console.log(`Modules:              ${metrics.totalModules.toLocaleString()}`);
  console.log(`Test Files:           ${metrics.totalTestFiles.toLocaleString()}\n`);
  console.log('================================================');
}

if (require.main === module || process.argv[1]?.includes('count-loc')) {
  printLocMetrics();
}
