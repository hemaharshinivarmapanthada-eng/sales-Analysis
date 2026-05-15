from flask import Flask, jsonify, render_template
import pandas as pd
import numpy as np
import os

app = Flask(__name__)

def load_data():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    csv_path = os.path.join(base_dir, "sales.csv")
    df = pd.read_csv(csv_path)
    df.dropna(inplace=True)
    return df

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/summary')
def summary():
    df = load_data()
    total_revenue = float(df['total_amount'].sum())
    
    sales_array = np.array(df['total_amount'])
    average_sales = float(np.mean(sales_array))
    max_sales = float(np.max(sales_array))
    min_sales = float(np.min(sales_array))
    
    top_product_series = df.groupby('product_name')['quantity'].sum().sort_values(ascending=False)
    top_product = top_product_series.index[0] if not top_product_series.empty else "N/A"
    
    return jsonify({
        "total_revenue": total_revenue,
        "average_sales": average_sales,
        "max_sales": max_sales,
        "min_sales": min_sales,
        "top_product": top_product
    })

@app.route('/api/monthly_sales')
def monthly_sales():
    df = load_data()
    df['sale_date'] = pd.to_datetime(df['sale_date'])
    monthly = df.groupby(df['sale_date'].dt.to_period('M'))['total_amount'].sum()
    
    labels = [str(period) for period in monthly.index]
    data = [float(val) for val in monthly.values]
    
    return jsonify({
        "labels": labels,
        "data": data
    })

@app.route('/api/top_products')
def top_products():
    df = load_data()
    top_products = df.groupby('product_name')['quantity'].sum().sort_values(ascending=False)
    
    return jsonify({
        "labels": top_products.index.tolist(),
        "data": [int(x) for x in top_products.values.tolist()]
    })

@app.route('/api/region_sales')
def region_sales():
    df = load_data()
    region_sales = df.groupby('region')['total_amount'].sum()
    
    return jsonify({
        "labels": region_sales.index.tolist(),
        "data": [float(x) for x in region_sales.values.tolist()]
    })

@app.route('/api/category_sales')
def category_sales():
    df = load_data()
    category_sales = df.groupby('category')['total_amount'].sum()
    
    return jsonify({
        "labels": category_sales.index.tolist(),
        "data": [float(x) for x in category_sales.values.tolist()]
    })

@app.route('/api/products_list')
def products_list():
    df = load_data()
    products_summary = df.groupby(['product_name', 'category']).agg({
        'quantity': 'sum',
        'total_amount': 'sum'
    }).reset_index()
    products_summary = products_summary.sort_values(by='total_amount', ascending=False)
    return jsonify(products_summary.to_dict(orient='records'))

if __name__ == '__main__':
    app.run(debug=True, port=5000)
