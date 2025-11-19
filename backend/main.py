from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import uvicorn

from portfolio_optimizer import PortfolioOptimizer
from data_fetcher import DataFetcher
from database import Database

app = FastAPI(title="AI Portfolio Optimizer API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize components
db = Database()
optimizer = PortfolioOptimizer()
data_fetcher = DataFetcher()


# Pydantic models
class Asset(BaseModel):
    symbol: str
    allocation: float
    shares: Optional[float] = 0


class Portfolio(BaseModel):
    name: str
    assets: List[Asset]
    initial_investment: float


class OptimizationRequest(BaseModel):
    symbols: List[str]
    risk_tolerance: str  # conservative, moderate, aggressive
    target_return: Optional[float] = None


class PortfolioAnalysisRequest(BaseModel):
    portfolio: Portfolio


@app.get("/")
async def root():
    return {"message": "AI Portfolio Optimizer API", "version": "1.0.0"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


@app.post("/api/optimize")
async def optimize_portfolio(request: OptimizationRequest):
    """
    Optimize portfolio allocation using Modern Portfolio Theory
    """
    try:
        # Fetch historical data
        data = await data_fetcher.fetch_historical_data(request.symbols)

        # Run optimization
        result = optimizer.optimize(
            data=data,
            symbols=request.symbols,
            risk_tolerance=request.risk_tolerance,
            target_return=request.target_return
        )

        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/analyze")
async def analyze_portfolio(request: PortfolioAnalysisRequest):
    """
    Analyze existing portfolio performance and risk
    """
    try:
        portfolio = request.portfolio
        symbols = [asset.symbol for asset in portfolio.assets]

        # Fetch current data
        data = await data_fetcher.fetch_historical_data(symbols)

        # Get current prices
        current_prices = await data_fetcher.get_current_prices(symbols)

        # Calculate portfolio metrics
        analysis = optimizer.analyze_portfolio(
            portfolio=portfolio,
            historical_data=data,
            current_prices=current_prices
        )

        return analysis
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/stock/{symbol}")
async def get_stock_info(symbol: str):
    """
    Get detailed information about a stock
    """
    try:
        info = await data_fetcher.get_stock_info(symbol)
        return info
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Stock {symbol} not found")


@app.get("/api/stock/{symbol}/history")
async def get_stock_history(symbol: str, period: str = "1y"):
    """
    Get historical price data for a stock
    """
    try:
        history = await data_fetcher.fetch_stock_history(symbol, period)
        return history
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/portfolio/save")
async def save_portfolio(portfolio: Portfolio):
    """
    Save portfolio to database
    """
    try:
        portfolio_id = await db.save_portfolio(portfolio)
        return {"id": portfolio_id, "message": "Portfolio saved successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/portfolios")
async def get_portfolios():
    """
    Get all saved portfolios
    """
    try:
        portfolios = await db.get_all_portfolios()
        return portfolios
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/portfolio/{portfolio_id}")
async def get_portfolio(portfolio_id: int):
    """
    Get specific portfolio by ID
    """
    try:
        portfolio = await db.get_portfolio(portfolio_id)
        if not portfolio:
            raise HTTPException(status_code=404, detail="Portfolio not found")
        return portfolio
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/api/portfolio/{portfolio_id}")
async def delete_portfolio(portfolio_id: int):
    """
    Delete portfolio by ID
    """
    try:
        await db.delete_portfolio(portfolio_id)
        return {"message": "Portfolio deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/backtest")
async def backtest_strategy(request: OptimizationRequest):
    """
    Backtest portfolio strategy
    """
    try:
        # Fetch historical data
        data = await data_fetcher.fetch_historical_data(request.symbols, period="5y")

        # Run backtest
        results = optimizer.backtest(
            data=data,
            symbols=request.symbols,
            risk_tolerance=request.risk_tolerance
        )

        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
