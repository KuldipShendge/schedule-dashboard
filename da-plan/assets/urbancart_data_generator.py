"""
UrbanCart practice dataset generator — 30-Day Beginner Plus DA Plan
--------------------------------------------------------------------
Creates one fictional (synthetic) e-commerce company dataset that is used
in every Applied Practice block of the plan: Excel, SQL, Python, Power BI,
Statistics and business-case days.

How to run (no Python knowledge needed on Day 1):
  1. Open https://colab.research.google.com  -> New notebook
  2. Paste this whole file into one cell and press Shift+Enter
  3. In the left Files panel, download "urbancart_data.zip"
  (Or on your laptop: python urbancart_data_generator.py)

Same seed = same data for every learner, so answers can be compared.
All names, numbers and companies are invented. No real person's data.
"""
import os, zipfile
import numpy as np
import pandas as pd

SEED = 42
rng = np.random.default_rng(SEED)
OUT = "urbancart_data"
os.makedirs(f"{OUT}/messy", exist_ok=True)

# ---------------------------------------------------------------- products
cats = {
    "Electronics": [("Wireless Earbuds", 1499), ("Smart Watch", 3999), ("Power Bank 20000mAh", 1299),
                    ("Bluetooth Speaker", 2499), ("USB-C Charger 65W", 999), ("Laptop Stand", 899),
                    ("Mechanical Keyboard", 3499), ("Webcam 1080p", 2199), ("Wireless Mouse", 699),
                    ("Noise Cancelling Headphones", 7999)],
    "Fashion": [("Cotton T-Shirt", 499), ("Denim Jeans", 1599), ("Running Shoes", 2999), ("Kurta Set", 1899),
                ("Hoodie", 1299), ("Formal Shirt", 1199), ("Sneakers", 2499), ("Backpack", 1399),
                ("Sunglasses", 799), ("Leather Wallet", 699)],
    "Home & Kitchen": [("Non-stick Pan", 1199), ("Pressure Cooker 5L", 2299), ("Mixer Grinder", 3499),
                       ("Bedsheet Set", 1099), ("Water Bottle Steel", 499), ("Air Fryer", 5999),
                       ("Table Lamp", 899), ("Storage Containers Set", 799), ("Cushion Covers", 599),
                       ("Electric Kettle", 1299)],
    "Beauty": [("Face Wash", 299), ("Sunscreen SPF50", 499), ("Hair Dryer", 1499), ("Perfume 100ml", 1999),
               ("Moisturiser", 399), ("Beard Trimmer", 1799), ("Lipstick", 449), ("Shampoo 650ml", 549),
               ("Serum Vitamin C", 699), ("Makeup Brush Set", 899)],
    "Books & Stationery": [("Planner 2026", 399), ("Fountain Pen", 599), ("Notebook Pack", 249),
                           ("Bestseller Novel", 349), ("Data Analytics Guide", 699), ("Sticky Notes", 149),
                           ("Desk Organiser", 499), ("Highlighter Set", 199), ("Kids Story Book", 299),
                           ("Exam Prep Book", 549)],
    "Grocery": [("Basmati Rice 5kg", 699), ("Cold Pressed Oil 1L", 349), ("Dry Fruits Box", 999),
                ("Green Tea 100 bags", 399), ("Coffee Beans 500g", 649), ("Protein Bar Pack", 499),
                ("Masala Combo", 299), ("Honey 500g", 349), ("Oats 1kg", 249), ("Dark Chocolate Pack", 399)],
}
margin = {"Electronics": .22, "Fashion": .45, "Home & Kitchen": .32, "Beauty": .50,
          "Books & Stationery": .38, "Grocery": .18}
rows, pid = [], 101
for c, items in cats.items():
    for name, price in items:
        rows.append(dict(product_id=f"P{pid}", product_name=name, category=c,
                         unit_price=price, unit_cost=round(price * (1 - margin[c]) * rng.uniform(.95, 1.05), 2),
                         launch_date=str(pd.Timestamp("2024-06-01") + pd.Timedelta(days=int(rng.integers(0, 400))))[:10]))
        pid += 1
products = pd.DataFrame(rows)

# --------------------------------------------------------------- customers
first = ["Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Sai", "Reyansh", "Krishna", "Ishaan", "Rohan",
         "Ananya", "Diya", "Aadhya", "Saanvi", "Pari", "Anika", "Navya", "Myra", "Sara", "Kiara",
         "Rahul", "Priya", "Neha", "Amit", "Pooja", "Karan", "Sneha", "Vikram", "Meera", "Farhan",
         "Zoya", "Imran", "Gurpreet", "Harleen", "Joseph", "Maria", "Lakshmi", "Venkat", "Tanvi", "Yash"]
last = ["Sharma", "Verma", "Patel", "Shah", "Iyer", "Nair", "Reddy", "Khan", "Singh", "Gupta", "Mehta",
        "Joshi", "Kulkarni", "Desai", "Das", "Banerjee", "Fernandes", "Pillai", "Chopra", "Malhotra"]
city_region = {"Mumbai": "West", "Pune": "West", "Ahmedabad": "West", "Delhi": "North", "Jaipur": "North",
               "Lucknow": "North", "Bengaluru": "South", "Chennai": "South", "Hyderabad": "South",
               "Kochi": "South", "Kolkata": "East", "Bhubaneswar": "East", "Guwahati": "East"}
cities = list(city_region)
city_w = np.array([18, 9, 6, 16, 5, 4, 15, 8, 9, 3, 5, 1, 1], float); city_w /= city_w.sum()
channels = ["Meta Ads", "Google Ads", "Organic", "Referral", "Email"]
N_CUST = 2000
signup = pd.Timestamp("2025-01-01") + pd.to_timedelta(rng.integers(0, 547, N_CUST), unit="D")
cust = pd.DataFrame({
    "customer_id": [f"C{10001 + i}" for i in range(N_CUST)],
    "first_name": rng.choice(first, N_CUST),
    "last_name": rng.choice(last, N_CUST),
    "city": rng.choice(cities, N_CUST, p=city_w),
    "segment": rng.choice(["Consumer", "Small Business", "Corporate"], N_CUST, p=[.72, .2, .08]),
    "acquisition_channel": rng.choice(channels, N_CUST, p=[.34, .22, .24, .12, .08]),
    "signup_date": signup.sort_values().strftime("%Y-%m-%d"),
    "age": np.clip(rng.normal(31, 8, N_CUST).round(), 18, 65).astype(int),
})
cust["full_name"] = cust.first_name + " " + cust.last_name
cust["region"] = cust.city.map(city_region)
cust["email"] = (cust.first_name.str.lower() + "." + cust.last_name.str.lower()
                 + cust.index.astype(str) + "@example.com")
cust["phone"] = ["9" + "".join(map(str, rng.integers(0, 10, 9))) for _ in range(N_CUST)]
customers = cust[["customer_id", "full_name", "email", "phone", "city", "region", "segment",
                  "acquisition_channel", "signup_date", "age"]].copy()

# ----------------------------------------------------------------- orders
start, end = pd.Timestamp("2025-01-01"), pd.Timestamp("2026-06-30")
days = pd.date_range(start, end, freq="D")
base = np.linspace(14, 26, len(days))                                  # growth trend
season = np.where(days.month.isin([10, 11]), 1.55, 1.0)                # Diwali peak
season = np.where(days.month == 3, season * 1.15, season)              # financial-year-end sale
weekend = np.where(days.dayofweek >= 5, 1.25, 1.0)
lam = base * season * weekend
n_per_day = rng.poisson(lam)
cust_signup = pd.to_datetime(customers.signup_date).values
cust_w = rng.gamma(0.8, 1, N_CUST)                                     # some customers buy a lot
o_rows, oid = [], 500001
for d, n in zip(days, n_per_day):
    eligible = np.where(cust_signup <= d.to_datetime64())[0]
    if len(eligible) == 0:
        continue
    w = cust_w[eligible] / cust_w[eligible].sum()
    for c in rng.choice(eligible, n, p=w):
        o_rows.append((f"O{oid}", customers.customer_id[c], d))
        oid += 1
orders = pd.DataFrame(o_rows, columns=["order_id", "customer_id", "order_date"])
n_o = len(orders)
hour_w = np.array([1, .5, .3, .2, .2, .3, .6, 1, 2, 3, 4, 4, 5, 5, 4, 4, 4, 5, 6, 7, 8, 8, 6, 3])
orders["order_time"] = [f"{h:02d}:{mi:02d}" for h, mi in
                        zip(rng.choice(range(24), n_o, p=hour_w / hour_w.sum()), rng.integers(0, 60, n_o))]
orders["device"] = rng.choice(["Android", "iOS", "Desktop"], n_o, p=[.55, .2, .25])
orders["payment_method"] = rng.choice(["UPI", "Card", "COD", "Net Banking", "Wallet"], n_o,
                                      p=[.52, .18, .18, .06, .06])
orders["status"] = rng.choice(["Delivered", "Cancelled", "Returned", "Pending"], n_o, p=[.84, .07, .07, .02])
orders.loc[orders.order_date < "2026-06-20", "status"] = orders.loc[
    orders.order_date < "2026-06-20", "status"].replace("Pending", "Delivered")
orders["discount_pct"] = rng.choice([0, 5, 10, 15, 20], n_o, p=[.45, .2, .2, .1, .05])
orders.loc[orders.order_date.dt.month.isin([10, 11]), "discount_pct"] = rng.choice(
    [10, 15, 20, 25], (orders.order_date.dt.month.isin([10, 11])).sum(), p=[.3, .3, .25, .15])
orders["shipping_fee"] = np.where(rng.random(n_o) < .35, 49, 0)

# ------------------------------------------------------------ order_items
cat_pref = {"Meta Ads": [.25, .3, .15, .15, .05, .1], "Google Ads": [.35, .2, .2, .1, .05, .1],
            "Organic": [.2, .2, .2, .15, .1, .15], "Referral": [.2, .25, .2, .15, .1, .1],
            "Email": [.15, .2, .2, .2, .1, .15]}
cat_names = list(cats)
ch_map = customers.set_index("customer_id").acquisition_channel
it_rows, iid = [], 1
for o, c in zip(orders.order_id, orders.customer_id):
    k = rng.choice([1, 2, 3, 4], p=[.6, .25, .1, .05])
    pc = rng.choice(cat_names, p=cat_pref[ch_map[c]])
    pool = products[products.category == pc]
    for _ in range(k):
        p = pool.iloc[rng.integers(0, len(pool))] if rng.random() < .7 else products.iloc[rng.integers(0, len(products))]
        it_rows.append((iid, o, p.product_id, int(rng.choice([1, 1, 1, 2, 2, 3])), p.unit_price))
        iid += 1
order_items = pd.DataFrame(it_rows, columns=["order_item_id", "order_id", "product_id", "quantity", "unit_price"])

gross = order_items.assign(line=order_items.quantity * order_items.unit_price).groupby("order_id").line.sum()
orders["gross_amount"] = orders.order_id.map(gross).round(2)
orders["net_amount"] = (orders.gross_amount * (1 - orders.discount_pct / 100) + orders.shipping_fee).round(2)
orders["order_date"] = orders.order_date.dt.strftime("%Y-%m-%d")

# -------------------------------------------------------- marketing_spend
ms = []
for d in days:
    for ch, b in [("Meta Ads", 6000), ("Google Ads", 4500), ("Email", 400)]:
        s = b * (1.6 if d.month in (10, 11) else 1) * rng.uniform(.75, 1.25)
        imp = int(s / rng.uniform(.09, .14) * (1 if ch != "Email" else 6))
        clk = int(imp * rng.uniform(.008, .016))
        ms.append((d.strftime("%Y-%m-%d"), ch, round(s, 2), imp, clk))
marketing_spend = pd.DataFrame(ms, columns=["date", "channel", "spend", "impressions", "clicks"])

# ------------------------------------------------------ web_events (funnel)
# Jan–Jun 2026 sessions. A checkout bug hits Android between 2026-05-11 and 2026-05-17.
ev, eid = [], 1
sess_days = pd.date_range("2026-01-01", "2026-06-30", freq="D")
for d in sess_days:
    for s in range(rng.poisson(110)):
        dev = rng.choice(["Android", "iOS", "Desktop"], p=[.58, .17, .25])
        ch = rng.choice(channels, p=[.38, .24, .22, .08, .08])
        sid = f"S{d.strftime('%m%d')}{s:04d}"
        p = [1, .62, .27, .55, .62]                      # step-to-step pass rates
        if dev == "Android" and pd.Timestamp("2026-05-11") <= d <= pd.Timestamp("2026-05-17"):
            p[4] = .18                                    # payment step breaks
        steps = ["page_view", "view_product", "add_to_cart", "begin_checkout", "purchase"]
        for st, pr in zip(steps, p):
            if rng.random() > pr:
                break
            ev.append((eid, sid, d.strftime("%Y-%m-%d"), st, dev, ch)); eid += 1
web_events = pd.DataFrame(ev, columns=["event_id", "session_id", "event_date", "event_type", "device", "channel"])

# ---------------------------------------------------------------- ab_test
n_ab = 10000
var = rng.choice(["A", "B"], n_ab)
conv = np.where(var == "A", rng.random(n_ab) < .100, rng.random(n_ab) < .112).astype(int)
rev = np.where(conv == 1, rng.lognormal(7.0, .55, n_ab).round(2), 0)
ab_test = pd.DataFrame({"user_id": [f"U{700001 + i}" for i in range(n_ab)], "variant": var,
                        "device": rng.choice(["Android", "iOS", "Desktop"], n_ab, p=[.55, .2, .25]),
                        "converted": conv, "revenue": rev})

# -------------------------------------------------------------- employees
emp = [(1, "Kavita Rao", None, "Leadership", "CEO", 420000)]
heads = [("Sanjay Kapoor", "Analytics"), ("Ritu Menon", "Marketing"), ("Deepak Jain", "Operations"),
         ("Nisha Bhat", "Finance")]
eid2 = 2
for n, dpt in heads:
    emp.append((eid2, n, 1, dpt, "Head", int(rng.integers(220000, 260000)))); hid = eid2; eid2 += 1
    for t in range(2):
        emp.append((eid2, f"{rng.choice(first)} {rng.choice(last)}", hid, dpt, "Manager",
                    int(rng.integers(130000, 160000)))); mid = eid2; eid2 += 1
        for _ in range(int(rng.integers(4, 7))):
            emp.append((eid2, f"{rng.choice(first)} {rng.choice(last)}", mid, dpt,
                        rng.choice(["Analyst", "Senior Analyst", "Associate"]),
                        int(rng.integers(45000, 110000)))); eid2 += 1
employees = pd.DataFrame(emp, columns=["emp_id", "emp_name", "manager_id", "department", "title", "monthly_salary"])
employees["manager_id"] = employees.manager_id.astype("Int64")
employees["hire_date"] = [str(pd.Timestamp("2019-01-01") + pd.Timedelta(days=int(x)))[:10]
                          for x in rng.integers(0, 2600, len(employees))]

# ------------------------------------------------------------ monthly targets
months = pd.period_range("2025-01", "2026-06", freq="M")
targets = pd.DataFrame([(str(m), r, int(rng.integers(6, 10) * 1e5 * (1.5 if m.month in (10, 11) else 1)))
                        for m in months for r in ["North", "West", "South", "East"]],
                       columns=["month", "region", "revenue_target"])

# ========================================================== MESSY versions
# customers_messy.csv -> Excel Day 1 / Python Day 15 cleaning practice
m = customers.copy()
def mess_name(s):
    r = rng.random()
    if r < .15: return "  " + s.upper() + " "
    if r < .30: return s.lower().replace(" ", "   ")
    if r < .38: return s + " "                     # non-breaking space (TRIM can't remove it)
    return s
m["full_name"] = m.full_name.map(mess_name)
def mess_phone(p):
    r = rng.random()
    if r < .2: return f"+91-{p[:5]}-{p[5:]}"
    if r < .35: return f"0091 {p}"
    if r < .5: return f"{p[:5]} {p[5:]}"
    if r < .55: return f"(+91) {p}"
    return p
m["phone"] = m.phone.map(mess_phone)
city_var = {"Mumbai": ["mumbai", "Mumbai ", "Bombay", "MUMBAI"], "Bengaluru": ["Bangalore", "bengaluru", "Bengaluru "],
            "Delhi": ["New Delhi", "delhi", "DELHI"], "Chennai": ["Madras", "chennai"], "Kolkata": ["Calcutta", "kolkata"]}
m["city"] = [rng.choice(city_var[c]) if c in city_var and rng.random() < .3 else c for c in m.city]
fmt = lambda d: (d.strftime("%d/%m/%Y") if rng.random() < .25 else d.strftime("%b %d %Y") if rng.random() < .15
                 else d.strftime("%Y-%m-%d"))
m["signup_date"] = [fmt(pd.Timestamp(x)) for x in m.signup_date]
m.loc[rng.random(len(m)) < .03, "email"] = ""
m.loc[rng.random(len(m)) < .10, "email"] = m.email.str.upper()
m.loc[rng.random(len(m)) < .02, "age"] = rng.choice([0, 150, 999])
m = m.drop(columns="region")
dups = m.sample(35, random_state=SEED).copy()
dups["full_name"] = dups.full_name.str.title()
customers_messy = pd.concat([m, dups]).sample(frac=1, random_state=SEED).reset_index(drop=True)

# orders_raw.csv -> SQL / Python dtype + duplicate practice (everything stored as text)
r = orders[["order_id", "customer_id", "order_date", "status", "payment_method", "net_amount"]].copy()
r["net_amount"] = ["₹" + f"{v:,.2f}" if rng.random() < .4 else f"{v}" for v in r.net_amount]
r.loc[rng.random(len(r)) < .01, "status"] = ""
r.loc[rng.random(len(r)) < .02, "payment_method"] = r.payment_method.str.lower()
orders_raw = pd.concat([r, r.sample(60, random_state=1)]).sample(frac=1, random_state=2).reset_index(drop=True)

# ------------------------------------------------------------------ write
tables = dict(customers=customers, products=products, orders=orders, order_items=order_items,
              marketing_spend=marketing_spend, web_events=web_events, ab_test=ab_test,
              employees=employees, targets=targets)
for k, v in tables.items():
    v.to_csv(f"{OUT}/{k}.csv", index=False)
customers_messy.to_csv(f"{OUT}/messy/customers_messy.csv", index=False)
orders_raw.to_csv(f"{OUT}/messy/orders_raw.csv", index=False)

with zipfile.ZipFile("urbancart_data.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk(OUT):
        for f in files:
            z.write(os.path.join(root, f))
for k, v in {**tables, "messy/customers_messy": customers_messy, "messy/orders_raw": orders_raw}.items():
    print(f"{k:28s} {len(v):>7,} rows  {v.shape[1]} cols")
print("Done -> urbancart_data.zip")
