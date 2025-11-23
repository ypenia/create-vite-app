#!/usr/bin/env node
import inquirer from "inquirer";
import chalk from "chalk";
import fs from "fs-extra";
import { execSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function checkNodeVersion() {
  const nodeVersion = process.version;
  const [major, minor, patch] = nodeVersion.slice(1).split('.').map(Number);

  // Check if Node.js version meets Vite requirements (20.19+ or 22.12+)
  const isValidVersion =
    (major === 20 && (minor > 19 || (minor === 19 && patch >= 0))) ||
    (major === 22 && (minor > 12 || (minor === 12 && patch >= 0))) ||
    (major > 22);

  if (!isValidVersion) {
    console.log(chalk.red(`❌ Node.js version ${nodeVersion} is not supported.`));
    console.log(chalk.yellow(`Vite requires Node.js version 20.19+ or 22.12+.`));
    console.log(chalk.cyan(`\nWould you like to update Node.js automatically?`));

    const { shouldUpdate } = await inquirer.prompt([
      {
        type: "confirm",
        name: "shouldUpdate",
        message: "Update Node.js now?",
        default: true
      }
    ]);

    if (shouldUpdate) {
      await updateNodeJs();
    } else {
      console.log(chalk.cyan(`\nYou can manually download the latest version from: https://nodejs.org/`));
      console.log(chalk.yellow(`Please upgrade your Node.js version and try again.`));
      process.exit(1);
    }
  } else {
    console.log(chalk.green(`✅ Node.js ${nodeVersion} is compatible with Vite`));
  }
}

async function updateNodeJs() {
  try {
    console.log(chalk.blue(`\n🔄 Updating Node.js...`));

    // Check if chocolatey is available (Windows package manager)
    try {
      execSync('choco --version', { stdio: 'ignore' });
      console.log(chalk.blue(`Installing latest Node.js via Chocolatey...`));
      execSync('choco upgrade nodejs -y', { stdio: 'inherit' });
      console.log(chalk.green(`✅ Node.js updated successfully!`));
    } catch (chocoError) {
      // If chocolatey is not available, try winget
      try {
        execSync('winget --version', { stdio: 'ignore' });
        console.log(chalk.blue(`Installing latest Node.js via Windows Package Manager...`));
        execSync('winget upgrade --id OpenJS.NodeJS', { stdio: 'inherit' });
        console.log(chalk.green(`✅ Node.js updated successfully!`));
      } catch (wingetError) {
        // If neither package manager is available, provide manual instructions
        console.log(chalk.yellow(`\n⚠️  Automatic update failed. Please update manually:`));
        console.log(chalk.cyan(`1. Visit: https://nodejs.org/`));
        console.log(chalk.cyan(`2. Download and install the latest LTS version`));
        console.log(chalk.cyan(`3. Restart your terminal`));
        console.log(chalk.cyan(`4. Run this tool again`));
        process.exit(1);
      }
    }

    console.log(chalk.green(`\n🎉 Node.js update completed!`));
    console.log(chalk.yellow(`Please restart your terminal and run this tool again.`));
    process.exit(0);

  } catch (error) {
    console.error(chalk.red(`❌ Failed to update Node.js automatically.`));
    console.log(chalk.cyan(`\nPlease update manually:`));
    console.log(chalk.cyan(`1. Visit: https://nodejs.org/`));
    console.log(chalk.cyan(`2. Download and install the latest LTS version`));
    console.log(chalk.cyan(`3. Restart your terminal`));
    console.log(chalk.cyan(`4. Run this tool again`));
    process.exit(1);
  }
}

async function main() {
  // Check Node.js version before proceeding
  await checkNodeVersion();
  console.log(chalk.cyan("\n🚀 Welcome to @yp/create-vite-app\n"));

  const { projectName } = await inquirer.prompt([
    {
      type: "input",
      name: "projectName",
      message: "Project name:",
      default: "my-app"
    }
  ]);

  const { libs } = await inquirer.prompt([
    {
      type: "checkbox",
      name: "libs",
      message: "Select libraries to include:",
      choices: [
        { name: "Redux Toolkit", value: "redux" },
        { name: "React Router", value: "router" },
        { name: "Axios", value: "axios" },
        { name: "Moment.js", value: "moment" },
        { name: "i18n (react-i18next)", value: "i18n" },
        { name: "Material UI (MUI)", value: "mui" },
        { name: "React Hook Form", value: "hookform" }
      ]
    }
  ]);

  console.log(chalk.green(`\n📦 Creating Vite React project: ${projectName}\n`));
  execSync(`npm create vite@latest ${projectName} -- --template react`, { stdio: "inherit" });

  process.chdir(projectName);

  const deps = {
    redux: "react-redux @reduxjs/toolkit",
    router: "react-router-dom",
    axios: "axios",
    moment: "moment",
    i18n: "i18next react-i18next",
    mui: "@mui/material @emotion/react @emotion/styled",
    hookform: "react-hook-form"
  };

  for (const lib of libs) {
    console.log(chalk.blue(`Installing ${lib}...`));
    execSync(`npm install ${deps[lib]}`, { stdio: "inherit" });

    const templatePath = path.join(__dirname, "templates", lib);
    if (fs.existsSync(templatePath)) {
      fs.copySync(templatePath, path.join(process.cwd(), "src"), { overwrite: true });
      console.log(chalk.yellow(`✔ Added boilerplate for ${lib}`));
    }
  }

  // Inject providers/wrappers automatically into main.jsx
  injectMain(libs);

  console.log(chalk.green("\n✅ Setup complete!"));
  console.log(chalk.cyan(`\n👉 cd ${projectName} && npm run dev\n`));
}

function injectMain(libs) {
  const mainPath = "src/main.jsx";
  if (!fs.existsSync(mainPath)) return;

  let main = fs.readFileSync(mainPath, "utf-8");
  let imports = [];
  let wrapperStart = [];
  let wrapperEnd = [];

  if (libs.includes("redux")) {
    imports.push("import { Provider } from 'react-redux'");
    imports.push("import { store } from './app/store'");
    wrapperStart.push("  <Provider store={store}>");
    wrapperEnd.unshift("  </Provider>");
  }

  if (libs.includes("mui")) {
    imports.push("import { ThemeProvider } from '@mui/material/styles'");
    imports.push("import theme from './theme/theme'");
    wrapperStart.push("  <ThemeProvider theme={theme}>");
    wrapperEnd.unshift("  </ThemeProvider>");
  }

  if (libs.includes("i18n")) {
    imports.push("import './i18n/i18n'");
  }

  if (libs.includes("router")) {
    imports.push("import AppRouter from './routes/AppRouter'");
    wrapperStart.push("  <AppRouter>");
    wrapperEnd.unshift("  </AppRouter>");
  }

  const renderMatch = /ReactDOM\.createRoot\(.*?\)\.render\([\s\S]*?\);/;
  const renderReplacement = `ReactDOM.createRoot(document.getElementById('root')).render(
${wrapperStart.join("\n")}
    <App />
${wrapperEnd.join("\n")}
);`;

  main = main.replace(renderMatch, renderReplacement);
  main = imports.join("\n") + "\n" + main;
  fs.writeFileSync(mainPath, main);
}

main().catch(err => {
  console.error(chalk.red("❌ Error:"), err);
  process.exit(1);
});
