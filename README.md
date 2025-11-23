# @yp/create-vite-app

🚀 A CLI tool to quickly create Vite React applications with pre-configured popular libraries and boilerplate code.

## Features

- ✅ **Node.js Version Check**: Automatically detects incompatible Node.js versions and offers to update
- ⚡ **Vite-Powered**: Creates fast, modern React applications using Vite
- 📦 **Pre-configured Libraries**: Choose from popular React libraries with ready-to-use boilerplate
- 🔧 **Auto-Configuration**: Automatically sets up providers and imports in your main.jsx
- 🎨 **Interactive Setup**: User-friendly prompts to customize your project

## Supported Libraries

- **Redux Toolkit** - State management with pre-configured store and counter slice
- **React Router** - Client-side routing with example router setup
- **Axios** - HTTP client with service layer boilerplate
- **Moment.js** - Date manipulation library
- **i18n (react-i18next)** - Internationalization with English and Hebrew translations
- **Material UI (MUI)** - React component library with custom theme
- **React Hook Form** - Form handling with validation examples

## Prerequisites

- Node.js 20.19+ or 22.12+ (the tool will check and help you update if needed)
- npm (comes with Node.js)

## Installation

## Use local source without publishing:
```bash
cd e:\....\create-vite-app
npm install
npm link     # makes global symlink
# then
@yp/create-vite-app --help
```

### Or Global Installation if publish in local NPM registry
```bash
npm install -g @yp/create-vite-app
```

### Direct Usage (npx)
```bash
npx @yp/create-vite-app
```

## Usage

1. Run the tool:
```bash
@yp/create-vite-app
```

2. Follow the interactive prompts:
   - Enter your project name
   - Select the libraries you want to include
   - Wait for the setup to complete

3. Navigate to your project and start developing:
```bash
cd your-project-name
npm run dev
```

## Example

```bash
$ @yp/create-vite-app

🚀 Welcome to @yp/create-vite-app

? Project name: my-awesome-app
? Select libraries to include: 
 ◉ Redux Toolkit
 ◉ React Router
 ◉ Material UI (MUI)
 ◯ Axios
 ◯ Moment.js
 ◯ i18n (react-i18next)
 ◯ React Hook Form

📦 Creating Vite React project: my-awesome-app
✔ Added boilerplate for Redux Toolkit
✔ Added boilerplate for React Router  
✔ Added boilerplate for Material UI

✅ Setup complete!
👉 cd my-awesome-app && npm run dev
```

## What Gets Generated

### Base Vite React App
- Clean Vite React template
- Modern build tooling
- Hot module replacement
- Fast development server

### Library-Specific Boilerplate

#### Redux Toolkit
- `src/app/store.js` - Configured Redux store
- `src/app/slices/counterSlice.js` - Example counter slice
- Auto-configured Provider in main.jsx

#### React Router
- `src/routes/AppRouter.jsx` - Router setup with example routes
- Auto-configured in main.jsx

#### Material UI
- `src/theme/theme.js` - Custom MUI theme
- Auto-configured ThemeProvider in main.jsx

#### Axios
- `src/services/axios.js` - Configured Axios instance with interceptors

#### i18n
- `src/i18n/i18n.js` - i18next configuration
- `src/locales/en/translation.json` - English translations
- `src/locales/he/translation.json` - Hebrew translations
- Auto-imported in main.jsx

#### React Hook Form
- `src/components/FormExample.jsx` - Form component with validation

## Node.js Version Management

The tool automatically checks your Node.js version and:
- ✅ Continues if compatible (20.19+ or 22.12+)
- ❌ Prompts to update if incompatible
- 🔧 Attempts automatic update via package managers:
  - Chocolatey (Windows)
  - Windows Package Manager (winget)
- 📋 Provides manual installation instructions if auto-update fails

## Development

### Local Development
```bash
git clone https://github.com/yourusername/@yp/create-vite-app.git
cd @yp/create-vite-app
npm install
npm link
```

### Testing
```bash
@yp/create-vite-app
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Jonathan Penia** - Initial work

## Acknowledgments

- Built on top of [Vite](https://vitejs.dev/)
- Inspired by create-react-app and similar scaffolding tools
- Thanks to all the maintainers of the included libraries

---

⭐ If you find this tool useful, please consider giving it a star on GitHub!