const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

// Ruta del archivo index.html
const indexPath = path.join(__dirname, 'dist/demo1/index.html');

// URL base que deseas agregar
const baseUrl = 'https://objectstorage.us-ashburn-1.oraclecloud.com/n/idwkopfta7pd/b/VendorBucket/o/';

//Ubicacion del dist
const distPath = path.join(__dirname, 'dist', 'demo1');

// Lee el contenido del archivo index.html generado
fs.readFile(indexPath, 'utf8', (err, data) => {
  if (err) {
    console.log('Error al leer el archivo index.html:', err);
    return;
  }

  // Reemplaza las rutas de los scripts agregando la URL base
  let modifiedHtml = data.replace(
    /<script src="([^"]+\.js)"[^>]*><\/script>/g,
    (match, p1) => {
      return `<script src="${baseUrl}${p1}" type="module"></script>`;
    }
  );
  // Reemplaza las rutas de los estilos agregando la URL base
  modifiedHtml = modifiedHtml.replace(/<link rel="stylesheet" href="(.*?)"/g, `<link rel="stylesheet" href="${baseUrl}$1"`);


  // Escribe el archivo index.html modificado
  fs.writeFile(indexPath, modifiedHtml, 'utf8', (err) => {
    if (err) {
      console.log('Error al escribir el archivo index.html:', err);
    } else {
      console.log('index.html modificado con éxito.');
    }
  });
});

// Función para crear un archivo ZIP
function createZip(outputZipPath, filterCallback) {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(outputZipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => {
      console.log(`Archivo ZIP creado: ${outputZipPath} (${archive.pointer()} bytes)`);
      resolve();
    });

    archive.on('error', (err) => reject(err));

    archive.pipe(output);

    fs.readdirSync(distPath).forEach((file) => {
      const filePath = path.join(distPath, file);

      // Aplicar filtro
      if (filterCallback(file, filePath)) {
        if (fs.lstatSync(filePath).isDirectory()) {
          archive.directory(filePath, file);
        } else {
          archive.file(filePath, { name: file });
        }
      }
    });

    archive.finalize();
  });
}

// Crear los dos ZIPs
(async () => {
  try {
    // ZIP con todos los archivos
    await createZip(path.join(__dirname, 'dist', 'dist.zip'), () => true);
    console.log('Se ha generado ha comprimido y generado el dist.');
    // ZIP sin index.html ni assets
    await createZip(path.join(__dirname, 'dist', 'bucket.zip'), (file) => file !== 'index.html' && file !== 'assets');
    console.log('Se ha generado ha comprimido y generado el bucket.');
    
  } catch (err) {
    console.error('Error al generar los ZIPs:', err);
  }
})();