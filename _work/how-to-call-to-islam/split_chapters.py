import os

os.chdir('/root/projects/ikhwan-library/_work/how-to-call-to-islam')

with open('all-lines.txt', 'r', encoding='utf-8') as f:
    lines = [line.strip() for line in f.readlines()]

# Remove line numbers prefix (e.g., "0045: ")
cleaned_lines = []
for line in lines:
    if ': ' in line[:6]:
        line = line.split(': ', 1)[1]
    cleaned_lines.append(line)

# Chapter boundaries (line indices in cleaned_lines, 0-based)
# After inspecting all-lines.txt:
chapters = [
    ("00-introduction", 25, 43),      # Front matter / intro before Chapter 1
    ("01-mabda-al-dawah", 44, 124),   # المبحث الأول
    ("02-kayfa-ndau", 125, 365),      # المبحث الثاني
    ("03-al-mawduat", 399, 1269),     # المبحث الثالث (actual content starts at TOC-end)
    ("04-al-tanzim", 1270, 1411),     # المبحث الرابع
]

# Save chapters
os.makedirs('chapters-arabic', exist_ok=True)

for slug, start, end in chapters:
    chapter_text = '\n'.join(cleaned_lines[start:end+1])
    # Remove page fragments (standalone punctuation or single chars)
    chapter_lines = chapter_text.split('\n')
    filtered = []
    for line in chapter_lines:
        stripped = line.strip()
        if len(stripped) <= 2 and stripped in ['.', '•', 'k', '!', 'ـ', '-', '']:
            continue
        filtered.append(line)
    
    chapter_text = '\n'.join(filtered)
    
    with open(f'chapters-arabic/{slug}.txt', 'w', encoding='utf-8') as f:
        f.write(chapter_text)
    
    word_count = len(chapter_text.split())
    print(f"{slug}: lines {start}-{end}, words ~{word_count}")

# Also save bibliography separately
bib_text = '\n'.join(cleaned_lines[1270:1284])
with open('chapters-arabic/bibliography.txt', 'w', encoding='utf-8') as f:
    f.write(bib_text)
print(f"bibliography: lines 1270-1284")

print("\nDone!")
