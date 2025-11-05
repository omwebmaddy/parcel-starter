import { Namer } from '@parcel/plugin';
import path from 'path';

export default new Namer({
  name({ bundle, options }) {
    // Check bundle type first
    const isJS = bundle.type === 'js';
    const isCSS = bundle.type === 'css';
    
    // For CSS bundles - always return a name without hash
    if (isCSS) {
      return 'css/main.css';
    }
    
    // For JS bundles - always return a name without hash
    if (isJS) {
      return 'js/main.js';
    }
    
    // For images, check file extension
    const filePath = bundle.getMainEntry()?.filePath;
    if (!filePath) {
      return null;
    }
    
    const ext = path.extname(filePath).toLowerCase();
    const imageExtensions = ['.webp', '.jpg', '.jpeg', '.png', '.gif', '.svg', '.ico'];
    const isImage = imageExtensions.includes(ext);
    
    if (isImage) {
      let relativePath = path.relative(options.projectRoot, filePath);
      const normalizedPath = relativePath.split(path.sep).join('/');
      if (normalizedPath.startsWith('src/')) {
        relativePath = normalizedPath.substring(4);
      } else {
        relativePath = normalizedPath;
      }
      return relativePath;
    }
    
    // Return null to use default namer for other files
    return null;
  }
});
