import {manifest} from './library.mjs';
console.log('Built',(await manifest()).length,'shots');
