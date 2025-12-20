import docx
import sys

def read_docx_full(file_path):
    doc = docx.Document(file_path)
    output = []
    
    output.append("--- PARAGRAPHS ---")
    for para in doc.paragraphs:
        if para.text.strip():
            output.append(para.text)
            
    output.append("\n--- TABLES ---")
    for table in doc.tables:
        for row in table.rows:
            row_text = [cell.text.strip() for cell in row.cells]
            output.append(" | ".join(row_text))
            
    return '\n'.join(output)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python extract_docx_full.py <file_path>")
        sys.exit(1)
    
    file_path = sys.argv[1]
    print(read_docx_full(file_path))
