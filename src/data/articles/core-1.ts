import type { ToolArticle } from '../tools'

export const coreArticles1: Record<string, ToolArticle> = {
  'image-compressor': {
    title: 'Compress images online and keep the format you started with',
    paragraphs: [
      'When you compress images online with this tool, each file comes back in its own format. A JPG stays a JPG, a PNG stays a PNG and a WebP stays a WebP, so nothing breaks in a CMS or an upload form that expects a particular file type. If you want to change formats as well, the converters on this site are a better fit.',
      'The three formats are handled differently. JPG files go through MozJPEG and WebP files through the libwebp encoder, both lossy, so the quality slider decides how much detail is traded for bytes. It starts at 75, which suits most photos on web pages. PNG files skip the slider entirely and go through OxiPNG, which repacks the compressed data without touching a single pixel. That is why a screenshot or logo saved as PNG often shrinks by a modest amount and a photo saved as PNG barely moves.',
      'Every image is decoded and drawn again before it is saved, so camera metadata such as EXIF dates, device names and GPS coordinates is not carried into the compressed copy. For photos you plan to post publicly, that is often welcome. If you need the metadata kept, hold on to the original file.',
      'When the re-encoded file comes out larger than what you dropped in, the tool keeps your original and labels it as already well optimized. This happens with JPGs that were exported at a low quality before. Compressing them again adds nothing.',
      'Compression does not change pixel dimensions. A 6000 pixel photo destined for an 800 pixel slot will save far more after a pass through the Image Resizer. Very large images, above roughly 120 megapixels, are refused because a browser tab can run out of memory decoding them.',
    ],
  },
  'image-resizer': {
    title: 'Resize an image online to exact pixels, a percentage or a preset',
    paragraphs: [
      'This tool lets you resize an image online to the exact width and height a platform asks for. The preset list covers sizes people look up constantly: a 1080 by 1080 Instagram post, a 1080 by 1920 story, a 1280 by 720 YouTube thumbnail, a 1200 by 630 link preview, a 1500 by 500 X header, an 820 by 312 Facebook cover, Full HD, a 512 pixel app icon and a 256 pixel avatar.',
      'Many of those presets have a different shape from your photo. With the ratio lock on, the tool keeps your proportions and adjusts the other side for you. Turn the lock off and type a new shape, and you get two choices. Stretch to fit squeezes the picture into the new box, which distorts faces and circles. Fill and crop scales the image until it covers the box and trims what hangs over the edges, which is usually what you want for a banner or a square post.',
      'Percentage mode runs from 1 to 400 percent. Going down is where the quality comes from: large reductions are done by halving the image several times before the final step, which avoids the jagged edges and shimmer a single big jump can cause in fine patterns like fabric or text. Going up is allowed, but the tool warns you, because enlarging spreads existing detail over more pixels.',
      'By default the output keeps the source format. GIF and BMP files are saved as PNG in that mode, and an animated GIF keeps only its first frame. You can pick JPG, PNG, WebP or AVIF yourself, with a quality slider for the lossy ones.',
      'The tool works on one image at a time and stops at 16,000 pixels per side or 100 megapixels, the point where browsers become unreliable at creating canvases.',
    ],
  },
  'png-to-jpg': {
    title: 'Convert PNG to JPG and choose what fills the transparent areas',
    paragraphs: [
      'To convert PNG to JPG cleanly, the main decision is the background color. JPG has no alpha channel, so every transparent or partly transparent pixel has to be painted onto something solid. This converter starts with white and gives you a color picker for anything else.',
      'Partial transparency is where people get caught out. A logo exported as PNG usually has soft, semi-transparent pixels along its edges so it blends with any page. When those pixels are flattened, they blend with the fill color you picked. If you convert onto white and later place the JPG on a dark website, a pale outline can appear around the shape. Pick the color of the place where the image will actually sit, or keep the PNG for that use.',
      'The JPG files are encoded with MozJPEG, which tends to produce smaller files than the encoders built into browsers at the same visual quality. The slider starts at 90, a safe level for screenshots with text and for photos you may edit again. Dropping toward 75 saves more space on photographs. Flat graphics with sharp lines and large areas of one color show ringing at low settings, and those images are often better left as PNG.',
      'Converting usually makes photos smaller and diagrams larger, and the summary under the file list shows which way it went for your batch, including a "Larger by" figure when the JPG copies grew.',
      'The converted files carry no metadata from the PNG, such as text chunks added by editing software. Add several PNG files at once and download them one by one or together as a ZIP.',
    ],
  },
  'jpg-to-png': {
    title: 'JPG to PNG conversion for editing, layering and app uploads',
    paragraphs: [
      'People convert JPG to PNG for practical reasons. An app only accepts PNG. A designer wants a file that will not degrade further each time it is saved. A photo is about to be marked up with arrows and labels, and those crisp edges look better in a lossless format. This converter handles a batch of JPG or JPEG files in one pass and starts as soon as they are added.',
      'Underneath, each JPG is decoded by the browser and written out with the browser\'s own PNG encoder. There is no quality slider because PNG keeps every pixel exactly. The JPEG compression artifacts that were already in the photo, such as blockiness in skies or noise around edges, are kept exactly too. Nothing in the conversion can tell which pixels were damaged.',
      'Expect much bigger files. A 2 MB phone photo can become 10 MB or more as PNG, because photographic noise is hard to pack losslessly. If the size matters, run the PNG files through the Image Compressor afterwards. It applies OxiPNG, which can shave off a share of the size without changing any pixels, a step this converter does not do on its own.',
      'The output has no transparency, since a JPG never had any. If you need the background removed, the Background Remover produces a PNG with a real alpha channel.',
      'One more side effect is useful to know: the PNG copies do not include the EXIF block from the camera, so dates, device details and location data are left behind. Phone orientation is applied to the pixels, so the PNG opens the right way up in software that ignores EXIF.',
    ],
  },
  'png-to-webp': {
    title: 'PNG to WebP converter with lossless and lossy modes',
    paragraphs: [
      'A PNG to WebP converter is most useful for web graphics that need transparency: product cutouts, logos, icons and UI illustrations. WebP keeps the alpha channel in both of its modes, so a cutout stays a cutout, and the file is usually smaller than the PNG it came from.',
      'The two modes suit different images. Lossy WebP, with the quality slider set to 85 by default, treats the picture much like a JPG would while still storing transparency separately. It gives large savings on photographic PNGs and on detailed cutouts. Lossless WebP, switched on with the toggle, stores every pixel exactly and is the safer choice for pixel art, charts with thin lines, and screenshots where you can spot any blur. Lossless files are smaller than most PNGs, though by a narrower margin.',
      'Each image is encoded with the libwebp library compiled to WebAssembly, the same codec family Google publishes, so results are consistent across browsers. If that module cannot load, the browser\'s own WebP encoder is used as a fallback, and the conversion fails with a message on the rare browser that cannot write WebP at all.',
      'The result list shows the original size, the WebP size and the change for every file. A PNG that was already squeezed hard by an optimizer can sometimes come out larger in lossless mode. When that happens, the summary says so plainly, and keeping the PNG is a reasonable call.',
      'Before replacing PNGs on a site, check where else the files go. Every current major browser shows WebP, but some email clients, older office software and print workflows still expect PNG or JPG.',
    ],
  },
  'jpg-to-webp': {
    title: 'Convert JPG to WebP to cut page weight from photos',
    paragraphs: [
      'If a page is heavy because of photographs, a quick way to lighten it is to convert JPG to WebP. For the same visual quality, WebP files are typically noticeably smaller, and image bytes are often the largest share of what a page downloads. This converter shows the before and after size of every photo so you can see the saving instead of guessing.',
      'The quality slider starts at 80, which works for most photographs viewed on screen. Faces, foliage and fine fabric are the places to check at lower settings, because that is where WebP first turns soft or smeary. A gradient sky can show banding before anything else does.',
      'There is also a lossless switch, inherited from the shared WebP encoder. For JPG sources it is rarely worth using. A lossless WebP stores the decoded JPG pixel for pixel, including its compression noise, and the result is often bigger than the JPG you started with. Lossy mode is what gives the savings.',
      'Keep in mind that a JPG has already been compressed once. Encoding it again as lossy WebP stacks a second round of loss on top of the first, so the cleaner the source, the better the output. If you still have the camera original or a high-quality export, convert that one.',
      'The WebP copies leave out the EXIF metadata, and phone orientation is baked into the pixels. Batches of many photos can be downloaded as a single ZIP. If you serve WebP on a site, keep the JPG versions available for email newsletters and older software that cannot open WebP.',
    ],
  },
  'webp-to-png': {
    title: 'Change WebP to PNG for software that will not open WebP',
    paragraphs: [
      'You may need to change WebP to PNG when an image saved from a web page will not open in an older photo editor, a slide deck, a print shop upload or a messaging app. PNG is read by almost everything, and like WebP it can store transparency, so it is the natural target when the image has a cutout or a see-through background.',
      'The conversion works by letting the browser decode the WebP and then writing the pixels out with its PNG encoder. Transparent areas come through untouched. What matters most is how the WebP was made. A lossless WebP becomes a PNG with exactly the same pixels. A lossy WebP becomes a PNG that faithfully preserves its existing artifacts, such as softness around text or slight blotching in flat colors, because PNG has no way to undo them.',
      'File sizes usually go up, sometimes by a lot for photographs, since PNG is less efficient than WebP at storing photographic detail. For graphics with flat colors the increase is smaller. If size becomes a problem, the Image Compressor can run OxiPNG over the PNG files to recover some space without touching pixels.',
      'Animated WebP files are converted as a still image of the first frame. If your source might be animated, such as a sticker or a reaction image saved from a chat app, open the preview and confirm the frame you get is the one you wanted.',
      'Several files can be converted together and downloaded in one ZIP. The PNG copies do not keep any metadata that was stored in the WebP container.',
    ],
  },
  'webp-to-jpg': {
    title: 'WebP to JPG conversion when you need the most compatible file',
    paragraphs: [
      'Choose WebP to JPG when the destination is fussy and the image is a photograph. Job portals, government forms, older content systems and some print services still accept only JPG or JPEG. A JPG file is also smaller than a PNG for the same photo, which matters when a form has an upload limit.',
      'The trade-off is transparency. WebP can store it and JPG cannot, so transparent pixels are filled with a background color during conversion. White is the default and the color picker accepts anything. For a product cutout, matching the background of the page or document it will sit on avoids a visible box around the object.',
      'The JPG is written by MozJPEG with the quality slider starting at 90. That is deliberately generous. Most WebP files on the web are already lossy, and each lossy save adds its own small errors, so starting high keeps a second generation of artifacts from becoming visible. You can lower it if the form has a strict size limit, and the file list shows the new size so you can stop at the right point.',
      'If the WebP is animated, only the first frame is used, which produces an ordinary still JPG. For lossless WebP graphics with text or sharp lines, the WebP to PNG converter keeps them crisper.',
      'The converted files have no EXIF metadata. You can convert a whole folder at once and download each JPG separately or the full set as a ZIP.',
    ],
  },
  'image-cropper': {
    title: 'Crop an image online with ratio presets and pixel inputs',
    paragraphs: [
      'This tool lets you crop an image online either by eye or by the numbers. Drag the frame and its handles to compose the shot, or type the X and Y position and the width and height when you need the same crop on several pictures. With the frame focused, the arrow keys nudge it one pixel at a time, or ten with Shift held down.',
      'The ratio presets are Free, Original, 1:1, 4:3, 3:2, 16:9 and the portrait versions 3:4, 2:3 and 9:16. Original locks the frame to the photo\'s own proportions, which is handy for trimming a distracting edge without changing the shape. 9:16 suits phone stories and vertical video covers, while 3:2 matches most camera sensors. Typing a width with a ratio locked fills in the height for you.',
      'If the photo is lying on its side, rotate it in 90 degree steps first. The frame then works on the turned image, so the numbers you type match what you see. Free rotation to straighten a tilted horizon is not part of this tool.',
      'The cropped region is copied pixel for pixel, with no resampling. Quality only changes at the export step. Keeping the original format re-encodes a JPG or WebP at the quality setting, which starts at 92. PNG output keeps the pixels exactly, and switching to WebP can make a crop smaller for the web.',
      'A crop removes pixels, so cutting a small area out of a phone photo leaves a small image. If you need a specific output size as well, crop to the right ratio here and then set the exact dimensions in the Image Resizer.',
    ],
  },
  'image-rotator': {
    title: 'Rotate and flip an image online in 90 degree steps',
    paragraphs: [
      'This page lets you rotate an image online or mirror it with a couple of clicks. The usual reasons are a phone photo that shows up sideways in an app that ignores orientation tags, a scanned document fed in upside down, or a selfie that needs flipping so text in the background reads the right way.',
      'Rotation is limited to 90, 180 and 270 degrees. At those angles the pixels move to new positions without being recalculated, so the picture stays as sharp as it was. Arbitrary angles, which need interpolation and leave empty corners, are outside what this tool does.',
      'The flip controls follow what you see on screen. After you turn an image sideways, the horizontal flip still mirrors it left to right in the preview, and the buttons swap their underlying axis for you. That avoids the common confusion where a flip appears to go the wrong way after a rotation.',
      'When the file is read, any EXIF orientation from the camera is applied first, and the downloaded copy has the rotation stored in the pixels themselves, with no orientation tag left behind. That is what makes the result display correctly in software that does not read EXIF.',
      'Saving still involves encoding. If you keep the original format, a JPG or WebP is written again at the quality setting, which starts at 92, so a very small amount of new compression is added. PNG output avoids that at the cost of a larger file. The preview is drawn from a scaled-down copy for speed, while the download is processed at the full original resolution.',
    ],
  },
}
