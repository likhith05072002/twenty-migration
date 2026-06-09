import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const manifestPath = join(__dirname, '.twenty/output/manifest.json');

const d = JSON.parse(readFileSync(manifestPath, 'utf8'));

// Fix logic function paths
for (const lf of d.logicFunctions || []) {
  for (const key of ['builtHandlerPath', 'sourceHandlerPath']) {
    if (lf[key]) lf[key] = lf[key].replaceAll('\\', '/');
  }
}

// Fix front component paths
for (const fc of d.frontComponents || []) {
  for (const key of ['builtPath', 'sourcePath', 'path']) {
    if (fc[key]) fc[key] = fc[key].replaceAll('\\', '/');
  }
}

// Fix RELATION fields: move targetObjectUniversalIdentifier and targetFieldUniversalIdentifier
// from universalSettings to top-level keys the server expects
for (const obj of d.objects || []) {
  for (const field of obj.fields || []) {
    if (field.type === 'RELATION' && field.universalSettings) {
      const us = field.universalSettings;
      if (us.targetObjectUniversalIdentifier) {
        field.relationTargetObjectMetadataUniversalIdentifier = us.targetObjectUniversalIdentifier;
        delete us.targetObjectUniversalIdentifier;
      }
      if (us.targetFieldUniversalIdentifier) {
        field.relationTargetFieldMetadataUniversalIdentifier = us.targetFieldUniversalIdentifier;
        delete us.targetFieldUniversalIdentifier;
      }
    }
  }
}

// Fix any other string fields in the whole manifest recursively
function fixSlashes(obj) {
  if (typeof obj === 'string') return obj.replaceAll('\\', '/');
  if (Array.isArray(obj)) return obj.map(fixSlashes);
  if (obj && typeof obj === 'object') {
    for (const k of Object.keys(obj)) obj[k] = fixSlashes(obj[k]);
  }
  return obj;
}

const fixed = fixSlashes(d);
writeFileSync(manifestPath, JSON.stringify(fixed, null, 2));
console.log('Done - all manifest paths fixed');
