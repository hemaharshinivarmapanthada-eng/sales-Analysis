import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# Load Dataset
df = pd.read_csv("sales.csv")

# Display Dataset
print("Initial Dataset:")
print(df.head())

# Data Cleaning
df.dropna(inplace=True)

# Total Revenue
total_revenue = df['total_amount'].sum()
print(f"\nTotal Revenue: {total_revenue}")

# Top Selling Product
top_product = df.groupby('product_name')['quantity'].sum().sort_values(ascending=False)
print("\nTop Selling Products:")
print(top_product)

# NumPy Implementation

# Convert Column into NumPy Array
sales_array = np.array(df['total_amount'])

# Average Sales
average_sales = np.mean(sales_array)
print(f"\nAverage Sales: {average_sales}")

# Maximum Sales
max_sales = np.max(sales_array)
print(f"Maximum Sales: {max_sales}")

# Minimum Sales
min_sales = np.min(sales_array)
print(f"Minimum Sales: {min_sales}")

# Data Visualization

# Monthly Sales Chart
# Ensure sale_date is in datetime format for easier grouping
df['sale_date'] = pd.to_datetime(df['sale_date'])

# Group by date/month and sum the total_amount
monthly_sales = df.groupby(df['sale_date'].dt.to_period('M'))['total_amount'].sum()

# Convert the index to string for plotting to avoid period warnings
monthly_sales.index = monthly_sales.index.astype(str)

monthly_sales.plot(kind='bar', color='skyblue', edgecolor='black')
plt.title("Monthly Sales")
plt.xlabel("Date (Month)")
plt.ylabel("Sales Amount")
plt.xticks(rotation=45)
plt.tight_layout()
plt.savefig("monthly_sales.png")
print("\nMonthly sales chart saved as 'monthly_sales.png'.")
# plt.show() # Commented out to avoid blocking execution, but can be uncommented for interactive use
