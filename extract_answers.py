import docx
import sys

def extract_bold_text(docx_path):
    doc = docx.Document(docx_path)
    for i, para in enumerate(doc.paragraphs):
        for run in para.runs:
            if run.bold:
                print(f"P{i}: {run.text}")
    
    for i, table in enumerate(doc.tables):
        for r_idx, row in enumerate(table.rows):
            for c_idx, cell in enumerate(row.cells):
                for para in cell.paragraphs:
                    for run in para.runs:
                        if run.bold:
                            print(f"T{i} R{r_idx} C{c_idx}: {run.text}")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        extract_bold_text(sys.argv[1])
