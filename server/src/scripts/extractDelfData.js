const fs = require('fs');
const path = require('path');
const { PDFParse } = require('pdf-parse');

async function extractDelf() {
  const pdfPath = path.join(__dirname, '../../../context/french/delf-b1/fr-delf-b1-model-1/delf-b1-tp-candidat-coll-exemple1.pdf');
  const dataBuffer = fs.readFileSync(pdfPath);

  try {
    const parser = new PDFParse({ data: dataBuffer });
    const data = await parser.getText();
    console.log('PDF Text extracted:');
    console.log(data.text.substring(0, 1000));
    
    fs.writeFileSync(path.join(__dirname, '../../../delf_b1_extracted.txt'), data.text);
    console.log('Full text saved to delf_b1_extracted.txt');
    
    await parser.destroy();
  } catch (e) {
    console.error('Error extracting PDF:', e);
  }
}

extractDelf();
