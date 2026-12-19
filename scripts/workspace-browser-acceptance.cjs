/* Run only against a fresh, disposable loopback demo fixture without credentials. */
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const axe=require.resolve(process.env.AXE_MODULE || 'axe-core/axe.min.js');
const base = new URL(process.env.WORKSPACE_ACCEPTANCE_URL || 'http://127.0.0.1:4190/');
assert.equal(base.hostname, '127.0.0.1', 'Loopback fixture only');
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox","--disable-dev-shm-usage"]} : {})});
 const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce',bypassCSP:true});
 page.setDefaultTimeout(8000);
 const errors=[], audits=[];let checks=0;
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',r=>new URL(r.request().url()).origin===base.origin?r.continue():r.abort());
 async function audit(label){await page.addScriptTag({path:axe});const result=await page.evaluate(async()=>await axe.run({runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']}));audits.push({label,violations:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.slice(0,8).map(n=>({target:n.target,summary:n.failureSummary}))}))});}
 try {
 const meta=await (await page.request.get(new URL('/api/meta',base).href)).json();
 assert.equal(meta.mode, 'demo');
 assert.equal((await (await page.request.get(new URL('/api/portfolio',base).href)).json()).length,0,'Use a fresh disposable demo fixture');
 await page.goto(base.href);
 await page.getByRole('button',{name:'Generate Daily Plan'}).waitFor();
 await page.getByRole('button',{name:'Generate Daily Plan'}).click();
 await page.locator('.issue-table tbody tr').first().waitFor();
 assert.ok(await page.locator('.issue-table tbody tr').count()>0);checks++;
 await audit('dashboard');
 await page.getByRole('button',{name:'Pricing',exact:true}).click();
 await page.getByRole('button',{name:'Switch to Career',exact:true}).click();
 await page.getByRole('button',{name:'Current plan'}).waitFor();checks++;
 await audit('pricing');
 await page.getByRole('button',{name:'Dashboard',exact:true}).click();
 await page.getByRole('button',{name:/Level 2: Draft Mode/}).click();
 await page.getByRole('button',{name:/Level 2: Draft Mode/}).filter({hasText:'Draft Mode'}).waitFor();
 await page.getByRole('button',{name:'Generate local draft package'}).click();
 await page.getByLabel('Branch name').waitFor();checks++;
 await page.getByRole('button',{name:'Save to Portfolio',exact:true}).click();
 await page.getByRole('button',{name:'Save entry',exact:true}).waitFor();checks++;
 await page.locator('#portfolio-notes').fill('Synthetic local acceptance record');
 await page.getByRole('button',{name:'Save entry',exact:true}).click();await page.waitForTimeout(300);checks++;
 await audit('portfolio editor');
 const saved=await (await page.request.get(new URL('/api/portfolio',base).href)).json();
 assert.equal(saved[0].notes,'Synthetic local acceptance record');checks++;
 await page.getByRole('button',{name:'Proof of Work',exact:true}).click();
 await Promise.all([page.waitForResponse(r=>r.url().includes('/api/')&&r.url().includes('resume')&&r.status()===200),page.getByRole('button',{name:'Export GitHub resume'}).click()]);
 await page.locator('pre').filter({hasText:'GitHub'}).count(); const resume = await page.locator('pre').last().textContent(); assert.ok(resume&&!resume.includes('Export a GitHub resume to preview')); checks++;
 await audit('proof');
 await page.getByRole('button',{name:'Dashboard',exact:true}).click();
 await page.getByRole('button',{name:'Delete',exact:true}).click();
 await page.getByRole('button',{name:'Save entry',exact:true}).waitFor({state:'hidden'});
 const remaining=await (await page.request.get(new URL('/api/portfolio',base).href)).json();
 assert.equal(remaining.length,0);checks++;
 for (const width of [390,320]){await page.setViewportSize({width,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'width '+width);checks++;}
 const blocked=await page.request.post(new URL('/api/create-planning-issue',base).href,{data:{title:'synthetic'}});assert.equal(blocked.status(),403);checks++;
 }finally{console.log(JSON.stringify({checks,errors,audits},null,2));await browser.close();}
 assert.deepEqual(errors,[]);
 assert.ok(audits.every(a=>a.violations.length===0),'Accessibility violations');
})().catch(e=>{console.error(e);process.exitCode=1});
