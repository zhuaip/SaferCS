(() => {
  'use strict';

  // Anti-clickjacking safeguard
  try {
    if (window.top !== window.self) {
      window.top.location.replace(window.self.location.href);
    }
  } catch {
    document.documentElement.textContent = '';
    const safeBody = document.createElement('body');
    const msg = document.createElement('p');
    msg.textContent = 'For security reasons, SAFER Cybersecurity cannot be embedded inside an external frame.';
    safeBody.appendChild(msg);
    document.documentElement.appendChild(safeBody);
    return;
  }

  document.documentElement.classList.add('js');

  const COMPANY_EMAIL = 'SaferCS@outlook.com';
  const WHATSAPP_NUMBER = '252634627801';
  const WHATSAPP_DISPLAY = '+252 63 4627801';
  const COMPANY_PROFILE_PDF = './assets/SAFER-Cybersecurity-Company-Profile.pdf';
  // Optional: paste your Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxxx') and allow it in CSP connect-src
  const DIRECT_FORM_ENDPOINT = '';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function buildWhatsAppUrl(text) {
    const clean = String(text || '').trim().slice(0, 1400);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(clean)}`;
  }

  const SERVICES = Object.freeze([
    Object.freeze({
      id: 'assessment',
      shortLabel: 'Assessment',
      title: 'Cybersecurity Assessment',
      summary: 'A structured review of your security posture, identifying gaps and prioritising what to fix first.',
      overview: 'A structured evaluation of your organization’s security controls, policies and practices to understand where risks exist and how serious they are.',
      activities: Object.freeze([
        'Review of security policies and procedures',
        'Evaluation of technical and organizational controls',
        'Identification and rating of security risks',
        'Gap analysis against recognised good practice'
      ]),
      benefits: Object.freeze([
        'Clear view of your current security posture',
        'Risk-based priorities instead of guesswork',
        'A realistic roadmap for improvement'
      ]),
      deliverables: Object.freeze([
        'Assessment report with findings',
        'Risk rating of identified issues',
        'Prioritised recommendations'
      ]),
      iconPaths: Object.freeze([
        'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z',
        'M9 12l2 2 4-4'
      ])
    }),
    Object.freeze({
      id: 'vapt',
      shortLabel: 'VAPT',
      title: 'Vulnerability Assessment & Penetration Testing',
      summary: 'Find weaknesses in systems and applications before attackers do, with clear remediation guidance.',
      overview: 'Technical testing of systems, networks and applications to discover vulnerabilities and show how they could be exploited, within an agreed scope.',
      activities: Object.freeze([
        'Scoping and rules of engagement',
        'Automated and manual vulnerability discovery',
        'Controlled exploitation within agreed scope',
        'Verification and risk rating of findings'
      ]),
      benefits: Object.freeze([
        'Weaknesses found before they are abused',
        'Evidence-based understanding of real exposure',
        'Actionable guidance to fix issues'
      ]),
      deliverables: Object.freeze([
        'Technical findings report',
        'Executive summary',
        'Remediation recommendations'
      ]),
      iconPaths: Object.freeze([
        'M10 4a6 6 0 104.5 10l5 5 1.5-1.5-5-5A6 6 0 0010 4z'
      ])
    }),
    Object.freeze({
      id: 'network',
      shortLabel: 'Network Security',
      title: 'Network Security',
      summary: 'Review and strengthen your network design, segmentation and defences against emerging threats.',
      overview: 'Review and improvement of network architecture and configuration to reduce exposure and limit the impact of incidents.',
      activities: Object.freeze([
        'Network architecture and configuration review',
        'Firewall and access control review',
        'Segmentation and secure design guidance',
        'Review of remote access and wireless security'
      ]),
      benefits: Object.freeze([
        'Reduced attack surface',
        'Better containment of incidents',
        'Stronger, more resilient infrastructure'
      ]),
      deliverables: Object.freeze([
        'Network security review report',
        'Hardening recommendations',
        'Improvement plan'
      ]),
      iconPaths: Object.freeze([
        'M12 5a2 2 0 100 4 2 2 0 000-4z',
        'M5 15a2 2 0 100 4 2 2 0 000-4z',
        'M19 15a2 2 0 100 4 2 2 0 000-4z',
        'M12 9v3m0 0l-6 3m6-3l6 3'
      ])
    }),
    Object.freeze({
      id: 'advisory',
      shortLabel: 'Advisory & Training',
      title: 'Information Security Advisory & Training',
      summary: 'Practical guidance and awareness training that builds a security-conscious organization.',
      overview: 'Ongoing guidance on security governance and practical awareness training that helps staff and leadership make safer decisions.',
      activities: Object.freeze([
        'Security policy and governance guidance',
        'Security awareness sessions for staff',
        'Role-focused training for IT and management',
        'Advice on practical security improvements'
      ]),
      benefits: Object.freeze([
        'Security-aware staff and leadership',
        'Clearer policies and responsibilities',
        'Lower risk from human error'
      ]),
      deliverables: Object.freeze([
        'Advisory recommendations',
        'Training sessions and materials',
        'Policy guidance'
      ]),
      iconPaths: Object.freeze([
        'M4 6h16v10H4z',
        'M8 20h8',
        'M12 16v4'
      ])
    })
  ]);

  const SERVICE_MAP = new Map(SERVICES.map((svc) => [svc.id, svc]));

  const LEADERSHIP = Object.freeze([
    Object.freeze({
      name: 'Shuaib Jama',
      role: 'Co-Founder & Technical Director',
      portrait: './assets/shuaib-jama.jpg',
      portraitClass: 'leader-portrait leader-portrait-sj',
      portraitAlt: 'Portrait photograph of Shuaib Jama, Co-Founder and Technical Director',
      bio: 'Leads SAFER\'s technical direction and cybersecurity consulting capabilities, specializing in cybersecurity risk management, incident response, penetration testing, and security awareness training.',
      expertise: Object.freeze([
        'Cybersecurity Risk Management',
        'Incident Response & Management',
        'Penetration Testing & Vulnerability Assessment',
        'Cybersecurity Training & Awareness',
        'Technical Security Consulting'
      ])
    }),
    Object.freeze({
      name: 'Ifrah Mohammed',
      role: 'Co-Founder & Director of Cybersecurity Services',
      portrait: './assets/ifrah-mohammed.jpg',
      portraitClass: 'leader-portrait leader-portrait-im',
      portraitAlt: 'Portrait photograph of Ifrah Mohammed, Co-Founder and Director of Cybersecurity Services',
      bio: 'Focuses on developing and delivering professional cybersecurity services, with expertise in application security, cryptography, security testing, and practical technical security solutions.',
      expertise: Object.freeze([
        'Cybersecurity Service Development',
        'Application Security',
        'Cryptography',
        'Security Testing & Technical Solutions',
        'Cybersecurity Service Delivery'
      ])
    })
  ]);

  const WHY_ITEMS = Object.freeze([
    Object.freeze({
      title: 'Practical Security Solutions',
      desc: 'Recommendations your team can actually implement, not generic checklists.'
    }),
    Object.freeze({
      title: 'Professional Expertise',
      desc: 'Work carried out with technical rigour, discretion and clear communication.'
    }),
    Object.freeze({
      title: 'Client-Focused Approach',
      desc: 'We listen first and tailor our work to your organization’s needs.'
    }),
    Object.freeze({
      title: 'Risk-Based Recommendations',
      desc: 'Findings prioritised by real impact so effort goes where it matters.'
    })
  ]);

  const VALUES = Object.freeze([
    'Integrity',
    'Professionalism',
    'Trust',
    'Innovation',
    'Continuous Improvement'
  ]);

  const PROCESS_STEPS = Object.freeze([
    Object.freeze({
      num: '01',
      title: 'Scoping & Rules of Engagement',
      desc: 'Define target systems, priorities, timelines, and written authorization before work begins.'
    }),
    Object.freeze({
      num: '02',
      title: 'Assessment & Testing',
      desc: 'Carry out structured control reviews, architecture checks, or controlled technical testing.'
    }),
    Object.freeze({
      num: '03',
      title: 'Risk-Prioritised Reporting',
      desc: 'Deliver an executive summary alongside clear technical findings ranked by real impact.'
    }),
    Object.freeze({
      num: '04',
      title: 'Remediation Support',
      desc: 'Support your team with practical hardening guidance and verify fixes where needed.'
    })
  ]);

  const INDUSTRIES = Object.freeze([
    Object.freeze({
      title: 'Banking & Financial Services',
      desc: 'Protecting digital banking channels, payment systems, and sensitive customer records.',
      iconPaths: Object.freeze(['M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M2 18h20M12 4l9 6H3l9-6z'])
    }),
    Object.freeze({
      title: 'Telecom & ISPs',
      desc: 'Strengthening network architecture, perimeter defences, and core infrastructure resilience.',
      iconPaths: Object.freeze(['M12 12a2 2 0 100-4 2 2 0 000 4z', 'M8.5 14.5a5 5 0 017 0', 'M5 11a10 10 0 0114 0', 'M12 14v6'])
    }),
    Object.freeze({
      title: 'Government & Public Institutions',
      desc: 'Structured security assessments and governance advisory for critical public services.',
      iconPaths: Object.freeze(['M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z'])
    }),
    Object.freeze({
      title: 'NGOs & Humanitarian Organizations',
      desc: 'Securing beneficiary data, remote operations, and staff cybersecurity awareness.',
      iconPaths: Object.freeze(['M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2', 'M10 11a4 4 0 100-8 4 4 0 000 8z', 'M21 21v-2a4 4 0 00-3-3.87'])
    }),
    Object.freeze({
      title: 'Healthcare & Education',
      desc: 'Safeguarding institutional networks, student portals, and confidential records.',
      iconPaths: Object.freeze(['M4 19.5A2.5 2.5 0 016.5 17H20', 'M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z'])
    }),
    Object.freeze({
      title: 'Enterprises & Growing Businesses',
      desc: 'Proactive vulnerability testing and practical controls tailored to business scale.',
      iconPaths: Object.freeze(['M3 21h18M5 21V7l8-4v18M13 11h6v10'])
    })
  ]);

  const FAQS = Object.freeze([
    Object.freeze({
      q: 'How does SAFER Cybersecurity handle confidentiality and client data?',
      a: 'Every engagement is governed by strict confidentiality and agreed rules of engagement. Testing is performed solely within authorised scope, and findings are shared exclusively with your designated stakeholders.'
    }),
    Object.freeze({
      q: 'Can engagements be tailored for small or growing organizations?',
      a: 'Yes. We scope every assessment, penetration test, network review, or training session to match your systems, team capacity, and highest-priority risks.'
    }),
    Object.freeze({
      q: 'What do we receive after a technical assessment or VAPT engagement?',
      a: 'You receive an executive summary for leadership, a technical findings report with risk ratings and evidence, and practical remediation recommendations for your technical team.'
    }),
    Object.freeze({
      q: 'How can we get started or ask a quick question?',
      a: 'You can reach us directly via email at SaferCS@outlook.com, use the Contact page form, or click the Help button at the top to message us directly on WhatsApp.'
    })
  ]);

  const PAGE_TITLES = Object.freeze({
    home: 'SAFER Cybersecurity | Securing Your Digital Future',
    about: 'About Us | SAFER Cybersecurity',
    services: 'Services | SAFER Cybersecurity',
    contact: 'Contact | SAFER Cybersecurity'
  });

  const appState = {
    activeServiceFilter: 'all',
    selectedContactService: 'Cybersecurity Assessment'
  };

  // Safe DOM construction helpers (zero innerHTML usage)
  function el(tag, attrs = null, children = null) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [key, val] of Object.entries(attrs)) {
        if (val === undefined || val === null || val === false) continue;
        if (key === 'className') {
          node.className = String(val);
        } else if (key === 'text') {
          node.textContent = String(val);
        } else if (key === 'dataset' && typeof val === 'object') {
          for (const [dk, dv] of Object.entries(val)) {
            node.dataset[dk] = String(dv);
          }
        } else if (key === 'on' && typeof val === 'object') {
          for (const [ev, handler] of Object.entries(val)) {
            node.addEventListener(ev, handler);
          }
        } else if (key === 'value') {
          node.value = String(val);
        } else if (val === true) {
          node.setAttribute(key, '');
        } else {
          node.setAttribute(key, String(val));
        }
      }
    }
    if (children !== null && children !== undefined) {
      appendChildren(node, children);
    }
    return node;
  }

  function appendChildren(parent, children) {
    if (Array.isArray(children)) {
      for (const child of children) {
        appendChildren(parent, child);
      }
      return;
    }
    if (children === null || children === undefined || children === false) return;
    if (typeof children === 'string' || typeof children === 'number') {
      parent.appendChild(document.createTextNode(String(children)));
    } else if (children instanceof Node) {
      parent.appendChild(children);
    }
  }

  function svgEl(tag, attrs = null, children = null) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null) {
          node.setAttribute(k, String(v));
        }
      }
    }
    if (Array.isArray(children)) {
      for (const c of children) {
        if (c instanceof Node) node.appendChild(c);
      }
    }
    return node;
  }

  function createIconBox(paths) {
    const svg = svgEl('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
      paths.map((d) => svgEl('path', { d }))
    );
    return el('span', { className: 'ic', 'aria-hidden': 'true' }, svg);
  }

  function createHeroVisual() {
    const defs = svgEl('defs', null, [
      svgEl('linearGradient', { id: 'sh', x1: '0', y1: '0', x2: '1', y2: '1' }, [
        svgEl('stop', { offset: '0', 'stop-color': '#9333EA' }),
        svgEl('stop', { offset: '1', 'stop-color': '#6D28D9' })
      ]),
      svgEl('radialGradient', { id: 'gl' }, [
        svgEl('stop', { offset: '0', 'stop-color': '#9333EA', 'stop-opacity': '.25' }),
        svgEl('stop', { offset: '1', 'stop-color': '#9333EA', 'stop-opacity': '0' })
      ])
    ]);

    const shieldGroup = svgEl('g', { class: 'f0' }, [
      svgEl('path', {
        d: 'M200 92l82 31v66c0 54-35 88-82 106-47-18-82-52-82-106v-66z',
        fill: 'url(#sh)'
      }),
      svgEl('path', {
        d: 'M200 92l82 31v66c0 54-35 88-82 106',
        fill: 'none',
        stroke: '#fff',
        'stroke-opacity': '.38',
        'stroke-width': '2'
      }),
      svgEl('path', {
        d: 'M168 200l24 24 42-48',
        fill: 'none',
        stroke: '#fff',
        'stroke-width': '10',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      })
    ]);

    const chip1 = svgEl('g', { class: 'f1' }, [
      svgEl('g', { class: 'chip', transform: 'translate(46 84)' }, [
        svgEl('rect', { width: '54', height: '54', rx: '15', fill: '#fff', stroke: '#E4D4FB' }),
        svgEl('rect', { x: '17', y: '26', width: '20', height: '15', rx: '3', fill: '#7C3AED' }),
        svgEl('path', { d: 'M21 26v-5a6 6 0 0112 0v5', fill: 'none', stroke: '#7C3AED', 'stroke-width': '3' })
      ])
    ]);

    const chip2 = svgEl('g', { class: 'f2' }, [
      svgEl('g', { class: 'chip', transform: 'translate(300 62)' }, [
        svgEl('rect', { width: '54', height: '54', rx: '15', fill: '#fff', stroke: '#E4D4FB' }),
        svgEl('path', {
          d: 'M10 27s7-11 17-11 17 11 17 11-7 11-17 11-17-11-17-11z',
          fill: 'none',
          stroke: '#9333EA',
          'stroke-width': '3'
        }),
        svgEl('circle', { cx: '27', cy: '27', r: '5', fill: '#9333EA' })
      ])
    ]);

    const chip3 = svgEl('g', { class: 'f3' }, [
      svgEl('g', { class: 'chip', transform: 'translate(298 282)' }, [
        svgEl('rect', { width: '54', height: '54', rx: '15', fill: '#fff', stroke: '#E4D4FB' }),
        svgEl('path', { d: 'M27 15v12M27 27l-11 11M27 27l11 11', stroke: '#7C3AED', 'stroke-width': '3' }),
        svgEl('circle', { cx: '27', cy: '14', r: '4.5', fill: '#9333EA' }),
        svgEl('circle', { cx: '15', cy: '39', r: '4.5', fill: '#9333EA' }),
        svgEl('circle', { cx: '39', cy: '39', r: '4.5', fill: '#9333EA' })
      ])
    ]);

    const chip4 = svgEl('g', { class: 'f4' }, [
      svgEl('g', { class: 'chip', transform: 'translate(48 270)' }, [
        svgEl('rect', { width: '54', height: '54', rx: '15', fill: '#fff', stroke: '#E4D4FB' }),
        svgEl('path', {
          d: 'M15 28l8 8 16-18',
          fill: 'none',
          stroke: '#9333EA',
          'stroke-width': '4',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round'
        })
      ])
    ]);

    const svg = svgEl('svg', {
      class: 'vis',
      viewBox: '0 0 400 400',
      role: 'img',
      'aria-label': 'Shield with floating security icons'
    }, [
      defs,
      svgEl('circle', { cx: '200', cy: '200', r: '190', fill: 'url(#gl)' }),
      svgEl('circle', {
        class: 'rot',
        cx: '200',
        cy: '200',
        r: '165',
        fill: 'none',
        stroke: '#7C3AED',
        'stroke-opacity': '.35',
        'stroke-dasharray': '3 9'
      }),
      svgEl('circle', {
        class: 'rot r2',
        cx: '200',
        cy: '200',
        r: '128',
        fill: 'none',
        stroke: '#9333EA',
        'stroke-opacity': '.3',
        'stroke-dasharray': '14 10'
      }),
      shieldGroup,
      chip1,
      chip2,
      chip3,
      chip4,
      svgEl('circle', { class: 'f2', cx: '352', cy: '190', r: '5', fill: '#9333EA', opacity: '.6' }),
      svgEl('circle', { class: 'f4', cx: '34', cy: '200', r: '4', fill: '#7C3AED', opacity: '.6' }),
      svgEl('circle', { class: 'f1', cx: '215', cy: '372', r: '5', fill: '#C084FC' })
    ]);

    return el('div', { className: 'hero-visual' }, svg);
  }

  function createPageHeader(title, subtitle) {
    return el('section', { className: 'ph' }, [
      el('div', { className: 'wrap' }, [
        el('h1', { text: title }),
        el('p', { text: subtitle })
      ])
    ]);
  }

  function createLeadershipSection(altBackground = false) {
    return el('section', { className: altBackground ? 's alt' : 's', id: 'leadership' }, [
      el('div', { className: 'wrap' }, [
        el('div', { className: 'eb', text: 'Leadership' }),
        el('h2', { className: 'c', text: 'Meet Our Leadership' }),
        el('p', {
          className: 'lead c',
          text: 'SAFER Cybersecurity is led by practitioners committed to practical, reliable and professional cybersecurity consulting.'
        }),
        el('div', { className: 'leadership-grid' }, LEADERSHIP.map((leader) =>
          el('article', { className: 'leader-card' }, [
            el('div', { className: 'leader-portrait-wrap' }, [
              el('img', {
                className: leader.portraitClass,
                src: leader.portrait,
                alt: leader.portraitAlt,
                width: '400',
                height: '320',
                loading: 'lazy'
              })
            ]),
            el('div', { className: 'leader-body' }, [
              el('span', { className: 'leader-role', text: leader.role }),
              el('h3', { text: leader.name }),
              el('p', { className: 'leader-bio', text: leader.bio }),
              el('div', { className: 'leader-expertise' }, [
                el('h4', { text: 'Areas of Expertise' }),
                el('ul', { className: 'expertise-list' },
                  leader.expertise.map((item) => el('li', { text: item }))
                )
              ])
            ])
          ])
        ))
      ])
    ]);
  }

  function createHowWeWorkSection(altBackground = false) {
    return el('section', { className: altBackground ? 's alt' : 's', id: 'how-we-work' }, [
      el('div', { className: 'wrap c' }, [
        el('div', { className: 'eb', text: 'How We Work' }),
        el('h2', { text: 'Security you can rely on' }),
        el('p', {
          className: 'lead lead-tight',
          text: 'SAFER Cybersecurity helps organizations understand their risks and act on them. Our approach is practical, reliable and professional: clear findings, honest advice and recommendations that fit your organization.'
        }),
        el('div', { className: 'process-grid' }, PROCESS_STEPS.map((step) =>
          el('article', { className: 'process-card' }, [
            el('div', { className: 'step-num', text: step.num }),
            el('h3', { text: step.title }),
            el('p', { text: step.desc })
          ])
        ))
      ])
    ]);
  }

  function createWhoWeServeSection(altBackground = false) {
    return el('section', { className: altBackground ? 's alt' : 's', id: 'industries' }, [
      el('div', { className: 'wrap' }, [
        el('div', { className: 'eb', text: 'Who We Serve' }),
        el('h2', { className: 'c', text: 'Industries We Support' }),
        el('p', {
          className: 'lead c',
          text: 'Tailored cybersecurity assessments, testing, network reviews, and advisory services across key sectors in Somaliland and the wider region.'
        }),
        el('div', { className: 'industries-grid' }, INDUSTRIES.map((ind) => {
          const svg = svgEl('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
            ind.iconPaths.map((d) => svgEl('path', { d }))
          );
          return el('article', { className: 'industry-card' }, [
            el('span', { className: 'industry-ic', 'aria-hidden': 'true' }, svg),
            el('div', null, [
              el('h3', { text: ind.title }),
              el('p', { text: ind.desc })
            ])
          ]);
        }))
      ])
    ]);
  }

  function createProfileDownloadBox() {
    return el('div', { className: 'profile-box' }, [
      el('div', null, [
        el('h3', { text: 'SAFER Cybersecurity Company Profile' }),
        el('p', { text: 'Download our concise overview PDF to review or share with your leadership and procurement team.' })
      ]),
      el('a', {
        className: 'btn',
        href: COMPANY_PROFILE_PDF,
        download: 'SAFER-Cybersecurity-Company-Profile.pdf',
        text: 'Download Company Profile (PDF)'
      })
    ]);
  }

  function createCtaBanner() {
    return el('section', { className: 'cta' }, [
      el('div', { className: 'wrap' }, [
        el('h2', { text: 'Strengthen Your Organization’s Cybersecurity.' }),
        el('p', { text: 'Talk to us about your organization’s cybersecurity needs.' }),
        el('div', { className: 'row row-center' }, [
          el('a', {
            className: 'btn light',
            href: '#/contact#inquiry',
            dataset: { action: 'get-in-touch' },
            text: 'Get in Touch'
          }),
          el('a', {
            className: 'btn ghost',
            href: buildWhatsAppUrl('Hello SAFER Cybersecurity, I would like to discuss your cybersecurity services.'),
            target: '_blank',
            rel: 'noopener noreferrer',
            text: 'WhatsApp Help'
          })
        ])
      ])
    ]);
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  async function copyText(text, successMessage) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast(successMessage);
        return true;
      }
    } catch {
      // Fallback below
    }
    const ta = el('textarea', { className: 'sr-copy-buffer', 'aria-hidden': 'true', value: text });
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    showToast(ok ? successMessage : 'Please copy the text manually.');
    return ok;
  }

  // Page Builders
  function buildHomePage() {
    const frag = document.createDocumentFragment();

    // Hero
    frag.appendChild(el('section', { className: 'hero' }, [
      el('div', { className: 'wrap' }, [
        el('div', null, [
          el('h1', null, [
            'Securing Your ',
            el('span', { text: 'Digital Future.' })
          ]),
          el('p', {
            className: 'hero-lead',
            text: 'Practical cybersecurity solutions that help organizations identify risks, strengthen security, and protect their digital assets.'
          }),
          el('div', { className: 'row' }, [
            el('a', { className: 'btn', href: '#/services', text: 'Explore Our Services' }),
            el('a', {
              className: 'btn ghost',
              href: COMPANY_PROFILE_PDF,
              download: 'SAFER-Cybersecurity-Company-Profile.pdf',
              text: 'Company Profile (PDF)'
            })
          ])
        ]),
        createHeroVisual()
      ])
    ]));

    // Our Approach + How We Work
    frag.appendChild(createHowWeWorkSection(true));

    // Core Services
    frag.appendChild(el('section', { className: 's' }, [
      el('div', { className: 'wrap' }, [
        el('div', { className: 'eb', text: 'What We Do' }),
        el('h2', { className: 'c', text: 'Core Services' }),
        el('div', { className: 'grid g4 mt-md' }, SERVICES.map((svc) =>
          el('article', { className: 'card' }, [
            createIconBox(svc.iconPaths),
            el('h3', { text: svc.title }),
            el('p', { text: svc.summary }),
            el('a', { className: 'l', href: `#/services#${svc.id}`, text: 'Learn More →' })
          ])
        ))
      ])
    ]));

    // Who We Serve
    frag.appendChild(createWhoWeServeSection(true));

    // Meet Our Leadership
    frag.appendChild(createLeadershipSection(false));

    // Why Choose SAFER
    frag.appendChild(el('section', { className: 's alt' }, [
      el('div', { className: 'wrap' }, [
        el('div', { className: 'eb', text: 'Why SAFER' }),
        el('h2', { className: 'c mb-md', text: 'Why Choose SAFER?' }),
        el('div', { className: 'grid g2' }, WHY_ITEMS.map((item) =>
          el('div', { className: 'why' }, [
            el('i', { className: 'why-dot', 'aria-hidden': 'true' }),
            el('div', null, [
              el('h3', { text: item.title }),
              el('p', { text: item.desc })
            ])
          ])
        ))
      ])
    ]));

    // CTA Banner
    frag.appendChild(createCtaBanner());
    return frag;
  }

  function buildAboutPage() {
    const frag = document.createDocumentFragment();
    frag.appendChild(createPageHeader('About Us', 'Who we are and what we stand for.'));

    frag.appendChild(el('section', { className: 's' }, [
      el('div', { className: 'wrap narrow' }, [
        el('h2', { text: 'Who We Are' }),
        el('p', {
          text: 'SAFER Cybersecurity is a cybersecurity consulting company focused on helping organizations strengthen their digital security through practical assessments, advisory services and security solutions.'
        }),
        el('div', { className: 'grid g2 my-md' }, [
          el('article', { className: 'card' }, [
            el('h2', { className: 'mission-title', text: 'Our Mission' }),
            el('p', {
              text: 'To deliver practical, reliable and professional cybersecurity services that protect organizational systems, networks and information assets from emerging digital threats.'
            })
          ]),
          el('article', { className: 'card' }, [
            el('h2', { className: 'mission-title', text: 'Our Vision' }),
            el('p', {
              text: 'To become a trusted cybersecurity consulting company in Somaliland and the wider region.'
            })
          ])
        ]),
        el('h2', { text: 'Our Values' }),
        el('ul', { className: 'pills' }, VALUES.map((v) => el('li', { text: v }))),
        createProfileDownloadBox()
      ])
    ]));

    frag.appendChild(createLeadershipSection(true));
    frag.appendChild(createCtaBanner());
    return frag;
  }

  function buildServicesPage(targetServiceId) {
    const frag = document.createDocumentFragment();
    frag.appendChild(createPageHeader(
      'Our Services',
      'Four core services to help you understand and reduce cybersecurity risk.'
    ));

    if (targetServiceId && SERVICE_MAP.has(targetServiceId)) {
      appState.activeServiceFilter = 'all';
    }

    const listContainer = el('div', { id: 'service-list' });
    const filterButtons = [];

    function renderServiceCards(filterId) {
      appState.activeServiceFilter = filterId;
      listContainer.textContent = '';

      const items = filterId === 'all'
        ? SERVICES
        : SERVICES.filter((s) => s.id === filterId);

      for (const svc of items) {
        const card = el('article', { className: 'sv', id: svc.id }, [
          el('div', { className: 't' }, [
            createIconBox(svc.iconPaths),
            el('h2', { text: svc.title })
          ]),
          el('p', { text: svc.overview }),
          el('div', { className: 'cols' }, [
            el('div', null, [
              el('h3', { text: 'Key Activities' }),
              el('ul', null, svc.activities.map((a) => el('li', { text: a })))
            ]),
            el('div', null, [
              el('h3', { text: 'Benefits' }),
              el('ul', null, svc.benefits.map((b) => el('li', { text: b })))
            ]),
            el('div', null, [
              el('h3', { text: 'Deliverables' }),
              el('ul', null, svc.deliverables.map((d) => el('li', { text: d })))
            ])
          ]),
          el('div', { className: 'row' }, [
            el('button', {
              className: 'btn',
              type: 'button',
              text: 'Discuss This Service',
              on: {
                click: () => {
                  appState.selectedContactService = svc.title;
                  location.hash = '#/contact';
                }
              }
            }),
            el('a', {
              className: 'btn ghost',
              href: buildWhatsAppUrl(`Hello SAFER Cybersecurity, I would like to ask about ${svc.title}.`),
              target: '_blank',
              rel: 'noopener noreferrer',
              text: 'Ask on WhatsApp'
            })
          ])
        ]);
        listContainer.appendChild(card);
      }
    }

    const filterOptions = [
      { id: 'all', label: 'All Services (4)' },
      ...SERVICES.map((s) => ({ id: s.id, label: s.shortLabel }))
    ];

    const filterBar = el('div', { className: 'filter-bar', role: 'group', 'aria-label': 'Filter services' },
      filterOptions.map((opt) => {
        const btn = el('button', {
          className: 'filter-btn',
          type: 'button',
          'aria-pressed': appState.activeServiceFilter === opt.id ? 'true' : 'false',
          text: opt.label,
          on: {
            click: () => {
              for (const b of filterButtons) {
                b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
              }
              renderServiceCards(opt.id);
            }
          }
        });
        filterButtons.push(btn);
        return btn;
      })
    );

    renderServiceCards(appState.activeServiceFilter);

    frag.appendChild(el('section', { className: 's' }, [
      el('div', { className: 'wrap wrap-md' }, [
        filterBar,
        listContainer
      ])
    ]));

    // FAQ Accordion
    const faqList = el('div', { className: 'faq-list' }, FAQS.map((item, idx) => {
      const panelId = `faq-panel-${idx}`;
      const answerEl = el('div', { className: 'faq-a', id: panelId, hidden: true }, [
        el('p', { text: item.a })
      ]);
      const qBtn = el('button', {
        className: 'faq-q',
        type: 'button',
        'aria-expanded': 'false',
        'aria-controls': panelId,
        on: {
          click: () => {
            const expanded = qBtn.getAttribute('aria-expanded') === 'true';
            qBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
            answerEl.hidden = expanded;
          }
        }
      }, [
        el('span', { text: item.q }),
        el('span', { className: 'faq-icon', 'aria-hidden': 'true', text: '+' })
      ]);

      return el('div', { className: 'faq-item' }, [qBtn, answerEl]);
    }));

    frag.appendChild(el('section', { className: 's alt' }, [
      el('div', { className: 'wrap wrap-md' }, [
        el('div', { className: 'eb', text: 'Common Questions' }),
        el('h2', { className: 'c', text: 'Frequently Asked Questions' }),
        faqList
      ])
    ]));

    frag.appendChild(createCtaBanner());
    return frag;
  }

  // Safe sanitizers (strip control chars & CRLF to prevent mailto header injection)
  function sanitizeSingleLine(str, maxLen) {
    return String(str || '')
      .replace(/[\u0000-\u001F\u007F]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLen);
  }

  function sanitizeMultiline(str, maxLen) {
    return String(str || '')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim()
      .slice(0, maxLen);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
  }

  function buildContactPage() {
    const frag = document.createDocumentFragment();
    frag.appendChild(createPageHeader(
      'Contact Us',
      'Let’s discuss your organization’s cybersecurity needs.'
    ));

    const nameInput = el('input', {
      id: 'c-name',
      name: 'name',
      type: 'text',
      required: true,
      maxlength: '100',
      autocomplete: 'name',
      placeholder: 'Your full name'
    });
    const orgInput = el('input', {
      id: 'c-org',
      name: 'org',
      type: 'text',
      maxlength: '120',
      autocomplete: 'organization',
      placeholder: 'Company or organization'
    });
    const emailInput = el('input', {
      id: 'c-email',
      name: 'email',
      type: 'email',
      required: true,
      maxlength: '160',
      autocomplete: 'email',
      placeholder: 'you@organization.com'
    });

    const serviceOptions = [
      ...SERVICES.map((s) => s.title),
      'General Inquiry'
    ];
    const serviceSelect = el('select', { id: 'c-service', name: 'service' },
      serviceOptions.map((opt) => {
        const optionEl = el('option', { value: opt, text: opt });
        if (opt === appState.selectedContactService) {
          optionEl.selected = true;
        }
        return optionEl;
      })
    );

    const messageInput = el('textarea', {
      id: 'c-message',
      name: 'message',
      required: true,
      maxlength: '1200',
      placeholder: 'Tell us briefly about the service or support your organization needs...'
    });

    const charCountEl = el('span', { text: '0 / 1200' });
    const errorEl = el('div', { className: 'field-error', role: 'alert', hidden: true });
    const statusEl = el('div', { className: 'status-banner ok', role: 'status', hidden: true });
    const hpInput = el('input', {
      type: 'text',
      name: '_gotcha',
      className: 'hp-field',
      tabindex: '-1',
      autocomplete: 'off',
      'aria-hidden': 'true'
    });
    let lastSubmitTime = 0;

    messageInput.addEventListener('input', () => {
      charCountEl.textContent = `${messageInput.value.length} / 1200`;
    });

    function buildValidatedPayload() {
      errorEl.hidden = true;
      statusEl.hidden = true;

      if (hpInput.value) {
        return null;
      }

      const name = sanitizeSingleLine(nameInput.value, 100);
      const org = sanitizeSingleLine(orgInput.value, 120) || 'Not specified';
      const email = sanitizeSingleLine(emailInput.value, 160);
      const service = serviceOptions.includes(serviceSelect.value)
        ? serviceSelect.value
        : 'General Inquiry';
      const message = sanitizeMultiline(messageInput.value, 1200);

      if (name.length < 2) {
        errorEl.textContent = 'Please enter your name (at least 2 characters).';
        errorEl.hidden = false;
        nameInput.focus();
        return null;
      }
      if (!isValidEmail(email)) {
        errorEl.textContent = 'Please enter a valid work email address.';
        errorEl.hidden = false;
        emailInput.focus();
        return null;
      }
      if (message.length < 10) {
        errorEl.textContent = 'Please describe your inquiry (at least 10 characters).';
        errorEl.hidden = false;
        messageInput.focus();
        return null;
      }

      const subject = `[SAFER Inquiry] ${service} - ${org}`;
      const body =
        `Hello SAFER Cybersecurity,\n\n` +
        `Name: ${name}\n` +
        `Organization: ${org}\n` +
        `Email: ${email}\n` +
        `Service: ${service}\n\n` +
        `Message:\n${message}\n`;

      return { name, org, email, service, message, subject, body };
    }

    const submitBtn = el('button', {
      className: 'btn',
      type: 'submit',
      text: DIRECT_FORM_ENDPOINT ? 'Send Message' : 'Open in Email App'
    });

    const form = el('form', {
      className: 'form-grid',
      novalidate: true,
      on: {
        submit: async (e) => {
          e.preventDefault();
          const payload = buildValidatedPayload();
          if (!payload) return;

          if (DIRECT_FORM_ENDPOINT && DIRECT_FORM_ENDPOINT.startsWith('https://')) {
            const now = Date.now();
            if (now - lastSubmitTime < 10000) {
              errorEl.textContent = 'Please wait a few seconds before sending another message.';
              errorEl.hidden = false;
              return;
            }
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            try {
              const res = await fetch(DIRECT_FORM_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                  name: payload.name,
                  organization: payload.org,
                  email: payload.email,
                  service: payload.service,
                  message: payload.message,
                  _subject: payload.subject
                })
              });
              if (!res.ok) throw new Error('Request failed');
              lastSubmitTime = Date.now();
              form.reset();
              charCountEl.textContent = '0 / 1200';
              statusEl.textContent = 'Thank you. Your inquiry has been sent to SAFER Cybersecurity.';
              statusEl.hidden = false;
              showToast('Message sent successfully!');
            } catch {
              errorEl.textContent = 'Direct delivery could not complete. Please use WhatsApp or Copy Message below.';
              errorEl.hidden = false;
            } finally {
              submitBtn.disabled = false;
              submitBtn.textContent = 'Send Message';
            }
            return;
          }

          const mailtoUrl =
            `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(payload.subject)}` +
            `&body=${encodeURIComponent(payload.body)}`;

          window.location.href = mailtoUrl;
          statusEl.textContent = 'Your email client has been opened with your inquiry. You can also send it via WhatsApp or copy the message below.';
          statusEl.hidden = false;
        }
      }
    }, [
      hpInput,
      el('div', { className: 'form-row-2' }, [
        el('div', { className: 'field' }, [
          el('label', { for: 'c-name', text: 'Full Name *' }),
          nameInput
        ]),
        el('div', { className: 'field' }, [
          el('label', { for: 'c-org', text: 'Organization' }),
          orgInput
        ])
      ]),
      el('div', { className: 'form-row-2' }, [
        el('div', { className: 'field' }, [
          el('label', { for: 'c-email', text: 'Work Email *' }),
          emailInput
        ]),
        el('div', { className: 'field' }, [
          el('label', { for: 'c-service', text: 'Service Needed' }),
          serviceSelect
        ])
      ]),
      el('div', { className: 'field' }, [
        el('label', { for: 'c-message', text: 'Message *' }),
        messageInput,
        el('div', { className: 'field-meta' }, [charCountEl])
      ]),
      errorEl,
      statusEl,
      el('div', { className: 'row' }, [
        submitBtn,
        el('button', {
          className: 'btn ghost',
          type: 'button',
          text: 'Send via WhatsApp',
          on: {
            click: () => {
              const payload = buildValidatedPayload();
              if (!payload) return;
              const waUrl = buildWhatsAppUrl(`${payload.subject}\n\n${payload.body}`);
              window.open(waUrl, '_blank', 'noopener,noreferrer');
            }
          }
        }),
        el('button', {
          className: 'btn ghost',
          type: 'button',
          text: 'Copy Message',
          on: {
            click: () => {
              const payload = buildValidatedPayload();
              if (!payload) return;
              copyText(`To: ${COMPANY_EMAIL}\nSubject: ${payload.subject}\n\n${payload.body}`, 'Inquiry copied to clipboard!');
            }
          }
        })
      ])
    ]);

    const directCard = el('article', { className: 'card' }, [
      el('div', { className: 'eb eb-left', text: 'Direct Contact' }),
      el('h2', { className: 'mission-title', text: 'SAFER Cybersecurity' }),
      el('p', {
        text: 'Whether you need an assessment, testing, a network review or security training, we’d be glad to hear from you. Send us an email or message us directly on WhatsApp.'
      }),
      el('a', { className: 'mail', href: `mailto:${COMPANY_EMAIL}`, text: COMPANY_EMAIL }),
      el('div', { className: 'row' }, [
        el('a', { className: 'btn sm', href: `mailto:${COMPANY_EMAIL}`, text: 'Email Us' }),
        el('button', {
          className: 'btn ghost sm',
          type: 'button',
          text: 'Copy Email',
          on: {
            click: () => copyText(COMPANY_EMAIL, 'Email address copied!')
          }
        })
      ]),
      el('ul', { className: 'info-list' }, [
        el('li', null, [
          el('strong', { text: 'WhatsApp Direct Help' }),
          el('a', {
            href: buildWhatsAppUrl('Hello SAFER Cybersecurity, I need help regarding your cybersecurity services.'),
            target: '_blank',
            rel: 'noopener noreferrer',
            text: `${WHATSAPP_DISPLAY} — Chat on WhatsApp`
          })
        ]),
        el('li', null, [
          el('strong', { text: 'Location & Coverage' }),
          'Based in Borama, Somaliland — serving organizations across Somaliland and the wider region.'
        ]),
        el('li', null, [
          el('strong', { text: 'Confidentiality' }),
          'All inquiries and scoping discussions are handled with strict professional discretion.'
        ])
      ])
    ]);

    const formCard = el('article', { className: 'card', id: 'inquiry' }, [
      el('div', { className: 'eb eb-left', text: 'Send an Inquiry' }),
      el('h2', { className: 'mission-title', text: 'Prepare Your Message' }),
      form
    ]);

    frag.appendChild(el('section', { className: 's' }, [
      el('div', { className: 'wrap' }, [
        el('div', { className: 'contact-grid' }, [directCard, formCard])
      ])
    ]));

    return frag;
  }

  const ROUTES = Object.freeze({
    home: buildHomePage,
    about: buildAboutPage,
    services: buildServicesPage,
    contact: buildContactPage
  });

  // Strict hash parser & allowlisted route dispatcher
  function parseHash() {
    const raw = (location.hash || '').replace(/^#\/?/, '');
    const parts = raw.split('#');
    const pageCandidate = parts[0].toLowerCase().replace(/[^a-z]/g, '');
    const page = Object.hasOwn(ROUTES, pageCandidate) ? pageCandidate : 'home';

    const rawAnchor = parts[1] ? parts[1].toLowerCase().replace(/[^a-z0-9-]/g, '') : '';
    const anchor = (SERVICE_MAP.has(rawAnchor) || rawAnchor === 'leadership' || rawAnchor === 'inquiry') ? rawAnchor : '';
    return { page, anchor };
  }

  let revealObserver = null;
  function initReveal() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) {
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target;
        target.classList.add('in');
        revealObserver.unobserve(target);
        setTimeout(() => {
          target.classList.remove('rv', 'in');
          target.style.transitionDelay = '';
        }, 900);
      }
    }, { threshold: 0.1 });

    const targets = document.querySelectorAll(
      '#app section:not(.hero):not(.ph) :is(.card, .why, .sv, .leader-card, .process-card, .industry-card, .profile-box, .eb, h2, .lead, .pills li, .faq-item)'
    );
    targets.forEach((node, idx) => {
      node.classList.add('rv');
      node.style.transitionDelay = `${(idx % 4) * 65}ms`;
      revealObserver.observe(node);
    });
  }

  function closeMobileMenu() {
    const nav = document.getElementById('nv');
    const menuBtn = document.getElementById('mb');
    if (nav) nav.classList.remove('open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }

  function focusInquiryForm() {
    const card = document.getElementById('inquiry');
    const nameEl = document.getElementById('c-name');
    if (card) {
      card.classList.remove('rv', 'in');
      card.style.transitionDelay = '';
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.add('card-highlight');
      setTimeout(() => card.classList.remove('card-highlight'), 1400);
    }
    if (nameEl) {
      setTimeout(() => nameEl.focus({ preventScroll: true }), 180);
    }
  }

  function renderRoute() {
    const { page, anchor } = parseHash();
    const app = document.getElementById('app');
    if (!app) return;

    const builder = ROUTES[page];
    const content = builder(anchor);
    app.textContent = '';
    app.appendChild(content);

    document.title = PAGE_TITLES[page] || PAGE_TITLES.home;

    document.querySelectorAll('nav a[data-p]').forEach((link) => {
      const isActive = link.dataset.p === page;
      link.classList.toggle('on', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    closeMobileMenu();
    initReveal();

    if (anchor === 'inquiry' && page === 'contact') {
      focusInquiryForm();
    } else if (anchor) {
      const targetEl = document.getElementById(anchor);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }

  // Ensure "Get in Touch" always navigates to and focuses the inquiry form even if already on #/contact
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest ? e.target.closest('[data-action="get-in-touch"]') : null;
    if (!trigger) return;
    e.preventDefault();
    closeMobileMenu();
    if (parseHash().page === 'contact') {
      if (location.hash !== '#/contact#inquiry') {
        location.hash = '#/contact#inquiry';
      } else {
        focusInquiryForm();
      }
    } else {
      location.hash = '#/contact#inquiry';
    }
  });

  // Global UI Listeners
  const header = document.getElementById('site-header');
  const scrollBar = document.getElementById('scroll-bar');
  const backToTop = document.getElementById('back-to-top');

  function onScroll() {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('sc', y > 8);
    if (backToTop) backToTop.hidden = y < 380;

    if (scrollBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      scrollBar.style.width = `${pct}%`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', renderRoute);

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const menuBtn = document.getElementById('mb');
  const navEl = document.getElementById('nv');
  if (menuBtn && navEl) {
    menuBtn.addEventListener('click', () => {
      const open = navEl.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navEl.classList.contains('open')) {
        closeMobileMenu();
        menuBtn.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (
        navEl.classList.contains('open') &&
        !navEl.contains(e.target) &&
        !menuBtn.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  const THEME_KEY = 'safer_theme';
  const VALID_THEMES = new Set(['light', 'dark']);
  const themeBtn = document.getElementById('theme-toggle');

  function getInitialTheme() {
    try {
      const saved = window.localStorage ? window.localStorage.getItem(THEME_KEY) : null;
      if (saved && VALID_THEMES.has(saved)) return saved;
    } catch {
      // Storage disabled
    }
    return 'light';
  }

  function applyTheme(theme, persist = false) {
    const safeTheme = VALID_THEMES.has(theme) ? theme : 'light';
    document.documentElement.setAttribute('data-theme', safeTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', safeTheme === 'dark' ? '#080C18' : '#7C3AED');
    }

    if (themeBtn) {
      const isDark = safeTheme === 'dark';
      themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      const label = themeBtn.querySelector('.theme-label');
      if (label) label.textContent = isDark ? 'Light' : 'Dark';
    }

    if (persist) {
      try {
        if (window.localStorage) window.localStorage.setItem(THEME_KEY, safeTheme);
      } catch {
        // Storage disabled
      }
    }
  }

  applyTheme(getInitialTheme(), false);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  const yearEl = document.getElementById('yr');
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  renderRoute();
  onScroll();
})();
