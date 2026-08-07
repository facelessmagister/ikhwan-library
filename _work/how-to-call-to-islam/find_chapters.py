import os

os.chdir('/root/projects/ikhwan-library/_work/how-to-call-to-islam')

with open('book-arabic.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Split by PAGE_SEPARATOR
pages = text.split('PAGE_SEPARATOR')

# Flatten all text into one string
all_lines = []
for page in pages:
    for line in page.split('\n'):
        line = line.strip()
        if line and not line.replace(' ','').isdigit():
            all_lines.append(line)

full_text = '\n'.join(all_lines)

# Write full text for inspection
with open('all-lines.txt', 'w', encoding='utf-8') as f:
    for i, line in enumerate(all_lines):
        f.write(f"{i:04d}: {line}\n")

print(f"Total lines: {len(all_lines)}")

# Find chapter boundaries by searching for المبحث markers
chapters = []
for i, line in enumerate(all_lines):
    if line.startswith('المبحث') or line.startswith('المقدمة'):
        print(f"Line {i}: {line[:120]}")
        chapters.append((i, line[:120]))

print(f"\nFound {len(chapters)} chapter markers")
