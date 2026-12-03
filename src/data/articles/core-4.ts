import type { ToolArticle } from '../tools'

export const coreArticles4: Record<string, ToolArticle> = {
  'json-formatter': {
    title: 'Using a JSON formatter online to read, compact and compare data',
    paragraphs: [
      "A JSON formatter online is the quickest way to make a one-line API response readable. This one checks the input as you type, so there is no separate validate button to press. A green status line tells you whether the top level is an object, an array or a single value, and how many keys or items it holds. That count is a fast sanity check when a response looks shorter than expected.",
      "The Sort keys switch is worth knowing about. Two API responses can carry the same data with keys in a different order, and a line-by-line comparison then shows changes everywhere. Sort both copies here, paste them into the Text Diff Checker or the JSON Diff Checker, and only real differences remain. Sorting applies to nested objects too, while array order stays as it was, because order inside an array usually means something.",
      "Minify is useful when JSON has to fit on one line, for example in an environment variable, a curl command or a test fixture. Pick tabs or four spaces for format mode if your editor or style guide expects them. Two spaces is the common default for config files and documentation.",
      "Because the tool parses with the browser's own JSON.parse, two quirks of that parser carry over. Numbers larger than about nine quadrillion lose precision, so a 19-digit ID may come back with different final digits after formatting. If an object repeats a key, only the last value survives. Keep the original text when either case is possible, and treat long numeric IDs as strings in your own data where you can.",
      "Comments, trailing commas and single-quoted strings are rejected. That strictness matches what servers and most libraries accept, so a config file that passes here should also load in production.",
    ],
  },
  'json-to-csv': {
    title: 'Convert JSON to CSV online and know what each column means',
    paragraphs: [
      "When you convert JSON to CSV online, the main question is how the columns get decided. This converter reads every object in the array and builds the header row from all the keys it finds, in the order it first meets them. An object that lacks a key gets an empty cell in that column. Records with uneven fields still line up, and a key that appears only in the 500th record still gets its own column.",
      "Nested objects become dotted column names such as address.city, so a two-level structure fits in a flat sheet. Arrays are kept as JSON text inside a single cell. If you paste one object instead of an array, you get a header and a single row. A list of plain values such as numbers or strings produces one column named value.",
      "Spreadsheet apps treat a cell that starts with =, +, - or @ as a formula. Exported data from forms or user profiles sometimes contains text like that, and opening it can trigger a formula instead of showing the text. The converter adds a leading apostrophe to such text values so they display as written. Plain negative numbers are left alone.",
      "Pick semicolon if your spreadsheet uses a comma as the decimal separator, which is common in much of Europe. Tab-separated output pastes cleanly into most sheets, and pipe suits data that is full of commas and semicolons. Rows end with CRLF line breaks, the convention in the CSV specification.",
      "The output is plain text and carries no types. Dates, booleans and long numbers arrive as text, and the spreadsheet then guesses how to show them. Check ID and phone number columns after import, since a spreadsheet may drop leading zeros or switch long numbers to scientific notation.",
    ],
  },
  'base64-encoder-decoder': {
    title: 'Base64 encode and decode text with UTF-8 handled for you',
    paragraphs: [
      "A Base64 encoder turns text into a string made only of letters, digits, plus, slash and equals signs, which can travel through systems that mangle anything else. People reach for it to build HTTP Basic auth headers, read data embedded in config files, or inspect values inside tokens and email sources. The tool encodes your text as UTF-8 bytes first, so accented letters, Chinese characters and emoji decode back exactly.",
      "Expect the encoded result to be about a third larger than the input. Every three bytes become four characters, and padding with = fills out the last group. Text in non-Latin scripts grows more, since each character takes two to four bytes in UTF-8 before encoding even starts.",
      "The decoder is forgiving in useful ways. It ignores spaces and line breaks, which helps with Base64 copied from email or PEM blocks wrapped at 64 or 76 characters. It accepts the URL-safe alphabet with - and _ automatically, and it restores missing = padding. When the decoded bytes are not valid UTF-8 text, it says so instead of showing garbled characters. That usually means the data is binary, such as an image or a compressed blob.",
      "This page works on text. To turn a picture into a data URI, use the Image to Base64 tool, which reads the file directly. If you need to see the raw bytes as hex or binary, the Hex, Binary and ASCII converter shows them one by one.",
      "The swap button sends the output back as input and flips the direction. That makes a round trip check fast: encode, swap, and confirm that the original text comes back unchanged.",
    ],
  },
  'url-encoder-decoder': {
    title: 'URL encoder and decoder: when to use component or full URL mode',
    paragraphs: [
      "A URL encoder replaces characters that have a special job in web addresses with percent codes, so a space becomes %20 and an ampersand becomes %26. The two modes here map to the two functions every browser provides. Component mode uses encodeURIComponent and escapes everything except letters, digits and - _ . ! ~ * ' ( ). Full URL mode uses encodeURI and also leaves the characters that give a URL its structure, such as : / ? # & = and +.",
      "Use component mode for anything you are about to insert into a URL: a search term, a redirect target passed as a parameter, or a file name in a path. If a value contains & or = and you encode it in full mode, those characters stay raw and the server reads them as separators. Use full mode when you have a whole address that only needs spaces or non-ASCII characters fixed.",
      "Decoding has two quirks worth knowing. A plus sign is left as a plus. HTML forms send spaces as +, so form data needs those replaced with spaces before decoding, or the words run together. Full URL decoding also leaves escapes for structural characters such as %2F and %3F in place, because turning them back into / and ? would change the meaning of the address. Switch to component mode to decode those.",
      "Watch for double encoding. If you see %2520 in a link, the % of an existing %20 was encoded again. Decode once, check the result, and decode a second time only if it still contains percent codes that should not be there.",
      "Non-ASCII text is encoded as UTF-8 bytes, so one Hindi or Japanese character can become six or nine characters of percent codes.",
    ],
  },
  'uuid-generator': {
    title: 'Generate UUID v4 values for test data, keys and file names',
    paragraphs: [
      "A UUID generator gives you identifiers that you can create anywhere without asking a central database for the next number. This tool makes version 4 UUIDs, the random kind. In current browsers it calls crypto.randomUUID. Older browsers fall back to crypto.getRandomValues, with the version and variant bits set by hand. Either way, 122 of the 128 bits are random.",
      "You can tell a v4 UUID by its shape. It has 36 characters in groups of 8, 4, 4, 4 and 12 hexadecimal digits, the first digit of the third group is always 4, and the first digit of the fourth group is 8, 9, a or b. If a value claims to be v4 and breaks that pattern, it came from somewhere else.",
      "Typical uses include seeding a test database, naming uploaded files so they never clash, creating idempotency keys for API requests, and filling fixtures for unit tests. The download button saves the list as a text file with one UUID per line, which imports easily into a spreadsheet or a SQL script. Turning hyphens off gives the 32-character form some systems store.",
      "Random UUIDs have one known cost in databases. Used as the clustered primary key, they insert rows at random points in the index instead of at the end, which can slow writes on large tables. Time-ordered formats such as UUID v7 avoid that. This tool only produces v4, so choose another source if your schema needs ordering.",
      "A UUID identifies a record. It is not meant to act as a secret. For API keys or reset links, the Random Token Generator gives you more random bits in a compact form.",
    ],
  },
  'hash-generator': {
    title: 'Hash generator for SHA-256 and other SHA checksums',
    paragraphs: [
      "A hash generator turns any input into a fixed-length fingerprint. Change one byte and the SHA-256 value changes completely. This tool computes SHA-1, SHA-256, SHA-384 and SHA-512 together with the Web Crypto API, so you do not have to know in advance which algorithm a publisher used.",
      "The compare box helps with that. Paste a checksum from a download page and the tool tells you which of the four digests it matches, ignoring spaces and letter case. The length is a quick clue too: SHA-1 gives 40 hex characters, SHA-256 gives 64, SHA-384 gives 96 and SHA-512 gives 128. A 32-character checksum is probably MD5, which browsers do not provide.",
      "Text is converted to UTF-8 bytes before hashing, and every byte counts. A trailing newline, a Windows line ending or a non-breaking space produces a different digest from text that looks identical on screen. When a text hash does not match one made by a command-line tool, check whether the other side added a newline at the end. echo does this unless you use echo -n.",
      "File mode reads the whole file into memory and hashes it there. That suits documents, installers and archives of a few hundred megabytes on most laptops. Very large files can fail on a phone or an older machine. A desktop tool such as sha256sum or certutil handles multi-gigabyte images better.",
      "Plain SHA hashes are fast by design, which makes them a poor choice for storing passwords. Use bcrypt, scrypt or Argon2 in your application for that. If you need a keyed hash to sign a webhook or check a message, the HMAC Generator takes a secret key as well as the message.",
    ],
  },
  'css-minifier': {
    title: 'What this CSS minifier removes and what it leaves alone',
    paragraphs: [
      "A CSS minifier cuts the bytes a browser has to download by stripping characters that only help humans read the code. This one removes comments, collapses runs of whitespace into single spaces, and drops spaces around braces, semicolons, commas and the child and sibling combinators. It also deletes the space after a colon and the last semicolon before a closing brace, and tightens ! important to !important.",
      "Some spaces are kept on purpose. A space before a colon can be a descendant selector, as in nav :hover, so it stays. Spaces around + and - are left too, which keeps calc(100% - 2rem) valid, since calc needs them. Quoted strings and url() values are set aside before minifying and restored afterwards, so a font name with spaces or a data URI comes through unchanged.",
      "Every comment is removed, including /*! license */ blocks that some build tools keep. If a stylesheet came with a license notice, paste the notice back at the top of the minified file.",
      "This is a safe minifier that leaves values alone. It does not merge duplicate rules, shorten #ffffff to #fff, or drop zero units. Build tools such as Lightning CSS or cssnano do that and often save a few percent more. For a snippet in a CMS field, an inline style block, a bookmarklet or a quick look at how much a file could shrink, this is usually enough.",
      "The before and after sizes are raw byte counts. Your server probably gzip or Brotli compresses CSS, and compression already removes much of the repeated whitespace. The saving over the network is often smaller than the percentage shown here, though the parsed file is still smaller.",
    ],
  },
  'html-entity-encoder-decoder': {
    title: 'Encode HTML entities for code samples, attributes and old systems',
    paragraphs: [
      "An HTML entity encoder rewrites characters that HTML treats as markup so they display as text. This tool converts & to &amp;, < to &lt;, > to &gt;, double quotes to &quot; and apostrophes to &#39;. That set covers text placed between tags and inside quoted attribute values, which are the two places most people paste content.",
      "A common use is publishing code. Paste a snippet of HTML, encode it, and drop the result inside a pre or code block in a blog post or CMS that accepts raw HTML. The tags show up as text instead of being rendered. It also helps when a value going into an attribute contains quotes that would otherwise end the attribute early.",
      "The non-ASCII option turns every character above the basic ASCII range into a decimal numeric reference, so é becomes &#233; and an emoji becomes a single reference such as &#128512;. You rarely need this on a modern UTF-8 page. It helps with older systems, some email templates and databases that corrupt accented characters.",
      "Decoding understands named references such as &nbsp; and &copy;, decimal references and hex references like &#x2014;. It uses the browser's HTML parser in an isolated document. Any tags in the input come out as plain text, and nothing runs or appears on this page.",
      "Entity encoding is meant for HTML text. Inside a script block, a style block or a URL, other escaping rules apply. Use the JSON Escape tool for strings in JavaScript and the URL Encoder for links. Also check that a CMS is not encoding your text a second time, which shows up as &amp;amp; in the page source.",
    ],
  },
  'jwt-decoder': {
    title: 'Read a JSON Web Token with a JWT decoder before you debug auth',
    paragraphs: [
      "A JWT decoder shows what a token claims about a user and a session. It does not prove those claims are true. This tool splits the token at its two dots, decodes the header and payload from Base64URL, and shows them as formatted JSON. It never checks the signature, because that needs the issuer's secret or public key. Any token that decodes here could still be forged or tampered with.",
      "Decoding is most useful when a request fails with a 401 or 403. Look at exp first. The tool shows exp, iat and nbf as dates in your local time zone and marks whether the token has expired. That status comes from your device clock, so a computer set to the wrong time can report the wrong answer. Next, compare aud and iss with what your API expects, and check the scope or roles claim for the permission the endpoint needs.",
      "You can paste the full Authorization header value. A leading Bearer prefix is removed before decoding. The header's alg field tells you how the token was signed, for example HS256 for a shared secret or RS256 for a key pair. If the signature part is empty, the tool warns you. An unsigned token like that should never be accepted by a server.",
      "Only signed tokens with three parts are supported. Encrypted tokens (JWE) have five parts and cannot be read without the decryption key, so the tool reports a part count error.",
      "Once decoding shows what is wrong, fix and verify it in code with a maintained JWT library and the correct key. The decoded payload helps you find the problem but does not settle it.",
    ],
  },
  'color-converter': {
    title: 'Color converter for HEX, RGB and HSL values in CSS',
    paragraphs: [
      "A color converter is handy when a design file gives you HEX and your code wants HSL, or the other way round. Edit any field and the other two follow. Copy buttons give CSS-ready strings: uppercase HEX, rgb() with comma-separated channels and hsl() with percentages. All three work in every current browser.",
      "HSL values are rounded to whole numbers for hue, saturation and lightness. A HEX color converted to HSL and back can therefore land one step away from where it started, for example #0B7A5E returning as #0B795E. When an exact match matters, such as a brand color, copy the HEX or RGB value rather than rebuilding it from HSL.",
      "HSL is the format to use for building a palette by hand. Keep the hue fixed and change lightness to get lighter and darker shades of one color. Or keep lightness fixed and move the hue to get a set of colors that feel equally bright. Doing the same in RGB means changing three numbers at once.",
      "The preview shows the WCAG contrast ratio of white and black text on the chosen color. WCAG AA asks for at least 4.5:1 for normal body text and 3:1 for large text, roughly 24px, or about 19px when bold. If neither white nor black reaches 4.5:1, the color works better as a background accent than behind paragraphs.",
      "There are some limits. HEX input accepts 3 or 6 digits, so 8-digit HEX with alpha, named colors like rebeccapurple and CMYK print values are not supported. The color picker is the one built into your browser, so it looks different in Chrome, Firefox and Safari.",
    ],
  },
}
