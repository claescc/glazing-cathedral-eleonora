import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {resolve, extname} from 'node:path';
import {chromium} from 'playwright';
import {auditTextContrast} from './audit-text-contrast.mjs';
import {auditCathedralMedia} from './audit-media-browser.mjs';
const root=resolve(import.meta.dirname,'..');
let server;
let base=process.env.DESIGN_SYSTEM_BASE_URL;
if(!base){
  server=createServer(async(req,res)=>{
    try{
      const path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
      if(!path.startsWith(root+'/')){res.writeHead(403);res.end();return;}
      const data=await readFile(path);
      const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.avif':'image/avif','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
      res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(data);
    }catch{res.writeHead(404);res.end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  base=`http://127.0.0.1:${server.address().port}/`;
}
const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
// Cold live inspections retain fresh contexts/cache clearing, but pace network
// admission globally so page loads do not burst requests at the Pages host.
const liveRequestInterval=base.startsWith('https://ceramicscathedral.com/')?25:0;
let liveRequestQueue=Promise.resolve();
async function freshPage(options) {
  const page=await browser.newPage({...options,serviceWorkers:'block'});
  if(liveRequestInterval) await page.route('**/*',async route=>{
    liveRequestQueue=liveRequestQueue.then(async()=>{
      if(page.isClosed()||route.request().failure())return;
      await new Promise(resolve=>setTimeout(resolve,liveRequestInterval));
      if(!page.isClosed()) await route.continue().catch(error=>{if(!page.isClosed()&&!route.request().failure())throw error;});
    });
    await liveRequestQueue;
  });
  const session=await page.context().newCDPSession(page);
  await session.send('Network.enable');await session.send('Network.setCacheDisabled',{cacheDisabled:true});await session.send('Network.clearBrowserCache');
  return page;
}
async function settlePageContent(page) {
  if(await page.locator('body').getAttribute('data-page')==='reading') {
    await page.waitForFunction(()=>/\d/.test(document.querySelector('#sourceCount')?.textContent||''));
  }
  if(await page.locator('body').getAttribute('data-page')==='tribute') {
    await page.waitForFunction(()=>/\d/.test(document.querySelector('#family-catalogue .archive-count')?.textContent||''));
  }
  if(await page.locator('body').getAttribute('data-page')==='notebook') {
    await page.waitForFunction(()=>[...document.querySelectorAll('#notebook > details > summary')].some(element=>element.textContent.startsWith('Supplied studio photographs')));
  }
  await page.waitForFunction(()=>document.fonts.status==='loaded');
  const pending=await page.evaluate(async()=>{
    const roots=[document];
    for(let i=0;i<roots.length;i++)for(const element of roots[i].querySelectorAll('*'))if(element.shadowRoot)roots.push(element.shadowRoot);
    const images=roots.flatMap(root=>[...root.querySelectorAll('img')]).filter(image=>image.checkVisibility());
    for(const image of images)image.loading='eager';
    await Promise.race([
      Promise.all(images.map(image=>image.decode().catch(()=>{}))),
      new Promise(resolve=>setTimeout(resolve,20000)),
    ]);
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    return images.filter(image=>!image.complete).map(image=>image.currentSrc||image.src);
  });
  assert.deepEqual(pending,[],'Visible content images must finish loading before full-page capture');
}
async function captureLongPageTiles(page,folder,name,height) {
  if(height<=16000)return [];
  const viewport=page.viewportSize();
  const last=Math.max(0,height-viewport.height);
  const tiles=[];
  await mkdir(`${folder}/${name}-tiles`,{recursive:true});
  for(let next=0;;next+=viewport.height-200){
    const top=Math.min(next,last);
    await page.evaluate(top=>scrollTo({top,behavior:'instant'}),top);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const actual=await page.evaluate(()=>scrollY);
    const path=`${name}-tiles/${String(tiles.length).padStart(3,'0')}.png`;
    await page.screenshot({path:`${folder}/${path}`});
    tiles.push({path,top:actual,bottom:actual+viewport.height});
    if(top===last)break;
  }
  assert.equal(tiles[0].top,0);
  assert.ok(tiles.at(-1).bottom>=height,'Viewport tiles must reach the document end');
  return tiles;
}
async function showFooter(page,footer) {
  await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
  // Scroll/IntersectionObserver callbacks run asynchronously after scrolling.
  // Require both real footer intersection and the resulting utility state.
  await page.waitForFunction(()=>{
    const rect=document.querySelector('.site-footer').getBoundingClientRect();
    const notice=document.querySelector('#constructionNotice');
    const label=notice?.shadowRoot?.querySelector('.cnx-label-group');
    const noticeYielded=!notice||notice.hidden||(label&&getComputedStyle(label).visibility==='hidden');
    return rect.top<innerHeight&&rect.bottom>0&&document.querySelector('.back-to-top')?.hidden&&noticeYielded;
  });
}
async function positionClearNotice(page, {optional=false}={}) {
  await page.evaluate(()=>document.activeElement?.blur());
  const position=await page.evaluate(async()=>{
    const origin=scrollY;
    for(let y=0;y<=13000;y+=100){
      scrollTo({top:y,behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const host=document.querySelector('#constructionNotice'),label=host?.shadowRoot?.querySelector('.cnx-label-group');
      if(label&&!host.hidden&&getComputedStyle(label).visibility==='visible')return scrollY;
    }
    scrollTo({top:origin,behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const label=document.querySelector('#constructionNotice')?.shadowRoot?.querySelector('.cnx-label-group');
    return label&&getComputedStyle(label).visibility==='visible'?scrollY:null;
  });
  if(position===null&&!optional)throw Error('No clear construction Notice position');
  return position;
}

async function checkNoticeReadingClearance() {
 const evidence=[];
 for(const route of ['learn','reading'])for(const width of [320,375,1440])for(const theme of ['light','dark','contrast'])for(const enlarged of [false,true]) {
  const page=await freshPage({viewport:{width,height:667}});
  await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-seen','yes');},theme);
  await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});await settlePageContent(page);
  await page.locator('#constructionNotice .cnx-label-group').waitFor({state:'attached'});
  if(enlarged)await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  const result=await page.evaluate(async()=>{
   let collisions=0,clear=0,yielded=0,first=null;
   for(let y=500;y<=4500;y+=100){
    scrollTo({top:y,behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const label=document.querySelector('#constructionNotice').shadowRoot.querySelector('.cnx-label-group'),b=label.getBoundingClientRect();
    const intersects=r=>r.width>0&&r.height>0&&r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top;
    const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT),range=document.createRange();let n,collision=false;
    while(n=walker.nextNode()){if(!n.textContent.trim()||getComputedStyle(n.parentElement).visibility!=='visible'||!n.parentElement.getClientRects().length)continue;range.selectNodeContents(n);if([...range.getClientRects()].some(intersects)){collision=true;break;}}
    if(!collision)collision=[...document.querySelectorAll('main button,main input,main select,main textarea,main summary,main img,main video,main canvas,main cathedral-media')].some(e=>getComputedStyle(e).visibility==='visible'&&[...e.getClientRects()].some(intersects));
    const shown=getComputedStyle(label).visibility==='visible';if(shown&&collision){collisions++;first??=y;}else if(collision)yielded++;else if(shown)clear++;
   }
   return {collisions,clear,yielded,first};
  });
  evidence.push({route,width,theme,enlarged,...result});console.log(`PASS construction notice clearance ${route}/${width}/${theme}/${enlarged?'200':'100'}%: ${result.clear} clear, ${result.yielded} yielding samples`);
  assert.equal(result.collisions,0,'Floating Notice must not obscure unfocused reading text or controls');
  await page.close();
 }
 await writeFile(resolve(root,'.audit-artifacts/notice-reading-clearance.json'),JSON.stringify(evidence,null,2));
}
async function checkFooterLinks() {
  for(const theme of ['light','dark','contrast'])for(const dismissed of [false,true]) {
    const page=await freshPage({viewport:{width:375,height:900}});
    await page.addInitScript(({theme,dismissed})=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-seen','yes');if(dismissed)sessionStorage.setItem('cathedral-construction-dismissed','yes');},{theme,dismissed});
    await page.goto(`${base}index.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    await settlePageContent(page);await showFooter(page,page.locator('.site-footer'));
    const links=page.locator('.site-footer .footer-links a');
    for(const link of await links.all()) {const hit=await link.evaluate(e=>{const r=e.getBoundingClientRect(),at=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {reachable:e.contains(at),label:e.textContent,bounds:r.toJSON(),hit:at?.outerHTML?.slice(0,250)};});assert.ok(hit.reachable,`${theme}/${dismissed}: footer link ${JSON.stringify(hit)}`);}
    await page.locator('.site-footer a[href="reading.html"]').click();await page.waitForURL(/reading.html$/);
    assert.equal(await page.locator('body').getAttribute('data-page'),'reading');
    await page.close();
  }
  console.log('PASS 6 footer notice states: every link hit-tested, Reading Room navigation activated');
}
async function checkNavigationPresetContract() {
  const evidence=[];
  for(const width of [375,1440])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:900}});
    await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes');},theme);
    await page.goto(`${base}reading.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});await page.evaluate(()=>document.fonts.ready);
    const rooms=page.locator('#roomsButton');
    const paint=()=>rooms.evaluate(e=>{const s=getComputedStyle(e);return {color:s.color,background:s.backgroundColor,shadow:s.boxShadow,weight:getComputedStyle(e.querySelector('b')).fontWeight}});
    // Route activation can start a navigation colour/marker transition after
    // fonts are ready. Compare the settled preset, not an intermediate frame.
    await rooms.evaluate(async e=>{getComputedStyle(e).backgroundColor;await Promise.all(e.getAnimations({subtree:true}).map(animation=>animation.finished));});
    const original=await paint();evidence.push({width,theme,...original});
    await page.locator('.mobile-nav').screenshot({path:resolve(root,`.audit-artifacts/nav-preset-${width}-${theme}.png`)});
    // A native consumer with no Cathedral page attribute, Rooms ID or mobile-nav class.
    await page.evaluate(()=>{
      const fixture=document.createElement('nav');fixture.id='navigationPresetFixture';fixture.className='cnx-bottom-navigation-frame';fixture.dataset.uiComponent='primary-navigation';fixture.setAttribute('aria-label','Alternate consumer');
      fixture.style.cssText='position:fixed;top:120px;left:8px;z-index:200;max-width:calc(100vw - 16px)';fixture.innerHTML='<button type="button" aria-current="location"><b>Sources</b></button>';
      document.body.append(fixture);
    });
    const fixture=page.locator('#navigationPresetFixture'),button=fixture.locator('button');
    assert.deepEqual(await button.evaluate(e=>{const s=getComputedStyle(e);return {color:s.color,background:s.backgroundColor,shadow:s.boxShadow,weight:getComputedStyle(e.querySelector('b')).fontWeight}}),original,'Native consumers share the preset without Cathedral selectors');
    await fixture.evaluate(e=>{e.style.setProperty('--ui-navigation-current-ink','#173e73');e.style.setProperty('--ui-navigation-current-surface','#fff');e.style.setProperty('--ui-navigation-current-marker','4px');e.style.setProperty('--ui-navigation-current-weight','800');});
    await page.waitForFunction(()=>{const s=getComputedStyle(document.querySelector('#navigationPresetFixture button'));return s.backgroundColor==='rgb(255, 255, 255)'&&s.boxShadow.includes(' -4px ')});
    const overridden=await button.evaluate(e=>{const s=getComputedStyle(e);return {color:s.color,background:s.backgroundColor,shadow:s.boxShadow,weight:getComputedStyle(e.querySelector('b')).fontWeight}});
    assert.equal(overridden.color,'rgb(23, 62, 115)');assert.equal(overridden.background,'rgb(255, 255, 255)');assert.match(overridden.shadow,/-4px/);assert.equal(overridden.weight,'800');
    const text=await fixture.evaluate(auditTextContrast);assert.ok(text.tested>0);assert.deepEqual(text.failures,[],'Alternate brand text meets the project 7:1 floor');
    await button.evaluate(e=>e.setAttribute('aria-current','false'));
    await page.waitForFunction(()=>getComputedStyle(document.querySelector('#navigationPresetFixture button')).boxShadow==='none');
    assert.equal(await button.evaluate(e=>getComputedStyle(e).boxShadow),'none','A non-current consumer has no current marker');
    await fixture.evaluate(e=>e.remove());assert.deepEqual(await paint(),original,'An injected local preset does not change the live shell preset');
    await page.close();
  }
  await writeFile(resolve(root,'.audit-artifacts/navigation-preset-evidence.json'),JSON.stringify(evidence,null,2));
  console.log('PASS 6 navigation preset contracts: native consumer, isolated brand override, current-state removal and contrast');
}

async function checkPrimaryNavigation(page, route, width) {
  const expected = ({index:'Home',atlas:'Atlas','glaze-families':'Atlas',recipes:'Recipes',layering:'Recipes',learn:'Learn',masters:width>599?'Hall of Masters':'Rooms',tribute:width>599?'Hall of Masters':'Rooms'})[route] || 'Rooms';
  const state = await page.locator('.mobile-nav').evaluate(nav => {
    const visible = [...nav.children].filter(e => e.checkVisibility());
    return {visibleCurrent:visible.filter(e=>e.hasAttribute('aria-current')).length,active:visible.filter(e => e.classList.contains('active')).map(e => e.textContent.trim()), current:[...nav.querySelectorAll('[aria-current="page"]')].map(e=>e.getAttribute('href'))};
  });
  assert.deepEqual(state.active,[expected],`${route}/${width}: exactly one visible primary section`);
  assert.equal(state.visibleCurrent,1,`${route}/${width}: expose one current primary item`);
  assert.ok(state.current.every(href => href === `${route}.html`),'Only the actual document link can be current page');
  if(expected==='Rooms') {
    const rooms=page.locator('#roomsButton');
    assert.match(await rooms.getAttribute('aria-label'),/current section:/);
    assert.equal(await rooms.getAttribute('aria-current'),'location','The parent section is current location, not the current document');
    await rooms.focus();await rooms.press('Enter');
    const current=page.locator('#roomMenu a[aria-current="page"]');
    assert.equal(await current.count(),1);
    assert.equal(await current.getAttribute('href'),`${route}.html`);
    await page.keyboard.press('Escape');await rooms.evaluate(e=>e.blur());
  }
}
async function checkPrimaryNavigationStates() {
  for(const route of ['index','reading','layering','masters'])for(const width of [375,1440])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:667}});
    await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes');},theme);
    await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    await checkPrimaryNavigation(page,route,width);
    if(route==='masters') {const other=width===375?1440:375;await page.setViewportSize({width:other,height:667});await page.waitForTimeout(100);await checkPrimaryNavigation(page,route,other);}
    await page.close();
  }
  console.log('PASS 24 primary-navigation states, with responsive Masters state changes');
}
async function checkBottomNavigationFrame() {
  const cases=[];
  for(const route of ['index','reading'])for(const width of [320,375])for(const theme of ['light','dark','contrast'])for(const scale of [1,2])cases.push({route,width,height:667,theme,scale});
  for(const theme of ['light','dark','contrast']) {
    for(const scale of [1.25,1.5])cases.push({route:'learn',width:375,height:667,theme,scale});
    cases.push({route:'index',width:320,height:256,theme,scale:2});
    for(const scale of [1,2])for(const [route,width] of [['index',600],['index',700],['reading',1440]])cases.push({route,width,height:900,theme,scale});
  }
  for(const {route,width,height,theme,scale} of cases) {
    const page=await freshPage({viewport:{width,height},reducedMotion:'reduce'});
    await page.addInitScript(({theme,scale})=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes');document.addEventListener('DOMContentLoaded',()=>document.documentElement.style.fontSize=`${scale*100}%`);},{theme,scale});
    await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});await page.evaluate(()=>document.fonts.ready);
    if(route==='reading')await page.waitForFunction(()=>/\d/.test(document.querySelector('#sourceCount')?.textContent||''));
    assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
    const nav=page.locator('.cnx-bottom-navigation-frame');
    const geometry=await nav.evaluate(e=>{const frame=e.getBoundingClientRect();return {frame:frame.toJSON(),padding:parseFloat(getComputedStyle(document.body).paddingBottom),items:[...e.querySelectorAll(':scope>a,:scope>button')].filter(e=>e.checkVisibility()).map(e=>({label:e.textContent.trim(),labelSize:parseFloat(getComputedStyle(e.querySelector('b')).fontSize),rect:e.getBoundingClientRect().toJSON()}))};});
    if(width<600) {
      assert.deepEqual(geometry.items.map(i=>i.label),['Home','Atlas','Recipes','Learn','Rooms']);
      assert.ok(Math.abs(geometry.frame.bottom-height)<1,'Compact frame remains anchored inside the viewport');
      assert.ok(geometry.padding>=geometry.frame.height,'Document clearance contains the complete fixed frame');
      for(const item of geometry.items){const r=item.rect;assert.ok(r.width>=48&&r.height>=48,'Compact target meets the project minimum');assert.ok(r.top>=geometry.frame.top&&r.bottom<=height&&r.left>=0&&r.right<=width,`Entire ${item.label} target stays inside its frame: ${JSON.stringify(r)}`);}
    }else{
      assert.equal(geometry.padding,0,'Expanded pages retain their existing bottom clearance');
      for(const item of geometry.items) {const r=item.rect;assert.ok(r.width>=48*scale&&r.height>=48*scale,'Expanded targets scale with the shared control minimum');assert.ok(item.labelSize>=12*scale,'Expanded navigation labels scale with root text');assert.ok(r.top>=geometry.frame.top&&r.bottom<=geometry.frame.bottom&&r.left>=0&&r.right<=width,`Entire expanded ${item.label} target stays inside its frame`);}
      const flow=await page.evaluate(()=>{const nav=document.querySelector('.cnx-bottom-navigation-frame'),bar=document.querySelector('.threshold>nav'),hero=document.querySelector('.hero');return {barBottom:bar.getBoundingClientRect().bottom,nav:nav.getBoundingClientRect().toJSON(),contentTop:(hero.checkVisibility()?hero:document.querySelector('main')).getBoundingClientRect().top}});
      assert.ok(flow.nav.top>=flow.barBottom,'Expanded navigation follows the actual app bar height');
      assert.ok(flow.contentTop>=flow.nav.bottom,'Expanded content clears all wrapped navigation rows');
    }
    assert.deepEqual((await nav.evaluate(auditTextContrast)).failures,[]);
    const rooms=page.locator('#roomsButton'),r=await rooms.boundingBox();await rooms.click({position:{x:r.width/2,y:r.height-2}});
    await page.waitForFunction(()=>document.querySelector('#roomsButton').getAttribute('aria-expanded')==='true');
    assert.equal(await page.locator('#roomMenu a').first().evaluate(e=>e===document.activeElement),true);
    if(width>=600) {const menu=await page.locator('#roomMenu').boundingBox();assert.ok(menu.y>=geometry.frame.bottom-1,'Expanded room menu starts below the complete navigation frame');await page.locator('#roomMenu a').last().focus();await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));const last=await page.locator('#roomMenu a').last().boundingBox();assert.ok(last.y>=0&&last.y+last.height<=height,'Last room destination can be brought into the viewport');}
    await page.keyboard.press('Escape');assert.equal(await rooms.evaluate(e=>e===document.activeElement),true);
    await rooms.press('Enter');await page.waitForFunction(()=>document.querySelector('#roomsButton').getAttribute('aria-expanded')==='true');await page.keyboard.press('Escape');
    if(width>=600)await page.screenshot({path:resolve(root,`.audit-artifacts/nav-expanded-${route}-${width}-${theme}-${scale*100}.png`)});
    if(width===375)await page.screenshot({path:resolve(root,`.audit-artifacts/nav-frame-${route}-${theme}-${scale*100}.png`)});
    const recipes=page.locator('.mobile-nav a[href="recipes.html"]'),recipeBounds=await recipes.boundingBox();await recipes.click({position:{x:recipeBounds.width/2,y:recipeBounds.height-2}});
    await page.waitForURL('**/recipes.html');await page.waitForFunction(()=>document.querySelector('.mobile-nav a[href="recipes.html"]').getAttribute('aria-current')==='page');await page.evaluate(()=>document.fonts.ready);
    if(width<600){
      await page.evaluate(()=>{document.activeElement?.blur();scrollTo({top:1400,behavior:'instant'});});
      const utility=page.locator('.back-to-top');
      if(height===256){
        await page.waitForFunction(()=>document.querySelector('.back-to-top').hasAttribute('data-viewport-clipped'));
        assert.equal(await utility.isVisible(),false,'An optional utility yields when its full target cannot fit');
        await page.screenshot({path:resolve(root,`.audit-artifacts/nav-frame-short-${theme}.png`)});
        await page.setViewportSize({width,height:667});await page.waitForFunction(()=>!document.querySelector('.back-to-top').hasAttribute('data-viewport-clipped'));
        assert.equal(await utility.getAttribute('data-viewport-clipped'),null,'The utility returns after viewport space is restored');
      }else await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      // A whole recipe card is a native task control: yielding here is intentional.
      // Measure the stable utility slot even when its optional paint yields.
      const u=await utility.evaluate(e=>{const r=e.getBoundingClientRect();return {y:r.y,height:r.height}}),n=await nav.boundingBox();assert.ok(u.y>=0&&u.y+u.height<n.y,'Page utility clears the complete navigation frame');
      const footer=page.locator('.site-footer');await showFooter(page,footer);
      assert.ok(await footer.evaluate(e=>e.getBoundingClientRect().bottom<=document.querySelector('.mobile-nav').getBoundingClientRect().top),'Document end remains above the navigation');
    }
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    console.log(`PASS navigation frame ${route}/${width}x${height}/${theme}/${scale*100}%: full targets, Rooms edge/keyboard activation, Escape focus, Recipes navigation and clearances`);
    await page.close();
  }
}

async function checkNotebookArchiveReadiness() {
  const page=await freshPage({viewport:{width:375,height:667}});
  await page.addInitScript(()=>sessionStorage.setItem('cathedral-construction-dismissed','yes'));
  let released=false;
  await page.route('**/assets/family-archive/catalogue.json*',async route=>{await new Promise(resolve=>setTimeout(resolve,500));released=true;await route.continue()});
  await page.goto(`${base}notebook.html`,{waitUntil:'domcontentloaded'});await settlePageContent(page);
  const expected=JSON.parse(await readFile(resolve(root,'assets/family-archive/catalogue.json'),'utf8')).studio.length;
  assert.equal(released,true);assert.equal(await page.locator('#notebook > details > summary').innerText(),`Supplied studio photographs · ${expected}`);
  await page.close();console.log('PASS Notebook async readiness: delayed archive summary exists before audit settling completes');
}

async function checkContrastRootCalibration() {
  const page=await freshPage({viewport:{width:375,height:667}});
  await page.goto(`${base}learn.html`,{waitUntil:'domcontentloaded'});
  await page.evaluate(()=>{const p=document.createElement('p');p.id='contrast-calibration';p.textContent='Root-only contrast calibration';p.style.cssText='color:#fff;background:#fff';document.body.append(p)});
  const fixture=page.locator('#contrast-calibration');
  const failing=await fixture.evaluate(auditTextContrast);assert.equal(failing.tested,1);assert.equal(failing.failures.length,1);assert.equal(failing.failures[0].ratio,1);
  await fixture.evaluate(element=>element.style.backgroundColor='#000');const passing=await fixture.evaluate(auditTextContrast);assert.equal(passing.tested,1);assert.deepEqual(passing.failures,[]);
  await page.close();console.log('PASS contrast audit root calibration: root-only 1:1 fails and 21:1 passes');
}

async function positionClearScrollUtility(page) {
  return page.evaluate(async()=>{
      for(const y of [1400,...Array.from({length:126},(_,i)=>500+i*100)]) {
        scrollTo({top:y,behavior:'instant'});
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const button=document.querySelector('.back-to-top');
        if(!button.hidden && getComputedStyle(button).visibility==='visible')return y;
      }
      throw Error(`No clear scroll utility position: ${location.pathname}/${innerWidth}x${innerHeight}/${getComputedStyle(document.documentElement).fontSize}`);
  });
}

async function checkBackToTopControl() {
  for(const route of ['learn','reading'])for(const width of [320,375,1440])for(const theme of ['light','dark','contrast'])for(const enlarged of [false,true]) {
    const page=await freshPage({viewport:{width,height:667},reducedMotion:'reduce'});
    await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes');},theme);
    await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    await settlePageContent(page);
    if(enlarged)await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    const clearScroll = await positionClearScrollUtility(page);
    const button=page.locator('.back-to-top');await button.waitFor({state:'visible'});
    assert.equal(await button.getAttribute('data-ui-component'),'button');
    const bounds=await button.boundingBox();
    assert.ok(bounds.width>=48&&bounds.height>=(enlarged?96:48),'The shared control target scales with its rem token');
    assert.ok(bounds.x>=0&&bounds.x+bounds.width<=width,'The complete utility stays inside the viewport');
    assert.deepEqual((await button.evaluate(auditTextContrast)).failures,[]);
    if(width===375)await page.screenshot({path:resolve(root,`.audit-artifacts/backtop-${route}-${theme}-${enlarged?'200':'100'}.png`)});
    // The newly reserved bottom edge must activate the native control as well.
    await button.click({position:{x:bounds.width/2,y:bounds.height-2}});
    await page.waitForFunction(()=>scrollY===0);
    assert.equal(await page.locator('main h1, main h2, main').first().evaluate(e=>e===document.activeElement),true,'Return to top focuses the first visible main landmark or heading');
    await button.waitFor({state:'hidden'});
    await page.evaluate(y=>{document.activeElement?.blur();scrollTo({top:y,behavior:'instant'});},clearScroll);await button.waitFor({state:'visible'});
    await button.focus();await button.press('Enter');await page.waitForFunction(()=>scrollY===0);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    console.log(`PASS shared Back to top ${route}/${width}/${theme}/${enlarged?'200':'100'}%: scalable target, edge click, keyboard, heading focus and reflow`);
    await page.close();
  }
}

async function checkUnfocusedReadingOverlap() {
  for(const route of ['learn','reading'])for(const width of [320,375,1440])for(const theme of ['light','dark','contrast'])for(const enlarged of [false,true]) {
    const page=await freshPage({viewport:{width,height:667}});
    await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes')},theme);
    await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});await settlePageContent(page);
    if(enlarged)await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    const result=await page.evaluate(async()=>{
      let visible=0,yielded=0;
      // Dense enlarged media may fill the initial sweep. Keep collision checks while seeking a real clear position.
      for(let y=500;y<=4500||(visible===0&&y<=13000);y+=100) {
        scrollTo({top:y,behavior:'instant'});await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const button=document.querySelector('.back-to-top'),bounds=button.getBoundingClientRect();
        if(button.hidden)continue;
        // Independent, unpruned text-range measurement. No reliance on the controller's collision attribute.
        const overlaps=rect=>rect.width>0&&rect.height>0&&rect.left<bounds.right&&rect.right>bounds.left&&rect.top<bounds.bottom&&rect.bottom>bounds.top;
        let collision=false;
        const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);
        const range=document.createRange();let node;
        while(node=walker.nextNode()) {
          if(!node.textContent.trim()||getComputedStyle(node.parentElement).visibility!=='visible'||!node.parentElement.getClientRects().length)continue;
          range.selectNodeContents(node);if([...range.getClientRects()].some(overlaps)){collision=true;break;}
        }
        if(!collision)collision=[...document.querySelectorAll('main button,main input,main select,main textarea,main summary,main img,main video,main canvas,main cathedral-media')].some(element=>getComputedStyle(element).visibility==='visible'&&[...element.getClientRects()].some(overlaps));
        const shown=getComputedStyle(button).visibility==='visible';
        if(shown&&collision)throw Error(`Utility obscures unfocused reading content at ${y}px`);
        if(shown)visible++;else if(collision)yielded++;
      }
      return {visible,yielded};
    });
    assert.ok(result.visible>0,'Return utility remains available in clear positions');
    if(width<1440)assert.ok(result.yielded>0,'Compact reading collisions yield without moving content');
    console.log(`PASS unfocused content ${route}/${width}/${theme}/${enlarged?'200':'100'}%: ${result.visible} clear, ${result.yielded} yielding samples`);
    await page.close();
  }
}

async function checkUnfocusedSourceAction() {
  for(const width of [320,375])for(const theme of ['light','dark','contrast'])for(const enlarged of [false,true]) {
    const page=await freshPage({viewport:{width,height:667}});
    await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes')},theme);
    await page.goto(`${base}reading.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});await settlePageContent(page);
    if(enlarged)await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    const source=page.locator('.reading-shelf-book').nth(1).locator('[data-source-open]');
    await page.evaluate(()=>scrollTo({top:1400,behavior:'instant'}));
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    await source.evaluate(target=>{const r=target.getBoundingClientRect(),u=document.querySelector('.back-to-top').getBoundingClientRect();scrollTo({top:scrollY+r.top-u.top,behavior:'instant'});});
    await page.waitForFunction(()=>getComputedStyle(document.querySelector('.back-to-top')).visibility==='hidden');
    assert.equal(await source.evaluate(element=>{const r=element.getBoundingClientRect();return element.contains(document.elementFromPoint(r.right-2,r.top+r.height/2));}),true,'The previously covered right edge belongs to the unfocused source action');
    const bounds=await source.boundingBox();await source.click({position:{x:bounds.width-2,y:bounds.height/2}});
    await page.waitForFunction(()=>document.querySelector('#sourceReader').open&&document.querySelector('#sourcePageNumber').value==='1');
    await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.querySelector('#sourceReader').open&&!new URL(location.href).searchParams.has('book')&&!new URL(location.href).searchParams.has('page'));
    assert.equal(await source.evaluate(element=>document.activeElement===element),true,'Source reader returns focus to the actual edge-activated action');
    console.log(`PASS unfocused source edge ${width}/${theme}/${enlarged?'200':'100'}%: right-edge hit, actual source opening and Escape focus return`);await page.close();
  }
}

async function checkMediaReservation() {
  const targets=[
    {route:'materials',selector:'#materialsGrid cathedral-media',index:0,asset:'assets/glazes/tile_celadon.jpg'},
    {route:'materials',selector:'#materialsGrid cathedral-media',index:1,asset:'assets/glazes/tile_nuka.jpg'},
    {route:'recipes',selector:'#recipeRail cathedral-media',index:0,asset:'assets/recipes/june-perry-pink-glazy-27852.jpg'},
    {route:'tribute',selector:'#jlr-009 cathedral-media',index:0,asset:'assets/judith/jlr-009-museum.png'},
  ];
  for(const target of targets)for(const [width,enlarged] of [[320,false],[375,false],[375,true],[1440,false]])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:900}});
    await page.addInitScript(({theme,enlarged})=>{sessionStorage.setItem('cathedral-construction-dismissed','yes');localStorage.setItem('eleonora-appearance-v2',theme);if(enlarged)document.addEventListener('DOMContentLoaded',()=>document.documentElement.style.fontSize='200%');},{theme,enlarged});
    await page.goto(`${base}${target.route}.html?media-audit=${Date.now()}`,{waitUntil:'domcontentloaded'});
    let release,admit;
    const gate=new Promise(resolve=>release=resolve),requested=new Promise(resolve=>admit=resolve);
    await page.route(/\/assets\/(glazes|recipes|judith)\/.*\.(jpe?g|png|webp|avif)(\?|$)/i,async route=>{
      if(new URL(route.request().url()).pathname.endsWith(target.asset))admit();
      await gate;await route.continue().catch(error=>{if(!page.isClosed()&&!route.request().failure())throw error;});
    });
    try {
      await page.reload({waitUntil:'domcontentloaded'});
      const media=page.locator(target.selector).nth(target.index);await media.waitFor({state:'attached'});
      await media.evaluate(e=>{e.shadowRoot.querySelector('img').loading='eager';e.scrollIntoView({block:'center',behavior:'instant'});});
      await Promise.race([requested,new Promise((_,reject)=>setTimeout(()=>reject(new Error('Delayed image request not observed')),10000))]);
      await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,3000))]));
      const before=await media.evaluate(e=>{const img=e.shadowRoot.querySelector('img'),r=img.getBoundingClientRect();return {width:r.width,height:r.height,complete:img.complete,naturalWidth:img.naturalWidth,source:img.getAttribute('src'),widthAttribute:img.getAttribute('width'),heightAttribute:img.getAttribute('height')};});
      assert.equal(before.naturalWidth,0,'The image is still held by the network interception');
      assert.ok(before.width>0&&before.height>0,'The media slot reserves its natural ratio before image bytes arrive');
      assert.ok(before.widthAttribute&&before.heightAttribute,'The browser receives intrinsic dimensions before loading');
      release();await media.evaluate(e=>e.shadowRoot.querySelector('img').decode());
      const after=await media.evaluate(e=>{const img=e.shadowRoot.querySelector('img'),r=img.getBoundingClientRect();return {width:r.width,height:r.height,naturalWidth:img.naturalWidth,naturalHeight:img.naturalHeight,fit:getComputedStyle(img).objectFit,padding:getComputedStyle(img).padding};});
      assert.ok(Math.abs(before.height-after.height)<1,`Image decoding must not move this slot: ${JSON.stringify({before,after})}`);
      assert.ok(Math.abs(after.width/after.height-after.naturalWidth/after.naturalHeight)<.01,'The full original photograph keeps its actual proportions');
      assert.equal(after.fit,'contain');assert.equal(after.padding,'0px');
      if(target.route==='materials') {
        assert.ok(await media.evaluate(e=>{const frame=e.getBoundingClientRect(),card=e.parentElement,bounds=card.getBoundingClientRect(),style=getComputedStyle(card);return Math.abs(frame.left-bounds.left-parseFloat(style.borderLeftWidth)-parseFloat(style.paddingLeft))<1&&Math.abs(bounds.right-frame.right-parseFloat(style.borderRightWidth)-parseFloat(style.paddingRight))<1;}),'The media atom fills the card content box without text-slot margins');
      }
      assert.deepEqual((await media.locator('..').evaluate(auditTextContrast)).failures,[]);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'Media reservation adds no horizontal overflow');
      if(width===375&&!enlarged)await media.locator('..').screenshot({path:`${root}/.audit-artifacts/media-${target.route}-${target.index}-${theme}.png`});
      if(target.route==='materials'&&target.index===0&&width===320) {
        await page.route('**/missing-media-test.jpg',route=>route.fulfill({status:404,body:''}));
        await media.evaluate(e=>e.setAttribute('src','missing-media-test.jpg'));
        await media.locator('.placeholder').waitFor({state:'visible'});
        assert.equal(await media.locator('.placeholder').innerText(),'Photograph unavailable');
        const shadow=await media.evaluateHandle(e=>e.shadowRoot);
        assert.deepEqual((await page.evaluate(auditTextContrast,shadow)).failures,[],'Unavailable-photo feedback retains the project text contrast floor');
        assert.equal(await media.locator('img').getAttribute('width'),null,'Unknown sources cannot retain stale asset geometry');
        assert.equal(await media.locator('img').getAttribute('height'),null);
        await media.evaluate(e=>e.removeAttribute('src'));
        assert.equal(await media.locator('.placeholder').innerText(),'Photograph not yet documented');
        await media.evaluate((e,src)=>e.setAttribute('src',src),target.asset);
        await media.evaluate(e=>e.shadowRoot.querySelector('img').decode());
        assert.equal(await media.locator('.placeholder').isHidden(),true,'A valid source recovers after failure');
      }
      console.log(`PASS media reservation ${target.route}/${target.index}/${width}/${theme}/${enlarged?'200':'100'}%: delayed network, stable slot, original ratio, contrast and overflow`);
    }finally{release();await page.close();}
  }
}

async function checkSourcePaginationFocus() {
  const firstPart=JSON.parse(await readFile(resolve(root,'assets/library/expanded/search-0.json'),'utf8'));
  const terminalPages=firstPart.filter(p=>p.book===firstPart[0].book).slice(0,8);
  for(const terminal of [false,true])for(const width of (terminal?[375]:[320,375,1440]))for(const theme of (terminal?['contrast']:['light','dark','contrast']))for(const enlarged of [false,true])for(const noticePresent of [false,true]) {
    const page=await freshPage({viewport:{width,height:667},hasTouch:width===375,isMobile:width===375});
    await page.addInitScript(({theme,noticePresent})=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-seen','yes');if(!noticePresent)sessionStorage.setItem('cathedral-construction-dismissed','yes');},{theme,noticePresent});
    if(terminal) {
      await page.route('**/assets/library/expanded/search-parts.json',route=>route.fulfill({contentType:'application/json',body:'["focus-boundary.json"]'}));
      await page.route('**/assets/library/expanded/focus-boundary.json',route=>route.fulfill({contentType:'application/json',body:JSON.stringify(terminalPages)}));
    }
    await page.goto(`${base}reading.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>/\d/.test(document.querySelector('#sourceCount')?.textContent||''));await page.evaluate(()=>document.fonts.ready);
    if(enlarged)await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    const group=page.locator('.reading-book-group').first();const id=await group.locator('[data-more-pages]').getAttribute('data-more-pages');
    const original=await group.locator('.reading-page-card').evaluateAll(cards=>cards.map(c=>c.dataset.page));assert.equal(original.length,6);
    const more=group.locator('[data-more-pages]');await more.focus();await more.press('Enter');
    const cards=page.locator(`.reading-page-card[data-book="${id}"]`);assert.equal(await cards.count(),terminal?8:18);
    assert.deepEqual((await cards.evaluateAll(cards=>cards.map(c=>c.dataset.page))).slice(0,6),original,'Earlier pages retain their source identifiers');
    const firstNew=cards.nth(6);assert.equal(await firstNew.evaluate(e=>e===document.activeElement),true);
    const assertRevealed=async()=>{
      try {
      await page.waitForFunction(()=>{const e=document.activeElement,g=e.closest('.reading-page-grid');if(!g)return false;const r=e.getBoundingClientRect(),b=g.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2;if(!(x>=Math.max(0,b.left)&&x<=Math.min(innerWidth,b.right)&&y>0&&y<innerHeight&&e.contains(document.elementFromPoint(x,y))))return false;return [...e.querySelectorAll('.reading-page-action')].every(action=>{const a=action.getBoundingClientRect(),ax=a.x+a.width/2,ay=a.y+a.height/2;const nav=document.querySelector(".cnx-bottom-navigation-frame")?.getBoundingClientRect();const bottom=nav?.height&&nav.top>0&&nav.bottom>=innerHeight?nav.top:innerHeight;return a.top>=0&&a.bottom<=bottom+1&&e.contains(document.elementFromPoint(ax,ay));});});
      } catch (error) {
        const name=`pagination-reveal-${width}-${theme}-${enlarged?200:100}-${terminal?"last":"more"}-${noticePresent?"notice":"dismissed"}`;
        await page.screenshot({path:resolve(root,`.audit-artifacts/${name}-failure.png`)});
        console.error("PAGINATION_REVEAL_DIAGNOSTIC", JSON.stringify(await page.evaluate(()=>{const e=document.activeElement;return {viewport:{width:innerWidth,height:innerHeight},scrollY,active:e?.outerHTML,bounds:e?.getBoundingClientRect().toJSON(),grid:e?.closest(".reading-page-grid")?.getBoundingClientRect().toJSON(),actions:[...e.querySelectorAll(".reading-page-action")].map(a=>{const r=a.getBoundingClientRect();return {bounds:r.toJSON(),hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.outerHTML}}),overlays:[...document.querySelectorAll(".mobile-nav,.back-to-top,#constructionNotice")].map(a=>({bounds:a.getBoundingClientRect().toJSON(),html:a.outerHTML}))}})));
        throw error;
      }
      assert.deepEqual((await firstNew.evaluate(auditTextContrast)).failures,[]);
    };
    await assertRevealed();if(terminal)assert.equal(await page.locator(`[data-more-pages="${id}"]`).count(),0,'The final partial batch removes More without losing focus');
    const requestedPage=await firstNew.getAttribute('data-page');await firstNew.press('Enter');
    await page.waitForFunction(p=>document.querySelector('#sourceReader').open&&document.querySelector('#sourcePageNumber').value===p,requestedPage);
    await page.keyboard.press('Escape');
    // Native dismissal and the reader's queued close handler are separate steps.
    // Wait for URL cleanup before checking focus return or moving focus onward.
    await page.waitForFunction(()=>!document.querySelector('#sourceReader').open&&!new URL(location.href).searchParams.has('book')&&!new URL(location.href).searchParams.has('page'));
    assert.equal(await firstNew.evaluate(e=>e===document.activeElement),true);await assertRevealed();
    if(!terminal&&!enlarged) {
      const previousGroups=await page.locator('.reading-book-group').count();const moreBooks=page.locator('#sourceMore');await moreBooks.focus();await moreBooks.press('Enter');
      assert.equal(await page.locator('.reading-book-group').count(),previousGroups+6);
      const newBook=page.locator('.reading-book-group').nth(previousGroups).locator('button').first();assert.equal(await newBook.evaluate(e=>e===document.activeElement),true);
      assert.equal(await newBook.evaluate(e=>{const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return x>0&&x<innerWidth&&y>0&&y<innerHeight&&e.contains(document.elementFromPoint(x,y));}),true,'Sibling book pagination reveals its new action');
    }
    if(width===375)await page.screenshot({path:resolve(root,`.audit-artifacts/pagination-focus-${terminal?'last':'more'}-${theme}-${enlarged?'200':'100'}-${noticePresent?'notice':'dismissed'}.png`)});
    await page.evaluate(()=>document.activeElement?.blur());
    await positionClearScrollUtility(page);
    await page.waitForFunction(()=>!document.querySelector('.back-to-top')?.hasAttribute('data-content-overlap'));
    assert.equal(await page.locator('.back-to-top').isVisible(),true,'Back to top returns after focus leaves and its reading area is clear');
    if(noticePresent) {
      const clearNoticePosition=await positionClearNotice(page,{optional:true});
      const label=page.locator('#constructionNotice').locator('.cnx-label-group');
      if(clearNoticePosition!==null) {
        await label.waitFor({state:'visible'});
        if(enlarged&&width===375&&theme==='contrast') {await label.locator('.cnx-label').click();assert.equal(await page.locator('#constructionNotice').locator('dialog').isVisible(),true);await page.keyboard.press('Escape');}
      } else {
        assert.equal(await label.isVisible(),false);
        assert.equal(await page.locator('#constructionNotice').evaluate(e=>e.hasAttribute('data-content-overlap')||e.hasAttribute('data-footer-visible')),true,'Terminal pagination retains content/footer priority when no clear Notice slot exists');
      }
    }
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    console.log(`PASS source pagination ${width}/${theme}/${enlarged?'200':'100'}%/${terminal?'last':'more'}/${noticePresent?'notice':'dismissed'}: actual page IDs, revealed focus, source activation, Escape return and sibling book pagination`);
    await page.close();
  }
}
async function checkKnowledgeDeepLinks() {
  for(const width of [375,1440]) for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:900}});
    const errors=[];page.on("pageerror",error=>errors.push(error.message));
    try {
      await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes')},theme);
      await page.addInitScript(()=>{
        window.__knowledgeEntryTrace=[];window.__knowledgeInitialRestoration=history.scrollRestoration;
        const trace=value=>{if(window.__knowledgeEntryTrace.length<40)window.__knowledgeEntryTrace.push({...value,hash:location.hash,y:scrollY})};
        for(const type of ['hashchange','pageshow','load','pagehide','wheel','pointerdown','keydown','touchstart'])window.addEventListener(type,()=>trace({event:type}),{capture:true,passive:true});
        const scroll=Element.prototype.scrollIntoView;
        Element.prototype.scrollIntoView=function(...args){trace({event:'scrollIntoView',id:this.id});const result=scroll.apply(this,args);trace({event:'afterScrollIntoView',id:this.id,top:this.getBoundingClientRect().top});return result};
      });
      await page.goto(`${base}learn.html`,{waitUntil:'load'});
      await page.goto(`${base}learn.html#carving-tile-cutting`,{waitUntil:'load'});await page.reload({waitUntil:'load'});await settlePageContent(page);
      try {
      await page.waitForFunction(()=>{const h=document.querySelector('#carving-tile-cutting h3');if(!h)return false;const r=h.getBoundingClientRect();return r.top>=0&&r.bottom<innerHeight-100&&h.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))});
      } catch(error) {
        await mkdir(resolve(root,'.audit-artifacts'),{recursive:true});
        await page.screenshot({path:resolve(root,`.audit-artifacts/knowledge-fragment-${width}-${theme}-failure.png`)});
        console.error('KNOWLEDGE_FRAGMENT_DIAGNOSTIC',JSON.stringify(await page.evaluate(()=>{const h=document.querySelector('#carving-tile-cutting h3'),r=h?.getBoundingClientRect(),hit=r&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {hash:location.hash,scrollY,viewport:{width:innerWidth,height:innerHeight},heading:r?.toJSON(),hit:hit&&{tag:hit.tagName,id:hit.id,className:String(hit.className),text:hit.textContent?.slice(0,160)},fonts:document.fonts.status,trace:window.__knowledgeEntryTrace}})));
        throw error;
      }
      assert.deepEqual((await page.locator('#carving-tile-cutting').evaluate(auditTextContrast)).failures,[]);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      const before=await page.evaluate(()=>scrollY);await page.mouse.wheel(0,-200);
      await page.waitForFunction(y=>scrollY<y-50,before);
      await page.evaluate(()=>new Promise(resolve=>{let y=scrollY,stable=0;const check=()=>{if(scrollY===y)stable++;else {y=scrollY;stable=0}if(stable>=3)resolve();else requestAnimationFrame(check)};requestAnimationFrame(check)}));
      assert.equal(await page.evaluate(()=>history.scrollRestoration===window.__knowledgeInitialRestoration),true,'Native history policy returns after visitor input');
      const after=await page.locator('#carving-tile-cutting h3').evaluate(e=>e.getBoundingClientRect().top);
      await page.evaluate(()=>{const marker=document.createElement('div');marker.style.height='100px';document.body.append(marker)});
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      const retained=await page.locator('#carving-tile-cutting h3').evaluate(e=>e.getBoundingClientRect().top);
      assert.ok(Math.abs(retained-after)<2&&retained>100,`Visitor position is retained after layout changes: heading ${after} → ${retained}`);
      assert.deepEqual(errors,[],"Plain entry and fragment entry have no runtime errors");
      console.log(`PASS knowledge fragment ${width}/${theme}: requested heading visible; visitor scrolling retained after layout changes`);
    } finally {await page.close();}
  }
}

async function checkSharedFilters() {
  for(const width of [320,375,700,1024,1440]) for(const theme of ['light','dark','contrast']) for(const room of ['atlas','reading']) {
    if((width===700||width===1024)&&room==='atlas')continue;
    const page=await freshPage({viewport:{width,height:667},hasTouch:width===375,isMobile:width===375});
    await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes');},theme);
    await page.goto(`${base}${room}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    if(room==='reading')await page.waitForFunction(()=>/\d/.test(document.querySelector('#sourceCount')?.textContent||''));
    await page.evaluate(()=>document.fonts.ready);
    const group=page.locator(room==='atlas'?'#kindTabs':'#bookFilters');
    for(const button of await group.locator('button').all()) {
      assert.equal(await button.getAttribute('data-ui-component'),'button');
      await button.scrollIntoViewIfNeeded();
      const box=await button.boundingBox();assert.ok(box.height>=48&&box.width>=48,`${room} target ${JSON.stringify(box)}`);
      await button.focus();await button.press('Enter');
      assert.equal(await button.getAttribute('aria-pressed'),'true');assert.equal(await group.locator('[aria-pressed="true"]').count(),1);
      assert.deepEqual((await group.evaluate(auditTextContrast)).failures,[],'Filter state changes retain the text contrast floor immediately');
      assert.equal(await button.evaluate(e=>e===document.activeElement),true);
      if(room==='atlas') {
        const kind=await button.getAttribute('data-kind');
        const actual=await page.locator('#wall [data-id]').first().getAttribute('data-id');
        assert.ok(actual,'Atlas filtering retains actual records');
        if(kind!=='all')assert.equal(await page.evaluate(id=>collection.find(x=>x.id===id).kind,actual),kind);
        assert.ok(await page.locator('#wall [data-id]').evaluateAll((nodes,kind)=>nodes.every(n=>collection.find(x=>x.id===n.dataset.id).kind===kind||kind==='all'),kind));
      }
    }
    if(room==='reading') {
      await page.locator('#bookSearch').fill('Carve Your Clay');
      for(const [filter,count] of [['all',1],['practice',1],['indexed',0],['history',0],['science',0]]) {
        const button=group.locator(`[data-book-filter="${filter}"]`);await button.focus();await button.press('Space');
        await page.waitForFunction(count=>Number(document.querySelector('#bookResultCount').textContent)===count,count);
        assert.equal(await page.locator('#shelves .reading-shelf-book').count(),count);
        if(count)assert.match(await page.locator('#shelves h3').innerText(),/Carve Your Clay/);
        assert.equal(await button.getAttribute('aria-pressed'),'true');
      }
      await page.locator('#bookSearch').fill('');await group.locator('[data-book-filter="all"]').click();
    }
    await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    for(const button of await group.locator('button').all()) {
      const box=await button.boundingBox();assert.ok(box.height>=96,'Token-owned target grows with text');
      assert.equal(await button.evaluate(e=>e.scrollWidth<=e.clientWidth+1),true,'Filter label fits');
    }
    if(room==='reading') {
      const cards=await page.locator('#shelves article').evaluateAll(cards=>cards.map(card=>{
        const box=card.getBoundingClientRect(),style=getComputedStyle(card),title=card.querySelector('h3').getBoundingClientRect();
        const available=card.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
        const minimum=Math.min(8*parseFloat(getComputedStyle(document.documentElement).fontSize),available);
        return {titleFits:title.width>=minimum-1,actionsFit:[...card.querySelectorAll('.shelf-actions button')].every(button=>{const r=button.getBoundingClientRect();return r.left>=box.left&&r.right<=box.right+1;})};
      }));
      assert.ok(cards.length>0&&cards.every(card=>card.titleFits&&card.actionsFit),'Enlarged shelf titles retain space and actions remain inside every card');
      const columns=await page.locator('#shelves').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);
      assert.equal(columns,width===1440?2:1,'Shelf columns respond to enlarged text');
    }
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'Enlarged text has no horizontal page overflow');
    await page.evaluate(()=>document.documentElement.style.fontSize='');
    await page.waitForTimeout(300);
    const contrast=await group.evaluate(auditTextContrast);assert.deepEqual(contrast.failures,[]);
    if(width===375)await page.screenshot({path:`${root}/.audit-artifacts/shared-filters-${room}-${theme}.png`});
    console.log(`PASS shared filters ${room}/${width}/${theme}: 48px, keyboard, actual results, 200% text and 7:1 sampled text`);
    await page.close();
  }
}
async function checkEditorialSplit() {
  for(const width of [320,375,600,700,1024,1440])for(const scale of [1,2])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:900},reducedMotion:'reduce'});
    await page.addInitScript(({theme,scale})=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes');sessionStorage.setItem('cathedral-intro-seen','yes');document.addEventListener('DOMContentLoaded',()=>document.documentElement.style.fontSize=`${scale*100}%`);},{theme,scale});
    await page.goto(`${base}index.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});await settlePageContent(page);
    assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
    const result=await page.locator('[data-ui-component="editorial-split"]').evaluate(el=>{
      const heading=el.querySelector('h1'),walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT),words=[];let node;
      while(node=walker.nextNode())for(const match of node.textContent.matchAll(/\S+/g)){const range=document.createRange();range.setStart(node,match.index);range.setEnd(node,match.index+match[0].length);const lines=new Set([...range.getClientRects()].filter(r=>r.width>0).map(r=>Math.round(r.top)));words.push({word:match[0],lines:lines.size});}
      return {textFirst:el.firstElementChild.classList.contains('hero-content'),words,children:[...el.children].map(c=>c.getBoundingClientRect().toJSON()),bounds:el.getBoundingClientRect().toJSON(),overflow:document.documentElement.scrollWidth>innerWidth+1};
    });
    assert.equal(result.textFirst,true,'Editorial text precedes illustrative media in DOM and visual flow');
    assert.deepEqual(result.words.filter(w=>w.lines>1),[],`Editorial heading words remain whole at ${width}/${scale}/${theme}`);
    assert.equal(result.overflow,false);for(const child of result.children)assert.ok(child.left>=result.bounds.left&&child.right<=result.bounds.right+1,'Editorial columns fit their parent');
    if(width<=700)assert.ok(result.children[1].top>=result.children[0].bottom,'Narrow editorial content stacks');
    if(width===1024&&scale===1)assert.ok(result.children[1].left>=result.children[0].right,'Expanded editorial columns share a row');
    assert.deepEqual((await page.locator('[data-ui-component="editorial-split"]').evaluate(auditTextContrast)).failures,[]);
    await page.locator('[data-ui-component="editorial-split"]').screenshot({path:resolve(root,`.audit-artifacts/editorial-${width}-${theme}-${scale*100}.png`)});
    await page.close();console.log(`PASS editorial split ${width}/${theme}/${scale*100}%: whole heading words, fitted columns, preserved text and contrast`);
  }
  for(const width of [375,1440])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:900}});await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes');},theme);
    await page.goto(`${base}reading.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});await settlePageContent(page);
    assert.equal(await page.locator('.hero').isVisible(),false,'Shared layout must retain interior-page hero visibility');await page.close();
  }
  console.log('PASS 6 editorial sibling visibility states');
}

async function checkScrollUtilityPreset() {
  for(const route of ['learn','reading'])for(const width of [375,1440])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:900},reducedMotion:'reduce'});
    await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes')},theme);
    await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});await settlePageContent(page);
    await positionClearScrollUtility(page);const utility=page.locator('.cnx-scroll-utility');await utility.waitFor({state:'visible'});
    assert.deepEqual((await utility.evaluate(auditTextContrast)).failures,[]);
    const navigationInk=await page.locator('.mobile-nav').evaluate(e=>getComputedStyle(e).color);
    await utility.evaluate(e=>{for(const [key,value] of Object.entries({'surface':'#000','ink':'#fff','outline':'#fff','radius':'0px','padding-inline':'1rem','label-size':'1rem','shadow':'none'}))e.style.setProperty(`--ui-scroll-utility-${key}`,value)});
    const style=await utility.evaluate(e=>{const s=getComputedStyle(e);return {background:s.backgroundColor,ink:s.color,radius:s.borderRadius,shadow:s.boxShadow}});
    assert.deepEqual(style,{background:'rgb(0, 0, 0)',ink:'rgb(255, 255, 255)',radius:'0px',shadow:'none'},'A local brand preset controls the shared action without a legacy paint override');
    assert.equal(await page.locator('.mobile-nav').evaluate(e=>getComputedStyle(e).color),navigationInk,'Local override does not recolour neighbouring navigation');
    assert.deepEqual((await utility.evaluate(auditTextContrast)).failures,[]);
    await positionClearScrollUtility(page);await utility.focus();await utility.press('Enter');await page.waitForFunction(()=>scrollY===0);
    await page.close();
  }
  console.log('PASS 12 scroll utility preset states: independent appearance overrides, contrast, keyboard return and sibling isolation');
}

async function checkScrollControllerLifecycle() {
  for(const theme of ['light','dark','contrast'])for(const enlarged of [false,true]) {
    const page=await freshPage({viewport:{width:375,height:900},reducedMotion:'reduce'});
    await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes')},theme);
    await page.goto(`${base}learn.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});await settlePageContent(page);
    if(enlarged)await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    await page.evaluate(()=>{
      const fixture=document.createElement('div');fixture.id='scroll-controller-fixture';
      fixture.innerHTML='<h2 tabindex="7" style="position:fixed;top:0;left:0">Fixture destination</h2><button type="button" style="position:fixed;top:500px;left:0">Fixture return</button><div data-footer style="position:absolute;top:100000px;height:20px;width:20px"></div><div data-modal hidden></div>';
      document.body.append(fixture);
      window.__scrollFixture=fixture;
      window.__stopScrollFixture=window.cathedralFloatingUtilities.attachScrollToTop(fixture.querySelector('button'),{threshold:100,footer:fixture.querySelector('[data-footer]'),modal:fixture.querySelector('[data-modal]'),content:fixture,yieldToReadingContent:true,focusTarget:()=>fixture.querySelector('h2')});
      scrollTo({top:200,behavior:'instant'});
    });
    const button=page.locator('#scroll-controller-fixture button');await button.waitFor({state:'visible'});
    await page.evaluate(()=>{const p=document.createElement('p');p.dataset.readingFixture='';p.style.cssText='position:fixed;top:500px;left:0;margin:0';p.textContent='Unfocused reading text';window.__scrollFixture.append(p)});
    await page.waitForFunction(()=>window.__scrollFixture.querySelector('button').hasAttribute('data-content-overlap'));
    await page.evaluate(()=>window.__scrollFixture.querySelector('[data-reading-fixture]').remove());
    await page.waitForFunction(()=>!window.__scrollFixture.querySelector('button').hasAttribute('data-content-overlap'));
    await page.evaluate(()=>{const input=document.createElement('input');input.dataset.readingFixture='';input.style.cssText='position:fixed;top:500px;left:0';window.__scrollFixture.append(input)});
    await page.waitForFunction(()=>window.__scrollFixture.querySelector('button').hasAttribute('data-content-overlap'));
    await page.evaluate(()=>window.__scrollFixture.querySelector('[data-reading-fixture]').remove());
    await page.waitForFunction(()=>!window.__scrollFixture.querySelector('button').hasAttribute('data-content-overlap'));

    // Replaced images and a media host with a shadow-root image are reading content.
    for(const tag of ['img','cathedral-media']) {
      await page.evaluate(tag=>{
        const media=document.createElement(tag);media.dataset.readingFixture='';media.style.cssText='position:fixed;top:500px;left:0;width:180px;height:120px';
        if(tag==='img')media.src='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="180" height="120"><rect width="180" height="120" fill="blue"/></svg>';
        else media.setAttribute('src','assets/glazes/tile_cobalt.png');
        window.__scrollFixture.append(media);
      },tag);
      await page.waitForFunction(()=>window.__scrollFixture.querySelector('button').hasAttribute('data-content-overlap'));
      await page.evaluate(()=>window.__scrollFixture.querySelector('[data-reading-fixture]').remove());
      await page.waitForFunction(()=>!window.__scrollFixture.querySelector('button').hasAttribute('data-content-overlap'));
    }

    // An ancestor's box cannot bound visible overflowing or positioned descendants.
    await page.evaluate(()=>{const wrapper=document.createElement('div');wrapper.dataset.readingFixture='';wrapper.style.cssText='position:fixed;top:200px;left:0;width:1px;height:1px;overflow:visible';wrapper.innerHTML='<span style="position:fixed;top:500px;left:0">Visible descendant outside ancestor</span>';window.__scrollFixture.append(wrapper)});
    await page.waitForFunction(()=>window.__scrollFixture.querySelector('button').hasAttribute('data-content-overlap'));
    await page.evaluate(()=>window.__scrollFixture.querySelector('[data-reading-fixture]').remove());
    await page.waitForFunction(()=>!window.__scrollFixture.querySelector('button').hasAttribute('data-content-overlap'));

    await page.evaluate(()=>window.__scrollFixture.querySelector('[data-modal]').hidden=false);
    await page.waitForFunction(()=>window.__scrollFixture.querySelector('button').hidden);
    await page.evaluate(()=>window.__scrollFixture.querySelector('[data-modal]').hidden=true);await button.waitFor({state:'visible'});
    await page.evaluate(()=>window.__scrollFixture.querySelector('[data-footer]').style.position='fixed');
    await page.evaluate(()=>window.__scrollFixture.querySelector('[data-footer]').style.top='300px');
    await page.waitForFunction(()=>window.__scrollFixture.querySelector('button').hidden);
    await page.evaluate(()=>window.__scrollFixture.querySelector('[data-footer]').style.top='100000px');await button.waitFor({state:'visible'});
    await button.focus();await button.press('Enter');await page.waitForFunction(()=>scrollY===0);
    assert.equal(await page.locator('#scroll-controller-fixture h2').evaluate(e=>e===document.activeElement),true);
    await page.evaluate(()=>window.__stopScrollFixture());
    assert.equal(await page.locator('#scroll-controller-fixture h2').getAttribute('tabindex'),'7','Dispose restores caller tabindex before blur');
    const result=await page.evaluate(async()=>{
      const fixture=window.__scrollFixture,button=fixture.querySelector('button');
      button.hidden=false;fixture.querySelector('[data-modal]').hidden=false;const p=document.createElement('p');p.style.cssText='position:fixed;top:500px;left:0';p.textContent='Disposed observer text';fixture.append(p);scrollTo({top:1400,behavior:'instant'});
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      button.click();return {hidden:button.hidden,scrollY,overlap:button.hasAttribute('data-content-overlap'),clipped:button.hasAttribute('data-viewport-clipped')};
    });
    assert.deepEqual(result,{hidden:false,scrollY:1400,overlap:false,clipped:false},'Dispose removes mutation, scroll, click and overlap behaviour');
    await page.close();
  }
  console.log('PASS 6 scroll controller lifecycle contracts: unfocused text/empty controls/images/media hosts, mutation restoration, independent selectors, modal/footer yielding, custom threshold, keyboard focus, tabindex restoration and disposal');
}

async function checkSealFraming() {
  const page = await freshPage({viewport:{width:320,height:320}});
  await page.goto(`${base}assets/brand/ejl-sunflower-seal-centred.svg`);
  const offset = await page.evaluate(() => {
    const svg = document.querySelector('svg'), artwork = svg.getBBox(), frame = svg.viewBox.baseVal;
    return {x:artwork.x + artwork.width / 2 - frame.x - frame.width / 2,
      y:artwork.y + artwork.height / 2 - frame.y - frame.height / 2};
  });
  assert.ok(Math.abs(offset.x) < 0.0001 && Math.abs(offset.y) < 0.0001,
    `Sunflower artwork must be centred within its SVG viewport: ${JSON.stringify(offset)}`);
  await page.close();
  console.log('PASS sunflower framing: artwork bounds centred within SVG viewport');
}
try{
  await checkSealFraming();
  await checkContrastRootCalibration();
  await checkNotebookArchiveReadiness();
  const constructionVersion=createHash('sha256').update(await readFile(resolve(root,'construction-notice.js'))).digest('hex').slice(0,12);
  assert.ok((await readFile(resolve(root,'index.html'),'utf8')).includes(`construction-notice.js?v=${constructionVersion}`),'Construction adapter URL follows its own payload');
  const noticeVersion=createHash('sha256').update(await readFile(resolve(root,'cathedral-notice.js'))).digest('hex').slice(0,12);
  assert.ok((await readFile(resolve(root,'index.html'),'utf8')).includes(`cathedral-notice.js?v=${noticeVersion}`),'Notice JavaScript URL follows its own payload, independently of CSS');
  const bridgeVersion=createHash('sha256').update(await readFile(resolve(root,'assets/design-system/page-navigation.js'))).digest('hex').slice(0,12);
  assert.ok((await readFile(resolve(root,'index.html'),'utf8')).includes(`assets/design-system/page-navigation.js?v=${bridgeVersion}`),'The browser URL must change with generated control markup, independently of CSS');
  const scrollVersion=createHash('sha256').update(await readFile(resolve(root,'back-to-top.js'))).digest('hex').slice(0,12);
  assert.ok((await readFile(resolve(root,'index.html'),'utf8')).includes(`back-to-top.js?v=${scrollVersion}`),'Generated scroll controller gets a content-addressed URL');
  await checkEditorialSplit();
  await checkNavigationPresetContract();
  await checkNoticeReadingClearance();
  await checkFooterLinks();
  await checkPrimaryNavigationStates();
  await checkKnowledgeDeepLinks();
  await checkBottomNavigationFrame();
  await checkBackToTopControl();
  await checkUnfocusedReadingOverlap();
  await checkUnfocusedSourceAction();
  await checkScrollUtilityPreset();
  await checkScrollControllerLifecycle();
  await checkMediaReservation();
  await checkSourcePaginationFocus();
  await checkSharedFilters();
  const shellEvidence=resolve(root,'.audit-artifacts');await mkdir(shellEvidence,{recursive:true});
  // A failed icon-font download must not replace navigation with clipped ligatures.
  for(const route of ['index','reading'])for(const width of [320,375,1440])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:900}});
    await page.addInitScript(theme=>{sessionStorage.setItem('cathedral-construction-dismissed','yes');localStorage.setItem('eleonora-appearance-v2',theme);},theme);
    await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//,r=>r.abort());
    await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    const icons=page.locator('.threshold nav:first-child [data-ui-component="icon"], .mobile-nav [data-ui-component="icon"], #settingsClose [data-ui-component="icon"]');
    assert.equal(await icons.count(),15,'All shell icons must use the reusable SVG component');
    const appearance = page.getByRole('button',{name:'Appearance',exact:true});
    const appearanceIcon = appearance.locator(':scope > [data-ui-component="icon"]');
    assert.equal(await appearanceIcon.getAttribute('data-icon'),({light:'light_mode',dark:'dark_mode',contrast:'contrast'})[theme]);
    assert.ok(await appearanceIcon.isVisible(),'The icon-only appearance action must remain visible on small screens');
    assert.equal((await appearance.textContent()).trim(),'','Appearance has an icon-only visible label');
    for(const icon of await icons.evaluateAll(es=>es.filter(e=>e.checkVisibility()).map(e=>({name:e.dataset.icon,text:e.textContent.trim(),paths:e.querySelectorAll('svg path').length,width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height})))) {
      assert.equal(icon.text,'','SVG navigation must contain no fallback ligature text');assert.ok(icon.paths>0,icon.name+' has a vector path');
      assert.equal(icon.width,24,icon.name+' retains icon width without fonts');assert.equal(icon.height,24,icon.name+' retains icon height without fonts');
    }
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Font failure must not overflow the shell');
    await page.getByRole('button',{name:'Appearance',exact:true}).click();await page.locator('#settingsDialog').waitFor({state:'visible'});
    await page.getByRole('button',{name:'Close settings',exact:true}).click();
    if(route==='index'&&width===375)await page.screenshot({path:resolve(shellEvidence,`shell-icons-${theme}.png`)});
    console.log(`PASS shell SVG icons ${route}/${width}/${theme}: fonts blocked, fixed geometry, named controls and Settings interaction`);
    await page.close();
  }
  // Literal notation aliases must not split discovery or erase source distinctions.
  for(const width of [320,375,1440])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:900}});
    await page.addInitScript(theme=>{sessionStorage.setItem('cathedral-construction-dismissed','yes');localStorage.setItem('eleonora-appearance-v2',theme);},theme);
    await page.goto(`${base}atlas.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#wall .tile').first().waitFor();
    const disclosure=page.locator('#atlas .atlas-advanced');
    if(!await disclosure.evaluate(e=>e.open))await disclosure.locator('summary').click();
    const filter=page.locator('#coneFilter');
    assert.match(await filter.ariaSnapshot(),/Firing range \(cone\)/,'Native firing selector retains its accessible label');
    const options=await filter.locator('option').evaluateAll(es=>es.map(e=>e.value));
    assert.equal(await filter.getAttribute('id'),'coneFilter');
    assert.ok(options.includes('05')&&options.includes('5'),'Cone 05 and cone 5 remain distinct options: '+JSON.stringify(options));
    for(const alias of ['5-6','Cone 5–6','6-8','9-10','Cone 9–10','Cone 06–04'])assert.ok(!options.includes(alias),'Duplicate alias must not be offered: '+alias);
    const cases=[['5–6',['5-6','5–6','Cone 5–6']],['6–8',['6-8','6–8']],['9–10',['9-10','9–10','Cone 9–10']],['06–04',['06–04','Cone 06–04']],['05',['05']],['5',['5']],['Cone 9–10 reconstruction',['Cone 9–10 reconstruction']],['4–5½',['4-5½']]];
    for(const [value,rawValues] of cases) {
      const expected=await page.evaluate(values=>collection.filter(x=>x.image&&values.includes(String(x.cone))).map(x=>x.id).sort(),rawValues);
      assert.ok(expected.length>0&&expected.length<=36,'Fixture must fit one result page');
      await filter.focus();await filter.selectOption(value);
      assert.equal(await filter.evaluate(e=>e===document.activeElement),true,'Changing the filter retains keyboard focus');
      const actual=await page.locator('#wall .tile').evaluateAll(es=>es.map(e=>e.dataset.id).sort());
      assert.deepEqual(actual,expected,value+' must expose exactly the source records in its notation group');
      assert.equal(await page.locator('#resultCount').textContent(),`Showing ${expected.length} of ${expected.length}`);
      if(value==='5–6') {
        const labels=await page.locator('#wall .firing-label').allTextContents();
        assert.ok(labels.includes('Cone 5-6')&&labels.includes('Cone 5–6'),'Cards retain original source dash notation');
        await page.locator('#atlasFilterPanel').scrollIntoViewIfNeeded();
        await page.screenshot({path:resolve(shellEvidence,`cone-filter-${width}-${theme}.png`)});
      }
    }
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Firing filter must not overflow');
    const contrast=await page.evaluate(auditTextContrast);assert.deepEqual(contrast.failures,[],'Filtered text must retain the project 7:1 floor');
    console.log(`PASS cone filter ${width}/${theme}: combined aliases, original card notation, distinct zero prefixes, qualified ranges, focus and contrast`);
    await page.close();
  }
  for(const width of [320,375,1440])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:width<500?667:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(theme=>{
      sessionStorage.setItem('cathedral-construction-dismissed','yes');localStorage.setItem('eleonora-appearance-v2',theme);
      window.failSavedWrite=true;const set=Storage.prototype.setItem;
      Storage.prototype.setItem=function(key,value){if(key==='eleonora-saved'&&window.failSavedWrite)throw new DOMException('Controlled saved write failure','QuotaExceededError');return set.call(this,key,value);};
    },theme);
    await page.goto(`${base}atlas.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    const tile=page.locator('#wall .tile').first();await tile.waitFor();const id=await tile.getAttribute('data-id');await tile.click();
    const save=page.locator('#saveButton'),feedback=page.locator('#saveFeedback'),alert=feedback.getByRole('alert');
    for(let attempt=0;attempt<2;attempt++) {
      await save.click();await alert.waitFor({state:'visible'});assert.match(await alert.textContent(),/could not save this change/i);
      assert.equal(await save.textContent(),'Save in Eleonora’s Notebook');assert.equal(await page.locator('#savedCount').textContent(),'0');
      assert.equal(await page.evaluate(()=>localStorage.getItem('eleonora-saved')),null,'Failed save must not persist or commit in-memory state');
      assert.deepEqual(await page.evaluate(()=>saved),[],'Failed save retains the previous in-memory collection');
      assert.equal(await save.evaluate(e=>e===document.activeElement),true,'Failure retains action focus');
    }
    assert.equal(await feedback.locator('cathedral-notice').getAttribute('data-ui-runtime'),'react-tailwind','Recovery consumes the shared React Notice');
    const shadow=await feedback.locator('cathedral-notice').evaluateHandle(e=>e.shadowRoot);
    const contrast=await page.evaluate(auditTextContrast,shadow);await shadow.dispose();assert.ok(contrast.tested>=2);assert.deepEqual(contrast.failures,[],'Visible shared error text must meet 7:1');
    await page.waitForFunction(()=>document.fonts.status==='loaded');await save.scrollIntoViewIfNeeded();
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const rect=await alert.boundingBox();assert.ok(rect.x>=0&&rect.x+rect.width<=width,'Shared error must fit the modal width');
    const action=await save.boundingBox();assert.ok(action.width>=48&&action.height>=48&&action.y>=0&&action.y+action.height<=page.viewportSize().height,'Retry action remains visible with a 48px target');
    assert.ok(rect.y>=0&&rect.y+rect.height<=page.viewportSize().height,'Failure feedback remains visible beside its action');
    await page.screenshot({path:resolve(shellEvidence,`saved-recovery-${width}-${theme}.png`)});
    await page.evaluate(()=>window.failSavedWrite=false);await save.click();assert.equal(await feedback.isVisible(),false);
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('eleonora-saved'))),[id]);
    await page.keyboard.press('Escape');await page.getByRole('link',{name:'Saved surfaces and recipes',exact:true}).click();await page.waitForURL('**/notebook.html');await page.reload({waitUntil:'domcontentloaded'});
    const saved=page.locator(`#saved button[data-id="${id}"]`);await saved.waitFor();await saved.click();
    await save.click();await alert.waitFor({state:'visible'});assert.equal(await page.locator('#savedCount').textContent(),'1');
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('eleonora-saved'))),[id],'Failed removal retains the existing saved record');
    assert.deepEqual(await page.evaluate(()=>saved),[id],'Failed removal retains the in-memory collection');
    await page.evaluate(()=>window.failSavedWrite=false);await save.click();assert.equal(await feedback.isVisible(),false);assert.equal(await page.locator('#savedCount').textContent(),'0');
    await page.keyboard.press('Escape');await page.reload({waitUntil:'domcontentloaded'});assert.equal(await page.locator('#saved button').count(),0);
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('eleonora-saved'))),[]);assert.deepEqual(errors,[]);
    console.log(`PASS saved recovery ${width}/${theme}: repeated write failures, shared alert contrast, focus, persisted retry and failed-removal recovery`);await page.close();
  }
  // Shared icon action remains usable with missing fonts and enlarged text.
  for(const route of ['atlas','recipes'])for(const width of [320,375,1440])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:width<500?667:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('https://fonts.googleapis.com/**',r=>r.abort());await page.route('https://fonts.gstatic.com/**',r=>r.abort());
    await page.addInitScript(theme=>{sessionStorage.setItem('cathedral-construction-dismissed','yes');localStorage.setItem('eleonora-appearance-v2',theme);},theme);
    await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    const opener=page.locator(route==='atlas'?'#wall .tile':'#recipeRail [data-id]').first();await opener.waitFor();
    for(const zoom of [100,200]) {
      await page.evaluate(zoom=>document.documentElement.style.fontSize=`${zoom}%`,zoom);await opener.click();
      const close=page.getByRole('button',{name:'Close glaze book',exact:true});await close.waitFor();
      assert.equal(await close.getAttribute('data-ui-component'),'button');assert.ok(await close.locator('svg path').count()>0);
      assert.equal((await close.textContent()).trim(),'');assert.equal(await close.evaluate(e=>e===document.activeElement),true);
      const r=await close.boundingBox();assert.ok(r.width>=48&&r.height>=48,`${route}/${width}/${theme}/${zoom}: minimum Close target`);
      assert.ok(r.x>=0&&r.y>=0&&r.x+r.width<=width&&r.y+r.height<=page.viewportSize().height);
      assert.equal(await close.evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.left+2,r.top+r.height/2));}),true,'Target edge must hit Close');
      const factsRoot=await page.locator('#facts').elementHandle();const factsContrast=await page.evaluate(auditTextContrast,factsRoot);assert.ok(factsContrast.tested>=4);assert.deepEqual(factsContrast.failures,[],'Fact labels and values meet 7:1');
      const label=await page.locator('#recordType').boundingBox();assert.ok(label.x+label.width<=r.x||label.y>=r.y+r.height||label.y+label.height<=r.y,'Close must not cover the record label');
      if(zoom===200)await page.screenshot({path:`${shellEvidence}/glaze-close-${route}-${width}-${theme}.png`});
      await close.click({position:{x:2,y:r.height/2}});assert.equal(await page.locator('#modal').isHidden(),true);assert.equal(await opener.evaluate(e=>e===document.activeElement),true);
      await opener.click();await page.keyboard.press('Escape');assert.equal(await page.locator('#modal').isHidden(),true);assert.equal(await opener.evaluate(e=>e===document.activeElement),true);
    }
    assert.deepEqual(errors,[]);console.log(`PASS shared glaze Close ${route}/${width}/${theme}: font failure, 48px target, 200% text, edge activation and return focus`);await page.close();
  }
  for(const route of ['atlas','recipes'])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width:375,height:667}});
    await page.addInitScript(theme=>{sessionStorage.setItem('cathedral-construction-seen','yes');localStorage.setItem('eleonora-appearance-v2',theme);},theme);
    await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    const opener=page.locator(route==='atlas'?'#wall .tile':'#recipeRail [data-id]').nth(3);await opener.waitFor();await opener.scrollIntoViewIfNeeded();
    const label=page.locator('#constructionNotice .cnx-label-group');await label.waitFor({state:'attached'});
    await opener.click();await page.waitForFunction(()=>document.querySelector('.back-to-top').hidden);
    assert.equal(await label.isVisible(),false);assert.equal(await page.locator('#constructionNotice').getAttribute('data-modal-visible'),'');
    await page.screenshot({path:`${shellEvidence}/modal-utilities-${route}-${theme}.png`});
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>{
      const notice=document.querySelector('#constructionNotice'),label=notice.shadowRoot.querySelector('.cnx-label-group');
      if(notice.hasAttribute('data-modal-visible'))return false;
      const a=document.activeElement.getBoundingClientRect(),b=label.getBoundingClientRect();
      const overlaps=a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
      return !overlaps||!label.checkVisibility({checkVisibilityCSS:true});
    });
    assert.equal(await page.locator('#constructionNotice').getAttribute('data-modal-visible'),null);
    assert.equal(await opener.evaluate(e=>e===document.activeElement),true);
    await opener.evaluate(e=>e.blur());const clearPosition=await positionClearNotice(page,{optional:true});
    if(clearPosition!==null)await label.waitFor({state:'visible'});
    else {assert.equal(await label.isVisible(),false);assert.equal(await page.locator('#constructionNotice').evaluate(e=>e.hasAttribute('data-content-overlap')||e.hasAttribute('data-footer-visible')),true,'Dense task content or the footer retains priority after the modal closes');}
    await page.waitForFunction(()=>document.querySelector('.back-to-top').hidden===(scrollY<400));
    console.log(`PASS modal utility yielding ${route}/${theme}: no background overlay and state restored on close`);await page.close();
  }
  for(const width of [320,375,1440])for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:width<500?667:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
    const initialCount=width===320&&theme==='light'?24:1;
    await page.addInitScript(({theme,initialCount})=>{
      sessionStorage.setItem('cathedral-construction-dismissed','yes');localStorage.setItem('eleonora-appearance-v2',theme);
      if(!sessionStorage.getItem('ux-plan-seeded')){localStorage.setItem('eleonora-layer-plans',JSON.stringify(Array.from({length:initialCount},(_,i)=>({id:`seed-${i}`,a:'seed-a',b:'seed-b',aName:'Existing test A',bName:'Existing test B',thicknessA:'Medium',thicknessB:'Thin',method:'Dip',cone:'6',atmosphere:'Oxidation'}))));sessionStorage.setItem('ux-plan-seeded','yes');}
      window.failPlanWrite=true;const set=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(key==='eleonora-layer-plans'&&window.failPlanWrite)throw new DOMException('Controlled plan write failure','QuotaExceededError');return set.call(this,key,value);};
    },{theme,initialCount});
    await page.goto(`${base}layering.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    const save=page.locator('#saveLayerPlan'),feedback=page.locator('#layerPlanSaveFeedback');await save.waitFor();
    assert.equal(await save.getAttribute('data-ui-component'),'button');const saveSize=await save.boundingBox();assert.ok(saveSize.width>=48&&saveSize.height>=48,'Shared plan Save touch target');
    const original=await page.evaluate(()=>JSON.parse(localStorage.getItem('eleonora-layer-plans')));
    const form=await page.locator('#layerA,#layerB,#thicknessA,#thicknessB,#layerMethod').evaluateAll(es=>es.map(e=>e.value));
    for(let i=0;i<2;i++){
      await save.click();await feedback.getByRole('alert').waitFor();
      assert.deepEqual(await page.evaluate(()=>layerPlans),original);assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('eleonora-layer-plans'))),original);
      assert.equal(await save.textContent(),'Save this test plan in the Notebook');assert.equal(await save.evaluate(e=>e===document.activeElement),true);
      assert.deepEqual(await page.locator('#layerA,#layerB,#thicknessA,#thicknessB,#layerMethod').evaluateAll(es=>es.map(e=>e.value)),form);
    }
    const errorRoot=await feedback.locator('cathedral-notice').evaluateHandle(e=>e.shadowRoot);const contrast=await page.evaluate(auditTextContrast,errorRoot);assert.ok(contrast.tested>=2);assert.deepEqual(contrast.failures,[]);
    for(const element of [save,feedback]){const r=await element.boundingBox();assert.ok(r.x>=0&&r.y>=0&&r.x+r.width<=width&&r.y+r.height<=page.viewportSize().height);}
    await page.screenshot({path:`${shellEvidence}/plan-save-${width}-${theme}.png`});
    await page.evaluate(()=>window.failPlanWrite=false);await save.click();assert.equal(await feedback.isVisible(),false);
    const persisted=await page.evaluate(()=>JSON.parse(localStorage.getItem('eleonora-layer-plans')));assert.equal(persisted.length,Math.min(initialCount+1,24));assert.deepEqual(persisted.slice(1),original.slice(0,23));
    // A subsequent failed attempt must not retain the previous success label.
    await page.evaluate(()=>window.failPlanWrite=true);await save.click();assert.equal(await save.textContent(),'Save this test plan in the Notebook');assert.deepEqual(await page.evaluate(()=>layerPlans),persisted);
    await page.locator('.threshold .appbar-utility[href="notebook.html"]').click();await page.waitForURL('**/notebook.html');await page.reload({waitUntil:'domcontentloaded'});
    const remove=page.locator('[data-delete-plan]').first(),card=remove.locator('..'),removeFeedback=card.locator('[data-plan-feedback]');await remove.waitFor();
    const removeSize=await remove.boundingBox();assert.ok(removeSize.width>=48&&removeSize.height>=48,'Remove plan touch target');
    await remove.click();await removeFeedback.getByRole('alert').waitFor();assert.equal(await remove.evaluate(e=>e===document.activeElement),true);
    assert.deepEqual(await page.evaluate(()=>layerPlans),persisted);assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('eleonora-layer-plans'))),persisted);assert.equal(await page.locator('[data-delete-plan]').count(),persisted.length);
    const removeRoot=await removeFeedback.locator('cathedral-notice').evaluateHandle(e=>e.shadowRoot);assert.deepEqual((await page.evaluate(auditTextContrast,removeRoot)).failures,[]);
    await page.screenshot({path:`${shellEvidence}/plan-remove-${width}-${theme}.png`});
    await page.evaluate(()=>window.failPlanWrite=false);await remove.click();assert.deepEqual(await page.evaluate(()=>layerPlans),persisted.slice(1));assert.equal(await page.locator('[data-delete-plan]').first().evaluate(e=>e===document.activeElement),true);
    if(initialCount===1){await page.locator('[data-delete-plan]').click();assert.equal(await page.locator('.room-frontispiece h1').evaluate(e=>e===document.activeElement),true);}
    await page.reload({waitUntil:'domcontentloaded'});assert.equal(await page.locator('[data-delete-plan]').count(),initialCount===1?0:23);assert.deepEqual(errors,[]);
    console.log(`PASS layer-plan recovery ${width}/${theme}: retained storage/form/state, retry, capacity, removal and focus`);await page.close();
  }
  for(const route of ['index','reading'])for(const [width,height] of [[320,256],[375,667],[1440,900]]) {
    const page=await freshPage({viewport:{width,height}});
    await page.addInitScript(()=>sessionStorage.setItem('cathedral-construction-dismissed','yes'));
    await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#settingsButton').click();
    const dialog=page.locator('#settingsDialog');
    const bounds=await dialog.boundingBox();assert.ok(bounds.x>=0&&bounds.y>=0&&bounds.x+bounds.width<=width&&bounds.y+bounds.height<=height,'Settings must fit the viewport');
    for(const size of await dialog.locator('label').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return {width:r.width,height:r.height}})))assert.ok(size.width>=48&&size.height>=48,'Appearance choice rows require 48px hit areas');
    const close=await page.locator('#settingsClose').boundingBox();assert.ok(close.width>=48&&close.height>=48,'Settings close requires a 48px hit area');
    const last=dialog.locator('label').last();await last.click({position:{x:8,y:46}});
    assert.equal(await page.locator('input[name="appearance"][value="contrast"]').isChecked(),true,'The bottom edge of the whole choice row activates the radio');
    if(width===320||width===375) {
      await page.evaluate(()=>document.documentElement.style.fontSize='200%');
      await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,3000))]));
      await dialog.evaluate(e=>e.scrollTop=0);
      const reflow=await dialog.evaluate(e=>{const title=e.querySelector('h2');const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');ctx.font=getComputedStyle(title).font;return {client:e.clientWidth,scroll:e.scrollWidth,title:title.getBoundingClientRect().width,word:ctx.measureText(title.textContent).width}});
      assert.ok(reflow.scroll<=reflow.client,`Enlarged settings text must not overflow horizontally: ${route}/${width} ${JSON.stringify(reflow)}`);
      assert.ok(reflow.title>=reflow.word,'Settings heading must fit without splitting its word');
      assert.ok((await dialog.locator('label').evaluateAll(es=>es.map(e=>parseFloat(getComputedStyle(e).fontSize)))).every(size=>size>=32),'Appearance labels enlarge with the root text size');
      assert.ok(await last.locator('span').evaluate(e=>{const c=document.createElement('canvas').getContext('2d');c.font=getComputedStyle(e).font;return c.measureText('contrast').width<=e.clientWidth;}),'The enlarged appearance label fits whole words');
      for(const size of await dialog.locator('input[type="radio"]').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return {width:r.width,height:r.height,expected:parseFloat(getComputedStyle(document.documentElement).fontSize)*1.25}}))) {
        assert.ok(Math.abs(size.width-size.expected)<1&&Math.abs(size.height-size.expected)<1,'Enlarged appearance indicators retain square geometry without flex compression');
      }
      await last.click();
    }
    await page.keyboard.press('Escape');assert.equal(await dialog.isVisible(),false);
    assert.equal(await page.locator('#settingsButton').evaluate(e=>e===document.activeElement),true,'Escape returns focus to Settings');
    console.log(`PASS settings ${route} ${width}x${height}: 48px controls, viewport fit, full-row activation and Escape focus`);
    await page.close();
  }
  {
    const page=await freshPage({viewport:{width:375,height:900}});
    await page.addInitScript(()=>sessionStorage.setItem('cathedral-construction-dismissed','yes'));
    await page.goto(`${base}index.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    for(const theme of ['light','dark','contrast']) {
      await page.locator('#settingsButton').click();
      await page.locator(`input[name="appearance"][value="${theme}"]`).check();
      assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
      await page.locator('#settingsClose').click();
      await page.reload({waitUntil:'domcontentloaded'});
      assert.equal(await page.locator('html').getAttribute('data-theme'),theme,'Appearance persists after reload');
      assert.equal(await page.locator('#settingsButton > [data-icon]').getAttribute('data-icon'),({light:'light_mode',dark:'dark_mode',contrast:'contrast'})[theme],'Appearance icon follows the persisted mode');
    }
    await page.locator('#settingsButton').click();await page.locator('input[name="appearance"][value="auto"]').check();await page.locator('#settingsClose').click();
    await page.emulateMedia({colorScheme:'dark',contrast:'no-preference'});await page.waitForFunction(t=>document.documentElement.dataset.theme===t,'dark');
    await page.emulateMedia({colorScheme:'light',contrast:'more'});await page.waitForFunction(t=>document.documentElement.dataset.theme===t,'contrast');
    await page.emulateMedia({colorScheme:'light',contrast:'no-preference'});await page.waitForFunction(t=>document.documentElement.dataset.theme===t,'light');
    assert.equal(await page.locator('#settingsButton > [data-icon]').getAttribute('data-icon'),'light_mode','System updates the appearance icon');
    console.log('PASS appearance: real controls, three presets, reload persistence and System preferences');
    await page.close();
  }
  for(const route of ['learn','reading'])for(const [width,height] of [[320,256],[375,667],[667,375],[1440,900]]){
    const page=await freshPage({viewport:{width,height}});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>sessionStorage.removeItem('cathedral-construction-seen'));
    await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});
    await page.reload({waitUntil:'domcontentloaded'});
    const host=page.locator('#constructionNotice');
    await host.locator('dialog[open]').waitFor();
    assert.equal(await host.getAttribute('data-ui-runtime'),'react-tailwind');
    const dialog=host.locator('dialog');
    assert.equal(await dialog.getAttribute('data-ui-component'),'notice-dialog');
    const geometry=await dialog.evaluate(e=>{const r=e.getBoundingClientRect();return {top:r.top,bottom:r.bottom};});
    assert.ok(geometry.top>=0 && geometry.bottom<=height,JSON.stringify(geometry));
    await dialog.locator('.cnx-action').click();
    await page.waitForFunction(()=>!document.querySelector('#constructionNotice').shadowRoot.querySelector('dialog').open);
    await settlePageContent(page);await positionClearNotice(page);
    const trigger=host.locator('.cnx-label');await trigger.click();await page.keyboard.press('Escape');
    assert.equal(await dialog.isVisible(),false);
    assert.equal(await trigger.evaluate(e=>e===e.getRootNode().activeElement),true);
    await settlePageContent(page);
    await showFooter(page,page.locator('.site-footer'));
    await trigger.waitFor({state:'hidden'});
    await positionClearNotice(page);
    await trigger.waitFor({state:'visible'});
    // Storefront tokens change colour without changing component source or behaviour.
    await host.evaluate(e=>e.style.setProperty('--ui-warning','rgb(12, 34, 56)'));
    assert.equal(await trigger.evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(12, 34, 56)');
    // Exercise a distinct variant and its public dismiss event through the adapter.
    await page.evaluate(()=>{const e=document.createElement('cathedral-notice');e.id='variant-test';e.setAttribute('kind','error');e.setAttribute('heading','Example error');e.setAttribute('message','Correct the highlighted value.');e.setAttribute('dismissible','');e.setAttribute('announce','');e.addEventListener('notice-dismiss',()=>e.dataset.dismissed='yes');document.body.append(e);});
    const variant=page.locator('#variant-test');await variant.locator('[role="alert"]').waitFor();
    await variant.locator('.cnx-close').focus();await page.keyboard.press('Enter');assert.equal(await variant.getAttribute('data-dismissed'),'yes');
    assert.equal(await variant.isVisible(),false);
    await positionClearNotice(page);
    const dismiss=host.getByRole('button',{name:'Dismiss Under construction'});
    const dismissSize=await dismiss.boundingBox();
    assert.ok(dismissSize.width>=48 && dismissSize.height>=48);
    assert.ok(dismissSize.x>=0 && dismissSize.x+dismissSize.width<=width);
    await dismiss.click();
    assert.equal(await host.isVisible(),false);
    assert.equal(await page.evaluate(()=>sessionStorage.getItem('cathedral-construction-dismissed')),'yes');
    await page.goto(`${base}${route==='learn'?'reading':'learn'}.html`,{waitUntil:'domcontentloaded'});
    assert.equal(await page.locator('#constructionNotice').count(),0,'Dismissal must persist between rooms in this tab');
    assert.deepEqual(errors,[]);
    console.log(`PASS ${route} ${width}x${height}: React runtime, dialog bounds, dismiss/reopen, Escape, focus, theme override, alert variant, label dismissal and room-navigation persistence`);
    await page.close();
  }
  for(const [width,height] of [[320,667],[375,667],[1440,900]]) {
    const page=await freshPage({viewport:{width,height}});
    await page.addInitScript(()=>sessionStorage.setItem('cathedral-construction-dismissed','yes'));
    await page.goto(`${base}reading.html?review=reader-return&book=carve-your-clay-hilda-carr-eb4c3f28&page=13#source-library`,{waitUntil:'domcontentloaded'});
    await page.reload({waitUntil:'domcontentloaded'});
    const navigation=page.locator('#sourceReader [data-ui-component="page-navigation"]');
    await navigation.waitFor();
    await page.waitForFunction(()=>document.querySelector('#sourcePageNumber').value==='13');
    assert.equal(await page.locator('#sourceClose').getAttribute('data-ui-component'),'button','Reader close uses the shared Button');
    for(const id of ['sourcePrev','sourceNext','sourcePageNumber','sourceClose']) {
      const box=await page.locator('#'+id).boundingBox();
      assert.ok(box.height>=48 && box.width>=48 && box.x>=0 && box.x+box.width<=width,`${id}: ${JSON.stringify(box)}`);
    }
    const previous=await page.locator('#sourcePrev').boundingBox();
    const next=await page.locator('#sourceNext').boundingBox();
    assert.ok(Math.abs(previous.y-next.y)<1,'Previous and Next must share a row');
    await page.locator('#sourceNext').click();
    await page.waitForFunction(()=>document.querySelector('#sourcePageNumber').value==='14');
    await page.locator('#sourcePrev').click();
    await page.waitForFunction(()=>document.querySelector('#sourcePageNumber').value==='13');
    await page.locator('#sourcePageNumber').fill('1');await page.locator('#sourcePageNumber').press('Tab');
    await page.waitForFunction(()=>document.querySelector('#sourcePrev').disabled);
    assert.equal(new URL(page.url()).searchParams.get('page'),'1');
    await page.locator('#sourceClose').click();
    assert.equal(await page.locator('#sourceReader').isVisible(),false);
    await page.waitForFunction(()=>!new URL(location.href).searchParams.has('book'));
    assert.equal(new URL(page.url()).searchParams.has('page'),false);
    assert.equal(new URL(page.url()).searchParams.get('review'),'reader-return','Unrelated query state must survive closing');
    assert.equal(await page.locator('#sourceSearch').evaluate(e=>e===document.activeElement),true,'Direct reader links return focus to source search');
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>/\d/.test(document.querySelector('#sourceCount')?.textContent||''));
    assert.equal(await page.locator('#sourceReader').isVisible(),false,'Reload must not reopen an explicitly closed reader');
    const opener=page.locator('#sourceResults [data-book]').first();
    await opener.click();await page.locator('#sourceReader[open]').waitFor();
    await page.waitForFunction(()=>!document.querySelector('#sourcePageNumber').disabled);
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>!new URL(location.href).searchParams.has('book'));
    assert.equal(await opener.evaluate(e=>e===document.activeElement),true,'Escape returns focus to the source opener');
    let releaseCatalogue;
    const catalogueGate=new Promise(resolve=>releaseCatalogue=resolve);
    await page.route('**/assets/library/expanded/catalogue.json',async route=>{await catalogueGate;await route.continue();});
    await page.goto(`${base}recipes.html?review=reader-return`,{waitUntil:'domcontentloaded'});
    await page.locator('#recipeRail .recipe-volume').first().click();
    assert.equal(await page.locator('.open-source-page').count(),0,'Source action waits for its catalogue mapping');
    releaseCatalogue();
    const recipeOpener=page.locator('.open-source-page');await recipeOpener.waitFor();
    assert.equal(await recipeOpener.count(),1,'An already-open recipe gains exactly one action when its catalogue is ready');
    const recipeAddress=page.url();
    await recipeOpener.evaluate(e=>{document.activeElement?.blur();e.click();});
    await page.locator('#sourceReader[open]').waitFor();
    await page.waitForFunction(()=>!document.querySelector('#sourcePageNumber').disabled);
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>document.activeElement?.matches('.open-source-page'));
    assert.equal(page.url(),recipeAddress,'Reader must preserve the recipe route URL');
    console.log(`PASS reader ${width}x${height}: shared navigation, 48px controls, aligned Previous/Next, page changes, first-page boundary, clean close URL, reload and focus return`);
    await page.close();
  }
  for(const [width,height] of [[320,667],[375,667],[1440,900]]) {
    for(const theme of ['light','dark','contrast']) {
      const page=await freshPage({viewport:{width,height}});
      await page.addInitScript(theme=>{sessionStorage.setItem('cathedral-construction-dismissed','yes');localStorage.setItem('eleonora-appearance-v2',theme);},theme);
      let attempts=0,releaseRetry;
      const retryGate=new Promise(resolve=>releaseRetry=resolve);
      await page.route('**/assets/library/expanded/carve-your-clay-hilda-carr-eb4c3f28.json',async route=>{
        attempts++;
        if(attempts<=2) await route.fulfill({status:503,body:'Source temporarily unavailable'});
        else {await retryGate;await route.continue();}
      });
      await page.goto(`${base}reading.html?book=carve-your-clay-hilda-carr-eb4c3f28&page=20`,{waitUntil:'domcontentloaded'});
      const retry=page.locator('#sourceRetry');await retry.waitFor();
      assert.equal(await page.locator('#sourceTitle').textContent(),'Source unavailable');
      assert.equal(await retry.getAttribute('data-ui-component'),'button');
      const box=await retry.boundingBox();assert.ok(box.height>=48&&box.width>=48&&box.x>=0&&box.x+box.width<=width);
      assert.equal(await page.locator('#sourcePageBody').getAttribute('aria-busy'),'false');
      assert.equal(await page.locator('#sourcePageNumber').isDisabled(),true);
      assert.match(await page.locator('#sourceReader [role="status"]').textContent(),/could not be loaded/);
      await retry.focus();await retry.press('Enter');
      await page.waitForFunction(()=>document.querySelector('#sourceRetry')&&document.querySelector('#sourcePageBody').getAttribute('aria-busy')==='false');
      assert.equal(attempts,2,'Failed retry may be retried again');
      assert.equal(await retry.count(),1,'Recovery must not duplicate the action');
      await retry.focus();await retry.press('Enter');
      await page.waitForFunction(()=>document.querySelector('#sourcePageBody').getAttribute('aria-busy')==='true');
      assert.equal(await page.locator('#sourcePageNumber').isDisabled(),true);
      assert.equal(await page.locator('#sourceReader [role="status"]').textContent(),'Opening source page…');
      releaseRetry();
      await page.waitForFunction(()=>document.querySelector('#sourcePageNumber').value==='20'&&!document.querySelector('#sourcePageNumber').disabled);
      assert.equal(attempts,3);assert.equal(await retry.count(),0);
      assert.equal(await page.locator('#sourceClose').evaluate(e=>e===document.activeElement),true,'Replacing Retry retains focus inside the reader');
      assert.equal(await page.locator('#sourcePageBody').getAttribute('aria-busy'),'false');
      assert.equal(await page.locator('#sourceReader [role="status"]').textContent(),'Source page 20 loaded.');
      await page.locator('#sourceNext').click();
      await page.waitForFunction(()=>document.querySelector('#sourcePageNumber').value==='21');
      await page.keyboard.press('Escape');
      await page.waitForFunction(()=>document.activeElement?.id==='sourceSearch');
      assert.equal(new URL(page.url()).searchParams.has('book'),false);
      console.log(`PASS reader recovery ${width} ${theme}: repeated failure, shared 48px Retry, requested page, loading status, navigation and focus return`);
      await page.close();
    }
  }
  for(const width of [320,375,1440]) {
    const page=await freshPage({viewport:{width,height:667}});
    await page.addInitScript(()=>sessionStorage.setItem('cathedral-construction-dismissed','yes'));
    await page.goto(`${base}atlas.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>document.querySelector('#resultCount')?.textContent.includes('Showing'));
    for(const scale of [1,2]) {
      await page.evaluate(scale=>document.documentElement.style.fontSize=`${scale*100}%`,scale);
      const layout=await page.locator('.atlas-result').evaluate(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');ctx.font=s.font;return {width:r.width,height:r.height,lineHeight:parseFloat(s.lineHeight),minWordWidth:ctx.measureText('Showing').width,overflow:document.documentElement.scrollWidth>innerWidth};});
      assert.ok(layout.width>=layout.minWordWidth,`Atlas count must fit its longest word: ${JSON.stringify(layout)}`);
      assert.ok(layout.height<=layout.lineHeight*3,`Atlas count must stay readable: ${JSON.stringify(layout)}`);
      assert.equal(layout.overflow,false,`Atlas overflow at ${width}px / ${scale*100}% text`);
    }
    console.log(`PASS Atlas results ${width}: readable count and no overflow at 100%/200% root text`);
    await page.close();
  }
  for(const route of ['index','atlas','glaze-families','recipes','layering','learn','kiln','materials','restoration','masters','tribute','notebook']) {
    for(const width of (['index','recipes'].includes(route)?[375,1440]:[375])) {
      const page=await freshPage({viewport:{width,height:667}});
      await page.addInitScript(()=>sessionStorage.setItem('cathedral-construction-dismissed','yes'));
      const indices=[];
      await page.route('**/assets/library/expanded/search*',async request=>{indices.push(request.request().url());await request.abort();});
      await page.route('**/assets/library/expanded/recipe-search.json',async request=>{indices.push(request.request().url());await request.abort();});
      await page.goto(`${base}${route}.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>document.querySelector('#sourceBook')?.options.length>1);
      await page.waitForTimeout(100);
      assert.equal(await page.locator('#source-library').isVisible(),false);
      assert.deepEqual(indices,[],`${route}/${width}: hidden library must not request its text index`);
      console.log(`PASS deferred source search ${route}/${width}: catalogue ready, no hidden-index requests`);
      await page.close();
    }
  }
  {
    const page=await freshPage({viewport:{width:375,height:667}});
    await page.addInitScript(()=>sessionStorage.setItem('cathedral-construction-dismissed','yes'));
    const indices=[];page.on('request',r=>{if(/\/expanded\/search-/.test(r.url()))indices.push(r.url());});
    await page.goto(`${base}reading.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>/\d/.test(document.querySelector('#sourceCount')?.textContent||''));
    assert.ok(indices.length>1,'Reading retains its full-text index');
    const originalCount=await page.locator('#sourceCount').textContent();
    await page.locator('#sourceSearch').fill('sgraffito');
    await page.waitForFunction(original=>{const text=document.querySelector('#sourceCount')?.textContent||'';return text!==original&&/\d/.test(text)&&!text.includes('Searching');},originalCount);
    assert.ok(await page.locator('#sourceResults .source-hit').count()>0,'Reading search remains usable');
    console.log('PASS Reading search: index, query and source hits remain available');
    await page.close();
  }
  const recoveryEvidence=resolve(root,'.audit-artifacts');await mkdir(recoveryEvidence,{recursive:true});
  for(const width of [320,375,1440]) for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:667}});
    await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes');},theme);
    let recover=false,release,book;
    await page.route('**/assets/library/expanded/search-parts.json',route=>route.fulfill({status:503,body:'unavailable'}));
    await page.route('**/assets/library/expanded/recipe-search.json',async route=>{
      if(!recover)return route.fulfill({status:503,body:'unavailable'});
      await new Promise(resolve=>release=resolve);
      await route.fulfill({contentType:'application/json',body:JSON.stringify([{book,page:1,text:'recovery fixture',recipeCandidate:true}])});
    });
    await page.goto(`${base}reading.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    const retry=page.locator('#sourceSearchRetry');
    await retry.waitFor({state:'visible'});
    await page.locator('#readingFilters summary').click();
    book=await page.locator('#sourceBook option').nth(1).getAttribute('value');
    await page.locator('#sourceSearch').fill('recovery');
    await page.locator('#sourceBook').selectOption(book);
    await page.locator('#sourceScope').selectOption('recipes');
    // Let the input debounce finish before the explicit retry.
    await page.waitForTimeout(300);await retry.waitFor({state:'visible'});
    assert.equal(await retry.getAttribute('data-ui-component'),'button');
    const bounds=await retry.boundingBox();assert.ok(bounds.width>=48&&bounds.height>=48);
    const contrast=await page.evaluate(auditTextContrast);assert.equal(contrast.failures.length,0);
    await retry.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await page.screenshot({path:resolve(recoveryEvidence,`search-retry-${width}-${theme}.png`)});
    recover=true;await retry.focus();await page.keyboard.press('Enter');
    await page.waitForFunction(()=>document.querySelector('#sourceResults').getAttribute('aria-busy')==='true');
    assert.equal(await page.locator('#sourceResults').isVisible(),false);
    assert.equal(await page.locator('#sourceMore').isVisible(),false);
    assert.equal(await page.locator('#sourceSearch').evaluate(el=>el===document.activeElement),true);
    while(!release)await page.waitForTimeout(10);release();
    await page.waitForFunction(()=>document.querySelector('#sourceCount').textContent==='1 pages · 1 sources');
    assert.equal(await page.locator('#sourceSearch').inputValue(),'recovery');
    assert.equal(await page.locator('#sourceBook').inputValue(),book);
    assert.equal(await page.locator('#sourceScope').inputValue(),'recipes');
    assert.equal(await page.locator('#sourceResults .source-hit').count(),1);
    assert.equal(await page.locator('#sourceResults').getAttribute('aria-busy'),'false');
    assert.equal(await retry.isVisible(),false);
    await page.locator('#sourceSearch').fill('unmatched-fixture-word');
    await page.waitForFunction(()=>document.querySelector('#sourceCount').textContent==='0 pages · 0 sources');
    assert.ok((await page.locator('#sourceResults').innerText()).includes('No matching pages'));
    await page.locator('#sourceScope').selectOption('all');await retry.waitFor({state:'visible'});
    assert.equal(await page.locator('#sourceResults').isVisible(),false,'Old results must not remain visible after a failed scope change');
    assert.equal(await page.locator('#sourceMore').isVisible(),false);
    console.log(`PASS search recovery ${width}/${theme}: shared retry, busy state, retained filters, focus, empty and stale results`);
    await page.close();
  }
  for(const width of [320,375,1440]) for(const theme of ['light','dark','contrast']) {
    const page=await freshPage({viewport:{width,height:667}});
    await page.addInitScript(theme=>{localStorage.setItem('eleonora-appearance-v2',theme);sessionStorage.setItem('cathedral-construction-dismissed','yes');},theme);
    let phase='catalogue-failure',release;
    await page.route('**/assets/library/expanded/catalogue.json',async route=>{
      if(phase==='catalogue-failure')return route.fulfill({status:503,body:'unavailable'});
      if(phase==='recover')await new Promise(resolve=>release=resolve);
      return route.continue();
    });
    await page.route('**/assets/library/expanded/visuals/index.json',route=>phase==='visual-failure'?route.fulfill({status:503,body:'unavailable'}):route.continue());
    // Isolate bootstrap recovery; ordinary full-text integration is checked above.
    await page.route('**/assets/library/expanded/search-parts.json',route=>route.fulfill({contentType:'application/json',body:'[]'}));
    await page.goto(`${base}reading.html`,{waitUntil:'domcontentloaded'});await page.reload({waitUntil:'domcontentloaded'});
    const retry=page.locator('#sourceSearchRetry'),status=page.locator('#sourceCount');
    await retry.waitFor({state:'visible'});
    assert.ok((await status.innerText()).includes('catalogue could not load'));
    assert.equal(await status.isVisible(),true,'Catalogue failure must be exposed in the visible status');
    assert.equal(await page.locator('#sourceBook').isDisabled(),true);
    await page.locator('#sourceSearch').fill('copper');await page.waitForTimeout(300);
    assert.ok((await status.innerText()).includes('catalogue could not load'),'Typing must not start search before catalogue readiness');
    phase='visual-failure';await retry.click();await retry.waitFor({state:'visible'});
    assert.ok((await status.innerText()).includes('catalogue could not load'));
    const bounds=await retry.boundingBox();assert.ok(bounds.width>=48&&bounds.height>=48);
    assert.equal(await retry.getAttribute('data-ui-component'),'button');
    const contrast=await page.evaluate(auditTextContrast);assert.equal(contrast.failures.length,0);
    await retry.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await page.screenshot({path:resolve(recoveryEvidence,`catalogue-retry-${width}-${theme}.png`)});
    phase='recover';await retry.focus();await page.keyboard.press('Enter');
    await page.waitForFunction(()=>document.querySelector('#sourceCount').textContent==='Loading the source catalogue…');
    assert.equal(await page.locator('#sourceResults').getAttribute('aria-busy'),'true');
    assert.equal(await page.locator('#sourceSearch').evaluate(el=>el===document.activeElement),true);
    while(!release)await page.waitForTimeout(10);release();
    await page.waitForFunction(()=>document.querySelector('#sourceCount').textContent==='0 pages · 0 sources');
    assert.equal(await page.locator('#sourceBook').isEnabled(),true);
    assert.equal(await page.locator('#sourceScope').isEnabled(),true);
    assert.equal(await page.locator('#sourceSearch').inputValue(),'copper');
    assert.equal(await retry.isVisible(),false);
    const ids=await page.locator('#sourceBook option').evaluateAll(options=>options.map(o=>o.value));
    assert.ok(ids.length>1);assert.equal(ids.length,new Set(ids).size,'Recovery must not duplicate catalogue options');
    assert.ok(await page.locator('#shelves article').count()>0,'Book discovery must recover');
    console.log(`PASS catalogue recovery ${width}/${theme}: visible failure, metadata retry, busy state, query/focus and restored discovery`);
    await page.close();
  }
  if(process.env.FULL_PAGE_AUDIT==='1') {
    const folder=resolve(root,'.audit-artifacts');await mkdir(folder,{recursive:true});
    const reports=[];
    const allRoutes=['index','atlas','glaze-families','recipes','layering','learn','kiln','materials','restoration','masters','tribute','notebook','reading'];
    const routes=process.env.AUDIT_ROUTES?process.env.AUDIT_ROUTES.split(','):allRoutes;
    assert.ok(routes.length&&routes.every(route=>allRoutes.includes(route)),'Unknown audit route');
    const cases=routes.flatMap(route=>[320,375,1440].map(width=>({route,width})));
    await Promise.all(Array.from({length:1},async()=>{while(cases.length){
      const {route,width}=cases.shift();
      const errors=[];
      let height;
      const themes=[];
      for(const theme of ['light','dark','contrast']) {
        const page=await freshPage({viewport:{width,height:900}});
        page.on('pageerror',e=>errors.push(e.message));
        await page.addInitScript(theme=>{
          sessionStorage.setItem('cathedral-construction-dismissed','yes');
          localStorage.setItem('eleonora-appearance-v2',theme);
        },theme);
        await page.goto(`${base}${route}.html?visual-audit=${Date.now()}`,{waitUntil:'domcontentloaded'});
        await page.reload({waitUntil:'domcontentloaded'});
        await page.waitForTimeout(450);
        assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
        await checkPrimaryNavigation(page,route,width);
        if(route==='learn') {
          const indexed=await page.locator('#sourceLessonIndex a').evaluateAll(links=>links.map(a=>({href:a.getAttribute('href'),label:a.textContent,height:a.getBoundingClientRect().height})));
          const lessons=await page.locator('#path > article.knowledge-paths[id]').evaluateAll(articles=>articles.map(a=>({href:'#'+a.id,label:a.querySelector('h3').textContent})));
          assert.ok(lessons.length>0,'Source-led lessons remain present');
          assert.deepEqual(indexed.map(({href,label})=>({href,label})),lessons,'Every rendered source lesson has an exact labelled index target');
          for(const link of indexed)assert.ok(link.height>=44,'Shared contextual links retain the control target floor');
          assert.equal(await page.locator('#sourceLessonIndex').locator('details').count(),0,'Source lesson navigation stays open');
          assert.equal(await page.getByRole('navigation',{name:'Learning sections',exact:true}).getByRole('link',{name:'Source-led studio lessons',exact:true}).getAttribute('href'),'#sourceLessonIndex');
        }
        if(route!=='index')assert.equal(await page.locator('.hero').isVisible(),false,`${route}/${width}/${theme}: interior hero stays hidden`);
        let stateHeight,captureHeight,capture;
        for(let attempt=0;attempt<3;attempt++) {
          await settlePageContent(page);
          stateHeight=await page.evaluate(()=>document.documentElement.scrollHeight);
          for(let y=0;y<stateHeight;y+=780){await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await page.waitForTimeout(40);}
          await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await page.waitForTimeout(150);
          capture=await page.screenshot({path:`${folder}/${route}-${width}-${theme}-full.png`,fullPage:true});
          captureHeight=await page.evaluate(()=>document.documentElement.scrollHeight);
          if(capture.readUInt32BE(20)===stateHeight&&captureHeight===stateHeight)break;
          console.log(`RETAKE ${route}/${width}/${theme}: layout changed during capture (attempt ${attempt+1})`);
        }
        assert.equal(capture.readUInt32BE(20),stateHeight,`${route}/${width}/${theme}: full-page PNG height must cover the document`);
        assert.equal(captureHeight,stateHeight,`${route}/${width}/${theme}: document height changed during capture`);
        if(theme==='light') {
          height=stateHeight;
          await writeFile(`${folder}/${route}-${width}-full.png`,capture);
        }
        const tileCaptures=await captureLongPageTiles(page,folder,`${route}-${width}-${theme}`,captureHeight);
        const footer=page.locator('.site-footer');
        await showFooter(page,footer);
        const textAudit=await page.evaluate(auditTextContrast);
        assert.deepEqual(textAudit.failures,[],`${route}/${width}/${theme}: text below 7:1`);
        const mediaAudit=await page.evaluate(auditCathedralMedia);
        assert.deepEqual(mediaAudit.errors,[],`${route}/${width}/${theme}: shared media geometry`);
        const result=await footer.evaluate(e=>{
          const rgb=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);
          const luminance=s=>rgb(s).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4}).reduce((v,x,i)=>v+x*[.2126,.7152,.0722][i],0);
          const bg=getComputedStyle(e).backgroundColor;
          const contrast=c=>{const a=luminance(c),b=luminance(bg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
          const text=[...e.querySelectorAll('blockquote,p,a,.footer-eleonora,strong')].map(x=>({text:x.textContent.trim().slice(0,90),ratio:contrast(getComputedStyle(x).color)}));
          const brand=e.querySelector('.footer-brand > span');const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');ctx.font=getComputedStyle(brand).font;
          return {theme:document.documentElement.dataset.theme,text,brandWidth:brand.getBoundingClientRect().width,longestWordWidth:ctx.measureText('Cathedral').width,footerOverflow:e.scrollWidth>e.clientWidth,documentOverflow:document.documentElement.scrollWidth>innerWidth};
        });
        const footerState=await page.evaluate(()=>({footer:document.querySelector('.site-footer').getBoundingClientRect().toJSON(),height:document.documentElement.scrollHeight,scrollY,viewport:innerHeight,utilityHidden:document.querySelector('.back-to-top').hidden}));
        assert.ok(footerState.footer.top<footerState.viewport&&footerState.footer.bottom>0,`${route}/${width}/${theme}: footer moved out of the inspected viewport ${JSON.stringify(footerState)}`);
        assert.equal(await page.locator('.back-to-top').isVisible(),false,`${route}/${width}/${theme}: page utility must not cover footer links ${JSON.stringify(footerState)}`);
        assert.ok(!result.documentOverflow,`${route}/${width}/${theme}: document overflow`);
        assert.ok(!result.footerOverflow,`${route}/${width}: footer overflow`);
        assert.ok(result.brandWidth>=result.longestWordWidth,`${route}/${width}: wordmark crushed`);
        for(const x of result.text)assert.ok(x.ratio>=7,`${route}/${width}/${theme}: footer contrast ${x.text} ${x.ratio}`);
        if(route==='index') {
          assert.equal(await page.locator('details.room-discovery').count(),0,'Room discovery must not collapse');
          assert.ok(await page.locator('#roomGrid .room-card').count()>=8,'All rooms stay visible');
          const rooms=await page.locator('#roomGrid .room-card').evaluateAll(cards=>cards.map(card=>{
            const lum=s=>s.match(/[\d.]+/g).slice(0,3).map(Number).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4}).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);
            const bg=lum(getComputedStyle(card).backgroundColor);
            return [...card.querySelectorAll('h3,p,.room-kicker,.room-enter')].map(el=>{const fg=lum(getComputedStyle(el).color);return {text:el.textContent,ratio:(Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05)}});
          }));
          for(const card of rooms)for(const text of card)assert.ok(text.ratio>=7,`${theme}: room contrast ${text.text}: ${text.ratio}`);
          await page.locator('#roomGrid').screenshot({path:`${folder}/rooms-${width}-${theme}.png`});
          await showFooter(page,footer);
        }
        await footer.screenshot({path:`${folder}/${route}-${width}-${theme}-footer.png`});themes.push({...result,textAudit,mediaAudit,tileCaptures});
        await page.close();
      }
      assert.equal(errors.length,0,`${route}/${width}: runtime errors ${errors.join('; ')}`);
      reports.push({route,width,height,errors,themes});
      console.log(`AUDIT ${route} ${width}: full-page capture, cache disabled + cleared + reload, footer geometry and 3 themes; documentOverflow=${themes[0].documentOverflow}; errors=${errors.length}`);
    }}));
    reports.sort((a,b)=>a.route.localeCompare(b.route)||a.width-b.width);
    await writeFile(`${folder}/report.json`,JSON.stringify({date:new Date().toISOString(),base,liveRequestIntervalMs:liveRequestInterval,scope:`${routes.length} routes × 3 widths × 3 themes; fresh browser context per theme, full-page and footer captures. Pages over 16000px additionally have overlapping viewport tiles with verified document-end coverage; use these for long-page visual review. Text floor 7:1. Construction notice dismissed; other interactions covered only by targeted tests.`,reports},null,2));
  }
}finally{await browser.close();if(server)await new Promise(resolve=>server.close(resolve));}
