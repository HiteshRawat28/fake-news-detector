# Fake News Detector — Next.js Scaffold

A small, deployable Next.js app implementing a stacking-based fake news detector. The UI/behavior is based on a reference file available at `/mnt/data/fake_news_detector.html`.

## How to run locally

1. `npm install`

2. `npm run dev`

3. Open `http://localhost:3000`

## Deploy to Vercel

1. Push repo to GitHub

2. Import repo in Vercel

3. Set framework to Next.js and deploy

## Evaluation and Plots

Run the Python evaluator to compute accuracy, precision, recall, confusion matrix and to generate ROC/PR plots.

1. Install Python dependencies:

   ```bash
   pip install scikit-learn matplotlib numpy
   ```

2. Run:

   ```bash
   python scripts/evaluate.py
   ```

3. Open `public/plots/roc.png` and `public/plots/pr.png` to view curves.

