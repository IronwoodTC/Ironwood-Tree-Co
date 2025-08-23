import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const imagesDir = path.join(__dirname, 'public', 'images');
const inputFormat = '.jpg';
const outputFormat = '.webp';

async function convertImages() {
  try {
    const files = fs.readdirSync(imagesDir);
    const jpgFiles = files.filter(file => file.toLowerCase().endsWith(inputFormat));
    
    console.log(`Found ${jpgFiles.length} JPG images to convert...`);
    
    for (const file of jpgFiles) {
      const inputPath = path.join(imagesDir, file);
      const outputPath = path.join(imagesDir, file.replace(inputFormat, outputFormat));
      
      console.log(`Converting ${file}...`);
      
      await sharp(inputPath)
        .webp({
          quality: 85, // High quality WebP
          effort: 6    // Better compression
        })
        .toFile(outputPath);
        
      console.log(`✓ Converted ${file} to ${path.basename(outputPath)}`);
    }
    
    console.log(`\n✅ Successfully converted ${jpgFiles.length} images to WebP format!`);
    console.log('Original JPG files have been kept for backup.');
    
  } catch (error) {
    console.error('Error converting images:', error);
    process.exit(1);
  }
}

convertImages();