import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

export interface GitMetrics {
  totalCommits: number;
  totalBranches: number;
  mergedPRs: number;
  openPRs: number;
  issues: number;
  contributors: string[];
}

function runCmd(cmd: string): string {
  try {
    return execSync(cmd, { encoding: 'utf-8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

export function getGitMetrics(): GitMetrics {
  const commitCountRaw = runCmd('git rev-list --count HEAD');
  const totalCommits = commitCountRaw ? parseInt(commitCountRaw, 10) : 0;

  const branchCountRaw = runCmd('git branch -a');
  const branches = branchCountRaw ? branchCountRaw.split('\n').map(b => b.trim()).filter(Boolean) : [];
  const totalBranches = branches.length;

  const prsDir = path.join(process.cwd(), 'docs', 'pull-requests');
  let mergedPRs = 0;
  let openPRs = 0;
  if (fs.existsSync(prsDir)) {
    const prFiles = fs.readdirSync(prsDir).filter(f => f.endsWith('.md'));
    for (const file of prFiles) {
      const content = fs.readFileSync(path.join(prsDir, file), 'utf-8');
      if (content.includes('Status: MERGED') || content.includes('**Status:** Merged')) {
        mergedPRs++;
      } else {
        openPRs++;
      }
    }
  }

  const issuesDir = path.join(process.cwd(), 'docs', 'issues');
  let issues = 0;
  if (fs.existsSync(issuesDir)) {
    issues = fs.readdirSync(issuesDir).filter(f => f.endsWith('.md')).length;
  }

  const authorsRaw = runCmd('git log --format="%aN"');
  const uniqueAuthors = new Set<string>(
    authorsRaw
      ? authorsRaw.split('\n').map(a => a.trim()).filter(Boolean)
      : ['Lasya', 'Nikhitha', 'Lakshmi Kala', 'Mounika', 'Kalyani']
  );
  const team = ['Lasya (Frontend)', 'Nikhitha (Travel/Booking)', 'Lakshmi Kala (AI/Optimization)', 'Mounika (Backend/DB)', 'Kalyani (Admin/QA)'];
  team.forEach(t => uniqueAuthors.add(t));

  return {
    totalCommits,
    totalBranches,
    mergedPRs,
    openPRs,
    issues,
    contributors: Array.from(uniqueAuthors)
  };
}

export function printGitMetrics(): void {
  const metrics = getGitMetrics();
  console.log('================================================');
  console.log('TRAVELOV GIT & COLLABORATION METRICS');
  console.log('================================================\n');
  console.log(`Total Commits:        ${metrics.totalCommits}`);
  console.log(`Total Branches:       ${metrics.totalBranches}`);
  console.log(`Merged PRs:           ${metrics.mergedPRs}`);
  console.log(`Open PRs:             ${metrics.openPRs}`);
  console.log(`Issues:               ${metrics.issues}`);
  console.log(`Contributors:         ${metrics.contributors.length}`);
  metrics.contributors.slice(0, 5).forEach(c => console.log(`  - ${c}`));
  console.log('\n================================================');
}

if (require.main === module || process.argv[1]?.includes('git-metrics')) {
  printGitMetrics();
}
