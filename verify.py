"""Compare the browser implementation against the exported parameter matrix in sklearn."""
import json, re, subprocess, random, pathlib
import numpy as np
from sklearn.linear_model import LogisticRegression
root=pathlib.Path(__file__).resolve().parent
m=json.loads((root/'model.normalized.json').read_text())
original=json.loads((root/'skillscope_model.json').read_text())
assert m['coef']==original['coef'] and m['intercept']==original['intercept'] and m['classes']==original['classes']
assert all(v.replace('\\\\','\\')==m['skills'][k] for k,v in original['skills'].items())
words=list(m['skills'])
words[words.index('Go')]='Golang';words[words.index('Swift')]='Swift programming';words[words.index('Spark')]='Apache Spark';words[words.index('Spring')]='Spring Boot'
cases=words+[w.upper() for w in words]+['Python, SQL, Git, Docker','JavaScript not JavaScripted','Java and JavaScript','C++ C# .NET','pythonista SQLAlchemy github GitLab','No relevant experience','Pythoné éPython Python_ Python','AWS CI – CD RESTful APIs','K8s Postgres nodejs','CI/CD C++17 React.js']
rng=random.Random(42)
cases += [', '.join(rng.sample(words,rng.randint(1,30))) for _ in range(500)]
js="""const fs=require('fs'),p=require('./predictor.js'),m=require('./model.normalized.json');p.validate(m);process.stdout.write(JSON.stringify(JSON.parse(fs.readFileSync(0,'utf8')).map(s=>p.predict(m,s))));"""
results=json.loads(subprocess.run(['node','-e',js],cwd=root,input=json.dumps(cases),text=True,check=True,capture_output=True).stdout)
lr=LogisticRegression()
lr.classes_=np.array(m['classes']);lr.coef_=np.array(m['coef']);lr.intercept_=np.array(m['intercept']);lr.n_features_in_=len(words)
maxdelta=0
for text,result in zip(cases,results):
 detected=[k for k,v in m['skills'].items() if re.search(v,text,re.I)]
 assert result['detected']==detected,(text,result['detected'],detected)
 if not detected:
  assert result['level'] is None
  continue
 x=np.array([[int(k in detected) for k in m['skills']]])
 scores=lr.predict_proba(x)[0]
 diff=max(abs(a['probability']-b) for a,b in zip(result['scores'],scores))
 maxdelta=max(maxdelta,diff)
 assert diff<1e-12 and result['level']['level']==lr.predict(x)[0]
assert results[130]['level']['level']=='Junior'
print(f'PASS: {len(cases)} descriptions; detected skills and class predictions match; max probability error {maxdelta:.2e}.')
