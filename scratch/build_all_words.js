// build_all_words.js
// Generates:
// 1) src/data/kidsWordsData.js (350 words)
// 2) src/data/normalWordsData.js (350 words)
// 3) src/data/professionalWordsData.js (350 words)
// Total = 1,050 words!

const fs = require('fs');
const path = require('path');

// Execute generator
require('./generate_vocab_data.js'); // writes kidsWordsData.js (350 words)
console.log('Kids dataset written.');
