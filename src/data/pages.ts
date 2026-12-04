export interface DocSection {
  heading: string
  paragraphs?: string[]
  list?: string[]
  /** Clickable links shown after the paragraphs and list. */
  links?: { label: string; href: string }[]
}

export interface DocPage {
  path: string
  title: string
  seoTitle: string
  seoDescription: string
  lead: string
  updated?: string
  sections: DocSection[]
}

export const SITE_NAME = 'Stayput'
export const MODEL_HOST = 'huggingface.co'
export const ANALYTICS_HOSTS = 'www.gstatic.com and www.googletagmanager.com'
export const CONTACT_EMAIL = 'official.shivaji007@gmail.com'

/** The person who runs Stayput. Named on the About page and as the blog author. */
export const SITE_OWNER = {
  name: 'Shivaji Kumar',
  email: CONTACT_EMAIL,
  linkedin: 'https://www.linkedin.com/in/shivaji-kumar007/',
} as const

export const aboutPage: DocPage = {
  path: '/about',
  title: 'About Stayput',
  seoTitle: 'About Stayput: Private Browser-Based Tools',
  seoDescription:
    'Stayput is a collection of free online tools that run entirely in your browser. Learn how it works, what it is built with, and where its limits are.',
  lead: 'Stayput is a set of everyday file and text tools that run on your device. The name is the promise: your files stay put.',
  sections: [
    {
      heading: 'Who runs Stayput',
      paragraphs: [
        `Stayput is built and run by ${SITE_OWNER.name}. ${SITE_OWNER.name} writes the code for the tools and the guides on the blog, and handles questions, bug reports and corrections sent to the contact address.`,
        'If a tool gives a wrong result or a guide gets something wrong, an email is the quickest way to get it fixed.',
      ],
      links: [
        { label: `${SITE_OWNER.name} on LinkedIn`, href: SITE_OWNER.linkedin },
        { label: SITE_OWNER.email, href: `mailto:${SITE_OWNER.email}` },
      ],
    },
    {
      heading: 'Why it exists',
      paragraphs: [
        'Most online converters ask you to upload a file to a server, wait, then download the result. That means a contract, an ID scan or a family photo passes through a machine you know nothing about.',
        'Modern browsers can do the work themselves. Stayput uses that: images are decoded and encoded with Canvas and WebAssembly codecs, PDFs are edited with JavaScript libraries, and the background remover runs a neural network inside your tab.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'When you open a tool, your browser downloads the page and the code for that tool. When you drop in a file, the browser reads it into memory and the tool processes it there. The result is a Blob that you save to disk. No request carries your file anywhere.',
        'You can check this yourself. Open your browser developer tools, switch to the Network tab, and process a file. You will see requests for the page code and for Google Analytics, which counts page visits, but none that carries your file.',
      ],
    },
    {
      heading: 'What it is built with',
      list: [
        'React, Vite and TypeScript for the app',
        'MozJPEG, WebP, AVIF and OxiPNG codecs compiled to WebAssembly (Squoosh codecs via jSquash)',
        'pdf-lib to edit PDFs and PDF.js to render them',
        'SVGO for SVG optimization',
        'Transformers.js and ONNX Runtime Web for the background remover',
        'JSZip and FileSaver for downloads',
      ],
    },
    {
      heading: 'Limits worth knowing',
      list: [
        'Your device does the work, so very large files are limited by your memory. Phones hit limits sooner than laptops.',
        'The background remover downloads a model the first time you use it. After that it is cached by your browser.',
        'PDF compression in a browser is more limited than desktop tools. The tool explains what each mode does and does not do.',
        'AVIF encoding is slow because the format is expensive to compress.',
      ],
    },
  ],
}

export const privacyPage: DocPage = {
  path: '/privacy',
  title: 'Privacy Policy',
  seoTitle: 'Privacy Policy | Stayput',
  seoDescription:
    'Stayput processes your files locally in your browser. This policy states exactly what stays on your device and the few external resources the site downloads.',
  lead: 'Short version: your files and text never leave your device. This page lists the exceptions precisely.',
  updated: 'December 4, 2026',
  sections: [
    {
      heading: 'What stays on your device',
      paragraphs: [
        'Every tool on this site processes your input inside your browser. Files you choose, text you type or paste, and the results you download are not uploaded, transmitted or stored by us. We do not have a server that receives them.',
        'One exception depends on your browser. The Text to Speech tool hands your text to the speech voices built into your browser or operating system. Some voices, such as certain online voices in Chrome or Edge, may send that text to the browser vendor to produce audio. Choose a local voice for sensitive text.',
      ],
    },
    {
      heading: 'What the site downloads',
      paragraphs: ['Using the site means your browser downloads resources to run it:'],
      list: [
        'The site itself: HTML, CSS, JavaScript, WebAssembly codecs and fonts, served from the site\'s own host. Code for each tool loads only when you open that tool.',
        `AI models for the Background Remover. When you open that tool and process an image for the first time, your browser downloads model files from ${MODEL_HOST} (the Hugging Face model hub and its content delivery network). Your image is not part of that request. The files are cached in your browser so they are not downloaded again.`,
        `Google Analytics scripts, loaded on every page from ${ANALYTICS_HOSTS}. See "Analytics" below.`,
      ],
    },
    {
      heading: 'Analytics',
      paragraphs: [
        'We use Google Analytics for Firebase, a Google service, to count visits and see which pages and tools people open. It helps us decide what to fix and which tools to build next.',
        'For each visit it records the page address and title, the page you came from, your browser, device type, screen size and language, and an approximate location that Google works out from your IP address. It also records events such as page views and how long a page stays open, and, depending on our settings, scrolling and clicks on links to other sites. Words you type into the search box on the Tools page become part of the page address, so they are included. Google Analytics does not log or store IP addresses.',
        'It never receives the files you process or the text you type or paste into a tool. Those stay in your browser.',
        'Google Analytics sets first-party cookies named _ga and _ga_ followed by an ID, which tell one visit from another and can last up to two years. Google handles the data under its own privacy policy at https://policies.google.com/privacy.',
        'In the European Economic Area, the United Kingdom and Switzerland, analytics cookies are switched off by default using Google Consent Mode. Unless you agree through a consent message, Google Analytics sets no cookies there and sends only limited signals without a cookie or identifier.',
        'Anywhere, you can opt out with Google\'s browser add-on at https://tools.google.com/dlpage/gaoptout, by blocking cookies for this site in your browser settings, or with a content blocker. The tools keep working if you do.',
      ],
    },
    {
      heading: 'What we store in your browser',
      paragraphs: [
        'The tools themselves do not set cookies. Google Analytics and advertising partners set their own cookies, described in the "Analytics" and "Advertising and cookies" sections. The Background Remover stores downloaded model files in your browser Cache Storage so the next visit is faster. You can remove them any time by clearing site data in your browser settings. The Pomodoro Timer saves your chosen session lengths and auto-start setting in your browser local storage. The Online Notepad and the To-Do List save your notes and tasks in your browser local storage (under the keys stayput:notepad:v1 and stayput:todo:v1) so they are still there next time. That data stays on your device, is not encrypted, and is lost if you clear site data. We never receive it. The Emoji Picker keeps your last 24 used emoji in local storage under the key stayput-emoji-recent, and you can clear them with the Clear recent button.',
      ],
    },
    {
      heading: 'Advertising and cookies',
      paragraphs: [
        'Stayput may show ads from third-party advertising partners, such as Google AdSense, to cover running costs. These partners may use cookies, device identifiers or similar technologies to show ads and measure how they perform. This may include personalized ads based on your past visits to this and other websites.',
        'Ad providers collect this data under their own privacy policies. Google, as a third-party vendor, uses cookies to serve ads based on your visits to this and other sites. You can opt out of personalized advertising at https://adssettings.google.com, and learn more about how Google uses data from sites that use its services at https://policies.google.com/technologies/partner-sites.',
        'In the European Economic Area, the United Kingdom and Switzerland, ad cookies and personalized ads are switched off by default and are only used if you agree through a consent message, which you can decline. You can also block or delete cookies in your browser settings.',
        'Ads are separate from the tools. Ad providers do not receive your files or text, because those are processed in your browser and are never sent anywhere.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [`Questions about this policy can be sent to ${CONTACT_EMAIL}.`],
    },
    {
      heading: 'Server logs',
      paragraphs: [
        'Like any website, the host that serves this site may keep standard access logs such as IP address, requested page and time. Those logs record that a page was requested. They cannot contain your files or text because those never reach the server.',
      ],
    },
    {
      heading: 'Security notes',
      list: [
        'File types are checked by reading the first bytes of the file, not only the extension.',
        'File names are cleaned before they are displayed or used in a download.',
        'Malformed files produce an error message instead of crashing the page.',
        'The JWT decoder only decodes tokens. It does not verify signatures, so decoded content is not proof of authenticity.',
      ],
    },
    {
      heading: 'Changes',
      paragraphs: ['If we change what the site downloads or stores, we will update this page and its date.'],
    },
  ],
}

export const termsPage: DocPage = {
  path: '/terms',
  title: 'Terms of Service',
  seoTitle: 'Terms of Service | Stayput',
  seoDescription: 'The terms for using Stayput, a set of free browser-based file and text tools.',
  lead: 'These terms are written to be read. By using Stayput you agree to them.',
  updated: 'November 19, 2026',
  sections: [
    {
      heading: 'Using the tools',
      paragraphs: [
        'Stayput is free to use for personal and commercial work. You are responsible for the files you process and for having the right to process them.',
      ],
    },
    {
      heading: 'No warranty',
      paragraphs: [
        'The tools are provided as is. We test them, but results can vary between browsers and devices, and some files will not convert correctly. Keep your originals. Check important output before you rely on it.',
      ],
    },
    {
      heading: 'Limitation of liability',
      paragraphs: [
        'To the extent the law allows, we are not liable for loss of data, loss of profit or any other damage that comes from using the site. Because processing is local, you are also responsible for the security of your own device.',
      ],
    },
    {
      heading: 'Third-party components',
      paragraphs: [
        'Stayput includes open-source software under their own licenses, and downloads AI model files published by third parties. The Background Remover offers two models. MODNet is Apache-2.0 licensed. RMBG-1.4 from BRIA AI is licensed for non-commercial use, so check its license before using its output in a commercial project.',
      ],
    },
    {
      heading: 'Advertising and external links',
      paragraphs: [
        'Stayput may display third-party advertisements. We do not control ad content, and showing an ad is not an endorsement of the advertiser or its products. Any dealings you have with advertisers are between you and them. Please do not click ads automatically or in bulk, or use tools to generate ad impressions or clicks.',
        'The site may link to external websites. We are not responsible for their content or practices. See the Disclaimer for details.',
      ],
    },
    {
      heading: 'Acceptable use',
      paragraphs: ['Do not use the site to break the law, to attack others, or to try to disrupt the service.'],
    },
    {
      heading: 'Changes',
      paragraphs: ['We may update these terms. The date at the top shows when they last changed.'],
    },
    {
      heading: 'Contact',
      paragraphs: [`Questions about these terms can be sent to ${CONTACT_EMAIL}.`],
    },
  ],
}

export const disclaimerPage: DocPage = {
  path: '/disclaimer',
  title: 'Disclaimer',
  seoTitle: 'Disclaimer and Affiliate Disclosure | Stayput',
  seoDescription: 'Stayput disclaimer: general information only, no professional advice, third-party ads and affiliate link disclosure.',
  lead: 'Stayput provides free tools and general information. Please read how far you can rely on them.',
  updated: 'November 19, 2026',
  sections: [
    {
      heading: 'General information only',
      paragraphs: [
        'The tools and the guidance on this site are provided for general purposes. We try to keep them accurate and working, but we make no promise that results are complete, error-free or suitable for your particular need. Check important output before you rely on it, and keep your original files.',
      ],
    },
    {
      heading: 'Not professional advice',
      paragraphs: [
        'Nothing on Stayput is legal, financial, medical or other professional advice. Tools such as converters, formatters and checkers produce mechanical results. They are not a substitute for a qualified professional. If a document, contract or file matters, have it reviewed by someone qualified.',
      ],
    },
    {
      heading: 'Advertising',
      paragraphs: [
        'Stayput may show advertisements from third-party networks. We do not control which ads appear, and an ad is not a recommendation by us. See the Privacy Policy for how ad providers may use cookies.',
      ],
    },
    {
      heading: 'Affiliate disclosure',
      paragraphs: [
        'Some links on this site may be affiliate links. If you buy something through one, we may earn a commission at no extra cost to you. Affiliate relationships do not change how the tools work, and we only mention products we think are relevant. Affiliate links, if any, will be marked.',
      ],
    },
    {
      heading: 'External links',
      paragraphs: [
        'We may link to third-party sites for reference. We do not control or endorse their content and are not responsible for it or for any loss from using them.',
      ],
    },
    {
      heading: 'Third-party software and models',
      paragraphs: [
        'Stayput relies on open-source libraries and AI models published by others. These can make mistakes. For example, background removal may miss fine edges, hair or glass. Check the result before using it.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [`Questions about this disclaimer can be sent to ${CONTACT_EMAIL}.`],
    },
  ],
}

export const contactPage: DocPage = {
  path: '/contact',
  title: 'Contact Us',
  seoTitle: 'Contact Us | Stayput',
  seoDescription: 'Contact the Stayput developer for questions, bug reports, feature requests or business enquiries.',
  lead: 'Found a bug, want a tool added, or have a question? Send an email and a real person will read it.',
  sections: [
    {
      heading: 'Email',
      paragraphs: [CONTACT_EMAIL, 'We aim to reply within a few working days.'],
    },
    {
      heading: 'What to include in a bug report',
      list: [
        'The tool you used and what you expected to happen',
        'Your browser and device (for example Chrome on Windows, or Safari on iPhone)',
        'The file type and rough size. Please do not attach private files unless asked.',
      ],
    },
    {
      heading: 'Other enquiries',
      list: [
        'Feature requests and new tool ideas',
        'Advertising and partnership questions',
        'Privacy requests related to the Privacy Policy',
      ],
    },
  ],
}

export const docPages: DocPage[] = [aboutPage, privacyPage, termsPage, disclaimerPage, contactPage]

export const homeFaqs = [
  {
    q: 'Are my files really not uploaded?',
    a: 'Right. Tools run in your browser, so files are read into memory on your device and never sent to a server. Open your browser Network tab while you use a tool to confirm. You will see Google Analytics requests that count page visits and, for the Background Remover, an AI model download. Neither includes your files.',
  },
  {
    q: 'Does it work offline?',
    a: 'After a tool has loaded, most tools keep working without a connection because the processing code is already in your browser. The Background Remover also needs its model to have been downloaded once.',
  },
  {
    q: 'Is there a file size limit?',
    a: 'We do not set one. Your device memory does. Laptops handle large photos and PDFs well. Phones may struggle with very large files, and the tool will tell you when something is too big.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. There is no sign-up, no login and no usage cap.',
  },
  {
    q: 'Why are some tools slower than server-based sites?',
    a: 'Your device does the work. Modern phones and laptops are fast, but heavy jobs such as AVIF encoding or AI background removal take longer than they would on a large server.',
  },
  {
    q: 'How is it free?',
    a: 'Because the processing happens on your device, running the site costs very little. The site may show ads to cover costs, and the tools never see your files go anywhere.',
  },
]
