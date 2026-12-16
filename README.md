# SkillScope

Global IT Job Market Analysis, Technical Skill Demand and Career Level Prediction. Academic project by Lili Baghoyan, French University in Armenia (UFAR).

## Run the dashboard

Open `index.html` in Chrome, Edge or Firefox. No Python, server, external libraries, account, or internet connection is required. Choose the notebook example, or paste a job description, and click Analyze. All inference runs locally. The dashboard displays recorded aggregate results, not live listings.

## Repository contents

- `SkillScope.ipynb` — copy of the final Colab notebook, with saved outputs and nonessential cell metadata removed to avoid distributing individual listings. Original Colab remains unchanged.
- `skillscope_model.json` — original exported logistic regression parameters.
- `model.normalized.json` — identical coefficients, intercepts and classes, with regex patterns decoded to match the notebook.
- `index.html` — self-contained dashboard and offline backup, including the normalized trained model.
- `predictor.js` — browser inference function used by the dashboard.
- `verify.py` — compares JavaScript extraction and predictions against Python regex and sklearn inference, using the exported model parameters.

Run tests with Node.js, Python, numpy and scikit-learn (e.g. `python -m pip install numpy scikit-learn`, then `python verify.py`).

## Methodology and limitations

65 binary skill features from technical requirements; multinomial logistic regression scores each of Junior, Middle and Senior via softmax. The notebook compared Logistic Regression, KNN and Decision Tree with 5-fold cross-validation (macro F1); selected LR with C=0.01. Training: 1,078 jobs. Test: 142 Himalayas jobs, 55.6% accuracy and 0.516 macro F1. Test majority-class baseline accuracy is 81/142 (57.0%). Different data sources and class imbalances limit generalization. No prediction is issued for text with no detected technical skills. The dashboard is a demonstration, not a hiring or candidate-screening tool.

The project also uses PCA for visualization (20.94% variance in 2 dimensions) and exploratory K-Means on 65 binary features (4 clusters, 1,522 jobs). Market analyses exclude the seniority-filtered Himalayas sample.

## Data redistribution

Only aggregate statistics and the model parameters are included; no scraping dumps, job descriptions, row-level feature datasets or original notebook outputs are distributed. Live collection can produce different results and should respect each site's current terms, robots rules and rate limits. This is not a claim that raw job listing data is openly licensed.

- Lever: https://github.com/lever/postings-api — public published postings API; no blanket license to redistribute employer text established.
- Python Job Board: https://www.python.org/community/jobs/howto/ — public job board; no explicit blanket redistribution permission for employer text established.
- Jobicy: https://jobicy.com/jobs-rss-feed — permits use with attribution and linking conditions.
- Himalayas: https://github.com/Himalayas-App/remote-jobs-rss-feed — requires attribution and links back to listings; prohibits resubmission to third-party aggregators.

For public distribution, keep raw data private and review each source's latest terms before collecting or sharing listings. The repository copy is output-cleared; the original notebook with results is available in the user's Colab.

## GitHub Pages (optional)

Create a repository named SkillScope. Upload the contents of the source ZIP (not the ZIP itself), then in the repository's Settings → Pages choose Deploy from a branch, main, /(root). The site also works directly from index.html without GitHub Pages.
