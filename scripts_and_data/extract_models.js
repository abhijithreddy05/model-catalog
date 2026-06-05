import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dirs = ['claude model catalog', 'gemini_models', 'openai_models'];
const models = [];

dirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.txt') && !f.includes('control_params') && !f.includes('template'));
    files.forEach(file => {
      const content = fs.readFileSync(path.join(dirPath, file), 'utf8');
      if (!content.includes('TABLE 1 — MODEL CATALOG')) return;

      const model = {
        id: file.replace('.txt', ''),
        identity: {},
        access: {},
        size: {},
        capability: {},
        pricing: {},
        classify: {},
        benchmarks: [],
        capability_scores: []
      };

      const lines = content.split('\n');
      let currentSection = null;
      let lastGroup = null;
      let lastParam = null;

      lines.forEach(line => {
        if (line.includes('TABLE 1 — MODEL CATALOG')) currentSection = 'catalog';
        else if (line.includes('STANDARD BENCHMARKS')) currentSection = 'benchmarks';
        else if (line.includes('CAPABILITY SCORES')) currentSection = 'capability_scores';
        else if (line.includes('SOURCES') || line.includes('DATA QUALITY NOTES')) currentSection = 'sources';

        if (currentSection === 'catalog') {
          const match = line.match(/^\s*(\d+)\s*\|\s*([A-Za-z]+)\s*\|\s*([\w_]+)\s*\|\s*(.*)$/);
          if (match) {
            lastGroup = match[2].toLowerCase();
            lastParam = match[3];
            let value = match[4].trim();
            if (model[lastGroup]) {
              model[lastGroup][lastParam] = value;
            }
          } else {
            const contMatch = line.match(/^\s*\|\s*([A-Za-z]*)\s*\|\s*([\w_]*)\s*\|\s*(.*)$/);
            if (contMatch && lastGroup && lastParam) {
              let val = contMatch[3].trim();
              if (val && !val.match(/^---+$/)) {
                if (model[lastGroup]) {
                  model[lastGroup][lastParam] += " " + val;
                }
              }
            }
          }
        } else if (currentSection === 'benchmarks') {
          const match = line.match(/^\s*(\d+)\s*\|\s*([\w_]+)\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*(.*)$/);
          if (match) {
            const benchName = match[2].trim();
            if (benchName !== 'benchmark') {
              model.benchmarks.push({
                benchmark: benchName,
                value: match[3].trim(),
                source: match[4].trim(),
                measured_at: match[5].trim()
              });
            }
          }
        } else if (currentSection === 'capability_scores') {
          const match = line.match(/^\s*(\d+)\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*(.*)$/);
          if (match) {
            const capName = match[2].trim();
            if (capName !== 'capability') {
              let scoreStr = match[3].replace(/[^\d]/g, '');
              model.capability_scores.push({
                capability: capName,
                score: parseInt(scoreStr, 10) || 0,
                label: match[4].trim()
              });
            }
          }
        }
      });

      models.push(model);
    });
  }
});

fs.mkdirSync(path.join(__dirname, 'src', 'data'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'src', 'data', 'models.json'), JSON.stringify(models, null, 2));
console.log(`Extracted ${models.length} models to src/data/models.json.`);
