import {defineConfig} from 'vite';
export default defineConfig({root:'harness',base:'./',build:{outDir:'../review',emptyOutDir:true,assetsInlineLimit:0},server:{fs:{allow:['.']}}});
