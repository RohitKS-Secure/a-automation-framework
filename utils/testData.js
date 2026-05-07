import fs from 'node:fs';
import path from 'node:path';

const filePath = path.resolve(process.cwd(), 'utils', 'testData.json');
const raw = fs.readFileSync(filePath, 'utf-8');
export const testData = JSON.parse(raw);

