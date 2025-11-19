import yfinance as yf
import pandas as pd
from typing import List, Dict
from datetime import datetime, timedelta
import asyncio


class DataFetcher:
    """
    Fetches financial data from Yahoo Finance
    """

    def __init__(self):
        self.cache = {}
        self.cache_duration = timedelta(minutes=15)

    async def fetch_historical_data(
        self,
        symbols: List[str],
        period: str = "1y"
    ) -> pd.DataFrame:
        """
        Fetch historical price data for multiple symbols
        """
        try:
            data = pd.DataFrame()

            for symbol in symbols:
                ticker = yf.Ticker(symbol)
                hist = ticker.history(period=period)

                if not hist.empty:
                    data[symbol] = hist['Close']

            return data
        except Exception as e:
            raise Exception(f"Error fetching historical data: {str(e)}")

    async def fetch_stock_history(
        self,
        symbol: str,
        period: str = "1y"
    ) -> Dict:
        """
        Fetch detailed historical data for a single stock
        """
        try:
            ticker = yf.Ticker(symbol)
            hist = ticker.history(period=period)

            if hist.empty:
                raise Exception(f"No data found for {symbol}")

            # Convert to dict format
            history = []
            for date, row in hist.iterrows():
                history.append({
                    'date': date.strftime('%Y-%m-%d'),
                    'open': float(row['Open']),
                    'high': float(row['High']),
                    'low': float(row['Low']),
                    'close': float(row['Close']),
                    'volume': int(row['Volume'])
                })

            return {
                'symbol': symbol,
                'history': history
            }
        except Exception as e:
            raise Exception(f"Error fetching stock history: {str(e)}")

    async def get_current_prices(self, symbols: List[str]) -> Dict[str, float]:
        """
        Get current prices for multiple symbols
        """
        prices = {}

        try:
            for symbol in symbols:
                ticker = yf.Ticker(symbol)
                info = ticker.info

                # Try different price fields
                price = (
                    info.get('currentPrice') or
                    info.get('regularMarketPrice') or
                    info.get('previousClose')
                )

                if price:
                    prices[symbol] = float(price)
                else:
                    # Fallback: get latest close price
                    hist = ticker.history(period='1d')
                    if not hist.empty:
                        prices[symbol] = float(hist['Close'].iloc[-1])

            return prices
        except Exception as e:
            raise Exception(f"Error fetching current prices: {str(e)}")

    async def get_stock_info(self, symbol: str) -> Dict:
        """
        Get detailed information about a stock
        """
        cache_key = f"info_{symbol}"

        # Check cache
        if cache_key in self.cache:
            cached_time, cached_data = self.cache[cache_key]
            if datetime.now() - cached_time < self.cache_duration:
                return cached_data

        try:
            ticker = yf.Ticker(symbol)
            info = ticker.info

            # Extract relevant information
            stock_info = {
                'symbol': symbol,
                'name': info.get('longName', symbol),
                'sector': info.get('sector', 'N/A'),
                'industry': info.get('industry', 'N/A'),
                'current_price': info.get('currentPrice') or info.get('regularMarketPrice'),
                'previous_close': info.get('previousClose'),
                'open': info.get('open'),
                'day_high': info.get('dayHigh'),
                'day_low': info.get('dayLow'),
                'volume': info.get('volume'),
                'market_cap': info.get('marketCap'),
                'pe_ratio': info.get('trailingPE'),
                'dividend_yield': info.get('dividendYield'),
                'beta': info.get('beta'),
                '52_week_high': info.get('fiftyTwoWeekHigh'),
                '52_week_low': info.get('fiftyTwoWeekLow'),
                'avg_volume': info.get('averageVolume'),
                'description': info.get('longBusinessSummary', ''),
            }

            # Cache the result
            self.cache[cache_key] = (datetime.now(), stock_info)

            return stock_info
        except Exception as e:
            raise Exception(f"Error fetching stock info for {symbol}: {str(e)}")

    async def search_stocks(self, query: str) -> List[Dict]:
        """
        Search for stocks by name or symbol
        Note: This is a simple implementation. For production,
        consider using a dedicated API or database
        """
        # Common stocks for demo purposes
        common_stocks = [
            {'symbol': 'AAPL', 'name': 'Apple Inc.'},
            {'symbol': 'MSFT', 'name': 'Microsoft Corporation'},
            {'symbol': 'GOOGL', 'name': 'Alphabet Inc.'},
            {'symbol': 'AMZN', 'name': 'Amazon.com Inc.'},
            {'symbol': 'TSLA', 'name': 'Tesla Inc.'},
            {'symbol': 'META', 'name': 'Meta Platforms Inc.'},
            {'symbol': 'NVDA', 'name': 'NVIDIA Corporation'},
            {'symbol': 'JPM', 'name': 'JPMorgan Chase & Co.'},
            {'symbol': 'V', 'name': 'Visa Inc.'},
            {'symbol': 'WMT', 'name': 'Walmart Inc.'},
        ]

        query = query.upper()
        results = [
            stock for stock in common_stocks
            if query in stock['symbol'] or query in stock['name'].upper()
        ]

        return results[:10]  # Return top 10 matches
