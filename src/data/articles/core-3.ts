import type { ToolArticle } from '../tools'

export const coreArticles3: Record<string, ToolArticle> = {
  'pdf-to-images': {
    title: 'Convert PDF to JPG or PNG: what happens to each page',
    paragraphs: [
      "When you convert a PDF to JPG or PNG here, PDF.js draws each selected page onto a canvas in your browser, and the browser then encodes that canvas as an image file. The page is painted on a white background first, so transparent areas in the PDF come out white in both formats.",
      "The DPI setting decides the pixel size. A PDF measures pages in points, 72 to the inch, so an A4 page becomes roughly 1240 by 1754 pixels at 150 DPI and 2480 by 3508 pixels at 300 DPI. Doubling the DPI makes four times as many pixels, which is why files and memory use grow so quickly at the top setting. The tool refuses any page that would exceed 16,000 pixels on a side or 120 megapixels in total, and tells you to pick a lower resolution instead of returning a blank image.",
      "Use the page box to export only what you need, for example '1-3, 8' for a cover, the first spread and an appendix figure. Files are named after the PDF with a zero-padded page number, such as report-page-03.png, so they stay in order when you sort a folder. With more than one page you also get a single ZIP download.",
      "This converter is the right choice when the next step needs a picture: a slide, a social post, a thumbnail or a website preview. If you only want fewer pages in a document, the PDF Splitter keeps text selectable and is usually smaller. Every exported image is flat, so the text in it cannot be searched or copied unless you run OCR elsewhere.",
      "For pages with small type or line drawings, PNG at 150 or 200 DPI keeps edges sharp. JPG suits scanned photos and colourful brochures, where a quality around 85 to 90 keeps files light without visible blocks around letters.",
    ],
  },

  'images-to-pdf': {
    title: 'JPG to PDF and PNG to PDF: how your images become pages',
    paragraphs: [
      "This JPG to PDF converter builds the document with pdf-lib in your browser, one page per image, in the order shown in the list. It accepts JPG, PNG and WebP, and what happens to each file depends on its format.",
      "A JPG is copied into the PDF as it is, so the PDF ends up close to the combined size of your photos and no extra compression is added. The one exception is a phone photo with an EXIF rotation tag. PDF files ignore that tag, so the tool redraws those photos once at JPEG quality 92 to make them appear upright. PNG files are embedded without loss. WebP has no direct place in a PDF, so it is converted to PNG first, which can make the PDF larger than the WebP you started with.",
      "On A4, US Letter, US Legal or A5 pages, each image is scaled to fit inside the margins and centred, keeping its proportions. Nothing is cropped. Small images are scaled up to fill the page, so a 600 pixel screenshot printed on A4 will look soft. 'Fit to each image' instead makes every page the size of its picture, counting one pixel as one point. A 3000 pixel wide photo then produces a page about 106 cm across, which looks fine on screen but can surprise a printer.",
      "If the PDF is too big to email, shrink the photos first with the Image Resizer or Image Compressor and then add them here. That gives you control over quality, while the PDF Compressor can only rasterize the finished file again.",
      "Use this tool when you are starting from pictures, such as phone scans of receipts or a set of slides saved as images. If your pages are already PDFs, the PDF Merger joins them without turning anything into images.",
    ],
  },

  'pdf-metadata-viewer': {
    title: 'Check PDF properties and metadata before you send a file',
    paragraphs: [
      "A PDF metadata viewer shows the details a document carries about itself, which are easy to forget about. Word processors often fill the author field with the name on your computer account, and the title can still hold the name of an old template. Checking PDF properties before you send a contract, a CV or a report tells you what the recipient will see under File, Properties.",
      "The fields come from the document's Info dictionary, read with pdf-lib without changing anything. Creator is the program that made the original, such as Word or InDesign. Producer is the software that wrote the PDF, which may be a printer driver or a converter. Created and modified dates are shown in your own time zone, and page sizes are listed in millimetres, or as a count when there are more than three different sizes.",
      "The PDF version comes from the first bytes of the file. A document can declare a newer version further inside, so now and then the number shown is older than the features the file really uses. Treat it as a hint about compatibility.",
      "The clean copy blanks the title, author, subject, keywords, creator and producer, and removes the XMP metadata stream that many apps add alongside them. The creation and modification dates are kept. Anything in the pages themselves, such as headers, comments, form values or attached files, is left as it was, so read the document too.",
      "Encrypted files can still show most of their properties, but the clean copy button is disabled for them because the pages cannot be rewritten without the password. For photos, the Image Metadata Viewer does the same job with EXIF data.",
    ],
  },

  'pdf-compressor': {
    title: 'Compress a PDF in your browser: cleanup mode or rasterize mode',
    paragraphs: [
      "This PDF compressor runs in the browser, which limits what it can change. Desktop tools such as Acrobat or Ghostscript can recompress the photos inside a PDF while keeping its text live. A browser library cannot do that reliably, so the tool gives you two modes with very different results, and you need to pick the right one.",
      "Lossless cleanup blanks the standard metadata fields, removes the XMP metadata stream and saves the file again with object streams, which packs many small internal objects into compressed blocks. It does not touch images or fonts. Files from older software or many rounds of editing can shrink a little. Files exported by modern apps often stay the same size, and the tool tells you so instead of offering a download.",
      "Rasterize renders every page with PDF.js at 72, 100, 150 or 200 DPI, saves it as a JPEG at the quality you set between 20 and 95, and builds a new PDF from those pictures at the original page size. The defaults are 150 DPI and quality 70. It works best on scans and image-heavy brochures, where the page was a photo to begin with. The new file has no text layer, links, form fields or bookmarks, and fine vector drawings turn into pixels.",
      "A text-heavy report saved from Word is a poor match for rasterizing. Its text is stored as tiny vector instructions, and a full-page image of the same page is often bigger. If the result comes out larger, the tool says so and does not offer the file.",
      "Two other things can help. Removing pages you do not need with the PDF Page Remover is lossless. If you still have the original photos, compressing them before you build the PDF gives better quality per byte than rasterizing the finished document. Password-protected PDFs cannot be opened here.",
    ],
  },

  'word-counter': {
    title: 'Word counter online: the counting rules behind each number',
    paragraphs: [
      "A word counter online looks simple until two tools give different totals for the same essay. The difference usually comes from the rules, so here is how this one counts.",
      "A word is any run of characters between spaces, tabs or line breaks. That makes 'e-mail', 'and/or' and '2026' one word each. A spaced dash between two words counts as a word of its own, while a dash typed with no spaces joins its neighbours into one. Microsoft Word and Google Docs treat some of these cases differently, so a total can be off by a few words on a long document.",
      "Characters are counted as Unicode code points. An accented letter typed as one character counts once, but some emoji are built from several code points joined together, so a single family emoji can add more than one. If a platform has a strict limit, test the final text in its own box.",
      "Sentences end at a full stop, question mark, exclamation mark or ellipsis followed by a space or the end of the text. Abbreviations like 'Dr. Lee' or 'e.g. this' therefore add an extra sentence, while decimals such as 3.5 do not. Paragraphs are blocks separated by a blank line. A single line break starts a new line, which shows up in the Lines count, but not a new paragraph.",
      "Reading time uses 238 words per minute, a figure from research on silent reading of English non-fiction. Speaking time uses 150, a common pace for talks and voice-over scripts. Both are averages for adults. Dense technical writing and slides with pauses take longer, so add a margin when you plan a talk or a timed reading.",
    ],
  },

  'case-converter': {
    title: 'Case converter for headings and code: Title Case to snake_case',
    paragraphs: [
      "This case converter handles two jobs that look alike but work differently. The writing styles (UPPERCASE, lowercase, Title Case and Sentence case) change letters in place and leave spaces and punctuation alone. The programming styles (camelCase, PascalCase, snake_case, kebab-case and CONSTANT_CASE) break the text into words and join them again with a new separator, dropping everything else.",
      "Word breaks for the programming styles come from three signals: characters that are not letters or digits, a lowercase letter or digit followed by a capital, and the end of a run of capitals. So 'XMLHttpRequest' becomes xml_http_request and 'order2Total' becomes order2-total. Apostrophes count as separators too, so \"don't stop\" becomes don_t_stop. Delete apostrophes before converting if that matters.",
      "Title Case lowercases the text before capitalising, which fixes shouting headings but also flattens brand names and acronyms. 'NASA' comes out as 'Nasa' and 'iPhone' as 'Iphone'. Short words such as a, of, the, vs and via stay lowercase, except at the very start, after a colon or sentence break, and at the start of a line. That suits most blog and news headings. House styles like AP or Chicago have extra rules, so check a headline that will be printed.",
      "Sentence case capitalises the first letter of the text, each line and each new sentence, and lowercases the rest. Names and places get lowercased with everything else, so read the result before you paste it into a document.",
      "Conversions use the browser's standard Unicode rules, so accented Latin, Greek and Cyrillic letters change case correctly. Language-specific rules are not applied. Turkish dotted and dotless i, for example, follow the general rules and may need fixing by hand.",
    ],
  },

  'remove-duplicate-lines': {
    title: 'Remove duplicate lines from a list and keep the first copy',
    paragraphs: [
      "To remove duplicate lines, the tool reads your text one line at a time and keeps a line only if it has not seen the same line before. It is a quick fix for mailing lists that were pasted together twice, keyword lists from several sources, repeated log messages and tags copied from many pages.",
      "Matching is exact. With trimming on, which is the default, spaces at the start and end of a line are ignored, and the trimmed line is what goes into the result, so indentation disappears. Turn trimming off for code or outlines where the leading spaces carry meaning. With case sensitivity off, 'Paris' and 'paris' count as the same entry, and the spelling that appeared first is the one you keep.",
      "Some near-duplicates still slip through. Two spaces in the middle of a line, a trailing full stop or a different kind of apostrophe make lines look identical to you but different to the tool. An accented letter can also be stored in two different ways that look the same on screen. Run the list through Remove Extra Spaces first if it came from a spreadsheet or a PDF.",
      "Each line is compared as a whole, so a CSV row only counts as a duplicate when every field matches. To dedupe on one column, copy just that column in. The Removed figure includes blank lines dropped by the empty-lines option, so it can be higher than the number of real repeats.",
      "Your original order is kept, which matters for ranked lists and step-by-step notes. If you want the result alphabetical, pass it through Sort Lines afterwards. If you need to see what changed, paste the before and after into the Text Diff Checker.",
    ],
  },

  'text-diff-checker': {
    title: 'Text diff checker: how the side-by-side comparison is built',
    paragraphs: [
      "A text diff checker answers one question: what changed between two versions? This one uses the open-source jsdiff library in two passes. It first lines up the two texts line by line and marks each line as unchanged, added or removed. Where a removed line sits next to an added one, the pair is shown side by side as a changed line and compared again inside, so you can see the exact words that moved.",
      "The Highlight setting controls that second pass. Words is the default and suits contracts, essays and emails. Characters is better for product codes, version numbers, URLs and other strings where one changed letter matters. Lines skips the inner comparison and shows whole lines only, which is easier to scan when large blocks were rewritten.",
      "Turning on Ignore whitespace makes the line matching skip spaces at the start and end of each line. Use it when one version was re-indented or copied from an email that added trailing spaces. Leave it off for Python, YAML and other formats where indentation changes the meaning.",
      "A few patterns are easier to read once you know them. A moved paragraph appears as a removal in one place and an addition in another, because the tool does not track moves. Text pasted from a word processor often has one line per paragraph, so a single edited sentence marks the whole paragraph as changed, and the word highlights point to the real edit. For JSON, format both sides with the JSON Formatter first so that spacing differences do not hide the real changes.",
      "The counts above the table show how many lines were added, removed and changed. They tell you how big the edit is, but you still have to read the changes to know whether they are correct.",
    ],
  },

  'lorem-ipsum-generator': {
    title: 'Lorem ipsum generator: how the placeholder text is put together',
    paragraphs: [
      "Lorem ipsum is dummy text built from a scrambled passage of Cicero's De finibus bonorum et malorum, written in 45 BC. Printers and designers have used it since at least the 1960s, when Letraset transfer sheets made it common, because it looks like ordinary prose while saying nothing, so reviewers look at the layout instead of reading the words.",
      "This lorem ipsum generator picks words at random from a fixed list taken from that passage. Each sentence has 8 to 17 words, and longer ones get a comma after the fifth, sixth or seventh word, so the text has some of the rhythm of real writing. A paragraph holds 4 to 7 sentences. You can ask for up to 50 paragraphs, 200 sentences or 2,000 words at a time. With the classic option on, the first sentence opens with 'Lorem ipsum dolor sit amet', which most designers recognise straight away as placeholder copy.",
      "Words mode is useful for short fields: a button label, a product name, or a card title you want to test at 3, 8 and 15 words to see where it wraps. Paragraphs suit article bodies and email templates. Sentences fill captions and testimonial blocks.",
      "Latin filler has limits. Its word lengths and letter mix differ from English, and even more from German, which runs long, or Chinese, which needs no spaces. If a layout will be translated, test it with real sample copy in each language too. Lorem ipsum also says nothing about right-to-left scripts.",
      "Before a site goes live, search the build for 'lorem' and 'ipsum'. Placeholder text left on a page makes it look unfinished to visitors, and a screen reader will read the Latin aloud to anyone who relies on one.",
    ],
  },

  'text-reverser': {
    title: 'Reverse text online: letters, word order and line order',
    paragraphs: [
      "People reverse text online for more reasons than you might expect: checking a palindrome, flipping a log file so the oldest entry comes first, making a word puzzle, or undoing a list that was sorted the wrong way round. Each of those needs a different kind of reversal, which is why the tool offers three modes.",
      "Character mode reverses what you see as letters, not the raw bytes behind them. It uses the browser's Intl.Segmenter to group characters, so a flag emoji, a family emoji or an e followed by a combining accent stays in one piece. Most current browsers support it. Very old browsers fall back to code points, where some emoji can split into odd symbols.",
      "Word order mode works line by line. It splits each line on spaces and tabs, reverses the words, and joins them with single spaces, so double spaces and tabs are collapsed. Punctuation stays attached to its word, which is why 'Hello, world!' turns into 'world! Hello,'. Tidy the commas afterwards if the result is meant to be read.",
      "Line order mode leaves every line untouched and flips their order. Blank lines move with the rest, and a newline at the end of your text becomes an empty first line in the result. If you reverse a CSV this way, the header row ends up at the bottom, so move it back before you open the file in a spreadsheet.",
      "Reversed characters are not mirror or upside-down text. Those effects need different Unicode symbols. Arabic and Hebrew can also look surprising after a character reverse, because the browser already displays those scripts from right to left. To test whether a phrase reads the same both ways while ignoring spaces and punctuation, the Palindrome Checker does that directly.",
    ],
  },
}
