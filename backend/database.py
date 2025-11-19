import sqlite3
import json
from typing import List, Dict, Optional
from datetime import datetime
import aiosqlite


class Database:
    """
    SQLite database for storing portfolios
    """

    def __init__(self, db_path: str = "portfolios.db"):
        self.db_path = db_path
        self.init_db()

    def init_db(self):
        """Initialize database with required tables"""
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS portfolios (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                initial_investment REAL NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)

        cursor.execute("""
            CREATE TABLE IF NOT EXISTS assets (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                portfolio_id INTEGER NOT NULL,
                symbol TEXT NOT NULL,
                allocation REAL NOT NULL,
                shares REAL DEFAULT 0,
                FOREIGN KEY (portfolio_id) REFERENCES portfolios (id) ON DELETE CASCADE
            )
        """)

        conn.commit()
        conn.close()

    async def save_portfolio(self, portfolio) -> int:
        """Save portfolio to database"""
        async with aiosqlite.connect(self.db_path) as db:
            # Insert portfolio
            cursor = await db.execute(
                """
                INSERT INTO portfolios (name, initial_investment)
                VALUES (?, ?)
                """,
                (portfolio.name, portfolio.initial_investment)
            )

            portfolio_id = cursor.lastrowid

            # Insert assets
            for asset in portfolio.assets:
                await db.execute(
                    """
                    INSERT INTO assets (portfolio_id, symbol, allocation, shares)
                    VALUES (?, ?, ?, ?)
                    """,
                    (portfolio_id, asset.symbol, asset.allocation, asset.shares or 0)
                )

            await db.commit()
            return portfolio_id

    async def get_all_portfolios(self) -> List[Dict]:
        """Get all portfolios"""
        async with aiosqlite.connect(self.db_path) as db:
            db.row_factory = aiosqlite.Row

            cursor = await db.execute(
                "SELECT * FROM portfolios ORDER BY updated_at DESC"
            )
            portfolios = await cursor.fetchall()

            result = []
            for portfolio in portfolios:
                portfolio_dict = dict(portfolio)

                # Get assets for this portfolio
                asset_cursor = await db.execute(
                    "SELECT * FROM assets WHERE portfolio_id = ?",
                    (portfolio['id'],)
                )
                assets = await asset_cursor.fetchall()

                portfolio_dict['assets'] = [dict(asset) for asset in assets]
                result.append(portfolio_dict)

            return result

    async def get_portfolio(self, portfolio_id: int) -> Optional[Dict]:
        """Get specific portfolio by ID"""
        async with aiosqlite.connect(self.db_path) as db:
            db.row_factory = aiosqlite.Row

            cursor = await db.execute(
                "SELECT * FROM portfolios WHERE id = ?",
                (portfolio_id,)
            )
            portfolio = await cursor.fetchone()

            if not portfolio:
                return None

            portfolio_dict = dict(portfolio)

            # Get assets
            asset_cursor = await db.execute(
                "SELECT * FROM assets WHERE portfolio_id = ?",
                (portfolio_id,)
            )
            assets = await asset_cursor.fetchall()

            portfolio_dict['assets'] = [dict(asset) for asset in assets]

            return portfolio_dict

    async def delete_portfolio(self, portfolio_id: int):
        """Delete portfolio by ID"""
        async with aiosqlite.connect(self.db_path) as db:
            await db.execute("DELETE FROM portfolios WHERE id = ?", (portfolio_id,))
            await db.commit()

    async def update_portfolio(self, portfolio_id: int, portfolio) -> bool:
        """Update existing portfolio"""
        async with aiosqlite.connect(self.db_path) as db:
            # Update portfolio
            await db.execute(
                """
                UPDATE portfolios
                SET name = ?, initial_investment = ?, updated_at = CURRENT_TIMESTAMP
                WHERE id = ?
                """,
                (portfolio.name, portfolio.initial_investment, portfolio_id)
            )

            # Delete old assets
            await db.execute("DELETE FROM assets WHERE portfolio_id = ?", (portfolio_id,))

            # Insert new assets
            for asset in portfolio.assets:
                await db.execute(
                    """
                    INSERT INTO assets (portfolio_id, symbol, allocation, shares)
                    VALUES (?, ?, ?, ?)
                    """,
                    (portfolio_id, asset.symbol, asset.allocation, asset.shares or 0)
                )

            await db.commit()
            return True
