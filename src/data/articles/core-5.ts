import type { ToolArticle } from '../tools'

export const coreArticles5: Record<string, ToolArticle> = {
  'password-generator': {
    title: 'What makes a random password generator trustworthy',
    paragraphs: [
      "A random password generator is only as good as its source of randomness. This one picks every character with crypto.getRandomValues, the cryptographic generator built into your browser. Math.random, the everyday alternative, is too predictable for this job. Each pick also uses rejection sampling: any random number that would make some characters slightly more likely than others is thrown away and drawn again, so every character in the pool has the same chance.",
      "The generator guarantees at least one character from each group you switch on. With lowercase, uppercase, numbers and symbols all enabled, the result always contains one of each. The remaining positions are filled from the combined pool, and then the whole string is shuffled so the guaranteed characters don't sit at the start. That saves a retry on sign-up forms that reject a password without a digit or a symbol. The symbol set is !@#$%^&*()-_=+[]{};:,.?/ and leaves out quotes, backslashes and spaces, which some systems handle badly.",
      "The strength label comes from a simple formula: length multiplied by the base-2 logarithm of the pool size. With all four groups the pool holds 86 characters, so each one adds about 6.4 bits, and a 16-character password lands near 103 bits. The figure only describes passwords made randomly like these. Turning on the look-alike filter removes O, o, 0, I, l and 1, which shrinks the pool to 80, so add a character if you want the same strength.",
      "Some situations call for a different tool. If you have to type the password on a TV remote or read it out over the phone, the Passphrase Generator gives you words that are easier to enter. For API keys or IDs that allow only letters and digits, the Random String Generator fits better. You can make up to 20 passwords at once when setting up several accounts. Give each account its own, and paste them into a password manager instead of a notes file.",
    ],
  },

  'regex-tester': {
    title: 'Debug JavaScript patterns in a regex tester before they reach your code',
    paragraphs: [
      "A regex tester shows what a pattern matches on real input, which is often a little different from what you had in mind. Paste a sample of the text your code will see, type the regular expression, and every hit is highlighted. The tester compiles your pattern with the browser's own RegExp object, so what you see here is what you get in JavaScript, TypeScript or Node running on a current engine.",
      "Matching always runs globally, so you see every hit whether or not g is switched on. The g switch mainly changes the flag string shown beside the pattern, which is handy to copy into your code. The other flags change the results: i ignores case, m makes ^ and $ match at every line, s lets the dot cross line breaks, and u turns on Unicode mode. You need u for property escapes such as \\p{L} and for treating an emoji as one character.",
      "The table is where most bugs show up. Each row has the match, its starting index, and every capture group as $1, $2 and so on, followed by named groups. A group that took no part in a match reads undefined, which explains a lot when an alternation like (cat)|(dog) seems to fill the wrong slot. Zero-length matches, such as a lookahead on its own, appear as 'empty' rows even though nothing is highlighted. The list stops at 1,000 matches.",
      "Patterns written for PCRE, Python or .NET may need small changes. Possessive quantifiers and atomic groups are not part of JavaScript, and inline modifiers like (?i) are missing from many browsers. Matching runs on the page itself, so a pattern with nested repetition that backtracks badly can freeze the tab until it finishes. Once the pattern behaves, take it to the Find and Replace tool to apply it with $1-style substitutions.",
    ],
  },

  'unix-timestamp-converter': {
    title: 'Reading epoch values with a Unix timestamp converter',
    paragraphs: [
      "A Unix timestamp converter answers a question that comes up in logs, databases and API responses: which moment does this number stand for? Epoch time counts seconds from midnight UTC on 1 January 1970. Systems like it because one integer sorts, compares and subtracts easily, without time zones getting in the way. People find it harder. Few of us can see 1700000000 and know it means 14 November 2023 at 22:13:20 UTC.",
      "Most confusion comes from the unit. JavaScript's Date.now() and Java's System.currentTimeMillis() return milliseconds, while the shell command date +%s and PHP's time() return seconds. Auto mode reads anything with 12 or more digits as milliseconds. That rule works for any recent date, but a millisecond value from before March 1973 has only 11 digits and would be read as seconds, so switch the unit by hand for very old values. Microsecond timestamps, with 16 digits, are not a supported unit. Divide them by 1,000 first, or the result lands tens of thousands of years in the future.",
      "The date-to-timestamp side reads the date picker in your device's time zone. If you need the epoch value for a time given in UTC, check the UTC line under the result and adjust the picker until it shows the time you want. Seconds are rounded down, so any fraction of a second is dropped.",
      "A few limits are worth knowing. Unix time ignores leap seconds, and so does this tool. The relative label treats a month as 30 days and a year as 365, so read it as a rough guide. JavaScript dates reach far past 19 January 2038, the point where signed 32-bit second counters overflow. A database column or embedded system storing 32-bit values can still break on that date. To convert a whole column of values at once, use the Bulk Timestamp Converter.",
    ],
  },

  'hex-binary-ascii-converter': {
    title: 'Convert text to hex and binary byte by byte',
    paragraphs: [
      "A text to hex or text to binary converter shows the bytes a computer actually stores for a piece of text. This one encodes your input as UTF-8 first, then writes each byte in the base you choose: two hex digits, eight binary digits, a decimal number from 0 to 255, or three octal digits. The word Hi becomes 48 69 in hex and 01001000 01101001 in binary.",
      "UTF-8 is why the output can be longer than you expect. The original ASCII table covers 128 characters, and for those the decimal output matches any ASCII chart: A is 65 and a space is 32. Characters outside that range take two to four bytes, and each byte gets its own value. The letter é is C3 A9, the rupee sign is E2 82 B9, and most emoji take four bytes. That gap between characters and bytes is what trips up database columns and protocols with byte limits.",
      "Decoding accepts bytes separated by spaces, commas or semicolons. Unbroken hex or binary is split into pairs or groups of eight for you, and a leading 0x is ignored. Decimal and octal values need separators. Every value has to fit in one byte, so anything above 255 is rejected. The bytes together must also form valid UTF-8, which means a truncated sequence or a stray byte gives a clear error rather than garbled text. If you copy from a hex editor, delete the offset column on the left before pasting.",
      "This is a good way to hunt down encoding bugs. Text showing Ã© where é should be is UTF-8 read as Latin-1, and the hex makes that visible. Invisible characters show up too: a non-breaking space is C2 A0, a zero-width space is E2 80 8B, and a byte order mark is EF BB BF. To convert a single number between bases, such as 255 to FF, use the Number Base Converter. To pack bytes into a shorter text form, use Base64.",
    ],
  },

  'sort-lines': {
    title: 'Sort lines online by text, number or length, and what each order does',
    paragraphs: [
      "To sort lines online you paste a list, choose an order and copy the result. The way lines are compared decides whether that result looks right. The A to Z order uses your browser's language-aware comparison, which ignores case and accents by default, so Émile sorts beside Emile instead of after Zoe. Turn on case sensitive and it switches to raw character codes. Every capital letter then comes before every lowercase one, so Zebra lands above apple, and accented letters move after z.",
      "Plain alphabetical order puts Item 10 before Item 9, because it compares the character 1 with 9. The numeric orders fix that by reading the first number on each line, including negatives and decimals, and sorting by its value. Lines without a number go to the end in alphabetical order. A comma inside a number stops the reading early, so 1,200 is treated as 1. Remove thousands separators first. ISO dates such as 2024-03-05 sort only by year in numeric mode. Use A to Z for them, which works because every part of the date has a fixed width.",
      "Sorting by length puts the shortest line first and breaks ties alphabetically, which helps you spot a truncated entry or an unusually long URL in a list. Reverse flips the current order without comparing anything, useful for log lines you want newest first. Shuffle mixes the lines for things like quiz questions or a speaking order.",
      "Sorting keeps everything else as it is, duplicates and stray spaces included. A line that begins with a space or tab can end up at the top and look out of place. If the list came from a spreadsheet or PDF, run it through Remove Extra Spaces first, then sort, and use Remove Duplicate Lines when each item should appear only once.",
    ],
  },

  'find-and-replace': {
    title: 'Find and replace text online with regex groups and whole words',
    paragraphs: [
      "A find and replace text tool is worth opening when an edit is too repetitive to do by hand and too small to justify a script. Renaming a product across a page of copy, deleting a tracking parameter from fifty URLs or switching a date format are typical jobs. Every match is replaced at once and the counter shows how many changes were made, so you can tell straight away whether you hit 3 lines or 300.",
      "In plain mode, characters like the dot, question mark and brackets are matched literally, and a dollar sign in the replacement stays a dollar sign, so editing prices such as $10 is safe. Switch on regular expressions and the replacement understands $1, $2 for numbered groups, $& for the whole match and $<name> for named groups. For example, the pattern (\\w+), (\\w+) with the replacement $2 $1 turns Smith, Jane into Jane Smith.",
      "Two details catch people out. Patterns run without the multiline flag, so ^ and $ mean the start and end of the whole text, and a dot does not cross line breaks. Whole word mode wraps your search in \\b boundaries, and those count only English letters, digits and underscores as word characters. Searching for cat leaves category alone. An accented letter counts as a boundary, though, so a whole-word search for caf still matches inside café.",
      "Matching ignores case until you turn on Match case. If the counter shows zero with Match case on, the capitalisation in your text probably differs from the search. For a complex pattern, build it in the Regex Tester first, where each match and group is listed, then bring it here to make the change. Paste the result somewhere new, and keep the original until you have read through the output.",
    ],
  },

  'text-to-slug': {
    title: 'What a slug generator does to your title, step by step',
    paragraphs: [
      "A slug generator turns a page title into the short, readable part of a URL after the domain, such as /best-resume-tips. This one runs the same fixed steps every time, so a given title always produces the same slug. First it splits accented letters into a base letter plus a mark and drops the mark, so é becomes e and ñ becomes n. A few letters that do not split that way are mapped directly: ß becomes ss, æ becomes ae, ø becomes o and đ becomes d.",
      "Next, an ampersand is spelled out, so Salt & Pepper becomes salt-and-pepper. The text is lowercased, and any run of characters outside a to z and 0 to 9 collapses into one separator. Apostrophes count as separators, so Don't Panic comes out as don-t-panic. Delete the apostrophe before converting if you want dont-panic. Separators at the start and end are trimmed.",
      "The maximum length option cuts the slug at your limit and then steps back to the last separator, as long as that separator falls past the halfway point. If it does not, the cut lands mid-word, which happens when the first word is very long. The tool keeps short words such as the, a and of, and keeps numbers, so remove those yourself if you want a tighter slug. Leaving a year out of the slug helps if you plan to update the page later.",
      "Use the URL Encoder when you need to keep every character, since it percent-encodes é as %C3%A9 and suits query strings more than readable paths. Titles in scripts such as Hindi, Arabic or Japanese produce an empty slug here, because only Latin letters and digits survive. Changing the slug of a page that is already published breaks old links, so set up a redirect from the old address when you do.",
    ],
  },

  'remove-extra-spaces': {
    title: 'Remove extra spaces and broken line breaks from copied text',
    paragraphs: [
      "This tool to remove extra spaces is for text that looked fine where it came from and turns messy once pasted. Typical problems are double spaces after full stops, tab characters from a spreadsheet, a line break every few words from a PDF, and blank lines stacked between paragraphs. Each switch targets one of those, and they run in a fixed order, so knowing that order helps you predict the result.",
      "Line endings are normalised first, so Windows and old Mac line breaks behave the same. Non-breaking spaces become ordinary spaces. Collapsing then replaces any run of two or more spaces or tabs with a single space. A lone tab is left alone, so tab-separated data with exactly one tab between columns survives, but a tab next to a space is merged. Trimming then strips the start and end of each line. Last comes blank-line handling: keep them all, limit them to one so paragraphs stay separated by a single empty line, or remove them completely.",
      "Joining into one paragraph drops every blank line and glues all lines together with single spaces, so separate paragraphs also merge into one block. For a long document, choose Limit to one first, then join each paragraph separately. Words hyphenated across a line break in a PDF stay split after joining, as in 'infor- mation'. The Find and Replace tool can repair those with a regular expression, but check the matches, since real phrases like 'pre- and post-' look the same.",
      "The before and after character counts give a quick check on how much padding was removed. Only ordinary spaces, tabs and non-breaking spaces are collapsed. Thin spaces, zero-width spaces and other Unicode space characters stay in the text, and the Hex, Binary and ASCII Converter can show whether any are hiding there.",
    ],
  },

  'morse-code-translator': {
    title: 'Morse code translator for written dots, dashes and slashes',
    paragraphs: [
      "A Morse code translator turns letters into the dot and dash patterns of International Morse code, and turns those patterns back into letters. On paper, the pauses you would hear as silence need a written form. This translator puts a single space between letters and a slash between words, so HELLO WORLD becomes .... . .-.. .-.. --- / .-- --- .-. .-.. -.. in the output box.",
      "The character set covers the 26 letters, the digits 0 to 9 and 18 punctuation marks: full stop, comma, question mark, apostrophe, exclamation mark, slash, both brackets, ampersand, colon, semicolon, equals, plus, hyphen, underscore, quotation mark, dollar and at sign. Morse has no lowercase, so text is converted to capitals and decoded text comes back in capitals. Accented letters, emoji and symbols such as # or % have no code and are listed as skipped. Line breaks become word gaps, so a message typed over several lines comes out as one line of Morse.",
      "Decoding is forgiving about formatting. Bullets and middle dots are read as dots, and typographic dashes and minus signs are read as dashes, because word processors often swap them in when Morse is pasted between documents. Words can be separated by a slash, a vertical bar, three or more spaces or a new line. A sequence that matches no character turns into a question mark and is listed. The usual cause is a missing space: SOS typed as ...--- with no gaps reads as one unknown code.",
      "The translator works with text only. It does not play audio or model timing, where a dash lasts three dots and the gap between words lasts seven. Prosigns, which radio operators send as one run-together signal, are written here as separate letters. Many learners memorise Morse by sound, so reading the output aloud as dit and dah helps. Morse is an encoding that anyone can read, so it gives a message no secrecy.",
    ],
  },

  'roman-numeral-converter': {
    title: 'Where Roman numerals still turn up, and how this converter reads them',
    paragraphs: [
      "A Roman numeral converter helps whenever a number appears in Roman form and you want to read it quickly, or when you need to write one correctly. They still show up in copyright years at the end of film credits, on clock faces, in chapter and volume numbers, in the names of monarchs such as Louis XIV, and in the titles of sequels and long-running events. Outline headings in legal and academic documents use them as well.",
      "Turning a number into a numeral is a greedy process. The converter works down a list of 13 values from M (1000) to I (1), taking the largest that still fits each time. Six of those values are subtractive pairs: CM, CD, XC, XL, IX and IV. So 1994 is M, then CM, then XC, then IV, giving MCMXCIV. Reading goes the other way: a smaller letter placed before a larger one is subtracted, and every other letter is added.",
      "To check a numeral, the converter adds it up, writes the total back out in standard form and compares the two. Any spelling that fails that round trip is rejected. This catches IIII, VX, IC used for 99 (the standard form is XCIX) and MCMC. Many clock faces show four as IIII by tradition, so the converter rejecting it says nothing against your clock. Input is not case sensitive, and spaces around the numeral are ignored.",
      "The range is 1 to 3999. Romans wrote larger numbers with a bar over a letter to multiply it by 1,000, and there is no standard way to type that, so it is not supported. Zero, negative numbers and fractions have no Roman form here either. Output is always in capitals. For lowercase page numbers like xiv in a book's front matter, lowercase the result with the Case Converter.",
    ],
  },
}
