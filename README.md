<img src="./assets/portfolio-banner.svg" width="960" alt="Raj Halwai | Data Science Portfolio: machine learning, forecasting, and business intelligence">

**M.Sc. Data Science at NMIMS, Mumbai** · Open to **Data Science and Analytics internships**

I build models, compare them against simple baselines, and use dashboards to explain what the results can and cannot support.

[**Featured case study**](#01-customer-churn-prediction) · [**Project index**](#02-project-index) · [**LinkedIn**](https://www.linkedin.com/in/raj-halwai05/)

## 01. Customer Churn Prediction

**Question:** Can a model rank likely churners better than a no-skill baseline on the IBM Telco sample?

<img src="./assets/churn-model-comparison.svg" width="780" alt="Average precision on a 1,402-customer holdout: Logistic Regression 64.3%, XGBoost 59.0%, Random Forest 57.7%, no-skill baseline 26.5%.">

- **Evaluation:** Compared three classifiers on the same stratified 80/20 split. Encoders and scaling were fitted on training data only; customer IDs and target-derived fields were excluded from model inputs.
- **Result:** Logistic Regression led at **64.3% average precision** versus **26.5%** for the no-skill baseline. At a 0.50 cutoff, it identified **201 of 371** churners on the test set. That cutoff is illustrative; these are internal holdout results, not production validation.
- **Deliverables:** A reproducible notebook, precision–recall curves, a confusion matrix, and an export for the Power BI dashboard.

[**Open the verified notebook →**](https://github.com/Raj-Halwai/Customer-Churn-Prediction-System/blob/b8bb6d2fc40ce82b6a97ee63244b302db9007990/Customer_Churn_Prediction_Full_Updated.ipynb) · [Project repository](https://github.com/Raj-Halwai/Customer-Churn-Prediction-System)

## 02. Project index

### Retail Sales Forecasting
Benchmarked ARIMA against a moving average and linear regression. **ARIMA: 28.12% MAPE**, versus **31.31%** and **35.52%** for the respective baselines. Built a Power BI view for sales, inventory, and restock signals.  
[Project walkthrough and dashboard →](https://www.linkedin.com/posts/raj-halwai05_retail-sales-forecasting-activity-7487383779121147905-or0_)

### Google Play Store Analytics · NullClass Internship
Built six Plotly analyses covering app metrics, reviews, and trends. Within a filtered comparison of three paid-app categories, Personalization had the highest average recorded installs (**670,000**). The notebook includes the filters and saved output.  
[Repository →](https://github.com/Raj-Halwai/Google-PlayStore-Analytics) · [Analysis notebook](https://github.com/Raj-Halwai/Google-PlayStore-Analytics/blob/main/Google-Playstore-Analytics.ipynb)

### 100 Days of ML
An ongoing collection of hands-on ML experiments and project notebooks.  
[Browse experiments →](https://github.com/Raj-Halwai/100-Days-Of-ML)

## 03. Toolkit

| Work | Tools |
| :--- | :--- |
| Data analysis | Python, SQL, pandas, NumPy |
| Modeling and evaluation | scikit-learn, XGBoost, ARIMA |
| Dashboards and visualization | Power BI, Tableau, Plotly, Matplotlib |
| Reproducible notebooks | Jupyter, Google Colab, Git |

[Connect on LinkedIn ↗](https://www.linkedin.com/in/raj-halwai05/)
