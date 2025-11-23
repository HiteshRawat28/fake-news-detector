# scripts/evaluate.py
import json
import re
from sklearn.metrics import accuracy_score, precision_score, recall_score, confusion_matrix, roc_curve, auc, precision_recall_curve
import matplotlib.pyplot as plt
import numpy as np
from pathlib import Path

# heuristics re-implementation (keep in sync with lib/*.ts)
FAKE_KEYWORDS = ['shocking','unbelievable','secret','exposed','hoax','conspiracy','mainstream media','must read','deep state']
REAL_KEYWORDS = ['according to','reportedly','sources say','a study published','officials said','researchers found','confirmed','in a statement','associated press','reuters']
EMOTIONAL_WORDS = ['outrage','disaster','scandal','miracle','lies','corruption','shame','freedom','attack','powerless']

def stylistic_score(text):
    sentences = [s for s in re.split(r'[.!?]', text) if len(s.strip())>5]
    words = [w for w in text.split() if w.strip()]
    if len(words)<20:
        return 0.5
    avg_len = len(words)/(len(sentences) or 1)
    score=0.0
    if avg_len<12: score+=1.0
    if avg_len>25: score-=0.5
    uppercase = sum(1 for w in words if len(w)>3 and w.isupper())
    if uppercase/len(words)>0.05: score+=1.0
    exclam = text.count('!')
    if exclam/(len(sentences) or 1)>0.5: score+=0.5
    # Normalize to [0,1] approx via sigmoid-like mapping
    return 1/(1+np.exp(-score))

def keyword_score(text):
    t = text.lower()
    fake = sum(int(k in t) for k in FAKE_KEYWORDS)
    real = sum(int(k in t) for k in REAL_KEYWORDS)
    # score towards fake: (fake - real) scaled -> map to [0,1]
    diff = fake - real
    return 1/(1+np.exp(-diff))

def emotion_score(text):
    t=text.lower()
    words=t.split()
    if len(words)<20:
        return 0.5
    emotional = sum(int(w in t) for w in EMOTIONAL_WORDS)
    ratio = emotional/len(words)
    return min(1.0, ratio*10)

def combined_score(s, k, e):
    # simple average of three scores
    return (s+k+e)/3.0

def predict_label(score):
    return 'Fake' if score>0.6 else 'Real'

def main():
    data_path = Path('data/sample.jsonl')
    texts=[]
    labels=[]
    scores=[]
    with data_path.open() as f:
        for line in f:
            obj=json.loads(line)
            texts.append(obj['text'])
            labels.append(1 if obj['label']=='Fake' else 0)
    
    for t in texts:
        s=stylistic_score(t)
        k=keyword_score(t)
        e=emotion_score(t)
        sc=combined_score(s,k,e)
        scores.append(sc)
    
    preds = [1 if sc>0.6 else 0 for sc in scores]
    
    print('Accuracy:', accuracy_score(labels, preds))
    print('Precision (Fake):', precision_score(labels, preds))
    print('Recall (Fake):', recall_score(labels, preds))
    print('Confusion matrix:\n', confusion_matrix(labels, preds))
    
    # ROC
    fpr, tpr, _ = roc_curve(labels, scores)
    roc_auc = auc(fpr, tpr)
    plt.figure()
    plt.plot(fpr, tpr, label=f'ROC (AUC = {roc_auc:.2f})')
    plt.plot([0,1],[0,1],'k--')
    plt.xlabel('False Positive Rate')
    plt.ylabel('True Positive Rate')
    plt.title('ROC Curve')
    plt.legend()
    Path('public/plots').mkdir(parents=True, exist_ok=True)
    plt.savefig('public/plots/roc.png')
    
    # Precision-Recall
    precision, recall, _ = precision_recall_curve(labels, scores)
    pr_auc = auc(recall, precision)
    plt.figure()
    plt.plot(recall, precision, label=f'PR (AUC = {pr_auc:.2f})')
    plt.xlabel('Recall')
    plt.ylabel('Precision')
    plt.title('Precision-Recall Curve')
    plt.legend()
    plt.savefig('public/plots/pr.png')
    
    print('Saved plots to public/plots/')

if __name__=='__main__':
    main()

