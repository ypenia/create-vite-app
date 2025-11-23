# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-20

### Added
- Initial release of @yp/create-vite-app
- Interactive CLI for creating Vite React applications
- Support for popular React libraries:
  - Redux Toolkit with pre-configured store and counter slice
  - React Router with example routing setup
  - Material UI with custom theme configuration
  - Axios with configured service layer
  - i18n (react-i18next) with English and Hebrew translations
  - React Hook Form with form validation examples
  - Moment.js for date manipulation
- Automatic Node.js version checking and update prompts
- Auto-configuration of providers and imports in main.jsx
- Boilerplate code generation for selected libraries
- Support for multiple Node.js update methods (Chocolatey, winget)
- Comprehensive error handling and user guidance

### Features
- ✅ Node.js compatibility check (requires 20.19+ or 22.12+)
- ⚡ Fast Vite-powered React applications
- 📦 Selective library installation
- 🔧 Automatic dependency management
- 🎨 Ready-to-use boilerplate code
- 🌐 Multi-language support (i18n)
- 📱 Material Design components (MUI)
- 🗂️ State management (Redux Toolkit)
- 🧭 Client-side routing (React Router)
- 📡 HTTP client setup (Axios)
- 📝 Form handling (React Hook Form)