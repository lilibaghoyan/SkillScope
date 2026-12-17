# SkillScope

Machine learning project by Lili Baghoyan (UFAR): global IT job market analysis, technical skill demand, and career-level prediction.

## Dashboard

Open [SkillScope](https://lilibaghoyan.github.io/SkillScope/) or download and open `index.html` in a browser (no internet required).

## Files

- `SkillScope.ipynb` — final Colab notebook, with outputs stripped for data redistribution safety.
- `index.html` — standalone dashboard with local prediction.
- `decision_tree_model.json` — exported Decision Tree from the notebook.
- `skillscope_model.json`, `model.normalized.json`, `predictor.js`, `verify.py` — original logistic regression model and verification tools, retained for reproducibility.

## Machine learning

We compare Logistic Regression, KNN, and Decision Tree using company-grouped 5-fold cross-validation (Macro F1). The 73 classification features comprise 65 binary skill indicators, skill count, numeric years mentioned, presence of years, and five responsibility indicators. The selected Decision Tree (max depth 5, balanced class weights) reached 67.6% accuracy and 0.644 Macro F1 on 142 held-out Himalayas jobs, compared with 55.6% accuracy and 0.516 Macro F1 for the former skill-only Logistic Regression. The reused test set makes this an exploratory comparison; 75% was not achieved. The dashboard abstains when no supported IT skills are detected. The years and responsibility indicators are approximate, not verified job requirements. The tool is for educational demonstration, not hiring decisions.

Market EDA and K-Means still use the original 65 technical skills. PCA is used for visualization only.

## Data permissions

No raw job postings, row-level datasets or notebook outputs are published. Only code, model parameters and aggregate results are included. Sources: [Lever](https://github.com/lever/postings-api), [Python Job Board](https://www.python.org/jobs/), [Jobicy](https://jobicy.com/jobs-rss-feed), and [Himalayas](https://himalayas.app/api). Collect data only in accordance with applicable terms, rate limits and robots rules. No blanket permission to redistribute employer text has been established.

The notebook can be run privately in Colab. Newly scraped job listings may yield different model results.
