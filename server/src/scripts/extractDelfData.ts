import fs from 'fs';
import path from 'path';
const pdf = require('pdf-parse');

async function extractDelf() {
  const pdfPath = path.join(__dirname, '../../../context/french/delf-b1/fr-delf-b1-model-1/delf-b1-tp-candidat-coll-exemple1.pdf');
  const dataBuffer = fs.readFileSync(pdfPath);

  try {
    const data = await pdf(dataBuffer);
    console.log('PDF Text extracted:');
    console.log(data.text.substring(0, 1000)); // Print first 1000 chars
    
    // Save to a text file for easier analysis
    fs.writeFileSync(path.join(__dirname, '../../../delf_b1_extracted.txt'), data.text);
    console.log('Full text saved to delf_b1_extracted.txt');
  } catch (e) {
    console.error('Error extracting PDF:', e);
  }
}

extractDelf();
