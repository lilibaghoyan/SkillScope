
// Browser inference for the exported scikit-learn multinomial Logistic Regression model.
const expectedSkills = {"Python": "\\bpython\\b", "Java": "\\bjava\\b", "JavaScript": "\\bjavascript\\b|\\bjava script\\b", "TypeScript": "\\btypescript\\b", "C++": "(?<!\\w)c\\+\\+(?!\\+)", "C#": "(?<!\\w)c#(?!\\w)|\\bc sharp\\b", "Go": "\\bgolang\\b|\\bgo programming\\b|\\bgo language\\b", "Rust": "\\brust\\b", "PHP": "\\bphp\\b", "Ruby": "\\bruby\\b", "Kotlin": "\\bkotlin\\b", "Swift": "\\bswift programming\\b|\\bswiftui\\b|\\bswift\\b(?=\\s+(?:and objective-c|developer|development|language))", "Scala": "\\bscala\\b", "SQL": "\\bsql\\b", "HTML": "\\bhtml5?\\b", "CSS": "\\bcss3?\\b", "React": "\\breact(?:js|\\.js| native)?\\b", "Angular": "\\bangular(?:js)?\\b", "Vue": "\\bvue(?:\\.js|js)?\\b", "Node.js": "\\bnode\\.js\\b|\\bnodejs\\b", "Django": "\\bdjango\\b", "Flask": "\\bflask\\b", "FastAPI": "\\bfastapi\\b", "Spring": "\\bspring boot\\b|\\bspring framework\\b", "Laravel": "\\blaravel\\b", ".NET": "(?<!\\w)\\.net\\b|\\bdotnet\\b|\\basp\\.net\\b", "PostgreSQL": "\\bpostgres(?:ql)?\\b", "MySQL": "\\bmysql\\b", "MongoDB": "\\bmongodb\\b", "Redis": "\\bredis\\b", "Elasticsearch": "\\belasticsearch\\b", "Snowflake": "\\bsnowflake\\b", "Spark": "\\bapache spark\\b|\\bpyspark\\b", "Kafka": "\\bkafka\\b", "Airflow": "\\bairflow\\b", "Git": "\\bgit\\b", "GitHub": "\\bgithub\\b", "GitLab": "\\bgitlab\\b", "Linux": "\\blinux\\b", "Docker": "\\bdocker\\b", "Kubernetes": "\\bkubernetes\\b|\\bk8s\\b", "AWS": "\\baws\\b|\\bamazon web services\\b", "Azure": "\\bazure\\b", "GCP": "\\bgcp\\b|\\bgoogle cloud\\b", "Terraform": "\\bterraform\\b", "Ansible": "\\bansible\\b", "Jenkins": "\\bjenkins\\b", "CI/CD": "\\bci\\s*[/\u2013-]\\s*cd\\b|continuous integration|continuous delivery|continuous deployment", "REST API": "\\brest(?:ful)?\\s+apis?\\b|\\brestful\\b", "GraphQL": "\\bgraphql\\b", "Machine Learning": "\\bmachine learning\\b", "Deep Learning": "\\bdeep learning\\b", "NLP": "\\bnlp\\b|\\bnatural language processing\\b", "Computer Vision": "\\bcomputer vision\\b", "TensorFlow": "\\btensorflow\\b", "PyTorch": "\\bpytorch\\b", "Scikit-learn": "\\bscikit[- ]learn\\b|\\bsklearn\\b", "Pandas": "\\bpandas\\b", "NumPy": "\\bnumpy\\b", "Selenium": "\\bselenium\\b", "Pytest": "\\bpytest\\b", "Power BI": "\\bpower\\s*bi\\b", "Tableau": "\\btableau\\b", "Microservices": "\\bmicroservices?\\b", "System Design": "\\bsystem design\\b|\\bsystems design\\b"};
const SkillScopeModel = {
  validate(data) {
    if (!data || typeof data.skills !== "object" || !data.skills) throw Error("The file must include skill patterns.");
    const names = Object.keys(data.skills);
    if (names.length !== 65 || names.some((name,i) => name !== Object.keys(expectedSkills)[i] || data.skills[name] !== expectedSkills[name])) throw Error("Expected the 65 original SkillScope skill patterns.");
    if (!Array.isArray(data.classes) || data.classes.length !== 3 || ['Junior','Middle','Senior'].some(c => !data.classes.includes(c))) throw Error("Expected Junior, Middle and Senior classes.");
    if (!Array.isArray(data.coef) || data.coef.length !== 3 || data.coef.some(row => !Array.isArray(row) || row.length !== names.length || row.some(v => !Number.isFinite(v)))) throw Error("Invalid coefficient dimensions.");
    if (!Array.isArray(data.intercept) || data.intercept.length !== 3 || data.intercept.some(v => !Number.isFinite(v))) throw Error("Invalid intercepts.");
    // Compile patterns only after validation. Python's Unicode word boundaries are mirrored here.
    names.forEach(name => this.pattern(data.skills[name]));
    return data;
  },
  pattern(source) {
    const word = "[\\p{L}\\p{N}_]";
    const boundary = "(?:(?<=" + word + ")(?!" + word + ")|(?<!" + word + ")(?=" + word + "))";
    return new RegExp(source.replace(/\\b/g, boundary).replace(/\\w/g, word), "iu");
  },
  predict(data, description) {
    const names=Object.keys(data.skills);
    const features=names.map(name => Number(this.pattern(data.skills[name]).test(description)));
    const detected=names.filter((_, i)=>features[i]===1);
    if (!detected.length) return {detected, scores:[], level:null};
    const logits=data.coef.map((row,i)=>row.reduce((sum,value,j)=>sum+value*features[j],data.intercept[i]));
    const max=Math.max(...logits);
    const exp=logits.map(n=>Math.exp(n-max));
    const total=exp.reduce((a,b)=>a+b,0);
    const scores=data.classes.map((level,i)=>({level,probability:exp[i]/total}));
    const level=scores.reduce((a,b)=>b.probability>a.probability?b:a);
    return {detected,scores,level};
  }
};
if(typeof module !== "undefined") module.exports = SkillScopeModel;

