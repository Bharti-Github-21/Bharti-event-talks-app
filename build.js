const fs = require('fs').promises;
const path = require('path');

const main = async () => {
    try {
        // Define paths
        const talksPath = path.join(__dirname, 'data', 'talks.json');
        const templatePath = path.join(__dirname, 'src', 'template.html');
        const stylePath = path.join(__dirname, 'src', 'style.css');
        const scriptPath = path.join(__dirname, 'src', 'script.js');
        const outputPath = path.join(__dirname, 'dist', 'index.html');

        // Read all files
        const talksData = await fs.readFile(talksPath, 'utf8');
        const templateHTML = await fs.readFile(templatePath, 'utf8');
        const styleContent = await fs.readFile(stylePath, 'utf8');
        const scriptContent = await fs.readFile(scriptPath, 'utf8');

        // 1. Inject talk data into the script
        const finalScriptContent = scriptContent.replace(
            'const talks = [];',
            `const talks = ${talksData};`
        );

        // 2. Inject CSS into the HTML template
        let finalHTML = templateHTML.replace(
            '<!-- CSS will be injected here -->',
            `<style>${styleContent}</style>`
        );

        // 3. Inject the modified script into the HTML template
        finalHTML = finalHTML.replace(
            '<!-- JavaScript will be injected here -->',
            `<script>${finalScriptContent}</script>`
        );
        
        // 4. Write the final serverless HTML file
        await fs.writeFile(outputPath, finalHTML);

        console.log('Successfully generated serverless website at dist/index.html');

    } catch (error) {
        console.error('Error during build process:', error);
    }
};

main();
