import os, re

os.chdir('/root/projects/ikhwan-library/_work/how-to-call-to-islam')

with open('book-arabic.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Split by PAGE_SEPARATOR
pages = text.split('PAGE_SEPARATOR')

# Clean each page and join
all_text = ""
for page in pages:
    page = page.strip()
    if not page:
        continue
    # Remove standalone page numbers (Arabic or Western numerals on their own line)
    lines = page.split('\n')
    cleaned_lines = []
    for line in lines:
        line = line.strip()
        if not line:
            continue
        # Skip standalone page numbers
        if re.match(r'^[\d٠١٢٣٤٥٦٧٨٩]+$', line.strip()):
            continue
        # Skip copyright lines
        if 'جميع الحقوق محفوظة' in line or 'Dar al-Hadith' in line or 'بيروت' in line:
            continue
        cleaned_lines.append(line)
    
    if cleaned_lines:
        page_text = ' '.join(cleaned_lines)
        all_text += page_text + '\n\n'

# Now reassemble paragraphs: if a line doesn't end with sentence-ending punctuation,
# it's likely a continuation of the previous paragraph
lines = all_text.split('\n')
paragraphs = []
current_para = ""
for line in lines:
    line = line.strip()
    if not line:
        if current_para:
            paragraphs.append(current_para.strip())
            current_para = ""
        continue
    
    if not current_para:
        current_para = line
    else:
        # If current_para ends with punctuation, start new paragraph
        if current_para.endswith(('،', '.', '؛', ':', '؟', '!', '»', '﴾', ']', ')', '...')):
            paragraphs.append(current_para.strip())
            current_para = line
        else:
            current_para += " " + line

if current_para:
    paragraphs.append(current_para.strip())

# Write cleaned text
with open('cleaned-arabic.txt', 'w', encoding='utf-8') as f:
    for para in paragraphs:
        f.write(para + '\n\n')

print(f"Total paragraphs: {len(paragraphs)}")
print(f"\nFirst 5 paragraphs:")
for i, p in enumerate(paragraphs[:5]):
    print(f"--- Para {i+1} ---")
    print(p[:150])
    print()

# Identify chapter boundaries
print("\n=== Potential Chapter Boundaries ===")
for i, p in enumerate(paragraphs):
    if 'المبحث' in p[:50] or 'المقدمة' in p[:30]:
        print(f"Para {i}: {p[:120]}")
