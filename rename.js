const fs = require('fs');
const path = require('path');

const OLD_NAME = 'FitnessGeolocation';
const NEW_NAME = 'GeolocationPro';
const OLD_PACKAGE_NAME = 'react-native-fitness-geolocation';
const NEW_PACKAGE_NAME = 'react-native-geolocation-pro';

function walk(dir) {
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    if (fullPath.includes('node_modules') || fullPath.includes('.git') || fullPath.includes('.build') || fullPath.includes('build')) continue;
    
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walk(fullPath);
      if (file.includes(OLD_NAME)) {
        const newPath = path.join(dir, file.replace(new RegExp(OLD_NAME, 'g'), NEW_NAME));
        fs.renameSync(fullPath, newPath);
      }
    } else {
      if (file === 'rename.js') continue;
      // Read and replace content ONLY if it's text
      try {
          let content = fs.readFileSync(fullPath, 'utf8');
          if (content.includes(OLD_NAME) || content.includes(OLD_PACKAGE_NAME)) {
            content = content.replace(new RegExp(OLD_NAME, 'g'), NEW_NAME);
            content = content.replace(new RegExp(OLD_PACKAGE_NAME, 'g'), NEW_PACKAGE_NAME);
            fs.writeFileSync(fullPath, content, 'utf8');
          }
      } catch (e) {
          // might be binary, ignore
      }
      
      // Rename file if necessary
      if (file.includes(OLD_NAME)) {
        const newPath = path.join(dir, file.replace(new RegExp(OLD_NAME, 'g'), NEW_NAME));
        fs.renameSync(fullPath, newPath);
      }
    }
  }
}

walk(__dirname);
console.log('Renaming complete.');
