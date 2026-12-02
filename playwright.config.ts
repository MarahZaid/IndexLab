import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests',fullyParallel:false,workers:1,timeout:120000,reporter:[['list'],['html',{open:'never'}],['json',{outputFile:'verification/browser-results.json'}]],use:{actionTimeout:20000,baseURL:'http://127.0.0.1:4173',channel:'chrome',headless:true,screenshot:'only-on-failure',trace:'retain-on-failure'},webServer:{command:'node scripts/serve.mjs',url:'http://127.0.0.1:4173',reuseExistingServer:true}});


