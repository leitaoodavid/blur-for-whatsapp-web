#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { minify: terserMinify } = require('terser');
const CleanCSS = require('clean-css');

const srcDir = path.join(__dirname, 'src');
const distDir = path.join(__dirname, 'dist');

const cleanCSS = new CleanCSS({
  level: 2,
  returnPromise: false
});

async function minifyJavaScript(inputPath, outputPath) {
  try {
    const code = fs.readFileSync(inputPath, 'utf8');
    
    const isESModule = code.includes('import ') || code.includes('export ');
    
    const result = await terserMinify(code, {
      module: isESModule,
      compress: {
        dead_code: true,
        drop_console: false,
        drop_debugger: true,
        unused: false,
        toplevel: false
      },
      mangle: {
        reserved: ['browser', 'chrome'],
        toplevel: false
      },
      format: {
        comments: /^!/,
        ecma: 2020
      }
    });

    if (result.error) {
      throw result.error;
    }

    fs.writeFileSync(outputPath, result.code);
    const originalSize = fs.statSync(inputPath).size;
    const minifiedSize = fs.statSync(outputPath).size;
    const savings = ((originalSize - minifiedSize) / originalSize * 100).toFixed(1);
    
    console.log(`📦 JS: ${path.basename(inputPath)} (${originalSize}b → ${minifiedSize}b, -${savings}%)`);
  } catch (error) {
    console.error(`❌ Erro ao minificar ${inputPath}:`, error.message);
    fs.copyFileSync(inputPath, outputPath);
  }
}

function minifyCSS(inputPath, outputPath) {
  try {
    const css = fs.readFileSync(inputPath, 'utf8');
    const result = cleanCSS.minify(css);

    if (result.errors.length > 0) {
      throw new Error(result.errors.join(', '));
    }

    fs.writeFileSync(outputPath, result.styles);
    const originalSize = fs.statSync(inputPath).size;
    const minifiedSize = fs.statSync(outputPath).size;
    const savings = ((originalSize - minifiedSize) / originalSize * 100).toFixed(1);
    
    console.log(`🎨 CSS: ${path.basename(inputPath)} (${originalSize}b → ${minifiedSize}b, -${savings}%)`);
  } catch (error) {
    console.error(`❌ Erro ao minificar ${inputPath}:`, error.message);
    fs.copyFileSync(inputPath, outputPath);
  }
}

async function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const files = fs.readdirSync(src);

  for (const file of files) {
    const srcFile = path.join(src, file);
    const destFile = path.join(dest, file);
    const stat = fs.statSync(srcFile);

    if (file === 'cssMonitor.js') {
      console.log(`🚫 Excluído (dev only): ${file}`);
      continue;
    }

    if (stat.isDirectory()) {
      await copyDirectory(srcFile, destFile);
    } else {
      const ext = path.extname(file).toLowerCase();
      
      if (ext === '.js') {
        await minifyJavaScript(srcFile, destFile);
      } else if (ext === '.css') {
        minifyCSS(srcFile, destFile);
      } else {
        fs.copyFileSync(srcFile, destFile);
        console.log(`📋 Copiado: ${path.basename(file)}`);
      }
    }
  }
}

async function build() {
  console.log('🚀 Iniciando build...');
  
  if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true });
    console.log('📁 Diretório dist limpo');
  }

  fs.mkdirSync(distDir, { recursive: true });

  await copyDirectory(srcDir, distDir);

  console.log('✅ Build concluído com sucesso!');
  console.log(`📦 Arquivos gerados em: ${distDir}`);
}

if (require.main === module) {
  build().catch(console.error);
}

module.exports = { build };