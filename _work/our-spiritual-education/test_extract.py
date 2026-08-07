import fitz, os

os.chdir('/root/projects/ikhwan-library/_work/our-spiritual-education')

doc = fitz.open('book_text.pdf')
print(f"Pages: {len(doc)}")

# Extract text from first 10 pages to assess quality
for i in range(min(10, len(doc))):
    page = doc.load_page(i)
    text = page.get_text()
    print(f"\n=== Page {i+1} ===")
    print(text[:500])

doc.close()
