# Weather App - CLI Practice Project

A simple command-line weather application built with Node.js to practice module management and npm dependencies.

## 📋 Project Overview

This project demonstrates:
- Installing and using external npm packages
- Command-line argument parsing with `yargs`
- Console output formatting with `chalk`
- Proper dependency management with `package.json`
- Version control best practices with `.gitignore`

## 🚀 Setup Instructions

### 1. Create and Initialize Project

```bash
# Create project directory
mkdir weather-app
cd weather-app

# Initialize npm project
npm init -y
```

### 2. Install Dependencies

```bash
# Install yargs for command-line parsing
npm install yargs

# Install specific version of chalk for colored output
npm install chalk@4.1.2
```

### 3. Create Project Files

Create the following files in your project directory:
- `app.js` - Main application code
- `.gitignore` - Git ignore rules
- `package.json` - Already created by npm init

### 4. Create Git Repository

```bash
# Initialize git repository
git init

# Create .gitignore file
# (Add node_modules to it)

# Add and commit files
git add .
git commit -m "Initial commit: Weather app with yargs and chalk"

# Connect to GitHub (replace with your repo URL)
git remote add origin https://github.com/yourusername/practice-using-modules-YourName-L.git
git branch -M main
git push -u origin main
```

## 💻 Usage

Run the app with a city name:

```bash
node app.js --city="New York"
node app.js --city="Los Angeles"
node app.js --city="Chicago"
node app.js --city="Miami"
node app.js --city="Seattle"
node app.js -c "Boston"  # Using alias
```

Get help:
```bash
node app.js --help
```

## 🧪 Testing Dependency Reinstallation

To verify that dependencies can be restored from `package.json`:

```bash
# Delete node_modules
rm -rf node_modules

# Reinstall all dependencies
npm install

# Test the app
node app.js --city="Chicago"
```

## 📦 Dependencies

- **yargs** (^17.7.2) - Command-line argument parser
- **chalk** (^4.1.2) - Terminal string styling

## 📚 Key Concepts Explained

### Purpose of package.json
- Acts as a manifest for the project
- Lists all dependencies and their versions
- Enables easy project sharing and setup
- Stores project metadata and scripts
- Ensures consistency across environments

### Why Exclude node_modules from Version Control
- **Size**: Can contain thousands of files (100+ MB)
- **Regenerable**: Can be recreated from package.json
- **Platform-specific**: May contain OS-specific binaries
- **Performance**: Slows down git operations
- **Redundant**: Dependencies already listed in package.json

### How npm install Works
1. Reads `package.json` to identify required packages
2. Downloads packages from npm registry
3. Installs them in `node_modules` directory
4. Creates/updates `package-lock.json` for version locking
5. Ensures all team members use identical dependency versions

## 🎯 Supported Cities

The app has simulated data for:
- New York
- Los Angeles
- Chicago
- Miami
- Seattle
- Any other city (returns default weather)

## 📝 License

ISC

## 👤 Author

Muktar C
