# AI Portfolio Optimizer

A production-ready Windows 11 desktop application for AI-driven portfolio optimization using Modern Portfolio Theory. Built with Electron, React, TypeScript, and Python.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)

## Features

- **AI-Driven Optimization**: Uses Modern Portfolio Theory to find optimal asset allocations
- **Portfolio Management**: Create, edit, and manage multiple investment portfolios
- **Risk Analysis**: Comprehensive risk and performance metrics including Sharpe ratio, volatility, and returns
- **Visual Analytics**: Interactive charts and graphs for portfolio analysis
- **Efficient Frontier**: Visualize risk-return tradeoffs
- **Real-time Data**: Fetches live stock market data via Yahoo Finance
- **Backtesting**: Test portfolio strategies on historical data
- **AI Recommendations**: Get intelligent suggestions for portfolio rebalancing

## Technology Stack

### Frontend
- **Electron**: Cross-platform desktop application framework
- **React 18**: Modern UI library
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first styling
- **Recharts**: Data visualization
- **Vite**: Fast build tool

### Backend
- **Python 3.x**: Core backend language
- **FastAPI**: High-performance API framework
- **NumPy & Pandas**: Data analysis and numerical computing
- **Scikit-learn**: Machine learning algorithms
- **SciPy**: Scientific computing and optimization
- **YFinance**: Stock market data
- **SQLite**: Lightweight database

## Installation

### Prerequisites

- Node.js (v18 or higher)
- Python 3.9 or higher
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-driven-portfolio-optimizer
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   cd ..
   ```

## Running the Application

### Development Mode

1. **Start the backend server**
   ```bash
   npm run start:backend
   ```

2. **Start the frontend (in a new terminal)**
   ```bash
   npm run start:react
   ```

3. **Start Electron (in a new terminal)**
   ```bash
   npm run start:electron
   ```

Or run everything at once:
```bash
npm run dev
```

### Production Build

Build the Windows installer:
```bash
npm run build:win
```

The installer will be created in the `dist` folder.

## Usage Guide

### 1. Dashboard
- View overview of your portfolios
- See key metrics: total value, returns, Sharpe ratio, diversification
- Get AI-powered recommendations
- Quick access to all features

### 2. Portfolio Optimizer
- Add stock symbols for optimization
- Select risk tolerance (Conservative, Moderate, Aggressive)
- Run AI optimization to find optimal allocations
- View efficient frontier chart
- See expected returns, volatility, and Sharpe ratio

### 3. Portfolio Management
- Create new portfolios
- Add assets with allocations
- Track initial investments
- View all saved portfolios
- Delete portfolios

### 4. Portfolio Analysis
- Select any saved portfolio
- View detailed performance metrics
- Analyze asset allocation with pie charts
- See asset values with bar charts
- Get risk metrics and AI recommendations

### 5. Settings
- Configure risk-free rate
- Set default historical data period
- Manage data cache
- Configure notifications

## Modern Portfolio Theory

This application uses Modern Portfolio Theory (MPT) to optimize portfolios:

- **Mean-Variance Optimization**: Balances expected returns against risk (volatility)
- **Sharpe Ratio Maximization**: Finds portfolios with the best risk-adjusted returns
- **Efficient Frontier**: Identifies the set of optimal portfolios
- **Diversification Analysis**: Measures portfolio concentration
- **Risk-Adjusted Performance**: Evaluates portfolios considering both return and risk

## API Endpoints

The backend FastAPI server provides the following endpoints:

- `GET /` - API information
- `GET /health` - Health check
- `POST /api/optimize` - Optimize portfolio allocation
- `POST /api/analyze` - Analyze portfolio performance
- `GET /api/stock/{symbol}` - Get stock information
- `GET /api/stock/{symbol}/history` - Get historical price data
- `POST /api/portfolio/save` - Save portfolio
- `GET /api/portfolios` - Get all portfolios
- `GET /api/portfolio/{id}` - Get specific portfolio
- `DELETE /api/portfolio/{id}` - Delete portfolio
- `POST /api/backtest` - Backtest portfolio strategy

## Project Structure

```
ai-driven-portfolio-optimizer/
├── backend/                  # Python backend
│   ├── main.py              # FastAPI application
│   ├── portfolio_optimizer.py  # Portfolio optimization engine
│   ├── data_fetcher.py      # Stock data fetching
│   ├── database.py          # Database operations
│   └── requirements.txt     # Python dependencies
├── electron/                # Electron main process
│   ├── main.js             # Main electron file
│   └── preload.js          # Preload script
├── src/                    # React frontend
│   ├── components/         # React components
│   ├── pages/             # Page components
│   ├── services/          # API services
│   ├── types/             # TypeScript types
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── package.json           # Node dependencies
├── tsconfig.json         # TypeScript config
├── vite.config.ts        # Vite config
├── tailwind.config.js    # Tailwind config
└── README.md            # This file
```

## Building for Production

### Windows

```bash
npm run build:win
```

This creates:
- NSIS installer in `dist/`
- Portable executable
- Auto-update support

### Build Configuration

The app is configured in `package.json` under the `build` section:
- AppId: `com.portfoliooptimizer.app`
- Product Name: AI Portfolio Optimizer
- Includes bundled Python backend
- Creates desktop and start menu shortcuts

## Security Considerations

- **Local Data**: All portfolio data is stored locally in SQLite
- **No Authentication**: This is a desktop app for personal use
- **Market Data**: Uses public Yahoo Finance API
- **No Sensitive Data**: Does not store passwords or API keys

## Performance Optimization

- **Data Caching**: Stock data is cached for 15 minutes
- **Lazy Loading**: Components load on demand
- **Code Splitting**: Vendor and chart libraries are split
- **Efficient Calculations**: NumPy for fast numerical operations

## Troubleshooting

### Backend won't start
- Ensure Python 3.9+ is installed
- Check if port 8000 is available
- Verify all Python dependencies are installed

### Frontend build errors
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (requires 18+)

### Optimization fails
- Ensure at least 2 stocks are selected
- Check internet connection for data fetching
- Verify stock symbols are valid

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Disclaimer

This software is for educational and informational purposes only. It does not constitute financial advice. Always consult with a qualified financial advisor before making investment decisions.

## Support

For issues and questions:
- Open an issue on GitHub
- Check the documentation
- Review the FAQ

## Roadmap

Future enhancements:
- [ ] Multi-currency support
- [ ] More optimization algorithms (Black-Litterman, Risk Parity)
- [ ] Portfolio comparison tools
- [ ] Export reports to PDF
- [ ] Cloud sync (optional)
- [ ] Mobile companion app
- [ ] Machine learning price predictions
- [ ] News sentiment analysis

---

**Version**: 1.0.0
**Last Updated**: 2024
**Built with**: Electron, React, TypeScript, Python, FastAPI
