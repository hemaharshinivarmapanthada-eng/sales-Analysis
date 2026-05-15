import pandas as pd
import numpy as np
import json

df = pd.read_csv("sales.csv")
df.dropna(inplace=True)

# Summary
total_revenue = float(df['total_amount'].sum())
average_sales = float(df['total_amount'].mean())
top_product_series = df.groupby('product_name')['quantity'].sum().sort_values(ascending=False)
top_product = top_product_series.index[0] if not top_product_series.empty else "N/A"

summary = {
    "total_revenue": total_revenue,
    "average_sales": average_sales,
    "top_product": top_product
}

# Monthly Sales
df['sale_date'] = pd.to_datetime(df['sale_date'])
monthly = df.groupby(df['sale_date'].dt.to_period('M'))['total_amount'].sum()
monthly_sales = {
    "labels": [str(period) for period in monthly.index],
    "data": [float(val) for val in monthly.values]
}

# Top Products
top_products_df = df.groupby('product_name')['quantity'].sum().sort_values(ascending=False)
top_products = {
    "labels": top_products_df.index.tolist(),
    "data": [int(x) for x in top_products_df.values.tolist()]
}

# Region Sales
region_sales_df = df.groupby('region')['total_amount'].sum()
region_sales = {
    "labels": region_sales_df.index.tolist(),
    "data": [float(x) for x in region_sales_df.values.tolist()]
}

# Category Sales
category_sales_df = df.groupby('category')['total_amount'].sum()
category_sales = {
    "labels": category_sales_df.index.tolist(),
    "data": [float(x) for x in category_sales_df.values.tolist()]
}

# Products List
products_summary = df.groupby(['product_name', 'category']).agg({
    'quantity': 'sum',
    'total_amount': 'sum'
}).reset_index()
products_summary = products_summary.sort_values(by='total_amount', ascending=False)
products_list = products_summary.to_dict(orient='records')

final_data = {
    "summary": summary,
    "monthly_sales": monthly_sales,
    "top_products": top_products,
    "region_sales": region_sales,
    "category_sales": category_sales,
    "products_list": products_list
}

with open("data.json", "w") as f:
    json.dump(final_data, f, indent=4)

print("data.json generated successfully.")
