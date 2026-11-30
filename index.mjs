import express from 'express';
import kleur from 'kleur';
import _ from 'lodash';
import mkdirp from 'mkdirp';

const app = express();
app.get('/', (_req, res) => res.send('ok'));

console.log(kleur.green('Dependency fixture is running.'));
console.log('Installed packages:', kleur.cyan('express@4.17.1, kleur@4.1.5, lodash@4.17.15, mkdirp@0.5.1'));
console.log('lodash merge:', JSON.stringify(_.merge({ a: 1 }, { b: 2 })));
console.log('mkdirp loaded:', typeof mkdirp === 'function');
console.log('Runtime-fetched package: run `node runtime-fetch.mjs`');
console.log('Bundled executable: run `./bin/bundled-tool --version`');
