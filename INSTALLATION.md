# Installation Guide - AI Portfolio Optimizer

This guide will help you install and run the AI Portfolio Optimizer on Windows 11.

## System Requirements

- **Operating System**: Windows 11 (or Windows 10)
- **RAM**: Minimum 4 GB (8 GB recommended)
- **Disk Space**: 500 MB free space
- **Internet**: Required for downloading market data

## Prerequisites

Before installing the application, you need to install:

### 1. Node.js

1. Download Node.js from https://nodejs.org/
2. Install the LTS version (v18 or higher)
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### 2. Python

1. Download Python from https://www.python.org/downloads/
2. Install Python 3.9 or higher
3. **Important**: Check "Add Python to PATH" during installation
4. Verify installation:
   ```bash
   python --version
   pip --version
   ```

## Quick Start (Development)

### Step 1: Download the Code

```bash
git clone <repository-url>
cd ai-driven-portfolio-optimizer
```

### Step 2: Install Dependencies

Install frontend dependencies:
```bash
npm install
```

Install backend dependencies:
```bash
cd backend
pip install -r requirements.txt
cd ..
```

### Step 3: Run the Application

Start everything at once:
```bash
npm run dev
```

The application will:
1. Start the Python backend server on port 8000
2. Start the React development server on port 5173
3. Launch the Electron window

## Production Installation

### Option 1: Use Pre-built Installer (Recommended)

1. Download `AI-Portfolio-Optimizer-Setup-1.0.0.exe` from releases
2. Run the installer
3. Follow the installation wizard
4. Launch from Start Menu or Desktop shortcut

### Option 2: Build from Source

1. Clone and install dependencies (see Quick Start above)

2. Build the application:
   ```bash
   npm run build:win
   ```

3. Find the installer in the `dist` folder:
   ```
   dist/AI Portfolio Optimizer-Setup-1.0.0.exe
   ```

4. Run the installer

## Troubleshooting Installation

### Python Not Found

**Error**: `python is not recognized as an internal or external command`

**Solution**:
1. Reinstall Python and check "Add Python to PATH"
2. Or manually add Python to PATH:
   - Search for "Environment Variables" in Windows
   - Add Python installation directory to PATH
   - Restart terminal

### Port Already in Use

**Error**: `Port 8000 is already in use`

**Solution**:
1. Close any application using port 8000
2. Or change the port in `backend/main.py`:
   ```python
   uvicorn.run(app, host="127.0.0.1", port=8001)
   ```

### Dependencies Installation Failed

**Error**: `npm install` fails

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

**Error**: `pip install` fails

**Solution**:
```bash
# Upgrade pip
python -m pip install --upgrade pip

# Install dependencies one by one to identify the problem
pip install fastapi
pip install uvicorn
# ... etc
```

### Module Not Found Errors

**Error**: `ModuleNotFoundError: No module named 'fastapi'`

**Solution**:
Ensure you're in the correct directory and install backend dependencies:
```bash
cd backend
pip install -r requirements.txt
```

### Electron Won't Start

**Error**: Electron window doesn't open

**Solution**:
1. Ensure both backend and frontend are running
2. Check console for errors
3. Try running components separately:
   ```bash
   # Terminal 1
   npm run start:backend

   # Terminal 2
   npm run start:react

   # Terminal 3
   npm run start:electron
   ```

## Verifying Installation

After installation, verify everything works:

1. **Open the application**
2. **Check the Dashboard** - Should see the interface
3. **Go to Optimizer** - Add some stock symbols (AAPL, MSFT, GOOGL)
4. **Run Optimization** - Should complete successfully
5. **Create Portfolio** - Test creating and saving a portfolio

If all steps work, your installation is successful!

## Updating the Application

### Development Version

```bash
git pull
npm install
cd backend
pip install -r requirements.txt
cd ..
```

### Production Version

Download and run the latest installer. It will update your installation.

## Uninstalling

### Windows Installer Version

1. Go to Settings > Apps > Installed Apps
2. Find "AI Portfolio Optimizer"
3. Click Uninstall

### Development Version

Simply delete the project folder:
```bash
rm -rf ai-driven-portfolio-optimizer
```

## Next Steps

After installation:
1. Read the [README.md](README.md) for usage instructions
2. Check out the Dashboard to get started
3. Create your first portfolio
4. Run the optimizer to find optimal allocations

## Getting Help

If you encounter issues:
1. Check this troubleshooting guide
2. Review error messages carefully
3. Search for similar issues on GitHub
4. Open a new issue with details about your problem

---

**Need More Help?**

- Documentation: See README.md
- Issues: Open on GitHub
- Version: 1.0.0
