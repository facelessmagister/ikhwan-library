import re

# Read raw text
with open('/root/projects/ikhwan-library/_work/how-to-call-to-islam/raw-utf8.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Remove form feeds and excessive newlines
text = text.replace('\f', '\n')

# Split into lines and clean
lines = text.split('\n')
cleaned_lines = []
for line in lines:
    line = line.strip()
    # Remove control characters and formatting marks
    line = re.sub(r'[\u202A-\u202E]', '', line)  # Remove directional formatting chars
    line = line.replace('‫', '').replace('‬', '')
    line = line.replace('​', '')  # Zero-width spaces
    line = line.replace('‎', '').replace('‏', '')
    line = line.replace('\u200e', '').replace('\u200f', '')
    if line:
        cleaned_lines.append(line)

# Reconstruct: join short lines (fragments) that end without punctuation
reconstructed = []
buf = ""
for line in cleaned_lines:
    # If buffer is empty, start new
    if not buf:
        buf = line
    else:
        # Check if previous line seems complete (ends with punctuation or is long enough)
        if buf.endswith(('،', '.', '؛', ':', '؟', '!', '»', '﴾', ']')) or len(buf) > 120:
            reconstructed.append(buf)
            buf = line
        else:
            buf += " " + line

if buf:
    reconstructed.append(buf)

# Write cleaned text
with open('/root/projects/ikhwan-library/_work/how-to-call-to-islam/cleaned-arabic.txt', 'w', encoding='utf-8') as f:
    for line in reconstructed:
        f.write(line + '\n')

print(f"Lines: {len(reconstructed)}")
print(f"First 5 lines:")
for line in reconstructed[:5]:
    print(line[:100])
