import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(path.dirname(fileURLToPath(import.meta.url)));

// Central site configuration — add GitHub, ORCID, or a local CV PDF path here anytime.
const SITE = {
  name: 'Borun Das',
  domain: 'https://www.borundas.com',
  role: 'Ph.D. Candidate & Doctoral Completion Fellow',
  shortRole: 'Ph.D. Candidate · UL Lafayette',
  affiliation: 'Center for Advanced Computer Studies · University of Louisiana at Lafayette',
  email: 'borun.das1@louisiana.edu',
  cvUrl: 'https://drive.google.com/file/d/1CpJv4nzxoEaf-g-5pVS8RyzAXdcIyKeW/view',
  lastUpdated: 'November 2026',
  profiles: {
    scholar: 'https://scholar.google.com/citations?user=mGJRhLkAAAAJ',
    linkedin: 'https://www.linkedin.com/in/borun-das/',
    github: '', // Optional: e.g. 'https://github.com/your-username'
    orcid: 'https://orcid.org/0009-0006-9107-1059'
  }
};

const read = name => JSON.parse(fs.readFileSync(`data/${name}.json`, 'utf8'));
const esc = s => String(s)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

const research = read('research');
const papers = read('publications');
const news = read('news');
// Blog item schema: { title, date, tags: [], summary, body: ["para 1", ...] }
const blogPosts = read('blog');
// Gallery item schema: { src: "images/gallery/photo.jpg", alt, title, date, caption }
const galleryItems = read('gallery');

const pages = {
  index: {
    title: 'Home',
    desc: 'Borun Das is a Ph.D. candidate in Computer Science at UL Lafayette researching reliable generative AI, reinforcement learning, and scientific machine learning for materials design.'
  },
  research: {
    title: 'Research',
    desc: 'Research agenda, themes, contributions, and current projects by Borun Das in reliable generative AI and scientific machine learning.'
  },
  publications: {
    title: 'Publications',
    desc: 'Peer-reviewed journal articles, conference proceedings, manuscripts under review, and presentations by Borun Das.'
  },
  experience: {
    title: 'Experience',
    desc: 'Research appointments, software engineering experience, education, and academic awards of Borun Das.'
  },
  'teaching-service': {
    title: 'Teaching & Service',
    desc: 'Teaching assistantships, proposed courses, peer review, and academic outreach by Borun Das.'
  },
  news: {
    title: 'News',
    desc: 'Recent publications, conference presentations, fellowships, and academic milestones of Borun Das.'
  },
  blog: {
    title: 'Blog',
    desc: 'Research notes and essays on reliable generative AI, reinforcement learning, and scientific machine learning by Borun Das.'
  },
  gallery: {
    title: 'Gallery',
    desc: 'A portrait of Borun Das and a visual timeline of his journal publications.'
  },
  contact: {
    title: 'Contact',
    desc: 'Contact information and academic profiles for Borun Das at the University of Louisiana at Lafayette.'
  }
};

const icons = {
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>',
  scholar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm-7 9.18V16c0 2.21 3.13 4 7 4s7-1.79 7-4v-3.82l-7 3.82-7-3.82z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>',
  orcid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zM8.6 16.8H7.2V9.3h1.4zm-.7-8.4a.9.9 0 1 1 .9-.9.9.9 0 0 1-.9.9zm5.8 8.4h-3.1V9.3h3.1c2.5 0 4.1 1.5 4.1 3.7s-1.6 3.8-4.1 3.8zm-.2-6.3H12v5.1h1.5c1.8 0 2.9-1 2.9-2.5s-1.1-2.6-2.9-2.6z"/></svg>'
};

const profileIconsHtml = () => {
  const items = [
    { href: `mailto:${SITE.email}`, label: 'Email', icon: icons.email, self: true },
    SITE.profiles.scholar && { href: SITE.profiles.scholar, label: 'Google Scholar', icon: icons.scholar },
    SITE.profiles.linkedin && { href: SITE.profiles.linkedin, label: 'LinkedIn', icon: icons.linkedin },
    SITE.profiles.github && { href: SITE.profiles.github, label: 'GitHub', icon: icons.github },
    SITE.profiles.orcid && { href: SITE.profiles.orcid, label: 'ORCID', icon: icons.orcid }
  ].filter(Boolean);
  return `<div class="profile-icons" aria-label="Academic profiles">${items
    .map(i => `<a href="${esc(i.href)}" title="${esc(i.label)}" aria-label="${esc(i.label)}"${i.self ? ' target="_self"' : ''}>${i.icon}</a>`)
    .join('')}</div>`;
};

const eyebrow = text => `<span class="eyebrow">${text}</span>`;
const header = (title, desc) => `<header class="intro"><h1>${title}</h1><p>${desc}</p></header>`;
const row = (date, title, detail) => `<article class="row"><span class="meta">${esc(date)}</span><div><h3>${esc(title)}</h3><p>${esc(detail)}</p></div></article>`;

const filters = (items, allLabel, retainedCategories = []) => {
  const counts = new Map();
  for (const item of items) counts.set(item.category, (counts.get(item.category) || 0) + 1);
  for (const category of retainedCategories) {
    if (!counts.has(category)) counts.set(category, 0);
  }
  return `<div class="filters" aria-label="Filter entries">`
    + `<button data-filter="" aria-pressed="true">${esc(allLabel)} (${items.length})</button>`
    + [...counts.entries()].map(([cat, n]) => `<button data-filter="${esc(cat)}" aria-pressed="false">${esc(cat)} (${n})</button>`).join('')
    + `</div><span class="sr" role="status"></span>`;
};

const boldAuthor = authors => esc(authors).replaceAll('Borun Das', '<strong>Borun Das</strong>');
const paperId = paper => 'work-' + paper.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

function paperTitle(p, fallbackUrl) {
  const url = p.doi ? 'https://doi.org/' + p.doi : (p.arxiv || fallbackUrl);
  return url ? `<a href="${esc(url)}">${esc(p.title)}</a>` : esc(p.title);
}

function renderPublication(p, opts = {}) {
  const { showSummaryOpen = false, anchorId = '', groupAttr = '' } = opts;
  const pills = [];
  if (p.doi) pills.push(`<a class="pill" href="${esc('https://doi.org/' + p.doi)}">DOI / Paper</a>`);
  if (p.pdf) pills.push(`<a class="pill" href="${esc(p.pdf)}">PDF</a>`);
  if (p.arxiv) pills.push(`<a class="pill" href="${esc(p.arxiv)}">arXiv</a>`);
  if (p.code) pills.push(`<a class="pill" href="${esc(p.code)}">Code</a>`);
  if (p.project) pills.push(`<a class="pill" href="${esc(p.project)}">Project</a>`);
  if (p.slides) pills.push(`<a class="pill" href="${esc(p.slides)}">Slides</a>`);

  const badges = [
    `<span class="badge">${esc(p.category)}</span>`,
    p.highlight ? `<span class="badge badge-highlight">${esc(p.highlight)}</span>` : ''
  ].filter(Boolean).join('');

  const summaryBlock = p.summary
    ? (showSummaryOpen
      ? `<p class="pub-summary-text">${esc(p.summary)}</p>`
      : `<details class="pub-drawer"><summary>Summary</summary><p class="pub-summary-text">${esc(p.summary)}</p></details>`)
    : '';

  const bibtexBlock = p.bibtex
    ? `<details class="pub-drawer"><summary>BibTeX</summary><div class="bibtex-box"><button class="copy-bib" type="button">Copy</button><pre><code>${esc(p.bibtex)}</code></pre></div></details>`
    : '';

  return `<article class="pub-item"${anchorId ? ` id="${anchorId}"` : ''}${groupAttr ? ` data-group="${esc(groupAttr)}"` : ''}>`
    + `<div class="pub-year">${esc(p.category === 'Under review' ? p.category : (p.year || ''))}</div>`
    + `<div id="${paperId(p)}">`
    + `<div class="pub-badges">${badges}</div>`
    + `<h3 class="pub-title">${paperTitle(p)}</h3>`
    + `<p class="pub-authors">${boldAuthor(p.authors)}</p>`
    + `<p class="pub-venue">${esc(p.venue)}${p.category === 'Under review' && /^\d{4}$/.test(p.year) ? `, ${esc(p.year)}` : ''}</p>`
    + (pills.length ? `<div class="pub-actions">${pills.join('')}</div>` : '')
    + summaryBlock
    + bibtexBlock
    + `</div></article>`;
}

function relatedWork(prefixes) {
  return prefixes.map(prefix => {
    const matches = papers.filter(p => p.title.startsWith(prefix));
    if (matches.length !== 1) throw new Error('Ambiguous or missing publication: ' + prefix);
    const p = matches[0];
    return `<p class="related">${paperTitle(p, 'publications.html#' + paperId(p))}<br><small>${esc(p.category)} · ${esc(p.venue)}</small></p>`;
  }).join('');
}

const normalizeNewsLink = href => {
  if (href === 'service.html') return 'teaching-service.html#service';
  if (href === 'teaching.html') return 'teaching-service.html#teaching';
  if (href === 'awards.html') return 'experience.html#awards';
  return href;
};

const newsEntries = entries => entries
  .map(n => `<div class="news"><time>${esc(n.date)}</time><a href="${esc(normalizeNewsLink(n.link))}">${esc(n.text)}</a></div>`)
  .join('');

const photo = ['images/profile_pic.jpg', 'assets/profile.jpg'].find(file => fs.existsSync(file));
const portrait = photo
  ? `<img src="${photo}" alt="Borun Das">`
  : '<span aria-label="Profile photograph placeholder">BD</span>';

const selectedPapers = papers.filter(p => p.selected);

const contents = {};

contents.index = `<section class="hero">
  <div class="lead">
    ${eyebrow('AI & Scientific Machine Learning')}
    <h1>${SITE.name}</h1>
    <p class="role">${SITE.role}</p>
    <p class="affiliation">${SITE.affiliation}</p>
    <p class="summary">I study reliable machine learning and AI for science. Using molecular and materials design as my primary testbed, I investigate when feedback helps models generate better candidates and how to check their predictions independently.</p>
    <div class="seeking">
      <strong>Seeking a postdoctoral position (Expected Ph.D.: May 2027)</strong><br>
      Interested in research groups working on reliable generative AI, reinforcement learning, LLM evaluation, and scientific machine learning.
    </div>
    <div class="actions">
      <a class="btn btn-primary" target="_self" href="mailto:${SITE.email}">Email me</a>
      <a class="btn btn-secondary" href="${SITE.cvUrl}">Curriculum Vitae</a>
      <a class="btn btn-secondary" href="${SITE.profiles.scholar}">Google Scholar</a>
      <a class="btn btn-secondary" href="publications.html">Publications</a>
    </div>
  </div>
  ${photo ? `<figure class="hero-portrait"><img src="${photo}" alt="Portrait of Borun Das" width="800" height="1065" decoding="async"><figcaption>UL Lafayette · Lafayette, LA</figcaption></figure>` : ''}
</section>

<section class="section" aria-labelledby="about-me">
  <h2 id="about-me">About</h2>
  <div class="biography">
    <p>I am a Doctoral Completion Fellow and Ph.D. candidate in the Center for Advanced Computer Studies at the <a href="https://louisiana.edu/">University of Louisiana at Lafayette</a>, advised by <a href="https://www.xialihei.com/">Dr. Xiali Hei</a>. I study how generative and predictive models behave when design constraints interact, feedback is imperfect, and experiments are costly.</p>
    <p>Working closely with <a href="https://www.lsu.edu/eng/mie/people/faculty/li.php">Dr. Guoqiang Li</a> (Louisiana State University) and <a href="https://www2.latech.edu/~apeters/index.html">Dr. Andrew Peters</a> (Louisiana Tech University), I use thermoset shape-memory polymers as a primary testbed to investigate process reward learning, reward-guided LLMs, conditional generative models, and independent verification. Our polymer studies appeared in <em>Journal of Polymer Science</em> and <em>Polymer Chemistry</em>, which featured Prompt2Poly on its front cover. In a separate review in <em>Frontiers in Mechanical Engineering</em>, Abir Nag Bulbul and I examined how researchers validate physics-informed models of structural vibration.</p>
    <p>Before my Ph.D., I spent roughly six years as a <a href="experience.html">software engineer</a> building mobile systems in multidisciplinary teams, and I earned my M.S. in Computer Science (4.00 GPA) from UL Lafayette and B.Sc. in Computer Science and Engineering from <a href="https://www.stamforduniversity.edu.bd/">Stamford University Bangladesh</a>.</p>
  </div>
  <div class="interest-tags" aria-label="Research interests">
    <span class="tag">Reliable Generative AI</span>
    <span class="tag">Reinforcement Learning</span>
    <span class="tag">Process Rewards</span>
    <span class="tag">Scientific Machine Learning</span>
    <span class="tag">Materials Design</span>
    <span class="tag">LLM Evaluation</span>
  </div>
</section>

<section class="section" aria-labelledby="selected-pubs">
  <div class="section-head">
    <h2 id="selected-pubs">Selected publications</h2>
    <a class="section-link" href="publications.html">All publications →</a>
  </div>
  <div class="pub-list">
    ${selectedPapers.map(p => renderPublication(p, { showSummaryOpen: false })).join('')}
  </div>
</section>

<section class="section" aria-labelledby="recent-news">
  <div class="section-head">
    <h2 id="recent-news">Recent news</h2>
    <a class="section-link" href="news.html">All news →</a>
  </div>
  ${newsEntries(news.slice(0, 4))}
</section>`;

const projectCards = research.projects.map(([title, category, question, description, refs, status]) =>
  `<article class="entry" data-group="${esc(category)}"><details><summary><h3>${esc(title)}</h3><span class="meta">${esc(status)}</span><span>${esc(question)}</span></summary><p>${esc(description)}</p>${relatedWork(refs)}</details></article>`
).join('');

contents.research = header('Research', 'I study reliable generative AI, reinforcement learning, and scientific machine learning. Materials design provides a rigorous testbed for how models make decisions when constraints interact, feedback is imperfect, and validation is expensive.')
  + '<section class="research-section"><h2>Core research themes</h2><p>I use PyTorch and Hugging Face Transformers to train models on LONI GPUs, and RDKit to check the chemistry of generated candidates.</p><div class="theme-grid">'
  + research.themes.map(([title, q]) => `<article><h3>${esc(title)}</h3><p>${esc(q)}</p></article>`).join('') + '</div></section>'
  + '<section class="research-section"><h2>Key contributions</h2><div class="contribution-grid">'
  + research.contributions.map(([title, desc, refs]) => `<article><h3>${esc(title)}</h3><p>${esc(desc)}</p>${relatedWork(refs)}</article>`).join('') + '</div></section>'
  + '<section class="research-section"><h2>Current and emerging research</h2>'
  + filters(research.projects.map(([, category]) => ({ category })), 'All projects') + projectCards + '</section>'
  + '<section class="research-section"><h2>Broader research interests</h2>'
  + research.directions.map(([title, desc, refs]) => `<details class="direction"><summary>${esc(title)}</summary><p>${esc(desc)}</p>${relatedWork(refs)}</details>`).join('') + '</section>'
  + '<section class="research-section"><h2>Grants &amp; academic service</h2><p>I contributed AI methodology sections to multi-institutional proposals submitted to NSF and the U.S. Department of Energy addressing AI-driven materials discovery (including two-way shape-memory polymers and vitrimers), with Dr. Xiali Hei serving as co-principal investigator.</p><p>I have reviewed for the National Conference on Undergraduate Research, <em>ACM Transactions on Computing for Healthcare</em>, <em>Cleaner Materials</em>, and the 25th IEEE International Conference on Machine Learning and Applications (ICMLA), and served as a LAMDA campus representative. <a href="teaching-service.html#service">View academic service</a></p></section>';

contents.publications = header('Publications', 'Peer-reviewed journal articles, conference proceedings, manuscripts under review, and research presentations.')
  + filters(papers, 'All work', ['In preparation'])
  + '<div class="pub-list">'
  + papers.map((p, i) => renderPublication(p, {
      showSummaryOpen: true,
      anchorId: p.category === 'Conference Abstracts and Presentations' && papers[i - 1]?.category !== p.category ? 'presentations' : '',
      groupAttr: p.category
    })).join('')
  + '</div>';

contents.experience = header('Experience & Honors', 'Academic appointments, industry software engineering background, education, and fellowships.')
  + '<section class="section"><h2>Research appointments</h2>'
  + `<article class="row"><span class="meta">Aug 2026 &ndash; Present</span><div>
    <h3>Doctoral Completion Fellow</h3><p>University of Louisiana at Lafayette</p>
    <ul>
      <li>Conducting final-stage doctoral research on reliable generative, predictive, and decision-making AI under interacting constraints, imperfect feedback, and costly validation, using molecular and materials design as a primary testbed.</li>
      <li>Developing process reward learning methods to evaluate intermediate design decisions in molecular generation and investigating their effectiveness in improving constraint satisfaction and candidate quality.</li>
      <li>Investigating when past prediction errors justify revising a prediction and whether disagreement among models provides useful evidence for that decision.</li>
    </ul></div></article>`
  + `<article class="row"><span class="meta">Jun 2023 &ndash; Jul 2026</span><div>
    <h3>Graduate Research Assistant</h3><p>University of Louisiana at Lafayette</p>
    <ul>
      <li>Developed constraint-aware generative AI frameworks for inverse design of thermoset shape-memory polymers (TSMPs) using conditional variational autoencoders (CVAEs) and large language models (LLMs), resulting in two peer-reviewed publications in <em>Journal of Polymer Science</em> and <em>Polymer Chemistry</em>.</li>
      <li>Generated 22 novel polymer formulations that passed computational chemical-validity checks.</li>
      <li>Built supervised and deep learning models to predict key TSMP properties, including glass-transition temperature (<i>T</i><sub>g</sub>) and rubbery modulus (<i>E</i><sub>r</sub>), from molecular structure.</li>
      <li>Compared supervised fine-tuning and reward-guided reinforcement learning across 1B, 7B, and 20B language models. The trade-offs depended on model capability, with no consistent improvement in independently assessed property alignment. Two manuscripts are under review.</li>
      <li>Collaborators tested an 80:20 by-mass BisGMA&ndash;TAIC formulation based on an AI-proposed system. They measured a glass-transition temperature of 112.8 &deg;C and a rubbery modulus of 30.2 MPa against targets of 100 &deg;C and 28 MPa. The mass ratio differed from the model-selected molar ratio.</li>
      <li>I predicted a glass-transition temperature of 88 &deg;C for a thiol&ndash;ene network using machine learning. My collaborators ran molecular dynamics simulations and obtained a rate-adjusted estimate of 82 &deg;C on a dynamic mechanical analysis basis (range 62&ndash;92 &deg;C).</li>
      <li>Explored tool-augmented multi-agent LLM workflows for iterative polymer design, candidate evaluation, and refinement.</li>
    </ul></div></article>`
  + '</section><section class="section"><h2>Education</h2>'
  + row('Expected May 2027', 'Ph.D. in Computer Science', 'University of Louisiana at Lafayette. Current GPA: 4.00/4.00. Advised by Dr. Xiali Hei, studying reliable generative AI and scientific machine learning.')
  + row('Dec 2024', 'M.S. in Computer Science', 'University of Louisiana at Lafayette. GPA: 4.00/4.00. Advised by Dr. Xiali Hei.')
  + row('Apr 2013', 'B.Sc. in Computer Science and Engineering', 'Stamford University Bangladesh, Dhaka. GPA: 3.72/4.00. Awarded six tuition waiver scholarships for the highest GPA in the department.')
  + '</section><section class="section" id="awards"><h2>Awards &amp; fellowships</h2>'
  + row('2026 – 2027', 'Doctoral Completion Fellowship', 'University of Louisiana at Lafayette · Supports final-year dissertation research.')
  + row('2023 – 2025', 'Academic Excellence Award', 'University of Louisiana at Lafayette · Awarded for three consecutive years for maintaining a 4.00 doctoral GPA.')
  + row('2023 & 2024', 'LAMDA Symposium Travel Award', 'Supported conference participation and research presentations.')
  + row('2009 – 2013', 'Tuition Waiver Scholarship', 'Stamford University Bangladesh · Six awards for achieving the highest departmental GPA.')
  + '</section><section class="section"><h2>Industry experience</h2>'
  + `<article class="row"><span class="meta">Oct 2018 &ndash; Jul 2022</span><div>
    <h3>Senior Software Engineer</h3><p>Bangladesh Japan Information Technology (BJIT), Dhaka, Bangladesh</p>
    <ul>
      <li>Developed, reviewed, and manually tested features for <a href="https://pocketalk.com/">Pocketalk</a> within BJIT's mobile engineering division of 25+ developers. The division had six teams of four to five members each: three Android and three iOS teams. I contributed to multiple Android teams before joining a dedicated iOS team.</li>
      <li>Worked on a multilingual translation platform that supported 92+ languages and integrated translation services from Google, Toshiba, Baidu, and Microsoft.</li>
      <li>Mentored interns and junior developers through code reviews, debugging, and feedback on their implementation choices.</li>
    </ul></div></article>
    <article class="row"><span class="meta">Feb 2014 &ndash; Sep 2016</span><div>
    <h3>Software Engineer</h3><p>Bangladesh Japan Information Technology (BJIT), Dhaka, Bangladesh</p>
    <ul>
      <li>Developed SuperBattery, SuperSpeed, and SuperTools, Android productivity apps for the Japanese consumer market that focused on device performance and everyday utilities.</li>
    </ul></div></article>`
  + '</section>';

contents['teaching-service'] = header('Teaching & Service', 'Graduate teaching, proposed electives, peer review, and academic community representation.')
  + '<section class="section" id="teaching"><h2>Teaching assistantships</h2>'
  + row('Aug 2022 – May 2023', 'Graduate Teaching Assistant · UL Lafayette', 'Supported approximately 30 students per semester through in-class assistance, weekly office hours, grading, and actionable written feedback.')
  + row('Course', 'Advanced C# Programming', 'Guided students during office hours by decomposing incomplete programs into testable components with explicit inputs and outputs.')
  + row('Course', 'Networking in Java', 'Helped students trace network program behavior against assignment specifications and reason through debugging fixes.')
  + '</section><section class="section"><h2>Teaching and mentoring experience</h2>'
  + row('UL Lafayette', 'Informal Undergraduate Research Guidance', 'Provided informal guidance to undergraduate students developing a demonstration application with a large language model.')
  + row('Grades 8–10', 'Coaching Center Instructor', 'Taught mathematics, physics, and chemistry for two years, helping students develop quantitative problem-solving skills.')
  + '</section><section class="section"><h2>Proposed courses</h2>'
  + row('Proposed elective', 'Reliable Generative AI Systems', 'Hands-on evaluation of generative models on independently verifiable tasks, comparing sampling, revision, and failure modes across generated outputs.')
  + row('Proposed elective', 'AI for Science', 'Framing scientific prediction and inverse design problems, building baselines, diagnosing generalization failures, and prioritizing candidates for experimental validation.')
  + '</section><section class="section" id="service"><h2>Peer review</h2><ul class="review-list">'
  + '<li><h3>National Conference on Undergraduate Research (NCUR 2027)</h3><p class="meta">Reviewer &middot; Council on Undergraduate Research (CUR) &middot; 2026</p><p>Evaluated undergraduate research abstracts submitted for presentation at NCUR 2027.</p></li>'
  + '<li><h3>ACM Transactions on Computing for Healthcare</h3><p class="meta">Journal reviewer · ACM · 2026</p><p>Reviewed a manuscript on computing for healthcare and provided feedback to the editor and authors.</p></li>'
  + '<li><h3>Cleaner Materials</h3><p class="meta">Journal reviewer · Elsevier · 2026</p><p>Served as a peer reviewer evaluating submitted manuscripts in materials research and providing structured methodological feedback to editors and authors.</p></li>'
  + '<li><h3>IEEE International Conference on Machine Learning and Applications (25th ICMLA)</h3><p class="meta">Conference reviewer · 2026</p><p>Reviewed submissions for the special session on Anomaly Detection in Complex and Evolving Systems.</p></li>'
  + '</ul></section><section class="section"><h2>Outreach &amp; representation</h2>'
  + row('March 2026', 'Volunteer Proctor · District Literary Rally', 'Supervised regional high school subject competition testing sessions at the University of Louisiana at Lafayette.')
  + row('Jun 2023 – Jun 2025', 'Campus Representative · Louisiana Materials Design Alliance (LAMDA)', 'Connected UL Lafayette faculty and student organizations with LAMDA initiatives, events, and materials research opportunities. Represented student perspectives in alliance discussions and encouraged broader participation.')
  + '</section><section class="section"><h2>Professional memberships</h2>'
  + row('2025 to present', 'Phi Kappa Phi Honor Society', 'Member')
  + row('2023 to present', 'IEEE', 'Member')
  + '</section>';

contents.news = header('News', 'Publications, presentations, fellowships, peer review, and academic milestones.') + newsEntries(news);

contents.blog = header('Blog', 'Research notes, technical explainers, and reflections on reliable generative AI and scientific machine learning.')
  + (blogPosts.length
    ? '<div class="blog-list">' + blogPosts.map(post => {
        const bodyHtml = Array.isArray(post.body)
          ? post.body.map(p => `<p>${esc(p)}</p>`).join('')
          : (post.body ? `<p>${esc(post.body)}</p>` : '');
        const tagsHtml = Array.isArray(post.tags) && post.tags.length
          ? `<div class="blog-tags">${post.tags.map(t => `<span class="badge">${esc(t)}</span>`).join('')}</div>`
          : '';
        return `<article class="blog-card"><time>${esc(post.date || '')}</time><h2>${esc(post.title)}</h2>${post.summary ? `<p>${esc(post.summary)}</p>` : ''}${bodyHtml ? `<details class="pub-drawer"><summary>Read full note</summary>${bodyHtml}</details>` : ''}${tagsHtml}</article>`;
      }).join('') + '</div>'
    : '<div class="empty-state"><strong>Coming soon</strong>Research notes and technical essays on reliable generative AI, reinforcement learning, and scientific machine learning will be published here.</div>');

contents.gallery = header('Gallery', 'A portrait and a timeline of my published research.')
  + (galleryItems.length
    ? '<div class="gallery-grid">' + galleryItems.map(item =>
        `<figure class="gallery-card"><img src="${esc(item.src)}" alt="${esc(item.alt || item.title || 'Academic milestone')}" loading="lazy" decoding="async"><figcaption>${item.date ? `<span class="meta">${esc(item.date)}</span>` : ''}${item.title ? `<h3>${esc(item.title)}</h3>` : ''}${item.caption ? `<p>${esc(item.caption)}</p>` : ''}</figcaption></figure>`
      ).join('') + '</div>'
    : '');

const contactProfiles = [
  SITE.profiles.scholar && `<a class="btn btn-secondary" href="${SITE.profiles.scholar}">Google Scholar</a>`,
  SITE.profiles.linkedin && `<a class="btn btn-secondary" href="${SITE.profiles.linkedin}">LinkedIn</a>`,
  SITE.profiles.github && `<a class="btn btn-secondary" href="${SITE.profiles.github}">GitHub</a>`,
  SITE.profiles.orcid && `<a class="btn btn-secondary" href="${SITE.profiles.orcid}">ORCID</a>`,
  `<a class="btn btn-secondary" href="${SITE.cvUrl}">Curriculum Vitae</a>`
].filter(Boolean).join('');

contents.contact = header('Contact', 'I welcome conversations about postdoctoral opportunities, reliable generative AI, scientific machine learning, and collaborations in materials design.')
  + `<section class="contactbox">${eyebrow('Academic correspondence')}<h2>${SITE.name}</h2><p>Center for Advanced Computer Studies<br>University of Louisiana at Lafayette<br>Lafayette, Louisiana, USA</p><a class="btn btn-primary" target="_self" href="mailto:${SITE.email}">${SITE.email}</a><div class="profiles">${contactProfiles}</div></section>`;

// Structured data (schema.org/Person) for academic search engines
const sameAs = Object.values(SITE.profiles).filter(Boolean);
const personJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  url: SITE.domain + '/',
  email: 'mailto:' + SITE.email,
  jobTitle: SITE.role,
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Louisiana at Lafayette',
    url: 'https://louisiana.edu/'
  },
  sameAs
});

fs.mkdirSync('dist', { recursive: true });
if (fs.existsSync('images')) {
  fs.cpSync('images', 'dist/images', { recursive: true });
}

const navKeys = ['index', 'research', 'publications', 'experience', 'teaching-service', 'news', 'blog', 'gallery', 'contact'];

for (const [key, meta] of Object.entries(pages)) {
  const nav = navKeys
    .map(k => `<a href="${k}.html"${k === key ? ' aria-current="page"' : ''}>${pages[k].title}</a>`)
    .join('');

  const canonical = SITE.domain + (key === 'index' ? '/' : `/${key}/`);
  const ogImage = photo ? `${SITE.domain}/${photo}` : '';

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(meta.desc)}">
<link rel="canonical" href="${esc(canonical)}">
<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
<meta property="og:title" content="${esc(meta.title)} · ${SITE.name}">
<meta property="og:description" content="${esc(meta.desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonical)}">
${ogImage ? `<meta property="og:image" content="${esc(ogImage)}">` : ''}
<title>${esc(meta.title)} · ${SITE.name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap" rel="stylesheet">
<script>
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
</script>
<link rel="stylesheet" href="assets/style.css">
<script src="assets/site.js" defer></script>
${key === 'index' ? `<script type="application/ld+json">${personJsonLd}</script>` : ''}
</head>
<body>
<a class="skip" href="#main" target="_self">Skip to content</a>
<header class="mobile-header">
  <button class="drawer-toggle" aria-controls="sidepanel" aria-expanded="false"><span aria-hidden="true">☰</span> Menu</button>
  <a href="index.html">${SITE.name}</a>
</header>
<dialog open id="sidepanel" aria-label="Site menu">
  <button class="drawer-close" aria-label="Close menu">×</button>
  <div class="sidebar-head">
    <div class="avatar">${portrait}</div>
    <div class="sidebar-name">${SITE.name}</div>
    <div class="sidebar-role">${SITE.shortRole}</div>
    ${profileIconsHtml()}
  </div>
  <nav aria-label="Main navigation">${nav}</nav>
  <div class="sidebar-footer">
    <a class="cv-btn" href="${SITE.cvUrl}">View CV</a>
    <button class="theme" type="button" aria-label="Toggle dark mode" aria-pressed="false">Switch to dark mode</button>
  </div>
</dialog>
<main id="main" tabindex="-1">${contents[key]}</main>
<footer class="site-footer">
  <span>© 2026 ${SITE.name} · UL Lafayette · Updated ${SITE.lastUpdated}</span>
  <div class="footer-links">
    <a target="_self" href="mailto:${SITE.email}">Email</a>
    <a href="${SITE.profiles.scholar}">Google Scholar</a>
    <a href="${SITE.profiles.linkedin}">LinkedIn</a>
    <a href="${SITE.cvUrl}">CV</a>
  </div>
</footer>
</body>
</html>`.replace(/(<a\b[^>]*? href=")(https?:\/\/[^"]+)"/gi, (match, prefix, href) => {
    const host = new URL(href).hostname;
    return ['borundas.com', 'www.borundas.com'].includes(host)
      ? match
      : prefix + href + '" target="_blank" rel="noopener"';
  });

  const root = key === 'index' ? './' : '../';
  const pageHtml = html
    .replace(/href="([a-z-]+)\.html(?=["?#])/g, (match, page) => {
      if (!(page in pages)) return match;
      return 'href="' + root + (page === 'index' ? '' : page + '/');
    })
    .replace(/(href|src)="(assets|images)\//g, '$1="' + root + '$2/');

  const directory = key === 'index' ? '' : key;
  for (const output of ['.', 'dist']) {
    const destination = path.join(output, directory);
    fs.mkdirSync(destination, { recursive: true });
    fs.writeFileSync(path.join(destination, 'index.html'), pageHtml);
    if (directory) {
      const redirect = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(meta.title)} · ${SITE.name}</title><script>
const target = './${key}/' + (location.protocol === 'file:' ? 'index.html' : '');
location.replace(target + location.search + location.hash);
</script><meta http-equiv="refresh" content="0;url=./${key}/"></head><body><a href="./${key}/">Open ${esc(meta.title)}</a></body></html>`;
      fs.writeFileSync(path.join(output, key + '.html'), redirect);
    }
  }
}

// Keep legacy URLs (awards, teaching, service) redirecting cleanly to their new sections
const legacyRedirects = {
  awards: './experience/#awards',
  teaching: './teaching-service/#teaching',
  service: './teaching-service/#service'
};
for (const [oldSlug, target] of Object.entries(legacyRedirects)) {
  const htmlRedirect = (relTarget) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting · ${SITE.name}</title><meta http-equiv="refresh" content="0;url=${relTarget}"><script>location.replace('${relTarget}');</script></head><body><a href="${relTarget}">Continue</a></body></html>`;
  for (const output of ['.', 'dist']) {
    fs.mkdirSync(path.join(output, oldSlug), { recursive: true });
    fs.writeFileSync(path.join(output, oldSlug, 'index.html'), htmlRedirect('.' + target));
    fs.writeFileSync(path.join(output, oldSlug + '.html'), htmlRedirect(target));
  }
}

fs.cpSync('assets', 'dist/assets', { recursive: true });
console.log('Built', Object.keys(pages).length, 'pages cleanly.');
