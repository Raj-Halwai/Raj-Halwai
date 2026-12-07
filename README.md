<img src="./assets/portfolio-banner.svg" width="960" alt="Raj Halwai, data science portfolio. Applied machine learning, forecasting, and business intelligence.">

**M.Sc. Data Science, NMIMS · Mumbai** · Open to Data Science and Analytics internships

I work on prediction problems where a result needs to be both **measurable** and **useful**. My projects pair a testable model with a dashboard or notebook someone else can inspect.

[**Flagship project**](#flagship--customer-churn) · [**Selected work**](#selected-work) · [**LinkedIn**](https://www.linkedin.com/in/raj-halwai05/)

---

## Flagship · Customer Churn

**Can we rank customers at risk of leaving, without using churn information as a model input?** I compared Logistic Regression, Random Forest, and XGBoost against a no-skill baseline on the IBM Telco sample.

[![Power BI executive dashboard for the churn project](https://raw.githubusercontent.com/Raj-Halwai/Customer-Churn-Prediction-System/main/screenshots/page1.png)](https://github.com/Raj-Halwai/Customer-Churn-Prediction-System/blob/main/screenshots/Customer%20Churn%20Analytics%20Dashboard.pdf)

[**Verified notebook ↗**](https://github.com/Raj-Halwai/Customer-Churn-Prediction-System/blob/main/Customer_Churn_Prediction_Full_Updated.ipynb) · [**4-page dashboard ↗**](https://github.com/Raj-Halwai/Customer-Churn-Prediction-System/blob/main/screenshots/Customer%20Churn%20Analytics%20Dashboard.pdf) · [Project repository](https://github.com/Raj-Halwai/Customer-Churn-Prediction-System)

| Validation | Top result | What the cutoff missed |
| :--- | :--- | :--- |
| **1,402** held-out customers | **64.3%** average precision, vs. **26.5%** no-skill | **170 of 371** churn cases at a 0.50 cutoff |

<details>
<summary><strong>Technical notes and model comparison</strong></summary>

<br>

<img src="./assets/churn-model-comparison.svg" width="780" alt="Average precision: Logistic Regression 64.3%, XGBoost 59.0%, Random Forest 57.7%, no-skill baseline 26.5%.">

- **Split:** Stratified 80/20 split. Scaling and one-hot encoding were fitted on training rows only. Customer IDs and target-derived columns were excluded from the inputs.
- **Metric:** Average precision measures how well the model ranks the positive class. It is not accuracy; the no-skill average precision equals the churn rate in the holdout.
- **Decision:** Treat 0.50 as an illustration, not a rollout threshold. Pick an operating threshold on separate validation data using outreach costs and capacity. This is an internal holdout, not external validation.

</details>

## Selected work

| Project | What it demonstrates | Inspect the work |
| :--- | :--- | :--- |
| **Retail Sales Forecasting** | ARIMA achieved **28.12% MAPE**, compared with **31.31%** for moving average and **35.52%** for linear regression. Power BI views cover sales, inventory, and restock signals. | [Dashboard PDF](https://github.com/Raj-Halwai/100-Days-Of-ML/blob/main/Retail%20Sales%20Forecasting%20%26%20Demand%20Prediction%20System%20using%20Time%20Series%20Forecasting/Retail_Sales_Forecasting.pdf) · [GitHub project](https://github.com/Raj-Halwai/100-Days-Of-ML/tree/main/Retail%20Sales%20Forecasting%20%26%20Demand%20Prediction%20System%20using%20Time%20Series%20Forecasting) |
| **Google Play Store Analytics** · NullClass | Built six Plotly analyses. Across three filtered paid-app categories, Personalization led at **670,000 average recorded installs**. | [Notebook and saved results](https://github.com/Raj-Halwai/Google-PlayStore-Analytics/blob/main/Google-Playstore-Analytics.ipynb) · [Repository](https://github.com/Raj-Halwai/Google-PlayStore-Analytics) |
| **ActivationLab** | Implemented activation functions and derivatives in NumPy, then visualized vanishing gradients, dead ReLUs, and softmax stability. | [Source and run instructions](https://github.com/Raj-Halwai/100-Days-Of-ML/tree/main/02_ActivationLab) |

<details>
<summary><strong>Preview the Google Play Store dashboard</strong></summary>

<br>

[![Dashboard from the Google Play Store Analytics project](https://raw.githubusercontent.com/Raj-Halwai/Google-PlayStore-Analytics/main/Screenshots/Dashboard%20img%201.png)](https://github.com/Raj-Halwai/Google-PlayStore-Analytics)

</details>

---

**Tools used in these projects:** Python · pandas · NumPy · scikit-learn · XGBoost · ARIMA · Power BI · Plotly  
[More ML experiments](https://github.com/Raj-Halwai/100-Days-Of-ML) · [Connect on LinkedIn](https://www.linkedin.com/in/raj-halwai05/)
