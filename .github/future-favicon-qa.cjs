#!/usr/bin/env node
'use strict';
// Future-build favicon contract. Historical HTML is read-only unless separately authorized.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const sourcePath = 'assets/shared/rtf-compass-favicon.svg';
const masterPath = 'templates/wayfinder-master.html';
const dayPath = /^(Tech|CS|AAVTC)\/\d{7}\.html$/;
const original = fs.readFileSync(path.join(root, sourcePath), 'utf8').trim();
const expectedIcon = 'https://rtf-studios.github.io/wayfinder-preview/' + sourcePath;
const master = fs.readFileSync(path.join(root, masterPath), 'utf8');

function inspect(file, html) {
  const problems = [];
  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i);
  if (!title || title[1].trim() !== 'RTF Learning Guide') problems.push('browser title must be RTF Learning Guide');
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]).filter(x=>/\brel\s*=\s*["']icon["']/i.test(x));
  if (links.length !== 1) problems.push('exactly one favicon link required');
  if (links.length === 1) {
    const tag = links[0];
    if (!/\btype\s*=\s*["']image\/svg\+xml["']/i.test(tag)) problems.push('favicon type must be image/svg+xml');
    const href = tag.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1];
    if (!href || !href.startsWith('data:image/svg+xml;base64,')) problems.push('favicon must embed approved SVG as base64 for offline use');
    else {
      const b64 = href.slice('data:image/svg+xml;base64,'.length);
      if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(b64)) problems.push('favicon base64 is invalid');
      else if (Buffer.from(b64, 'base64').toString('utf8').trim() !== original) problems.push('favicon differs from assets/shared/rtf-compass-favicon.svg');
    }
  }
  return problems.map(x=>file+': '+x);
}
function selfTest() {
  const correct = '<!doctype html><title>RTF Learning Guide</title><link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,'+Buffer.from(original).toString('base64')+'">';
  assert.deepEqual(inspect('Tech/3999999.html', correct), []);
  for (const wrong of [
    correct.replace('RTF Learning Guide', 'Generic Lesson'),
    correct.replace('image/svg+xml', 'image/png'),
    correct.replace(Buffer.from(original).toString('base64'), Buffer.from('<svg/>').toString('base64')),
    correct.replace(/<link rel="icon"[^>]*>/, '<link rel="icon" href="data:image/svg+xml,%3Csvg/%3E">'),
    correct+'<link rel="icon" type="image/svg+xml" href="'+expectedIcon+'">'
  ]) assert.ok(inspect('Tech/3999999.html',wrong).length,'bad favicon/title must fail');
}
function changedFiles(){
  const base = process.env.BASE_SHA || process.env.GITHUB_EVENT_BEFORE;
  let range;
  if (base && !/^0+$/.test(base)) range = [base, process.env.GITHUB_SHA || 'HEAD'];
  else range = ['HEAD^','HEAD'];
  const names = cp.execFileSync('git',['diff','--name-only',...range],{cwd:root,encoding:'utf8'}).trim();
  return names ? names.split(/\r?\n/).filter(x=>dayPath.test(x)) : [];
}
function main(){
  selfTest();
  assert.ok(original.startsWith('<svg') && original.includes('</svg>'), 'approved SVG source missing or malformed');
  assert.ok(master.includes('<title>RTF Learning Guide</title>'), 'master tab title incorrect');
  assert.ok(master.includes('type="image/svg+xml" href="'+expectedIcon+'"'), 'master favicon must reference approved source');
  const args = process.argv.slice(2);
  const files = args.filter(x=>dayPath.test(x));
  const targets = files.length ? files : changedFiles();
  const errors=[];
  for(const file of targets) {
    const p = path.join(root,file);
    if(!fs.existsSync(p)){errors.push(file+': changed guide missing');continue;}
    errors.push(...inspect(file,fs.readFileSync(p,'utf8')));
  }
  console.log(JSON.stringify({status:errors.length?'FAIL':'PASS',checked:targets,source:sourcePath,errors},null,2));
  if(errors.length)process.exitCode=1;
}
if(require.main===module)main();
module.exports={inspect,selfTest};
