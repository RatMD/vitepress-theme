import { readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

writeFileSync('theme/config.mjs', stripTypeScriptTypes(readFileSync('theme/config.ts', 'utf8')));
