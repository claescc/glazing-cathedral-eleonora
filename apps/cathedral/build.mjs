import {build} from 'esbuild';
import {execFileSync} from 'node:child_process';
import {mkdirSync, readFileSync, writeFileSync, rmSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {collectMediaDimensions} from '../../tools/media-dimensions.mjs';
const root=new URL('../../',import.meta.url);
mkdirSync(new URL('assets/design-system',root),{recursive:true});
execFileSync('pnpm',['exec','tailwindcss','-i','src/notice.css','-o','../../assets/design-system/notice.css','--minify'],{cwd:new URL('.',import.meta.url),stdio:'inherit'});
const styleVersion=createHash('sha256').update(readFileSync(new URL('assets/design-system/notice.css',root))).digest('hex').slice(0,12);
const indexPath=new URL('index.html',root);
await build({entryPoints:[new URL('src/media.ts',import.meta.url).pathname],bundle:true,minify:true,format:'iife',target:'es2022',define:{__MEDIA_DIMENSIONS__:JSON.stringify(await collectMediaDimensions(root))},outfile:new URL('cathedral-media.js',root).pathname});
const mediaVersion=createHash('sha256').update(readFileSync(new URL('cathedral-media.js',root))).digest('hex').slice(0,12);
writeFileSync(indexPath,readFileSync(indexPath,'utf8').replace(/src="cathedral-media\.js[^\"]*"/,`src="cathedral-media.js?v=${mediaVersion}"`));
// Stylesheet URLs and generated JavaScript payloads have independent versions.
writeFileSync(indexPath,readFileSync(indexPath,'utf8').replace(/<link data-ui-styles[^>]*>/,`<link data-ui-styles rel="stylesheet" href="assets/design-system/notice.css?v=${styleVersion}">`));
await build({entryPoints:[new URL('src/notices.tsx',import.meta.url).pathname],bundle:true,minify:true,format:'iife',target:'es2022',jsx:'automatic',define:{'process.env.NODE_ENV':'"production"',__UI_STYLE_VERSION__:JSON.stringify(styleVersion)},outfile:new URL('cathedral-notice.js',root).pathname,legalComments:'eof'});
const noticeVersion=createHash('sha256').update(readFileSync(new URL('cathedral-notice.js',root))).digest('hex').slice(0,12);
writeFileSync(indexPath,readFileSync(indexPath,'utf8').replace(/(src="cathedral-notice\.js)[^"]*"/g,`$1?v=${noticeVersion}"`));

await build({entryPoints:[new URL('src/floating-utilities.ts',import.meta.url).pathname],bundle:true,minify:true,format:'iife',target:'es2022',outfile:new URL('assets/design-system/floating-utilities.js',root).pathname});
const floatingVersion=createHash('sha256').update(readFileSync(new URL('assets/design-system/floating-utilities.js',root))).digest('hex').slice(0,12);
writeFileSync(indexPath,readFileSync(indexPath,'utf8').replace(/(src="assets\/design-system\/floating-utilities\.js)[^"]*"/g,`$1?v=${floatingVersion}"`));

await build({entryPoints:[new URL('src/back-to-top.ts',import.meta.url).pathname],bundle:true,minify:true,format:'iife',target:'es2022',outfile:new URL('back-to-top.js',root).pathname});
const scrollVersion=createHash('sha256').update(readFileSync(new URL('back-to-top.js',root))).digest('hex').slice(0,12);
writeFileSync(indexPath,readFileSync(indexPath,'utf8').replace(/(src="back-to-top\.js)[^"]*"/g,`$1?v=${scrollVersion}"`));

const constructionVersion=createHash('sha256').update(readFileSync(new URL('construction-notice.js',root))).digest('hex').slice(0,12);
writeFileSync(indexPath,readFileSync(indexPath,'utf8').replace(/(src="construction-notice\.js)[^"]*"/g,`$1?v=${constructionVersion}"`));

// Pre-render shared React controls for the existing synchronous reader.
const template=new URL('page-navigation-template.cjs',root);
try {
  await build({stdin:{contents:"import {renderToStaticMarkup} from 'react-dom/server';import {PageNavigation} from '../../packages/ui/src/page-navigation';import {Button} from '../../packages/ui/src/button';import {Icon} from '../../packages/ui/src/icon';process.stdout.write(JSON.stringify({backToTopButton:renderToStaticMarkup(<Button className='back-to-top cnx-scroll-utility cnx-bottom-navigation-utility' hidden><span aria-hidden='true'>↑</span> Back to top</Button>),atlasFilters:renderToStaticMarkup(<>{[['all','All surfaces'],['recipe','Recipes'],['family','Historic']].map(([value,label])=><Button key={value} className='cnx-filter-action' data-kind={value} aria-pressed={value==='all'}>{label}</Button>)}</>),bookFilters:renderToStaticMarkup(<>{[['all','All'],['indexed','Deeply indexed'],['practice','Studio practice'],['history','History'],['science','Science']].map(([value,label])=><Button key={value} data-book-filter={value} className={value==='all'?'cnx-filter-action on':'cnx-filter-action'} aria-pressed={value==='all'}>{label}</Button>)}</>),planSaveButton:renderToStaticMarkup(<Button id='saveLayerPlan' className='lab-save cnx-button-surface'>Save this test plan in the Notebook</Button>),glazeCloseButton:renderToStaticMarkup(<Button id='close' className='close cnx-button-surface cnx-button-icon' aria-label='Close glaze book'><Icon name='close'/></Button>),html:renderToStaticMarkup(<PageNavigation idPrefix='source' pageLabel='Page in file'/>),closeButton:renderToStaticMarkup(<Button id='sourceClose' className='cnx-button-surface' aria-label='Close source page'>Close ×</Button>),searchRetryButton:renderToStaticMarkup(<Button id='sourceSearchRetry' className='cnx-button-surface' hidden>Try again</Button>),retryButton:renderToStaticMarkup(<Button id='sourceRetry' className='cnx-button-surface'>Try again</Button>)}));",resolveDir:new URL('.',import.meta.url).pathname,loader:'tsx'},bundle:true,platform:'node',format:'cjs',jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},outfile:template.pathname});
  const controls=JSON.parse(execFileSync(process.execPath,[template.pathname],{encoding:'utf8'}));
  const {atlasFilters,bookFilters,glazeCloseButton,planSaveButton,...readerControls}=controls;
  writeFileSync(indexPath,readFileSync(indexPath,'utf8').replace(/(<div\b(?=[^>]*\bid="kindTabs")[^>]*>)[\s\S]*?<\/div>/,`$1${atlasFilters}</div>`).replace(/(<div\b(?=[^>]*\bid="bookFilters")[^>]*>)[\s\S]*?<\/div>/,`$1${bookFilters}</div>`));
  writeFileSync(indexPath,readFileSync(indexPath,'utf8').replace(/<button\b[^>]*\bid="close"[^>]*>[\s\S]*?<\/button>/,glazeCloseButton));
  writeFileSync(indexPath,readFileSync(indexPath,'utf8').replace(/<button\b[^>]*\bid="saveLayerPlan"[^>]*>[\s\S]*?<\/button>/,planSaveButton));
  writeFileSync(new URL('assets/design-system/page-navigation.js',root),'window.cathedralPageNavigation='+JSON.stringify({...readerControls,stylesheet:'assets/design-system/notice.css?v='+styleVersion})+';\n');
} finally {rmSync(template,{force:true});}
const navigationVersion=createHash('sha256').update(readFileSync(new URL('assets/design-system/page-navigation.js',root))).digest('hex').slice(0,12);
writeFileSync(indexPath,readFileSync(indexPath,'utf8').replace(/(src="assets\/design-system\/page-navigation\.js)[^"]*"/g,`$1?v=${navigationVersion}"`));

// Render the same reusable Icon used by React consumers into the static shell.
const iconTemplate=new URL('shell-icons-template.cjs',root);
try {
  await build({stdin:{contents:"import {renderToStaticMarkup} from 'react-dom/server';import {Icon} from '../../packages/ui/src/icon';import symbols from '../../packages/ui/src/material-symbols.json';process.stdout.write(JSON.stringify(Object.fromEntries(Object.keys(symbols).map(name=>[name,renderToStaticMarkup(<Icon name={name}/>)]))));",resolveDir:new URL('.',import.meta.url).pathname,loader:'tsx'},bundle:true,platform:'node',format:'cjs',jsx:'automatic',define:{'process.env.NODE_ENV':'\"production\"'},outfile:iconTemplate.pathname});
  const icons=JSON.parse(execFileSync(process.execPath,[iconTemplate.pathname],{encoding:'utf8'}));
  const replaceIcons=html=>html.replace(/<span class="material-symbols-rounded cnx-icon-svg[^"]*"[^>]*data-icon="([a-z_]+)"[^>]*><svg[\s\S]*?<\/svg><\/span>/g,(whole,name)=>icons[name]||whole).replace(/<span class="material-symbols-rounded" aria-hidden="true">([a-z_]+)<\/span>/g,(whole,name)=>icons[name]||whole);
  let html=readFileSync(indexPath,'utf8');
  html=html.replace(/<(header|dialog|nav)\b[^>]*(?:class="threshold[^"]*"|id="settingsDialog"|class="mobile-nav[^"]*")[^>]*>[\s\S]*?<\/\1>/g,replaceIcons);
  writeFileSync(indexPath,html);
} finally {rmSync(iconTemplate,{force:true});}
