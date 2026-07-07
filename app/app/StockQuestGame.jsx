"use client";
import React, { useState, useEffect, useMemo } from "react";
import { installStorageShim } from "@/lib/storageShim";
installStorageShim();

/* ============ THEME ============ */
const T = {
  bg: "#F2F5F7",
  ink: "#16233B",
  sub: "#5A6B85",
  card: "#FFFFFF",
  line: "#D8E0EA",
  bull: "#17B26A",
  bullDark: "#0E9355",
  bear: "#F04452",
  bearDark: "#C92A38",
  gold: "#FFB020",
  goldDark: "#D98F00",
  blue: "#2E6BE6",
  blueDark: "#1E4FB8",
  locked: "#C2CCD9",
};
const FONT = `'Nunito','SF Pro Rounded',ui-rounded,'Segoe UI',system-ui,sans-serif`;

/* ============ CURRICULUM ============ */
const UNITS = [
  {
    emoji: "🏛️",
    title: "Stock Market 101",
    desc: "What stocks are and why they exist",
    lessons: [
      {
        title: "What is a stock?",
        intro:
          "A stock (or 'share') is a tiny slice of ownership in a real company. Own a share of Apple, and you literally own a piece of Apple. Let's start there.",
        questions: [
          { q: "When you buy a share of a company, you are buying…", opts: ["A loan to the company", "A small piece of ownership", "A product from the company", "A job at the company"], a: 1, ex: "A share = partial ownership. Shareholders own a slice of the business." },
          { q: "Why do companies sell shares to the public?", opts: ["To pay less tax", "To raise money to grow", "To hide their profits", "Because the law forces them"], a: 1, ex: "Selling shares raises cash for expansion without borrowing from a bank." },
          { q: "If a company has 1,000 shares and you own 100, what do you own?", opts: ["1% of the company", "10% of the company", "100% of the company", "Nothing meaningful"], a: 1, ex: "100 ÷ 1,000 = 10%. Your slice grows with the company's value." },
          { q: "A 'shareholder' generally has the right to…", opts: ["Run the office daily", "Vote on big company decisions", "Take products for free", "Fire any employee"], a: 1, ex: "Shareholders vote at general meetings and may receive dividends." },
          { q: "A company whose shares anyone can buy on an exchange is called…", opts: ["A private company", "A public (listed) company", "A government agency", "A charity"], a: 1, ex: "'Going public' via an IPO lets anyone buy its shares on an exchange." },
        ],
      },
      {
        title: "Where stocks trade",
        intro:
          "Stocks change hands on exchanges — giant organised marketplaces. You reach them through a broker app like Moomoo, and every stock has a short nickname called a ticker.",
        questions: [
          { q: "A stock exchange is best described as…", opts: ["A bank that lends money", "An organised marketplace for shares", "A government tax office", "A type of company"], a: 1, ex: "Exchanges like NYSE or Bursa Malaysia match buyers with sellers." },
          { q: "Which of these is Malaysia's stock exchange?", opts: ["NASDAQ", "Bursa Malaysia", "NYSE", "Tokyo Stock Exchange"], a: 1, ex: "Bursa Malaysia (once called KLSE) lists Malaysian companies like Maybank." },
          { q: "What is a 'ticker symbol'?", opts: ["A stock's short code, like AAPL for Apple", "The price of a stock", "A type of chart", "A trading fee"], a: 0, ex: "Tickers are short IDs: AAPL = Apple, MAYBANK = Malayan Banking." },
          { q: "What does a broker (like Moomoo) actually do?", opts: ["Sets stock prices", "Connects your orders to the exchange", "Guarantees you profits", "Prints new shares"], a: 1, ex: "Brokers are your gateway: they send your buy/sell orders to the exchange." },
          { q: "An IPO (Initial Public Offering) is when…", opts: ["A stock hits an all-time high", "A company sells shares to the public for the first time", "A company goes bankrupt", "Dividends are paid"], a: 1, ex: "An IPO is a company's stock market debut — its shares become public." },
        ],
      },
      {
        title: "Why prices move",
        intro:
          "Stock prices aren't set by anyone. They move every second based on one thing: how much buyers are willing to pay vs how much sellers will accept.",
        questions: [
          { q: "What makes a stock price rise?", opts: ["The company demands it", "More people want to buy than sell", "The government raises it", "It rises automatically each year"], a: 1, ex: "Prices are pure supply and demand. More eager buyers → price up." },
          { q: "A company reports much higher profits than expected. Its stock will likely…", opts: ["Rise, as investors get optimistic", "Always fall", "Stay exactly the same", "Be delisted"], a: 0, ex: "Good earnings surprises attract buyers. (Markets react to news vs expectations.)" },
          { q: "A stock market index (like the S&P 500 or FBM KLCI) measures…", opts: ["One single stock", "The combined performance of a group of stocks", "Bank interest rates", "Currency values"], a: 1, ex: "Indexes track baskets: S&P 500 = 500 big US firms; KLCI = 30 big Malaysian firms." },
          { q: "A 'bull market' means…", opts: ["Prices are broadly falling", "Prices are broadly rising", "The market is closed", "Only farm stocks trade"], a: 1, ex: "Bull = rising and optimistic. Bear = falling and fearful. Bulls charge up!" },
          { q: "Fear, hype and headlines can move prices even without new profits. This force is called…", opts: ["Market sentiment", "Dividend policy", "Compound interest", "A stock split"], a: 0, ex: "Sentiment = crowd mood. Short-term prices often follow emotion, not just facts." },
        ],
      },
    ],
  },
  {
    emoji: "📊",
    title: "Reading the Market",
    desc: "Quotes, candlesticks and placing orders",
    lessons: [
      {
        title: "Reading a quote",
        intro:
          "Open any stock in Moomoo and you'll see a wall of numbers: last price, bid, ask, volume. Each one tells you something specific. Let's decode them.",
        questions: [
          { q: "The 'bid' price is…", opts: ["The highest price buyers currently offer", "The lowest price sellers will accept", "Yesterday's closing price", "The IPO price"], a: 0, ex: "Bid = best buyer offer. Ask = best seller price. You buy at ask, sell at bid." },
          { q: "The gap between the bid and ask price is called the…", opts: ["Dividend", "Spread", "Margin", "Index"], a: 1, ex: "The spread is a hidden cost — tighter spreads mean cheaper trading." },
          { q: "'Volume' tells you…", opts: ["How loud traders shout", "How many shares changed hands", "The company's revenue", "The number of employees"], a: 1, ex: "High volume = lots of activity and easier buying/selling (liquidity)." },
          { q: "The 'last price' you see on screen is…", opts: ["The price of the most recent trade", "Tomorrow's guaranteed price", "The average this year", "The price you must pay"], a: 0, ex: "Last price = the latest completed trade. It updates constantly while markets are open." },
          { q: "'Market capitalisation' (market cap) equals…", opts: ["Share price × number of shares", "Total company debt", "Annual profit", "CEO's salary"], a: 0, ex: "Market cap = the market's price tag for the whole company." },
        ],
      },
      {
        title: "Candlestick charts",
        intro:
          "Those green and red 'candles' on charts pack four prices into one shape: open, high, low, close. Once you can read one candle, you can read any chart.",
        questions: [
          { q: "A single candlestick shows…", opts: ["Open, high, low and close prices for a period", "Only the closing price", "Company profits", "Dividend dates"], a: 0, ex: "Body = open→close. Wicks = the highest and lowest prices reached." },
          { q: "A green (or white) candle usually means…", opts: ["Price closed higher than it opened", "Price closed lower than it opened", "The market was closed", "A dividend was paid"], a: 0, ex: "Green = closed up. Red = closed down. Colour shows the period's direction." },
          { q: "The thin lines above and below a candle's body are called…", opts: ["Wicks (or shadows)", "Spreads", "Tickers", "Indexes"], a: 0, ex: "Wicks show the extremes — how high and low price travelled before closing." },
          { q: "On a 'daily' chart, each candle represents…", opts: ["One minute", "One trading day", "One year", "One trade"], a: 1, ex: "Timeframes change what a candle means: 1D chart = one candle per day." },
          { q: "A long red candle with heavy volume suggests…", opts: ["Strong selling pressure that period", "Strong buying pressure", "Nothing at all", "A guaranteed rebound"], a: 0, ex: "Big red body + high volume = sellers dominated. It's a clue, never a guarantee." },
        ],
      },
      {
        title: "Placing an order",
        intro:
          "Time to press the buy button — properly. The order type you choose decides the price you get, and markets have their own trading hours and rules.",
        questions: [
          { q: "A market order…", opts: ["Buys/sells immediately at the best available price", "Only executes at your chosen price", "Never executes", "Is only for professionals"], a: 0, ex: "Market order = speed over price. You get filled fast, at whatever the market offers." },
          { q: "A limit order…", opts: ["Executes only at your price or better", "Always executes instantly", "Costs double the fees", "Ignores your price"], a: 0, ex: "Limit order = price control. It may never fill if the market doesn't reach your price." },
          { q: "On Bursa Malaysia, shares normally trade in board lots of…", opts: ["1 share", "10 shares", "100 shares", "1,000 shares"], a: 2, ex: "1 lot = 100 shares on Bursa. A RM2.00 stock needs at least RM200 + fees." },
          { q: "US markets open 9:30am New York time. In Malaysia that's roughly…", opts: ["9:30am MYT", "Lunchtime MYT", "Late night, around 9:30–10:30pm MYT", "US stocks trade 24/7"], a: 2, ex: "US hours = 9:30pm–4am or 10:30pm–5am MYT depending on daylight saving." },
          { q: "'Fractional shares' (offered by some brokers for US stocks) let you…", opts: ["Buy less than one full share", "Skip all fees", "Own the whole company", "Avoid market risk"], a: 0, ex: "Fractional investing means you can buy US$10 of a US$500 stock." },
        ],
      },
    ],
  },
  {
    emoji: "💰",
    title: "How You Make Money",
    desc: "Capital gains, dividends, compounding",
    lessons: [
      {
        title: "Capital gains",
        intro:
          "The classic way to profit: buy low, sell high. The difference is your capital gain — but it only becomes real money when you actually sell.",
        questions: [
          { q: "A capital gain is…", opts: ["Profit from selling higher than you bought", "A monthly payment from the company", "A trading fee", "A type of tax refund"], a: 0, ex: "Buy at RM2, sell at RM3 → RM1 capital gain per share." },
          { q: "You buy at RM2.00 and the price rises to RM2.50 but you haven't sold. Your gain is…", opts: ["Realised", "Unrealised ('paper' gain)", "Taxed immediately", "Lost forever"], a: 1, ex: "Unrealised = on paper only. It becomes realised (real) when you sell." },
          { q: "You buy at RM2.00 and sell at RM2.50. Your return is…", opts: ["10%", "25%", "50%", "5%"], a: 1, ex: "Gain ÷ cost: 0.50 ÷ 2.00 = 25%. Always think in percentages, not just ringgit." },
          { q: "If a stock falls 50%, how much must it rise to get back to break-even?", opts: ["50%", "75%", "100%", "25%"], a: 2, ex: "RM100 → RM50 needs a +100% climb to return to RM100. Losses hurt more than they look." },
          { q: "Selling a stock for less than you paid creates a…", opts: ["Capital loss", "Dividend", "Bonus share", "Stock split"], a: 0, ex: "A capital loss is realised when you sell below your buy price." },
        ],
      },
      {
        title: "Dividends",
        intro:
          "Some companies share their profits with you in cash — dividends. It's how investors get paid without selling anything. Malaysia is famous for solid dividend payers.",
        questions: [
          { q: "A dividend is…", opts: ["A cash payout of company profits to shareholders", "A fee you pay the broker", "A loan from the company", "A guaranteed bonus"], a: 0, ex: "Companies may share profits as cash dividends — usually paid every quarter or half-year." },
          { q: "A stock costs RM10 and pays RM0.50 in dividends per year. Its dividend yield is…", opts: ["0.5%", "5%", "50%", "10%"], a: 1, ex: "Yield = annual dividend ÷ price: 0.50 ÷ 10 = 5% per year." },
          { q: "To receive a declared dividend, you must own the stock…", opts: ["Before its ex-dividend date", "The day the cash is paid", "For at least 10 years", "During a bull market"], a: 0, ex: "Buy on/after the ex-dividend date and that payout goes to the seller, not you." },
          { q: "REITs (like those on Bursa) are popular with income investors because they…", opts: ["Must distribute most profits as dividends", "Never lose value", "Are tax-free everywhere", "Only own tech companies"], a: 0, ex: "REITs own property (malls, offices) and pay out most rental income to holders." },
          { q: "Are dividends guaranteed?", opts: ["Yes, by law", "No — companies can cut or cancel them", "Only in the US", "Only for banks"], a: 1, ex: "Dividends depend on profits and management choice. Cuts happen in tough times." },
        ],
      },
      {
        title: "Compounding",
        intro:
          "Einstein supposedly called it the eighth wonder of the world. Compounding means your returns start earning returns — and time is its secret ingredient.",
        questions: [
          { q: "Compounding means…", opts: ["Your returns earn their own returns over time", "Buying many stocks at once", "Doubling your money yearly", "Paying fees twice"], a: 0, ex: "Reinvested gains snowball: growth on top of growth." },
          { q: "RM1,000 grows 10% in year one, then 10% again on the new total. After year two you have…", opts: ["RM1,200", "RM1,210", "RM1,100", "RM2,000"], a: 1, ex: "1,000 → 1,100 → 1,210. That extra RM10 is compounding at work." },
          { q: "The 'Rule of 72' estimates…", opts: ["How long money takes to double at a given return", "Your tax rate", "The best 72 stocks", "Market opening hours"], a: 0, ex: "72 ÷ annual return % ≈ years to double. At 8%, money doubles in ~9 years." },
          { q: "Who ends up with more at 60, all else equal?", opts: ["Start investing at 25", "Start investing at 45 with the same monthly amount", "Both equal", "Impossible to say"], a: 0, ex: "Time is compounding's fuel. Starting early usually beats investing more, later." },
          { q: "Reinvesting your dividends instead of spending them…", opts: ["Speeds up compounding", "Cancels your dividends", "Is illegal", "Only works in the US"], a: 0, ex: "Dividends buying more shares → more dividends → more shares. The snowball grows." },
        ],
      },
    ],
  },
  {
    emoji: "🔍",
    title: "Valuing a Company",
    desc: "Numbers that tell you what a stock is worth",
    lessons: [
      {
        title: "Company numbers",
        intro:
          "A stock is a business, not a lottery ticket. Three numbers reveal a lot: revenue, profit, and earnings per share (EPS).",
        questions: [
          { q: "Revenue is…", opts: ["Total money from sales, before costs", "Profit after all expenses", "The CEO's pay", "Money owed to banks"], a: 0, ex: "Revenue = the top line. It's all sales income before any costs are deducted." },
          { q: "Net profit (earnings) is…", opts: ["Revenue minus all costs and taxes", "The same as revenue", "Total company debt", "The dividend amount"], a: 0, ex: "Profit = the bottom line: what's truly left after everything is paid." },
          { q: "A company can have huge revenue but still…", opts: ["Lose money overall", "Never pay salaries", "Avoid all competition", "Own the stock exchange"], a: 0, ex: "If costs exceed revenue, it's loss-making. Growth without profit can be risky." },
          { q: "EPS (Earnings Per Share) equals…", opts: ["Net profit ÷ number of shares", "Share price ÷ dividends", "Revenue × shares", "Price × volume"], a: 0, ex: "EPS shows profit per single share — the basis for the famous P/E ratio." },
          { q: "'Large-cap', 'mid-cap' and 'small-cap' describe a company's…", opts: ["Market capitalisation (size)", "Hat size", "Dividend yield", "Age"], a: 0, ex: "Caps group companies by market value. Large-caps are usually steadier; small-caps riskier." },
        ],
      },
      {
        title: "The P/E ratio",
        intro:
          "The Price-to-Earnings ratio is the most quoted number in investing. It answers: how many years of current profit am I paying for?",
        questions: [
          { q: "P/E ratio equals…", opts: ["Share price ÷ earnings per share", "Profit ÷ expenses", "Price ÷ employees", "Payout ÷ equity"], a: 0, ex: "A RM10 stock earning RM1 per share has a P/E of 10." },
          { q: "A P/E of 20 roughly means investors pay…", opts: ["RM20 for every RM1 of annual profit", "20% in fees", "RM20 per share always", "20 shares minimum"], a: 0, ex: "Higher P/E = paying more per ringgit of profit — often betting on future growth." },
          { q: "A very high P/E usually signals…", opts: ["High growth expectations (or overpricing)", "The company is bankrupt", "A guaranteed bargain", "Low risk"], a: 0, ex: "Markets pay up for expected growth. If growth disappoints, high-P/E stocks can fall hard." },
          { q: "Comparing P/E ratios works best between…", opts: ["Companies in the same industry", "Any two random companies", "Stocks and houses", "Different currencies"], a: 0, ex: "A bank's 'normal' P/E differs from a tech firm's. Compare like with like." },
          { q: "A stock trading far above what its profits and growth justify is often called…", opts: ["Overvalued", "Undervalued", "Delisted", "Blue chip"], a: 0, ex: "Overvalued = price ran ahead of the business. Undervalued = the opposite." },
        ],
      },
      {
        title: "Growth vs value",
        intro:
          "Investors roughly split stocks into camps: fast-growing rockets, steady bargains, dependable blue chips — and the dangerous penny-stock casino.",
        questions: [
          { q: "A 'growth stock' is a company that…", opts: ["Expands revenue/profits fast, often with a high P/E", "Only pays big dividends", "Never changes price", "Is government-owned"], a: 0, ex: "Think fast expanders like tech firms — priced for the future, more volatile." },
          { q: "A 'value stock' is one that appears…", opts: ["Cheap relative to its profits and assets", "The most expensive available", "Brand new to the market", "Impossible to buy"], a: 0, ex: "Value investors hunt solid businesses the market is underpricing." },
          { q: "'Blue chip' stocks are…", opts: ["Large, established, reliable companies", "Tiny risky startups", "Stocks under RM1", "Casino companies"], a: 0, ex: "Think Maybank, Apple, Microsoft — big names with long track records." },
          { q: "Penny stocks (very cheap, tiny companies) are risky mainly because…", opts: ["They're volatile, illiquid and easily manipulated", "They're too boring", "Fees are higher by law", "They pay huge dividends"], a: 0, ex: "'Cheap' price ≠ bargain. Penny stocks can crash fast and be hard to sell." },
          { q: "Warren Buffett is best known for which approach?", opts: ["Buying great businesses at fair prices and holding long-term", "Day trading crypto", "Only buying IPOs", "Timing daily price moves"], a: 0, ex: "Buffett's value approach: quality companies, sensible prices, lots of patience." },
        ],
      },
    ],
  },
  {
    emoji: "🛡️",
    title: "Risk & Protection",
    desc: "Diversification, ETFs and your own brain",
    lessons: [
      {
        title: "Understanding risk",
        intro:
          "Every return has a price: risk. The goal isn't avoiding risk — it's taking smart risks with money you can afford to commit.",
        questions: [
          { q: "In investing, higher potential returns generally come with…", opts: ["Higher risk", "Zero risk", "Government guarantees", "Lower risk"], a: 0, ex: "Risk and return are a package deal. 'High return, no risk' = scam alarm." },
          { q: "Volatility means…", opts: ["How much and how fast prices swing", "How old a company is", "The trading fee", "Dividend frequency"], a: 0, ex: "Volatile stocks swing hard both ways. More opportunity, more stomach required." },
          { q: "Money you'll need within the next few months should be…", opts: ["Kept safe, not put in stocks", "All-in on one stock", "Used for penny stocks", "Borrowed against"], a: 0, ex: "Stocks can drop right when you need cash. Invest money you won't need soon." },
          { q: "Before investing, most experts suggest first having…", opts: ["An emergency fund (3–6 months of expenses)", "A sports car", "A margin loan", "At least RM1 million"], a: 0, ex: "An emergency cushion means you're never forced to sell investments at a bad time." },
          { q: "Investing with borrowed money (margin/leverage) is risky because…", opts: ["Losses are amplified and you can owe more than you invested", "Fees disappear", "It guarantees profit", "Brokers forbid selling"], a: 0, ex: "Leverage multiplies wins AND losses. Beginners should stay far away." },
        ],
      },
      {
        title: "Diversification & ETFs",
        intro:
          "'Don't put all your eggs in one basket' is the oldest advice in finance — and ETFs made it possible with a single click.",
        questions: [
          { q: "Diversification means…", opts: ["Spreading money across many investments", "Buying only one great stock", "Trading every day", "Avoiding stocks entirely"], a: 0, ex: "If one holding crashes, the others cushion the blow." },
          { q: "An ETF (Exchange-Traded Fund) is…", opts: ["A basket of many stocks you buy as one unit", "A single company's stock", "A type of savings account", "A government bond only"], a: 0, ex: "One ETF can hold hundreds of stocks — instant diversification, traded like a stock." },
          { q: "An S&P 500 index ETF gives you exposure to…", opts: ["About 500 of the largest US companies at once", "Only 5 companies", "Malaysian banks", "Gold bars"], a: 0, ex: "Index ETFs simply copy an index — a popular, low-fee core for beginners worldwide." },
          { q: "Owning 5 stocks that are ALL Malaysian banks is…", opts: ["Weak diversification — same sector, same risks", "Perfect diversification", "Risk-free", "Illegal"], a: 0, ex: "True diversification spans sectors, countries and asset types — not just names." },
          { q: "A key advantage of index funds/ETFs for beginners is…", opts: ["Low fees and no need to pick winners", "Guaranteed 20% yearly", "Zero volatility", "Free dividends from the broker"], a: 0, ex: "Most professional stock-pickers fail to beat the index long-term. Owning the index is powerful." },
        ],
      },
      {
        title: "Mind games",
        intro:
          "The market's biggest danger isn't a crash — it's your own emotions. FOMO, panic and overconfidence sink more portfolios than bad stocks do.",
        questions: [
          { q: "FOMO (fear of missing out) typically makes investors…", opts: ["Buy at high prices after a big run-up", "Buy low calmly", "Do more research", "Diversify better"], a: 0, ex: "Chasing hype often means buying near the top — right before the drop." },
          { q: "Panic selling during a crash usually…", opts: ["Locks in losses at the worst moment", "Protects long-term returns", "Is required by brokers", "Earns dividends"], a: 0, ex: "Markets historically recover. Sellers at the bottom turn temporary dips into permanent losses." },
          { q: "Dollar-cost averaging (DCA) means…", opts: ["Investing a fixed amount regularly regardless of price", "Buying only at all-time highs", "Selling monthly", "Converting to US dollars"], a: 0, ex: "DCA removes emotion: you automatically buy more shares when prices are low." },
          { q: "Trying to 'time the market' (predict tops and bottoms) is…", opts: ["Extremely hard — even pros consistently fail", "Easy with practice", "Guaranteed by charts", "Required for ETFs"], a: 0, ex: "'Time IN the market beats timing the market' — missing a few best days ruins returns." },
          { q: "A friend's 'sure win' hot tip should be treated as…", opts: ["A prompt to do your own research, not an order to buy", "Guaranteed profit", "Insider knowledge to act on fast", "Financial advice"], a: 0, ex: "Nobody knows for sure. Hot tips + urgency is also the classic shape of a scam." },
        ],
      },
    ],
  },
  {
    emoji: "🧰",
    title: "Your Investing Toolkit",
    desc: "Fees, taxes, currency and your personal plan",
    lessons: [
      {
        title: "Fees & currency",
        intro:
          "Small costs quietly eat big returns. Trading from Malaysia into US markets also adds one more moving part: the ringgit itself.",
        questions: [
          { q: "Broker commissions and fees matter because they…", opts: ["Directly reduce your returns on every trade", "Are always zero", "Increase your dividends", "Only apply to losses"], a: 0, ex: "Frequent trading multiplies fees. A 1% cost drag compounds into a lot over decades." },
          { q: "Besides commission, a subtle cost on every trade is…", opts: ["The bid-ask spread", "The company's rent", "Your streak count", "Candle colours"], a: 0, ex: "You buy at the ask, sell at the bid — the spread is paid silently each round trip." },
          { q: "You buy a US stock and it rises 10%, but MYR strengthens 10% vs USD. Your return in ringgit is roughly…", opts: ["Around 0%", "+20%", "+10%", "-50%"], a: 0, ex: "Currency risk: US gains can be offset (or boosted!) by MYR/USD moves." },
          { q: "Converting MYR to USD to buy US stocks usually involves…", opts: ["A currency conversion fee/spread", "No cost ever", "Government approval each trade", "A 50% tax"], a: 0, ex: "FX conversion has its own small spread/fee — factor it into cross-border investing." },
          { q: "For a long-term investor, the smartest fee strategy is…", opts: ["Trade less and prefer low-cost funds/brokers", "Trade daily to average fees", "Ignore fees entirely", "Only buy penny stocks"], a: 0, ex: "Fewer trades + low-fee products = more of the market's return stays yours." },
        ],
      },
      {
        title: "Taxes & rules (MY edition)",
        intro:
          "Good news for Malaysians: our tax rules are friendly to stock investors. But cross-border investing has catches worth knowing. (Rules change — always verify current ones.)",
        questions: [
          { q: "For individual investors in Malaysia, capital gains on Bursa-listed shares are currently…", opts: ["Not taxed", "Taxed at 30%", "Taxed at 50%", "Paid to the broker"], a: 0, ex: "Malaysia doesn't tax individuals' capital gains on listed shares — a big local advantage." },
          { q: "When a US company pays a Malaysian investor a dividend, the US typically withholds…", opts: ["30% of the dividend", "Nothing", "5%", "90%"], a: 0, ex: "US withholding tax is 30% for Malaysians. Growth-focused US stocks sidestep this drag." },
          { q: "Because of dividend withholding, some Malaysians prefer US stocks that…", opts: ["Reinvest profits for growth instead of paying dividends", "Pay the biggest dividends", "Are penny stocks", "Only trade after midnight"], a: 0, ex: "Capital gains from US stocks aren't withheld — only dividends are." },
          { q: "Keeping records of your buys, sells and dividends is important because…", opts: ["You'll need them for tracking performance and any tax matters", "Brokers delete data hourly", "It increases returns directly", "Exchanges require selfies"], a: 0, ex: "Good records = knowing your true returns and being ready if rules change." },
          { q: "Tax and market rules over time…", opts: ["Change — always check current official rules", "Never change", "Only change in the US", "Are secret"], a: 0, ex: "Example: Malaysia has recently adjusted dividend tax rules for high earners. Stay updated!" },
        ],
      },
      {
        title: "Your personal plan",
        intro:
          "Strategy beats stock picks. Let's figure out what kind of investor you might be — and how to actually start.",
        questions: [
          { q: "A long-term investor mainly aims to…", opts: ["Hold quality assets for years and let compounding work", "Profit from hourly price moves", "Never own stocks", "Beat the market daily"], a: 0, ex: "Long-term investing: less stress, lower fees, history on your side." },
          { q: "A trader, by contrast, tries to…", opts: ["Profit from short-term price swings", "Hold forever", "Avoid all charts", "Only collect dividends"], a: 0, ex: "Trading is a demanding skill with high failure rates — most beginners lose money at it." },
          { q: "For most beginners, a sensible core strategy is…", opts: ["Regularly buying diversified index ETFs long-term", "All-in on one hot stock", "Day trading with leverage", "Waiting years for the 'perfect' moment"], a: 0, ex: "Boring wins: diversified, regular, long-term. Add individual stocks as you learn more." },
          { q: "The best amount to start investing with is…", opts: ["Small — an amount you can afford to lose while learning", "Your entire savings", "Borrowed money", "Nothing until you're rich"], a: 0, ex: "Start small, learn by doing, scale up as knowledge and confidence grow." },
          { q: "The single most important habit for a new investor is…", opts: ["Consistency: keep learning and investing regularly", "Checking prices every 5 minutes", "Following hot tips fast", "Never reviewing mistakes"], a: 0, ex: "Foundation complete — now the advanced units await. Keep climbing! 🎉" },
        ],
      },
    ],
  },
  {
    emoji: "📐",
    title: "Technical Analysis",
    desc: "Reading charts like a trader",
    lessons: [
      {
        title: "Trends, support & resistance",
        intro:
          "Technical analysis studies price itself. The first skills: spotting the trend, and the invisible floors (support) and ceilings (resistance) where price tends to bounce.",
        questions: [
          { q: "An uptrend is defined by…", opts: ["A series of higher highs and higher lows", "One green candle", "High dividends", "Low volume"], a: 0, ex: "Uptrend = the market keeps making higher peaks and higher dips. Downtrend = the opposite." },
          { q: "'Support' is a price level where…", opts: ["Falling prices tend to stop and bounce up", "Prices always crash", "Trading is banned", "Dividends are paid"], a: 0, ex: "Support = a floor where buyers historically step in. It can break, though!" },
          { q: "'Resistance' is a price level where…", opts: ["Rising prices tend to stall or reverse", "Prices must rise", "The exchange closes", "Fees increase"], a: 0, ex: "Resistance = a ceiling where sellers historically appear." },
          { q: "A 'breakout' happens when price…", opts: ["Pushes decisively through support or resistance", "Stays perfectly flat", "Splits in two", "Pays a dividend"], a: 0, ex: "Breakouts past resistance (ideally on high volume) suggest a new leg of the trend." },
          { q: "The classic trend-following advice is…", opts: ["'The trend is your friend' — don't fight it", "Always trade against the trend", "Ignore all charts", "Buy only at all-time highs"], a: 0, ex: "Trading with the prevailing trend puts probability on your side. Fighting it is expensive." },
        ],
      },
      {
        title: "Moving averages",
        intro:
          "A moving average (MA) smooths the price noise into one clean line — the average of the last N days. It's the most used indicator on Earth.",
        questions: [
          { q: "A 50-day moving average is…", opts: ["The average closing price of the last 50 days", "The price 50 days ago", "A 50% discount", "The next 50 days forecast"], a: 0, ex: "MAs smooth noise so the underlying trend becomes visible." },
          { q: "Price trading ABOVE its 200-day moving average generally suggests…", opts: ["A long-term uptrend", "Bankruptcy", "A guaranteed fall", "The market is closed"], a: 0, ex: "The 200-day MA is the classic long-term health line. Above = bullish backdrop." },
          { q: "A 'golden cross' is when…", opts: ["The 50-day MA crosses above the 200-day MA", "Gold prices double", "Two candles touch", "Volume hits zero"], a: 0, ex: "Golden cross = bullish signal. Its evil twin, the 'death cross', is the bearish version." },
          { q: "Moving averages are 'lagging' indicators because they…", opts: ["Are built from past prices, so they react late", "Predict the future perfectly", "Update once a year", "Ignore prices"], a: 0, ex: "All MAs trail the action. They confirm trends; they don't predict tops and bottoms." },
          { q: "In an uptrend, price pulling back to a rising MA is often watched as…", opts: ["A potential buy-the-dip zone", "A reason to panic sell everything", "A dividend date", "A stock split"], a: 0, ex: "Trend traders often buy pullbacks to key MAs — with a plan for being wrong." },
        ],
      },
      {
        title: "Indicators & patterns",
        intro:
          "RSI, volume, and candle patterns add extra clues. But remember the golden rule: indicators describe probabilities, never certainties.",
        questions: [
          { q: "RSI (Relative Strength Index) above 70 traditionally suggests a stock is…", opts: ["Overbought — the rally may be stretched", "Bankrupt", "Guaranteed to rise more", "Paying dividends"], a: 0, ex: "RSI >70 = overbought, <30 = oversold. Stretched, not doomed — strong trends stay overbought." },
          { q: "A price breakout on HIGH volume is…", opts: ["More trustworthy than one on low volume", "Always fake", "Illegal", "Only for ETFs"], a: 0, ex: "Volume = conviction. Big moves on big volume have more real participants behind them." },
          { q: "A 'head and shoulders' pattern is watched as a possible…", opts: ["Trend reversal signal", "Shampoo advert", "Dividend announcement", "Stock split"], a: 0, ex: "Three peaks with the middle highest — a classic (imperfect) topping pattern." },
          { q: "A 'doji' candle (open ≈ close) signals…", opts: ["Indecision between buyers and sellers", "A guaranteed crash", "A holiday", "High profits"], a: 0, ex: "Tiny body = a tug-of-war ended in a draw. Context decides what happens next." },
          { q: "The healthiest way to use technical indicators is…", opts: ["As probability tools combined with risk management", "As guaranteed crystal balls", "To bet everything on one signal", "To replace all thinking"], a: 0, ex: "Pros combine signals with position sizing and stop plans. No indicator wins alone." },
        ],
      },
    ],
  },
  {
    emoji: "📑",
    title: "Financial Statements",
    desc: "Reading a company like a pro",
    lessons: [
      {
        title: "The income statement",
        intro:
          "Every listed company publishes its report card quarterly. The income statement answers: how much did it sell, spend, and truly earn?",
        questions: [
          { q: "The income statement shows a company's…", opts: ["Revenue, costs and profit over a period", "Employee birthdays", "Stock price history", "Shareholder names"], a: 0, ex: "It's the story from sales (top line) down to net profit (bottom line)." },
          { q: "Gross margin measures…", opts: ["Profit after direct production costs, as % of revenue", "Total debt", "The CEO's bonus", "Share price growth"], a: 0, ex: "High gross margin = strong pricing power. Software ~80%; supermarkets ~25%." },
          { q: "Net profit margin of 20% means…", opts: ["RM0.20 of every RM1 in sales becomes profit", "The stock rose 20%", "20% of staff quit", "Dividends are 20%"], a: 0, ex: "Margins show efficiency. Rising margins over years = a strengthening business." },
          { q: "Revenue growing 25% year-over-year (YoY) tells you…", opts: ["Sales grew a quarter vs the same period last year", "Profit is guaranteed", "The stock must rise 25%", "Costs fell 25%"], a: 0, ex: "YoY comparisons remove seasonality — compare Q4 with last year's Q4, not Q3." },
          { q: "A huge profit caused by selling a building (a 'one-off' item) should be…", opts: ["Excluded when judging the core business", "Treated as repeatable forever", "Ignored by auditors", "Paid to you directly"], a: 0, ex: "Strip out one-offs to see the real, repeatable earning power." },
        ],
      },
      {
        title: "The balance sheet",
        intro:
          "The balance sheet is a snapshot: what the company OWNS (assets), what it OWES (liabilities), and what's left for shareholders (equity).",
        questions: [
          { q: "The balance sheet equation is…", opts: ["Assets = Liabilities + Equity", "Profit = Revenue + Costs", "Price = Volume × Fees", "Cash = Debt × 2"], a: 0, ex: "Everything a company owns is funded by either borrowing or shareholders' money." },
          { q: "A high debt-to-equity ratio means the company…", opts: ["Relies heavily on borrowed money", "Has no debt", "Pays high dividends", "Is government-owned"], a: 0, ex: "Debt amplifies returns AND risk — heavy debt hurts badly when interest rates rise." },
          { q: "A big pile of cash on the balance sheet gives a company…", opts: ["Flexibility to survive downturns and invest", "An automatic stock rise", "Legal problems", "Higher fees"], a: 0, ex: "Cash-rich firms can weather storms and buy opportunities when others can't." },
          { q: "'Book value' is roughly…", opts: ["Assets minus liabilities (shareholder equity)", "The price of the annual report", "Last year's revenue", "The IPO price"], a: 0, ex: "Book value = accounting net worth. Value investors compare it with market cap." },
          { q: "When interest rates rise, heavily indebted companies usually…", opts: ["Suffer, as repayments cost more", "Benefit enormously", "Feel nothing", "Stop reporting"], a: 0, ex: "Rate rises squeeze debt-heavy firms first — check the balance sheet before buying." },
        ],
      },
      {
        title: "Cash flow",
        intro:
          "Accounting profit can be massaged. Cash cannot. The cash flow statement shows the actual money flowing in and out — pros read it first.",
        questions: [
          { q: "A company can report accounting profits yet still…", opts: ["Run out of actual cash", "Never pay taxes", "Own the exchange", "Print money"], a: 0, ex: "'Profit is an opinion, cash is a fact.' Unpaid invoices count as profit but not cash." },
          { q: "Operating cash flow measures…", opts: ["Cash generated by the core business itself", "Money from selling shares", "Bank loans received", "Office decoration costs"], a: 0, ex: "Consistently positive operating cash flow = the engine genuinely makes money." },
          { q: "Free cash flow (FCF) is…", opts: ["Operating cash flow minus capital expenditure", "Cash given away free", "Revenue before costs", "Dividend total"], a: 0, ex: "FCF = cash left after maintaining/growing the business. It funds dividends and buybacks." },
          { q: "'Capex' (capital expenditure) means spending on…", opts: ["Long-term assets like factories and equipment", "Office snacks", "Shareholder gifts", "Advertising only"], a: 0, ex: "Heavy-capex industries (airlines, telcos) must keep reinvesting just to stand still." },
          { q: "A red flag combination is rising reported profits with…", opts: ["Persistently weak or negative operating cash flow", "Rising cash flow too", "New products", "More employees"], a: 0, ex: "Profits without cash can signal aggressive accounting. Trust the cash flow statement." },
        ],
      },
    ],
  },
  {
    emoji: "⚙️",
    title: "Corporate Actions & Advanced Moves",
    desc: "Splits, buybacks, shorting and options",
    lessons: [
      {
        title: "Splits, buybacks & rights",
        intro:
          "Companies constantly reshape their own shares: splitting them, buying them back, or issuing new ones. Each move affects you differently.",
        questions: [
          { q: "In a 2-for-1 stock split, your 100 shares at RM10 become…", opts: ["200 shares at RM5 — same total value", "200 shares at RM10 — double value", "50 shares at RM20", "Zero shares"], a: 0, ex: "Splits slice the same pizza into more pieces. Value unchanged; price just looks cheaper." },
          { q: "A share buyback means the company…", opts: ["Buys its own shares back from the market", "Forces you to sell", "Issues free shares", "Closes down"], a: 0, ex: "Fewer shares outstanding → each remaining share owns more of the profits (higher EPS)." },
          { q: "Buybacks tend to support the share price because they…", opts: ["Reduce supply and boost earnings per share", "Are illegal", "Double revenue", "Pay dividends"], a: 0, ex: "Buybacks are a tax-efficient way to return cash — popular with US giants like Apple." },
          { q: "A rights issue (company sells NEW shares to raise cash) can…", opts: ["Dilute existing shareholders' ownership", "Never affect anyone", "Only happen in the US", "Guarantee profits"], a: 0, ex: "More shares = your slice shrinks unless you buy your share of the new issue." },
          { q: "A 'bonus issue' (free extra shares) makes you richer by…", opts: ["Nothing by itself — like a split, value is unchanged", "Doubling your wealth", "Tripling dividends", "Paying cash"], a: 0, ex: "Bonus issues re-slice the pizza too. Watch total value, not share count." },
        ],
      },
      {
        title: "Short selling",
        intro:
          "Yes, you can profit when stocks FALL. Short sellers borrow shares, sell them, and hope to buy back cheaper. It's powerful — and dangerous.",
        questions: [
          { q: "Short selling means…", opts: ["Selling borrowed shares hoping to rebuy cheaper", "Selling quickly", "Selling only 100 shares", "Selling to short people"], a: 0, ex: "Short at RM10, buy back at RM7 → RM3 profit per share. If it rises instead, you lose." },
          { q: "The maximum loss on a short position is…", opts: ["Unlimited — prices can rise forever", "The amount you invested", "Zero", "Capped at 10%"], a: 0, ex: "A stock can only fall to zero but can rise infinitely. Shorting risk is asymmetric." },
          { q: "A 'short squeeze' happens when…", opts: ["Rising prices force short sellers to buy back, fuelling the rise", "Shorts win big", "Markets close early", "Dividends double"], a: 0, ex: "GameStop 2021: panicked short-covering rocketed the price up 1,500%+ in weeks." },
          { q: "For beginners, short selling is…", opts: ["Best avoided until very experienced", "The safest strategy", "Required by brokers", "Free of fees"], a: 0, ex: "Borrow fees, margin calls, unlimited risk — understand it, but don't start here." },
          { q: "High 'short interest' in a stock tells you…", opts: ["Many investors are betting it will fall", "Everyone loves it", "It pays high dividends", "It cannot drop"], a: 0, ex: "Heavy shorting = strong scepticism… and raw fuel for a potential squeeze." },
        ],
      },
      {
        title: "Options (know, don't touch… yet)",
        intro:
          "Options are contracts on stocks — the market's power tools. Most beginners lose money with them, so this lesson is armour, not an invitation.",
        questions: [
          { q: "A call option gives you the right (not obligation) to…", opts: ["BUY a stock at a set price before expiry", "Sell a stock anytime", "Receive dividends forever", "Vote twice"], a: 0, ex: "Calls = bullish bets. Their value jumps if the stock rises above the strike price." },
          { q: "A put option gives you the right to…", opts: ["SELL a stock at a set price before expiry", "Buy at any price", "Delay taxes", "Split shares"], a: 0, ex: "Puts = bearish bets or insurance. They gain value when the stock falls." },
          { q: "The price you pay for an option is called the…", opts: ["Premium", "Spread", "Yield", "Margin"], a: 0, ex: "The premium is paid upfront — and can go to zero if the bet doesn't work in time." },
          { q: "Options are riskier than stocks mainly because they…", opts: ["Expire and have built-in leverage", "Pay no dividends", "Trade on weekends", "Cost millions"], a: 0, ex: "Stocks can wait out a dip. Options die on expiry day — being right too late = total loss." },
          { q: "The wisest beginner approach to options is…", opts: ["Learn the concepts; trade them only after real study & practice", "YOLO your savings on weekly calls", "Assume they're free money", "Sell naked options immediately"], a: 0, ex: "Most retail options traders lose. Master stocks first; treat options as a later chapter." },
        ],
      },
    ],
  },
  {
    emoji: "🌍",
    title: "The Big Picture",
    desc: "Interest rates, inflation and global forces",
    lessons: [
      {
        title: "Interest rates",
        intro:
          "Central banks — the US Fed, Bank Negara Malaysia — set the 'price of money'. Their decisions move every stock market on the planet.",
        questions: [
          { q: "Malaysia's central bank, which sets the OPR (Overnight Policy Rate), is…", opts: ["Bank Negara Malaysia", "Maybank", "The Federal Reserve", "Bursa Malaysia"], a: 0, ex: "BNM sets Malaysia's key rate (OPR); the Federal Reserve ('the Fed') sets America's." },
          { q: "When interest rates RISE, stocks generally face pressure because…", opts: ["Borrowing costs rise and safe savings become more attractive", "Companies earn more automatically", "Trading is banned", "Dividends are outlawed"], a: 0, ex: "Higher rates = pricier debt + tempting fixed deposits competing with stocks." },
          { q: "When central banks CUT rates, they are usually trying to…", opts: ["Stimulate borrowing, spending and the economy", "Punish investors", "Strengthen recession", "Close markets"], a: 0, ex: "Cheap money encourages growth — often a tailwind for stock markets." },
          { q: "Growth/tech stocks are often hit hardest by rate RISES because…", opts: ["Their value depends heavily on far-future profits", "They have no employees", "They pay huge dividends", "They only trade at night"], a: 0, ex: "Higher rates shrink the present value of distant future earnings — growth stocks feel it most." },
          { q: "'Don't fight the Fed' means…", opts: ["Central bank policy is a powerful market force to respect", "Sue the government", "Ignore interest rates", "Only buy US stocks"], a: 0, ex: "When the Fed floods or drains liquidity, markets usually follow. Trade with the tide." },
        ],
      },
      {
        title: "Inflation & market cycles",
        intro:
          "Economies breathe in cycles: expansion, peak, recession, recovery. Stocks dance to this rhythm — usually a few steps ahead of it.",
        questions: [
          { q: "Inflation means…", opts: ["The general rise in prices, eroding cash's buying power", "Stocks rising", "Salaries doubling", "Banks closing"], a: 0, ex: "At 4% inflation, RM100 buys only ~RM96 worth next year — a reason people invest at all." },
          { q: "One classic reason to own stocks long-term is that they…", opts: ["Historically outpace inflation over long periods", "Never fall", "Are backed by gold", "Pay fixed interest"], a: 0, ex: "Cash quietly loses to inflation; productive businesses can raise prices and grow." },
          { q: "A recession is…", opts: ["A significant, sustained decline in economic activity", "A market holiday", "A type of dividend", "A stock exchange"], a: 0, ex: "Recessions bring falling profits and gloomy markets — and historically, eventual recoveries." },
          { q: "Stock markets often bottom and recover…", opts: ["BEFORE the economy's news turns good", "Exactly when news is best", "Never", "Only in January"], a: 0, ex: "Markets are forward-looking. They price the recovery while headlines are still terrible." },
          { q: "'Defensive' sectors that hold up better in downturns include…", opts: ["Utilities, healthcare and consumer staples", "Luxury yachts only", "Meme stocks", "Penny miners"], a: 0, ex: "People keep buying electricity, medicine and food in any economy. Cyclicals (airlines, autos) swing harder." },
        ],
      },
      {
        title: "Global forces",
        intro:
          "Money flows across borders chasing returns. For a Malaysian investor, the US dollar, oil prices and world events all tug on your portfolio.",
        questions: [
          { q: "When the US dollar strengthens sharply, emerging markets like Malaysia often see…", opts: ["Foreign money flowing out, pressuring local stocks", "Automatic booms", "Closed exchanges", "Zero effect ever"], a: 0, ex: "A strong USD pulls global capital to America and strains emerging economies." },
          { q: "As a major oil & gas producer, Malaysia's market and ringgit are influenced by…", opts: ["Global oil prices", "Banana harvests", "US school holidays", "The weather in Paris"], a: 0, ex: "Oil swings hit Petronas-linked revenue, government income and market mood." },
          { q: "'Earnings season' is when…", opts: ["Most companies report quarterly results, moving prices sharply", "Farms harvest", "Markets close for a month", "Taxes are due"], a: 0, ex: "Results vs expectations cause big single-day moves — volatility spikes each season." },
          { q: "Reacting instantly to every scary geopolitical headline is usually…", opts: ["A losing strategy — markets often recover from shocks", "The pro approach", "Required by law", "Free of cost"], a: 0, ex: "Wars, elections, crises: markets wobble, then typically refocus on earnings. Panic trades cost." },
          { q: "For a Malaysian investing globally, the smartest stance on world events is…", opts: ["Stay informed, stay diversified, avoid knee-jerk trades", "Sell everything at every headline", "Ignore the world completely", "Only trust rumours"], a: 0, ex: "Diversification across countries and sectors is your shock absorber." },
        ],
      },
    ],
  },
  {
    emoji: "🧭",
    title: "Portfolio Management",
    desc: "Allocation, sizing and knowing when to sell",
    lessons: [
      {
        title: "Asset allocation",
        intro:
          "Studies suggest your MIX of assets — stocks, bonds, cash — matters more than which stocks you pick. This is the architecture of wealth.",
        questions: [
          { q: "Asset allocation means deciding…", opts: ["How to split money across stocks, bonds, cash, etc.", "Which single stock to buy", "Your broker's colour theme", "When markets open"], a: 0, ex: "The stock/bond/cash mix drives most of a portfolio's risk and long-term return." },
          { q: "A younger investor can usually hold MORE stocks because they…", opts: ["Have decades to recover from downturns", "Are smarter", "Pay no fees", "Get better prices"], a: 0, ex: "Time heals crashes. Nearer to needing the money → shift gradually toward safer assets." },
          { q: "Bonds in a portfolio mainly provide…", opts: ["Stability and income to cushion stock swings", "Maximum growth", "Lottery-style wins", "Free leverage"], a: 0, ex: "Bonds usually wobble less than stocks — the shock absorbers of a portfolio." },
          { q: "A 'core-satellite' approach means…", opts: ["A stable index-fund core plus small higher-risk side bets", "Investing in space companies", "Only satellites TV stocks", "100% cash"], a: 0, ex: "Example: 80% global index ETFs (core) + 20% individual stock picks (satellites)." },
          { q: "Rebalancing means…", opts: ["Periodically restoring your target mix by trimming winners / topping up losers", "Selling everything yearly", "Never trading again", "Doubling down on losers only"], a: 0, ex: "Rebalancing forces the discipline everyone claims to have: sell high, buy low." },
        ],
      },
      {
        title: "Position sizing & selling",
        intro:
          "Everyone obsesses over what to BUY. Professionals obsess over how MUCH to buy — and when to sell. That's where survival lives.",
        questions: [
          { q: "Position sizing is…", opts: ["Deciding how much money to put in each investment", "The font size of tickers", "A company's office size", "Your screen resolution"], a: 0, ex: "A common beginner guideline: no single stock bet so big that being wrong truly hurts you." },
          { q: "Putting 80% of your portfolio into one exciting stock is…", opts: ["Concentration risk — one mistake can devastate you", "Perfect diversification", "Required for profits", "Risk-free"], a: 0, ex: "Even great companies crash. Sizing protects you from your own confident errors." },
          { q: "The BEST reason to sell a stock is…", opts: ["Your original reason for buying (thesis) is broken", "The price dipped 2%", "A stranger said so", "It's Tuesday"], a: 0, ex: "Sell on facts: deteriorating business, better opportunity, or rebalancing — not on twitching prices." },
          { q: "A stop-loss order is designed to…", opts: ["Automatically sell if price falls to a level you set, capping losses", "Guarantee profits", "Stop all fees", "Prevent buying"], a: 0, ex: "Stops enforce discipline, though prices can gap past them in fast markets." },
          { q: "'Averaging down' (buying more as a stock falls) is wise ONLY when…", opts: ["The business remains strong and your thesis is intact", "The price is falling fast", "You feel angry", "A chatroom says so"], a: 0, ex: "Adding to a wounded great business = opportunity. Adding to a dying one = throwing good money after bad." },
        ],
      },
      {
        title: "Tracking & review",
        intro:
          "What gets measured gets improved. Great investors journal their decisions, benchmark their results, and study their own mistakes.",
        questions: [
          { q: "To judge your performance fairly, compare your returns against…", opts: ["A benchmark index like the S&P 500 or KLCI", "Your neighbour's bragging", "Random luck", "Last week only"], a: 0, ex: "If a simple index ETF beat your stock picks for years… the lesson writes itself." },
          { q: "A trade journal (recording WHY you bought/sold) helps you…", opts: ["Spot your recurring mistakes and improve", "Impress the tax office", "Raise stock prices", "Avoid all losses"], a: 0, ex: "Memory flatters us. A journal shows your real patterns: FOMO buys, panic sells, luck vs skill." },
          { q: "One profitable trade proves…", opts: ["Very little — luck dominates small samples", "You're the next Buffett", "The system works", "You should go all-in"], a: 0, ex: "Judge skill over many decisions and full market cycles, not one lucky win." },
          { q: "Checking your portfolio every few minutes usually leads to…", opts: ["Anxiety and overtrading", "Better returns", "Bigger dividends", "Lower fees"], a: 0, ex: "Long-term investors do better looking less. Set a weekly or monthly review rhythm." },
          { q: "The costs that most reliably improve returns when reduced are…", opts: ["Fees, unnecessary trading and taxes", "Coffee expenses", "Chart colours", "News subscriptions"], a: 0, ex: "You can't control markets — you CAN control costs. Every ringgit saved compounds." },
        ],
      },
    ],
  },
  {
    emoji: "🎓",
    title: "Investor Mastery",
    desc: "Research like a pro, dodge scams, graduate",
    lessons: [
      {
        title: "The research process",
        intro:
          "Before real pros buy, they investigate: the business model, its 'moat', its numbers, its leaders. Here's the checklist mindset.",
        questions: [
          { q: "The single best primary source about a listed company is its…", opts: ["Annual report & official filings", "Anonymous forum posts", "A friend's cousin", "Its logo"], a: 0, ex: "Annual reports (on Bursa/SEC websites and broker apps) contain the real audited numbers." },
          { q: "A company's 'moat' refers to its…", opts: ["Durable competitive advantage protecting profits", "Water features at HQ", "Total debt", "Share count"], a: 0, ex: "Brands, network effects, switching costs, scale — moats keep competitors out for years." },
          { q: "A stock screener is a tool that…", opts: ["Filters thousands of stocks by criteria you choose", "Blocks bad websites", "Predicts prices", "Sends dividends"], a: 0, ex: "Screen by P/E, dividend yield, growth, debt… then research the shortlist deeply." },
          { q: "Evaluating management quality includes checking…", opts: ["Track record, honesty in reports and insider ownership", "Their fashion sense", "Office snacks", "Their star signs"], a: 0, ex: "Leaders who own shares and speak plainly about mistakes tend to treat shareholders well." },
          { q: "Before buying, you should be able to explain…", opts: ["How the company makes money, in one simple paragraph", "Nothing — vibes suffice", "Only the ticker symbol", "The CEO's birthday"], a: 0, ex: "Buffett's circle of competence: if you can't explain the business, you can't judge the stock." },
        ],
      },
      {
        title: "Scams & traps",
        intro:
          "Where money gathers, predators follow. Malaysia sees plenty of investment scams — learn the red flags before they learn your bank account.",
        questions: [
          { q: "The single biggest scam red flag is…", opts: ["'Guaranteed' high returns with no risk", "Audited financial statements", "Low fees", "Boring index funds"], a: 0, ex: "Real investing has risk, always. 'Guaranteed 20% monthly' = run." },
          { q: "A pump-and-dump scheme works by…", opts: ["Hyping a cheap stock up, then insiders selling on victims", "Legally boosting dividends", "Government stimulus", "Reducing fees"], a: 0, ex: "Telegram/WhatsApp 'VIP stock groups' pushing urgent penny-stock buys are the classic vehicle." },
          { q: "A Ponzi scheme pays 'returns' using…", opts: ["New victims' deposits, not real profits", "Genuine business income", "Government grants", "Bank interest"], a: 0, ex: "It works until new money stops. Then it collapses — with your capital inside." },
          { q: "Before trusting any investment operator in Malaysia, you should check…", opts: ["The Securities Commission Malaysia's licensed list & alerts", "Their Instagram follower count", "Their car", "Their promises"], a: 0, ex: "The SC publishes licensed firms AND an investor-alert blacklist. Unlicensed = walk away." },
          { q: "Urgency pressure ('offer closes tonight!') in investing is…", opts: ["A manipulation tactic — real opportunities survive a week of thought", "Standard good practice", "A legal requirement", "A dividend signal"], a: 0, ex: "Scammers weaponise FOMO. Sleeping on a decision is a superpower." },
        ],
      },
      {
        title: "Graduation: your next steps",
        intro:
          "Final lesson of the CORE curriculum! You now know more than most people who trade real money. Here's how to convert knowledge into a lifetime of smart investing.",
        questions: [
          { q: "The safest bridge between learning and real money is…", opts: ["Paper trading (like your simulator!) before real trades", "Going all-in immediately", "Borrowing to invest", "Copying strangers"], a: 0, ex: "Practice with virtual money until your process — not luck — produces results." },
          { q: "A sensible FIRST real-money investment for most beginners is…", opts: ["A small, regular amount into a broad low-cost index ETF", "A hot penny stock", "Weekly options", "A leveraged forex bot"], a: 0, ex: "Build the diversified core first. Add individual picks as your skill grows." },
          { q: "Your investing knowledge should be…", opts: ["Continuously updated — markets and rules evolve", "Frozen after this app", "Based on one guru", "Kept secret"], a: 0, ex: "Books, annual reports, quality financial media — the learning never actually stops." },
          { q: "The correct expectation for your first years of investing is…", opts: ["Steady learning with some mistakes — aim for progress, not perfection", "Instant riches", "Zero losses ever", "Beating Buffett monthly"], a: 0, ex: "Everyone pays 'tuition' to the market. Small positions keep the tuition affordable." },
          { q: "You've completed the 12 core units. The investor's ultimate edge is…", opts: ["Patience, discipline and consistency over decades", "Secret indicators", "Trading at 3am", "Lucky charms"], a: 0, ex: "Congratulations, graduate! 🎓📈 Time and temperament beat brilliance. Six Master-Tier units await below!" },
        ],
      },
    ],
  },
  {
    emoji: "🧮",
    title: "Valuation Masterclass",
    desc: "PEG, P/B, EV/EBITDA, DCF thinking & margin of safety",
    lessons: [
      {
        title: "Beyond P/E",
        intro: "P/E is just the opening move. Different businesses need different lenses: PEG for growth stocks, P/B for banks, EV/EBITDA for debt-heavy firms, and P/S for the not-yet-profitable.",
        questions: [
          { q: "The PEG ratio divides P/E by…", opts: ["Dividend yield", "Expected earnings growth rate", "Book value", "Total debt"], a: 1, ex: "PEG ≈ 1 hints growth is fairly priced (Peter Lynch's rule of thumb). P/E 30 with 30% growth = PEG 1.0." },
          { q: "P/E 30 with 10% growth vs P/E 15 with 15% growth — which looks cheaper on PEG?", opts: ["The first (PEG 3.0)", "They're identical", "The second (PEG 1.0 vs 3.0)", "PEG can't compare companies"], a: 2, ex: "30÷10 = 3.0 vs 15÷15 = 1.0. The 'more expensive-looking' P/E can hide the cheaper growth story — and vice versa!" },
          { q: "P/B (price-to-book) is most meaningful for…", opts: ["Asset-heavy firms like banks and property companies", "Asset-light software startups", "Meme stocks", "All companies equally"], a: 0, ex: "Bank assets are financial and carried near real value, so book value means something. For brand- or code-based firms, P/B misleads." },
          { q: "EV/EBITDA beats plain P/E when comparing companies with very different…", opts: ["Logo colours", "Ticker lengths", "Founding years", "Debt levels"], a: 3, ex: "Enterprise Value includes debt and cash, so EV/EBITDA compares whole-business price tags across different capital structures." },
          { q: "A fast-growing but loss-making company is often valued with…", opts: ["P/E ratio", "P/S (price-to-sales)", "Dividend yield", "Coupon rate"], a: 1, ex: "No earnings → no P/E. Sales-based multiples fill the gap — handle with extra care, since sales aren't profits." }
        ],
      },
      {
        title: "Intrinsic Value & DCF Thinking",
        intro: "A business is worth all the cash it will ever produce, discounted back to today. You don't need a giant spreadsheet to think in DCF — just the logic.",
        questions: [
          { q: "Intrinsic value is best described as…", opts: ["The last traded price", "The sum of all future cash flows, discounted to today", "Book value only", "Whatever analysts say"], a: 1, ex: "Price is a daily opinion; intrinsic value is your estimate of what the cash-generating machine is actually worth." },
          { q: "Why is RM100 arriving next year worth less than RM100 today?", opts: ["Time value of money — today's cash can be invested to grow", "Future ringgit are illegal", "Banks refuse future money", "It isn't worth less"], a: 0, ex: "Discounting reverses compounding: cash arriving later is shrunk back to a present value." },
          { q: "Raising the discount rate in a DCF makes the calculated value…", opts: ["Higher", "Unchanged", "Lower", "Always negative"], a: 2, ex: "Future cash gets penalised harder — this is exactly why interest-rate hikes crush long-duration growth-stock valuations (Unit 10!)." },
          { q: "The biggest practical weakness of DCF models is…", opts: ["They're banned for tech stocks", "Small assumption tweaks swing the answer hugely", "They need no assumptions", "They only work in USD"], a: 1, ex: "Change growth from 8% to 10% and 'fair value' can jump 40%. Garbage assumptions in, garbage value out — use ranges, not false precision." },
          { q: "Your intrinsic value estimate is RM5; the stock trades at RM8. The disciplined move is…", opts: ["Buy fast before it rises more", "Double your estimate to match", "Short it with your savings", "Pass — price is above your value"], a: 3, ex: "Discipline means letting overpriced stocks go. There's no called strike in investing — wait for your pitch." }
        ],
      },
      {
        title: "Margin of Safety",
        intro: "Benjamin Graham's seatbelt: since your value estimate WILL be wrong sometimes, only buy with a discount big enough to survive your own errors.",
        questions: [
          { q: "Margin of safety means buying at…", opts: ["A significant discount to estimated intrinsic value", "Any price, if the company is good", "Yesterday's high", "IPO price only"], a: 0, ex: "The gap between price and value is your protection when analysis, luck, or the future goes wrong." },
          { q: "You value a stock at RM10. Demanding a 30% margin of safety, your maximum buy price is…", opts: ["RM13", "RM10", "RM7", "RM3"], a: 2, ex: "10 × (1 − 0.30) = RM7. The discount absorbs estimation errors before they hit your wallet." },
          { q: "A harder-to-predict, shakier business should demand…", opts: ["No margin at all", "A wider margin of safety", "Extra leverage", "A negative margin"], a: 1, ex: "The wider the range of possible futures, the deeper the discount you demand. Stable utilities need less buffer than moonshot startups." },
          { q: "Margin of safety chiefly protects you from…", opts: ["Dividends", "Low fees", "Diversification", "Your own estimation errors and bad luck"], a: 3, ex: "It's humility, priced in. Even great analysts are wrong often — MOS makes wrong survivable." },
          { q: "'Price is what you pay, value is what you get' is a famous line from…", opts: ["Warren Buffett", "A TikTok trading guru", "Bursa Malaysia's rulebook", "Isaac Newton"], a: 0, ex: "Buffett's core idea: price and value are different things — profit lives in the gap between them." }
        ],
      },
    ],
  },
  {
    emoji: "📐",
    title: "Ratio Analysis Power Tools",
    desc: "ROE, ROIC, DuPont & building your screening checklist",
    lessons: [
      {
        title: "Profitability Ratios",
        intro: "How well does a company turn resources into profit? ROE, ROA and ROIC are the quality dials professionals check before anything else.",
        questions: [
          { q: "ROE (Return on Equity) equals…", opts: ["Net profit ÷ shareholders' equity", "Revenue ÷ total assets", "Dividends ÷ price", "Debt ÷ equity"], a: 0, ex: "ROE answers: for each ringgit shareholders left in the business, how many sen of profit came back this year?" },
          { q: "A company can inflate its ROE — without improving the business — by…", opts: ["Paying more tax", "Piling on debt (leverage)", "Issuing more shares", "Cutting prices"], a: 1, ex: "More debt shrinks the equity base, so the same profit looks like a higher ROE. Always check HOW the ROE is achieved." },
          { q: "ROIC improves on ROE because it measures profit against…", opts: ["Only cash", "Only this month", "ALL capital used — equity AND debt", "Marketing spend"], a: 2, ex: "ROIC can't be juiced by leverage. A business earning high returns on all its capital is a genuinely good machine." },
          { q: "Buffett hunts for companies that can reinvest profits at high ROIC because…", opts: ["It compounds value like a snowball inside the company", "It guarantees dividends", "It reduces taxes to zero", "It makes tickers shorter"], a: 0, ex: "High ROIC + big reinvestment runway = internal compounding machine. That's the engine behind long-term multi-baggers." },
          { q: "Comparing ROE fairly works best…", opts: ["Between any two companies on Earth", "Within the same industry", "Between stocks and durians", "Only for banks"], a: 1, ex: "A software firm and a supermarket have naturally different capital needs. Same-industry comparison keeps the test honest." }
        ],
      },
      {
        title: "Health Ratios & DuPont",
        intro: "Profitability tells you the engine's power; health ratios tell you if the car survives a crash. DuPont analysis shows WHERE returns really come from.",
        questions: [
          { q: "The current ratio compares…", opts: ["Current assets to current liabilities", "Price to earnings", "Dividends to debt", "Revenue to employees"], a: 0, ex: "Below 1 means bills due soon exceed liquid resources — check why. Around 1.5–2 is comfortable for most industries." },
          { q: "Interest coverage (EBIT ÷ interest expense) of 8× means…", opts: ["The company pays 8% interest", "Profit covers interest payments 8 times over — comfortable", "Debt is 8× equity", "The stock will rise 8×"], a: 1, ex: "Coverage below ~3× gets uncomfortable; below 1.5× the company is working mainly for its bankers." },
          { q: "DuPont analysis breaks ROE into margin × asset turnover × …", opts: ["Dividend yield", "Beta", "Leverage", "Volume"], a: 2, ex: "Same 15% ROE can come from fat margins (luxury), fast turnover (supermarkets), or heavy debt (danger). DuPont reveals which." },
          { q: "A rising ROE driven purely by rising leverage is…", opts: ["A warning sign dressed as improvement", "Always excellent news", "Impossible", "A dividend signal"], a: 0, ex: "Borrowed-money ROE evaporates fast in downturns or rate hikes. Quality ROE comes from margins and efficiency." },
          { q: "For a quick solvency check on a non-bank company, investors often look at…", opts: ["Debt-to-equity and interest coverage together", "Logo design", "Number of outlets", "CEO's age"], a: 0, ex: "How much debt, and how easily is it serviced? Those two questions catch most balance-sheet time bombs." }
        ],
      },
      {
        title: "Your Screening Checklist",
        intro: "A screen turns 1,000 stocks into a shortlist of 10 in seconds. But remember: screens generate CANDIDATES, not decisions — research still does the deciding.",
        questions: [
          { q: "A stock screener is best used to…", opts: ["Replace all research", "Filter a huge market down to a researchable shortlist", "Predict tomorrow's prices", "Pick lottery numbers"], a: 1, ex: "Screening is step one of a funnel: filter quantitatively, then research the survivors qualitatively (Unit 12, Lesson 1)." },
          { q: "A sensible beginner quality screen might combine…", opts: ["ROE > 15%, manageable debt, 5-year profit growth, dividend record", "Lowest price only", "Coolest company name", "Highest volatility"], a: 0, ex: "Quality + affordability + consistency filters remove most junk before you spend a minute reading annual reports." },
          { q: "A stock passing every screen still requires…", opts: ["Immediate all-in buying", "Qualitative research: moat, management, industry, thesis", "Nothing further", "A lucky charm"], a: 1, ex: "Numbers can't see a dying industry, a fraud, or a genius competitor. The screen shortlists; the thinking decides." },
          { q: "The danger of tweaking screen criteria until past results look amazing is called…", opts: ["Compounding", "Overfitting / curve-fitting", "Diversification", "Dollar-cost averaging"], a: 1, ex: "A screen sculpted to explain the past often fails the future. Keep criteria simple and grounded in business logic." },
          { q: "After screening, a good habit is to…", opts: ["Keep a watchlist journal with your thesis for each candidate", "Buy everything the screen returns", "Delete the results", "Screen again hourly"], a: 0, ex: "Write the thesis BEFORE buying. Future-you can then judge whether the thesis broke — Unit 11's golden selling rule." }
        ],
      },
    ],
  },
  {
    emoji: "💵",
    title: "Income Investing Deep Dive",
    desc: "Dividend traps, REIT mastery & the dividend snowball",
    lessons: [
      {
        title: "Payout Ratios & Dividend Traps",
        intro: "A juicy yield can be a gift — or bait. The payout ratio and free cash flow tell you whether a dividend is a fortress or a facade.",
        questions: [
          { q: "The payout ratio equals…", opts: ["Dividends ÷ net earnings", "Price ÷ dividends", "Debt ÷ dividends", "Yield × volume"], a: 0, ex: "It shows what share of profit is paid out. 60% payout leaves room to grow and absorb shocks; 110% is living beyond one's means." },
          { q: "A payout ratio above 100% means the company is…", opts: ["Extra profitable", "Paying dividends it isn't earning — unsustainable long-term", "Tax-exempt", "A guaranteed buy"], a: 1, ex: "Paying more than you earn drains cash or adds debt. Sooner or later, something gets cut — usually the dividend." },
          { q: "A classic dividend trap looks like…", opts: ["A 12% yield created by a collapsing share price", "A 3% yield growing yearly", "A boring utility", "An index fund"], a: 0, ex: "Yield = dividend ÷ price. When price halves, yield doubles ON PAPER — right before the struggling company slashes the payout." },
          { q: "Beyond earnings, a durable dividend should be backed by…", opts: ["Free cash flow", "Press releases", "High P/E", "A cool logo"], a: 0, ex: "Dividends are paid in cash, not accounting profits (Unit 8, Lesson 3!). Weak FCF + fat dividend = countdown timer." },
          { q: "A cyclical company at peak earnings shows a low payout ratio. The hidden risk is…", opts: ["Earnings collapse in the down-cycle, spiking the real payout burden", "Nothing — cyclicals are safest", "Too much diversification", "Low volatility"], a: 0, ex: "Judge payout ratios across a full cycle. Peak-profit years flatter every dividend metric." }
        ],
      },
      {
        title: "REIT Mastery",
        intro: "Malaysian REITs are income favourites — but professionals look past the yield to gearing, occupancy and net property income. Let's read a REIT like a landlord.",
        questions: [
          { q: "Malaysian REITs enjoy tax transparency if they distribute at least…", opts: ["10% of income", "50% of income", "90% of income", "Nothing is required"], a: 2, ex: "Distributing 90%+ means the REIT itself avoids corporate tax — a key reason REIT yields run high." },
          { q: "A REIT's gearing ratio measures…", opts: ["Rental growth", "Debt as a share of total assets", "Number of malls", "Tenant happiness"], a: 1, ex: "Malaysian REITs face a gearing cap (around 50%). Higher gearing = more rate sensitivity — remember Unit 10!" },
          { q: "Falling occupancy at a mall REIT signals…", opts: ["Weakening rental income ahead", "Higher dividends soon", "Lower risk", "A stock split"], a: 0, ex: "Empty units pay no rent. Occupancy and rental reversion rates are the REIT equivalent of same-store sales." },
          { q: "NPI (Net Property Income) is…", opts: ["Rental income minus property operating costs", "The manager's salary", "A government tax", "Share price × units"], a: 0, ex: "NPI is the property engine's true output — before financing. Growing NPI = healthier distributions tomorrow." },
          { q: "When interest rates rise sharply, REIT prices often fall because…", opts: ["Debt costs rise AND safer yields compete with REIT payouts", "Tenants disappear instantly", "Buildings shrink", "Gearing becomes illegal"], a: 0, ex: "REITs are yield instruments with debt — double exposure to rates. The flip side: rate CUTS often lift them." }
        ],
      },
      {
        title: "The Dividend Snowball",
        intro: "Reinvested dividends buy more shares, which pay more dividends, which buy more shares. Time turns this loop into serious wealth — if you feed it quality.",
        questions: [
          { q: "A DRIP (Dividend Reinvestment Plan) automatically…", opts: ["Uses dividends to buy more shares", "Doubles your dividends", "Sells your losers", "Avoids all tax"], a: 0, ex: "Reinvestment is the compounding pedal (Unit 3, Lesson 3). Historically, reinvested dividends drove a huge share of total stock returns." },
          { q: "'Yield on cost' rises over the years when…", opts: ["A company keeps growing its dividend after you bought", "Prices fall", "You check the app daily", "Fees increase"], a: 0, ex: "Buy at RM1 with a 4 sen dividend (4%). If the payout grows to 8 sen, YOUR yield on cost is 8% — the snowball at work." },
          { q: "For long-run wealth, dividend GROWTH stocks often beat static high-yielders because…", opts: ["Growing payouts signal healthy businesses and compound faster", "High yields are illegal", "Growth stocks never fall", "Brokers prefer them"], a: 0, ex: "A 3% yield growing 10% yearly overtakes a frozen 6% yield surprisingly fast — and usually rides a stronger business." },
          { q: "Chasing the absolute highest yields on Bursa without quality checks usually delivers…", opts: ["Dividend traps and capital losses", "Guaranteed riches", "Lower risk", "Free diversification"], a: 0, ex: "The market rarely gives away 12% safely. Pair yield with payout ratios, FCF and business health — Lesson 1 of this unit!" },
          { q: "The real fuel of the dividend snowball is…", opts: ["Time and consistent reinvestment", "Daily trading", "Leverage", "Predicting rates"], a: 0, ex: "Decades × reinvestment × growing payouts = the boring miracle. Start the loop early, disturb it rarely." }
        ],
      },
    ],
  },
  {
    emoji: "🏦",
    title: "Bonds, Funds & the Malaysian Toolkit",
    desc: "Bonds & sukuk, fund fee wars, EPF/ASNB/PRS",
    lessons: [
      {
        title: "Bonds & Sukuk",
        intro: "Bonds are loans you give to governments or companies in exchange for regular payments. Malaysia adds a twist: it's the world capital of sukuk — the Shariah-compliant cousin.",
        questions: [
          { q: "Buying a bond makes you the company's…", opts: ["Part-owner", "Lender", "Employee", "Customer"], a: 1, ex: "Shareholders own; bondholders lend. Bonds pay fixed coupons and repay principal at maturity — usually calmer than stocks." },
          { q: "When market interest rates RISE, existing bond prices generally…", opts: ["Rise", "Stay fixed", "Fall", "Double"], a: 2, ex: "Old bonds paying 4% look stale when new ones pay 6%, so their price drops until yields match. Rates up = bond prices down." },
          { q: "Which bond's price swings MORE when rates change?", opts: ["A 30-year bond", "A 1-year bond", "Both identical", "Neither moves"], a: 0, ex: "Longer maturity = more future payments exposed to the new rate = bigger price sensitivity (this is 'duration')." },
          { q: "Sukuk differ from conventional bonds because they…", opts: ["Pay returns from underlying assets instead of interest, complying with Shariah", "Have no risk", "Are only for banks", "Never mature"], a: 0, ex: "Sukuk holders earn profit from real assets/ventures rather than riba (interest). Malaysia is the world's largest sukuk market. 🇲🇾" },
          { q: "In a portfolio, high-quality bonds mainly act as…", opts: ["The growth rocket", "The shock absorber that steadies stock swings", "A lottery ticket", "A fee generator"], a: 1, ex: "Unit 11's allocation lesson in practice: bonds usually zig gently when stocks zag hard." }
        ],
      },
      {
        title: "Unit Trusts vs ETFs vs Robo-Advisors",
        intro: "Same destination — a diversified portfolio — wildly different toll fees. In Malaysia the gap is dramatic: sales loads on unit trusts can eat 5% before you even start.",
        questions: [
          { q: "Malaysian unit trusts commonly charge an upfront sales load of around…", opts: ["0%", "Up to ~5% or more", "50%", "There are no fees"], a: 1, ex: "RM10,000 invested can become ~RM9,500 working money on day one — plus ~1.5–2% annual management fees. Fees compound too!" },
          { q: "The main structural advantage of ETFs over traditional unit trusts is…", opts: ["Guaranteed returns", "Government backing", "Much lower fees and exchange-traded convenience", "Zero volatility"], a: 2, ex: "Low-cost index exposure was Unit 5's lesson; ETFs deliver it for a fraction of active fund fees." },
          { q: "Robo-advisors (e.g. StashAway, Wahed) typically offer…", opts: ["Automated diversified portfolios at ~0.2–0.8% annual fees", "Free money", "Penny-stock tips", "Physical bank branches everywhere"], a: 0, ex: "Robos sit between DIY ETFs and expensive unit trusts: auto-allocation, auto-rebalancing, low-ish fees. Great training wheels." },
          { q: "A 2% annual fee difference over 30 years of compounding…", opts: ["Is negligible", "Can consume a third or more of your final wealth", "Only matters to millionaires", "Is refunded eventually"], a: 1, ex: "Fees compound in reverse. Run the Tools-tab calculator at 8% vs 6% return — the gap will shock you." },
          { q: "Before buying ANY fund, the number to hunt down is…", opts: ["The manager's horoscope", "Total expense ratio (all-in annual cost)", "The hotline number", "Font size of the brochure"], a: 1, ex: "TER bundles management and admin drag. It's the one 'guaranteed return' in investing — guaranteed to be subtracted." }
        ],
      },
      {
        title: "EPF, ASNB & PRS: Home-Ground Advantages",
        intro: "Before hunting alpha on Bursa, know your Malaysian foundations: EPF's steady dividends, ASNB's fixed-price funds, and PRS tax relief are quietly powerful.",
        questions: [
          { q: "EPF (KWSP) has historically declared annual dividends around…", opts: ["0%", "5–6%", "25%", "100%"], a: 1, ex: "Compounding at ~5–6% with high safety makes EPF a formidable retirement core — many investors fail to beat it after fees!" },
          { q: "ASNB fixed-price funds (like ASM) are popular because…", opts: ["Units hold a fixed RM1 price with distributions, so no daily price swings", "They double yearly", "They're secret", "They trade on NASDAQ"], a: 0, ex: "Fixed-price ASNB funds offer low-volatility saving with historically decent distributions — availability differs (e.g. ASB is for Bumiputera investors; ASM is open to all Malaysians)." },
          { q: "PRS (Private Retirement Schemes) sweeten saving with…", opts: ["Personal tax relief (currently up to RM3,000/yr — verify latest)", "Guaranteed 20% returns", "Free shares", "No rules at all"], a: 0, ex: "Tax relief is an instant, risk-free 'return' on contributions. Rules and amounts change — always check LHDN's current stance." },
          { q: "A sensible order of operations for a young Malaysian investor is often…", opts: ["Emergency fund → capture safe cores (EPF/ASNB) → then stocks/ETFs for growth", "Penny stocks first", "Options first", "Loans first"], a: 0, ex: "Foundations before adventure (Unit 5!). Boring pillars fund brave experiments without existential risk." },
          { q: "EPF's Members' Investment Scheme (i-Invest) allows…", opts: ["Moving part of your savings into approved funds — with eligibility limits", "Unlimited withdrawals anytime", "Buying property abroad directly", "Crypto trading"], a: 0, ex: "You can diversify part of Account 1 into approved funds. Compare fees hard — many approved funds still charge more than they earn over EPF." }
        ],
      },
    ],
  },
  {
    emoji: "🧠",
    title: "Behavioral Finance Bootcamp",
    desc: "Your brain's bugs — and the guardrails that beat them",
    lessons: [
      {
        title: "The Bias Catalogue",
        intro: "Your brain evolved for jungles, not markets. Loss aversion, anchoring and confirmation bias are firmware bugs every investor ships with — naming them is half the defence.",
        questions: [
          { q: "Loss aversion means a RM1,000 loss feels roughly…", opts: ["Twice as painful as a RM1,000 gain feels good", "Exactly like a gain", "Painless", "Half as bad"], a: 0, ex: "Kahneman's research: losses hurt ~2x. This asymmetry drives panic selling and refusing to realise mistakes." },
          { q: "Anchoring in investing often shows up as fixating on…", opts: ["Your original purchase price", "Cash flow statements", "Index weightings", "Fee tables"], a: 0, ex: "'I'll sell once it gets back to my buy price' — the market doesn't know or care what you paid. Value looks forward." },
          { q: "Confirmation bias makes investors…", opts: ["Seek only information that supports what they already believe", "Read balanced research", "Change minds easily", "Avoid all news"], a: 0, ex: "Echo chambers (and stock-tip groups) feed it. Antidote: actively hunt for the BEAR case on stocks you love." },
          { q: "Overconfidence typically peaks…", opts: ["Right after a streak of winning trades", "After losses", "Never", "Only in professionals"], a: 0, ex: "Bull markets manufacture geniuses. Distinguish skill from a rising tide before sizing up bets (Unit 11, Lesson 3)." },
          { q: "Recency bias during a crash whispers that…", opts: ["The recent fall will continue forever", "History matters", "Prices mean-revert", "Nothing changed"], a: 0, ex: "Whatever just happened FEELS permanent. Zoom out: every crash on the long-term chart looks like a blip eventually." }
        ],
      },
      {
        title: "The Disposition Effect",
        intro: "The most documented investor mistake on Earth: selling winners too early while hugging losers too long. Let's rewire it.",
        questions: [
          { q: "The disposition effect describes the tendency to…", opts: ["Sell winners quickly but cling to losers", "Sell everything yearly", "Buy only ETFs", "Follow the trend"], a: 0, ex: "Locking gains feels great; realising losses feels like admitting failure. So portfolios slowly fill with weeds, not flowers." },
          { q: "'It's not a loss until I sell' is dangerous thinking because…", opts: ["The wealth is already gone; refusing to look doesn't restore it", "Accounting forbids it", "Taxes rise", "Brokers charge extra"], a: 0, ex: "Judge each holding on FUTURE prospects at TODAY's price. Would you buy it now? If not, why hold?" },
          { q: "'The stock doesn't know you own it' means…", opts: ["Your entry price is irrelevant to the stock's future", "Stocks track their shareholders", "Anonymity matters", "Prices are random"], a: 0, ex: "Entry price is history — pure anchor. The only question: is this the best home for the money from HERE?" },
          { q: "Peter Lynch called selling winners to fund losers…", opts: ["Cutting the flowers and watering the weeds", "Smart rotation", "Rebalancing", "Tax planning"], a: 0, ex: "Structured rebalancing (Unit 11) trims by RULE. The disposition effect trims by FEELINGS — usually backwards." },
          { q: "A practical fix for the disposition effect is…", opts: ["Reviewing each holding as 'would I buy this today?'", "Never selling", "Checking prices hourly", "Hiding the app"], a: 0, ex: "The 'fresh money test' resets your frame from defending old choices to making today's best decision." }
        ],
      },
      {
        title: "Building Your Guardrails",
        intro: "You can't delete the biases — but you can build systems they can't penetrate: written rules, checklists, cooling-off periods, and automation.",
        questions: [
          { q: "A personal Investment Policy Statement (IPS) is…", opts: ["Written rules for allocation, buying and selling — set while calm", "A government form", "A broker ad", "A tax document"], a: 0, ex: "Rules written in peacetime protect you in wartime. When markets scream, you follow the document, not the adrenaline." },
          { q: "A pre-trade checklist works because it…", opts: ["Forces slow, complete thinking before fast, emotional action", "Predicts prices", "Removes all risk", "Impresses brokers"], a: 0, ex: "Pilots and surgeons use checklists for the same reason: under pressure, smart people skip steps." },
          { q: "A 24–48 hour cooling-off rule before any unplanned trade mainly defeats…", opts: ["FOMO and panic impulses", "Dividends", "Diversification", "Compounding"], a: 0, ex: "Urgency is the trademark of both scams (Unit 12) and your own worst impulses. Real opportunities survive a sleep." },
          { q: "Automating monthly investments (standing-instruction DCA) helps because…", opts: ["It removes emotion and timing decisions entirely", "It guarantees profits", "It avoids fees", "Banks pay you extra"], a: 0, ex: "The best behavioral fix is removing the behavior: automate the plan, then live your life." },
          { q: "Reviewing your trade journal (Unit 11, Lesson 3) closes the loop by…", opts: ["Showing your ACTUAL patterns so guardrails target real weaknesses", "Boosting dividends", "Impressing friends", "Reducing taxes"], a: 0, ex: "Everyone's bias mix is different. Your journal is the diagnostic scan; guardrails are the prescription. 🧠💪" }
        ],
      },
    ],
  },
  {
    emoji: "🇲🇾",
    title: "Bursa Mechanics & Market Realities",
    desc: "T+2, contra, circuit breakers, IPOs & Shariah screening",
    lessons: [
      {
        title: "Settlement, Contra & Circuit Breakers",
        intro: "Time to learn the plumbing of Bursa Malaysia: when money actually moves, the local contra habit, and the emergency brakes built into the exchange.",
        questions: [
          { q: "T+2 settlement means…", opts: ["Cash and shares officially change hands two market days after the trade", "Trades take 2 minutes", "Two trades minimum", "Taxes double"], a: 0, ex: "Buy Monday → settle Wednesday. The gap is exchange plumbing — and the window that makes contra trading possible." },
          { q: "Contra trading on Bursa means…", opts: ["Selling shares before T+2 settlement and settling only the price difference", "Trading against friends", "Short selling", "After-hours trading"], a: 0, ex: "A uniquely popular Malaysian habit — effectively 2-day speculation without full capital. Fees still apply, and contra LOSSES are very real cash." },
          { q: "For a beginner, funding positions properly (not relying on contra) matters because…", opts: ["Contra converts investing into forced short-term gambling", "Contra is illegal", "Brokers ban it", "It affects dividends"], a: 0, ex: "A 2-day deadline replaces your thesis with a coin flip. Unit 6's plan says: invest money you actually have, on your timeline." },
          { q: "Circuit breakers on Bursa are designed to…", opts: ["Pause trading temporarily during extreme index crashes so panic can cool", "Stop all profits", "Break computers", "Cap dividends"], a: 0, ex: "Staged halts (triggered at set KLCI drop levels) force a breather — markets reopen after the pause. Crash mechanics, meet Unit 5 psychology." },
          { q: "A stock flagged with an Unusual Market Activity (UMA) query…", opts: ["Deserves extra caution — the exchange is asking WHY it's moving strangely", "Is a guaranteed buy", "Gets free dividends", "Is being delisted for sure"], a: 0, ex: "UMAs often shadow pump-and-dump action (Unit 12, Lesson 2). When the referee raises an eyebrow, you should too." }
        ],
      },
      {
        title: "IPOs Without the Hype",
        intro: "New listings arrive wrapped in excitement and headlines. The prospectus — not the hype — tells you whether you're buying a business or a story.",
        questions: [
          { q: "The single most important document before subscribing to an IPO is…", opts: ["The prospectus", "A YouTube review", "The ticker announcement", "A group chat poll"], a: 0, ex: "Business model, risk factors, financials, and use of proceeds — it's all disclosed. Most subscribers never read it. Be the exception." },
          { q: "'Use of proceeds' matters because raising money for expansion differs from raising money to…", opts: ["Repay debts and cash out existing owners", "Buy equipment", "Hire engineers", "Build factories"], a: 0, ex: "Growth capital builds value; exit capital transfers risk to you. The prospectus states exactly where your ringgit goes." },
          { q: "When a hot Malaysian retail IPO is oversubscribed, allocations are decided by…", opts: ["Balloting — a lottery among applicants", "Loudest applicants", "Alphabetical order", "Broker friendship"], a: 0, ex: "Oversubscription rates make headlines ('42× subscribed!') — but hype at the door says little about the business inside." },
          { q: "A promoter share moratorium (lock-up) exists to…", opts: ["Stop insiders dumping shares immediately after listing", "Boost dividends", "Prevent trading forever", "Set the IPO price"], a: 0, ex: "Watch the calendar: when lock-ups expire, insider supply can hit the market. It's disclosed — few track it." },
          { q: "Academic studies of IPOs across markets find that, on average, they…", opts: ["Underperform the market in the years after listing", "Always double", "Never fall below IPO price", "Beat all indexes"], a: 0, ex: "First-day pops grab headlines; long-run averages disappoint. Companies list when conditions favour SELLERS — remember who's on the other side." }
        ],
      },
      {
        title: "Shariah Screening & i-Investing",
        intro: "Malaysia runs one of the world's most developed Islamic capital markets. Whether or not you invest by these principles, the mechanics move prices — so every Bursa investor should understand them.",
        questions: [
          { q: "The SC's list of Shariah-compliant securities is updated…", opts: ["Twice a year (typically May and November)", "Never", "Daily", "Every decade"], a: 0, ex: "Reclassification matters: funds tracking the list must buy additions and sell removals — visible price impact." },
          { q: "Shariah screening filters companies by…", opts: ["Business activities AND financial ratios (like debt and cash thresholds)", "Logo colours", "CEO religion", "Office location"], a: 0, ex: "Non-compliant activities (e.g. gambling, riba-based finance) are screened, plus quantitative benchmarks on things like conventional debt." },
          { q: "If a held stock is declared Shariah NON-compliant, Islamic funds and investors generally…", opts: ["Must divest according to set guidelines", "Buy more", "Ignore it", "Get compensated"], a: 0, ex: "Forced selling flows are mechanical — smart investors watch reclassification dates the way others watch earnings dates." },
          { q: "i-ETFs on Bursa offer…", opts: ["Index-style diversification using only Shariah-compliant constituents", "Interest payments", "Penny-stock baskets", "Casino exposure"], a: 0, ex: "The low-cost, diversified core (Unit 5) exists in Islamic form too — same principles, filtered universe." },
          { q: "You've completed all 18 units — StockQuest MASTER TIER! 🏆 The habit that keeps a master sharp is…", opts: ["Continuous learning, humble reviews, and decades of consistency", "A secret indicator", "3am chart-watching", "Following hype"], a: 0, ex: "恭喜 / Tahniah / Congratulations! 🎓🇲🇾 You now out-know most retail traders. Keep the journal honest, the costs low, and the snowball rolling. See you in the simulator!" }
        ],
      },
    ],
  },
];

/* ============ SIMULATOR DATA ============ */
const START_CASH = 10000;
const FEE = 3;
const STOCKS = [
  { t: "G500", name: "Global 500 ETF", sector: "Index ETF", p0: 100, drift: 0.08, vol: 0.13, div: 0.018, risk: "Low", emoji: "🌐", desc: "One click, 500 giant companies worldwide. The boring, powerful core holding." },
  { t: "STRB", name: "Straits Bank", sector: "Banking", p0: 8.5, drift: 0.05, vol: 0.16, div: 0.055, risk: "Low", emoji: "🏦", desc: "A steady blue-chip bank famous for reliable dividends. Slow and dependable." },
  { t: "MRDT", name: "Meridian REIT", sector: "Property REIT", p0: 1.6, drift: 0.03, vol: 0.12, div: 0.065, risk: "Low", emoji: "🏢", desc: "Owns malls and offices, pays out most rent as chunky dividends." },
  { t: "KOPI", name: "KopiCo Beverages", sector: "Consumer", p0: 3.2, drift: 0.06, vol: 0.18, div: 0.03, risk: "Medium", emoji: "☕", desc: "Everyone drinks kopi in good times and bad. A classic defensive consumer stock." },
  { t: "VITA", name: "VitaCare Health", sector: "Healthcare", p0: 12.4, drift: 0.07, vol: 0.2, div: 0.015, risk: "Medium", emoji: "💊", desc: "Hospitals and pharma. Defensive with a growth kicker as populations age." },
  { t: "PNSA", name: "PetroNusa Energy", sector: "Energy", p0: 6.1, drift: 0.04, vol: 0.28, div: 0.045, risk: "Medium", emoji: "🛢️", desc: "Oil & gas producer. Profits gush or dry up with global oil prices — cyclical!" },
  { t: "NMBS", name: "Nimbus Cloud", sector: "Technology", p0: 45, drift: 0.13, vol: 0.35, div: 0, risk: "High", emoji: "☁️", desc: "Fast-growing cloud software. High P/E, no dividend, big dreams, big swings." },
  { t: "AERO", name: "AeroJet Airways", sector: "Airlines", p0: 2.3, drift: 0.03, vol: 0.38, div: 0, risk: "High", emoji: "✈️", desc: "An airline: heavy debt, fuel costs, economic cycles. Thrilling and turbulent." },
  { t: "RMBA", name: "Rimba Robotics", sector: "Technology", p0: 18, drift: 0.1, vol: 0.5, div: 0, risk: "High", emoji: "🤖", desc: "A speculative small-cap robotics firm. Could 10x… or crater. Size positions carefully." },
  { t: "MOON", name: "MoonMine Resources", sector: "Penny Mining", p0: 0.45, drift: -0.05, vol: 0.75, div: 0, risk: "Extreme", emoji: "🌙", desc: "A hyped penny stock 'about to explode' according to chatrooms. What could go wrong?" },
];
const EVENTS = [
  { kind: "up", pct: [0.05, 0.14], heads: ["beats earnings expectations — shares jump", "wins a major new contract", "announces a share buyback program", "gets upgraded by analysts"] },
  { kind: "down", pct: [0.05, 0.16], heads: ["misses earnings estimates — shares slide", "faces rising costs, cuts guidance", "hit by sector-wide selloff", "key executive resigns unexpectedly"] },
];
const CRASH_HEADS = [
  "💥 MARKET CRASH! Global panic selling grips every exchange. Fear index spikes.",
  "📉 Crash day 2: margin calls force more selling. Talking heads predict doom.",
  "📉 Crash day 3: 'Is this the end of investing?' asks every newspaper.",
  "📉 Crash day 4: veteran investors quietly start buying while others flee.",
  "📉 Crash day 5: selling exhausts itself. Remember Unit 5: markets have always eventually recovered.",
];

/* ============ BEGINNER MODE: SCRIPTED TEACHING CALENDAR (loops yearly) ============ */
const BEGINNER_SCRIPT = [
  { d: 5, t: null, pct: 0, en: "🏦 BNM holds the OPR steady. Markets stay calm — no rate surprise, no drama. (Unit 10: rates move markets!)", zh: "🏦 国行维持OPR不变。市场保持平静——利率没有意外，就没有戏剧。（第10单元：利率牵动市场！）" },
  { d: 10, t: "KOPI", pct: 0.08, en: "📈 ☕ KopiCo beats earnings expectations — shares jump. Watch: good results lift prices. (Unit 1, Lesson 3)", zh: "📈 ☕ KopiCo盈利超预期——股价跳涨。观察：好业绩推高价格。（第1单元第3课）" },
  { d: 18, t: "AERO", pct: -0.07, en: "📉 ✈️ Fuel costs rise; AeroJet slides. Airlines live and die by oil prices — cyclical risk in action.", zh: "📉 ✈️ 燃油成本上升，AeroJet下滑。航空公司的命脉系于油价——周期性风险的现场演示。" },
  { d: 25, t: "G500", pct: 0.03, en: "📈 🌐 Global funds flow into index ETFs; G500 climbs gently. Boring, diversified, steadily up.", zh: "📈 🌐 全球资金流入指数ETF，G500温和攀升。无聊、分散、稳步向上。" },
  { d: 33, t: "NMBS", pct: 0.1, en: "📈 ☁️ Nimbus wins a major cloud contract (+10%). Growth stocks move BIG on news — both directions!", zh: "📈 ☁️ Nimbus赢得重大云合同（+10%）。成长股对新闻反应巨大——涨跌皆然！" },
  { d: 40, t: "PNSA", pct: 0.08, en: "📈 🛢️ Oil prices rally; PetroNusa gushes higher. Energy = commodity cycle exposure.", zh: "📈 🛢️ 油价上涨，PetroNusa喷涌上行。能源股 = 大宗商品周期敞口。" },
  { d: 47, t: "MRDT", pct: 0.05, en: "📈 🏢 Meridian REIT reports higher mall occupancy. More tenants → more rent → healthier dividends. (Unit 15!)", zh: "📈 🏢 Meridian REIT报告商场出租率上升。租户更多 → 租金更多 → 股息更健康。（第15单元！）" },
  { d: 55, t: "RMBA", pct: -0.09, en: "📉 🤖 Rimba Robotics delays its flagship product. Speculative small-caps punish disappointment hard.", zh: "📉 🤖 Rimba机器人旗舰产品延期。投机性小盘股会狠狠惩罚失望。" },
  { d: 64, t: null, pct: 0, en: "💡 Did you notice? Dividend payers just dropped cash into your account yesterday. That's passive income working. (Unit 3, Lesson 2)", zh: "💡 注意到了吗？派息股昨天刚把现金存进你的账户。这就是被动收入在工作。（第3单元第2课）" },
  { d: 70, t: "VITA", pct: 0.06, en: "📈 💊 VitaCare opens a new hospital wing. Healthcare: defensive with a growth kicker.", zh: "📈 💊 VitaCare新医院大楼启用。医疗保健：防御为主，附带增长引擎。" },
  { d: 80, t: "STRB", pct: 0.03, en: "📈 🏦 Straits Bank posts steady results, dividend maintained. Blue chips rarely thrill — that's the point.", zh: "📈 🏦 海峡银行业绩平稳，股息维持。蓝筹股很少让人兴奋——这正是它的意义。" },
  { d: 90, t: "MOON", pct: 0.25, en: "🚀 🌙 Chatrooms hype MoonMine 'to the moon!' (+25%). Pure sentiment, zero fundamentals. Stay curious, stay careful…", zh: "🚀 🌙 聊天群狂炒MoonMine'冲向月球！'（+25%）。纯情绪，零基本面。保持好奇，保持小心……" },
  { d: 100, t: "MOON", pct: -0.35, en: "💥 🌙 MoonMine hype collapses (−35%). The lesson: hype-driven pumps end the same way. (Unit 12, Lesson 2)", zh: "💥 🌙 MoonMine炒作崩塌（−35%）。教训：炒作驱动的拉升结局都一样。（第12单元第2课）" },
  { d: 115, t: "ALL", pct: -0.02, en: "📉 A mild market-wide pullback this week. Dips like this are NORMAL — zoom out, don't panic. (Unit 5, Lesson 3)", zh: "📉 本周市场整体温和回调。这样的下跌很正常——拉远视角，不要恐慌。（第5单元第3课）" },
  { d: 130, t: "KOPI", pct: -0.05, en: "📉 ☕ Coffee bean costs squeeze KopiCo margins. Even defensive stocks feel input costs.", zh: "📉 ☕ 咖啡豆成本挤压KopiCo利润率。即使防御股也逃不过原料成本。" },
  { d: 145, t: "NMBS", pct: 0.09, en: "📈 ☁️ Nimbus posts a strong quarter; cloud demand keeps compounding.", zh: "📈 ☁️ Nimbus季度业绩强劲，云需求持续复利增长。" },
  { d: 160, t: "AERO", pct: 0.09, en: "📈 ✈️ Holiday travel boom lifts AeroJet. Cyclicals fly high in good times…", zh: "📈 ✈️ 假期出行热潮托起AeroJet。周期股在好日子里飞得很高……" },
  { d: 175, t: "MRDT", pct: -0.04, en: "📉 🏢 Rate-hike worries nudge REITs lower. Yield instruments compete with interest rates. (Unit 15, Lesson 2)", zh: "📉 🏢 加息担忧压低REIT。收益型工具与利率相互竞争。（第15单元第2课）" },
  { d: 190, t: "G500", pct: 0.04, en: "📈 🌐 Record inflows into global index funds. Slow money keeps winning slowly.", zh: "📈 🌐 全球指数基金流入创纪录。慢钱继续慢慢赢。" },
  { d: 205, t: "VITA", pct: 0.07, en: "📈 💊 VitaCare drug wins regulatory approval — a growth catalyst lands.", zh: "📈 💊 VitaCare药物获监管批准——增长催化剂落地。" },
  { d: 220, t: "PNSA", pct: -0.06, en: "📉 🛢️ Oil dips on supply news; PetroNusa follows. What the cycle gives, the cycle takes.", zh: "📉 🛢️ 供应消息令油价回落，PetroNusa跟随下跌。周期给的，周期也会拿走。" },
  { d: 235, t: "STRB", pct: 0.04, en: "📈 🏦 Straits Bank closes a solid year. Compounders compound quietly.", zh: "📈 🏦 海峡银行稳健收官。复利机器安静地复利。" },
  { d: 246, t: null, pct: 0, en: "🎉 A full market year completes! Check your Portfolio P/L — then the same teaching year replays, so you can try a different strategy. (Beginner mode)", zh: "🎉 完整的市场一年结束了！查看你的组合盈亏——接着同样的教学年会重演，你可以试试不同的策略。（新手模式）" },
];

/* ============ EXPERT MODE: CRISIS ENGINE ============ */
const CRISES = {
  oil_shock: { dur: 8,
    start: { en: "🌋 OIL SHOCK! Supply disruption sends crude soaring. Energy producers profit; airlines and the broad market brace for pain.", zh: "🌋 石油冲击！供应中断令原油飙升。能源生产商获利；航空公司和大盘准备迎接阵痛。" },
    end: { en: "🌤️ Oil markets stabilise as supply resumes. Lesson: commodity shocks hit sectors very unevenly — diversification is the shield.", zh: "🌤️ 供应恢复，油市趋稳。教训:大宗商品冲击对各行业的打击极不均匀——分散投资就是盾牌。" } },
  tech_winter: { dur: 12,
    start: { en: "🌋 TECH WINTER sets in! Funding dries up and growth forecasts get slashed. High-P/E names fall hardest.", zh: "🌋 科技寒冬来临！资金枯竭，增长预期被大幅下调。高市盈率股票跌得最惨。" },
    end: { en: "🌤️ The tech winter thaws — survivors emerge leaner. Lesson: growth stocks price in the future, so doubts about the future hit them first.", zh: "🌤️ 科技寒冬解冻——幸存者更精瘦地走出来。教训:成长股定价的是未来，所以对未来的怀疑最先打击它们。" } },
  rate_hikes: { dur: 10,
    start: { en: "🌋 AGGRESSIVE RATE-HIKE CYCLE begins! Central banks slam the brakes. REITs and growth stocks suffer; banks quietly benefit.", zh: "🌋 激进加息周期开始！央行猛踩刹车。REIT和成长股受苦；银行悄悄受益。" },
    end: { en: "🌤️ Central banks signal a pause; rate-sensitive assets exhale. Lesson: Unit 10 in real time — rates are gravity for valuations.", zh: "🌤️ 央行暗示暂停加息，利率敏感资产松了口气。教训:第10单元的实时演示——利率是估值的地心引力。" } },
  recession: { dur: 15,
    start: { en: "🌋 RECESSION declared! Demand slumps across the economy. Expect broad declines — and companies cutting dividends to conserve cash.", zh: "🌋 经济衰退宣告来临！全社会需求萎缩。预计普跌——公司将削减股息以保存现金。" },
    end: { en: "🌤️ Green shoots: the recession bottoms out and recovery begins. Lesson: defensives (healthcare, staples) fell least, and markets turn before the news does.", zh: "🌤️ 绿芽初现:衰退触底，复苏开始。教训:防御板块（医疗、必需消费）跌得最少，而市场总在新闻好转之前转身。" } },
};
function crisisEffects(k) {
  const r = Math.random;
  const fx = {};
  if (k === "oil_shock") {
    for (const s of STOCKS) fx[s.t] = -(0.002 + r() * 0.004);
    fx.PNSA = 0.02 + r() * 0.02;
    fx.AERO = -(0.03 + r() * 0.03);
  } else if (k === "tech_winter") {
    fx.NMBS = -(0.02 + r() * 0.03);
    fx.RMBA = -(0.02 + r() * 0.03);
    fx.G500 = -(0.003 + r() * 0.004);
  } else if (k === "rate_hikes") {
    fx.MRDT = -(0.015 + r() * 0.02);
    fx.NMBS = -(0.012 + r() * 0.02);
    fx.RMBA = -(0.012 + r() * 0.02);
    fx.STRB = 0.004 + r() * 0.008;
    fx.G500 = -(0.002 + r() * 0.004);
  } else if (k === "recession") {
    for (const s of STOCKS) fx[s.t] = -(0.008 + r() * 0.015);
    fx.AERO += -0.008;
    fx.VITA *= 0.5;
    fx.KOPI *= 0.5;
  }
  return fx;
}
const feeFor = (s) => (s && s.mode === "expert" ? 5 : FEE);

const SIM_KEY = "stockquest-sim-v2";
const OLD_SIM_KEY = "stockquest-sim-v1";
const defaultSim = (name, mode) => ({
  name: name || "Portfolio",
  mode: mode || "investor",
  cash: START_CASH,
  holdings: {},
  prices: Object.fromEntries(STOCKS.map((s) => [s.t, s.p0])),
  day: 1,
  history: [START_CASH],
  news: [{ day: 1, text: "🔔 Welcome to SimStreet Exchange! You have $10,000 of virtual cash. Markets are open." }],
  trades: 0,
  orders: [],
  watch: {},
  crashDay: null,
  crashSold: false,
  crashHadHoldings: false,
  divCount: 0,
  missions: {},
  daysAdv: 0,
  crisis: null,
  crisesSeen: {},
});
const emptyStore = () => ({ v: 2, slots: [null, null, null, null, null], sandbox: null, active: null, lastSlot: null });
async function saveStore(st) {
  try { await window.storage.set(SIM_KEY, JSON.stringify(st)); } catch (e) {}
}
async function loadStore() {
  try {
    const res = await window.storage.get(SIM_KEY);
    if (res && res.value) {
      const st = { ...emptyStore(), ...JSON.parse(res.value) };
      st.slots = (st.slots || []).concat([null, null, null, null, null]).slice(0, 5).map((s) => (s ? { ...defaultSim(), ...s } : null));
      st.sandbox = st.sandbox ? { ...defaultSim(), ...st.sandbox } : null;
      if (st.active === "sandbox" && !st.sandbox) st.active = null;
      if (typeof st.active === "number" && !st.slots[st.active]) st.active = null;
      return st;
    }
  } catch (e) {}
  try {
    const res = await window.storage.get(OLD_SIM_KEY);
    if (res && res.value) {
      const old = { ...defaultSim("My Portfolio"), ...JSON.parse(res.value), name: "My Portfolio" };
      const st = { ...emptyStore(), slots: [old, null, null, null, null], active: 0 };
      saveStore(st);
      return st;
    }
  } catch (e) {}
  return emptyStore();
}
const MISSIONS = ["buy", "adv5", "port", "watch", "limit", "div", "sell"];

const TUTORIAL = [
  { emoji: "💵", title: "Cash, value & time", body: "The top card shows your Cash, total Portfolio Value and its chart. Nothing moves until time does: press ▶ Next Day or ⏩ Skip Week and watch prices breathe. Cash becomes shares when you buy; shares become cash when you sell." },
  { emoji: "🏪", title: "The Market", body: "10 companies with price, dividend yield and a RISK label from Low to Extreme. Tap ☆ to watch a stock — you'll get news alerts on its big daily moves. Rule #1: know what you own before you buy (the description tells you!)." },
  { emoji: "🟢", title: "Trading & order types", body: "Tap Buy or Sell to open the trade popup. ⚡ Market order = executes instantly at the current price. 🎯 Limit order = fills ONLY if the price reaches your chosen level as days pass. Every trade costs a $3 fee ($5 in 🌋 Expert mode) — costs matter!" },
  { emoji: "📊", title: "Your Portfolio", body: "Each holding shows live Profit/Loss (green = paper gains — only real once you sell!). Your Health Score grades diversification, concentration and risk A to F. Open limit orders sit here too, cancellable anytime." },
  { emoji: "💾", title: "Saves, practice & the long game", body: "Dividends land quarterly, and a market crash lurks somewhere after day 40 — don't panic, that's the lesson. 💾 Portfolios gives you 5 independent save slots for different strategies; 🧪 Practice is a throwaway sandbox with guided missions. Badges are earned everywhere — check 🧮 Tools!" },
];

/* ============ BADGES ============ */
const BADGES = [
  { id: "first_lesson", e: "🎯", n: "First Steps", d: "Complete your first lesson" },
  { id: "first_boss", e: "👑", n: "Boss Slayer", d: "Pass your first unit Boss Quiz" },
  { id: "graduate", e: "🎓", n: "Graduate", d: "Complete every lesson and Boss Quiz" },
  { id: "streak7", e: "🔥", n: "On Fire", d: "Reach a 7-day learning streak" },
  { id: "xp1000", e: "⭐", n: "XP Machine", d: "Earn 1,000 total XP" },
  { id: "clean_slate", e: "🧽", n: "Clean Slate", d: "Clear your entire mistake review list" },
  { id: "first_trade", e: "🤝", n: "First Trade", d: "Make your first simulator trade" },
  { id: "first_dividend", e: "💰", n: "Dividend Collector", d: "Receive your first dividend payout" },
  { id: "diversified", e: "🧺", n: "Diversified", d: "Own 4+ different sectors at once" },
  { id: "ten_percent", e: "📈", n: "Double Digits", d: "Grow your portfolio +10% overall" },
  { id: "diamond_hands", e: "💎", n: "Diamond Hands", d: "Hold through a market crash without selling for 10 days (⚖️ Investor mode)" },
  { id: "moon_profit", e: "🌙", n: "Moonwalker", d: "Actually make money selling MoonMine" },
  { id: "storm_rider", e: "🌋", n: "Storm Rider", d: "Live through 3 different crises (🌋 Expert mode)" },
];

/* ============ GLOSSARY ============ */
const GLOSSARY = [
  ["Share / Stock", "A unit of ownership in a company."],
  ["Exchange", "An organised marketplace where shares trade (NYSE, Bursa Malaysia)."],
  ["Ticker", "A stock's short code, e.g. AAPL for Apple."],
  ["Broker", "The middleman (like Moomoo) that routes your orders to the exchange."],
  ["IPO", "Initial Public Offering — a company's first sale of shares to the public."],
  ["Index", "A basket tracking many stocks, e.g. S&P 500 (US) or FBM KLCI (Malaysia)."],
  ["Bull / Bear market", "Broadly rising / broadly falling market."],
  ["Sentiment", "The crowd's mood — fear and greed moving prices beyond the facts."],
  ["Bid / Ask", "Best price buyers offer / sellers accept. You buy at ask, sell at bid."],
  ["Spread", "The gap between bid and ask — a hidden trading cost."],
  ["Volume", "Number of shares traded — a measure of activity and liquidity."],
  ["Market cap", "Share price × total shares = the whole company's price tag."],
  ["Candlestick", "Chart shape showing open, high, low and close for a period."],
  ["Market order", "Executes immediately at the best available price."],
  ["Limit order", "Executes only at your chosen price or better — may never fill."],
  ["Board lot", "Minimum trading unit — 100 shares on Bursa Malaysia."],
  ["Fractional shares", "Buying less than one full share (some US brokers)."],
  ["Capital gain / loss", "Profit or loss from selling above / below your buy price."],
  ["Unrealised P/L", "Paper gains/losses — they become real only when you sell."],
  ["Dividend", "Cash payout of company profits to shareholders."],
  ["Dividend yield", "Annual dividend ÷ share price, as a percentage."],
  ["Ex-dividend date", "Own the stock before this date to receive the declared dividend."],
  ["REIT", "Real Estate Investment Trust — owns property, pays out most rent as dividends."],
  ["Compounding", "Returns earning their own returns. The snowball."],
  ["Rule of 72", "72 ÷ annual return % ≈ years for money to double."],
  ["Revenue", "Total sales — the top line, before any costs."],
  ["Net profit", "What's left after all costs and taxes — the bottom line."],
  ["EPS", "Earnings per share = net profit ÷ share count."],
  ["P/E ratio", "Price ÷ EPS — how many years of profit you're paying for."],
  ["Growth stock", "Fast-expanding company, usually high P/E, more volatile."],
  ["Value stock", "A company priced cheaply relative to profits and assets."],
  ["Blue chip", "Large, established, reliable company."],
  ["Penny stock", "Tiny, cheap, volatile stock — easily hyped and manipulated."],
  ["Volatility", "How much and how fast prices swing."],
  ["Margin / Leverage", "Investing with borrowed money — amplifies gains AND losses."],
  ["Diversification", "Spreading money across many investments to cushion blows."],
  ["ETF", "Exchange-Traded Fund — a basket of stocks bought as one unit."],
  ["Index fund", "A fund that simply copies an index, with very low fees."],
  ["DCA", "Dollar-cost averaging — investing a fixed amount regularly, ignoring price."],
  ["FOMO", "Fear of missing out — the emotion behind buying tops."],
  ["Stop-loss", "An order that auto-sells if price falls to your set level."],
  ["Asset allocation", "Your mix of stocks, bonds and cash — the big driver of results."],
  ["Rebalancing", "Periodically restoring your target mix: trim winners, top up laggards."],
  ["Position sizing", "Deciding how much to invest in each holding."],
  ["Benchmark", "The index you compare your performance against."],
  ["Moat", "A durable competitive advantage protecting a company's profits."],
  ["Short selling", "Selling borrowed shares to profit from a fall. Unlimited risk."],
  ["Short squeeze", "Rising prices forcing short sellers to buy back, fuelling the rise."],
  ["Call / Put option", "The right to buy / sell a stock at a set price before expiry."],
  ["Premium", "The upfront price paid for an option."],
  ["OPR", "Overnight Policy Rate — Bank Negara Malaysia's key interest rate."],
  ["Recession", "A significant, sustained decline in economic activity."],
  ["Defensive sector", "Industries stable in downturns: utilities, healthcare, staples."],
  ["Free cash flow", "Cash left after running and maintaining the business."],
  ["Book value", "Assets minus liabilities — the accounting net worth."],
  ["Debt-to-equity", "How much a company relies on borrowed money."],
  ["Buyback", "A company repurchasing its own shares, boosting EPS."],
  ["Stock split", "Slicing shares into more, cheaper pieces — value unchanged."],
  ["Rights issue", "Selling new shares to raise cash — dilutes existing holders."],
  ["Withholding tax", "Tax deducted at source — e.g. 30% on US dividends for Malaysians."],
  ["PEG ratio", "P/E ÷ expected earnings growth — near 1 suggests fairly-priced growth."],
  ["P/B ratio", "Price ÷ book value per share — most meaningful for banks and asset-heavy firms."],
  ["EV/EBITDA", "Whole-business price (equity + debt − cash) ÷ core cash profits — compares across debt levels."],
  ["Intrinsic value", "What a business is truly worth: its future cash flows discounted to today."],
  ["Margin of safety", "Buying well below estimated value so mistakes don't wipe you out."],
  ["ROE", "Return on equity: net profit ÷ shareholders' equity — can be inflated by debt."],
  ["ROIC", "Return on invested capital: profit vs ALL capital used — a favourite quality test."],
  ["Payout ratio", "Dividends ÷ earnings — above 100% is living beyond one's means."],
  ["Dividend trap", "A juicy yield created by a collapsing price or a dying business."],
  ["Gearing", "Debt as a share of assets — Malaysian REITs are capped around 50%."],
  ["Sukuk", "Shariah-compliant 'bonds' paying profit from assets instead of interest — Malaysia leads globally."],
  ["Unit trust", "A managed fund often sold with ~5% sales loads in Malaysia, plus annual fees."],
  ["Contra trading", "Bursa habit of selling before T+2 settlement and settling only the difference."],
  ["Circuit breaker", "Automatic trading halt when the index crashes past set levels."],
  ["Shariah-compliant", "Stocks passing SC Malaysia's Islamic business & financial screens, updated twice yearly."],
];

/* ============ SIM HELPERS ============ */
function gaussian() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function addHolding(holdings, t, sh, cost) {
  const h = holdings[t] || { sh: 0, cost: 0 };
  holdings[t] = { sh: h.sh + sh, cost: h.cost + cost };
}
function removeHolding(holdings, t, sh) {
  const h = holdings[t];
  const remain = h.sh - sh;
  if (remain <= 0) delete holdings[t];
  else holdings[t] = { sh: remain, cost: h.cost * (remain / h.sh) };
}

function stepPrices(sim, days) {
  const dt = 1 / 252;
  const beginner = sim.mode === "beginner";
  const expert = sim.mode === "expert";
  const volMult = beginner ? 0.7 : expert ? 1.3 : 1;
  const fee = feeFor(sim);
  const prices = { ...sim.prices };
  const holdings = JSON.parse(JSON.stringify(sim.holdings));
  const news = [...sim.news];
  const history = [...sim.history];
  let orders = [...(sim.orders || [])];
  let cash = sim.cash;
  let day = sim.day;
  let crashDay = sim.crashDay;
  let crisis = sim.crisis || null;
  let crisesSeen = sim.crisesSeen || {};
  let crashSold = sim.crashSold;
  let crashHadHoldings = sim.crashHadHoldings;
  let divCount = sim.divCount || 0;

  for (let d = 0; d < days; d++) {
    day += 1;
    const prev = { ...prices };

    // crash trigger: once per run, after day 40 (never in beginner mode)
    if (!beginner && !crashDay && !crisis && day > 40 && Math.random() < 0.014) {
      crashDay = day;
      crashHadHoldings = Object.keys(holdings).length > 0;
    }
    const crashIdx = crashDay ? day - crashDay : -1;
    const inCrash = crashIdx >= 0 && crashIdx < 5;

    // expert-mode crisis engine: one themed crisis at a time
    let fx = null;
    if (expert) {
      if (!crisis && !inCrash && day > 15 && Math.random() < 0.012) {
        const keys = Object.keys(CRISES);
        const k = keys[Math.floor(Math.random() * keys.length)];
        crisis = { k, left: CRISES[k].dur };
        crisesSeen = { ...crisesSeen, [k]: true };
        news.unshift({ day, text: CRISES[k].start.en, zh: CRISES[k].start.zh });
      }
      if (crisis) {
        fx = crisisEffects(crisis.k);
        crisis = { ...crisis, left: crisis.left - 1 };
        if (crisis.left <= 0) {
          news.unshift({ day, text: CRISES[crisis.k].end.en, zh: CRISES[crisis.k].end.zh });
          crisis = null;
        }
      }
    }

    for (const s of STOCKS) {
      const z = gaussian();
      const v = s.vol * volMult;
      let p = prices[s.t] * Math.exp((s.drift - (v * v) / 2) * dt + v * Math.sqrt(dt) * z);
      if (inCrash) p *= 1 - (0.03 + Math.random() * 0.05); // crash days: extra -3% to -8% daily
      if (fx && fx[s.t]) p *= 1 + fx[s.t]; // expert crisis pressure
      if (crashIdx >= 5 && crashIdx < 15) p *= 1 + 0.004 + Math.random() * 0.008; // slow relief rally
      prices[s.t] = Math.max(0.01, p);
    }
    if (inCrash) news.unshift({ day, text: CRASH_HEADS[crashIdx] });
    if (crashIdx === 15) news.unshift({ day, text: "🌤️ Markets have stabilised after the crash. Investors who held (or bought) are being rewarded. Lesson complete." });

    // beginner: scripted teaching calendar (loops every 252 days); no random events
    if (beginner) {
      const eff = ((day - 1) % 252) + 1;
      for (const ev of BEGINNER_SCRIPT) {
        if (ev.d !== eff) continue;
        if (ev.t === "ALL") { for (const s of STOCKS) prices[s.t] = Math.max(0.01, prices[s.t] * (1 + ev.pct)); }
        else if (ev.t) prices[ev.t] = Math.max(0.01, prices[ev.t] * (1 + ev.pct));
        news.unshift({ day, text: ev.en, zh: ev.zh });
      }
    }
    // random single-stock news (investor mode only, skip during crash)
    if (!beginner && !inCrash && Math.random() < 0.09) {
      const ev = EVENTS[Math.random() < 0.5 ? 0 : 1];
      const s = STOCKS[Math.floor(Math.random() * STOCKS.length)];
      const mag = ev.pct[0] + Math.random() * (ev.pct[1] - ev.pct[0]);
      prices[s.t] = Math.max(0.01, prices[s.t] * (ev.kind === "up" ? 1 + mag : 1 - mag));
      const head = ev.heads[Math.floor(Math.random() * ev.heads.length)];
      news.unshift({ day, text: `${ev.kind === "up" ? "📈" : "📉"} ${s.emoji} ${s.name} ${head} (${ev.kind === "up" ? "+" : "-"}${(mag * 100).toFixed(1)}%)` });
    }

    // limit order fills
    orders = orders.filter((o) => {
      const p = prices[o.t];
      const st = STOCKS.find((x) => x.t === o.t);
      if (o.side === "buy" && p <= o.limit) {
        const cost = o.qty * o.limit + fee;
        if (cash >= cost) {
          addHolding(holdings, o.t, o.qty, cost);
          cash -= cost;
          news.unshift({ day, text: `✅ Limit BUY filled: ${o.qty} ${o.t} @ $${o.limit.toFixed(2)} (fee $${fee}). Price dipped to your level!` });
        } else {
          news.unshift({ day, text: `❌ Limit BUY on ${o.t} cancelled — price hit $${o.limit.toFixed(2)} but you lacked the cash.` });
        }
        return false;
      }
      if (o.side === "sell" && p >= o.limit) {
        const h = holdings[o.t];
        if (h && h.sh >= o.qty) {
          removeHolding(holdings, o.t, o.qty);
          cash += o.qty * o.limit - fee;
          if (crashDay && day <= crashDay + 10) crashSold = true;
          news.unshift({ day, text: `✅ Limit SELL filled: ${o.qty} ${o.t} @ $${o.limit.toFixed(2)}. Price rose to your target!` });
        } else {
          news.unshift({ day, text: `❌ Limit SELL on ${o.t} cancelled — you no longer own enough shares.` });
        }
        return false;
      }
      return true;
    });

    // quarterly dividends
    if (day % 63 === 0) {
      const divCut = expert && crisis && crisis.k === "recession";
      let paid = 0;
      for (const s of STOCKS) {
        const h = holdings[s.t];
        if (h && h.sh > 0 && s.div > 0) paid += h.sh * prices[s.t] * (s.div / 4) * (divCut ? 0.5 : 1);
      }
      if (paid > 0) {
        cash += paid;
        divCount += 1;
        if (divCut) news.unshift({ day, text: `⚠️ Recession dividend cuts: companies halved payouts to conserve cash. You received +$${paid.toFixed(2)} (50% of normal).`, zh: `⚠️ 衰退股息削减:公司减半派息以保存现金。你收到 +$${paid.toFixed(2)}（正常的50%）。` });
        else news.unshift({ day, text: `💰 Quarterly dividends paid: +$${paid.toFixed(2)} added to your cash. Compounding in action!` });
      }
    }

    // watchlist alerts (moves >= 4% in a day)
    for (const t in sim.watch || {}) {
      if (!sim.watch[t]) continue;
      const chg = (prices[t] - prev[t]) / prev[t];
      if (Math.abs(chg) >= 0.04) {
        const s = STOCKS.find((x) => x.t === t);
        news.unshift({ day, text: `⭐ Watchlist alert: ${s.emoji} ${t} moved ${chg > 0 ? "+" : ""}${(chg * 100).toFixed(1)}% today.` });
      }
    }

    let val = cash;
    for (const t in holdings) val += holdings[t].sh * prices[t];
    history.push(val);
  }
  return { ...sim, prices, holdings, news: news.slice(0, 50), history: history.slice(-400), cash, day, orders, crashDay, crashSold, crashHadHoldings, divCount, crisis, crisesSeen };
}

function portfolioValue(sim) {
  let v = sim.cash;
  for (const t in sim.holdings) v += (sim.holdings[t].sh || 0) * sim.prices[t];
  return v;
}
function fmt(n) {
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function healthScore(sim) {
  const holds = Object.keys(sim.holdings);
  if (holds.length === 0) return null;
  const pv = portfolioValue(sim);
  const sectors = new Set(holds.map((t) => STOCKS.find((s) => s.t === t).sector));
  let maxPos = 0, extremeVal = 0;
  for (const t of holds) {
    const v = sim.holdings[t].sh * sim.prices[t];
    if (v > maxPos) maxPos = v;
    const s = STOCKS.find((x) => x.t === t);
    if (s.risk === "Extreme") extremeVal += v;
  }
  const tips = [];
  const secScore = Math.min(sectors.size, 5) * 8;
  if (sectors.size < 3) tips.push("tip_sectors");
  const conc = maxPos / pv;
  const concScore = conc <= 0.3 ? 25 : conc <= 0.5 ? 15 : 5;
  if (conc > 0.5) tips.push("tip_conc");
  const extR = extremeVal / pv;
  const extScore = extR <= 0.05 ? 20 : extR <= 0.15 ? 12 : 5;
  if (extR > 0.15) tips.push("tip_extreme");
  const cashR = sim.cash / pv;
  const cashScore = cashR >= 0.02 && cashR <= 0.35 ? 15 : 8;
  if (cashR < 0.02) tips.push("tip_cash_low");
  if (cashR > 0.35) tips.push("tip_cash_high");
  const total = secScore + concScore + extScore + cashScore;
  const grade = total >= 85 ? "A" : total >= 70 ? "B" : total >= 55 ? "C" : total >= 40 ? "D" : "F";
  if (tips.length === 0) tips.push("tip_good");
  return { total, grade, tips };
}

function Sparkline({ data, w = 300, h = 70 }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * (h - 8) - 4}`).join(" ");
  const up = data[data.length - 1] >= data[0];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", display: "block" }}>
      <polyline points={pts} fill="none" stroke={up ? T.bull : T.bear} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

/* ============ CHINESE CURRICULUM (mirrors UNITS by index) ============ */
const ZH_UNITS = [
  { t: "股市入门", d: "股票是什么，为什么存在", ls: [
    { t: "什么是股票？", i: "股票（或称'股份'）是一家真实公司的一小片所有权。持有苹果公司的股票，你就真正拥有苹果的一部分。我们从这里开始。",
      n: ["股票 = 公司的部分所有权，不是彩票", "公司卖股票是为了筹集资金发展壮大", "股东享有投票权，也可能获得股息"],
      qs: [
        ["当你买入一家公司的股票时，你买到的是……", ["借给公司的贷款", "公司的一小部分所有权", "公司的产品", "公司的一份工作"], "一股 = 部分所有权。股东拥有这家企业的一小片。"],
        ["公司为什么向公众出售股票？", ["为了少交税", "为了筹集资金发展业务", "为了隐藏利润", "因为法律强制要求"], "卖出股份可以筹集扩张资金，而无需向银行借款。"],
        ["如果公司共有1,000股，你持有100股，你拥有多少？", ["公司的1%", "公司的10%", "公司的100%", "没有实际意义"], "100 ÷ 1,000 = 10%。你的份额随公司价值增长而增长。"],
        ["'股东'通常拥有的权利是……", ["每天管理公司日常", "对公司重大决策投票", "免费拿公司产品", "解雇任何员工"], "股东在股东大会上投票，并可能获得股息。"],
        ["任何人都能在交易所买到其股票的公司叫做……", ["私人公司", "上市（公众）公司", "政府机构", "慈善机构"], "通过IPO'上市'后，任何人都能在交易所买到它的股票。"]
      ]},
    { t: "股票在哪里交易", i: "股票在交易所（巨大而有组织的市场）中换手。你通过像Moomoo这样的券商接入，每只股票都有一个简短代号——股票代码。",
      n: ["交易所 = 撮合买卖双方的有组织市场（NYSE、马来西亚交易所）", "券商（如Moomoo）把你的订单传送到交易所", "股票代码是股票的简称，如 AAPL = 苹果"],
      qs: [
        ["证券交易所最贴切的描述是……", ["放贷的银行", "有组织的股票交易市场", "政府税务局", "一种公司类型"], "像纽交所或马来西亚交易所这样的交易所撮合买家和卖家。"],
        ["以下哪个是马来西亚的证券交易所？", ["纳斯达克", "马来西亚交易所（Bursa Malaysia）", "纽约证券交易所", "东京证券交易所"], "Bursa Malaysia（曾称KLSE）上市着马来亚银行等马来西亚公司。"],
        ["什么是'股票代码'？", ["股票的简短代号，如苹果是AAPL", "股票的价格", "一种图表", "一种交易费用"], "代码是简短标识：AAPL = 苹果，MAYBANK = 马来亚银行。"],
        ["券商（如Moomoo）实际做什么？", ["设定股票价格", "把你的订单接入交易所", "保证你盈利", "印发新股票"], "券商是你的通道：把你的买卖订单发送到交易所。"],
        ["IPO（首次公开募股）是指……", ["股票创历史新高", "公司首次向公众出售股票", "公司破产", "派发股息"], "IPO是公司的股市首秀——它的股票变为公开交易。"]
      ]},
    { t: "价格为什么波动", i: "股价不由任何人设定。它每秒都在变动，只取决于一件事：买家愿意出多少钱，卖家愿意接受多少钱。",
      n: ["价格 = 纯粹的供需关系：买家多价涨，卖家多价跌", "指数（标普500、KLCI）追踪一篮子股票的整体表现", "牛市 = 上涨乐观，熊市 = 下跌恐惧"],
      qs: [
        ["什么让股价上涨？", ["公司要求涨价", "想买的人多于想卖的人", "政府调高价格", "每年自动上涨"], "价格是纯粹的供需。买方更积极 → 价格上涨。"],
        ["公司公布利润远超预期，其股价很可能……", ["上涨，因为投资者变得乐观", "总是下跌", "完全不变", "被摘牌"], "盈利惊喜吸引买家。（市场对'新闻 vs 预期'作出反应。）"],
        ["股市指数（如标普500或富时隆综指KLCI）衡量的是……", ["单只股票", "一组股票的整体表现", "银行利率", "货币价值"], "指数追踪篮子：标普500 = 500家美国大公司；KLCI = 30家马来西亚大公司。"],
        ["'牛市'的意思是……", ["价格普遍下跌", "价格普遍上涨", "市场休市", "只有农业股交易"], "牛 = 上涨与乐观。熊 = 下跌与恐惧。公牛向上冲！"],
        ["恐惧、炒作和新闻头条即使没有新利润也能推动价格，这种力量叫……", ["市场情绪", "股息政策", "复利", "拆股"], "情绪 = 群体心态。短期价格往往跟随情绪而非事实。"]
      ]},
  ]},
  { t: "读懂市场", d: "报价、K线与下单", ls: [
    { t: "读懂一份报价", i: "在Moomoo打开任何股票，你会看到一堆数字：最新价、买价、卖价、成交量。每个数字都有特定含义。我们来解码。",
      n: ["买价(Bid) = 买家最高出价；卖价(Ask) = 卖家最低要价", "买卖价差是一种隐藏成本，越窄越好", "市值 = 股价 × 总股数 = 整家公司的标价"],
      qs: [
        ["'买价'（Bid）是……", ["买家当前愿出的最高价", "卖家愿接受的最低价", "昨日收盘价", "IPO价格"], "Bid = 最佳买方出价。Ask = 最佳卖方要价。你按卖价买入，按买价卖出。"],
        ["买价与卖价之间的差距叫做……", ["股息", "价差（Spread）", "保证金", "指数"], "价差是隐藏成本——价差越窄，交易越便宜。"],
        ["'成交量'告诉你……", ["交易员喊得多大声", "有多少股票换手", "公司的营收", "员工人数"], "高成交量 = 交易活跃、买卖更容易（流动性好）。"],
        ["屏幕上的'最新价'是……", ["最近一笔成交的价格", "明天的保证价格", "今年的平均价", "你必须支付的价格"], "最新价 = 最近完成的交易。开市时它不断更新。"],
        ["'市值'（Market Cap）等于……", ["股价 × 股票总数", "公司总负债", "年度利润", "CEO的薪水"], "市值 = 市场给整家公司的标价。"]
      ]},
    { t: "K线图", i: "图表上那些红绿'蜡烛'把四个价格装进一个形状：开盘、最高、最低、收盘。学会读一根K线，你就能读懂任何图表。",
      n: ["一根K线 = 开盘、最高、最低、收盘四个价格", "绿(阳)线 = 收盘高于开盘；红(阴)线 = 收盘低于开盘", "影线显示极值；时间周期决定每根K线代表多久"],
      qs: [
        ["一根K线显示……", ["某时段的开盘、最高、最低和收盘价", "只有收盘价", "公司利润", "股息日期"], "实体 = 开盘→收盘。影线 = 期间触及的最高与最低价。"],
        ["绿色（或白色）K线通常表示……", ["收盘价高于开盘价", "收盘价低于开盘价", "市场休市", "派发了股息"], "绿 = 收涨。红 = 收跌。颜色显示该时段的方向。"],
        ["K线实体上下的细线叫做……", ["影线（Wick/Shadow）", "价差", "代码", "指数"], "影线显示极值——收盘前价格曾冲到多高、跌到多低。"],
        ["在'日线'图上，每根K线代表……", ["一分钟", "一个交易日", "一年", "一笔交易"], "时间周期决定K线含义：日线图 = 一天一根K线。"],
        ["一根放量的大阴线（长红K线）暗示……", ["该时段抛压强劲", "买盘强劲", "毫无意义", "必定反弹"], "大阴线+高成交量 = 卖方主导。这是线索，绝非保证。"]
      ]},
    { t: "如何下单", i: "是时候正确地按下买入键了。你选择的订单类型决定你成交的价格，而且各市场有自己的交易时段和规则。",
      n: ["市价单 = 立即成交，速度优先；限价单 = 价格优先，可能不成交", "马股一手 = 100股；美股部分券商支持碎股", "美股交易时段 ≈ 马来西亚时间晚上9:30到凌晨4/5点"],
      qs: [
        ["市价单会……", ["立即按当前最优价格买入/卖出", "只按你指定的价格成交", "永不成交", "只限专业人士使用"], "市价单 = 速度优先于价格。快速成交，价格随行就市。"],
        ["限价单会……", ["只按你的价格或更好的价格成交", "总是立即成交", "手续费翻倍", "无视你的价格"], "限价单 = 价格可控。若市场达不到你的价位，可能永不成交。"],
        ["在马来西亚交易所，股票通常按每手多少股交易？", ["1股", "10股", "100股", "1,000股"], "马股1手 = 100股。RM2.00的股票至少需要RM200 + 手续费。"],
        ["美股上午9:30（纽约时间）开盘，对应马来西亚时间大约是……", ["上午9:30", "午餐时间", "深夜，约晚上9:30–10:30", "美股24小时交易"], "美股时段 = 马来西亚时间晚9:30–凌晨4点或晚10:30–凌晨5点（视夏令时而定）。"],
        ["'碎股'（部分美股券商提供）让你可以……", ["买入不足一股的股票", "免除所有费用", "拥有整家公司", "规避市场风险"], "碎股投资意味着你可以用10美元买入500美元股票的一小部分。"]
      ]},
  ]},
  { t: "如何赚钱", d: "资本利得、股息与复利", ls: [
    { t: "资本利得", i: "最经典的获利方式：低买高卖。差价就是你的资本利得——但只有真正卖出时，它才变成真金白银。",
      n: ["资本利得 = 卖价高于买价的利润；卖出才'落袋为安'", "账面盈亏未卖出前都不是真的", "下跌50%需要上涨100%才能回本——亏损比看起来更伤"],
      qs: [
        ["资本利得是……", ["以高于买价卖出所获的利润", "公司每月发的钱", "一种交易费", "一种退税"], "RM2买入，RM3卖出 → 每股RM1资本利得。"],
        ["你以RM2.00买入，价格涨到RM2.50但还没卖，你的盈利是……", ["已实现的", "未实现的（'账面'盈利）", "立即被征税", "永远失去了"], "未实现 = 只在纸面上。卖出后才变成已实现（真实）盈利。"],
        ["你以RM2.00买入、RM2.50卖出，回报率是……", ["10%", "25%", "50%", "5%"], "利润 ÷ 成本：0.50 ÷ 2.00 = 25%。永远用百分比思考，而不只是金额。"],
        ["若股票下跌50%，需要上涨多少才能回本？", ["50%", "75%", "100%", "25%"], "RM100 → RM50 需要+100%的涨幅才能回到RM100。亏损比表面更伤人。"],
        ["以低于买价的价格卖出股票会产生……", ["资本亏损", "股息", "红股", "拆股"], "以低于成本价卖出时，资本亏损就'实现'了。"]
      ]},
    { t: "股息", i: "有些公司会把利润以现金分给你——这就是股息。不用卖出任何东西就能获得回报。马来西亚以稳健的高息股闻名。",
      n: ["股息 = 公司利润的现金分红，通常每季或每半年", "股息率 = 年度股息 ÷ 股价", "必须在除息日前持有才能拿到股息；股息并非保证"],
      qs: [
        ["股息是……", ["公司利润以现金形式分给股东", "你付给券商的费用", "公司给的贷款", "有保证的奖金"], "公司可能把利润以现金股息分发——通常每季度或每半年一次。"],
        ["股价RM10，每年派息RM0.50，股息率是……", ["0.5%", "5%", "50%", "10%"], "股息率 = 年度股息 ÷ 股价：0.50 ÷ 10 = 每年5%。"],
        ["要获得已宣布的股息，你必须在什么时候持有股票？", ["除息日之前", "派息当天", "至少10年", "牛市期间"], "在除息日当天或之后买入，股息归卖家而不是你。"],
        ["REITs（如马股上的产托）受收息族欢迎，因为它们……", ["必须把大部分利润作为股息分配", "永不贬值", "在任何地方都免税", "只持有科技公司"], "REITs持有房地产（商场、办公楼），把大部分租金收入分给持有人。"],
        ["股息有保证吗？", ["有，法律保证", "没有——公司可以削减或取消", "只在美国有保证", "只有银行有保证"], "股息取决于利润和管理层决定。困难时期削减股息很常见。"]
      ]},
    { t: "复利", i: "据说爱因斯坦称之为世界第八大奇迹。复利意味着你的回报开始产生自己的回报——而时间是它的秘密配方。",
      n: ["复利 = 收益再产生收益，雪球越滚越大", "72法则：72 ÷ 年回报率 ≈ 资金翻倍所需年数", "早开始比晚开始投更多钱通常更有效"],
      qs: [
        ["复利的意思是……", ["你的回报随时间产生自己的回报", "一次买很多股票", "每年资金翻倍", "付两次费用"], "再投资的收益会滚雪球：增长之上再增长。"],
        ["RM1,000第一年增长10%，第二年在新总额上再增长10%。两年后你有……", ["RM1,200", "RM1,210", "RM1,100", "RM2,000"], "1,000 → 1,100 → 1,210。多出的RM10就是复利在起作用。"],
        ["'72法则'用于估算……", ["资金在给定回报率下翻倍所需的时间", "你的税率", "最好的72只股票", "市场开盘时间"], "72 ÷ 年回报率% ≈ 翻倍年数。8%的回报下，约9年翻倍。"],
        ["其他条件相同，谁在60岁时钱更多？", ["25岁开始投资的人", "45岁开始、每月投同样金额的人", "两者相同", "无法判断"], "时间是复利的燃料。早开始通常胜过晚开始投更多。"],
        ["把股息再投资而不是花掉，会……", ["加速复利", "取消你的股息", "违法", "只在美国有效"], "股息买入更多股票 → 更多股息 → 更多股票。雪球越滚越大。"]
      ]},
  ]},
  { t: "如何给公司估值", d: "告诉你股票价值的数字", ls: [
    { t: "公司的数字", i: "股票是一门生意，不是彩票。三个数字能透露很多：营收、利润和每股收益（EPS）。",
      n: ["营收 = 销售总额（顶线）；净利润 = 扣除一切后剩下的（底线）", "营收巨大也可能亏钱——成本超过收入就是亏损", "EPS = 净利润 ÷ 股数，是市盈率的基础"],
      qs: [
        ["营收（Revenue）是……", ["扣除成本前的销售总收入", "扣除所有开支后的利润", "CEO的薪酬", "欠银行的钱"], "营收 = 顶线。是扣除任何成本之前的全部销售收入。"],
        ["净利润（盈利）是……", ["营收减去所有成本和税费", "和营收一样", "公司总负债", "股息金额"], "利润 = 底线：付清一切后真正剩下的钱。"],
        ["一家公司可以营收巨大却仍然……", ["整体亏损", "从不发工资", "避开所有竞争", "拥有交易所"], "若成本超过营收就是亏损。没有利润的增长可能有风险。"],
        ["EPS（每股收益）等于……", ["净利润 ÷ 股票数量", "股价 ÷ 股息", "营收 × 股数", "价格 × 成交量"], "EPS显示每一股的利润——著名市盈率的基础。"],
        ["'大盘股'、'中盘股'、'小盘股'描述的是公司的……", ["市值（规模）", "帽子尺寸", "股息率", "年龄"], "按市值给公司分组。大盘股通常更稳；小盘股风险更高。"]
      ]},
    { t: "市盈率（P/E）", i: "市盈率是投资界被引用最多的数字。它回答：我在为当前利润的多少年买单？",
      n: ["市盈率 = 股价 ÷ 每股收益（EPS）", "高市盈率 = 市场押注高增长（或定价过高）", "市盈率比较只在同行业内才有意义"],
      qs: [
        ["市盈率等于……", ["股价 ÷ 每股收益", "利润 ÷ 开支", "价格 ÷ 员工数", "派息 ÷ 股本"], "股价RM10、每股赚RM1的股票，市盈率是10。"],
        ["市盈率20大致意味着投资者为……", ["每RM1的年利润支付RM20", "20%的费用", "永远每股RM20", "至少20股"], "市盈率越高 = 为每一元利润付更多——通常是押注未来增长。"],
        ["非常高的市盈率通常暗示……", ["高增长预期（或定价过高）", "公司破产了", "稳赚的便宜货", "低风险"], "市场为预期增长付高价。若增长令人失望，高市盈率股票可能大跌。"],
        ["比较市盈率最适合在……之间进行", ["同一行业的公司", "任意两家公司", "股票和房子", "不同货币"], "银行的'正常'市盈率与科技公司不同。同类才可比。"],
        ["价格远超其利润和增长所能支撑的股票，通常被称为……", ["高估", "低估", "摘牌", "蓝筹"], "高估 = 价格跑在业务前面。低估 = 相反。"]
      ]},
    { t: "成长股 vs 价值股", i: "投资者大致把股票分成几派：高速成长的火箭、稳健的便宜货、可靠的蓝筹——还有危险的仙股赌场。",
      n: ["成长股 = 高速扩张、高市盈率、波动大", "价值股 = 相对盈利和资产便宜；蓝筹 = 大而稳", "仙股'便宜'≠划算：波动大、流动性差、易被操纵"],
      qs: [
        ["'成长股'是指一家……的公司", ["营收/利润快速扩张、通常高市盈率", "只派高股息", "价格从不变化", "政府拥有"], "想想快速扩张的科技公司——为未来定价，波动更大。"],
        ["'价值股'是指看起来……的股票", ["相对其利润和资产便宜", "市面上最贵的", "刚刚上市的", "买不到的"], "价值投资者猎寻被市场低估的扎实企业。"],
        ["'蓝筹股'是……", ["大型、成熟、可靠的公司", "微型高风险初创", "低于RM1的股票", "赌场公司"], "想想马来亚银行、苹果、微软——历史悠久的大公司。"],
        ["仙股（非常便宜的小公司）之所以风险高，主要因为……", ["波动大、流动性差、容易被操纵", "太无聊了", "法律规定费用更高", "派超高股息"], "'便宜'的价格 ≠ 划算。仙股可能暴跌，且很难卖出。"],
        ["沃伦·巴菲特最著名的方法是？", ["以合理价格买入优秀企业并长期持有", "日内炒币", "只买IPO", "预测每日价格波动"], "巴菲特的价值之道：优质公司、合理价格、极大耐心。"]
      ]},
  ]},
  { t: "风险与保护", d: "分散投资、ETF与你自己的大脑", ls: [
    { t: "理解风险", i: "每份回报都有代价：风险。目标不是逃避风险，而是用你承受得起的钱去承担聪明的风险。",
      n: ["高回报必然伴随高风险；'高回报零风险' = 骗局警报", "近期要用的钱不要投入股市；先备好应急基金", "杠杆放大盈亏，新手务必远离"],
      qs: [
        ["在投资中，更高的潜在回报通常伴随……", ["更高的风险", "零风险", "政府担保", "更低的风险"], "风险与回报是打包出售的。'高回报无风险' = 骗局警报。"],
        ["波动性的意思是……", ["价格摆动的幅度和速度", "公司的年龄", "交易费用", "派息频率"], "高波动的股票双向剧烈摆动。机会更多，也更考验心脏。"],
        ["未来几个月内要用的钱应该……", ["安全存放，不投入股市", "全押一只股票", "用来买仙股", "拿去抵押借钱"], "股票可能恰好在你需要现金时下跌。只投近期用不到的钱。"],
        ["投资之前，多数专家建议先准备好……", ["应急基金（3–6个月开支）", "一辆跑车", "一笔保证金贷款", "至少100万令吉"], "应急缓冲让你永远不会被迫在糟糕时机卖出投资。"],
        ["借钱投资（保证金/杠杆）之所以危险，是因为……", ["亏损被放大，可能欠得比本金还多", "费用消失了", "保证盈利", "券商禁止卖出"], "杠杆同时放大盈利和亏损。新手应该远离。"]
      ]},
    { t: "分散投资与ETF", i: "'别把鸡蛋放在同一个篮子里'是金融界最古老的建议——而ETF让它一键实现。",
      n: ["分散 = 一个持仓崩了，其他的能缓冲", "ETF = 一篮子股票一次买入，即时分散", "同一行业的5只股票不算真正分散"],
      qs: [
        ["分散投资的意思是……", ["把钱分散到多项投资中", "只买一只好股票", "每天交易", "完全避开股票"], "如果一个持仓崩盘，其他的能缓冲冲击。"],
        ["ETF（交易所交易基金）是……", ["打包成一个单位购买的一篮子股票", "单一公司的股票", "一种储蓄账户", "只是政府债券"], "一只ETF可持有数百只股票——即时分散，像股票一样交易。"],
        ["标普500指数ETF让你一次性投资于……", ["约500家美国最大的公司", "只有5家公司", "马来西亚的银行", "金条"], "指数ETF只是复制指数——全球新手的热门低费核心配置。"],
        ["持有5只全是马来西亚银行的股票，属于……", ["弱分散——同行业、同风险", "完美分散", "无风险", "违法"], "真正的分散跨越行业、国家和资产类型——而不只是名字不同。"],
        ["指数基金/ETF对新手的关键优势是……", ["费用低，无需挑选赢家", "保证每年20%", "零波动", "券商送免费股息"], "多数专业选股者长期跑不赢指数。直接持有指数很强大。"]
      ]},
    { t: "心理游戏", i: "市场最大的危险不是崩盘——是你自己的情绪。FOMO、恐慌和过度自信毁掉的投资组合，比烂股票还多。",
      n: ["FOMO让人追高买在顶部；恐慌抛售在底部锁定亏损", "定期定额（DCA）用纪律替代情绪", "没人能持续预测市场——'在场时间'胜过'择时'"],
      qs: [
        ["FOMO（错失恐惧症）通常让投资者……", ["在大涨后追高买入", "冷静低吸", "做更多研究", "更好地分散"], "追逐热点往往意味着买在顶部附近——就在下跌之前。"],
        ["崩盘时的恐慌抛售通常会……", ["在最糟糕的时刻锁定亏损", "保护长期回报", "是券商的要求", "赚取股息"], "市场历史上总会复苏。在底部卖出把暂时的下跌变成永久的亏损。"],
        ["定期定额投资（DCA）的意思是……", ["无论价格如何，定期投入固定金额", "只在历史高点买入", "每月卖出", "换成美元"], "DCA消除情绪：价格低时你自动买到更多股份。"],
        ["试图'择时'（预测顶部和底部）是……", ["极其困难——连专业人士也经常失败", "练习就能学会", "图表能保证", "ETF的必修课"], "'在市场里的时间胜过择时'——错过最好的几天会毁掉回报。"],
        ["朋友的'稳赚'内幕消息应该被当作……", ["自己做研究的提示，而非买入指令", "保证的利润", "要赶紧行动的内幕", "理财建议"], "没人能确定。'内幕消息+紧迫感'也是骗局的经典形态。"]
      ]},
  ]},
  { t: "你的投资工具箱", d: "费用、税务、汇率与个人计划", ls: [
    { t: "费用与汇率", i: "小成本会悄悄吃掉大回报。从马来西亚投资美股还多了一个变数：令吉本身。",
      n: ["手续费和价差直接侵蚀回报，长期复利放大伤害", "美股盈利可能被马币汇率变动抵消（或放大）", "长线投资者的最佳策略：少交易、选低费产品"],
      qs: [
        ["券商佣金和费用之所以重要，是因为它们……", ["直接减少你每笔交易的回报", "永远是零", "增加你的股息", "只对亏损收取"], "频繁交易让费用成倍增加。1%的成本拖累经过几十年复利会非常可观。"],
        ["除了佣金，每笔交易还有一项隐性成本是……", ["买卖价差", "公司的房租", "你的连胜纪录", "K线颜色"], "你按卖价买、按买价卖——每个来回都在无声地支付价差。"],
        ["你买的美股涨了10%，但马币兑美元升值10%，你以令吉计的回报大约是……", ["约0%", "+20%", "+10%", "-50%"], "汇率风险：美股盈利可能被马币/美元变动抵消（也可能放大！）。"],
        ["把马币换成美元买美股，通常涉及……", ["货币兑换费/汇差", "永远没有成本", "每笔交易需政府批准", "50%的税"], "换汇有自己的小价差/费用——跨境投资要把它算进去。"],
        ["对长线投资者来说，最聪明的费用策略是……", ["少交易，选择低成本基金/券商", "每天交易来摊平费用", "完全忽略费用", "只买仙股"], "更少交易 + 低费产品 = 市场回报更多留在你口袋里。"]
      ]},
    { t: "税务与规则（马来西亚版）", i: "好消息：马来西亚的税制对股票投资者相当友好。但跨境投资有些细节值得了解。（规则会变——务必核实最新规定。）",
      n: ["马来西亚个人投资者卖出上市股票的资本利得目前不征税", "美国对马来西亚投资者的股息预扣30%税", "规则会变：保留交易记录，定期核实最新政策"],
      qs: [
        ["对马来西亚个人投资者，马股上市股票的资本利得目前……", ["不征税", "征税30%", "征税50%", "付给券商"], "马来西亚不对个人的上市股票资本利得征税——一大本地优势。"],
        ["美国公司向马来西亚投资者派息时，美国通常预扣……", ["股息的30%", "什么都不扣", "5%", "90%"], "对马来西亚人的美国预扣税是30%。专注增长的美股可以绕开这项拖累。"],
        ["由于股息预扣税，一些马来西亚人偏爱那些……的美股", ["把利润再投资于增长而非派息", "派最多股息的", "是仙股的", "只在午夜后交易的"], "美股的资本利得不被预扣——只有股息会。"],
        ["保留买卖和股息记录很重要，因为……", ["跟踪业绩和任何税务事项都需要它们", "券商每小时删数据", "直接提高回报", "交易所要求自拍"], "良好记录 = 了解真实回报，并在规则改变时有备无患。"],
        ["税务和市场规则随时间……", ["会变——务必查阅最新官方规定", "永不改变", "只在美国会变", "是保密的"], "例如：马来西亚最近就调整了高收入者的股息税规则。保持更新！"]
      ]},
    { t: "你的个人计划", i: "策略胜过选股。让我们弄清你可能是哪种投资者——以及如何真正开始。",
      n: ["长线投资：压力小、费用低、历史站在你这边", "新手核心策略：定期买入分散的指数ETF", "从小额开始，持续学习——一致性是最大的优势"],
      qs: [
        ["长线投资者的主要目标是……", ["持有优质资产多年，让复利发挥作用", "从每小时的价格波动中获利", "从不持有股票", "每天跑赢市场"], "长线投资：压力更小、费用更低、历史站在你这边。"],
        ["相比之下，交易者试图……", ["从短期价格波动中获利", "永远持有", "避开所有图表", "只收股息"], "交易是一门高难度技能，失败率很高——多数新手交易亏钱。"],
        ["对多数新手来说，合理的核心策略是……", ["定期买入分散的指数ETF并长期持有", "全押一只热门股", "带杠杆做日内交易", "等待多年寻找'完美'时机"], "无聊者胜：分散、定期、长期。随着学习深入再加个股。"],
        ["最适合的起始投资金额是……", ["小额——学习期亏得起的钱", "全部积蓄", "借来的钱", "等发财了再说"], "从小开始，边做边学，随知识和信心增长再加码。"],
        ["新投资者最重要的习惯是……", ["一致性：持续学习、定期投资", "每5分钟看一次价格", "快速跟进内幕消息", "从不复盘错误"], "基础已打好——现在进阶单元在等你。继续攀登！🎉"]
      ]},
  ]},
  { t: "技术分析", d: "像交易者一样看图", ls: [
    { t: "趋势、支撑与阻力", i: "技术分析研究价格本身。首要技能：识别趋势，以及价格容易反弹的隐形地板（支撑）和天花板（阻力）。",
      n: ["上升趋势 = 一浪高过一浪（更高的高点和低点）", "支撑 = 下跌容易止住的地板；阻力 = 上涨容易停滞的天花板", "放量突破更可信；顺势而为，别逆势硬扛"],
      qs: [
        ["上升趋势的定义是……", ["一系列更高的高点和更高的低点", "一根阳线", "高股息", "低成交量"], "上升趋势 = 市场不断创出更高的峰和更高的谷。下降趋势则相反。"],
        ["'支撑位'是一个……的价格水平", ["下跌往往在此止住并反弹", "价格必定崩盘", "禁止交易", "派发股息"], "支撑 = 历史上买家出手的地板。不过它也可能被跌破！"],
        ["'阻力位'是一个……的价格水平", ["上涨往往在此停滞或反转", "价格必须上涨", "交易所关闭", "费用增加"], "阻力 = 历史上卖家出现的天花板。"],
        ["'突破'发生在价格……时", ["果断穿越支撑或阻力", "完全走平", "一分为二", "派息"], "放量突破阻力，往往预示趋势的新一波行情。"],
        ["经典的顺势格言是……", ["'趋势是你的朋友'——别和它作对", "永远逆势交易", "无视所有图表", "只在历史高点买入"], "顺着主导趋势交易让概率站在你这边。逆势的代价很高。"]
      ]},
    { t: "移动平均线", i: "移动平均线（MA）把价格噪音抹平成一条干净的线——最近N天的平均。它是地球上使用最多的指标。",
      n: ["MA = 最近N天收盘价的平均，抹平噪音看清趋势", "价格在200日线上方 = 长期趋势健康；金叉 = 看涨信号", "MA是滞后指标：确认趋势，不预测顶底"],
      qs: [
        ["50日移动平均线是……", ["最近50天收盘价的平均", "50天前的价格", "五折优惠", "未来50天的预测"], "均线抹平噪音，让底层趋势变得可见。"],
        ["价格在200日均线上方运行，通常暗示……", ["长期上升趋势", "破产", "必定下跌", "市场休市"], "200日线是经典的长期健康线。上方 = 偏多的大环境。"],
        ["'金叉'是指……", ["50日均线上穿200日均线", "金价翻倍", "两根K线相碰", "成交量归零"], "金叉 = 看涨信号。它的邪恶双胞胎'死叉'是看跌版本。"],
        ["移动平均线是'滞后'指标，因为它们……", ["由过去价格构成，所以反应偏晚", "完美预测未来", "一年更新一次", "无视价格"], "所有均线都跟在行情后面。它们确认趋势，不预测顶底。"],
        ["上升趋势中，价格回踩上行的均线常被视为……", ["潜在的低吸区域", "恐慌清仓的理由", "股息日", "拆股"], "趋势交易者常在关键均线附近买回调——同时准备好判断错误的预案。"]
      ]},
    { t: "指标与形态", i: "RSI、成交量和K线形态提供额外线索。但记住黄金法则：指标描述的是概率，永远不是确定性。",
      n: ["RSI > 70 = 超买，< 30 = 超卖——是'拉伸'不是'注定'", "成交量 = 信念：放量的行情更可信", "任何指标都不能单独取胜，要结合仓位和风险管理"],
      qs: [
        ["RSI（相对强弱指数）高于70，传统上暗示股票……", ["超买——涨势可能过度拉伸", "破产", "保证继续涨", "在派息"], "RSI >70 = 超买，<30 = 超卖。是拉伸而非注定——强趋势可以持续超买。"],
        ["放量突破与缩量突破相比……", ["更值得信任", "总是假的", "违法", "只适用于ETF"], "成交量 = 信念。大成交量支撑的大行情背后有更多真实参与者。"],
        ["'头肩顶'形态被视为潜在的……", ["趋势反转信号", "洗发水广告", "股息公告", "拆股"], "三个峰、中间最高——经典（但不完美）的见顶形态。"],
        ["'十字星'（开盘≈收盘）传递的信号是……", ["买卖双方僵持不下", "保证崩盘", "假期", "高利润"], "微小的实体 = 拉锯战以平局结束。接下来走向由环境决定。"],
        ["使用技术指标最健康的方式是……", ["作为概率工具，配合风险管理", "当作保证准确的水晶球", "把一切押在一个信号上", "取代所有思考"], "专业人士把信号与仓位管理和止损计划结合。没有指标能单独取胜。"]
      ]},
  ]},
  { t: "财务报表", d: "像专业人士一样读懂公司", ls: [
    { t: "利润表", i: "每家上市公司每季度都要交成绩单。利润表回答：它卖了多少、花了多少、真正赚了多少？",
      n: ["利润表 = 从营收（顶线）到净利润（底线）的完整故事", "毛利率高 = 定价能力强；利润率持续上升 = 生意在变强", "剔除一次性项目，才能看清真实、可持续的盈利能力"],
      qs: [
        ["利润表展示公司在某段时期的……", ["营收、成本和利润", "员工生日", "股价历史", "股东名单"], "它是从销售（顶线）一路到净利润（底线）的故事。"],
        ["毛利率衡量的是……", ["扣除直接生产成本后的利润占营收的百分比", "总负债", "CEO的奖金", "股价涨幅"], "高毛利率 = 强定价能力。软件约80%；超市约25%。"],
        ["净利润率20%意味着……", ["每RM1销售额中有RM0.20变成利润", "股价涨了20%", "20%的员工离职", "股息是20%"], "利润率体现效率。多年持续上升的利润率 = 生意在变强。"],
        ["营收同比（YoY）增长25%告诉你……", ["销售额比去年同期增长了四分之一", "利润有保证", "股价必涨25%", "成本降了25%"], "同比比较消除季节性——拿今年Q4和去年Q4比，而不是和Q3比。"],
        ["卖掉一栋楼产生的巨额利润（'一次性'项目）应该……", ["在评估核心业务时剔除", "当作永远可重复", "被审计师忽略", "直接付给你"], "剔除一次性项目，才能看到真实、可重复的盈利能力。"]
      ]},
    { t: "资产负债表", i: "资产负债表是一张快照：公司拥有什么（资产）、欠什么（负债）、剩给股东什么（权益）。",
      n: ["资产 = 负债 + 股东权益", "高负债在加息时最先受伤——买入前先看负债率", "现金充裕的公司能扛过风暴、抓住机会"],
      qs: [
        ["资产负债表的等式是……", ["资产 = 负债 + 股东权益", "利润 = 营收 + 成本", "价格 = 成交量 × 费用", "现金 = 负债 × 2"], "公司拥有的一切，要么靠借款，要么靠股东的钱来支撑。"],
        ["负债权益比高意味着公司……", ["严重依赖借来的钱", "没有负债", "派高股息", "是国有的"], "债务同时放大回报和风险——利率上升时，重债公司伤得很重。"],
        ["资产负债表上的大量现金给公司带来……", ["度过低谷和投资机会的灵活性", "股价自动上涨", "法律麻烦", "更高的费用"], "现金充裕的公司能扛过风暴，并在别人不能时买入机会。"],
        ["'账面价值'大致是……", ["资产减负债（股东权益）", "年报的价格", "去年的营收", "IPO价格"], "账面价值 = 会计意义上的净资产。价值投资者会拿它和市值比较。"],
        ["利率上升时，重债公司通常会……", ["受损，因为还款成本更高", "获益巨大", "毫无感觉", "停止披露"], "加息首先挤压重债企业——买入前先检查资产负债表。"]
      ]},
    { t: "现金流", i: "会计利润可以被'修饰'。现金不能。现金流量表展示真实进出的钱——专业人士最先看它。",
      n: ["'利润是观点，现金是事实'——有利润也可能没现金", "自由现金流 = 经营现金流 − 资本开支，用来支撑股息和回购", "红旗信号：利润上升但经营现金流持续疲弱"],
      qs: [
        ["一家公司可以账面盈利，却仍然……", ["现金枯竭", "从不交税", "拥有交易所", "印钞票"], "'利润是观点，现金是事实。'未收回的账款算利润，但不是现金。"],
        ["经营现金流衡量的是……", ["核心业务自身产生的现金", "卖股票的钱", "收到的银行贷款", "办公室装修费"], "持续为正的经营现金流 = 引擎真的在赚钱。"],
        ["自由现金流（FCF）是……", ["经营现金流减去资本开支", "免费送出的现金", "扣除成本前的营收", "股息总额"], "FCF = 维持/发展业务之后剩下的现金。它支撑股息和回购。"],
        ["'资本开支'（Capex）是指花在……上的钱", ["工厂设备等长期资产", "办公室零食", "股东礼物", "只是广告"], "重资本行业（航空、电信）必须不断再投入才能原地踏步。"],
        ["一个红旗组合是：账面利润上升，同时……", ["经营现金流持续疲弱或为负", "现金流也在上升", "有新产品", "员工更多"], "有利润没现金可能预示激进的会计处理。相信现金流量表。"]
      ]},
  ]},
  { t: "公司行动与进阶操作", d: "拆股、回购、做空与期权", ls: [
    { t: "拆股、回购与供股", i: "公司不断重塑自己的股份：拆分、回购或增发。每种操作对你的影响都不同。",
      n: ["拆股/红股：把同一块披萨切更多片——总价值不变", "回购减少流通股数，推高每股收益（EPS）", "供股/附加股增发新股，会稀释现有股东"],
      qs: [
        ["1拆2的拆股中，你原有的100股（每股RM10）变成……", ["200股，每股RM5——总价值不变", "200股，每股RM10——价值翻倍", "50股，每股RM20", "零股"], "拆股把同一块披萨切成更多片。价值不变，只是价格看起来更便宜。"],
        ["股份回购是指公司……", ["从市场买回自己的股票", "强迫你卖出", "赠送免费股票", "关门大吉"], "流通股变少 → 剩下的每股占有更多利润（EPS更高）。"],
        ["回购往往支撑股价，因为它们……", ["减少供给并提升每股收益", "违法", "让营收翻倍", "派发股息"], "回购是节税的资本返还方式——受苹果等美国巨头青睐。"],
        ["供股（公司发行新股筹资）可能……", ["稀释现有股东的持股比例", "对谁都没影响", "只在美国发生", "保证利润"], "股数变多 = 你的份额缩水，除非你按比例认购新股。"],
        ["'红股'（免费送股）让你变富的程度是……", ["本身没有——像拆股一样，价值不变", "财富翻倍", "股息三倍", "直接给现金"], "红股也是重新切披萨。看总价值，别看股数。"]
      ]},
    { t: "卖空（做空）", i: "是的，股票下跌也能赚钱。卖空者借入股票卖出，指望更便宜时买回。威力大——也危险。",
      n: ["做空 = 借股卖出、低价买回，赚取差价", "做空的最大亏损是无限的——股价可以无限上涨", "轧空：上涨迫使空头回补，反而火上浇油（GameStop 2021）"],
      qs: [
        ["卖空的意思是……", ["卖出借来的股票，希望更便宜时买回", "快速卖出", "只卖100股", "卖给个子矮的人"], "RM10做空，RM7买回 → 每股赚RM3。若上涨，你就亏损。"],
        ["做空头寸的最大亏损是……", ["无限——价格可以无限上涨", "投入的本金", "零", "上限10%"], "股票最多跌到零，却能无限上涨。做空的风险是不对称的。"],
        ["'轧空'发生在……", ["上涨迫使空头回补，进一步推高价格", "空头大赚时", "市场提前收市", "股息翻倍"], "GameStop 2021：恐慌性回补几周内把股价推高超过1,500%。"],
        ["对新手来说，卖空……", ["最好等经验非常丰富后再碰", "是最安全的策略", "是券商的要求", "免费用"], "借券费、保证金追缴、无限风险——先理解它，但别从这里开始。"],
        ["一只股票的'空头持仓'很高，说明……", ["很多投资者押注它会下跌", "人人都爱它", "它派高股息", "它不可能跌"], "重仓做空 = 强烈的质疑……也是潜在轧空的原始燃料。"]
      ]},
    { t: "期权（了解，先别碰）", i: "期权是关于股票的合约——市场的电动工具。多数新手用它亏钱，所以这节课是护甲，不是邀请函。",
      n: ["看涨期权(Call) = 买入的权利；看跌期权(Put) = 卖出的权利", "期权会到期且自带杠杆——判断对但太晚 = 全亏", "先精通股票，把期权当作以后的章节"],
      qs: [
        ["看涨期权（Call）给你的权利（而非义务）是……", ["在到期前以约定价格买入股票", "随时卖出股票", "永远收股息", "投两次票"], "Call = 看涨押注。股价升破行权价时，它的价值会跳升。"],
        ["看跌期权（Put）给你的权利是……", ["在到期前以约定价格卖出股票", "以任何价格买入", "延迟交税", "拆分股票"], "Put = 看跌押注或保险。股票下跌时它会增值。"],
        ["你为期权支付的价格叫做……", ["权利金（Premium）", "价差", "收益率", "保证金"], "权利金预先支付——如果押注没在期限内应验，它可能归零。"],
        ["期权比股票风险更高，主要因为它们……", ["会到期且自带杠杆", "不派股息", "周末交易", "要花几百万"], "股票可以熬过低谷。期权在到期日死亡——判断对但太迟 = 全部亏光。"],
        ["新手对待期权最明智的方式是……", ["学懂概念；只有经过真正学习和练习后才交易", "把积蓄梭哈每周看涨期权", "当作免费的钱", "立刻裸卖期权"], "多数散户期权交易者亏钱。先精通股票；把期权当作以后的章节。"]
      ]},
  ]},
  { t: "宏观大局", d: "利率、通胀与全球力量", ls: [
    { t: "利率", i: "中央银行——美联储、马来西亚国家银行——设定'钱的价格'。它们的决定牵动地球上每一个股市。",
      n: ["国行(BNM)设定马来西亚的OPR；美联储(Fed)设定美国利率", "加息压制股市：借贷更贵、定存更有吸引力", "成长/科技股对加息最敏感——远期利润被折现得更狠"],
      qs: [
        ["设定隔夜政策利率（OPR）的马来西亚中央银行是……", ["马来西亚国家银行（BNM）", "马来亚银行", "美联储", "马来西亚交易所"], "国行设定马来西亚的关键利率（OPR）；美联储（'the Fed'）设定美国的。"],
        ["利率上升时，股市普遍承压，因为……", ["借贷成本上升，安全的储蓄更有吸引力", "公司自动赚更多", "交易被禁止", "股息被取缔"], "更高利率 = 更贵的债务 + 与股票竞争的诱人定存。"],
        ["中央银行降息时，通常是想……", ["刺激借贷、消费和经济", "惩罚投资者", "加剧衰退", "关闭市场"], "廉价资金鼓励增长——通常是股市的顺风。"],
        ["成长/科技股往往被加息打击最重，因为……", ["它们的价值严重依赖遥远未来的利润", "它们没有员工", "它们派高股息", "它们只在夜间交易"], "更高的利率缩小了远期收益的现值——成长股感受最深。"],
        ["'别和美联储作对'的意思是……", ["央行政策是值得敬畏的强大市场力量", "起诉政府", "无视利率", "只买美股"], "美联储放水或抽水时，市场通常跟随。顺着潮水交易。"]
      ]},
    { t: "通胀与市场周期", i: "经济按周期呼吸：扩张、顶峰、衰退、复苏。股市随这个节奏起舞——通常还领先几步。",
      n: ["通胀侵蚀现金购买力——这正是要投资的原因之一", "市场是前瞻的：常在坏消息还满天飞时提前见底", "防御性行业（公用事业、医疗、必需消费）在低谷更抗跌"],
      qs: [
        ["通货膨胀是指……", ["物价普遍上涨，侵蚀现金购买力", "股票上涨", "工资翻倍", "银行倒闭"], "通胀4%时，RM100明年只能买到约RM96的东西——这正是人们投资的原因。"],
        ["长期持有股票的一个经典理由是它们……", ["长期来看历史上跑赢通胀", "从不下跌", "有黄金背书", "支付固定利息"], "现金悄悄输给通胀；有生产力的企业能提价并增长。"],
        ["经济衰退是……", ["经济活动显著且持续的下滑", "市场假期", "一种股息", "一家交易所"], "衰退带来利润下滑和悲观市场——以及历史上最终到来的复苏。"],
        ["股市往往在什么时候见底回升？", ["在经济新闻转好之前", "恰好在新闻最好时", "从不", "只在一月"], "市场是前瞻的。头条还一片惨淡时，它已在为复苏定价。"],
        ["在低迷期更抗跌的'防御性'行业包括……", ["公用事业、医疗保健和必需消费品", "只有豪华游艇", "网红meme股", "仙股矿商"], "任何经济环境下人们都要用电、吃药、买食物。周期股（航空、汽车）波动更剧烈。"]
      ]},
    { t: "全球力量", i: "资金跨越国界追逐回报。对马来西亚投资者来说，美元、油价和世界大事都在牵动你的组合。",
      n: ["美元走强时，资金常撤离新兴市场，压制马股", "马来西亚是产油国：油价影响令吉和市场情绪", "对突发头条的膝跳式交易通常是亏钱的——分散是你的减震器"],
      qs: [
        ["美元大幅走强时，马来西亚等新兴市场常会看到……", ["外资流出，本地股市承压", "自动繁荣", "交易所关闭", "永远零影响"], "强势美元把全球资本吸向美国，给新兴经济体带来压力。"],
        ["作为主要油气生产国，马来西亚的市场和令吉受什么影响？", ["全球油价", "香蕉收成", "美国学校假期", "巴黎的天气"], "油价波动影响国油相关收入、政府财政和市场情绪。"],
        ["'财报季'是指……", ["多数公司公布季度业绩、股价剧烈波动的时期", "农场收割", "市场休市一个月", "报税截止"], "业绩与预期的差异引发单日大幅波动——每个财报季波动性都会飙升。"],
        ["对每条吓人的地缘政治头条立即做出反应，通常是……", ["亏钱的策略——市场常常从冲击中恢复", "专业的做法", "法律要求", "免费的"], "战争、选举、危机：市场先晃动，然后通常重新聚焦于盈利。恐慌交易代价高昂。"],
        ["马来西亚投资者面对世界大事最聪明的姿态是……", ["保持了解、保持分散、避免膝跳式交易", "每条头条都清仓", "彻底无视世界", "只信谣言"], "跨国家、跨行业的分散配置就是你的减震器。"]
      ]},
  ]},
  { t: "组合管理", d: "配置、仓位与何时卖出", ls: [
    { t: "资产配置", i: "研究表明，你的资产组合——股票、债券、现金——比你挑了哪只股票更重要。这是财富的建筑学。",
      n: ["股/债/现金的比例决定组合的大部分风险与回报", "越年轻可承受越多股票——时间能治愈崩盘", "再平衡强制你做到人人嘴上说的：高卖低买"],
      qs: [
        ["资产配置是指决定……", ["如何在股票、债券、现金等之间分配资金", "买哪一只股票", "券商的配色主题", "市场几点开盘"], "股/债/现金的组合决定了投资组合大部分的风险和长期回报。"],
        ["更年轻的投资者通常可以持有更多股票，因为他们……", ["有几十年时间从低谷中恢复", "更聪明", "不付费用", "拿到更好的价格"], "时间治愈崩盘。越接近用钱的时候 → 逐渐转向更安全的资产。"],
        ["债券在组合中主要提供……", ["稳定性和收益，缓冲股票波动", "最大化增长", "彩票式暴富", "免费杠杆"], "债券通常比股票波动小——是投资组合的减震器。"],
        ["'核心-卫星'策略是指……", ["稳定的指数基金核心，加上小额高风险的卫星仓位", "投资航天公司", "只买卫星电视股", "100%现金"], "例如：80%全球指数ETF（核心）+ 20%个股（卫星）。"],
        ["再平衡是指……", ["定期恢复目标比例：减持赢家、补足输家", "每年清仓", "再也不交易", "只对亏损加倍下注"], "再平衡强制执行人人都自称拥有的纪律：高卖低买。"]
      ]},
    { t: "仓位管理与卖出", i: "人人纠结买什么。专业人士纠结买多少——以及何时卖。生存之道就在这里。",
      n: ["仓位管理：任何一只股票都不该大到出错会重伤你", "最好的卖出理由是'论点破裂'，而不是价格抖了一下", "越跌越买只有在企业依然强劲时才明智"],
      qs: [
        ["仓位管理是……", ["决定每项投资投入多少钱", "股票代码的字体大小", "公司办公室的大小", "你的屏幕分辨率"], "新手常用准则：任何单一股票的仓位都不要大到出错会真正伤到你。"],
        ["把组合的80%押在一只令人兴奋的股票上，属于……", ["集中风险——一个错误就能重创你", "完美分散", "盈利的必要条件", "无风险"], "再伟大的公司也会崩盘。仓位管理保护你免受自己自信错误的伤害。"],
        ["卖出股票的最佳理由是……", ["你当初买入的理由（论点）已经破裂", "价格跌了2%", "陌生人说要卖", "今天是星期二"], "基于事实卖出：业务恶化、更好的机会或再平衡——而不是价格的抖动。"],
        ["止损单的设计目的是……", ["价格跌到你设定的水平时自动卖出，限制亏损", "保证利润", "停掉所有费用", "阻止买入"], "止损强制执行纪律，不过快市中价格可能跳空越过它。"],
        ["'越跌越买'（摊低成本）只有在什么时候才明智？", ["企业依然强劲、你的论点完好无损", "价格快速下跌时", "你生气的时候", "聊天群说可以时"], "给受伤的好企业加仓 = 机会。给垂死的企业加仓 = 把好钱扔进坏窟窿。"]
      ]},
    { t: "跟踪与复盘", i: "能被衡量的才能被改进。伟大的投资者记录决策、对照基准、研究自己的错误。",
      n: ["用指数（标普500/KLCI）做基准来公平评判自己", "交易日志暴露你的真实模式：FOMO买入、恐慌卖出", "少看盘、定期复盘；能控制的是成本，不是市场"],
      qs: [
        ["要公平评判你的表现，应该把回报和什么比较？", ["标普500或KLCI等基准指数", "邻居的吹嘘", "随机运气", "只看上周"], "如果一只简单的指数ETF连续几年跑赢你的选股……结论不言自明。"],
        ["交易日志（记录你买卖的原因）帮助你……", ["发现反复出现的错误并改进", "取悦税务局", "推高股价", "避免一切亏损"], "记忆会美化自己。日志展示你的真实模式：FOMO买入、恐慌卖出、运气与实力。"],
        ["一笔盈利的交易证明了……", ["很少——小样本里运气主导", "你是下一个巴菲特", "系统有效", "你该全押"], "用许多决策和完整的市场周期来评判实力，而不是一次幸运的胜利。"],
        ["每隔几分钟就查看组合，通常导致……", ["焦虑和过度交易", "更好的回报", "更多股息", "更低费用"], "长线投资者少看反而做得更好。设定每周或每月的复盘节奏。"],
        ["降低后最能可靠改善回报的成本是……", ["费用、不必要的交易和税务", "咖啡开销", "图表配色", "新闻订阅"], "你控制不了市场——但你能控制成本。省下的每一分钱都在复利。"]
      ]},
  ]},
  { t: "投资大师之路", d: "专业研究、识破骗局、毕业", ls: [
    { t: "研究流程", i: "真正的专业人士买入前会调查：商业模式、护城河、数字、管理层。这是清单式思维。",
      n: ["最好的一手资料：年报和官方文件（不是匿名论坛）", "护城河 = 品牌、网络效应、转换成本等持久竞争优势", "买之前要能用一段简单的话讲清这家公司怎么赚钱"],
      qs: [
        ["关于上市公司最好的一手信息来源是它的……", ["年报和官方文件", "匿名论坛帖子", "朋友的表亲", "它的商标"], "年报（在交易所/SEC网站和券商App上）包含真实的审计数字。"],
        ["公司的'护城河'指的是它的……", ["保护利润的持久竞争优势", "总部的水景", "总负债", "股票数量"], "品牌、网络效应、转换成本、规模——护城河能把竞争者挡在外面多年。"],
        ["股票筛选器是一种……的工具", ["按你选的条件从数千只股票中筛选", "屏蔽不良网站", "预测价格", "发放股息"], "按市盈率、股息率、增长、负债筛选……然后深入研究入围名单。"],
        ["评估管理层素质包括查看……", ["过往业绩、报告中的诚实度和内部人持股", "他们的穿搭品味", "办公室零食", "他们的星座"], "持有自家股票、坦率谈论错误的领导者，往往善待股东。"],
        ["买入之前，你应该能够解释……", ["这家公司如何赚钱，用一段简单的话", "什么都不用——凭感觉就行", "只需要股票代码", "CEO的生日"], "巴菲特的能力圈：讲不清这门生意，就没法评判这只股票。"]
      ]},
    { t: "骗局与陷阱", i: "钱聚集的地方，猎食者就会跟来。马来西亚的投资骗局不少——在他们认识你的银行账户之前，先认清这些红旗。",
      n: ["最大红旗：'保证'高回报——真投资永远有风险", "拉高出货：VIP群喊单仙股，内部人高位倒货", "投资前先查证券委员会(SC)的持牌名单和警示名单"],
      qs: [
        ["最大的骗局红旗是……", ["'保证'的无风险高回报", "经审计的财务报表", "低费用", "无聊的指数基金"], "真正的投资永远有风险。'保证每月20%' = 快跑。"],
        ["拉高出货（pump-and-dump）的运作方式是……", ["炒高廉价股票后，内部人抛售给受害者", "合法提高股息", "政府刺激", "降低费用"], "Telegram/WhatsApp的'VIP荐股群'催促买入仙股，就是经典载体。"],
        ["庞氏骗局用什么支付'回报'？", ["新受害者的本金，而非真实利润", "真实的经营收入", "政府拨款", "银行利息"], "新钱不断进来它就能运转。新钱一停就崩塌——你的本金也在里面。"],
        ["在马来西亚，信任任何投资机构之前，你应该查……", ["证券委员会（SC）的持牌名单和投资者警示", "他们的Instagram粉丝数", "他们开的车", "他们的承诺"], "SC公布持牌公司名单和投资者警示黑名单。无牌照 = 转身走人。"],
        ["投资中的紧迫感施压（'今晚截止！'）是……", ["操纵手段——真机会经得起一周的思考", "标准的良好做法", "法律要求", "股息信号"], "骗子把FOMO武器化。'睡一觉再决定'是一种超能力。"]
      ]},
    { t: "毕业：下一步", i: "核心课程的最后一课！你现在懂的已经超过许多用真钱交易的人。以下是把知识转化为一生聪明投资的方法。",
      n: ["先用模拟盘练习，直到是流程而非运气在产生结果", "第一笔真钱投资：小额定投低费指数ETF", "耐心+纪律+一致性，几十年下来胜过聪明"],
      qs: [
        ["从学习通往真金白银最安全的桥梁是……", ["先进行模拟交易（就像你的模拟器！）", "立刻全押", "借钱投资", "抄陌生人的作业"], "用虚拟资金练习，直到是你的流程——而不是运气——在产生结果。"],
        ["对多数新手来说，明智的第一笔真钱投资是……", ["小额、定期投入一只低费的宽基指数ETF", "一只火热的仙股", "每周期权", "带杠杆的外汇机器人"], "先建立分散的核心。随着能力提升，再加入个股。"],
        ["你的投资知识应该……", ["持续更新——市场和规则在演变", "学完这个App就封存", "只依赖一位大师", "保密"], "书籍、年报、优质财经媒体——学习永远不会真正停止。"],
        ["对投资头几年的正确预期是……", ["稳步学习并犯些错误——追求进步而非完美", "立即暴富", "永不亏损", "每月跑赢巴菲特"], "每个人都要向市场交'学费'。小仓位让学费保持在可负担范围。"],
        ["你已完成12个核心单元。投资者的终极优势是……", ["耐心、纪律和数十年如一日的坚持", "秘密指标", "凌晨3点交易", "幸运符"], "恭喜毕业！🎓📈 时间和心性胜过聪明。下方还有6个大师级单元等着你！"]
      ]},
  ]},
  { t: "估值大师课", d: "PEG、市净率、EV/EBITDA、DCF思维与安全边际", ls: [
    { t: "超越市盈率", i: "市盈率只是开局的第一步。不同的生意需要不同的镜头：成长股看PEG，银行看市净率，重债公司看EV/EBITDA，尚未盈利的公司看市销率。",
      n: ["PEG = 市盈率 ÷ 增长率；接近1表示成长定价合理", "市净率适合银行和重资产公司；EV/EBITDA能跨负债水平比较", "没有万能指标——为不同生意选对镜头"],
      qs: [
        ["PEG比率是用市盈率除以……", ["股息率", "预期盈利增长率", "账面价值", "总负债"], "PEG ≈ 1 暗示成长定价合理（彼得·林奇的经验法则）。市盈率30、增长30% = PEG 1.0。"],
        ["市盈率30、增长10% vs 市盈率15、增长15%——按PEG谁更便宜？", ["第一家（PEG 3.0）", "完全相同", "第二家（PEG 1.0对3.0）", "PEG无法比较公司"], "30÷10 = 3.0 对 15÷15 = 1.0。看起来'更贵'的市盈率可能藏着更便宜的成长故事——反之亦然！"],
        ["市净率（P/B）对哪类公司最有意义？", ["银行和产业公司等重资产企业", "轻资产软件初创", "Meme股", "所有公司都一样"], "银行的资产是金融资产，账面接近真实价值，所以账面价值有意义。对靠品牌或代码的公司，市净率会误导。"],
        ["当公司的什么差异很大时，EV/EBITDA比单纯市盈率更好用？", ["商标颜色", "代码长度", "成立年份", "负债水平"], "企业价值(EV)包含债务和现金，所以EV/EBITDA能跨不同资本结构比较整体企业的标价。"],
        ["高速成长但仍亏损的公司通常用什么估值？", ["市盈率", "市销率（P/S）", "股息率", "票息率"], "没有盈利 → 没有市盈率。以销售额为基础的倍数填补空缺——务必加倍小心，因为销售额不是利润。"]
      ]},
    { t: "内在价值与DCF思维", i: "一家企业的价值等于它未来产生的所有现金，折现回今天。你不需要巨型电子表格来用DCF思考——只需要这套逻辑。",
      n: ["企业价值 = 未来现金流折现到今天的总和", "利率（折现率）越高 → 现值越低", "DCF输出只是估计——垃圾假设进，垃圾估值出"],
      qs: [
        ["内在价值最贴切的描述是……", ["最后成交价", "所有未来现金流折现到今天的总和", "只是账面价值", "分析师说了算"], "价格是每天的观点；内在价值是你对这台'现金机器'真实价值的估计。"],
        ["为什么明年到手的RM100不如今天的RM100值钱？", ["货币时间价值——今天的现金可以投资增值", "未来的令吉不合法", "银行拒收未来的钱", "并不会更不值钱"], "折现是复利的逆运算：越晚到的现金要缩水折回现值。"],
        ["在DCF中调高折现率，算出的价值会……", ["更高", "不变", "更低", "永远为负"], "未来现金被罚得更重——这正是加息碾压长久期成长股估值的原因（第10单元！）。"],
        ["DCF模型最大的实际弱点是……", ["科技股禁用", "微调假设就能让答案大幅摇摆", "不需要任何假设", "只适用于美元"], "把增长从8%改成10%，'合理价值'可能跳升40%。用区间思考，别迷信虚假的精确。"],
        ["你估算内在价值RM5，股价RM8。有纪律的做法是……", ["趁涨快买", "把估值改成一样", "拿积蓄做空", "放弃——价格高于你的估值"], "纪律就是放走定价过高的股票。投资没有'三振出局'——等你的好球。"]
      ]},
    { t: "安全边际", i: "格雷厄姆的安全带：既然你的估值总会有错的时候，就只在折扣大到能吞下你的错误时才买入。",
      n: ["安全边际 = 以远低于估值的价格买入", "生意越难预测，要求的折扣越大", "安全边际保护你免受错误、坏运气和自己的乐观"],
      qs: [
        ["安全边际的意思是以什么价格买入？", ["相对估算内在价值有显著折扣", "只要公司好，任何价格", "昨天的高点", "只买IPO价"], "价格与价值的差距，就是分析出错、运气不佳或未来变卦时你的保护垫。"],
        ["你估值RM10，要求30%的安全边际，最高买入价是……", ["RM13", "RM10", "RM7", "RM3"], "10 × (1 − 0.30) = RM7。这个折扣在错误伤到钱包之前先把它吸收掉。"],
        ["更难预测、更不稳的生意应该要求……", ["完全不要边际", "更宽的安全边际", "更多杠杆", "负的边际"], "可能的未来范围越广，要求的折扣越深。稳定的公用事业比登月式初创需要的缓冲小得多。"],
        ["安全边际主要保护你免受……", ["股息", "低费用", "分散投资", "自己的估算错误和坏运气"], "它是被定价的谦逊。再好的分析师也常出错——安全边际让'错'变得可以幸存。"],
        ["'价格是你付出的，价值是你得到的'这句名言来自……", ["沃伦·巴菲特", "TikTok交易大师", "马来西亚交易所规则手册", "牛顿"], "巴菲特的核心思想：价格和价值是两回事——利润就藏在两者的差距里。"]
      ]},
  ]},
  { t: "比率分析利器", d: "ROE、ROIC、杜邦分析与筛选清单", ls: [
    { t: "盈利能力比率", i: "公司把资源变成利润的本事有多大？ROE、ROA和ROIC是专业人士最先检查的质量仪表盘。",
      n: ["ROE = 净利润 ÷ 股东权益，但可能被债务放大", "ROIC衡量对全部资本的回报——无法靠杠杆美化", "高ROIC + 再投资空间 = 内部复利机器"],
      qs: [
        ["ROE（净资产收益率）等于……", ["净利润 ÷ 股东权益", "营收 ÷ 总资产", "股息 ÷ 股价", "负债 ÷ 权益"], "ROE回答：股东留在公司里的每一令吉，今年赚回了多少仙？"],
        ["公司可以不改善生意就抬高ROE，方法是……", ["多交税", "堆积债务（杠杆）", "增发股票", "降价"], "债务越多，权益基数越小，同样的利润看起来ROE更高。永远要检查ROE是怎么来的。"],
        ["ROIC比ROE更进一步，因为它衡量利润相对于……", ["只有现金", "只看本月", "全部投入资本——权益加债务", "营销开支"], "ROIC无法被杠杆美化。对全部资本都能赚高回报的生意，才是真正的好机器。"],
        ["巴菲特寻找能以高ROIC再投资利润的公司，因为……", ["价值在公司内部像雪球一样复利", "保证派息", "税收归零", "代码更短"], "高ROIC + 大再投资跑道 = 内部复利机器。这是长期十倍股背后的引擎。"],
        ["公平比较ROE的最佳方式是……", ["地球上任意两家公司之间", "同行业之内", "股票和榴莲之间", "只比银行"], "软件公司和超市的资本需求天生不同。同行业比较才能保持测试的诚实。"]
      ]},
    { t: "健康比率与杜邦分析", i: "盈利能力告诉你引擎的马力；健康比率告诉你这辆车撞了还能不能活。杜邦分析则揭示回报到底从哪来。",
      n: ["流动比率、利息保障倍数是资产负债表的体检项目", "杜邦：ROE = 利润率 × 资产周转 × 杠杆", "纯靠杠杆推高的ROE是穿着西装的警报"],
      qs: [
        ["流动比率比较的是……", ["流动资产与流动负债", "价格与盈利", "股息与债务", "营收与员工数"], "低于1意味着近期要付的账单超过手头的流动资源——要查明原因。多数行业1.5–2较为舒适。"],
        ["利息保障倍数（EBIT ÷ 利息支出）为8倍意味着……", ["公司付8%的利息", "利润能覆盖利息8次——很从容", "债务是权益的8倍", "股价会涨8倍"], "低于约3倍开始难受；低于1.5倍，公司主要是在为银行打工。"],
        ["杜邦分析把ROE拆解为利润率 × 资产周转率 × ……", ["股息率", "贝塔", "杠杆", "成交量"], "同样15%的ROE，可以来自高利润率（奢侈品）、快周转（超市）或重债务（危险）。杜邦揭示是哪一种。"],
        ["纯粹由杠杆上升推动的ROE上升是……", ["穿着'改善'外衣的警报", "永远是好消息", "不可能发生", "派息信号"], "靠借钱撑起的ROE在低谷或加息时蒸发得飞快。优质的ROE来自利润率和效率。"],
        ["对非银行公司做快速偿债体检，投资者常看……", ["负债权益比和利息保障倍数的组合", "商标设计", "门店数量", "CEO的年龄"], "债有多少？还得轻不轻松？这两个问题能抓住大多数资产负债表上的定时炸弹。"]
      ]},
    { t: "你的筛选清单", i: "一个筛选器几秒钟就能把1,000只股票变成10只的候选名单。但记住：筛选产生的是候选，不是决定——研究才做决定。",
      n: ["筛选是漏斗第一步：量化过滤，然后定性研究幸存者", "组合式条件：ROE>15%、负债可控、多年增长、派息纪录", "过度拟合历史的筛选器，往往考不过未来"],
      qs: [
        ["股票筛选器的最佳用途是……", ["取代所有研究", "把庞大市场过滤成可研究的候选名单", "预测明天的价格", "选彩票号码"], "筛选是漏斗的第一步：先量化过滤，再对幸存者做定性研究（第12单元第1课）。"],
        ["一套合理的新手质量筛选可能组合……", ["ROE>15%、债务可控、5年利润增长、派息纪录", "只看最低价", "公司名字最酷", "波动最大"], "质量+估值+一致性的过滤，能在你翻开年报前先剔除大部分垃圾。"],
        ["通过所有筛选的股票仍然需要……", ["立刻全押买入", "定性研究：护城河、管理层、行业、投资论点", "什么都不用", "幸运符"], "数字看不见夕阳行业、造假或天才对手。筛选出名单；思考做决定。"],
        ["不断微调筛选条件直到历史回测完美，这种危险叫……", ["复利", "过度拟合/曲线拟合", "分散投资", "定期定额"], "为解释过去而雕琢的筛选器，往往在未来失灵。条件要简单，并扎根于商业逻辑。"],
        ["筛选之后的好习惯是……", ["建立观察名单日志，为每个候选写下论点", "把筛选结果全买了", "删掉结果", "每小时重筛一次"], "买入之前先写论点。未来的你才能判断论点是否破裂——第11单元的黄金卖出法则。"]
      ]},
  ]},
  { t: "收息投资深潜", d: "股息陷阱、REIT精通与股息雪球", ls: [
    { t: "派息率与股息陷阱", i: "诱人的股息率可能是礼物——也可能是鱼饵。派息率和自由现金流会告诉你这份股息是堡垒还是布景。",
      n: ["派息率 = 股息 ÷ 盈利；超过100%不可持续", "股息陷阱：股价暴跌'制造'出的高息", "耐用的股息要有自由现金流撑腰"],
      qs: [
        ["派息率等于……", ["股息 ÷ 净盈利", "股价 ÷ 股息", "债务 ÷ 股息", "股息率 × 成交量"], "它显示利润中拿出多少派息。60%的派息率留有成长和抗震空间；110%就是入不敷出。"],
        ["派息率超过100%意味着公司在……", ["格外赚钱", "派发它没赚到的股息——长期不可持续", "免税", "必买"], "派得比赚得多，就在消耗现金或增加债务。迟早有东西要被砍——通常是股息。"],
        ["经典的股息陷阱长这样……", ["股价暴跌'制造'出的12%股息率", "每年增长的3%股息率", "无聊的公用事业股", "指数基金"], "股息率 = 股息 ÷ 股价。股价腰斩时，账面股息率翻倍——恰好在陷入困境的公司砍股息之前。"],
        ["盈利之外，耐用的股息还应该有什么撑腰？", ["自由现金流", "新闻稿", "高市盈率", "酷炫商标"], "股息付的是现金，不是会计利润（第8单元第3课！）。自由现金流疲弱+丰厚股息 = 倒计时。"],
        ["周期性公司在盈利顶峰显示低派息率，隐藏的风险是……", ["下行周期盈利崩塌，真实的派息负担骤增", "没有风险——周期股最安全", "分散过头", "波动太低"], "要用完整周期评判派息率。利润顶峰的年份会美化所有股息指标。"]
      ]},
    { t: "REIT精通", i: "马来西亚REIT是收息族的宠儿——但专业人士会越过股息率，去看负债比率、出租率和净产业收入。让我们像房东一样读懂REIT。",
      n: ["马来西亚REIT分派≥90%收入可获税务透明待遇", "负债比率（gearing）上限约50%；出租率是租金引擎", "REIT对利率双重敏感：债务成本+收益率竞争"],
      qs: [
        ["马来西亚REIT要享受税务透明待遇，须至少分派收入的……", ["10%", "50%", "90%", "没有要求"], "分派90%以上，REIT本身可免公司税——这是REIT股息率偏高的关键原因。"],
        ["REIT的负债比率（gearing）衡量……", ["租金增长", "债务占总资产的比例", "商场数量", "租户满意度"], "马来西亚REIT有负债上限（约50%）。负债越高 = 对利率越敏感——记得第10单元！"],
        ["商场REIT出租率下滑预示着……", ["租金收入将走弱", "股息很快提高", "风险更低", "拆股"], "空置单位不交租。出租率和续租租金变化，就是REIT版的'同店销售'。"],
        ["NPI（净产业收入）是……", ["租金收入减去物业运营成本", "管理人的薪水", "一种政府税", "股价 × 单位数"], "NPI是物业引擎的真实产出——在融资成本之前。NPI增长 = 明天的分派更健康。"],
        ["利率大幅上升时REIT价格常下跌，因为……", ["债务成本上升，且更安全的收益开始和REIT分派竞争", "租户瞬间消失", "楼会缩小", "负债变违法"], "REIT是带着债务的收益工具——对利率双重暴露。反过来：降息往往会托起它们。"]
      ]},
    { t: "股息雪球", i: "股息再投资买入更多股份，更多股份派更多股息，再买更多股份。时间会把这个循环滚成真正的财富——前提是你喂给它质量。",
      n: ["DRIP：股息自动再投资，踩下复利踏板", "成本收益率随派息增长逐年上升", "股息增长型往往长期跑赢静态高息"],
      qs: [
        ["DRIP（股息再投资计划）会自动……", ["用股息买入更多股份", "让股息翻倍", "卖掉你的亏损股", "免除所有税"], "再投资是复利的油门（第3单元第3课）。历史上，再投资的股息贡献了股票总回报的一大部分。"],
        ["'成本收益率'会逐年上升，当……", ["买入后公司持续提高股息", "价格下跌", "你每天刷App", "费用增加"], "RM1买入、派息4仙（4%）。如果派息涨到8仙，你的成本收益率就是8%——雪球在滚动。"],
        ["就长期财富而言，股息'增长'股往往胜过静态高息股，因为……", ["增长的派息代表健康的生意，复利更快", "高息违法", "增长股永不下跌", "券商偏爱"], "3%股息率、每年增长10%，会以惊人速度反超冻结的6%——而且通常骑在更强的生意上。"],
        ["不做质量检查、只追马股最高股息率，通常收获……", ["股息陷阱和资本亏损", "保证暴富", "更低风险", "免费分散"], "市场很少白送安全的12%。把股息率与派息率、自由现金流和生意健康放在一起看——本单元第1课！"],
        ["股息雪球真正的燃料是……", ["时间和持续的再投资", "每天交易", "杠杆", "预测利率"], "几十年 × 再投资 × 增长的派息 = 无聊的奇迹。早点启动循环，尽量少去打扰它。"]
      ]},
  ]},
  { t: "债券、基金与马来西亚工具箱", d: "债券与伊斯兰债券、基金费用战、EPF/ASNB/PRS", ls: [
    { t: "债券与伊斯兰债券", i: "债券是你借给政府或公司的贷款，换取定期付款。马来西亚还有个特色：它是伊斯兰债券（Sukuk）的世界之都。",
      n: ["债券持有人是放贷者，不是股东；利率升 → 债券价格跌", "期限越长，对利率越敏感（久期）", "Sukuk以资产利润代替利息；马来西亚全球领先"],
      qs: [
        ["买入债券让你成为公司的……", ["部分所有者", "放贷者", "员工", "客户"], "股东拥有；债券持有人放贷。债券支付固定票息，到期归还本金——通常比股票平静。"],
        ["当市场利率上升时，已发行债券的价格通常……", ["上涨", "固定不动", "下跌", "翻倍"], "付4%的旧债券在新债付6%时显得过时，价格会跌到收益率对齐为止。利率升 = 债价跌。"],
        ["利率变动时，哪种债券的价格摆动更大？", ["30年期债券", "1年期债券", "两者完全一样", "都不会动"], "期限越长 = 越多未来付款暴露在新利率下 = 价格越敏感（这就是'久期'）。"],
        ["伊斯兰债券（Sukuk）与传统债券的不同在于……", ["回报来自底层资产而非利息，符合伊斯兰教义", "没有风险", "只卖给银行", "永不到期"], "Sukuk持有人从真实资产/项目赚取利润，而非利巴（利息）。马来西亚是全球最大的Sukuk市场。🇲🇾"],
        ["在投资组合中，高质量债券主要扮演……", ["增长火箭", "缓和股票波动的减震器", "彩票", "费用制造机"], "第11单元的配置课实战：股票剧烈晃动时，债券通常温和地反向摆动。"]
      ]},
    { t: "信托基金 vs ETF vs 智能投顾", i: "同一个目的地——分散的投资组合——过路费却天差地别。在马来西亚差距尤其惊人：信托基金的销售费能在起跑前吃掉5%。",
      n: ["马来西亚信托基金销售费常达约5% + 年费1.5–2%", "ETF费用低得多；智能投顾居中且自动再平衡", "2%的年费差，30年复利能吞掉三分之一财富"],
      qs: [
        ["马来西亚信托基金常见的前端销售费约为……", ["0%", "高达约5%或更多", "50%", "没有任何费用"], "投入RM10,000，第一天就可能只剩约RM9,500在工作——外加每年约1.5–2%的管理费。费用也会复利！"],
        ["ETF相对传统信托基金的主要结构性优势是……", ["保证回报", "政府担保", "低得多的费用和交易所交易的便利", "零波动"], "低成本指数化是第5单元的功课；ETF用主动基金的零头费用就实现了它。"],
        ["智能投顾（如StashAway、Wahed）通常提供……", ["约0.2–0.8%年费的自动化分散组合", "免费的钱", "仙股贴士", "遍地实体网点"], "智能投顾介于DIY买ETF和昂贵信托基金之间：自动配置、自动再平衡、费用偏低。很好的辅助轮。"],
        ["30年复利下，每年2%的费用差……", ["可以忽略", "能吞掉你最终财富的三分之一甚至更多", "只有百万富翁在乎", "最终会退还"], "费用是反向复利。用工具页的计算器跑一遍8%对6%的回报——差距会吓到你。"],
        ["买任何基金之前，要挖出来的那个数字是……", ["经理的星座", "总费用率（全部年成本）", "客服热线", "宣传册字号"], "总费用率打包了管理和行政拖累。它是投资中唯一'保证的回报'——保证被扣掉。"]
      ]},
    { t: "EPF、ASNB与PRS：主场优势", i: "在马股猎取超额收益之前，先认识你的马来西亚地基：EPF的稳定派息、ASNB的固定价格基金、PRS的税务减免，都是低调的强者。",
      n: ["EPF历史派息约5–6%，是强大的退休核心", "ASNB固定价格基金波动极低（ASM对全民开放）", "PRS供款可享税务减免——先地基后冒险"],
      qs: [
        ["EPF（公积金局）历史上宣布的年度派息大约在……", ["0%", "5–6%", "25%", "100%"], "以高安全性按约5–6%复利，让EPF成为强大的退休核心——很多投资者扣除费用后根本跑不赢它！"],
        ["ASNB固定价格基金（如ASM）受欢迎是因为……", ["单位固定RM1价格并有分红，没有每日价格波动", "每年翻倍", "是秘密的", "在纳斯达克交易"], "固定价格的ASNB基金提供低波动储蓄和历来不错的分红——注意各基金开放对象不同（如ASB面向土著投资者；ASM对全体马来西亚人开放）。"],
        ["PRS（私人退休计划）的甜头是……", ["个人税务减免（目前每年最高RM3,000——请核实最新）", "保证20%回报", "送免费股票", "完全没有规则"], "税务减免是供款上即时、无风险的'回报'。规则和额度会变——务必查LHDN最新政策。"],
        ["马来西亚年轻投资者合理的操作顺序通常是……", ["应急基金 → 拿下安全核心（EPF/ASNB）→ 再用股票/ETF追增长", "先买仙股", "先玩期权", "先借钱"], "先地基后冒险（第5单元！）。无聊的支柱为大胆的实验托底，而不赌上生存。"],
        ["EPF的会员投资计划（i-Invest）允许……", ["把部分存款转入获准基金——有资格限制", "随时无限提款", "直接买海外房产", "炒加密货币"], "你可以把第一户口的一部分分散到获准基金。请狠狠比较费用——不少获准基金的费用比它们跑赢EPF的部分还高。"]
      ]},
  ]},
  { t: "行为金融训练营", d: "大脑的漏洞——以及能防住它们的护栏", ls: [
    { t: "偏误图鉴", i: "你的大脑为丛林而进化，不是为市场。损失厌恶、锚定效应和确认偏误是每个投资者出厂自带的固件漏洞——叫得出名字就赢了一半。",
      n: ["损失的痛感约是同额收益快感的2倍", "锚定：死盯买入价；市场根本不知道你付了多少", "确认偏误的解药：主动寻找你爱股的空头论点"],
      qs: [
        ["损失厌恶意味着亏RM1,000的痛感大约是……", ["赚RM1,000快感的两倍", "和赚钱感觉一样", "毫无感觉", "只有一半难受"], "卡尼曼的研究：损失痛约2倍。这种不对称驱动了恐慌抛售和拒绝承认错误。"],
        ["投资中的锚定效应常表现为死盯着……", ["你最初的买入价", "现金流量表", "指数权重", "费用表"], "'回到我的成本价就卖'——市场不知道也不在乎你付了多少。价值只看未来。"],
        ["确认偏误让投资者……", ["只寻找支持自己已有观点的信息", "阅读平衡的研究", "轻易改变想法", "回避所有新闻"], "回音室（和荐股群）喂养它。解药：主动为你最爱的股票寻找看空理由。"],
        ["过度自信通常在什么时候登顶？", ["连赢几笔交易之后", "亏损之后", "从不", "只发生在专业人士身上"], "牛市批量制造天才。加大仓位之前，先分清是实力还是涨潮（第11单元第3课）。"],
        ["崩盘时的近因偏误在耳边低语……", ["最近的下跌会永远持续", "历史很重要", "价格会均值回归", "什么都没变"], "刚发生的事感觉像永恒。拉远看：长期图上的每一次崩盘，最终都像一个小坑。"]
      ]},
    { t: "处置效应", i: "地球上被研究得最透的投资错误：太早卖掉赢家，却死抱着输家。让我们把它重新接线。",
      n: ["处置效应：锁定小赢、拒认亏损，组合慢慢长满杂草", "'不卖就不算亏'是自欺——财富已经变了", "新钱测试：'今天我还会买它吗？'"],
      qs: [
        ["处置效应描述的倾向是……", ["快速卖掉赢家，却紧抱输家", "每年清仓", "只买ETF", "跟随趋势"], "落袋为安感觉很棒；实现亏损像承认失败。于是组合慢慢长满杂草，而不是鲜花。"],
        ["'不卖就不算亏'的想法危险在于……", ["财富已经缩水；拒绝面对并不能把它变回来", "会计不允许", "税会更高", "券商加收费用"], "用今天的价格和未来的前景评判每个持仓。现在还会买它吗？不会的话，为什么还持有？"],
        ["'股票不知道你持有它'的意思是……", ["你的买入价与股票的未来毫不相干", "股票会追踪股东", "匿名很重要", "价格是随机的"], "买入价已是历史——纯粹的锚。唯一的问题：从现在起，这里是不是这笔钱最好的家？"],
        ["彼得·林奇把卖掉赢家去补输家称为……", ["剪掉鲜花去浇灌杂草", "聪明轮动", "再平衡", "税务规划"], "有章法的再平衡（第11单元）按规则修剪。处置效应按情绪修剪——通常剪反了。"],
        ["对付处置效应的实用解药是……", ["逐个持仓自问'今天我还会买它吗？'", "永不卖出", "每小时看盘", "把App藏起来"], "'新钱测试'把你的视角从捍卫旧决定，重置为做出今天最好的决定。"]
      ]},
    { t: "建造你的护栏", i: "偏误删不掉——但你可以建造它们攻不破的系统：成文规则、检查清单、冷静期和自动化。",
      n: ["和平时期写好规则，战时照章执行", "任何计划外交易前设24–48小时冷静期", "最好的行为修复是移除行为：自动化定投"],
      qs: [
        ["个人投资政策声明（IPS）是……", ["冷静时写下的配置、买入和卖出规则", "政府表格", "券商广告", "税务文件"], "和平时期写下的规则在战时保护你。当市场尖叫时，你执行文件，而不是肾上腺素。"],
        ["交易前检查清单有效，因为它……", ["强迫在快速情绪化行动前进行缓慢完整的思考", "能预测价格", "消除所有风险", "取悦券商"], "飞行员和外科医生用清单是同一个原因：压力之下，聪明人也会跳步骤。"],
        ["任何计划外交易前的24–48小时冷静规则，主要击败的是……", ["FOMO和恐慌冲动", "股息", "分散投资", "复利"], "紧迫感既是骗局的商标（第12单元），也是你最糟冲动的商标。真机会睡一觉也不会跑。"],
        ["自动化每月定投（银行常设指示DCA）有帮助，因为……", ["彻底移除了情绪和择时决定", "保证盈利", "免除费用", "银行倒贴钱"], "最好的行为修复是移除行为本身：把计划自动化，然后去过日子。"],
        ["复盘交易日志（第11单元第3课）能闭环，因为它……", ["暴露你的真实模式，让护栏对准真正的弱点", "提高股息", "取悦朋友", "降低税负"], "每个人的偏误组合不同。日志是诊断扫描；护栏是处方。🧠💪"]
      ]},
  ]},
  { t: "马股机制与市场现实", d: "T+2、contra、熔断、IPO与伊斯兰筛选", ls: [
    { t: "交收、Contra与熔断机制", i: "该学学马来西亚交易所的管道系统了：钱到底何时易手、本地流行的contra习惯，以及交易所内置的紧急刹车。",
      n: ["T+2：成交后第二个交易日才正式交收", "Contra = 交收前卖出只结差价——本质是2天投机", "熔断在指数暴跌至设定水平时暂停交易降温"],
      qs: [
        ["T+2交收的意思是……", ["成交后两个交易日，现金和股票才正式易手", "交易需要2分钟", "至少交易两次", "税翻倍"], "周一买 → 周三交收。这个间隙是交易所的管道——也是contra交易得以存在的窗口。"],
        ["马股的contra交易是指……", ["在T+2交收前卖出，只结算差价", "和朋友对赌", "卖空", "盘后交易"], "马来西亚独特流行的习惯——实质是不出全款的2天投机。费用照收，而contra亏损是要掏真金白银的。"],
        ["对新手而言，用足额资金买入（不依赖contra）之所以重要，是因为……", ["Contra把投资变成被迫的短线赌博", "Contra违法", "券商禁止", "会影响股息"], "2天的死线用抛硬币取代了你的论点。第6单元的计划说：用你真正拥有的钱，按你自己的时间线投资。"],
        ["马股熔断机制的设计目的是……", ["指数极端暴跌时暂停交易，让恐慌降温", "阻止一切盈利", "弄坏电脑", "限制股息"], "分级暂停（在KLCI设定跌幅触发）强制喘息——暂停后市场重新开盘。崩盘机制，遇见第5单元的心理学。"],
        ["被交易所发出'异常市场活动'（UMA）问询的股票……", ["值得格外谨慎——交易所在追问它为何异动", "是保证的买点", "会送股息", "肯定退市"], "UMA常伴随拉高出货（第12单元第2课）。当裁判都挑眉了，你也该警惕。"]
      ]},
    { t: "不带滤镜看IPO", i: "新股上市总是裹着兴奋和头条。招股书——而非炒作——才能告诉你买的是生意还是故事。",
      n: ["招股书是唯一必读：业务、风险、募资用途全在里面", "超额认购靠抽签分配；关注股东禁售期何时到期", "研究平均：IPO上市后长期跑输大盘"],
      qs: [
        ["认购IPO前最重要的一份文件是……", ["招股书", "YouTube测评", "代码公告", "群聊投票"], "商业模式、风险因素、财务、募资用途——全都披露了。大多数认购者从不读它。做那个例外。"],
        ["'募资用途'很重要，因为为扩张融资不同于为了……", ["还债和让原有股东套现", "买设备", "招工程师", "建工厂"], "增长资本创造价值；套现资本把风险转给你。招股书写明你的令吉去了哪。"],
        ["热门马股散户IPO超额认购时，份额如何决定？", ["抽签——申购者之间的抽奖", "谁喊得响给谁", "按字母顺序", "看券商交情"], "超额认购率能上头条（'42倍认购！'）——但门口的狂热说明不了门里的生意。"],
        ["发起人股份禁售期（moratorium）的存在是为了……", ["阻止内部人上市后立刻抛售", "提高股息", "永久禁止交易", "设定IPO价格"], "盯着日历：禁售期到期时，内部人的筹码可能砸向市场。这是公开信息——却很少有人跟踪。"],
        ["跨市场的学术研究发现，IPO平均而言……", ["上市后的几年里跑输大盘", "总是翻倍", "从不破发", "跑赢所有指数"], "首日大涨抢头条；长期平均令人失望。公司选在有利于卖方的时机上市——记住对手盘是谁。"]
      ]},
    { t: "伊斯兰筛选与i-投资", i: "马来西亚拥有全球最成熟的伊斯兰资本市场之一。无论你是否按这些原则投资，其机制都会牵动价格——所以每个马股投资者都该看懂它。",
      n: ["SC合规名单每年更新两次（通常5月和11月）", "筛选 = 业务活动 + 财务比率双重标准", "重新分类引发机械性买卖流——盯紧公布日期"],
      qs: [
        ["证券委员会的合规证券名单更新频率是……", ["每年两次（通常5月和11月）", "从不更新", "每天", "每十年"], "重新分类很重要：跟踪名单的基金必须买入新增、卖出剔除——价格影响清晰可见。"],
        ["伊斯兰筛选按什么过滤公司？", ["业务活动加财务比率（如债务与现金门槛）", "商标颜色", "CEO的宗教", "办公室位置"], "不合规业务（如赌博、基于利巴的金融）被筛除，另加对传统债务等的量化基准。"],
        ["持有的股票被宣布为'不合规'时，伊斯兰基金和投资者一般……", ["须按既定指引出售", "加倍买入", "无视它", "获得补偿"], "被迫的卖出流是机械性的——聪明的投资者盯重新分类日期，就像别人盯财报日期一样。"],
        ["马股上的i-ETF提供……", ["只用合规成分股的指数式分散", "利息支付", "仙股篮子", "赌场敞口"], "低成本分散核心（第5单元）也有伊斯兰版本——原则相同，宇宙经过过滤。"],
        ["你已完成全部18个单元——StockQuest大师级！🏆 让大师保持锋利的习惯是……", ["持续学习、诚实复盘和数十年的一致性", "秘密指标", "凌晨3点盯盘", "追逐热点"], "恭喜 / Tahniah / Congratulations！🎓🇲🇾 你的知识已超过大多数散户。日志保持诚实，成本保持低廉，雪球继续滚动。模拟器里见！"]
      ]},
  ]},
];

/* ============ ENGLISH TAKEAWAY NOTES [unit][lesson] ============ */
const NOTES_EN = [
  [ ["A stock = partial ownership of a company, not a lottery ticket", "Companies sell shares to raise money and grow", "Shareholders get voting rights and possibly dividends"],
    ["Exchanges = organised marketplaces matching buyers & sellers (NYSE, Bursa)", "Brokers like Moomoo route your orders to the exchange", "Tickers are short IDs: AAPL = Apple"],
    ["Price = pure supply & demand: more buyers → up, more sellers → down", "Indexes (S&P 500, KLCI) track baskets of stocks", "Bull = rising & optimistic; Bear = falling & fearful"] ],
  [ ["Bid = best buyer offer; Ask = best seller price; you buy at ask, sell at bid", "The bid-ask spread is a hidden cost — tighter is cheaper", "Market cap = price × total shares = the company's price tag"],
    ["One candle = open, high, low, close for the period", "Green = closed up; red = closed down; wicks show extremes", "The timeframe decides what each candle represents"],
    ["Market order = speed first; limit order = price first (may not fill)", "Bursa trades in 100-share board lots; some US brokers offer fractional shares", "US market hours ≈ 9:30pm–4/5am Malaysian time"] ],
  [ ["Capital gain = selling above your buy price; only real once you SELL", "Paper (unrealised) gains and losses aren't real yet", "A 50% drop needs a 100% rise to break even — losses hurt more than they look"],
    ["Dividends = cash profit-sharing, usually quarterly or semi-annual", "Dividend yield = annual dividend ÷ price", "Own before the ex-dividend date to get paid; dividends are never guaranteed"],
    ["Compounding = returns earning their own returns — a snowball", "Rule of 72: 72 ÷ return % ≈ years to double", "Starting early usually beats investing more, later"] ],
  [ ["Revenue = top line (all sales); net profit = bottom line (what's left)", "Big revenue can still mean losses if costs are bigger", "EPS = profit ÷ shares — the base of the P/E ratio"],
    ["P/E = price ÷ EPS — years of profit you're paying for", "High P/E = market betting on growth (or overpricing)", "Compare P/E only within the same industry"],
    ["Growth stocks: fast expansion, high P/E, big swings", "Value stocks look cheap vs profits; blue chips are big & steady", "Penny stocks: 'cheap' ≠ bargain — volatile and easily manipulated"] ],
  [ ["Higher return always comes with higher risk — no exceptions", "Never invest money you'll need soon; build an emergency fund first", "Leverage multiplies losses too — beginners stay away"],
    ["Diversification: one crash gets cushioned by the rest", "ETFs = instant diversification in one click", "5 stocks in one sector is NOT diversified"],
    ["FOMO buys tops; panic sells bottoms — both destroy returns", "DCA (regular fixed investing) replaces emotion with discipline", "Time IN the market beats timing the market"] ],
  [ ["Fees and spreads quietly compound against you — trade less", "MYR/USD moves can offset or boost your US stock returns", "Long-term winners minimise costs, not just pick winners"],
    ["Malaysia: no capital gains tax for individuals on listed shares", "US withholds 30% of dividends paid to Malaysians", "Rules change — keep records and verify current policy"],
    ["Long-term investing: less stress, lower fees, history on your side", "Beginner core: regular buys of diversified index ETFs", "Start small, stay consistent — consistency is the real edge"] ],
  [ ["Uptrend = higher highs AND higher lows", "Support = floor where buyers step in; resistance = ceiling of sellers", "Breakouts on high volume are more trustworthy; don't fight the trend"],
    ["MA = average of last N closes — smooths noise to reveal trend", "Above the 200-day MA = healthy long-term trend; golden cross = bullish", "MAs lag: they confirm trends, never predict tops/bottoms"],
    ["RSI >70 overbought, <30 oversold — stretched, not doomed", "Volume = conviction behind a move", "No indicator wins alone: combine with risk management"] ],
  [ ["Income statement = revenue → costs → profit story", "High/rising margins = pricing power and a strengthening business", "Strip out one-off items to see repeatable earning power"],
    ["Assets = Liabilities + Equity", "High debt hurts most when interest rates rise — check before buying", "Cash-rich companies survive storms and buy opportunities"],
    ["'Profit is opinion, cash is fact' — read the cash flow statement", "Free cash flow = operating cash flow − capex; it funds dividends & buybacks", "Red flag: rising profits with weak operating cash flow"] ],
  [ ["Splits & bonus issues re-slice the pizza — value unchanged", "Buybacks shrink share count and lift EPS", "Rights issues add new shares and dilute existing holders"],
    ["Shorting = sell borrowed shares, buy back cheaper — profit from falls", "Max loss when shorting is UNLIMITED", "Short squeezes (GameStop 2021) can rocket prices as shorts cover"],
    ["Call = right to buy; Put = right to sell; premium = the price you pay", "Options expire and carry leverage — right but late = total loss", "Master stocks first; treat options as a later chapter"] ],
  [ ["BNM sets Malaysia's OPR; the Fed sets US rates", "Rate hikes pressure stocks; cuts stimulate them", "Growth/tech stocks are the most rate-sensitive"],
    ["Inflation erodes cash — a core reason to invest at all", "Markets are forward-looking: they bottom before the good news", "Defensive sectors (utilities, healthcare, staples) hold up best"],
    ["A strong USD pulls money out of emerging markets like Malaysia", "Oil prices move the ringgit and Malaysian market mood", "Stay diversified; don't trade scary headlines"] ],
  [ ["Your stock/bond/cash mix drives most of your results", "More years to recover = can hold more stocks", "Rebalancing forces sell-high, buy-low discipline"],
    ["Size positions so no single mistake can devastate you", "Sell when the THESIS breaks, not when the price twitches", "Average down only into businesses that are still strong"],
    ["Benchmark yourself against an index — honestly", "Keep a trade journal to expose your real patterns", "Check less, trade less, cut costs — all three compound"] ],
  [ ["Primary sources first: annual reports and official filings", "Moats (brands, network effects, switching costs) protect profits", "If you can't explain how it makes money, don't buy it"],
    ["'Guaranteed high returns' = the #1 scam red flag", "Pump-and-dump lives in 'VIP stock tip' chat groups", "Verify any operator against SC Malaysia's licensed list & alerts"],
    ["Paper trade until your PROCESS produces results", "First real money: small, regular, into broad index ETFs", "Patience + discipline + consistency beat brilliance over decades"] ],
  [ ["PEG = P/E ÷ growth; near 1 suggests fairly-priced growth", "P/B suits banks & asset-heavy firms; EV/EBITDA compares across debt levels", "No single ratio fits all — match the lens to the business"],
    ["A business's value = future cash flows discounted to today", "Higher discount rates (interest rates) → lower present values", "DCF is an estimate — think in ranges, not false precision"],
    ["Margin of safety = buy well below your value estimate", "Shakier businesses demand wider discounts", "It protects against errors, bad luck and your own optimism"] ],
  [ ["ROE = profit ÷ equity — but debt can inflate it", "ROIC measures returns on ALL capital; it can't be juiced by leverage", "High ROIC + reinvestment runway = internal compounding machine"],
    ["Current ratio & interest coverage are balance-sheet health checks", "DuPont: ROE = margin × asset turnover × leverage — find WHERE returns come from", "Leverage-driven ROE growth is a warning in disguise"],
    ["Screens filter 1,000 stocks into a researchable shortlist", "Screens generate candidates — research makes decisions", "Write the thesis in a watchlist journal BEFORE buying"] ],
  [ ["Payout ratio = dividends ÷ earnings; above 100% is unsustainable", "Dividend trap: a huge yield created by a collapsing price", "Durable dividends are backed by free cash flow"],
    ["Malaysian REITs distributing ≥90% of income get tax transparency", "Watch gearing (capped ~50%), occupancy and NPI — not just yield", "REITs are doubly rate-sensitive: debt costs + yield competition"],
    ["DRIP reinvests dividends automatically — the compounding pedal", "Yield on cost rises as payouts grow after you buy", "Dividend GROWTH usually beats static high yield long-term"] ],
  [ ["Bondholders are lenders; rates up = bond prices down", "Longer maturity = bigger rate sensitivity (duration)", "Sukuk pay profit from assets, not interest — Malaysia leads the world"],
    ["Malaysian unit trusts: ~5% sales loads + 1.5–2% yearly fees", "ETFs are far cheaper; robo-advisors sit in between with auto-rebalancing", "A 2% fee gap compounds into a third of your wealth over 30 years"],
    ["EPF's ~5–6% dividends are a formidable retirement core", "ASNB fixed-price funds = low-volatility saving (ASM open to all)", "PRS adds tax relief — foundations before stock-picking adventures"] ],
  [ ["Losses hurt ~2x as much as equal gains feel good (loss aversion)", "Anchoring: fixating on YOUR buy price — the market doesn't know it", "Fight confirmation bias by hunting the bear case on stocks you love"],
    ["Disposition effect: selling winners early, hugging losers long", "'Not a loss until I sell' is self-deception — wealth already moved", "Fresh-money test: would I buy this holding today?"],
    ["Write rules while calm (IPS); follow them under fire", "Use pre-trade checklists and a 24–48h cooling-off period", "Automate DCA — the best fix for behavior is removing it"] ],
  [ ["T+2: cash and shares settle two market days after the trade", "Contra = selling before settlement, settling differences — 2-day gambling", "Circuit breakers pause trading at staged KLCI crash levels"],
    ["The prospectus beats the hype: business, risks, use of proceeds", "Oversubscribed retail IPOs are allocated by balloting; watch lock-up expiries", "On average, IPOs underperform the market in the years after listing"],
    ["The SC's Shariah list updates twice yearly (May & Nov)", "Screening = business activities + financial ratio thresholds", "Reclassification forces fund flows — watch the announcement dates"] ],
];

/* ============ CHINESE GLOSSARY / TUTORIAL / BADGES / STOCKS ============ */
const GLOSSARY_ZH = [
  ["股票 / 股份 (Share)", "一家公司的所有权单位。"],
  ["交易所 (Exchange)", "股票交易的有组织市场（纽交所、马来西亚交易所）。"],
  ["股票代码 (Ticker)", "股票的简短代号，如苹果是AAPL。"],
  ["券商 (Broker)", "把你的订单传送到交易所的中间人（如Moomoo）。"],
  ["首次公开募股 (IPO)", "公司首次向公众出售股票。"],
  ["指数 (Index)", "追踪多只股票的篮子，如标普500（美国）或富时隆综指KLCI（马来西亚）。"],
  ["牛市 / 熊市", "普遍上涨的市场 / 普遍下跌的市场。"],
  ["市场情绪 (Sentiment)", "群体的心态——恐惧与贪婪推动价格超越事实。"],
  ["买价 / 卖价 (Bid / Ask)", "买家最高出价 / 卖家最低要价。你按卖价买、按买价卖。"],
  ["价差 (Spread)", "买卖价之间的差距——一种隐藏交易成本。"],
  ["成交量 (Volume)", "换手的股票数量——活跃度和流动性的度量。"],
  ["市值 (Market Cap)", "股价 × 总股数 = 整家公司的标价。"],
  ["K线 (Candlestick)", "显示某时段开盘、最高、最低、收盘的图表形状。"],
  ["市价单 (Market Order)", "立即按当前最优价格成交。"],
  ["限价单 (Limit Order)", "只按你的价格或更好的价格成交——可能永不成交。"],
  ["一手 (Board Lot)", "最小交易单位——马来西亚交易所为100股。"],
  ["碎股 (Fractional Shares)", "买入不足一股的股票（部分美股券商提供）。"],
  ["资本利得 / 亏损", "以高于/低于买价卖出产生的盈利或亏损。"],
  ["未实现盈亏", "账面盈亏——只有卖出后才变成真的。"],
  ["股息 (Dividend)", "公司利润以现金形式分给股东。"],
  ["股息率 (Dividend Yield)", "年度股息 ÷ 股价，以百分比表示。"],
  ["除息日 (Ex-dividend Date)", "在此日期前持有才能获得已宣布的股息。"],
  ["产托 (REIT)", "房地产投资信托——持有房地产，把大部分租金作为股息分配。"],
  ["复利 (Compounding)", "回报产生自己的回报。滚雪球。"],
  ["72法则 (Rule of 72)", "72 ÷ 年回报率% ≈ 资金翻倍所需年数。"],
  ["营业收入 (Revenue)", "销售总额——顶线，未扣任何成本。"],
  ["净利润 (Net Profit)", "扣除所有成本和税之后剩下的——底线。"],
  ["每股收益 (EPS)", "净利润 ÷ 股票数量。"],
  ["市盈率 (P/E)", "股价 ÷ 每股收益——你在为多少年的利润买单。"],
  ["成长股 (Growth Stock)", "快速扩张的公司，通常高市盈率、波动更大。"],
  ["价值股 (Value Stock)", "相对其利润和资产定价便宜的公司。"],
  ["蓝筹股 (Blue Chip)", "大型、成熟、可靠的公司。"],
  ["仙股 (Penny Stock)", "微型、廉价、高波动的股票——容易被炒作和操纵。"],
  ["波动性 (Volatility)", "价格摆动的幅度与速度。"],
  ["保证金 / 杠杆 (Margin)", "借钱投资——同时放大盈利和亏损。"],
  ["分散投资 (Diversification)", "把资金分散到多项投资以缓冲冲击。"],
  ["交易所交易基金 (ETF)", "打包成一个单位购买的一篮子股票。"],
  ["指数基金 (Index Fund)", "简单复制指数的基金，费用极低。"],
  ["定期定额 (DCA)", "无论价格如何，定期投入固定金额。"],
  ["错失恐惧症 (FOMO)", "驱使人们买在顶部的情绪。"],
  ["止损单 (Stop-loss)", "价格跌到设定水平时自动卖出的订单。"],
  ["资产配置 (Asset Allocation)", "你的股票、债券和现金组合——结果的主要驱动因素。"],
  ["再平衡 (Rebalancing)", "定期恢复目标比例：减持赢家、补足落后者。"],
  ["仓位管理 (Position Sizing)", "决定每个持仓投入多少资金。"],
  ["基准 (Benchmark)", "用来比较你业绩的指数。"],
  ["护城河 (Moat)", "保护公司利润的持久竞争优势。"],
  ["卖空 / 做空 (Short Selling)", "卖出借来的股票以从下跌中获利。风险无限。"],
  ["轧空 (Short Squeeze)", "上涨迫使空头回补，进一步推高价格。"],
  ["看涨 / 看跌期权 (Call / Put)", "在到期前以约定价格买入/卖出股票的权利。"],
  ["权利金 (Premium)", "为期权预先支付的价格。"],
  ["隔夜政策利率 (OPR)", "马来西亚国家银行的关键利率。"],
  ["经济衰退 (Recession)", "经济活动显著且持续的下滑。"],
  ["防御性行业 (Defensive Sector)", "低迷期依然稳定的行业：公用事业、医疗、必需消费。"],
  ["自由现金流 (FCF)", "经营和维护业务之后剩下的现金。"],
  ["账面价值 (Book Value)", "资产减负债——会计意义上的净资产。"],
  ["负债权益比 (Debt-to-Equity)", "公司对借款的依赖程度。"],
  ["回购 (Buyback)", "公司购回自己的股票，提升每股收益。"],
  ["拆股 (Stock Split)", "把股票切成更多、更便宜的份——价值不变。"],
  ["供股 / 附加股 (Rights Issue)", "发行新股筹资——稀释现有股东。"],
  ["预扣税 (Withholding Tax)", "在源头扣除的税——例如美国对马来西亚人的股息预扣30%。"],
  ["市盈增长比率 (PEG)", "市盈率 ÷ 预期盈利增速——接近1表示增长定价合理。"],
  ["市净率 (P/B)", "股价 ÷ 每股账面价值——对银行和重资产公司最有意义。"],
  ["企业价值倍数 (EV/EBITDA)", "整体企业价格（股权+债务−现金）÷ 核心现金利润——可跨负债水平比较。"],
  ["内在价值 (Intrinsic Value)", "企业的真实价值：未来现金流折现到今天的总和。"],
  ["安全边际 (Margin of Safety)", "以远低于估值的价格买入，让错误不至于致命。"],
  ["净资产收益率 (ROE)", "净利润 ÷ 股东权益——可能被债务放大。"],
  ["投入资本回报率 (ROIC)", "利润相对全部投入资本的回报——经典的质量测试。"],
  ["派息率 (Payout Ratio)", "股息 ÷ 盈利——超过100%就是入不敷出。"],
  ["股息陷阱 (Dividend Trap)", "由股价暴跌或业务衰败制造出的诱人高息。"],
  ["负债比率 (Gearing)", "债务占资产的比例——马来西亚REIT上限约50%。"],
  ["伊斯兰债券 (Sukuk)", "符合伊斯兰教义的'债券'，以资产利润代替利息——马来西亚全球领先。"],
  ["信托基金 (Unit Trust)", "主动管理基金，马来西亚销售费常达约5%，另加年费。"],
  ["Contra交易", "马股特色：在T+2交收前卖出，只结算差价。"],
  ["熔断机制 (Circuit Breaker)", "指数暴跌至设定水平时自动暂停交易。"],
  ["合规股 (Shariah-compliant)", "通过证券委员会伊斯兰业务与财务筛选的股票，每年更新两次。"],
];

const TUTORIAL_ZH = [
  { emoji: "💵", title: "现金、市值与时间", body: "顶部卡片显示你的现金、组合总值和走势图。时间不动，什么都不会动：按 ▶ 下一天或 ⏩ 跳过一周，看价格如何呼吸。买入时现金变股票；卖出时股票变现金。" },
  { emoji: "🏪", title: "市场", body: "10家公司，标着价格、股息率和从'低'到'极高'的风险等级。点 ☆ 加入自选——它大幅波动时你会收到新闻提醒。第一法则：买之前先了解你买的是什么（描述都写好了！）。" },
  { emoji: "🟢", title: "交易与订单类型", body: "点买入或卖出打开交易弹窗。⚡ 市价单 = 立即按当前价格成交。🎯 限价单 = 只有价格随天数推进达到你设的水平时才成交。每笔交易收$3手续费（🌋专家模式$5）——成本很重要！" },
  { emoji: "📊", title: "你的组合", body: "每个持仓显示实时盈亏（绿色 = 账面盈利——卖出才算真的！）。健康评分从A到F评估你的分散度、集中度和风险。挂着的限价单也在这里，随时可取消。" },
  { emoji: "💾", title: "存档、练习与长线游戏", body: "股息每季度到账，而第40天之后某处埋伏着一场市场崩盘——别慌，那正是课程本身。💾 组合存档给你5个独立存档位来测试不同策略；🧪 练习是带引导任务的一次性沙盒。徽章在任何模式都能获得——去 🧮 工具页看看！" },
];

const BADGE_ZH = {
  first_lesson: ["第一步", "完成你的第一节课"],
  first_boss: ["Boss猎人", "首次通过单元Boss测验"],
  graduate: ["毕业生", "完成所有课程和Boss测验"],
  streak7: ["火力全开", "达成7天学习连胜"],
  xp1000: ["经验机器", "累计获得1,000 XP"],
  clean_slate: ["一雪前耻", "清空你的错题复习列表"],
  first_trade: ["首笔交易", "完成模拟器的第一笔交易"],
  first_dividend: ["股息收藏家", "首次收到股息"],
  diversified: ["分散大师", "同时持有4个以上行业"],
  ten_percent: ["双位数", "组合整体增长超过10%"],
  diamond_hands: ["钻石手", "在市场崩盘中坚守10天不卖出（⚖️ 投资者模式）"],
  moon_profit: ["月球漫步者", "在MoonMine上真的赚到了钱"],
  storm_rider: ["风暴骑士", "经历3种不同的危机（🌋 专家模式）"],
};

const STOCK_ZH = {
  G500: "一键买入全球500家巨头。无聊却强大的核心持仓。",
  STRB: "以稳定股息著称的蓝筹银行。缓慢而可靠。",
  MRDT: "持有商场和办公楼，把大部分租金作为丰厚股息派发。",
  KOPI: "无论景气与否人人都喝咖啡。经典的防御性消费股。",
  VITA: "医院与制药。防御为主，还有人口老龄化的增长引擎。",
  PNSA: "油气生产商。利润随全球油价涌出或干涸——周期股！",
  NMBS: "高速成长的云软件。高市盈率、无股息、大梦想、大波动。",
  AERO: "航空公司：重债、油价、经济周期。刺激而颠簸。",
  RMBA: "投机性小盘机器人公司。可能涨10倍……也可能崩盘。仓位要小心。",
  MOON: "聊天群疯传'即将爆发'的仙股。能出什么问题呢？",
};
const RISK_ZH = { Low: "低", Medium: "中", High: "高", Extreme: "极高" };

/* ============ UI STRINGS ============ */
function fill(s, vars) { return s.replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] !== undefined ? vars[k] : m)); }
const STR = {
  en: {
    learn: "📚 Learn", trade: "💼 Trade", tools: "🧮 Tools", loading: "📈 Loading StockQuest…",
    statusAll: "All 18 units + bosses complete — certified StockQuest MASTER! 🎓🏆",
    statusProg: "Beginner ➜ Master · {d}/{t} steps · pass each 👑 Boss Quiz to conquer a unit",
    reviewTitle: "🔄 Mistake Review", reviewSub: "{n} question(s) to master · +5 XP each", reviewBtn: "Review",
    unit: "Unit", conquered: "Conquered 👑", lessonLbl: "Lesson", bossLbl: "Boss",
    footer1: "Educational content only — not financial advice.", footer2: "Markets involve risk; always do your own research.",
    keyNotes: "📝 Key takeaways", startLesson: "Start lesson · {n} questions", faceBoss: "Face the boss · 10 questions", back: "Back",
    bossIntroTitle: "Boss Quiz: {u}", bossIntroBody: "The unit exam! 10 questions drawn from all 3 lessons of \"{u}\". Score 8/10 or better to conquer the unit and earn +50 bonus XP. No hearts — just you vs the market. 💪",
    check: "Check", cont: "Continue", correctFb: "📈 Bullish! Correct — +{x} XP", mistakeCleared: " · mistake cleared!", wrongFb: "📉 Not quite!",
    lessonDone: "Lesson complete!", bossDone: "Boss conquered!", reviewDone: "Review complete!",
    bossScore: "You scored {c}/{t} — unit mastered! +50 XP bonus", reviewScore: "{c}/{t} mistakes cleared · {r} remaining",
    xpEarned: "XP EARNED", accuracy: "ACCURACY", perfectBonus: "Perfect lesson bonus: +20 XP ⭐", notesRecap: "📝 Takeaways to remember",
    bossFailTitle: "The boss holds the gate!", bossFailBody: "You scored {c}/{t} — you need 8/10. Your wrong answers were added to Mistake Review. Sharpen up and challenge it again!", rematch: "⚔️ Rematch", backPath: "Back to path",
    failTitle: "Market correction!", failBody: "You ran out of hearts — but every investor learns from drawdowns. Try again!", retry: "Retry lesson",
    simTitle: "💼 SimStreet Exchange", day: "Day {d}", simTag: "Virtual money · zero real risk · 100% real lessons",
    pv: "PORTFOLIO VALUE", cash: "CASH", allTime: "all-time", openOrders: "📝 {n} open order(s)",
    nextDay: "▶ Next Day", skipWeek: "⏩ Skip Week", market: "🏪 Market", portfolio: "📊 Portfolio", news: "📰 News",
    allStocks: "All stocks", watchTab: "⭐ Watchlist ({n})", watchEmpty: "Your watchlist is empty — tap the ☆ on any stock to watch it. You'll get news alerts on its big daily moves.",
    sinceD1: "since day 1", div: "Div ~{x}%/yr", noDiv: "No dividend", riskLbl: "{r} risk", buy: "Buy", sell: "Sell", buyMore: "Buy more",
    sharesAvg: "{n} shares · avg cost ${a}",
    healthTitle: "🩺 Portfolio Health Score", healthSub: "{s}/100 · diversification, concentration, risk mix, cash buffer",
    tip_sectors: "🧺 Add more sectors — 3+ different industries cushions sector-wide shocks.",
    tip_conc: "⚖️ One position is over half your portfolio — classic concentration risk (Unit 11).",
    tip_extreme: "🌋 Heavy exposure to extreme-risk stocks — keep speculative bets tiny.",
    tip_cash_low: "💵 You're fully invested with no cash buffer — keep a little dry powder for opportunities.",
    tip_cash_high: "😴 Lots of idle cash — remember, uninvested money loses to inflation over time.",
    tip_good: "✨ Solid structure: diversified, sensibly sized, balanced risk. Keep it up!",
    ordersTitle: "📝 Open Limit Orders", cancel: "Cancel",
    noHoldings: "No holdings yet. Head to the Market tab and make your first buy — the Global 500 ETF is a classic starter.",
    resetSim: "Reset simulator", resetTitle: "Reset simulator?", resetBody: "Your virtual portfolio, orders and news restart from $10,000. Lesson progress and badges are NOT affected.", resetYes: "Yes, reset",
    simFooter: "Simulated market with fictional companies. Educational only — not financial advice.",
    price: "Price", fee: "Fee: ${f} per trade", youOwn: "You own: {n} shares", mktOrder: "⚡ Market order", lmtOrder: "🎯 Limit order",
    sharesPh: "Number of shares", lmtPhBuy: "Limit price (below ${p})", lmtPhSell: "Limit price (above ${p})",
    lmtHint: "🎯 Fills only when price {dir} your limit as days pass. Cancel anytime from the Portfolio tab.", dropsTo: "drops to", risesTo: "rises to",
    totalCost: "Total cost: ${x} (incl. fee)", receive: "You'll receive: ${x} (after fee)",
    placeLimit: "Place limit {m} order", confirm: "Confirm {m}", gotIt: "Got it", skipGuide: "Skip guide", startTrading: "Start trading! 🚀", nextBtn: "Next",
    newsEnNote: "",
    errLimit: "Enter a valid limit price.",
    errLimitBuy: "Your buy limit (${l}) is above the current price (${p}) — just use a market order, or set a lower limit to catch a dip.",
    errLimitSell: "Your sell limit (${l}) is below the current price (${p}) — use a market order, or set a higher limit to catch a rally.",
    errShares: "You only own {n} shares of {t}.", errCash: "Not enough cash: {n} shares costs ${c} (incl. ${f} fee) but you have ${h}.",
    coachLimit: "Coach: Limit order placed. Advance a few days and watch — it only fills if the market comes to YOUR price. Patience is a position too.",
    coachExtreme: "Coach: {name} is an EXTREME-risk penny stock — exactly the kind chatrooms hype. Keep speculative bets tiny (this is how you learn safely!).",
    coachConc: "Coach: {t} is now over 50% of your portfolio. Remember Unit 11 — concentration risk! Check your Health Score in the Portfolio tab.",
    coachFirst: "Coach: Congratulations on your first trade! Notice the ${f} fee — costs matter. Now press 'Next Day' a few times and watch how prices breathe.",
    coachGain: "Coach: You locked in a realised gain of ${x}. Well played — that's a capital gain made real.",
    coachLoss: "Coach: You realised a loss of ${x}. Ask yourself: did the THESIS break, or just the price? (Unit 11, Lesson 2.)",
    coachDiamond: "Coach: You held through an entire market crash without panic selling. That discipline is what separates investors from gamblers. Legendary.",
    toastBadge: "🏅 Badge earned: {e} {n} (+25 XP)",
    diffTitle: "Difficulty", diffBeg: "🌱 Beginner", diffInv: "⚖️ Investor", diffExp: "🌋 Expert",
    diffBegD: "Calmer prices · a scripted teaching year with bilingual cause-and-effect news · no crash. The same year replays, so you can retry strategies.",
    diffInvD: "The full market: random news, normal volatility — and a crash lurking somewhere after day 40.",
    diffExpD: "The crisis engine: oil shocks, tech winters, rate-hike cycles and recessions with dividend cuts — plus the classic crash. 130% volatility, $5 fees. Survive and learn. 🌋", comingSoon: "Coming soon",
    portfolios: "💾 Portfolios", pickerSub: "5 save slots · every portfolio is fully independent", emptySlot: "＋ New portfolio",
    activeTag: "ACTIVE", loadBtn: "Load", deleteBtn: "Delete",
    delTitle: "Delete this portfolio?", delBody: "\"{n}\" (Day {d} · ${v}) will be permanently erased. Badges you've earned stay yours.",
    createTitle: "Name your new portfolio", createPh: "e.g. Long-term core / YOLO experiment", createBtn: "Create with $10,000",
    practiceTag: "🧪 PRACTICE", practiceRow: "🧪 Practice sandbox in progress — Day {d}", resume: "Resume", discard: "Discard",
    discardTitle: "Discard practice sandbox?", discardBody: "The sandbox is just for trying things out — nothing in it is saved to your slots. You can restart the guided practice anytime from 📖 Guide.",
    startPractice: "🎯 Start guided practice", welcomeTitle: "Welcome to SimStreet! 👋",
    welcomeBody: "Learn every control in a throwaway practice sandbox with 7 guided missions — or dive straight into your first portfolio. Either way it's 100% virtual money.",
    welcomeStart: "🚀 Create my first portfolio",
    guide: "📖 Guide", guideMissionsBtn: "🎯 Guided practice missions", guideMissionsNote: "Opens a throwaway sandbox — your current portfolio stays untouched.", guideRefBtn: "📖 Quick reference (5 steps)",
    missionsTitle: "🎯 Missions", missionsProg: "{n}/7 complete", missionDone: "✅ Mission complete: {m}",
    allDoneCoach: "Coach: All 7 missions complete! 🏆 You now know every control in the simulator. Discard this sandbox whenever you're ready and start a real portfolio from 💾 Portfolios!",
    sandboxCoach: "Coach: This is a throwaway practice sandbox — nothing here touches your save slots. Work through the missions above, in any order!",
    finishGuide: "🗑️ Finish & discard practice",
    m_buy: "Buy your first shares", m_buy_w: "Tap Buy on any Market stock — low-risk G500 is the classic starter",
    m_adv5: "Advance 5 market days", m_adv5_w: "Prices only move when time does — use ▶ Next Day or ⏩ Skip Week",
    m_port: "Check your P/L & Health Score", m_port_w: "Open 📊 Portfolio and read your green/red numbers",
    m_watch: "Star a stock to your watchlist", m_watch_w: "Tap ☆ on any stock — big daily moves will alert you",
    m_limit: "Place a limit order", m_limit_w: "In the trade popup pick 🎯 Limit and set a price below market",
    m_div: "Collect a dividend", m_div_w: "Skip a few weeks — dividend payers drop cash every quarter (day 63!)",
    m_sell: "Sell shares & realise a P/L", m_sell_w: "Sell some holdings — profit or loss only becomes REAL now",
    stepOf: "Step {a} of {b}", close: "Close",
    toolsTitle: "🧮 Tools", badges: "🏅 Badges", badgesSub: "Each badge earned = +25 XP",
    calcTitle: "🚀 Compound Interest Calculator", calcSub: "See what regular investing + time can do (Unit 3, Lesson 3)",
    calcStart: "Starting amount", calcMonthly: "Monthly investment", calcYears: "Years", calcRet: "Annual return %", yrs: "yrs",
    putIn: "YOU PUT IN", growth: "GROWTH", finalVal: "FINAL VALUE", calcNote: "Illustration only — real returns vary year to year and are never guaranteed.",
    glossary: "📖 Glossary", terms: "terms", searchPh: "Search terms… e.g. dividend", noTerms: "No matching terms 🤔",
  },
  zh: {
    learn: "📚 学习", trade: "💼 交易", tools: "🧮 工具", loading: "📈 StockQuest 加载中…",
    statusAll: "全部18单元和Boss测验已完成——StockQuest认证大师！🎓🏆",
    statusProg: "新手 ➜ 大师 · 已完成 {d}/{t} 步 · 通过每单元的 👑 Boss测验来征服单元",
    reviewTitle: "🔄 错题复习", reviewSub: "{n} 道错题待攻克 · 每题 +5 XP", reviewBtn: "复习",
    unit: "单元", conquered: "已征服 👑", lessonLbl: "第", bossLbl: "Boss",
    footer1: "仅供教育用途——不构成投资建议。", footer2: "市场有风险，请务必自行研究。",
    keyNotes: "📝 重点笔记", startLesson: "开始课程 · {n} 道题", faceBoss: "挑战Boss · 10道题", back: "返回",
    bossIntroTitle: "Boss测验：{u}", bossIntroBody: "单元大考！从「{u}」全部3节课中随机抽取10道题。答对8题或以上即可征服本单元，并获得+50 XP奖励。没有红心——就是你与市场的对决。💪",
    check: "检查", cont: "继续", correctFb: "📈 看涨！答对了 — +{x} XP", mistakeCleared: " · 错题已清除！", wrongFb: "📉 不太对！",
    lessonDone: "课程完成！", bossDone: "Boss已征服！", reviewDone: "复习完成！",
    bossScore: "你得了 {c}/{t} 分——单元已掌握！+50 XP奖励", reviewScore: "清除了 {c}/{t} 道错题 · 还剩 {r} 道",
    xpEarned: "获得 XP", accuracy: "正确率", perfectBonus: "满分课程奖励：+20 XP ⭐", notesRecap: "📝 记住这些重点",
    bossFailTitle: "Boss守住了关卡！", bossFailBody: "你得了 {c}/{t} 分——需要8/10才能通过。答错的题已加入错题复习。磨利刀锋，再来挑战！", rematch: "⚔️ 再战", backPath: "返回学习路径",
    failTitle: "市场回调！", failBody: "红心用完了——但每个投资者都在回撤中学习。再试一次！", retry: "重试课程",
    simTitle: "💼 SimStreet 交易所", day: "第 {d} 天", simTag: "虚拟资金 · 零真实风险 · 100%真实经验",
    pv: "组合总值", cash: "现金", allTime: "累计", openOrders: "📝 {n} 张挂单",
    nextDay: "▶ 下一天", skipWeek: "⏩ 跳过一周", market: "🏪 市场", portfolio: "📊 组合", news: "📰 新闻",
    allStocks: "全部股票", watchTab: "⭐ 自选 ({n})", watchEmpty: "你的自选列表是空的——点击任何股票的 ☆ 加入自选。它大幅波动时你会收到新闻提醒。",
    sinceD1: "自第1天", div: "股息 ~{x}%/年", noDiv: "无股息", riskLbl: "{r}风险", buy: "买入", sell: "卖出", buyMore: "加仓",
    sharesAvg: "{n} 股 · 平均成本 ${a}",
    healthTitle: "🩺 组合健康评分", healthSub: "{s}/100 · 分散度、集中度、风险结构、现金缓冲",
    tip_sectors: "🧺 增加更多行业——持有3个以上不同行业能缓冲行业性冲击。",
    tip_conc: "⚖️ 单一持仓超过组合的一半——经典的集中风险（第11单元）。",
    tip_extreme: "🌋 极高风险股票占比过重——投机性仓位要保持很小。",
    tip_cash_low: "💵 满仓且没有现金缓冲——留点'干火药'以备机会出现。",
    tip_cash_high: "😴 大量闲置现金——记住，不投资的钱会输给通胀。",
    tip_good: "✨ 结构扎实：分散、仓位合理、风险均衡。继续保持！",
    ordersTitle: "📝 挂单中的限价单", cancel: "取消",
    noHoldings: "还没有持仓。去市场页面完成你的第一笔买入吧——环球500 ETF是经典的起点。",
    resetSim: "重置模拟器", resetTitle: "重置模拟器？", resetBody: "你的虚拟组合、挂单和新闻将从$10,000重新开始。课程进度和徽章不受影响。", resetYes: "是的，重置",
    simFooter: "由虚构公司组成的模拟市场。仅供教育用途——不构成投资建议。（新闻动态目前仅提供英文）",
    price: "价格", fee: "手续费：每笔 ${f}", youOwn: "持有：{n} 股", mktOrder: "⚡ 市价单", lmtOrder: "🎯 限价单",
    sharesPh: "股数", lmtPhBuy: "限价（低于 ${p}）", lmtPhSell: "限价（高于 ${p}）",
    lmtHint: "🎯 随着天数推进，只有价格{dir}你的限价时才会成交。可随时在组合页取消。", dropsTo: "跌到", risesTo: "涨到",
    totalCost: "总成本：${x}（含手续费）", receive: "你将收到：${x}（扣除手续费后）",
    placeLimit: "提交限价{m}单", confirm: "确认{m}", gotIt: "知道了", skipGuide: "跳过引导", startTrading: "开始交易！🚀", nextBtn: "下一步",
    newsEnNote: "📰 部分系统新闻（交易/股息记录等）仅提供英文",
    errLimit: "请输入有效的限价。",
    errLimitBuy: "你的买入限价（${l}）高于当前价格（${p}）——直接用市价单即可，或设更低的限价来捕捉回调。",
    errLimitSell: "你的卖出限价（${l}）低于当前价格（${p}）——直接用市价单即可，或设更高的限价来捕捉上涨。",
    errShares: "你只持有 {n} 股 {t}。", errCash: "现金不足：{n} 股需要 ${c}（含 ${f} 手续费），但你只有 ${h}。",
    coachLimit: "教练：限价单已提交。推进几天观察——只有市场来到你的价格时它才成交。耐心本身也是一种仓位。",
    coachExtreme: "教练：{name} 是极高风险的仙股——正是聊天群最爱炒作的那种。投机性仓位要保持很小（这才是安全学习的方式！）。",
    coachConc: "教练：{t} 现在超过你组合的50%了。记得第11单元——集中风险！去组合页看看你的健康评分。",
    coachFirst: "教练：恭喜完成第一笔交易！注意那 ${f} 手续费——成本很重要。现在多按几次'下一天'，看看价格如何呼吸。",
    coachGain: "教练：你锁定了 ${x} 的已实现盈利。干得漂亮——这才是落袋为安的资本利得。",
    coachLoss: "教练：你实现了 ${x} 的亏损。问问自己：是论点破裂了，还是只是价格波动？（第11单元第2课。）",
    coachDiamond: "教练：你在整场市场崩盘中坚守，没有恐慌抛售。这份纪律正是投资者与赌徒的分界线。传奇！",
    toastBadge: "🏅 获得徽章：{e} {n}（+25 XP）",
    diffTitle: "难度", diffBeg: "🌱 新手", diffInv: "⚖️ 投资者", diffExp: "🌋 专家",
    diffBegD: "更平稳的价格 · 固定剧本的教学年，配双语因果新闻 · 没有崩盘。同一年会重演，方便你重试不同策略。",
    diffInvD: "完整市场：随机新闻、正常波动——第40天后某处埋伏着一场崩盘。",
    diffExpD: "危机引擎:油价冲击、科技寒冬、加息周期、伴随股息削减的经济衰退——外加经典崩盘。130%波动、$5手续费。活下来，学到手。🌋", comingSoon: "即将推出",
    portfolios: "💾 组合存档", pickerSub: "5个存档位 · 每个组合完全独立", emptySlot: "＋ 新建组合",
    activeTag: "使用中", loadBtn: "载入", deleteBtn: "删除",
    delTitle: "删除这个组合？", delBody: "“{n}”（第 {d} 天 · ${v}）将被永久删除。已获得的徽章不受影响。",
    createTitle: "给新组合起个名字", createPh: "例如：长期核心 / 大胆实验", createBtn: "以 $10,000 创建",
    practiceTag: "🧪 练习模式", practiceRow: "🧪 练习沙盒进行中——第 {d} 天", resume: "继续", discard: "丢弃",
    discardTitle: "丢弃练习沙盒？", discardBody: "沙盒只是练习场——里面的一切都不会保存到存档位。你随时可以从 📖 指南重新开始引导练习。",
    startPractice: "🎯 开始引导练习", welcomeTitle: "欢迎来到 SimStreet！👋",
    welcomeBody: "在一次性的练习沙盒里完成7个引导任务，学会每一个操作——或者直接创建你的第一个组合。无论哪种，都是100%虚拟资金。",
    welcomeStart: "🚀 创建我的第一个组合",
    guide: "📖 指南", guideMissionsBtn: "🎯 引导练习任务", guideMissionsNote: "会打开一次性沙盒——当前组合不受影响。", guideRefBtn: "📖 快速参考（5步）",
    missionsTitle: "🎯 任务清单", missionsProg: "已完成 {n}/7", missionDone: "✅ 任务完成：{m}",
    allDoneCoach: "教练：7个任务全部完成！🏆 模拟器的每个操作你都掌握了。随时丢弃这个沙盒，然后到 💾 组合存档创建真正的组合吧！",
    sandboxCoach: "教练：这是一次性的练习沙盒——这里的一切都不会影响你的存档位。照上面的任务清单练习吧，顺序随意！",
    finishGuide: "🗑️ 结束并丢弃练习",
    m_buy: "买入你的第一笔股票", m_buy_w: "在市场页任选一只点'买入'——低风险的G500是经典起点",
    m_adv5: "推进5个交易日", m_adv5_w: "时间流动价格才会动——用 ▶ 下一天或 ⏩ 跳过一周",
    m_port: "查看盈亏与健康评分", m_port_w: "打开 📊 组合页，读懂你的红绿数字",
    m_watch: "把一只股票加入自选", m_watch_w: "点任意股票的 ☆——大幅波动会提醒你",
    m_limit: "下一张限价单", m_limit_w: "在交易弹窗选 🎯 限价，设一个低于市价的价格",
    m_div: "收到一笔股息", m_div_w: "跳过几周——派息股每季度发钱（第63天！）",
    m_sell: "卖出并实现盈亏", m_sell_w: "卖出部分持仓——盈亏此刻才变成真的",
    stepOf: "第 {a} / {b} 步", close: "关闭",
    toolsTitle: "🧮 工具", badges: "🏅 徽章", badgesSub: "每枚徽章 = +25 XP",
    calcTitle: "🚀 复利计算器", calcSub: "看看定期投资+时间的威力（第3单元第3课）",
    calcStart: "起始金额", calcMonthly: "每月投资", calcYears: "年数", calcRet: "年回报率 %", yrs: "年",
    putIn: "投入本金", growth: "增长", finalVal: "最终价值", calcNote: "仅为演示——真实回报逐年不同，且永远没有保证。",
    glossary: "📖 术语表", terms: "个术语", searchPh: "搜索术语……例如：股息", noTerms: "没有匹配的术语 🤔",
  },
};

/* ============ LEARN STORAGE ============ */
const STORE_KEY = "stockquest-progress-v1";
const defaultProgress = { done: {}, xp: 0, streak: 0, lastDay: null, mistakes: [], badges: {}, lang: "en" };
async function loadProgress() {
  try {
    const res = await window.storage.get(STORE_KEY);
    if (res && res.value) return { ...defaultProgress, ...JSON.parse(res.value) };
  } catch (e) {}
  return { ...defaultProgress };
}
async function saveProgress(p) {
  try { await window.storage.set(STORE_KEY, JSON.stringify(p)); } catch (e) {}
}
function todayStr() { return new Date().toDateString(); }

/* ============ SMALL PIECES ============ */
const FontStyle = () => <style>{"@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap');"}</style>;

const Pill = ({ children, bg, color }) => (
  <span style={{ background: bg, color: color || "#fff", fontWeight: 800, fontSize: 13, padding: "4px 10px", borderRadius: 999, display: "inline-flex", alignItems: "center", gap: 4 }}>{children}</span>
);

function CandleNode({ x, y, state, onClick, label }) {
  const fill = state === "done" ? T.bull : state === "current" ? T.gold : "#fff";
  const stroke = state === "locked" ? T.locked : state === "done" ? T.bullDark : T.goldDark;
  return (
    <g onClick={state !== "locked" ? onClick : undefined} style={{ cursor: state !== "locked" ? "pointer" : "default" }}>
      {state === "current" && <circle cx={x} cy={y} r={22} fill={T.gold} opacity="0.25"><animate attributeName="r" values="18;25;18" dur="1.6s" repeatCount="indefinite" /></circle>}
      <line x1={x} y1={y - 19} x2={x} y2={y + 19} stroke={stroke} strokeWidth="3" />
      <rect x={x - 8} y={y - 11} width={16} height={22} rx={4} fill={fill} stroke={stroke} strokeWidth="3" />
      {state === "done" && <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fill="#fff" fontWeight="900">✓</text>}
      {state === "locked" && <text x={x} y={y + 4} textAnchor="middle" fontSize="10">🔒</text>}
      <text x={x} y={y + 38} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={state === "locked" ? T.locked : T.sub}>{label}</text>
    </g>
  );
}

function BossNode({ x, y, state, onClick, label }) {
  const bg = state === "done" ? T.bull : state === "current" ? "#8B5CF6" : "#fff";
  const stroke = state === "locked" ? T.locked : state === "done" ? T.bullDark : "#6D28D9";
  return (
    <g onClick={state !== "locked" ? onClick : undefined} style={{ cursor: state !== "locked" ? "pointer" : "default" }}>
      {state === "current" && <circle cx={x} cy={y} r={26} fill="#8B5CF6" opacity="0.25"><animate attributeName="r" values="22;29;22" dur="1.6s" repeatCount="indefinite" /></circle>}
      <circle cx={x} cy={y} r={17} fill={bg} stroke={stroke} strokeWidth="3" />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="15">{state === "locked" ? "🔒" : "👑"}</text>
      <text x={x} y={y + 38} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={state === "locked" ? T.locked : "#6D28D9"}>{label}</text>
    </g>
  );
}

function UnitPath({ unitIdx, doneMap, currentKey, onStart, onBoss, lessonLbl, bossLbl, lang }) {
  const pts = [ [40, 108], [122, 80], [204, 50], [284, 20] ];
  const keys = [0, 1, 2].map((li) => `${unitIdx}-${li}`).concat([`boss-${unitIdx}`]);
  const states = keys.map((key) => (doneMap[key] ? "done" : key === currentKey ? "current" : "locked"));
  const lastDone = states.lastIndexOf("done");
  const greenUpto = lastDone + (states[lastDone + 1] === "current" ? 2 : 1);
  return (
    <svg viewBox="0 0 320 150" style={{ width: "100%", display: "block" }}>
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={T.line} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 9" />
      {lastDone >= 0 && (
        <polyline points={pts.slice(0, Math.min(pts.length, greenUpto)).map((p) => p.join(",")).join(" ")} fill="none" stroke={T.bull} strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      )}
      {[0, 1, 2].map((li) => (
        <CandleNode key={li} x={pts[li][0]} y={pts[li][1]} state={states[li]} label={lang === "zh" ? `第${li + 1}课` : `${lessonLbl} ${li + 1}`} onClick={() => onStart(unitIdx, li)} />
      ))}
      <BossNode x={pts[3][0]} y={pts[3][1]} state={states[3]} label={bossLbl} onClick={() => onBoss(unitIdx)} />
    </svg>
  );
}

/* ============ MAIN APP ============ */
export default function StockQuest() {
  const [progress, setProgress] = useState(defaultProgress);
  const [store, setStore] = useState(null);
  const [tradeView, setTradeView] = useState("sim"); // sim | picker
  const [createSlot, setCreateSlot] = useState(null);
  const [newName, setNewName] = useState("");
  const [newMode, setNewMode] = useState("beginner");
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [refStep, setRefStep] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("learn");
  const [screen, setScreen] = useState("home");
  const [session, setSession] = useState(null);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [checked, setChecked] = useState(false);
  const [hearts, setHearts] = useState(3);
  const [correct, setCorrect] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [toast, setToast] = useState(null);
  const [simView, setSimView] = useState("market");
  const [marketFilter, setMarketFilter] = useState("all");
  const [tradeStock, setTradeStock] = useState(null);
  const [tradeMode, setTradeMode] = useState("buy");
  const [orderType, setOrderType] = useState("market");
  const [qty, setQty] = useState("");
  const [limitPrice, setLimitPrice] = useState("");
  const [tradeErr, setTradeErr] = useState(null);
  const [coach, setCoach] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [gloSearch, setGloSearch] = useState("");
  const [calc, setCalc] = useState({ start: 1000, monthly: 500, years: 20, ret: 8 });

  const lang = progress.lang || "en";
  const t = STR[lang];

  useEffect(() => {
    Promise.all([loadProgress(), loadStore()]).then(([p, st]) => {
      setProgress(p); setStore(st); setLoaded(true);
    });
  }, []);

  const sim = store ? (store.active === "sandbox" ? store.sandbox : (typeof store.active === "number" ? store.slots[store.active] : null)) : null;
  const isSandbox = !!store && store.active === "sandbox";
  const commit = (st) => { setStore(st); saveStore(st); };

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(id);
  }, [toast]);

  const setLang = (l) => { const p = { ...progress, lang: l }; setProgress(p); saveProgress(p); };

  /* ---- i18n content lookups ---- */
  const uTitle = (ui) => (lang === "zh" ? ZH_UNITS[ui].t : UNITS[ui].title);
  const uDesc = (ui) => (lang === "zh" ? ZH_UNITS[ui].d : UNITS[ui].desc);
  const lTitle = (ui, li) => (lang === "zh" ? ZH_UNITS[ui].ls[li].t : UNITS[ui].lessons[li].title);
  const lIntro = (ui, li) => (lang === "zh" ? ZH_UNITS[ui].ls[li].i : UNITS[ui].lessons[li].intro);
  const lNotes = (ui, li) => (lang === "zh" ? ZH_UNITS[ui].ls[li].n : NOTES_EN[ui][li]);
  const viewQ = (question) => {
    if (lang !== "zh") return { q: question.q, opts: question.opts, ex: question.ex };
    const [u, l, qi] = question.ref.split("-").map(Number);
    const z = ZH_UNITS[u].ls[l].qs[qi];
    return { q: z[0], opts: z[1], ex: z[2] };
  };
  const bName = (b) => (lang === "zh" ? BADGE_ZH[b.id][0] : b.n);
  const bDesc = (b) => (lang === "zh" ? BADGE_ZH[b.id][1] : b.d);

  /* ---- badges ---- */
  const award = (p, id) => {
    if (p.badges && p.badges[id]) return p;
    const bd = BADGES.find((b) => b.id === id);
    const pl = p.lang || "en";
    setToast(fill(STR[pl].toastBadge, { e: bd.e, n: pl === "zh" ? BADGE_ZH[id][0] : bd.n }));
    return { ...p, badges: { ...(p.badges || {}), [id]: true }, xp: p.xp + 25 };
  };

  /* ---- learn structure ---- */
  const flat = useMemo(() => {
    const arr = [];
    UNITS.forEach((u, ui) => {
      u.lessons.forEach((_, li) => arr.push(`${ui}-${li}`));
      arr.push(`boss-${ui}`);
    });
    return arr;
  }, []);
  const currentKey = flat.find((k) => !progress.done[k]) || null;
  const totalSteps = flat.length;
  const doneCount = flat.filter((k) => progress.done[k]).length;
  const allDone = doneCount >= totalSteps;

  const refToQ = (ref) => {
    const [u, l, qi] = ref.split("-").map(Number);
    const q = UNITS[u].lessons[l].questions[qi];
    return { ...q, ref };
  };

  const startLesson = (u, l) => {
    const qs = UNITS[u].lessons[l].questions.map((q, qi) => ({ ...q, ref: `${u}-${l}-${qi}` }));
    setSession({ type: "lesson", u, l, qs });
    setQIdx(0); setPicked(null); setChecked(false); setHearts(3); setCorrect(0); setEarnedXp(0);
    setScreen("intro");
  };
  const startBoss = (u) => {
    const pool = [];
    UNITS[u].lessons.forEach((les, li) => les.questions.forEach((q, qi) => pool.push({ ...q, ref: `${u}-${li}-${qi}` })));
    setSession({ type: "boss", u, qs: shuffle(pool).slice(0, 10) });
    setQIdx(0); setPicked(null); setChecked(false); setHearts(99); setCorrect(0); setEarnedXp(0);
    setScreen("intro");
  };
  const startReview = () => {
    const qs = shuffle(progress.mistakes).slice(0, 10).map(refToQ);
    if (qs.length === 0) return;
    setSession({ type: "review", qs });
    setQIdx(0); setPicked(null); setChecked(false); setHearts(99); setCorrect(0); setEarnedXp(0);
    setScreen("quiz");
  };

  const question = session ? session.qs[qIdx] : null;

  const check = () => {
    if (picked === null || !session) return;
    setChecked(true);
    const right = picked === question.a;
    if (right) {
      setCorrect((c) => c + 1);
      setEarnedXp((x) => x + (session.type === "lesson" ? 10 : 5));
      if (session.type === "review") {
        const p = { ...progress, mistakes: progress.mistakes.filter((m) => m !== question.ref) };
        setProgress(p); saveProgress(p);
      }
    } else {
      if (session.type === "lesson") setHearts((h) => h - 1);
      if (session.type !== "review" && !progress.mistakes.includes(question.ref)) {
        const p = { ...progress, mistakes: [...progress.mistakes, question.ref].slice(-60) };
        setProgress(p); saveProgress(p);
      }
    }
  };

  function isYesterday(dayStr) {
    if (!dayStr) return false;
    const y = new Date(); y.setDate(y.getDate() - 1);
    return dayStr === y.toDateString();
  }
  const bumpStreak = (p) => {
    const today = todayStr();
    const ns = p.lastDay === today ? p.streak : isYesterday(p.lastDay) ? p.streak + 1 : 1;
    return { ...p, streak: Math.max(ns, 1), lastDay: today };
  };

  const next = () => {
    const wasWrong = picked !== question.a;
    if (session.type === "lesson" && wasWrong && hearts <= 0) { setScreen("failed"); return; }
    if (qIdx + 1 >= session.qs.length) {
      if (session.type === "lesson") {
        const perfect = correct === session.qs.length;
        const bonus = perfect ? 20 : 0;
        const key = `${session.u}-${session.l}`;
        let p = bumpStreak({ ...progress, done: { ...progress.done, [key]: true }, xp: progress.xp + earnedXp + bonus });
        p = award(p, "first_lesson");
        if (p.streak >= 7) p = award(p, "streak7");
        if (p.xp >= 1000) p = award(p, "xp1000");
        if (flat.every((k) => p.done[k])) p = award(p, "graduate");
        setProgress(p); saveProgress(p);
        setEarnedXp((x) => x + bonus);
        setScreen("complete");
      } else if (session.type === "boss") {
        if (correct >= 8) {
          const key = `boss-${session.u}`;
          let p = bumpStreak({ ...progress, done: { ...progress.done, [key]: true }, xp: progress.xp + earnedXp + 50 });
          p = award(p, "first_boss");
          if (p.xp >= 1000) p = award(p, "xp1000");
          if (flat.every((k) => p.done[k])) p = award(p, "graduate");
          setProgress(p); saveProgress(p);
          setEarnedXp((x) => x + 50);
          setScreen("complete");
        } else {
          setScreen("bossfail");
        }
      } else {
        let p = { ...progress, xp: progress.xp + earnedXp };
        if (progress.mistakes.length === 0) p = award(p, "clean_slate");
        if (p.xp >= 1000) p = award(p, "xp1000");
        setProgress(p); saveProgress(p);
        setScreen("complete");
      }
      return;
    }
    setQIdx((i) => i + 1); setPicked(null); setChecked(false);
  };

  /* ---- sim actions ---- */
  const updateSim = (s) => {
    if (store.active === "sandbox") commit({ ...store, sandbox: s });
    else commit({ ...store, slots: store.slots.map((x, i) => (i === store.active ? s : x)) });
  };
  const markMission = (s, id) => {
    if (store.active !== "sandbox" || (s.missions || {})[id]) return s;
    const ns = { ...s, missions: { ...(s.missions || {}), [id]: true } };
    setToast(fill(t.missionDone, { m: t["m_" + id] }));
    if (MISSIONS.filter((m) => ns.missions[m]).length === MISSIONS.length) setCoach({ emoji: "🏆", text: t.allDoneCoach });
    return ns;
  };
  const startSandbox = () => {
    const sb = defaultSim(lang === "zh" ? "练习" : "Practice", "beginner");
    commit({ ...store, sandbox: sb, active: "sandbox", lastSlot: typeof store.active === "number" ? store.active : store.lastSlot });
    setTradeView("sim"); setSimView("market"); setGuideOpen(false);
    setCoach({ emoji: "🎯", text: t.sandboxCoach });
  };
  const resumeSandbox = () => {
    commit({ ...store, active: "sandbox", lastSlot: typeof store.active === "number" ? store.active : store.lastSlot });
    setTradeView("sim"); setGuideOpen(false);
  };
  const discardSandbox = () => {
    const back = store.lastSlot !== null && store.slots[store.lastSlot] ? store.lastSlot : null;
    commit({ ...store, sandbox: null, active: back });
    setConfirmDiscard(false); setCoach(null);
    if (back === null) setTradeView("picker"); else setTradeView("sim");
  };
  const createPortfolio = (i, name, mode) => {
    const s = defaultSim(name || `Portfolio ${i + 1}`, mode);
    commit({ ...store, slots: store.slots.map((x, si) => (si === i ? s : x)), active: i });
    setCreateSlot(null); setTradeView("sim"); setSimView("market"); setCoach(null);
  };
  const deleteSlot = (i) => {
    const st = { ...store, slots: store.slots.map((x, si) => (si === i ? null : x)) };
    if (st.active === i) st.active = null;
    if (st.lastSlot === i) st.lastSlot = null;
    commit(st); setConfirmDelete(null);
    if (st.active === null && st.sandbox === null) setTradeView("picker");
  };
  const advance = (days) => {
    let s2 = stepPrices(sim, days);
    if (isSandbox) {
      s2 = { ...s2, daysAdv: (sim.daysAdv || 0) + days };
      if (s2.daysAdv >= 5) s2 = markMission(s2, "adv5");
      if ((s2.divCount || 0) > 0) s2 = markMission(s2, "div");
    }
    updateSim(s2);
    let p = progress;
    if ((s2.divCount || 0) > 0) p = award(p, "first_dividend");
    if (Object.keys(s2.crisesSeen || {}).length >= 3) p = award(p, "storm_rider");
    if (portfolioValue(s2) >= START_CASH * 1.1) p = award(p, "ten_percent");
    if (s2.crashDay && s2.day >= s2.crashDay + 10 && s2.crashHadHoldings && !s2.crashSold && !(p.badges || {}).diamond_hands) {
      p = award(p, "diamond_hands");
      setCoach({ emoji: "💎", text: t.coachDiamond });
    }
    if (p !== progress) { setProgress(p); saveProgress(p); }
  };
  const openTrade = (s, mode) => { setTradeStock(s); setTradeMode(mode); setQty(""); setLimitPrice(""); setOrderType("market"); setTradeErr(null); };
  const toggleWatch = (tk) => {
    const on = !(sim.watch || {})[tk];
    let ns = { ...sim, watch: { ...(sim.watch || {}), [tk]: on } };
    if (on) ns = markMission(ns, "watch");
    updateSim(ns);
  };
  const cancelOrder = (id) => updateSim({ ...sim, orders: sim.orders.filter((o) => o.id !== id), news: [{ day: sim.day, text: "🗑️ Limit order cancelled." }, ...sim.news].slice(0, 50) });

  const doTrade = () => {
    const n = Math.floor(Number(qty));
    if (!n || n <= 0) return;
    const s = tradeStock;
    const price = sim.prices[s.t];
    const fee = feeFor(sim);
    let ns = { ...sim, holdings: JSON.parse(JSON.stringify(sim.holdings)) };
    let p = progress;

    if (orderType === "limit") {
      const lp = Number(limitPrice);
      if (!(lp > 0)) { setTradeErr(t.errLimit); return; }
      if (tradeMode === "buy" && lp >= price) { setTradeErr(fill(t.errLimitBuy, { l: fmt(lp), p: fmt(price) })); return; }
      if (tradeMode === "sell" && lp <= price) { setTradeErr(fill(t.errLimitSell, { l: fmt(lp), p: fmt(price) })); return; }
      if (tradeMode === "sell" && (!ns.holdings[s.t] || ns.holdings[s.t].sh < n)) { setTradeErr(fill(t.errShares, { n: ns.holdings[s.t] ? ns.holdings[s.t].sh : 0, t: s.t })); return; }
      ns.orders = [...(sim.orders || []), { id: Date.now(), t: s.t, side: tradeMode, qty: n, limit: lp }];
      ns.news = [{ day: sim.day, text: `📝 Limit ${tradeMode.toUpperCase()} placed: ${n} ${s.t} @ $${fmt(lp)}.` }, ...sim.news].slice(0, 50);
      ns = markMission(ns, "limit");
      updateSim(ns);
      setTradeStock(null);
      setCoach({ emoji: "📝", text: t.coachLimit });
      return;
    }

    if (tradeMode === "buy") {
      const cost = n * price + fee;
      if (cost > sim.cash) { setTradeErr(fill(t.errCash, { n, c: fmt(cost), f: fee, h: fmt(sim.cash) })); return; }
      addHolding(ns.holdings, s.t, n, cost);
      ns.cash = sim.cash - cost;
      ns.trades = sim.trades + 1;
      ns.news = [{ day: sim.day, text: `🟢 You bought ${n} ${s.t} @ $${fmt(price)} (fee $${fee}). Total cost $${fmt(cost)}.` }, ...sim.news].slice(0, 50);
      p = award(p, "first_trade");
      ns = markMission(ns, "buy");
      const sectors = new Set(Object.keys(ns.holdings).map((tk) => STOCKS.find((x) => x.t === tk).sector));
      if (sectors.size >= 4) p = award(p, "diversified");
      const posVal = ns.holdings[s.t].sh * price;
      const pv = portfolioValue(ns);
      if (s.risk === "Extreme") setCoach({ emoji: "🎓", text: fill(t.coachExtreme, { name: s.name }) });
      else if (posVal / pv > 0.5) setCoach({ emoji: "🎓", text: fill(t.coachConc, { t: s.t }) });
      else if (ns.trades === 1) setCoach({ emoji: "🎉", text: fill(t.coachFirst, { f: fee }) });
      else setCoach(null);
    } else {
      const h = ns.holdings[s.t];
      if (!h || h.sh < n) { setTradeErr(fill(t.errShares, { n: h ? h.sh : 0, t: s.t })); return; }
      const proceeds = n * price - fee;
      const avg = h.cost / h.sh;
      const pl = (price - avg) * n - fee;
      removeHolding(ns.holdings, s.t, n);
      ns.cash = sim.cash + proceeds;
      ns.trades = sim.trades + 1;
      if (sim.crashDay && sim.day <= sim.crashDay + 10) ns.crashSold = true;
      ns.news = [{ day: sim.day, text: `🔴 You sold ${n} ${s.t} @ $${fmt(price)}. ${pl >= 0 ? "Realised profit" : "Realised loss"}: ${pl >= 0 ? "+" : ""}$${fmt(pl)}.` }, ...sim.news].slice(0, 50);
      if (s.t === "MOON" && pl > 0) p = award(p, "moon_profit");
      ns = markMission(ns, "sell");
      setCoach(pl >= 0 ? { emoji: "💰", text: fill(t.coachGain, { x: fmt(pl) }) } : { emoji: "🎓", text: fill(t.coachLoss, { x: fmt(Math.abs(pl)) }) });
    }
    updateSim(ns);
    if (p !== progress) { setProgress(p); saveProgress(p); }
    setTradeStock(null);
  };

  /* ---------- styles ---------- */
  const S = {
    app: { fontFamily: FONT, background: T.bg, minHeight: "100vh", color: T.ink, paddingBottom: 84 },
    wrap: { maxWidth: 480, margin: "0 auto", padding: "16px 16px 48px" },
    card: { background: T.card, border: `2px solid ${T.ink}`, borderRadius: 20, boxShadow: `0 4px 0 ${T.ink}`, padding: 18, marginBottom: 18 },
    btn: (bg, dark, disabled) => ({ width: "100%", padding: "14px 18px", borderRadius: 16, border: `2px solid ${disabled ? T.locked : T.ink}`, background: disabled ? "#E7ECF2" : bg, color: disabled ? T.locked : "#fff", fontWeight: 900, fontSize: 17, fontFamily: FONT, cursor: disabled ? "default" : "pointer", boxShadow: disabled ? "none" : `0 4px 0 ${dark || T.ink}` }),
    ghostBtn: { width: "100%", padding: "14px 18px", borderRadius: 16, border: `2px solid ${T.line}`, background: "#fff", color: T.sub, fontWeight: 900, fontSize: 17, fontFamily: FONT, cursor: "pointer", boxShadow: `0 4px 0 ${T.line}` },
    smallBtn: (bg, dark) => ({ padding: "9px 14px", borderRadius: 12, border: `2px solid ${T.ink}`, background: bg, color: "#fff", fontWeight: 900, fontSize: 13.5, fontFamily: FONT, cursor: "pointer", boxShadow: `0 3px 0 ${dark || T.ink}` }),
    opt: (state) => ({ width: "100%", textAlign: "left", padding: "13px 15px", marginBottom: 10, borderRadius: 14, fontFamily: FONT, fontWeight: 700, fontSize: 15.5, cursor: "pointer",
      border: `2px solid ${state === "correct" ? T.bullDark : state === "wrong" ? T.bearDark : state === "picked" ? T.blue : T.line}`,
      background: state === "correct" ? "#E4F8EE" : state === "wrong" ? "#FDE8EA" : state === "picked" ? "#EAF1FE" : "#fff",
      color: T.ink, boxShadow: state === "picked" ? `0 3px 0 ${T.blue}` : `0 3px 0 ${T.line}` }),
    tabBar: { position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: `2px solid ${T.ink}`, display: "flex", maxWidth: 480, margin: "0 auto", zIndex: 50 },
    tabBtn: (active) => ({ flex: 1, padding: "12px 0 14px", border: "none", background: "none", fontFamily: FONT, fontWeight: 900, fontSize: 14.5, color: active ? T.blue : T.sub, cursor: "pointer", borderTop: active ? `3px solid ${T.blue}` : "3px solid transparent" }),
    riskPill: (risk) => ({ fontSize: 11, fontWeight: 900, padding: "2px 8px", borderRadius: 999, color: "#fff", background: risk === "Low" ? T.bull : risk === "Medium" ? T.gold : risk === "High" ? "#F07032" : T.bear }),
    input: { width: "100%", boxSizing: "border-box", padding: "13px 14px", borderRadius: 14, border: `2px solid ${T.ink}`, fontFamily: FONT, fontWeight: 800, fontSize: 16, marginBottom: 10 },
    seg: (active) => ({ flex: 1, padding: "9px 0", borderRadius: 12, fontFamily: FONT, fontWeight: 900, fontSize: 13.5, cursor: "pointer", border: `2px solid ${active ? T.ink : T.line}`, background: active ? T.ink : "#fff", color: active ? "#fff" : T.sub }),
    notesCard: { background: "#F0FAF4", border: `2px solid ${T.bullDark}`, borderRadius: 16, padding: 14, marginBottom: 18, boxShadow: `0 4px 0 ${T.bullDark}` },
  };

  const Toast = () => toast ? (
    <div style={{ position: "fixed", top: 14, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 200, pointerEvents: "none" }}>
      <div style={{ background: T.ink, color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 14.5, padding: "12px 18px", borderRadius: 999, boxShadow: "0 6px 18px rgba(22,35,59,0.35)", maxWidth: 420 }}>{toast}</div>
    </div>
  ) : null;

  const LangToggle = () => (
    <div style={{ display: "inline-flex", border: `2px solid ${T.ink}`, borderRadius: 999, overflow: "hidden" }}>
      {[["en", "EN"], ["zh", "中文"]].map(([code, lbl]) => (
        <button key={code} onClick={() => setLang(code)} style={{ border: "none", padding: "4px 10px", fontFamily: FONT, fontWeight: 900, fontSize: 12, cursor: "pointer", background: lang === code ? T.ink : "#fff", color: lang === code ? "#fff" : T.sub }}>{lbl}</button>
      ))}
    </div>
  );

  const NotesCard = ({ u, l, title }) => (
    <div style={S.notesCard}>
      <div style={{ fontWeight: 900, fontSize: 15, color: T.bullDark, marginBottom: 6 }}>{title}</div>
      {lNotes(u, l).map((note, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
          <span style={{ color: T.bullDark, fontWeight: 900 }}>▸</span>
          <span style={{ fontWeight: 700, fontSize: 13.5, lineHeight: 1.5 }}>{note}</span>
        </div>
      ))}
    </div>
  );

  const TabBar = () => (
    <div style={S.tabBar}>
      <button style={S.tabBtn(tab === "learn")} onClick={() => { setTab("learn"); setScreen("home"); }}>{t.learn}</button>
      <button style={S.tabBtn(tab === "trade")} onClick={() => setTab("trade")}>{t.trade}</button>
      <button style={S.tabBtn(tab === "tools")} onClick={() => setTab("tools")}>{t.tools}</button>
    </div>
  );

  if (!loaded || !store) return <div style={{ ...S.app, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ fontWeight: 900, fontSize: 20 }}>📈 Loading StockQuest…</div></div>;

  /* ================= TOOLS TAB ================= */
  if (tab === "tools") {
    const months = calc.years * 12;
    const r = calc.ret / 100 / 12;
    const fv = calc.start * Math.pow(1 + r, months) + (r > 0 ? calc.monthly * ((Math.pow(1 + r, months) - 1) / r) : calc.monthly * months);
    const contributed = calc.start + calc.monthly * months;
    const growth = fv - contributed;
    const curve = [];
    for (let y = 0; y <= calc.years; y++) {
      const m = y * 12;
      curve.push(calc.start * Math.pow(1 + r, m) + (r > 0 ? calc.monthly * ((Math.pow(1 + r, m) - 1) / r) : calc.monthly * m));
    }
    const zhTermOf = (i) => (GLOSSARY_ZH[i] ? GLOSSARY_ZH[i][0].replace(/\s*\([^)]*\)\s*$/, "") : "");
    const gloList = lang === "zh" ? GLOSSARY_ZH.map(([term, def]) => [term, def, ""]) : GLOSSARY.map(([term, def], i) => [term, def, zhTermOf(i)]);
    const glo = gloList.filter(([term, def, zt]) => (term + " " + def + " " + zt).toLowerCase().includes(gloSearch.toLowerCase()));
    const earnedCount = BADGES.filter((b) => (progress.badges || {})[b.id]).length;
    return (
      <div style={S.app}>
        <FontStyle /><Toast />
        <div style={S.wrap}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 24, fontWeight: 900 }}>{t.toolsTitle}</div>
            <LangToggle />
          </div>

          {/* BADGES */}
          <div style={S.card}>
            <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 2 }}>{t.badges} <span style={{ color: T.sub, fontSize: 13 }}>({earnedCount}/{BADGES.length})</span></div>
            <div style={{ color: T.sub, fontWeight: 700, fontSize: 12.5, marginBottom: 12 }}>{t.badgesSub}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {BADGES.map((b) => {
                const got = (progress.badges || {})[b.id];
                return (
                  <div key={b.id} title={bDesc(b)} style={{ textAlign: "center", padding: "10px 4px", borderRadius: 14, border: `2px solid ${got ? T.goldDark : T.line}`, background: got ? "#FFF8E8" : "#F7FAFC", opacity: got ? 1 : 0.55 }}>
                    <div style={{ fontSize: 26, filter: got ? "none" : "grayscale(1)" }}>{b.e}</div>
                    <div style={{ fontWeight: 900, fontSize: 11.5, marginTop: 2 }}>{bName(b)}</div>
                    <div style={{ fontWeight: 700, fontSize: 10, color: T.sub, lineHeight: 1.3, marginTop: 2 }}>{bDesc(b)}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* COMPOUND CALCULATOR */}
          <div style={S.card}>
            <div style={{ fontWeight: 900, fontSize: 17 }}>{t.calcTitle}</div>
            <div style={{ color: T.sub, fontWeight: 700, fontSize: 12.5, marginBottom: 12 }}>{t.calcSub}</div>
            {[
              [t.calcStart, "start", 0, 50000, 500],
              [t.calcMonthly, "monthly", 0, 5000, 50],
              [t.calcYears, "years", 1, 40, 1],
              [t.calcRet, "ret", 1, 15, 0.5],
            ].map(([label, key, min, max, step]) => (
              <div key={key} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 13.5 }}>
                  <span style={{ color: T.sub }}>{label}</span>
                  <span>{key === "ret" ? `${calc[key]}%` : key === "years" ? `${calc[key]} ${t.yrs}` : `$${calc[key].toLocaleString()}`}</span>
                </div>
                <input type="range" min={min} max={max} step={step} value={calc[key]} onChange={(e) => setCalc({ ...calc, [key]: Number(e.target.value) })} style={{ width: "100%", accentColor: T.bull }} />
              </div>
            ))}
            <Sparkline data={curve} />
            <div style={{ display: "flex", gap: 10, marginTop: 10, textAlign: "center" }}>
              <div style={{ flex: 1, background: "#EAF1FE", borderRadius: 12, padding: 10 }}>
                <div style={{ fontWeight: 900, fontSize: 15 }}>${Math.round(contributed).toLocaleString()}</div>
                <div style={{ color: T.sub, fontWeight: 800, fontSize: 10.5 }}>{t.putIn}</div>
              </div>
              <div style={{ flex: 1, background: "#E4F8EE", borderRadius: 12, padding: 10 }}>
                <div style={{ fontWeight: 900, fontSize: 15, color: T.bullDark }}>+${Math.round(growth).toLocaleString()}</div>
                <div style={{ color: T.sub, fontWeight: 800, fontSize: 10.5 }}>{t.growth}</div>
              </div>
              <div style={{ flex: 1, background: "#FFF8E8", borderRadius: 12, padding: 10 }}>
                <div style={{ fontWeight: 900, fontSize: 15, color: T.goldDark }}>${Math.round(fv).toLocaleString()}</div>
                <div style={{ color: T.sub, fontWeight: 800, fontSize: 10.5 }}>{t.finalVal}</div>
              </div>
            </div>
            <div style={{ color: T.sub, fontWeight: 700, fontSize: 11.5, marginTop: 8, lineHeight: 1.4 }}>{t.calcNote}</div>
          </div>

          {/* GLOSSARY */}
          <div style={S.card}>
            <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 8 }}>{t.glossary} <span style={{ color: T.sub, fontSize: 13 }}>({gloList.length} {t.terms})</span></div>
            <input style={S.input} placeholder={t.searchPh} value={gloSearch} onChange={(e) => setGloSearch(e.target.value)} />
            <div style={{ maxHeight: 340, overflowY: "auto" }}>
              {glo.map(([term, def, zt]) => (
                <div key={term} style={{ padding: "8px 0", borderBottom: `1.5px solid ${T.line}` }}>
                  <div style={{ fontWeight: 900, fontSize: 14, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    {term}
                    {zt && <span style={{ fontWeight: 800, fontSize: 12, color: T.blueDark, background: "#EAF1FE", border: `1.5px solid ${T.blueDark}`, borderRadius: 999, padding: "1px 8px" }}>{zt}</span>}
                  </div>
                  <div style={{ color: T.sub, fontWeight: 700, fontSize: 13, lineHeight: 1.4 }}>{def}</div>
                </div>
              ))}
              {glo.length === 0 && <div style={{ color: T.sub, fontWeight: 800, textAlign: "center", padding: 12 }}>{t.noTerms}</div>}
            </div>
          </div>
        </div>
        <TabBar />
      </div>
    );
  }

  /* ================= TRADE TAB ================= */
  if (tab === "trade") {
    const tut = lang === "zh" ? TUTORIAL_ZH : TUTORIAL;

    /* ---- shared modals ---- */
    const guideModal = guideOpen && (
      <div style={{ position: "fixed", inset: 0, background: "rgba(22,35,59,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 130, padding: 20 }} onClick={() => setGuideOpen(false)}>
        <div style={{ ...S.card, maxWidth: 400, width: "100%", marginBottom: 0 }} onClick={(e) => e.stopPropagation()}>
          <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 10 }}>{t.guide}</div>
          <button style={S.btn(T.bull, T.bullDark)} onClick={() => (store.sandbox && !isSandbox ? resumeSandbox() : isSandbox ? setGuideOpen(false) : startSandbox())}>
            {store.sandbox && !isSandbox ? t.resume + " 🧪" : t.guideMissionsBtn}
          </button>
          <div style={{ color: T.sub, fontWeight: 700, fontSize: 12, margin: "6px 0 10px", textAlign: "center" }}>{t.guideMissionsNote}</div>
          <button style={S.btn(T.blue, T.blueDark)} onClick={() => { setGuideOpen(false); setRefStep(0); }}>{t.guideRefBtn}</button>
          <div style={{ height: 8 }} />
          <button style={S.ghostBtn} onClick={() => setGuideOpen(false)}>{t.cancel}</button>
        </div>
      </div>
    );

    const refModal = refStep !== null && (
      <div style={{ position: "fixed", inset: 0, background: "rgba(22,35,59,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 130, padding: 20 }}>
        <div style={{ ...S.card, maxWidth: 400, width: "100%", marginBottom: 0 }}>
          <div style={{ fontSize: 40, textAlign: "center" }}>{tut[refStep].emoji}</div>
          <div style={{ fontWeight: 900, fontSize: 19, textAlign: "center", margin: "6px 0" }}>{tut[refStep].title}</div>
          <div style={{ color: T.sub, fontWeight: 700, fontSize: 14.5, lineHeight: 1.55, marginBottom: 12 }}>{tut[refStep].body}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 12 }}>
            {tut.map((_, i) => (
              <button key={i} onClick={() => setRefStep(i)} style={{ width: 12, height: 12, borderRadius: 999, border: `2px solid ${T.ink}`, background: i === refStep ? T.blue : "#fff", cursor: "pointer", padding: 0 }} />
            ))}
          </div>
          <div style={{ color: T.sub, fontWeight: 900, fontSize: 12, textAlign: "center", marginBottom: 10 }}>{fill(t.stepOf, { a: refStep + 1, b: tut.length })}</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{ ...S.smallBtn("#fff"), flex: 1, color: T.sub, border: `2px solid ${T.line}`, boxShadow: `0 3px 0 ${T.line}` }} disabled={refStep === 0} onClick={() => setRefStep(Math.max(0, refStep - 1))}>←</button>
            <button style={{ ...S.smallBtn(T.blue, T.blueDark), flex: 2 }} onClick={() => (refStep + 1 < tut.length ? setRefStep(refStep + 1) : setRefStep(null))}>{refStep + 1 < tut.length ? t.nextBtn : t.close}</button>
          </div>
          <div style={{ height: 8 }} />
          <button style={S.ghostBtn} onClick={() => setRefStep(null)}>{t.close}</button>
        </div>
      </div>
    );

    /* ---- PORTFOLIO PICKER ---- */
    if (!sim || tradeView === "picker") {
      const nothingYet = !store.sandbox && store.slots.every((s) => !s);
      return (
        <div style={S.app}>
          <FontStyle /><Toast />
          <div style={S.wrap}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <div style={{ fontSize: 22, fontWeight: 900 }}>{t.portfolios}</div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <LangToggle />
                {sim && <button style={{ ...S.smallBtn("#fff"), color: T.sub, border: `2px solid ${T.line}`, boxShadow: `0 3px 0 ${T.line}` }} onClick={() => setTradeView("sim")}>✕</button>}
              </div>
            </div>
            <div style={{ color: T.sub, fontWeight: 700, fontSize: 13, marginBottom: 14 }}>{t.pickerSub}</div>

            {nothingYet && (
              <div style={{ ...S.card, textAlign: "center" }}>
                <div style={{ fontSize: 44 }}>👋</div>
                <div style={{ fontWeight: 900, fontSize: 19, margin: "4px 0" }}>{t.welcomeTitle}</div>
                <div style={{ color: T.sub, fontWeight: 700, fontSize: 14, lineHeight: 1.5, marginBottom: 14 }}>{t.welcomeBody}</div>
                <button style={S.btn(T.bull, T.bullDark)} onClick={startSandbox}>{t.startPractice}</button>
                <div style={{ height: 8 }} />
                <button style={S.btn(T.blue, T.blueDark)} onClick={() => { setNewName(""); setNewMode("beginner"); setCreateSlot(store.slots.findIndex((s) => !s)); }}>{t.welcomeStart}</button>
              </div>
            )}

            {store.sandbox && (
              <div style={{ ...S.card, background: "#FFF4E5", borderColor: "#B45309", boxShadow: "0 4px 0 #B45309" }}>
                <div style={{ fontWeight: 900, fontSize: 14.5, marginBottom: 8 }}>{fill(t.practiceRow, { d: store.sandbox.day })}</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{ ...S.smallBtn(T.gold, T.goldDark), color: T.ink, flex: 1 }} onClick={resumeSandbox}>{t.resume}</button>
                  <button style={{ ...S.smallBtn("#fff"), color: T.bearDark, border: `2px solid ${T.bearDark}`, boxShadow: `0 3px 0 ${T.bearDark}`, flex: 1 }} onClick={() => setConfirmDiscard(true)}>{t.discard}</button>
                </div>
              </div>
            )}
            {!store.sandbox && !nothingYet && (
              <button style={{ ...S.smallBtn(T.gold, T.goldDark), color: T.ink, width: "100%", marginBottom: 14 }} onClick={startSandbox}>{t.startPractice}</button>
            )}

            {store.slots.map((s, i) => {
              if (!s) return (
                <button key={i} style={{ ...S.ghostBtn, marginBottom: 14, borderStyle: "dashed", color: T.blueDark }} onClick={() => { setNewName(""); setNewMode("beginner"); setCreateSlot(i); }}>{t.emptySlot}</button>
              );
              const pv = portfolioValue(s);
              const ret = ((pv - START_CASH) / START_CASH) * 100;
              const isActive = store.active === i;
              return (
                <div key={i} style={{ ...S.card, marginBottom: 14, borderColor: isActive ? T.blueDark : T.ink, boxShadow: `0 4px 0 ${isActive ? T.blueDark : T.ink}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <div style={{ fontWeight: 900, fontSize: 16 }}>📁 {s.name} <span style={{ fontSize: 13 }}>{s.mode === "beginner" ? "🌱" : s.mode === "expert" ? "🌋" : "⚖️"}</span> {isActive && <Pill bg={T.blue}>{t.activeTag}</Pill>}</div>
                    <div style={{ fontWeight: 900, fontSize: 15 }}>${fmt(pv)}</div>
                  </div>
                  <div style={{ color: T.sub, fontWeight: 700, fontSize: 12.5, margin: "2px 0 10px" }}>
                    {fill(t.day, { d: s.day })} · <span style={{ color: ret >= 0 ? T.bullDark : T.bearDark, fontWeight: 900 }}>{ret >= 0 ? "+" : ""}{ret.toFixed(1)}%</span> {t.allTime}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button style={{ ...S.smallBtn(T.bull, T.bullDark), flex: 2 }} onClick={() => { commit({ ...store, active: i }); setTradeView("sim"); setSimView("market"); setCoach(null); }}>{t.loadBtn}</button>
                    <button style={{ ...S.smallBtn("#fff"), color: T.bearDark, border: `2px solid ${T.bearDark}`, boxShadow: `0 3px 0 ${T.bearDark}`, flex: 1 }} onClick={() => setConfirmDelete(i)}>{t.deleteBtn}</button>
                  </div>
                </div>
              );
            })}
          </div>

          {createSlot !== null && (
            <div style={{ position: "fixed", inset: 0, background: "rgba(22,35,59,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 130, padding: 20 }}>
              <div style={{ ...S.card, maxWidth: 380, width: "100%", marginBottom: 0 }}>
                <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 10 }}>{t.createTitle}</div>
                <input style={S.input} placeholder={t.createPh} value={newName} onChange={(e) => setNewName(e.target.value)} maxLength={24} />
                <div style={{ fontWeight: 900, fontSize: 13.5, color: T.sub, marginBottom: 6 }}>{t.diffTitle}</div>
                {[["beginner", t.diffBeg, t.diffBegD], ["investor", t.diffInv, t.diffInvD], ["expert", t.diffExp, t.diffExpD]].map(([m, nm, dsc]) => (
                  <div key={m} onClick={() => setNewMode(m)} style={{ border: `2px solid ${newMode === m ? T.blueDark : T.line}`, background: newMode === m ? "#EAF1FE" : "#fff", borderRadius: 14, padding: "10px 12px", marginBottom: 8, cursor: "pointer", boxShadow: newMode === m ? `0 3px 0 ${T.blueDark}` : "none" }}>
                    <div style={{ fontWeight: 900, fontSize: 14.5 }}>{newMode === m ? "◉" : "○"} {nm}</div>
                    <div style={{ color: T.sub, fontWeight: 700, fontSize: 12, lineHeight: 1.4 }}>{dsc}</div>
                  </div>
                ))}
                <button style={S.btn(T.bull, T.bullDark)} onClick={() => createPortfolio(createSlot, newName.trim(), newMode)}>{t.createBtn}</button>
                <div style={{ height: 8 }} />
                <button style={S.ghostBtn} onClick={() => setCreateSlot(null)}>{t.cancel}</button>
              </div>
            </div>
          )}
          {confirmDelete !== null && store.slots[confirmDelete] && (
            <div style={{ position: "fixed", inset: 0, background: "rgba(22,35,59,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 130, padding: 20 }}>
              <div style={{ ...S.card, maxWidth: 380, width: "100%", marginBottom: 0 }}>
                <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 6 }}>{t.delTitle}</div>
                <div style={{ color: T.sub, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>{fill(t.delBody, { n: store.slots[confirmDelete].name, d: store.slots[confirmDelete].day, v: fmt(portfolioValue(store.slots[confirmDelete])) })}</div>
                <button style={S.btn(T.bear, T.bearDark)} onClick={() => deleteSlot(confirmDelete)}>{t.deleteBtn}</button>
                <div style={{ height: 8 }} />
                <button style={S.ghostBtn} onClick={() => setConfirmDelete(null)}>{t.cancel}</button>
              </div>
            </div>
          )}
          {confirmDiscard && (
            <div style={{ position: "fixed", inset: 0, background: "rgba(22,35,59,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 130, padding: 20 }}>
              <div style={{ ...S.card, maxWidth: 380, width: "100%", marginBottom: 0 }}>
                <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 6 }}>{t.discardTitle}</div>
                <div style={{ color: T.sub, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>{t.discardBody}</div>
                <button style={S.btn(T.bear, T.bearDark)} onClick={discardSandbox}>{t.discard}</button>
                <div style={{ height: 8 }} />
                <button style={S.ghostBtn} onClick={() => setConfirmDiscard(false)}>{t.cancel}</button>
              </div>
            </div>
          )}
          {guideModal}{refModal}
          <TabBar />
        </div>
      );
    }

    /* ---- SIM SCREEN ---- */
    const pv = portfolioValue(sim);
    const ret = ((pv - START_CASH) / START_CASH) * 100;
    const hs = healthScore(sim);
    const marketList = marketFilter === "watch" ? STOCKS.filter((s) => (sim.watch || {})[s.t]) : STOCKS;
    const sDesc = (s) => (lang === "zh" ? STOCK_ZH[s.t] : s.desc);
    const missionsDone = MISSIONS.filter((m) => (sim.missions || {})[m]).length;
    return (
      <div style={S.app}>
        <FontStyle /><Toast />
        <div style={S.wrap}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <div style={{ fontSize: 21, fontWeight: 900 }}>{t.simTitle}</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <LangToggle />
              <Pill bg={T.blue}>{fill(t.day, { d: sim.day })}</Pill>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <button style={{ border: `2px solid ${isSandbox ? "#B45309" : T.line}`, background: isSandbox ? "#FFF4E5" : "#fff", color: isSandbox ? "#B45309" : T.sub, fontFamily: FONT, fontWeight: 900, fontSize: 12.5, padding: "5px 12px", borderRadius: 999, cursor: "pointer" }} onClick={() => setTradeView("picker")}>
              {isSandbox ? t.practiceTag : `📁 ${sim.name} ${sim.mode === "beginner" ? "🌱" : sim.mode === "expert" ? "🌋" : "⚖️"}`} ▾
            </button>
            <button style={{ ...S.smallBtn(T.gold, T.goldDark), color: T.ink, padding: "6px 12px" }} onClick={() => setGuideOpen(true)}>{t.guide}</button>
          </div>

          {isSandbox && (
            <div style={{ ...S.card, background: "#FFF4E5", borderColor: "#B45309", boxShadow: "0 4px 0 #B45309", padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                <div style={{ fontWeight: 900, fontSize: 16 }}>{t.missionsTitle}</div>
                <div style={{ fontWeight: 900, fontSize: 12.5, color: "#B45309" }}>{fill(t.missionsProg, { n: missionsDone })}</div>
              </div>
              {MISSIONS.map((m) => {
                const done = (sim.missions || {})[m];
                return (
                  <div key={m} style={{ display: "flex", gap: 8, marginBottom: 7, opacity: done ? 0.55 : 1 }}>
                    <span style={{ fontWeight: 900, color: done ? T.bullDark : T.sub }}>{done ? "✅" : "⬜"}</span>
                    <div>
                      <div style={{ fontWeight: 900, fontSize: 13.5, textDecoration: done ? "line-through" : "none" }}>{t["m_" + m]}</div>
                      {!done && <div style={{ color: T.sub, fontWeight: 700, fontSize: 11.5, lineHeight: 1.35 }}>{t["m_" + m + "_w"]}</div>}
                    </div>
                  </div>
                );
              })}
              <button style={{ ...S.smallBtn("#fff"), width: "100%", color: T.bearDark, border: `2px solid ${T.bearDark}`, boxShadow: `0 3px 0 ${T.bearDark}`, marginTop: 6 }} onClick={() => setConfirmDiscard(true)}>{t.finishGuide}</button>
            </div>
          )}

          <div style={{ ...S.card, paddingBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <div style={{ color: T.sub, fontWeight: 800, fontSize: 12 }}>{t.pv}</div>
                <div style={{ fontWeight: 900, fontSize: 26 }}>${fmt(pv)}</div>
                <div style={{ fontWeight: 900, fontSize: 14, color: ret >= 0 ? T.bullDark : T.bearDark }}>{ret >= 0 ? "▲" : "▼"} {ret >= 0 ? "+" : ""}{ret.toFixed(2)}% {t.allTime}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: T.sub, fontWeight: 800, fontSize: 12 }}>{t.cash}</div>
                <div style={{ fontWeight: 900, fontSize: 20 }}>${fmt(sim.cash)}</div>
                {(sim.orders || []).length > 0 && <div style={{ fontWeight: 800, fontSize: 12, color: T.blue }}>{fill(t.openOrders, { n: sim.orders.length })}</div>}
              </div>
            </div>
            <Sparkline data={sim.history} />
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <button style={{ ...S.smallBtn(T.blue, T.blueDark), flex: 1 }} onClick={() => advance(1)}>{t.nextDay}</button>
              <button style={{ ...S.smallBtn(T.blue, T.blueDark), flex: 1 }} onClick={() => advance(5)}>{t.skipWeek}</button>
            </div>
          </div>

          {coach && (
            <div style={{ ...S.card, background: "#FFF8E8", borderColor: T.goldDark, boxShadow: `0 4px 0 ${T.goldDark}` }}>
              <div style={{ fontWeight: 800, fontSize: 14, lineHeight: 1.5 }}>{coach.emoji} {coach.text}</div>
              <div style={{ textAlign: "right", marginTop: 6 }}>
                <button style={{ ...S.smallBtn(T.gold, T.goldDark), color: T.ink }} onClick={() => setCoach(null)}>{t.gotIt}</button>
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            {["market", "portfolio", "news"].map((v) => (
              <button key={v} onClick={() => { setSimView(v); if (v === "portfolio" && isSandbox && Object.keys(sim.holdings).length > 0) updateSim(markMission(sim, "port")); }} style={S.seg(simView === v)}>
                {v === "market" ? t.market : v === "portfolio" ? t.portfolio : t.news}
              </button>
            ))}
          </div>

          {/* MARKET */}
          {simView === "market" && (
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              <button style={S.seg(marketFilter === "all")} onClick={() => setMarketFilter("all")}>{t.allStocks}</button>
              <button style={S.seg(marketFilter === "watch")} onClick={() => setMarketFilter("watch")}>{fill(t.watchTab, { n: Object.values(sim.watch || {}).filter(Boolean).length })}</button>
            </div>
          )}
          {simView === "market" && marketList.length === 0 && (
            <div style={{ ...S.card, textAlign: "center", color: T.sub, fontWeight: 800 }}>{t.watchEmpty}</div>
          )}
          {simView === "market" && marketList.map((s) => {
            const p = sim.prices[s.t];
            const chg = ((p - s.p0) / s.p0) * 100;
            const watched = (sim.watch || {})[s.t];
            return (
              <div key={s.t} style={{ ...S.card, padding: 14, marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ paddingRight: 8 }}>
                    <div style={{ fontWeight: 900, fontSize: 16 }}>
                      <span onClick={() => toggleWatch(s.t)} style={{ cursor: "pointer", marginRight: 4 }}>{watched ? "⭐" : "☆"}</span>
                      {s.emoji} {s.name} <span style={{ color: T.sub, fontSize: 13 }}>({s.t})</span>
                    </div>
                    <div style={{ color: T.sub, fontWeight: 700, fontSize: 12, margin: "2px 0 4px" }}>{s.sector} · <span style={S.riskPill(s.risk)}>{fill(t.riskLbl, { r: lang === "zh" ? RISK_ZH[s.risk] : s.risk })}</span>{s.div > 0 ? ` · ${fill(t.div, { x: (s.div * 100).toFixed(1) })}` : ` · ${t.noDiv}`}</div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: T.sub, lineHeight: 1.45 }}>{sDesc(s)}</div>
                  </div>
                  <div style={{ textAlign: "right", minWidth: 92 }}>
                    <div style={{ fontWeight: 900, fontSize: 17 }}>${fmt(p)}</div>
                    <div style={{ fontWeight: 900, fontSize: 12.5, color: chg >= 0 ? T.bullDark : T.bearDark }}>{chg >= 0 ? "+" : ""}{chg.toFixed(1)}% {t.sinceD1}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button style={{ ...S.smallBtn(T.bull, T.bullDark), flex: 1 }} onClick={() => openTrade(s, "buy")}>{t.buy}</button>
                  <button style={{ ...S.smallBtn(T.bear, T.bearDark), flex: 1, opacity: sim.holdings[s.t] ? 1 : 0.4 }} onClick={() => sim.holdings[s.t] && openTrade(s, "sell")}>{t.sell}</button>
                </div>
              </div>
            );
          })}

          {/* PORTFOLIO */}
          {simView === "portfolio" && hs && (
            <div style={{ ...S.card, padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 900, fontSize: 16 }}>{t.healthTitle}</div>
                <div style={{ width: 44, height: 44, borderRadius: 999, border: `3px solid ${hs.grade === "A" || hs.grade === "B" ? T.bullDark : hs.grade === "C" ? T.goldDark : T.bearDark}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 20, color: hs.grade === "A" || hs.grade === "B" ? T.bullDark : hs.grade === "C" ? T.goldDark : T.bearDark }}>{hs.grade}</div>
              </div>
              <div style={{ color: T.sub, fontWeight: 800, fontSize: 12.5, margin: "2px 0 8px" }}>{fill(t.healthSub, { s: hs.total })}</div>
              {hs.tips.map((k, i) => (
                <div key={i} style={{ fontWeight: 700, fontSize: 13, lineHeight: 1.45, color: T.ink, marginBottom: 4 }}>{t[k]}</div>
              ))}
            </div>
          )}
          {simView === "portfolio" && (sim.orders || []).length > 0 && (
            <div style={{ ...S.card, padding: 14 }}>
              <div style={{ fontWeight: 900, fontSize: 15, marginBottom: 8 }}>{t.ordersTitle}</div>
              {sim.orders.map((o) => (
                <div key={o.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: `1.5px solid ${T.line}` }}>
                  <div style={{ fontWeight: 800, fontSize: 13.5 }}>{o.side === "buy" ? "🟢 " + t.buy.toUpperCase() : "🔴 " + t.sell.toUpperCase()} {o.qty} {o.t} @ ${fmt(o.limit)}</div>
                  <button style={{ ...S.smallBtn("#fff"), color: T.bearDark, border: `2px solid ${T.bearDark}`, boxShadow: `0 2px 0 ${T.bearDark}`, padding: "5px 10px", fontSize: 12 }} onClick={() => cancelOrder(o.id)}>{t.cancel}</button>
                </div>
              ))}
            </div>
          )}
          {simView === "portfolio" && (
            Object.keys(sim.holdings).length === 0 ? (
              <div style={{ ...S.card, textAlign: "center", color: T.sub, fontWeight: 800 }}>
                <div style={{ fontSize: 40 }}>🌱</div>
                {t.noHoldings}
              </div>
            ) : (
              Object.keys(sim.holdings).map((tk) => {
                const s = STOCKS.find((x) => x.t === tk);
                const h = sim.holdings[tk];
                const p = sim.prices[tk];
                const val = h.sh * p;
                const avg = h.cost / h.sh;
                const pl = val - h.cost;
                const plPct = (pl / h.cost) * 100;
                return (
                  <div key={tk} style={{ ...S.card, padding: 14, marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div>
                        <div style={{ fontWeight: 900, fontSize: 16 }}>{s.emoji} {tk}</div>
                        <div style={{ color: T.sub, fontWeight: 700, fontSize: 12.5 }}>{fill(t.sharesAvg, { n: h.sh, a: fmt(avg) })}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontWeight: 900, fontSize: 16 }}>${fmt(val)}</div>
                        <div style={{ fontWeight: 900, fontSize: 13, color: pl >= 0 ? T.bullDark : T.bearDark }}>{pl >= 0 ? "+" : ""}${fmt(pl)} ({pl >= 0 ? "+" : ""}{plPct.toFixed(1)}%)</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                      <button style={{ ...S.smallBtn(T.bull, T.bullDark), flex: 1 }} onClick={() => openTrade(s, "buy")}>{t.buyMore}</button>
                      <button style={{ ...S.smallBtn(T.bear, T.bearDark), flex: 1 }} onClick={() => openTrade(s, "sell")}>{t.sell}</button>
                    </div>
                  </div>
                );
              })
            )
          )}
          {simView === "portfolio" && !isSandbox && (
            <button style={{ ...S.smallBtn("#fff"), width: "100%", color: T.bearDark, border: `2px solid ${T.bearDark}`, boxShadow: `0 3px 0 ${T.bearDark}`, background: "#fff" }} onClick={() => setConfirmReset(true)}>{t.resetSim}</button>
          )}

          {/* NEWS */}
          {simView === "news" && lang === "zh" && (
            <div style={{ color: T.sub, fontWeight: 700, fontSize: 12, marginBottom: 10, textAlign: "center" }}>{t.newsEnNote}</div>
          )}
          {simView === "news" && sim.news.map((n, i) => (
            <div key={i} style={{ ...S.card, padding: 12, marginBottom: 10 }}>
              <div style={{ color: T.sub, fontWeight: 900, fontSize: 11 }}>{fill(t.day, { d: n.day }).toUpperCase()}</div>
              <div style={{ fontWeight: 800, fontSize: 13.5, lineHeight: 1.45 }}>{lang === "zh" && n.zh ? n.zh : n.text}</div>
            </div>
          ))}

          <div style={{ textAlign: "center", color: T.sub, fontSize: 12, fontWeight: 700, marginTop: 8 }}>{t.simFooter}</div>
        </div>

        {/* trade modal */}
        {tradeStock && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(22,35,59,0.55)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 100 }} onClick={() => setTradeStock(null)}>
            <div style={{ ...S.card, width: "100%", maxWidth: 480, borderRadius: "20px 20px 0 0", marginBottom: 0 }} onClick={(e) => e.stopPropagation()}>
              <div style={{ fontWeight: 900, fontSize: 18 }}>{tradeMode === "buy" ? "🟢 " + t.buy : "🔴 " + t.sell} {tradeStock.emoji} {tradeStock.name}</div>
              <div style={{ color: T.sub, fontWeight: 700, fontSize: 13, margin: "4px 0 10px" }}>
                {t.price}: ${fmt(sim.prices[tradeStock.t])} · {fill(t.fee, { f: feeFor(sim) })}
                {tradeMode === "buy" ? ` · ${t.cash}: $${fmt(sim.cash)}` : ` · ${fill(t.youOwn, { n: sim.holdings[tradeStock.t] ? sim.holdings[tradeStock.t].sh : 0 })}`}
              </div>
              <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                <button style={S.seg(orderType === "market")} onClick={() => { setOrderType("market"); setTradeErr(null); }}>{t.mktOrder}</button>
                <button style={S.seg(orderType === "limit")} onClick={() => { setOrderType("limit"); setTradeErr(null); }}>{t.lmtOrder}</button>
              </div>
              <input type="number" min="1" value={qty} onChange={(e) => { setQty(e.target.value); setTradeErr(null); }} placeholder={t.sharesPh} style={S.input} />
              {orderType === "limit" && (
                <>
                  <input type="number" min="0.01" step="0.01" value={limitPrice} onChange={(e) => { setLimitPrice(e.target.value); setTradeErr(null); }} placeholder={fill(tradeMode === "buy" ? t.lmtPhBuy : t.lmtPhSell, { p: fmt(sim.prices[tradeStock.t]) })} style={S.input} />
                  <div style={{ color: T.sub, fontWeight: 700, fontSize: 12, marginBottom: 10, lineHeight: 1.4 }}>{fill(t.lmtHint, { dir: tradeMode === "buy" ? t.dropsTo : t.risesTo })}</div>
                </>
              )}
              {orderType === "market" && Math.floor(Number(qty)) > 0 && (
                <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 10, color: T.sub }}>
                  {tradeMode === "buy"
                    ? fill(t.totalCost, { x: fmt(Math.floor(Number(qty)) * sim.prices[tradeStock.t] + feeFor(sim)) })
                    : fill(t.receive, { x: fmt(Math.floor(Number(qty)) * sim.prices[tradeStock.t] - feeFor(sim)) })}
                </div>
              )}
              {tradeErr && (
                <div style={{ background: "#FDE8EA", border: `2px solid ${T.bearDark}`, borderRadius: 12, padding: "10px 12px", fontWeight: 800, fontSize: 13.5, color: T.bearDark, marginBottom: 10 }}>🚫 {tradeErr}</div>
              )}
              <button style={S.btn(tradeMode === "buy" ? T.bull : T.bear, tradeMode === "buy" ? T.bullDark : T.bearDark, !(Math.floor(Number(qty)) > 0))} onClick={doTrade} disabled={!(Math.floor(Number(qty)) > 0)}>
                {orderType === "limit" ? fill(t.placeLimit, { m: tradeMode === "buy" ? t.buy : t.sell }) : fill(t.confirm, { m: tradeMode === "buy" ? t.buy : t.sell })}
              </button>
              <div style={{ height: 8 }} />
              <button style={S.ghostBtn} onClick={() => setTradeStock(null)}>{t.cancel}</button>
            </div>
          </div>
        )}

        {confirmReset && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(22,35,59,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 20 }}>
            <div style={{ ...S.card, maxWidth: 380, marginBottom: 0 }}>
              <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 6 }}>{t.resetTitle}</div>
              <div style={{ color: T.sub, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>{t.resetBody}</div>
              <button style={S.btn(T.bear, T.bearDark)} onClick={() => { updateSim(defaultSim(sim.name, sim.mode)); setConfirmReset(false); setSimView("market"); setMarketFilter("all"); setCoach(null); }}>{t.resetYes}</button>
              <div style={{ height: 8 }} />
              <button style={S.ghostBtn} onClick={() => setConfirmReset(false)}>{t.cancel}</button>
            </div>
          </div>
        )}

        {confirmDiscard && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(22,35,59,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 130, padding: 20 }}>
            <div style={{ ...S.card, maxWidth: 380, marginBottom: 0 }}>
              <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 6 }}>{t.discardTitle}</div>
              <div style={{ color: T.sub, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>{t.discardBody}</div>
              <button style={S.btn(T.bear, T.bearDark)} onClick={discardSandbox}>{t.discard}</button>
              <div style={{ height: 8 }} />
              <button style={S.ghostBtn} onClick={() => setConfirmDiscard(false)}>{t.cancel}</button>
            </div>
          </div>
        )}

        {guideModal}{refModal}
        <TabBar />
      </div>
    );
  }

  /* ================= LEARN TAB ================= */
  if (screen === "home") {
    const mistakeCount = (progress.mistakes || []).length;
    return (
      <div style={S.app}>
        <FontStyle /><Toast />
        <div style={S.wrap}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: -0.5 }}>📈 StockQuest</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <LangToggle />
              <Pill bg={T.bear}>🔥 {progress.streak}</Pill>
              <Pill bg={T.gold} color={T.ink}>⭐ {progress.xp}</Pill>
            </div>
          </div>
          <div style={{ color: T.sub, fontWeight: 700, marginBottom: 16 }}>
            {allDone ? t.statusAll : fill(t.statusProg, { d: doneCount, t: totalSteps })}
          </div>

          {mistakeCount > 0 && (
            <div style={{ ...S.card, background: "#EAF1FE", borderColor: T.blueDark, boxShadow: `0 4px 0 ${T.blueDark}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 16 }}>{t.reviewTitle}</div>
                  <div style={{ color: T.sub, fontWeight: 700, fontSize: 13 }}>{fill(t.reviewSub, { n: mistakeCount })}</div>
                </div>
                <button style={S.smallBtn(T.blue, T.blueDark)} onClick={startReview}>{t.reviewBtn}</button>
              </div>
            </div>
          )}

          {UNITS.map((u, ui) => {
            const unitKeys = [0, 1, 2].map((li) => `${ui}-${li}`).concat([`boss-${ui}`]);
            const unitDone = unitKeys.every((k) => progress.done[k]);
            const unitLocked = !unitKeys.some((k) => progress.done[k] || k === currentKey);
            return (
              <div key={ui} style={{ ...S.card, opacity: unitLocked ? 0.55 : 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <div style={{ fontWeight: 900, fontSize: 17 }}>{u.emoji} {t.unit} {ui + 1}: {uTitle(ui)}</div>
                  {unitDone && <Pill bg={T.bull}>{t.conquered}</Pill>}
                </div>
                <div style={{ color: T.sub, fontWeight: 700, fontSize: 13.5, marginTop: 2 }}>{uDesc(ui)}</div>
                <UnitPath unitIdx={ui} doneMap={progress.done} currentKey={currentKey} onStart={startLesson} onBoss={startBoss} lessonLbl={t.lessonLbl} bossLbl={t.bossLbl} lang={lang} />
              </div>
            );
          })}

          <div style={{ textAlign: "center", color: T.sub, fontSize: 12.5, fontWeight: 700, lineHeight: 1.5 }}>
            {t.footer1}<br />{t.footer2}
          </div>
        </div>
        <TabBar />
      </div>
    );
  }

  if (screen === "intro" && session) {
    const isBoss = session.type === "boss";
    return (
      <div style={S.app}><FontStyle /><Toast /><div style={{ ...S.wrap, paddingTop: 40 }}>
        <div style={S.card}>
          <div style={{ fontSize: 40, textAlign: "center" }}>{isBoss ? "👑" : UNITS[session.u].emoji}</div>
          <div style={{ fontWeight: 900, fontSize: 22, textAlign: "center", margin: "6px 0" }}>{isBoss ? fill(t.bossIntroTitle, { u: uTitle(session.u) }) : lTitle(session.u, session.l)}</div>
          <div style={{ color: T.sub, fontWeight: 700, fontSize: 15.5, lineHeight: 1.55, textAlign: "center" }}>
            {isBoss ? fill(t.bossIntroBody, { u: uTitle(session.u) }) : lIntro(session.u, session.l)}
          </div>
        </div>
        {!isBoss && <NotesCard u={session.u} l={session.l} title={t.keyNotes} />}
        <button style={S.btn(isBoss ? "#8B5CF6" : T.bull, isBoss ? "#6D28D9" : T.bullDark)} onClick={() => setScreen("quiz")}>
          {isBoss ? t.faceBoss : fill(t.startLesson, { n: session.qs.length })}
        </button>
        <div style={{ height: 10 }} />
        <button style={S.ghostBtn} onClick={() => setScreen("home")}>{t.back}</button>
      </div><TabBar /></div>
    );
  }

  if (screen === "quiz" && question) {
    const prog = (qIdx + (checked ? 1 : 0)) / session.qs.length;
    const isRight = checked && picked === question.a;
    const isLesson = session.type === "lesson";
    const qv = viewQ(question);
    return (
      <div style={S.app}><FontStyle /><Toast /><div style={S.wrap}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "6px 0 18px" }}>
          <button onClick={() => setScreen("home")} style={{ border: "none", background: "none", fontSize: 20, cursor: "pointer", color: T.sub, fontWeight: 900 }}>✕</button>
          <div style={{ flex: 1, height: 14, background: "#E2E9F0", borderRadius: 999, overflow: "hidden", border: `2px solid ${T.line}` }}>
            <div style={{ width: `${prog * 100}%`, height: "100%", background: session.type === "boss" ? "#8B5CF6" : T.bull, borderRadius: 999, transition: "width .3s" }} />
          </div>
          {isLesson ? (
            <div style={{ fontWeight: 900, color: T.bear, fontSize: 16 }}>{"❤️".repeat(hearts)}{"🤍".repeat(3 - hearts)}</div>
          ) : (
            <div style={{ fontWeight: 900, color: session.type === "boss" ? "#6D28D9" : T.blueDark, fontSize: 13 }}>{session.type === "boss" ? `👑 ${correct}/${session.qs.length}` : t.reviewTitle.replace("🔄 ", "🔄")}</div>
          )}
        </div>
        <div style={{ fontWeight: 900, fontSize: 19, lineHeight: 1.4, marginBottom: 16 }}>{qv.q}</div>
        {qv.opts.map((o, oi) => {
          let state = "idle";
          if (!checked && picked === oi) state = "picked";
          if (checked && oi === question.a) state = "correct";
          if (checked && picked === oi && oi !== question.a) state = "wrong";
          return <button key={oi} style={S.opt(state)} onClick={() => !checked && setPicked(oi)}>{o}</button>;
        })}
        {!checked ? (
          <div style={{ marginTop: 14 }}>
            <button style={S.btn(T.bull, T.bullDark, picked === null)} onClick={check} disabled={picked === null}>{t.check}</button>
          </div>
        ) : (
          <div style={{ marginTop: 14, background: isRight ? "#E4F8EE" : "#FDE8EA", border: `2px solid ${isRight ? T.bullDark : T.bearDark}`, borderRadius: 16, padding: 14 }}>
            <div style={{ fontWeight: 900, color: isRight ? T.bullDark : T.bearDark, fontSize: 17, marginBottom: 4 }}>
              {isRight ? fill(t.correctFb, { x: isLesson ? 10 : 5 }) + (session.type === "review" ? t.mistakeCleared : "") : t.wrongFb}
            </div>
            <div style={{ fontWeight: 700, fontSize: 14.5, lineHeight: 1.5, color: T.ink }}>{qv.ex}</div>
            <div style={{ height: 12 }} />
            <button style={S.btn(isRight ? T.bull : T.bear, isRight ? T.bullDark : T.bearDark)} onClick={next}>{t.cont}</button>
          </div>
        )}
      </div></div>
    );
  }

  if (screen === "complete" && session) {
    const total = session.qs.length;
    const acc = Math.round((correct / total) * 100);
    const isBoss = session.type === "boss";
    const isReview = session.type === "review";
    return (
      <div style={S.app}><FontStyle /><Toast /><div style={{ ...S.wrap, paddingTop: 40 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 64 }}>{isBoss ? "👑" : isReview ? "🧠" : acc === 100 ? "🏆" : "🎉"}</div>
          <div style={{ fontWeight: 900, fontSize: 26, margin: "8px 0" }}>
            {isBoss ? t.bossDone : isReview ? t.reviewDone : t.lessonDone}
          </div>
          {isBoss && <div style={{ color: "#6D28D9", fontWeight: 900, marginBottom: 8 }}>{fill(t.bossScore, { c: correct, t: total })}</div>}
          {isReview && <div style={{ color: T.blueDark, fontWeight: 900, marginBottom: 8 }}>{fill(t.reviewScore, { c: correct, t: total, r: (progress.mistakes || []).length })}</div>}
          <div style={{ display: "flex", gap: 12, justifyContent: "center", margin: "18px 0 18px" }}>
            <div style={{ ...S.card, marginBottom: 0, minWidth: 110 }}>
              <div style={{ color: T.goldDark, fontWeight: 900, fontSize: 22 }}>+{earnedXp}</div>
              <div style={{ color: T.sub, fontWeight: 800, fontSize: 12 }}>{t.xpEarned}</div>
            </div>
            <div style={{ ...S.card, marginBottom: 0, minWidth: 110 }}>
              <div style={{ color: T.bullDark, fontWeight: 900, fontSize: 22 }}>{acc}%</div>
              <div style={{ color: T.sub, fontWeight: 800, fontSize: 12 }}>{t.accuracy}</div>
            </div>
          </div>
          {!isBoss && !isReview && acc === 100 && <div style={{ color: T.goldDark, fontWeight: 900, marginBottom: 14 }}>{t.perfectBonus}</div>}
        </div>
        {session.type === "lesson" && <NotesCard u={session.u} l={session.l} title={t.notesRecap} />}
        <button style={S.btn(T.bull, T.bullDark)} onClick={() => setScreen("home")}>{t.cont}</button>
      </div><TabBar /></div>
    );
  }

  if (screen === "bossfail" && session) {
    return (
      <div style={S.app}><FontStyle /><Toast /><div style={{ ...S.wrap, paddingTop: 60, textAlign: "center" }}>
        <div style={{ fontSize: 64 }}>👑</div>
        <div style={{ fontWeight: 900, fontSize: 24, margin: "8px 0" }}>{t.bossFailTitle}</div>
        <div style={{ color: T.sub, fontWeight: 700, marginBottom: 24 }}>{fill(t.bossFailBody, { c: correct, t: session.qs.length })}</div>
        <button style={S.btn("#8B5CF6", "#6D28D9")} onClick={() => startBoss(session.u)}>{t.rematch}</button>
        <div style={{ height: 10 }} />
        <button style={S.ghostBtn} onClick={() => setScreen("home")}>{t.backPath}</button>
      </div><TabBar /></div>
    );
  }

  if (screen === "failed") {
    return (
      <div style={S.app}><FontStyle /><Toast /><div style={{ ...S.wrap, paddingTop: 60, textAlign: "center" }}>
        <div style={{ fontSize: 64 }}>🐻</div>
        <div style={{ fontWeight: 900, fontSize: 24, margin: "8px 0" }}>{t.failTitle}</div>
        <div style={{ color: T.sub, fontWeight: 700, marginBottom: 24 }}>{t.failBody}</div>
        <button style={S.btn(T.bull, T.bullDark)} onClick={() => startLesson(session.u, session.l)}>{t.retry}</button>
        <div style={{ height: 10 }} />
        <button style={S.ghostBtn} onClick={() => setScreen("home")}>{t.backPath}</button>
      </div><TabBar /></div>
    );
  }

  return null;
}
