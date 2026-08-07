import os, subprocess, glob

os.chdir('/root/projects/ikhwan-library/_work/our-spiritual-education')

pages = sorted(glob.glob('pages/page-*.png'))
print(f"Total pages: {len(pages)}")

# Process each page with Tesseract
with open('ocr_full.txt', 'w', encoding='utf-8') as out:
    for i, page_path in enumerate(pages):
        result = subprocess.run(
            ['tesseract', page_path, 'stdout', '-l', 'ara', '--psm', '3'],
            capture_output=True, text=True, timeout=60
        )
        text = result.stdout
        
        # Clean: remove empty lines, standalone page numbers, footer artifacts
        lines = text.split('\n')
        cleaned = []
        for line in lines:
            stripped = line.strip()
            if not stripped:
                continue
            # Skip standalone numbers (page numbers)
            if stripped.replace(' ', '').isdigit():
                continue
            # Skip common footer artifacts
            if stripped in ['.', '-', '—', '...', '•', '*']:
                continue
            cleaned.append(line)
        
        page_text = '\n'.join(cleaned)
        
        out.write(f"\n--- PAGE {i+1} ---\n")
        out.write(page_text)
        out.write('\n')
        
        if (i + 1) % 10 == 0:
            print(f"Processed {i+1}/{len(pages)} pages...")

print("Done! Output saved to ocr_full.txt")

# Quick stats
with open('ocr_full.txt', 'r', encoding='utf-8') as f:
    text = f.read()
    words = len(text.split())
    lines = text.count('\n')
    print(f"Total words: {words}")
    print(f"Total lines: {lines}")
