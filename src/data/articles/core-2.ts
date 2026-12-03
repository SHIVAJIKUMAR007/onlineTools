import type { ToolArticle } from '../tools'

export const coreArticles2: Record<string, ToolArticle> = {
  'image-to-base64': {
    title: 'When to convert an image to Base64, and when a normal file is better',
    paragraphs: [
      "Converting an image to Base64 turns its bytes into plain text that can live inside a stylesheet, an HTML attribute or a JSON payload. The usual reason is to save a network request for a tiny asset: a 1 KB icon, a loading spinner or a placeholder that must appear before anything else downloads. For anything bigger, a separate image file is almost always the better choice.",
      "Caching is the main trade-off. A normal image file is downloaded once and reused from the browser cache on every page. An inlined image is part of the CSS or HTML around it, so it is downloaded again whenever that file changes, and it cannot be lazy-loaded on its own. A large data URI also delays the stylesheet that contains it, which can hold up the first paint of the page.",
      "Base64 is handy outside web pages too. Test fixtures, API mock responses and single-file HTML reports can carry images without extra files to keep track of. Email is less predictable: several popular mail clients refuse to display data URI images, so send a test message before you rely on one in a newsletter.",
      "This encoder reads the file with the browser's FileReader and labels the data URI with the type detected from the file's first bytes. That matters for SVG files, which some systems hand over with no type at all. Very long results are cut short in the on-screen box at 60,000 characters to keep the page responsive, but Copy and Download always use the full string.",
      "For SVG icons, a URL-encoded data URI is often shorter than a Base64 one because SVG is already text. This tool produces Base64 only, so if size is tight, run the file through an SVG optimizer first and compare.",
    ],
  },

  'svg-optimizer': {
    title: 'What an SVG optimizer removes, and the settings that can break your artwork',
    paragraphs: [
      "An SVG optimizer shrinks vector files by cleaning out markup that browsers never use. Files exported from design tools such as Illustrator, Inkscape or Figma often carry editor namespaces, layer names, empty groups, comments and coordinates written to six or more decimal places. This tool runs SVGO's default preset in your browser, and multipass mode repeats the cleanup until the file stops getting smaller.",
      "Most of the saving usually comes from number precision. A path with thousands of points written as 12.345678 instead of 12.346 adds up quickly. The precision slider defaults to 3 decimals. Small icons often survive at 1 or 2, while detailed illustrations and maps may need 4 or more before curves stop shifting. Watch the side by side preview when you lower it.",
      "The default preset also shortens or removes element IDs. That is fine for static artwork, but it can break an SVG whose IDs are targeted by your own CSS, JavaScript or SMIL animation. If an animated or scripted icon stops working after optimizing, keep the original for that file and optimize only static assets.",
      "Two switches change how the SVG sizes itself. Keeping the viewBox, which is on by default, lets the graphic scale cleanly. Removing width and height is useful when you want CSS to control the size in a responsive layout, but the file may then render at an unexpected size where no CSS applies. Pretty print adds line breaks and indentation, which makes the output easier to review in version control. It can make the file larger than the original, and the size panel will say so.",
      "The optimized file downloads with a .min.svg name, so it will not overwrite your editable source by accident.",
    ],
  },

  'image-converter': {
    title: 'Choosing an output format in a multi-format image converter',
    paragraphs: [
      "This image converter is the general option on the site. It reads JPG, PNG, WebP, AVIF, GIF and BMP files and writes JPG, PNG, WebP or AVIF, with WebP at quality 80 selected when you first open it. The dedicated tools such as PNG to JPG have narrower defaults for one job. Use this one when a folder holds a mix of formats, or when you need AVIF output.",
      "Pick the output by where the file is going. JPG opens everywhere and suits photos sent to people or older systems. PNG is lossless and keeps transparency, so it fits screenshots, diagrams and images you will edit again, at the cost of larger files. WebP is a good default for websites. AVIF usually gives the smallest file at a similar visual quality, but some older software still cannot open it.",
      "AVIF is encoded with a WebAssembly build of the format's codec. Browsers can display AVIF but rarely encode it themselves, so this is what makes AVIF output possible here. It is noticeably slower than the other formats, so convert a single large photo first to see how long a batch will take on your device.",
      "Some inputs lose features in conversion. An animated GIF becomes a still image of its first frame. Transparent areas are filled with a background color when you choose JPG, because JPG has no alpha channel. You can change the fill from white to match the page the image will sit on. Old BMP files, which are often huge and uncompressed, are a good case for PNG, since the pixels stay the same and the file shrinks.",
      "Converting does not add detail. A blurry or heavily compressed JPG will look the same, or slightly worse, in any other format.",
    ],
  },

  'image-metadata-viewer': {
    title: 'Using an EXIF viewer to check photos and image files',
    paragraphs: [
      "An EXIF viewer shows the information stored alongside the pixels in a photo: the camera or phone model, lens, exposure settings, the date it was taken and, if location was on, GPS coordinates. This viewer reads those fields with the exifr library in your browser and adds facts that do not depend on EXIF, such as pixel dimensions, aspect ratio, file size and a short color summary.",
      "The detected type is worth a look. It comes from the first bytes of the file, not from the name, so it catches a PNG that was renamed to .jpg or a WebP saved by a browser with the wrong extension. A mismatch like that explains many upload errors and odd behavior in image editors.",
      "The color section samples a copy of the image scaled to about 256 pixels on its long side, groups similar shades together and lists the most common ones. That is quick for any image size, and good enough for picking a matching background or checking whether a logo really has transparent areas. It is an approximation, not a precise palette extraction. Embedded color profiles and bit depth are not shown, because browsers do not expose them for most formats, and XMP data such as editing history or captions is not read.",
      "The clean copy button re-encodes the decoded pixels into a new file, which leaves EXIF and other metadata behind. JPG, PNG, WebP and AVIF files keep their format. HEIC, GIF and BMP files come back as PNG. JPG and WebP are re-compressed at quality 95, so expect a small quality change.",
      "An empty EXIF panel is common. Screenshots, most PNGs and images saved from social media or messaging apps usually arrive with the metadata already removed.",
    ],
  },

  'heic-to-jpg': {
    title: 'HEIC to JPG conversion on your computer: what changes in the file',
    paragraphs: [
      "A HEIC to JPG converter is the quick fix when an iPhone photo will not open on a Windows PC, in an older editor or in a web form that only takes JPG or PNG. HEIC stores the picture with HEVC compression inside a HEIF container, which keeps files small but is still not supported everywhere. JPG is understood by nearly every program.",
      "Here the conversion happens in two stages. A HEIC decoder library loads the first time you use the tool and turns each photo into raw pixels in memory. Those pixels are then encoded as JPG with the MozJPEG codec at quality 90 by default, or saved as lossless PNG if you plan to keep editing. Expect the JPG files to be larger than the HEIC originals, and PNG files much larger again.",
      "Metadata does not come across. Because the photo is rebuilt from pixels, the output has no EXIF data, which means no camera details, no GPS location and no original capture date. That is useful before you share a photo publicly. It is a problem if you are moving pictures into a library that sorts by date taken, so keep the HEIC files for your archive.",
      "Only one still image is converted from each file. Live Photos lose their motion, and HEIC files that hold several images, such as some bursts, give you the first one.",
      "If you convert often, two iPhone settings can save the step. Settings > Camera > Formats > Most Compatible makes the camera shoot JPG instead of HEIC. Settings > Photos > Transfer to Mac or PC > Automatic converts photos to a compatible format when you copy them over a cable.",
    ],
  },

  'background-remover': {
    title: 'Remove a background from an image with an AI model in your browser',
    paragraphs: [
      "To remove a background from an image, this tool runs a segmentation model that estimates, for every pixel, how likely it is to belong to the subject. That estimate becomes the alpha channel of a PNG, so soft edges such as hair can be partly transparent instead of cut with a hard line. Everything runs inside a Web Worker on your CPU through WebAssembly. GPU acceleration is not used.",
      "You choose between two models. Portraits uses MODNet, a 26 MB model trained on people and released under the Apache-2.0 licence. It is the faster option and works best on head-and-shoulders photos. Any subject uses RMBG-1.4 from BRIA AI, a 44 MB model stored at 8-bit precision, which handles products, animals and objects better. Each model is downloaded from Hugging Face the first time you pick it, then kept in your browser cache. Your photo is not part of that download request.",
      "Check the licence before using results commercially. RMBG-1.4 is free for non-commercial use only, and BRIA requires a licence for commercial work. MODNet output has no such restriction.",
      "Photos larger than 2048 pixels on the long side are scaled down before processing to keep memory use reasonable on phones and older laptops, and the cutout is delivered at that reduced size. If you need full resolution, crop closer to the subject first so fewer pixels are wasted on background.",
      "Results depend heavily on the photo. A subject with clear contrast against a plain backdrop gives the cleanest edge. Glass, smoke, fine hair against a busy scene and objects the same color as the wall behind them are where both models struggle. You can preview the cutout on a solid color before downloading, which shows halos that are easy to miss on a checkerboard.",
    ],
  },

  'pdf-merger': {
    title: 'Merge PDF files online and know what the combined file keeps',
    paragraphs: [
      "When you merge PDF files with this tool, the pdf-lib library opens each document and copies its pages, in your chosen order, into a brand new PDF. The pages are copied as they are, with their own text, fonts and images. Nothing is printed or re-rendered, so a 300-page contract merged with a two-page cover letter keeps its selectable, searchable text.",
      "Because the result is a new document, things that belong to the source files as a whole may not come along. Bookmarks and the outline panel, form fields, file attachments and document properties such as title and author are the usual losses. If one of the inputs relies on a clickable table of contents, check those links in the merged copy before you send it.",
      "The merged file is usually close to the combined size of the inputs, sometimes a little bigger. Each source keeps its own fonts and images, and identical resources shared between files are not combined. If the result is too large for an email or upload limit, the PDF Compressor on this site is the next step.",
      "Encrypted files are a common stumbling block. A PDF that needs a password to open cannot be read, so the tool flags it and leaves it out of the merge. Open it in a reader you trust, save an unlocked copy if you are allowed to, and add that copy instead. Damaged files are flagged the same way.",
      "Merging pairs well with the other page tools. Combine everything into one file first, then use the page remover to drop blank scans or the rotator to fix sideways pages, rather than repairing each source PDF separately.",
    ],
  },

  'pdf-splitter': {
    title: 'Split a PDF by page range, including reversed and reordered ranges',
    paragraphs: [
      "To split a PDF here, you type page numbers and ranges such as 1-3, 5, 8-10 and pick one of three modes. Separate files gives one PDF for each comma-separated item. One combined file puts every listed page into a single PDF. Every page writes each page to its own file. Pages are copied with pdf-lib, so their text and images are not converted to pictures.",
      "The range box has a few tricks that are easy to miss. A range can run backwards, so 5-3 gives pages 5, 4 and 3 in that order. In combined mode, pages follow the order you typed them, so 4, 1-3 moves page 4 to the front and 10-1 reverses a 10-page document. That makes the splitter a basic page reorderer too.",
      "Input is checked as you type. A range outside the document, or text that is not a page number, shows an error before anything is created, so a mistyped 1-30 in a 20-page file does not quietly give you a short file. The numbers are physical page positions starting at 1, which can differ from the numbers printed on the pages if the document has a cover or roman-numeral front matter.",
      "Output files are named after the original with the range added, such as report-pages-1-3.pdf. In every-page mode the numbers are zero-padded, giving page-001 and page-002, so the files sort correctly in a folder. A document with more than 100 pages gets a warning before it produces one file per page, and the ZIP download is the practical way to save them.",
      "Choose the splitter when you already know the page numbers. If you need to see the pages to decide, the page remover's thumbnails are quicker.",
    ],
  },

  'pdf-page-remover': {
    title: 'Delete pages from a PDF by picking them from thumbnails',
    paragraphs: [
      "This PDF page remover is built for the moment you know a page is unwanted when you see it, but you do not know its number. Each page is drawn as a thumbnail with its position underneath, and you click to cross out the ones to delete. It suits scanned documents in particular, where blank backs from duplex scanning, a stray cover sheet or a duplicated page are easier to spot visually than in a page count.",
      "For keeping only a few pages out of many, work the other way round. Press Select all to mark every page, then click the handful you want to keep. The counters show how many pages are being removed and how many remain, so you can check the total before exporting.",
      "Export stays disabled until at least one page is marked, and the tool will not let you remove every page, since a PDF needs at least one. The result downloads as a new file with -edited added to the name. Your original file is not changed.",
      "Kept pages are copied into a fresh document, and the deleted pages are not copied at all, so they are gone from the new file rather than hidden. Document-level extras may not survive that copy: bookmarks, form fields and properties such as title and author can be missing, and links that pointed to a removed page will no longer work.",
      "Removing a page is not redaction. Text you want hidden on a page you keep is still there, including anything covered by a black box drawn in another program. Use a dedicated redaction tool for that, and check the output in a second PDF reader before you share it.",
    ],
  },

  'pdf-page-rotator': {
    title: 'Rotate PDF pages permanently without re-rendering them',
    paragraphs: [
      "Most PDF readers have a rotate button, but it usually only turns your view of the document and the next person still opens it sideways. To rotate PDF pages for good, the change has to be saved in the file. This rotator does that by setting each page's rotation value, which is part of the PDF standard and is respected by browsers, Acrobat, phone viewers and printers.",
      "Since only that value changes, page content is never redrawn. Text stays selectable, scanned images keep their resolution and the file size barely moves. Rotation is stored as 0, 90, 180 or 270 degrees, so turning a page right four times returns it to where it started rather than piling up.",
      "The buttons apply to whatever you have selected, or to every page when nothing is selected. Use 180 degrees for scans that went through the feeder upside down. For a mixed document, such as a report with a few landscape tables, select just those pages and turn them together, then check the thumbnails before exporting.",
      "This tool edits the original document and saves it under a new name ending in -rotated. Unlike the splitter and the page remover, which copy pages into a new file, the rotator keeps bookmarks, links, form fields and document properties as they were.",
      "Rotation only works in quarter turns. A scan that is a few degrees crooked needs deskewing in scanning or image software, and content that was scanned sideways onto a portrait page cannot be fixed by changing its rotation. After a 90 degree turn, the page's width and height swap as well, which affects how it prints. Choose the matching orientation in the print dialog, or let the printer pick it automatically.",
    ],
  },
}
