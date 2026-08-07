import re

with open('ocr_full.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Split by page markers
pages = re.split(r'\n--- PAGE \d+ ---\n', text)
# Remove empty first element
if pages and not pages[0].strip():
    pages = pages[1:]

# Reconstruct: join pages into a single text with paragraph breaks
full_text = ""
for page in pages:
    # Clean page-level artifacts
    lines = page.split('\n')
    for line in lines:
        line = line.strip()
        if not line:
            continue
        # Skip header/footer artifacts
        if line in ['.', '-', '—', '...', '•', '*', '']:
            continue
        if 'عمتطاصمت' in line or 'برط' in line:
            continue
        full_text += line + "\n"
    full_text += "\n"

# Write reconstructed text
with open('reconstructed.txt', 'w', encoding='utf-8') as f:
    f.write(full_text)

# Find chapter boundaries
lines = full_text.split('\n')
chapters = []
intro_end = None
for i, line in enumerate(lines):
    # Match الباب patterns
    if re.match(r'^الباب\s+\w+', line.strip()):
        print(f"Line {i}: {line[:80]}")
        chapters.append((i, line.strip()))

print(f"\nFound {len(chapters)} chapter markers")
