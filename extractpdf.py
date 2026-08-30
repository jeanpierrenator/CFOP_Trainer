import fitz # C'est le nom d'importation de PyMuPDF
import os

pdf_file = "PLL.pdf"
output_dir = "PLL"

# Créer le dossier s'il n'existe pas
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

# Ouvrir le document PDF
doc = fitz.open(pdf_file)
image_count = 0

for page_index in range(len(doc)):
    page = doc[page_index]
    image_list = page.get_images(full=True)
    
    for img_index, img in enumerate(image_list):
        xref = img[0]
        base_image = doc.extract_image(xref)
        image_bytes = base_image["image"]
        image_ext = base_image["ext"]
        
        image_count += 1
        image_name = f"image_{image_count}.{image_ext}"
        image_path = os.path.join(output_dir, image_name)
        
        with open(image_path, "wb") as f:
            f.write(image_bytes)

print(f"Extraction terminée ! {image_count} images sauvegardées dans le dossier {output_dir}/")