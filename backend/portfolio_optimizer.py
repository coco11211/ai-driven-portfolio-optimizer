import numpy as np
import pandas as pd
from scipy.optimize import minimize
from typing import List, Dict, Optional
import warnings

warnings.filterwarnings('ignore')


class PortfolioOptimizer:
    """
    AI-driven portfolio optimizer using Modern Portfolio Theory
    """

    def __init__(self):
        self.risk_free_rate = 0.02  # 2% risk-free rate

    def calculate_returns(self, data: pd.DataFrame) -> pd.DataFrame:
        """Calculate daily returns"""
        return data.pct_change().dropna()

    def calculate_metrics(self, weights: np.array, returns: pd.DataFrame) -> Dict:
        """Calculate portfolio metrics"""
        portfolio_return = np.sum(returns.mean() * weights) * 252
        portfolio_std = np.sqrt(np.dot(weights.T, np.dot(returns.cov() * 252, weights)))
        sharpe_ratio = (portfolio_return - self.risk_free_rate) / portfolio_std

        return {
            'return': float(portfolio_return),
            'volatility': float(portfolio_std),
            'sharpe_ratio': float(sharpe_ratio)
        }

    def negative_sharpe(self, weights: np.array, returns: pd.DataFrame) -> float:
        """Negative Sharpe ratio for minimization"""
        metrics = self.calculate_metrics(weights, returns)
        return -metrics['sharpe_ratio']

    def portfolio_volatility(self, weights: np.array, returns: pd.DataFrame) -> float:
        """Calculate portfolio volatility"""
        return self.calculate_metrics(weights, returns)['volatility']

    def optimize(
        self,
        data: pd.DataFrame,
        symbols: List[str],
        risk_tolerance: str = "moderate",
        target_return: Optional[float] = None
    ) -> Dict:
        """
        Optimize portfolio using Modern Portfolio Theory
        """
        returns = self.calculate_returns(data)
        n_assets = len(symbols)

        # Initial guess: equal weights
        initial_weights = np.array([1.0 / n_assets] * n_assets)

        # Constraints: weights sum to 1
        constraints = {'type': 'eq', 'fun': lambda x: np.sum(x) - 1}

        # Bounds: 0 <= weight <= 1 (no short selling)
        bounds = tuple((0, 1) for _ in range(n_assets))

        # Risk tolerance adjustments
        risk_params = {
            'conservative': {'max_allocation': 0.3, 'target_vol': 0.10},
            'moderate': {'max_allocation': 0.5, 'target_vol': 0.15},
            'aggressive': {'max_allocation': 0.7, 'target_vol': 0.25}
        }

        params = risk_params.get(risk_tolerance, risk_params['moderate'])

        # Adjust bounds based on risk tolerance
        bounds = tuple((0, params['max_allocation']) for _ in range(n_assets))

        # Optimization
        if target_return:
            # Minimize volatility for target return
            def return_constraint(weights):
                return self.calculate_metrics(weights, returns)['return'] - target_return

            constraints = [
                {'type': 'eq', 'fun': lambda x: np.sum(x) - 1},
                {'type': 'eq', 'fun': return_constraint}
            ]
            result = minimize(
                self.portfolio_volatility,
                initial_weights,
                args=(returns,),
                method='SLSQP',
                bounds=bounds,
                constraints=constraints
            )
        else:
            # Maximize Sharpe ratio
            result = minimize(
                self.negative_sharpe,
                initial_weights,
                args=(returns,),
                method='SLSQP',
                bounds=bounds,
                constraints=constraints
            )

        # Get optimal weights
        optimal_weights = result.x

        # Calculate metrics for optimal portfolio
        metrics = self.calculate_metrics(optimal_weights, returns)

        # Generate efficient frontier
        efficient_frontier = self.generate_efficient_frontier(returns, n_points=50)

        return {
            'optimal_weights': {
                symbols[i]: float(optimal_weights[i])
                for i in range(len(symbols))
            },
            'metrics': metrics,
            'efficient_frontier': efficient_frontier,
            'risk_tolerance': risk_tolerance
        }

    def generate_efficient_frontier(
        self,
        returns: pd.DataFrame,
        n_points: int = 50
    ) -> List[Dict]:
        """Generate efficient frontier"""
        n_assets = len(returns.columns)
        target_returns = np.linspace(
            returns.mean().min() * 252,
            returns.mean().max() * 252,
            n_points
        )

        efficient_frontier = []

        for target in target_returns:
            try:
                initial_weights = np.array([1.0 / n_assets] * n_assets)

                def return_constraint(weights):
                    return self.calculate_metrics(weights, returns)['return'] - target

                constraints = [
                    {'type': 'eq', 'fun': lambda x: np.sum(x) - 1},
                    {'type': 'eq', 'fun': return_constraint}
                ]

                bounds = tuple((0, 1) for _ in range(n_assets))

                result = minimize(
                    self.portfolio_volatility,
                    initial_weights,
                    args=(returns,),
                    method='SLSQP',
                    bounds=bounds,
                    constraints=constraints
                )

                if result.success:
                    metrics = self.calculate_metrics(result.x, returns)
                    efficient_frontier.append({
                        'return': metrics['return'],
                        'volatility': metrics['volatility']
                    })
            except:
                continue

        return efficient_frontier

    def analyze_portfolio(
        self,
        portfolio,
        historical_data: pd.DataFrame,
        current_prices: Dict[str, float]
    ) -> Dict:
        """Analyze existing portfolio"""
        symbols = [asset.symbol for asset in portfolio.assets]
        allocations = [asset.allocation for asset in portfolio.assets]

        returns = self.calculate_returns(historical_data)

        # Normalize allocations
        total_allocation = sum(allocations)
        weights = np.array([a / total_allocation for a in allocations])

        # Calculate metrics
        metrics = self.calculate_metrics(weights, returns)

        # Calculate current value
        total_value = 0
        asset_values = {}
        for asset in portfolio.assets:
            if asset.symbol in current_prices:
                value = asset.shares * current_prices[asset.symbol]
                total_value += value
                asset_values[asset.symbol] = value

        # Calculate performance
        performance = (total_value - portfolio.initial_investment) / portfolio.initial_investment

        # Diversification score (inverse of concentration)
        herfindahl_index = np.sum(weights ** 2)
        diversification_score = (1 - herfindahl_index) * 100

        return {
            'metrics': metrics,
            'current_value': total_value,
            'initial_investment': portfolio.initial_investment,
            'total_return': performance,
            'total_return_pct': performance * 100,
            'diversification_score': float(diversification_score),
            'asset_values': asset_values,
            'recommendations': self.generate_recommendations(weights, metrics, symbols)
        }

    def generate_recommendations(
        self,
        weights: np.array,
        metrics: Dict,
        symbols: List[str]
    ) -> List[str]:
        """Generate portfolio recommendations"""
        recommendations = []

        # Check diversification
        max_weight = np.max(weights)
        if max_weight > 0.5:
            max_idx = np.argmax(weights)
            recommendations.append(
                f"High concentration in {symbols[max_idx]} ({max_weight*100:.1f}%). Consider diversifying."
            )

        # Check volatility
        if metrics['volatility'] > 0.25:
            recommendations.append(
                "Portfolio volatility is high. Consider adding more stable assets."
            )
        elif metrics['volatility'] < 0.08:
            recommendations.append(
                "Portfolio is very conservative. Consider adding growth assets for better returns."
            )

        # Check Sharpe ratio
        if metrics['sharpe_ratio'] < 0.5:
            recommendations.append(
                "Low risk-adjusted returns. Consider rebalancing to improve Sharpe ratio."
            )

        # Check number of assets
        if len(symbols) < 5:
            recommendations.append(
                "Limited diversification. Consider adding more assets (recommended: 8-15)."
            )

        if not recommendations:
            recommendations.append("Portfolio is well-balanced. Continue monitoring performance.")

        return recommendations

    def backtest(
        self,
        data: pd.DataFrame,
        symbols: List[str],
        risk_tolerance: str = "moderate"
    ) -> Dict:
        """Backtest portfolio strategy"""
        # Split data into training and testing
        split_idx = int(len(data) * 0.7)
        train_data = data[:split_idx]
        test_data = data[split_idx:]

        # Optimize on training data
        train_returns = self.calculate_returns(train_data)
        n_assets = len(symbols)
        initial_weights = np.array([1.0 / n_assets] * n_assets)

        constraints = {'type': 'eq', 'fun': lambda x: np.sum(x) - 1}
        bounds = tuple((0, 1) for _ in range(n_assets))

        result = minimize(
            self.negative_sharpe,
            initial_weights,
            args=(train_returns,),
            method='SLSQP',
            bounds=bounds,
            constraints=constraints
        )

        optimal_weights = result.x

        # Test on out-of-sample data
        test_returns = self.calculate_returns(test_data)
        test_metrics = self.calculate_metrics(optimal_weights, test_returns)

        # Calculate cumulative returns
        portfolio_returns = (test_returns * optimal_weights).sum(axis=1)
        cumulative_returns = (1 + portfolio_returns).cumprod()

        return {
            'test_metrics': test_metrics,
            'weights': {symbols[i]: float(optimal_weights[i]) for i in range(len(symbols))},
            'cumulative_returns': cumulative_returns.tolist(),
            'max_drawdown': self.calculate_max_drawdown(cumulative_returns)
        }

    def calculate_max_drawdown(self, cumulative_returns: pd.Series) -> float:
        """Calculate maximum drawdown"""
        running_max = cumulative_returns.cummax()
        drawdown = (cumulative_returns - running_max) / running_max
        return float(drawdown.min())
