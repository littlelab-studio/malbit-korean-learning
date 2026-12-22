(() => {
  const $ = (id) => document.getElementById(id);
  let language = localStorage.getItem("malbit-language") || "ko";
  let track = "learner", questions = [], index = 0, score = 0, answered = false, mistakes = [];
  let xp = Number(localStorage.getItem("malbit-xp") || 0);

  const textIds = ["eyebrow","heroTitle","heroSubtitle","pillGame","pillTime","pillGlobal","chooseKicker","chooseTitle","chooseDesc","nativeTag","nativeTitle","nativeDesc","nativeButton","foreignTag","foreignTitle","foreignDesc","foreignButton","dailyKicker","dailyTitle","dailyDesc","xpLabel","backText","footerText"];
  function setText(id, value){ const el=$(id); if(el && value) el.textContent=value; }
  function applyLanguage(){
    const t = window.MALBIT_I18N[language] || window.MALBIT_I18N.en;
    document.documentElement.lang = language;
    textIds.forEach(id => setText(id,t[id]));
    ["nativeList","foreignList"].forEach((id,i)=>{
      const values = i===0 ? t.nativeList : t.foreignList;
      const ul=$(id); ul.innerHTML="";
      values.forEach(v=>{const li=document.createElement("li");li.textContent=v;ul.appendChild(li);});
    });
    $("languageSelect").value=language;
    $("xpValue").textContent = `${xp} XP`;
    $("nextButton").textContent=t.next;
    $("restartButton").textContent=t.restart;
    $("resultTitle").textContent=t.resultTitle;
    if (window.MALBIT_PROGRESS_RENDER) window.MALBIT_PROGRESS_RENDER();
  }
  function dailyQuestions(selected){
    const bank=window.MALBIT_QUESTIONS[selected] || [];
    const key="malbit-daily-quiz-v1";
    const date=new Date();
    const day=[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
    let state={};
    try{state=JSON.parse(localStorage.getItem(key)||"{}");}catch(e){state={};}
    const saved=state[selected];
    if(saved && saved.date===day && Array.isArray(saved.selected)){
      const restored=saved.selected.map(i=>bank[i]).filter(Boolean);
      if(restored.length===Math.min(5,bank.length)) return restored;
    }
    let seen=saved && Array.isArray(saved.seen)?saved.seen.filter(i=>Number.isInteger(i)&&i>=0&&i<bank.length):[];
    let available=bank.map((_,i)=>i).filter(i=>!seen.includes(i));
    if(available.length<Math.min(5,bank.length)){seen=[];available=bank.map((_,i)=>i);}
    for(let i=available.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[available[i],available[j]]=[available[j],available[i]];}
    const selectedIndices=available.slice(0,Math.min(5,bank.length));
    const nextSeen=[...seen,...selectedIndices];
    state[selected]={date,selected:selectedIndices,seen:nextSeen};
    localStorage.setItem(key,JSON.stringify(state));
    return selectedIndices.map(i=>bank[i]);
  }
  function showTrack(selected){
    track=selected; questions=dailyQuestions(track); index=0; score=0; answered=false; mistakes=[];
    $("quizSection").classList.remove("hidden");
    document.querySelector(".tracks").classList.add("hidden");
    document.querySelector(".welcome").classList.add("hidden");
    document.querySelector(".daily-panel").classList.add("hidden");
    $("progressPanel").classList.add("hidden");
    $("resultPanel").classList.add("hidden");
    $("questionText").classList.remove("hidden");
    $("answerList").classList.remove("hidden");
    $("feedback").classList.remove("hidden");
    $("nextButton").classList.add("hidden");
    renderQuestion();
    window.scrollTo({top:$("quizSection").offsetTop-12,behavior:"smooth"});
  }
  function renderQuestion(){
    const t=window.MALBIT_I18N[language]||window.MALBIT_I18N.en;
    const item=questions[index];
    $("quizMeta").textContent=track==="native"?t.nativeQuiz:t.learnerQuiz;
    $("quizProgress").textContent=`${index+1} / ${questions.length}`;
    $("questionText").textContent=(track==="learner" && item.qByLang && item.qByLang[language]) || item.q;
    $("answerList").innerHTML="";
    $("feedback").textContent=t.chooseAnswer;
    $("nextButton").classList.add("hidden");
    answered=false;
    const answers=(track==="learner" && item.aByLang && item.aByLang[language]) || item.a;
    answers.forEach((answer,i)=>{
      const button=document.createElement("button");
      button.className="answer-option";button.textContent=`${i+1}. ${answer}`;
      button.addEventListener("click",()=>chooseAnswer(i));
      $("answerList").appendChild(button);
    });
  }
  function chooseAnswer(choice){
    if(answered)return; answered=true;
    const t=window.MALBIT_I18N[language]||window.MALBIT_I18N.en;
    const item=questions[index], correct=choice===item.correct;
    if(correct){score++;xp+=10;localStorage.setItem("malbit-xp",String(xp));localStorage.setItem("malbit-last-score",String(score));}else{mistakes.push({item,choice});}
    [...$("answerList").children].forEach((b,i)=>{
      b.disabled=true;
      if(i===item.correct)b.classList.add("correct");
      else if(i===choice)b.classList.add("wrong");
    });
    $("xpValue").textContent=`${xp} XP`;
    const explanation=(track==="learner" && item.whyByLang && item.whyByLang[language]) || item.why;
    $("feedback").textContent=(correct?t.correct:t.wrong)+" "+t.explain+explanation;
    $("nextButton").classList.remove("hidden");
    $("nextButton").textContent=index===questions.length-1?t.resultTitle:t.next;
  }
  function nextQuestion(){
    if(!answered)return;
    if(index<questions.length-1){index++;renderQuestion();}
    else showResult();
  }
  function renderMistakes(){
    const box=$("resultReview");
    box.innerHTML="";
    if(!mistakes.length){box.classList.add("hidden");return;}
    box.classList.remove("hidden");
    const labels=({ko:{title:"틀린 문제 다시 보기",mine:"내가 고른 답",answer:"정답"},en:{title:"Review your mistakes",mine:"Your answer",answer:"Correct answer"},ja:{title:"間違えた問題を復習",mine:"あなたの答え",answer:"正解"},es:{title:"Repasa tus errores",mine:"Tu respuesta",answer:"Respuesta correcta"},pt:{title:"Revise seus erros",mine:"Sua resposta",answer:"Resposta correta"}})[language] || {title:"Review your mistakes",mine:"Your answer",answer:"Correct answer"};
    const heading=document.createElement("h3"); heading.className="review-heading"; heading.textContent=labels.title; box.appendChild(heading);
    mistakes.forEach((entry,i)=>{
      const item=entry.item, answers=(track==="learner" && item.aByLang && item.aByLang[language]) || item.a;
      const card=document.createElement("article"); card.className="review-item";
      const q=document.createElement("p"); q.className="review-question"; q.textContent=(i+1)+". "+((track==="learner" && item.qByLang && item.qByLang[language]) || item.q);
      const mine=document.createElement("p"); mine.className="review-wrong"; mine.textContent=labels.mine+": "+answers[entry.choice];
      const right=document.createElement("p"); right.className="review-correct"; right.textContent=labels.answer+": "+answers[item.correct];
      card.append(q,mine,right); box.appendChild(card);
    });
  }

  function showResult(){
    const t=window.MALBIT_I18N[language]||window.MALBIT_I18N.en;
    $("questionText").classList.add("hidden");$("answerList").classList.add("hidden");
    $("feedback").classList.add("hidden");$("nextButton").classList.add("hidden");
    $("resultPanel").classList.remove("hidden");
    $("resultText").textContent=t.resultText.replace("{score}",score).replace("{total}",questions.length);
    renderMistakes();
    if (window.MALBIT_PROGRESS_MARK_COMPLETE) window.MALBIT_PROGRESS_MARK_COMPLETE(track);
  }
  function goHome(){
    $("quizSection").classList.add("hidden");
    document.querySelector(".tracks").classList.remove("hidden");
    document.querySelector(".welcome").classList.remove("hidden");
    document.querySelector(".daily-panel").classList.remove("hidden");
    $("progressPanel").classList.remove("hidden");
    window.scrollTo({top:0,behavior:"smooth"});
  }
  $("languageSelect").addEventListener("change",e=>{
    language=e.target.value;localStorage.setItem("malbit-language",language);applyLanguage();
  });
  document.querySelectorAll("[data-track]").forEach(button=>button.addEventListener("click",()=>showTrack(button.dataset.track)));
  $("nextButton").addEventListener("click",nextQuestion);
  $("backButton").addEventListener("click",goHome);
  $("restartButton").addEventListener("click",()=>showTrack(track));
  applyLanguage();
})();
