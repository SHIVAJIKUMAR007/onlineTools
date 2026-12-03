import type { ToolArticle } from '../tools'

export const coreArticles6: Record<string, ToolArticle> = {
  'unit-converter': {
    title: 'Unit converter online: exact factors for everyday and technical units',
    paragraphs: [
      "A unit converter online is quickest when you need one number in a different system, such as a room measured in feet that a supplier quotes in square meters, or a running pace in miles that you want in kilometers. This one covers length, weight, temperature, volume, area, speed, time and digital storage, with a handful of less common units mixed in: nautical miles, knots, stone, hectares and acres.",
      "Underneath, every category except temperature has a base unit. Length uses meters, mass uses kilograms, area uses square meters and storage uses bytes. Your value is multiplied by the factor of the unit you start from and then divided by the factor of the target unit. The factors are the defined values, so an inch is exactly 0.0254 meters and a pound is exactly 0.45359237 kilograms. Temperature cannot work that way because the scales have different zero points, so the converter goes through Celsius with the usual offset formulas.",
      "Results are shown to eight significant digits, with trailing zeros removed. That is plenty for a recipe or a shipping form, but if you are feeding the number into an engineering calculation, keep the full precision from your own source and use this result as a sanity check. Very large or very small values switch to exponent notation so they stay readable.",
      "A few definitions catch people out. A year in the time category is 365 days, so it will not match a calendar span that includes a leap day. Cups, pints and gallons are US measures, which matters for older British recipes. A knot is one nautical mile per hour, and a nautical mile is 1,852 meters, longer than a land mile.",
      "If you only need to read a number aloud or write it on a form, the Number to Words Converter is a better fit. For colors or number bases, use the dedicated converters linked below.",
    ],
  },
  'number-to-words': {
    title: 'Number to words: spelling out amounts for cheques, invoices and contracts',
    paragraphs: [
      "Writing a number to words is still expected in plenty of places. Cheques ask for the amount in words so a smudged digit cannot change the value. Contracts, invoices and some government forms repeat key figures in words for the same reason. Teachers use spelled-out numbers when children are learning place value. This converter handles both plain numbers and money amounts, so you can match the style the form expects.",
      "The method is the one most people learn at school. The digits are split into groups of three from the right, each group is read as a number below one thousand, and the group gets its scale word: thousand, million, billion and so on up to decillion. Groups that are all zeros are skipped, which is why 1,000,005 becomes one million five. Numbers from twenty-one to ninety-nine are hyphenated. Large values are handled as whole integers, so a 30-digit number does not lose its last digits to rounding.",
      "There are some limits to keep in mind. The tool uses the international short scale, so it does not produce lakh and crore, the grouping used on many Indian cheques. If your bank expects 'twelve lakh', you will need to rewrite the larger part yourself. Money mode accepts at most two decimal places, because that is how the minor unit works for the four currencies offered. In plain mode, decimals are read out one digit at a time, so 2.75 becomes two point seven five.",
      "Always read the result once before you copy it into a legal or financial document. Check the currency name and the minor unit, and confirm the words still match the digits after any edits to the amount. If you need the number in a different measurement unit first, convert it with the Unit Converter and then spell out the final figure here.",
    ],
  },
  'caesar-cipher': {
    title: 'Caesar cipher decoder and ROT13: breaking a shift without the key',
    paragraphs: [
      "A Caesar cipher decoder is mostly used in two situations: you have a scrambled message and no key, or you want to hide a spoiler or puzzle answer from a casual glance. ROT13 has been used for the second job on forums and in puzzle books for decades, because anyone who wants to read the text can reverse it with the same tool.",
      "In a Caesar cipher each letter moves forward a fixed number of places and wraps from Z back to A. Decrypting moves letters backwards by the same amount, which is why this tool simply applies the negative shift when you choose Decrypt. Because a shift of 13 is exactly half of 26, ROT13 encrypts and decrypts with the same setting.",
      "When you do not know the key, the list of all 25 shifts is the fastest route. Paste the cipher text, open the list and scan it for a line that reads as normal language. With short messages more than one line can look plausible, so use as much text as you have. For longer messages, letter frequency gives you a shortcut: in English, E is the most common letter, so the most frequent letter in the cipher text often stands for E. Counting it tells you the likely shift before you even open the list.",
      "The tool shifts only the 26 basic Latin letters. Digits, spaces, punctuation and accented letters are copied across unchanged, and upper and lower case are kept, so word lengths and punctuation stay visible. That is part of why the cipher is so easy to break, and why it should never protect anything real. A Vigenere cipher uses a different shift for each letter based on a keyword, and modern encryption works on entirely different principles. For data that needs real protection, use the AES encryption tool instead.",
    ],
  },
  'text-repeater': {
    title: 'Repeat text online for test data, length limits and layout checks',
    paragraphs: [
      "Most people who repeat text online are testing something. A developer wants to see what happens when a form field receives 5,000 characters. A designer wants to know whether a card layout breaks when a name runs to three lines. A teacher needs fifty identical lines for a handwriting sheet. Typing or pasting by hand gets tedious fast, and it is easy to lose count.",
      "The repeater joins copies of your text with the separator you pick. A new line gives you one copy per line, which works well for filling a list or a spreadsheet column. A space keeps everything on one long line, handy for testing how text wraps. The comma option inserts a comma followed by a space between copies. Choosing no separator glues the copies together, which is the quickest way to build a single long string of a known length.",
      "That last use is worth a tip. If you need exactly 1,000 characters, repeat a 10-character string 100 times with no separator, then paste the result into the Word Counter to confirm. Multi-line input is repeated as a whole block, so you can build a sample paragraph structure and multiply it.",
      "To keep the browser responsive, output is capped at 2 million characters. The cap counts your text plus the separator for each copy, so a long paragraph reaches it far sooner than a single word. When that happens the tool produces as many complete copies as fit and shows a note under the result. Very large outputs can also make the copy step slow on older phones, so test with a smaller count first.",
      "Repeated text is not useful content for a real page, and search engines treat it as filler. For placeholder copy that looks like prose, the Lorem Ipsum Generator is the better choice.",
    ],
  },
  'list-to-comma-separated': {
    title: 'Convert a list to comma separated values for SQL, code and email',
    paragraphs: [
      "You need to convert a list to comma separated text whenever data arrives in a column and the place you are pasting it wants one line. Common examples are a column of order IDs copied from a spreadsheet into an SQL IN clause, a list of email addresses going into a To field, or a set of tags that a CMS expects as a single string.",
      "Joining works line by line. The tool can trim each line first, drop the empty ones and remove exact duplicates, then wraps each item in quotes if you ask for them and joins them with the delimiter. The comma, semicolon and pipe options add a space after the symbol for readability, while tab and space use just that character. Splitting goes the other way and can strip a matching pair of quotes from around each item.",
      "Two details save trouble in SQL. First, the tool does not escape quotes inside an item, so a value like O'Brien wrapped in single quotes will break the query. Double the apostrophe in your source list or use double quotes if your database accepts them. Second, duplicate removal is case sensitive, so 'ABC' and 'abc' both stay. Run the list through the Case Converter first if case does not matter for your data.",
      "Splitting is a plain text split on the delimiter. It is not a full CSV parser, so a quoted field that contains a comma will be cut in two. For proper CSV with quoted fields, use the CSV to JSON converter or a spreadsheet. If you only need to tidy a list before joining it, the Sort Lines and Remove Duplicate Lines tools give you more control over order and matching.",
    ],
  },
  'palindrome-checker': {
    title: 'Palindrome checker for words, sentences, numbers and dates',
    paragraphs: [
      "A palindrome checker answers a simple question, but the answer depends on what you count. Racecar and level are palindromes letter for letter. A sentence such as 'Was it a car or a cat I saw?' only works once you ignore spaces, punctuation and capital letters. Numbers like 12321 and dates written as 12/02/2021 can be palindromes too, as long as you drop the separators.",
      "The checker first normalizes your text so that letters with accents are stored the same way however they were typed. If you keep the default options, it lowercases everything and strips anything that is not a letter or a digit. It then splits what is left into user-perceived characters, so an emoji or an accented letter counts as one character instead of several code units, and compares the sequence with its reverse. The panel shows the exact string that was compared, which makes it easy to see why a phrase passed or failed.",
      "Turning the options off is useful for stricter tests. With case sensitivity on, Anna is no longer a palindrome because A and a differ. With spaces kept, 'never odd or even' fails, which is a good way to explain to students why the punctuation rule matters. Accents are kept as distinct letters, so e and é do not match each other.",
      "The tool works with scripts such as French, Greek or Russian, where every visible character is a letter. Scripts that build syllables from combining vowel signs, such as Hindi, are a weak spot: the punctuation filter removes those signs, so turn it off for them. Puzzle writers use it to check a new phrase before publishing, and programming students use it to compare their own palindrome function against known answers. To see the reversed text itself, open the Text Reverser, which can also reverse by word or by line.",
    ],
  },
  'readability-score': {
    title: 'Readability score checker: what the five formulas measure',
    paragraphs: [
      "A readability score checker estimates how hard a piece of writing is by measuring sentence length and word length. None of the formulas reads for meaning. They count, and the counts happen to track how much effort a typical reader needs. That makes them a quick check on a draft, a help page or a school handout, not a verdict on quality.",
      "Five scores are shown. Flesch reading ease is 206.835 minus 1.015 times the average words per sentence, minus 84.6 times the average syllables per word, so higher means easier. Flesch-Kincaid turns the same two averages into a US school grade. Gunning fog adds words per sentence to the percentage of words with three or more syllables and multiplies by 0.4. Coleman-Liau and the Automated Readability Index use letters per word instead of syllables, which makes them less sensitive to syllable counting errors. The average grade is the mean of the four grade-level scores.",
      "Syllables are counted with an English rule of thumb that handles silent endings like -ed and -es. It is usually within one syllable per word, but names, acronyms and technical terms can throw it off. Sentences end at a period, question mark, exclamation mark or ellipsis, so abbreviations such as 'e.g.' split a sentence early, and a bullet list with no full stops is read as one very long sentence. Paste a few hundred words of normal prose for a stable result.",
      "To raise the score, split long sentences and swap long words for shorter ones where the meaning survives. Do not chase a number at the cost of precision. A medical or legal text may need terms that push the grade up, and that is fine if the audience expects them. The Keyword Density Checker pairs well with this tool when you are editing web copy.",
    ],
  },
  'keyword-density-checker': {
    title: 'Keyword density checker: spotting repetition in your copy',
    paragraphs: [
      "A keyword density checker is most useful as an editing aid. Paste a draft and the table shows which words and phrases you lean on, which often reveals a habit you did not notice, such as the same adjective in every paragraph or a product name repeated far more than a reader needs. It can also confirm that the main topic of a page actually appears in the text.",
      "The text is lowercased and broken into words made of letters and digits, with contractions like don't kept as one word. For phrases, the tool slides a window of two or three words along the text and counts every sequence. Density is the count divided by the total number of words, so a two-word phrase that appears ten times in a 1,000-word article shows as 1 percent. The table lists the 50 most frequent results.",
      "The common-word filter uses a short list of English function words such as the, and, of and with. A single word on that list is skipped, and a phrase is skipped if it starts or ends with one, so 'price of gold' still appears while 'of the' does not. Raise the minimum count to hide phrases that only occur once or twice and focus on the real repetition.",
      "Phrase counting ignores punctuation, so a two-word phrase can be formed from the last word of one sentence and the first word of the next. These rarely reach the top of the table, but treat odd entries with that in mind. Search engines do not reward a target percentage, and pages written to hit one tend to read badly. Use the numbers to cut repetition and check coverage, then judge the copy by reading it. The Readability Score Checker is a good second pass.",
    ],
  },
  'json-escape-unescape': {
    title: 'JSON escape and unescape for strings inside configs, APIs and logs',
    paragraphs: [
      "You need to JSON escape a string whenever text has to sit inside double quotes in a JSON document: an error message in a config file, an HTML snippet in an API payload, or a multi-line SQL query stored as a single value. Raw line breaks and unescaped double quotes make the whole document invalid, and the parser usually reports the error far from the real cause.",
      "Escaping uses the browser's own JSON.stringify, so the output follows the JSON specification exactly. Double quotes become \\\" and backslashes become \\\\. Line breaks and tabs turn into \\n and \\t, and other control characters become \\u codes. Single quotes and forward slashes are left alone because JSON does not require them to be escaped. If the receiving system struggles with non-ASCII text, the \\uXXXX option rewrites accented letters and symbols as codes. Characters outside the basic plane, such as most emoji, become a pair of codes, which is valid JSON.",
      "Unescaping is handy for reading logs. Many logging systems store a message as an escaped string, so a stack trace arrives as one long line full of \\n. Paste it here with or without the surrounding quotes and you get the readable version back. If the input contains a lone backslash or a broken \\u sequence, the tool reports an error instead of guessing.",
      "This tool works on a single string value. To check or pretty-print a whole JSON object, use the JSON Formatter. JSON escaping also differs from other formats: text going into a URL needs percent-encoding from the URL Encoder, and text going into HTML needs entities from the HTML Entity Encoder. Using the wrong one tends to produce output that looks right in one place and breaks in another.",
    ],
  },
  'random-string-generator': {
    title: 'Random string generator: picking a length and character set for tokens',
    paragraphs: [
      "A random string generator is the quickest way to get identifiers that nobody can guess: session tokens for a prototype, invite codes, API keys for a test environment or unique file names. The main decision is how strong the string needs to be, and that comes down to two settings, the length and the size of the character set.",
      "Strength is measured in bits of randomness. Each character contributes log2 of the number of characters available, so a hex character adds 4 bits, a base64url character adds 6 bits and an alphanumeric character adds just under 6. The tool multiplies that by the length and shows the total under the results. As a rough guide, 128 bits is a common target for secrets, which is 32 hex characters or 22 characters from the 64-symbol URL-safe set. Shorter strings are fine for things that only need to be unique, such as test record IDs.",
      "Each character is chosen with crypto.getRandomValues, the browser's cryptographic random source. The code also discards values that would make some characters slightly more likely than others, a problem known as modulo bias. In a custom set, repeated characters are counted once, so typing 'aab' gives a and b equal odds.",
      "Pick the character set for where the string will live. Base64url uses letters, digits, hyphen and underscore, so it can go into a URL or a file name without encoding. Hex suits systems that expect only 0 to 9 and a to f. Digits alone give short numeric codes, but they need more length for the same strength. When a system requires a particular format, such as an RFC 4122 identifier, use the UUID Generator. For passwords that must mix character types, the Password Generator guarantees that mix.",
    ],
  },
}
