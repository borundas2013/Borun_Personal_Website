import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
process.chdir(path.dirname(fileURLToPath(import.meta.url)));
const read = name => JSON.parse(fs.readFileSync('data/'+name+'.json','utf8'));
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pages = {index:'Home', research:'Research', publications:'Publications', teaching:'Teaching', experience:'Experience', awards:'Awards', service:'Academic Service', news:'News', gallery:'Gallery', blog:'Blog', contact:'Contact'};
const research = read('research'), papers = read('publications'), news = read('news');
const link = (page,label,cls='') => `<a class="${cls}" href="${page}.html">${label}</a>`;
const label = text => `<span class="label">${text}</span>`;
const header = (title,desc) => `<header class="intro"><h1>${title}</h1><p>${desc}</p></header>`;
const row = (date,title,detail) => `<article class="row"><span class="meta">${esc(date)}</span><div><h3>${esc(title)}</h3><p>${esc(detail)}</p></div></article>`;
const filters = (items,all) => `<div class="filters" aria-label="Filter entries"><button data-filter="" aria-pressed="true">${all}</button>${[...new Set(items.map(i=>i.category))].map(c=>`<button data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}</div><span class="sr" role="status"></span>`;
const cvLink = '<a class="secondary" href="https://drive.google.com/file/d/1CpJv4nzxoEaf-g-5pVS8RyzAXdcIyKeW/view">View CV</a>';
const newsEntries = entries => entries.map(n=>`<div class="news"><time>${esc(n.date)}</time><a href="${esc(n.link)}">${esc(n.text)}</a></div>`).join('');
const photo = ['images/profile_pic.jpg', 'assets/profile.jpg'].find(file => fs.existsSync(file));
const aboutPhoto = photo
 ? `<img class="about-photo" src="${photo}" alt="Portrait of Borun Das" width="3064" height="4080" loading="lazy" decoding="async">`
 : '';
const contents = {};
contents.index = `<section class="hero"><div class="lead">${label('Computer science researcher')}<h1>Borun Das</h1><p class="role">Ph.D. candidate &amp; Doctoral Completion Fellow</p><p class="affiliation">University of Louisiana at Lafayette</p><p class="summary">I develop and evaluate generative AI for materials design. My work asks whether a model can propose a polymer that meets several requirements at once and how we can test its predictions independently.</p>
<p class="seeking"><strong>Seeking a postdoctoral position</strong><br>I expect to complete my Ph.D. in May 2027 and am interested in groups working on reliable generative AI, reinforcement learning, and scientific machine learning.</p>
<div class="actions"><a class="primary" target="_self" href="mailto:borun.das1@louisiana.edu">Email me</a>${cvLink}${link('research','Explore my research','secondary')}</div></div><figure class="plate"><div class="platehead"><span>Materials design</span><span>Scientific ML</span></div><canvas width="800" height="600" aria-hidden="true"></canvas><figcaption>Polymer networks <i>Conceptual illustration</i></figcaption></figure></section><section class="about${aboutPhoto ? ' with-photo' : ''}" aria-labelledby="about-me"><h2 id="about-me">About me</h2>${aboutPhoto}<div class="biography">
<p>I am <strong>Borun Das</strong>, a Doctoral Completion Fellow and Ph.D. candidate in the Center for Advanced Computer Studies at the <a href="https://louisiana.edu/">University of Louisiana at Lafayette</a>, advised by <a href="https://www.xialihei.com/">Dr. Xiali Hei</a>. My research focuses on developing <strong>reliable generative AI and machine learning methods for scientific discovery</strong>, particularly in settings involving interacting constraints, imperfect feedback, limited data, and costly validation. I expect to complete my Ph.D. in May 2027.</p>
<p>My doctoral research spans <strong>large language models, reinforcement learning, conditional generative models, and scientific machine learning</strong>. I investigate how reward formulation, model capabilities, process-level feedback, and independent evaluation influence the reliability of AI-generated scientific candidates. My <a href="research.html">current work</a> explores process reward learning, reaction-aware candidate revision, learning from sparsely sampled scientific data, and tool-augmented agentic AI workflows for iterative design and evaluation.</p>
<p>I collaborate with <a href="https://www.lsu.edu/eng/mie/people/faculty/li.php">Dr. Guoqiang Li</a> at Louisiana State University and <a href="https://www2.latech.edu/~apeters/index.html">Dr. Andrew Peters</a> at Louisiana Tech University, bridging computer science and materials engineering. Thermoset shape-memory polymers serve as a primary testbed for developing and evaluating my AI methods. My research has resulted in <a href="publications.html">three peer-reviewed journal publications</a> in <em>Polymer Chemistry</em>, <em>Journal of Polymer Science</em>, and <em>Frontiers in Mechanical Engineering</em>.</p>
<p>Beyond my doctoral research, I bring approximately six years of <a href="experience.html">professional software engineering experience</a>, including mobile application development and collaborative software engineering in multidisciplinary teams. I also served as a <a href="teaching.html">Graduate Teaching Assistant at UL Lafayette</a>, supporting courses in <strong>Advanced C# Programming</strong> and <strong>Networking in Java</strong> through in-class assistance, office hours, grading, and individualized student feedback.</p>
<p>I hold an <strong>M.S. in Computer Science</strong> from the University of Louisiana at Lafayette and a <strong>B.Sc. in Computer Science and Engineering</strong> from <a href="https://www.stamforduniversity.edu.bd/">Stamford University Bangladesh</a>.</p>
<p>My broader research interests include reliable AI evaluation, scientific image analysis, model generalization, uncertainty-aware learning, and trustworthy AI for clinical decision support. My long-term goal is to develop <strong>reliable and generalizable AI systems that integrate reasoning, generation, prediction, feedback, and evaluation</strong> to support scientific and engineering discovery across domains.</p></div></section><section><h2>Recent news</h2>${newsEntries(news.slice(0,3))}<p>${link('news','All news')}</p></section>`;
contents.blog = '<header class="intro"><h1>Blog</h1></header>';
const paperId = paper => 'work-' + paper.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
function paperTitle(p, fallbackUrl) {
 const url = p.doi ? 'https://doi.org/' + p.doi : fallbackUrl;
 return url ? `<a href="${esc(url)}">${esc(p.title)}</a>` : esc(p.title);
}
function relatedWork(prefixes) {
 return prefixes.map(prefix => {
  const matches = papers.filter(p=>p.title.startsWith(prefix));
  if(matches.length!==1) throw new Error('Ambiguous or missing publication: '+prefix);
  const p = matches[0];
  return `<p class="related">${paperTitle(p,'publications.html#'+paperId(p))}<br><small>${esc(p.category)} · ${esc(p.venue)}</small></p>`;
 }).join('');
}
const projectCards = research.projects.map(([title,category,question,description,refs]) =>
 `<article class="entry" data-group="${esc(category)}"><details><summary><h3>${esc(title)}</h3><span>${esc(question)}</span></summary><p>${esc(description)}</p>${relatedWork(refs)}</details></article>`
).join('');
contents.research = header('Research','I study reliable generative AI, reinforcement learning, and scientific machine learning. Materials design gives me a way to test how models make decisions when constraints interact, feedback is imperfect, and validation is expensive.')
 + '<section class="research-section"><h2>Core research themes</h2><div class="theme-grid">'
 + research.themes.map(([title,q])=>`<article><h3>${esc(title)}</h3><p>${esc(q)}</p></article>`).join('') + '</div></section>'
 + '<section class="research-section"><h2>Research contributions</h2><div class="contribution-grid">'
 + research.contributions.map(([title,desc,refs])=>`<article><h3>${esc(title)}</h3><p>${esc(desc)}</p>${relatedWork(refs)}</article>`).join('') + '</div></section>'
 + '<section class="research-section"><h2>Current research projects</h2>'
 + filters(research.projects.map(([,category])=>({category})), 'All projects') + projectCards + '</section>'
 + '<section class="research-section"><h2>Emerging research directions</h2>'
 + research.directions.map(([title,desc,refs])=>`<details class="direction"><summary>${esc(title)}</summary><p>${esc(desc)}</p>${relatedWork(refs)}</details>`).join('') + '</section>'
 + '<section class="research-section"><h2>Grants &amp; academic service</h2><p>I contributed AI methodology sections to multi-institutional proposals submitted to NSF and the U.S. Department of Energy. The proposals address AI-driven materials discovery, including two-way shape-memory polymers and vitrimers, with Dr. Xiali Hei serving as co-principal investigator.</p><p>I have reviewed for <em>Cleaner Materials</em> and the 25th IEEE International Conference on Machine Learning and Applications, and served as a LAMDA campus representative. <a href="service.html">View academic service</a></p></section>';
contents.publications = header('Publications','Journal articles, proceedings, manuscripts, and presentations.')+filters(papers,'All work')+papers.map((p,i)=>`<article class="row" ${p.category==='Presentation'&&papers[i-1]?.category!=='Presentation'?'id="presentations"':''} data-group="${esc(p.category)}"><span class="meta">${esc(p.year)}</span><div id="${paperId(p)}">${label(esc(p.category))}<h3>${paperTitle(p)}</h3><p>${esc(p.authors)}</p><em>${esc(p.venue)}</em><p class="paper-summary">${esc(p.summary || '')}</p></div></article>`).join('');
contents.teaching = header('Teaching','In programming courses, I help students connect the code they write to behavior they can observe and explain.')
 + '<section><h2>Teaching Assistant</h2>'
 + row('Aug 2022 – May 2023','Graduate Teaching Assistant · UL Lafayette','I supported approximately 30 students per semester through in-class assistance, weekly office hours, and coursework grading. Individual written feedback gave students a specific point to revisit before their next assignment.')
 + row('Course','Advanced C# Programming','When a student brought an incomplete program to office hours, I asked them to describe its expected inputs and outputs. We then identified a small part they could implement and test on their own. This gave students with different levels of programming experience a concrete place to start.')
 + row('Course','Networking in Java','I helped students trace what their Java programs did and compare that behavior with the assignment requirements. In grading, I pointed to the part of a solution that needed attention so the student could reason through the correction.')
 + '</section><section><h2>Proposed Courses</h2>'
 + row('Proposed elective','Reliable Generative AI Systems','I would have students test a model on a task they can independently check, compare several outputs, and explain why they would accept or revise each one. For generated code, students could design tests that expose a plausible-looking solution that fails on a particular input.')
 + row('Proposed elective','AI for Science','Students would use scientific data to frame a prediction problem, build a baseline model, and test how well it generalizes. In a materials design project, they could predict polymer properties from molecular structure, examine where their predictions fail, and choose a candidate for experimental validation.')
 + '</section>';
contents.experience = header('Experience','My doctoral work grew out of a software engineering career building and testing mobile applications in Dhaka.')
 + '<h2>Research appointments</h2>'
 + row('Aug 2026 – present','Doctoral Completion Fellow · UL Lafayette','I study how generative models make design decisions when several constraints interact and experimental validation is expensive. My current projects examine feedback on intermediate decisions, reaction-aware revision of molecular candidates, and what models can learn from sparsely measured monomer pairs.')
 + row('Jun 2023 – Jul 2026','Graduate Research Assistant · UL Lafayette','I developed generative models for two-monomer polymer design and predictors of glass-transition temperature and rubbery modulus. This work led to papers in Polymer Chemistry and Journal of Polymer Science and motivated my research on evaluating language models against independent property estimates.')
 + '<h2>Software engineering</h2>'
 + row('Oct 2018 – Jul 2022','Senior Software Engineer · BJIT','I developed, reviewed, and manually tested features for Pocketalk, a multilingual translation platform. I worked across Android teams before joining a dedicated iOS team, collaborating within a mobile division of more than 25 developers organized into six teams.')
 + row('Feb 2014 – Sep 2016','Software Engineer · BJIT','I developed Android applications for the Japanese consumer market. My projects included SuperBattery, SuperSpeed, and SuperTools, a set of utilities focused on device performance and everyday phone use.')
 + '<h2>Education</h2>'
 + row('Expected May 2027','Ph.D. in Computer Science','University of Louisiana at Lafayette. Advised by Dr. Xiali Hei, I study reliable generative AI and scientific machine learning, using materials design as my primary testbed.')
 + row('Dec 2024','M.S. in Computer Science','University of Louisiana at Lafayette. I completed my graduate degree with a 4.00 GPA under the supervision of Dr. Xiali Hei.')
 + row('Apr 2013','B.Sc. in Computer Science and Engineering','Stamford University Bangladesh, Dhaka. I received six tuition waiver scholarships for achieving the highest GPA in the department.');
contents.awards = header('Awards','Fellowships, scholarships, and academic honors.')+row('2026 – 2027','Doctoral Completion Fellowship','University of Louisiana at Lafayette · Supports final-year dissertation research.')+row('2023 – 2025','Academic Excellence Award','University of Louisiana at Lafayette · Awarded annually for maintaining a 4.00 doctoral GPA.')+row('2023 and 2024','LAMDA Symposium Travel Award','Supported conference participation and research presentations.')+row('2009 – 2013','Tuition Waiver Scholarship','Stamford University Bangladesh · Six awards for the highest departmental GPA.');
contents.service = header('Academic Service','My service includes reviewing research, representing students in a materials research alliance, and volunteering at a regional academic competition.')
 + '<h2>Peer review</h2><ul class="review-list">'
 + '<li><h3>Cleaner Materials</h3><p class="meta">Journal reviewer · Elsevier · 2026</p><p>I served as a peer reviewer for this materials research journal. My role was to read the submitted work critically and provide feedback to the editor and authors on the research as presented.</p></li>'
 + '<li><h3>IEEE International Conference on Machine Learning and Applications</h3><p class="meta">Conference reviewer · 25th ICMLA · 2026</p><p>I reviewed for the special session on Anomaly Detection in Complex and Evolving Systems. The session focuses on identifying unusual behavior in systems whose patterns can change over time. I contributed to the evaluation of submissions for that session.</p></li></ul>'
 + '<h2>Outreach and representation</h2>'
 + row('March 2026','Volunteer Proctor · District Literary Rally','I proctored a testing session at the University of Louisiana at Lafayette for high school students competing in the District Literary Rally. My contribution was on the day of the competition, supervising the testing environment while students completed their subject exams.')
 + row('Jun 2023 – Jun 2025','Campus Representative · Louisiana Materials Design Alliance','I served as the link between LAMDA and the UL Lafayette campus. I shared alliance events, initiatives, and research achievements with faculty and student organizations, and brought student perspectives into alliance discussions. Part of my role was helping students find opportunities to participate in the materials research community.');
contents.news = header('News','Research presentations, publications, and academic appointments.') + newsEntries(news);
contents.gallery = '<header class="intro"><h1>Gallery</h1><p>No photos yet.</p></header>';
contents.contact = header('Contact','I welcome conversations about reliable generative AI, scientific machine learning, and collaborations in materials design.')+'<section class="contactbox">'+label('Academic correspondence')+'<h2>Borun Das</h2><p>Computer Science<br>University of Louisiana at Lafayette<br>Lafayette, Louisiana, USA</p><a class="primary" target="_self" href="mailto:borun.das1@louisiana.edu">borun.das1@louisiana.edu</a><div class="profiles"><a href="https://scholar.google.com/citations?user=mGJRhLkAAAAJ">Google Scholar</a><a href="https://www.linkedin.com/in/borun-das/">LinkedIn</a></div></section>';
fs.mkdirSync('dist',{recursive:true});
const portrait = photo
 ? `<img src="${photo}" alt="Borun Das">`
 : '<span aria-label="Profile photograph placeholder">BD</span>';
if (photo) fs.cpSync(photo, path.join('dist',photo));
for(const [key,title] of Object.entries(pages)){
 const navLinks = keys => keys.map(k=>`<a href="${k}.html" ${k===key?'aria-current="page"':''}>${pages[k]}</a>`).join('');
 const submenu = (name, keys) => `<details class="nav-group"${keys.includes(key)?' open':''}><summary>${name}</summary><div>${navLinks(keys)}</div></details>`;
 const nav = navLinks(['index','research','publications'])
  + submenu('Academic profile',['experience','teaching','service','awards'])
  + submenu('News &amp; media',['news','gallery','blog'])
  + navLinks(['contact']);
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Borun Das researches reliable generative AI and machine learning for materials design at UL Lafayette."><meta property="og:title" content="${title} · Borun Das"><meta property="og:type" content="website"><title>${title} · Borun Das</title><script>
(() => {
 if (location.protocol !== 'file:' && location.pathname.endsWith('/index.html')) {
  history.replaceState(null, '', './' + location.search + location.hash);
 }
 let theme;
 try { theme = localStorage.getItem('borun-theme'); } catch {}
 if (theme !== 'dark' && theme !== 'light') {
  theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
 }
 document.documentElement.dataset.theme = theme;
})();
</script><link rel="stylesheet" href="assets/style.css"><script src="assets/site.js" defer></script></head><body><a class="skip" href="#main" target="_self">Skip to content</a><header class="mobile-header"><button class="drawer-toggle" aria-controls="sidepanel" aria-expanded="false"><span aria-hidden="true">☰</span> Menu</button><a href="index.html">Borun Das</a></header>
<dialog open id="sidepanel" aria-label="Site menu">
<button class="drawer-close" aria-label="Close menu">×</button>
<div class="avatar">${portrait}</div><div class="sidebar-name">Borun Das</div>
<nav aria-label="Main navigation">${nav}${cvLink}</nav>
<button class="theme" type="button" aria-label="Toggle dark mode" aria-pressed="false">Dark mode</button>
</dialog><main id="main" tabindex="-1">${contents[key]}</main></body></html>`.replace(/(<a\b[^>]*? href=")(https?:\/\/[^"]+)"/gi, (match, prefix, href) => {
  const host = new URL(href).hostname;
  return ['borundas.com', 'www.borundas.com'].includes(host)
   ? match
   : prefix + href + '" target="_blank" rel="noopener"';
 });
 const root = key === 'index' ? './' : '../';
 const pageHtml = html
  .replace(/href="([a-z]+)\.html(?=["?#])/g, (match, page) => {
   if (!(page in pages)) return match;
   return 'href="' + root + (page === 'index' ? '' : page + '/');
  })
  .replace(/(href|src)="(assets|images)\//g, '$1="' + root + '$2/');
 const directory = key === 'index' ? '' : key;
 for (const output of ['.', 'dist']) {
  const destination = path.join(output, directory);
  fs.mkdirSync(destination, {recursive:true});
  fs.writeFileSync(path.join(destination, 'index.html'), pageHtml);
  if (directory) {
   const redirect = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title} · Borun Das</title><script>
const target = './${key}/' + (location.protocol === 'file:' ? 'index.html' : '');
location.replace(target + location.search + location.hash);
</script><meta http-equiv="refresh" content="0;url=./${key}/"></head><body><a href="./${key}/">Open ${title}</a></body></html>`;
   fs.writeFileSync(path.join(output, key + '.html'), redirect);
  }
 }
}
fs.cpSync('assets','dist/assets',{recursive:true});
