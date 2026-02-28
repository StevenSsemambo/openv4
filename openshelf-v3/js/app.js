// Open Shelf v3 — Main Application Engine
const App = (() => {
  // ==================== STATE ====================
  let state = {
    currentPage: 'Home',
    currentSubject: null,
    currentTopic: null,
    currentTopicIndex: 0,
    currentUnit: null,
    explainLevel: 'standard',
    quiz: { active:false, questions:[], currentIndex:0, answers:[], timer:null, timeLeft:30, subject:null, mode:null, startTime:null },
    dailyChallengeAnswered: false,
    dailyChallengeIndex: 0,
    searchOpen: false,
    currentSubjectTab: 'notes',
    textSizeLevel: 1, // 0=small, 1=medium, 2=large
    pomodoroInterval: null,
    ppTimerInterval: null
  };

  // ==================== STORAGE ====================
  const S = {
    save(k,v){ try{ localStorage.setItem('os3_'+k, JSON.stringify(v)); }catch(e){} },
    load(k,def=null){ try{ const v=localStorage.getItem('os3_'+k); return v?JSON.parse(v):def; }catch(e){ return def; } },
    del(k){ try{ localStorage.removeItem('os3_'+k); }catch(e){} }
  };

  // ==================== USER DATA ====================
  let ud = {
    name:'', curriculum:'uganda_uce', year:'s4', school:'', examDate:null,
    streak:0, lastStudyDate:null, points:0, level:1,
    topicsCompleted:[], quizzesDone:0, quizScores:[], badgesEarned:[],
    subjectProgress:{}, spacedRepetition:{}, missions:{},
    dailyChallengeDate:null, dailyChallengeIdx:0,
    notes:[], reminders:[], bookmarks:[], studyGroups:[],
    qaAnswered:0, weeklyXP:0, totalStudyMinutes:0,
    sharedMaterials:[], duels:[]
  };

  function loadUD(){ const s=S.load('userData'); if(s){ ud={...ud,...s}; return true; } return false; }
  function saveUD(){ S.save('userData', ud); }

  function updateStreak(){
    const today=new Date().toDateString();
    if(ud.lastStudyDate===today) return;
    const yesterday=new Date(Date.now()-86400000).toDateString();
    ud.streak = ud.lastStudyDate===yesterday ? ud.streak+1 : 1;
    ud.lastStudyDate=today;
    saveUD();
  }

  function addXP(pts, label=''){
    ud.points+=pts; ud.weeklyXP+=pts;
    ud.level=getLevelFromXP(ud.points);
    saveUD();
    showToast(label?`+${pts} XP — ${label}`:`+${pts} XP! ⚡`);
    document.getElementById('xpCount').textContent=ud.points;
    checkBadges();
  }

  function getLevelFromXP(xp){
    const thresholds=[0,500,1200,2200,3500,5000,7000,9500,12500,16000,20000];
    for(let i=thresholds.length-1;i>=0;i--){ if(xp>=thresholds[i]) return i+1; }
    return 1;
  }

  const LEVEL_TITLES=['','Curious Learner','Dedicated Student','Knowledge Seeker','Rising Scholar','Quiz Champion','Subject Expert','Academic Star','Campus Legend','Top Scholar','Academic Genius'];

  function getSubjectProgress(subjectId){
    const sub=CONTENT.subjects.find(s=>s.id===subjectId);
    if(!sub||!sub.units.length) return 0;
    let total=0,done=0;
    sub.units.forEach(u=>u.topics.forEach(t=>{ total++; if(ud.topicsCompleted.includes(t.id)) done++; }));
    return total?Math.round((done/total)*100):0;
  }

  function getAllTopics(){
    const topics=[];
    CONTENT.subjects.forEach(s=>s.units.forEach(u=>u.topics.forEach(t=>topics.push({...t,subjectId:s.id,subjectName:s.name,subjectIcon:s.icon}))));
    return topics;
  }

  function markTopicComplete(topicId){
    if(!ud.topicsCompleted.includes(topicId)){
      ud.topicsCompleted.push(topicId);
      addXP(25,'Topic completed');
      // Schedule spaced repetition
      const intervals=[1,3,7,14,30];
      ud.spacedRepetition[topicId]={ nextDue: Date.now()+86400000, interval:0, reviews:0 };
      checkMission('topics');
      checkBadges();
    }
    updateStreak();
    saveUD();
  }

  function checkBadges(){
    const newBadges=[];
    if(ud.topicsCompleted.length>=1 && !ud.badgesEarned.includes('first_topic')) newBadges.push('first_topic');
    if(ud.streak>=7 && !ud.badgesEarned.includes('streak_7')) newBadges.push('streak_7');
    if(ud.streak>=30 && !ud.badgesEarned.includes('streak_30')) newBadges.push('streak_30');
    if(ud.quizzesDone>=1 && ud.quizScores.slice(-1)[0]===100 && !ud.badgesEarned.includes('quiz_ace')) newBadges.push('quiz_ace');
    if(ud.qaAnswered>=5 && !ud.badgesEarned.includes('helper')) newBadges.push('helper');
    const hour=new Date().getHours();
    if(hour>=22 && ud.topicsCompleted.length>0 && !ud.badgesEarned.includes('night_owl')) newBadges.push('night_owl');
    newBadges.forEach(b=>{
      ud.badgesEarned.push(b);
      const badge=CONTENT.badges.find(bg=>bg.id===b);
      if(badge) celebrate(badge.icon, `Badge Unlocked!`, `${badge.name} — ${badge.desc}`);
    });
    if(newBadges.length) saveUD();
  }

  // ==================== MISSIONS ====================
  const DAILY_MISSIONS=[
    { id:'topics', label:'Complete 1 topic', xp:50, check:()=>{ const d=getToday(); return (ud.missions[d]?.topics||0)>=1; } },
    { id:'quiz', label:'Score 70%+ in a quiz', xp:60, check:()=>{ const d=getToday(); return ud.missions[d]?.quiz||false; } },
    { id:'challenge', label:'Answer daily challenge', xp:40, check:()=>ud.dailyChallengeDate===new Date().toDateString() }
  ];

  function getToday(){ return new Date().toDateString(); }

  function checkMission(type){
    const d=getToday();
    if(!ud.missions[d]) ud.missions[d]={};
    if(type==='topics') ud.missions[d].topics=(ud.missions[d].topics||0)+1;
    if(type==='quiz') ud.missions[d].quiz=true;
    if(type==='challenge') ud.missions[d].challenge=true;
    saveUD();
    renderMissions();
  }

  // ==================== INIT ====================
  function init(){
    const hasUser=loadUD();
    setTimeout(()=>{
      document.getElementById('splash').style.animation='none';
      document.getElementById('splash').style.display='none';
      if(!hasUser){ showScreen('onboarding'); }
      else { launchApp(); }
    }, 2800);
    setupOnboarding();
    setupSetup();
    setupSearch();
    setupDarkMode();
    setupOffline();
    setupServiceWorker();
    setupExternalListeners();
  }

  function showScreen(id){
    ['onboarding','setup','mainApp'].forEach(s=>{ const el=document.getElementById(s); if(el) el.classList.add('hidden'); });
    document.getElementById(id)?.classList.remove('hidden');
  }

  function launchApp(){
    showScreen('mainApp');
    updateStreak();
    setupBottomNav();
    renderHome();
    setupTopbar();
    checkReminders();
  }

  // ==================== ONBOARDING ====================
  function setupOnboarding(){
    let slide=0;
    const slides=document.querySelectorAll('.ob-slide');
    const dots=document.querySelectorAll('.dot');
    function goTo(n){
      slides.forEach(s=>s.classList.remove('active')); dots.forEach(d=>d.classList.remove('active'));
      if(slides[n]){ slides[n].classList.add('active'); dots[n].classList.add('active'); }
    }
    document.getElementById('obNext')?.addEventListener('click',()=>{
      if(slide<slides.length-1){ slide++; goTo(slide); document.getElementById('obNext').textContent=slide===slides.length-1?'Get Started →':'Next →'; }
      else showScreen('setup');
    });
    document.getElementById('obSkip')?.addEventListener('click',()=>showScreen('setup'));
  }

  // ==================== SETUP ====================
  function setupSetup(){
    document.getElementById('setupDone')?.addEventListener('click',()=>{
      const name=document.getElementById('setupName').value.trim();
      const curriculum=document.getElementById('setupCountry').value;
      const year=document.getElementById('setupYear').value;
      const school=document.getElementById('setupSchool').value.trim();
      const examDate=document.getElementById('setupExamDate').value;
      if(!name||!curriculum||!year){ showToast('Please fill in all required fields'); return; }
      ud.name=name; ud.curriculum=curriculum; ud.year=year;
      if(school) ud.school=school;
      if(examDate) ud.examDate=examDate;
      saveUD();
      launchApp();
    });
  }

  // ==================== TOPBAR ====================
  function setupTopbar(){
    document.getElementById('avatarBtn').textContent=ud.name?ud.name[0].toUpperCase():'S';
    document.getElementById('avatarBtn').onclick=()=>navigateTo('Profile');
    document.getElementById('xpCount').textContent=ud.points;
    document.getElementById('searchBtn').addEventListener('click',openSearch);
    document.getElementById('reminderBtn')?.addEventListener('click',openReminders);
    document.getElementById('emergencyBtn')?.addEventListener('click',openEmergency);
  }

  // ==================== BOTTOM NAV ====================
  function setupBottomNav(){
    document.querySelectorAll('.nav-item').forEach(btn=>{
      btn.addEventListener('click',()=>{
        const page=btn.dataset.page;
        navigateTo(page);
      });
    });
  }

  function navigateTo(page){
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
    const pageEl=document.getElementById('page'+page);
    if(pageEl) pageEl.classList.add('active');
    const navItem=document.querySelector(`.nav-item[data-page="${page}"]`);
    if(navItem) navItem.classList.add('active');
    state.currentPage=page;
    // Render page content on demand
    if(page==='Home') renderHome();
    else if(page==='Study') renderStudyTools();
    else if(page==='Quiz') renderQuizLanding();
    else if(page==='Social') renderSocial('leaderboard');
    else if(page==='Progress') renderProgress();
    else if(page==='Profile') renderProfile();
  }

  // ==================== HOME PAGE ====================
  function renderHome(){
    const h=new Date().getHours();
    const greet=h<12?'Good morning,':h<17?'Good afternoon,':'Good evening,';
    document.getElementById('greetTime').textContent=greet;
    document.getElementById('heroName').textContent=ud.name||'Student';
    document.getElementById('streakCount').textContent=ud.streak;
    document.getElementById('xpCount').textContent=ud.points;
    const av=document.getElementById('avatarBtn');
    if(av) av.textContent=(ud.name||'S')[0].toUpperCase();
    renderExamCountdown();
    renderMissions();
    renderRadar();
    renderDailyChallenge();
    renderContinueCards();
    renderSubjectsGrid();
    renderQuickStats();
    renderSpacedRepHome();
    renderAdvice();
  }

  function renderExamCountdown(){
    const card=document.getElementById('examCountdownCard');
    if(!ud.examDate){ card.classList.add('hidden'); return; }
    const exam=new Date(ud.examDate);
    const now=new Date();
    const days=Math.ceil((exam-now)/(1000*60*60*24));
    if(days<0){ card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    document.getElementById('examLabel').textContent=exam.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
    document.getElementById('countdownDays').textContent=days;
    const pct=Math.max(0,Math.min(100,100-(days/365*100)));
    document.getElementById('countdownFill').style.width=pct+'%';
    document.getElementById('emDaysLeft').textContent=days+' DAYS';
  }

  function renderMissions(){
    const c=document.getElementById('missionsContainer');
    if(!c) return;
    c.innerHTML='';
    DAILY_MISSIONS.forEach(m=>{
      const done=m.check();
      c.innerHTML+=`<div class="mission-item">
        <div class="mission-check${done?' done':''}">✓</div>
        <span class="mission-text${done?' done':''}">${m.label}</span>
        <span class="mission-xp">+${m.xp} XP</span>
      </div>`;
    });
  }

  function renderRadar(){
    const c=document.getElementById('radarItems');
    if(!c) return;
    c.innerHTML=CONTENT.examRadar.map(r=>`
      <div class="radar-row">
        <div class="rdot ${r.level}"></div>
        <span class="rlabel">${r.topic}</span>
        <span class="rprob">${r.probability}</span>
      </div>`).join('');
  }

  function renderDailyChallenge(){
    const today=new Date().toDateString();
    if(ud.dailyChallengeDate!==today){
      ud.dailyChallengeIdx=Math.floor(Math.random()*CONTENT.dailyChallenges.length);
    }
    const ch=CONTENT.dailyChallenges[ud.dailyChallengeIdx||0];
    document.getElementById('challengeQuestion').textContent=ch.question;
    const opts=document.getElementById('challengeOptions');
    if(!opts) return;
    const alreadyDone=ud.dailyChallengeDate===today;
    opts.innerHTML=ch.options.map((o,i)=>`
      <button class="ch-opt${alreadyDone&&i===ch.answer?' correct':''}" 
        ${alreadyDone?'disabled':''} onclick="App.answerChallenge(${i})">
        ${o}
      </button>`).join('');
    state.dailyChallengeAnswered=alreadyDone;
  }

  function answerChallenge(idx){
    if(state.dailyChallengeAnswered) return;
    const ch=CONTENT.dailyChallenges[ud.dailyChallengeIdx||0];
    const opts=document.querySelectorAll('.ch-opt');
    opts.forEach((o,i)=>{
      if(i===ch.answer) o.classList.add('correct');
      else if(i===idx) o.classList.add('wrong');
      o.disabled=true;
    });
    state.dailyChallengeAnswered=true;
    ud.dailyChallengeDate=new Date().toDateString();
    checkMission('challenge');
    if(idx===ch.answer){
      addXP(50,'Daily challenge');
      setTimeout(()=>showToast(`✅ Correct! ${ch.explanation}`),400);
    } else {
      setTimeout(()=>showToast(`❌ Answer: ${ch.options[ch.answer]}`),400);
    }
    saveUD();
  }

  function renderContinueCards(){
    const c=document.getElementById('continueCards');
    if(!c) return;
    const allTopics=getAllTopics().filter(t=>ud.topicsCompleted.includes(t.id)||ud.bookmarks.includes(t.id));
    if(!allTopics.length){
      // Show first topics of each free subject
      const firstTopics=[];
      CONTENT.subjects.filter(s=>s.free).forEach(s=>{ if(s.units[0]?.topics[0]) firstTopics.push({...s.units[0].topics[0],subjectId:s.id,subjectName:s.name,subjectIcon:s.icon}); });
      c.innerHTML=firstTopics.map(t=>`
        <div class="cc" onclick="App.openTopic('${t.subjectId}','${t.id}')">
          <div class="cc-ico">${t.subjectIcon}</div>
          <div class="cc-sub">${t.subjectName}</div>
          <div class="cc-topic">${t.name}</div>
          <div class="cc-bar"><div class="cc-fill" style="width:0%"></div></div>
          <div class="cc-pct">Start →</div>
        </div>`).join('');
      return;
    }
    c.innerHTML=allTopics.slice(0,5).map(t=>{
      const done=ud.topicsCompleted.includes(t.id);
      return `<div class="cc" onclick="App.openTopic('${t.subjectId}','${t.id}')">
        <div class="cc-ico">${t.subjectIcon}</div>
        <div class="cc-sub">${t.subjectName}</div>
        <div class="cc-topic">${t.name}</div>
        <div class="cc-bar"><div class="cc-fill" style="width:${done?100:0}%"></div></div>
        <div class="cc-pct">${done?'✅ Done':'Resume →'}</div>
      </div>`;
    }).join('');
  }

  function renderSubjectsGrid(){
    const c=document.getElementById('subjectsGrid');
    if(!c) return;
    c.innerHTML=CONTENT.subjects.map(s=>{
      const pct=getSubjectProgress(s.id);
      return `<div class="subject-card" onclick="App.openSubject('${s.id}')">
        <div class="sc-accent" style="background:${s.color}"></div>
        ${!s.free?'<div class="sc-lock">🔓</div>':''}
        <div class="sc-ico">${s.icon}</div>
        <div class="sc-name">${s.name}</div>
        <div class="sc-count">${s.topicCount} topics</div>
        <div class="sc-bar-wrap"><div class="sc-bar-fill" style="width:${pct}%;background:${s.color}"></div></div>
        <div class="sc-pct">${pct}% complete</div>
      </div>`;
    }).join('');
  }

  function renderQuickStats(){
    const scores=ud.quizScores;
    const avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;
    document.getElementById('statTopics').textContent=ud.topicsCompleted.length;
    document.getElementById('statQuizzes').textContent=ud.quizzesDone;
    document.getElementById('statScore').textContent=avg+'%';
    document.getElementById('statBadges').textContent=ud.badgesEarned.length;
  }

  function renderSpacedRepHome(){
    const c=document.getElementById('homeSpacedRep');
    if(!c) return;
    const now=Date.now();
    const due=Object.entries(ud.spacedRepetition).filter(([id,d])=>d.nextDue<=now);
    if(!due.length){ c.innerHTML='<p style="padding:0 0 12px;font-size:.82rem;color:var(--ink4)">Nothing due for revision today! 🎉</p>'; return; }
    const allT=getAllTopics();
    c.innerHTML=due.slice(0,3).map(([id])=>{
      const t=allT.find(t=>t.id===id);
      if(!t) return '';
      return `<div class="sr-item" onclick="App.openTopic('${t.subjectId}','${t.id}')">
        <span style="font-size:1.1rem">${t.subjectIcon}</span>
        <div class="sr-info"><div class="sr-topic">${t.name}</div><div class="sr-due">Due for review</div></div>
        <button class="sr-btn" onclick="event.stopPropagation();App.markRevised('${id}')">Review</button>
      </div>`;
    }).join('');
  }

  function markRevised(topicId){
    const sr=ud.spacedRepetition[topicId];
    if(!sr) return;
    const intervals=[1,3,7,14,30,60];
    const next=intervals[Math.min(sr.interval+1,intervals.length-1)];
    ud.spacedRepetition[topicId]={ nextDue:Date.now()+next*86400000, interval:sr.interval+1, reviews:sr.reviews+1 };
    addXP(10,'Spaced revision');
    saveUD();
    renderSpacedRepHome();
  }

  function renderAdvice(){
    const c=document.getElementById('adviceList');
    if(!c) return;
    const advice=[];
    const scores=ud.quizScores;
    const avg=scores.length?scores.reduce((a,b)=>a+b,0)/scores.length:0;
    if(ud.quizzesDone===0) advice.push({title:'🎯 Take your first quiz!',text:'Try a quick quiz to discover your starting level and get personalised recommendations.'});
    else if(avg<50) advice.push({title:'📚 Focus on foundations first',text:`Your average score is ${Math.round(avg)}%. Review the notes carefully before quizzing. Try the "Simple" explanation level.`});
    else if(avg<70) advice.push({title:'💪 You\'re improving!',text:`Average score ${Math.round(avg)}%. Focus on topics where you scored below 60%. Use flashcards to reinforce key facts.`});
    else advice.push({title:'🌟 Excellent performance!',text:`Outstanding ${Math.round(avg)}% average! Challenge yourself with past papers and timed exam mode.`});
    if(ud.streak===0) advice.push({title:'🔥 Start your streak today',text:'Study for just 15 minutes today to start a streak. Daily consistency beats cramming every time.'});
    if(ud.topicsCompleted.length>5 && Object.keys(ud.spacedRepetition).some(id=>ud.spacedRepetition[id].nextDue<=Date.now())) advice.push({title:'🧠 Spaced repetition queue waiting',text:'You have topics due for revision. Reviewing them now will dramatically improve long-term retention.'});
    c.innerHTML=advice.map(a=>`<div class="advice-card"><div class="advice-title">${a.title}</div><div class="advice-text">${a.text}</div></div>`).join('');
  }

  // ==================== SUBJECT OVERLAY ====================
  function openSubject(subjectId){
    const sub=CONTENT.subjects.find(s=>s.id===subjectId);
    if(!sub) return;
    state.currentSubject=sub;
    state.currentSubjectTab='notes';
    document.getElementById('subjectTitle').textContent=`${sub.icon} ${sub.name}`;
    document.getElementById('subjectOverlay').classList.remove('hidden');
    document.querySelectorAll('.sub-tab').forEach(t=>{ t.classList.toggle('active',t.dataset.tab==='notes'); t.onclick=()=>{ document.querySelectorAll('.sub-tab').forEach(x=>x.classList.remove('active')); t.classList.add('active'); state.currentSubjectTab=t.dataset.tab; renderSubjectContent(sub,t.dataset.tab); }; });
    document.getElementById('subjectBack').onclick=()=>document.getElementById('subjectOverlay').classList.add('hidden');
    document.getElementById('subjectQuizBtn').onclick=()=>startSubjectQuiz(subjectId);
    renderSubjectContent(sub,'notes');
  }

  function renderSubjectContent(sub,tab){
    const c=document.getElementById('subjectContent');
    if(tab==='notes'){
      if(!sub.units.length){ c.innerHTML=`<p style="color:var(--ink4);font-size:.88rem;line-height:1.6">📝 Full notes for ${sub.name} are coming soon. Check back for updates!</p>`; return; }
      c.innerHTML=sub.units.map(unit=>`
        <div class="topic-group">
          <div class="tg-title">${unit.name}</div>
          ${unit.topics.map(t=>{
            const done=ud.topicsCompleted.includes(t.id);
            const bookmarked=ud.bookmarks.includes(t.id);
            return `<div class="topic-card${done?' done':''}" onclick="App.openTopic('${sub.id}','${t.id}')">
              <div class="tc-ico">${done?'✅':bookmarked?'📌':'📖'}</div>
              <div class="tc-info"><div class="tc-name">${t.name}</div><div class="tc-meta">${t.readTime} · ${t.difficulty}</div></div>
              <div class="tc-status">${done?'Done':'Read →'}</div>
            </div>`;
          }).join('')}
        </div>`).join('');
    } else if(tab==='pastpapers'){
      const papers=CONTENT.pastPapers.filter(p=>p.subject===sub.id);
      if(!papers.length){ c.innerHTML='<p style="color:var(--ink4);font-size:.88rem">No past papers available yet for this subject.</p>'; return; }
      c.innerHTML=`<p style="font-size:.82rem;color:var(--ink4);margin-bottom:14px">Tap to open timed exam mode. Your answers are saved locally.</p>`+papers.map(p=>`
        <div class="lib-item" onclick="App.openPastPaper('${p.id}')">
          <div class="lib-ico" style="background:var(--border2)">📄</div>
          <div class="lib-info"><div class="lib-sub">${sub.name}</div><div class="lib-name">${p.name}</div><div class="lib-meta">${p.questions.length} questions · Timed exam</div></div>
          <span class="lib-badge free">Free</span>
        </div>`).join('');
    } else if(tab==='formulas'){
      const sheets=CONTENT.formulaSheets.filter(f=>f.subject===sub.id);
      if(!sheets.length){ c.innerHTML='<p style="color:var(--ink4);font-size:.88rem">No formula sheets for this subject yet.</p>'; return; }
      c.innerHTML=sheets.map(sh=>`
        <div style="margin-bottom:16px">
          <h3 style="font-family:var(--font-h);font-size:1.1rem;color:var(--ink);margin-bottom:10px">${sh.name}</h3>
          ${sh.formulas.map(f=>`<div class="formula-box" style="margin-bottom:8px;font-size:.85rem;text-align:left;padding:10px 14px">${f}</div>`).join('')}
        </div>`).join('');
    } else if(tab==='examtips'){
      const allTips=[];
      sub.units.forEach(u=>u.topics.forEach(t=>{ if(t.examTip) allTips.push({topic:t.name,tip:t.examTip}); }));
      if(!allTips.length){ c.innerHTML='<p style="color:var(--ink4);font-size:.88rem">Exam tips coming soon for this subject.</p>'; return; }
      c.innerHTML=allTips.map(a=>`
        <div class="advice-card" style="margin-bottom:10px">
          <div class="advice-title">💡 ${a.topic}</div>
          <div class="advice-text">${a.tip}</div>
        </div>`).join('');
    } else if(tab==='summaries'){
      if(!sub.units.length){ c.innerHTML='<p style="color:var(--ink4);font-size:.88rem">Summaries coming soon.</p>'; return; }
      c.innerHTML=sub.units.map(u=>`
        <div class="summary-box">
          <h3>${u.name}</h3>
          ${u.topics.map(t=>`<p style="margin-bottom:8px"><strong style="color:var(--green)">${t.name}:</strong> ${t.content?.simple||'Content coming soon.'}</p>`).join('')}
        </div>`).join('');
    }
  }

  // ==================== TOPIC READER ====================
  function openTopic(subjectId, topicId){
    const sub=CONTENT.subjects.find(s=>s.id===subjectId);
    if(!sub) return;
    const allT=[];
    sub.units.forEach(u=>u.topics.forEach(t=>allT.push(t)));
    const idx=allT.findIndex(t=>t.id===topicId);
    if(idx===-1) return;
    state.currentSubject=sub;
    state.currentTopic=allT[idx];
    state.currentTopicIndex=idx;
    state.currentUnit=sub.units.find(u=>u.topics.find(t=>t.id===topicId));
    state.explainLevel='standard';
    renderReader(allT[idx], sub, allT, idx);
    document.getElementById('topicReader').classList.remove('hidden');
  }

  function renderReader(topic, sub, allTopics, idx){
    document.getElementById('readerTitle').textContent=topic.name;
    const bookmarked=ud.bookmarks.includes(topic.id);
    document.getElementById('readerBookmark').textContent=bookmarked?'✅':'📌';
    document.getElementById('readerBookmark').onclick=()=>toggleBookmark(topic.id);
    document.getElementById('readerBack').onclick=()=>document.getElementById('topicReader').classList.add('hidden');
    document.getElementById('readerNext').onclick=()=>{ if(idx<allTopics.length-1) openTopic(sub.id,allTopics[idx+1].id); else showToast('Last topic in this subject!'); };
    document.getElementById('readerPrev').onclick=()=>{ if(idx>0) openTopic(sub.id,allTopics[idx-1].id); else showToast('First topic!'); };
    document.getElementById('readerQuiz').onclick=()=>startTopicQuiz(topic, sub.id);

    const body=document.getElementById('readerBody');
    const content=topic.content?.[state.explainLevel]||topic.content?.standard||'Content coming soon.';
    body.innerHTML=`
      <h2 class="reader-title">${topic.name}</h2>
      <div class="reader-meta">
        <span class="reader-tag">⏱ ${topic.readTime}</span>
        <span class="reader-tag">${topic.difficulty}</span>
        <span class="reader-tag">${sub.icon} ${sub.name}</span>
      </div>
      <div class="explain-btns">
        <button class="ex-btn${state.explainLevel==='simple'?' active':''}" onclick="App.setExplainLevel('simple','${sub.id}','${topic.id}')">🟢 Simple</button>
        <button class="ex-btn${state.explainLevel==='standard'?' active':''}" onclick="App.setExplainLevel('standard','${sub.id}','${topic.id}')">📖 Standard</button>
        <button class="ex-btn${state.explainLevel==='deep'?' active':''}" onclick="App.setExplainLevel('deep','${sub.id}','${topic.id}')">🔬 Deep</button>
      </div>
      <div class="reader-section"><p>${content.replace(/\n/g,'<br/>')}</p></div>
      ${topic.sections?.map(sec=>`
        <div class="reader-section">
          <h3>${sec.title}</h3>
          <p>${sec.text.replace(/\n/g,'<br/>')}</p>
        </div>`).join('')||''}
      ${topic.keyFact?`<div class="key-fact"><p>⭐ <strong>Key Fact:</strong> ${topic.keyFact}</p></div>`:''}
      ${topic.formula?`<div class="formula-box">📐 ${topic.formula}</div>`:''}
      ${topic.example?`<div class="example-box"><strong>💡 Worked Example</strong><br/>${topic.example.replace(/\n/g,'<br/>')}</div>`:''}
      ${topic.examTip?`<div style="background:#fff0f5;border-left:4px solid #ff6b8a;border-radius:0 var(--r2) var(--r2) 0;padding:12px 14px;margin:10px 0"><p style="font-size:.85rem;color:#c04060"><strong>📋 Exam Tip:</strong> ${topic.examTip}</p></div>`:''}
      ${topic.questions?.length?`
        <div class="reader-section">
          <h3>🧠 Quick Check (${topic.questions.length} questions)</h3>
          ${topic.questions.map((q,qi)=>`
            <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r2);padding:14px;margin-bottom:10px">
              <p style="font-weight:600;font-size:.86rem;color:var(--ink);margin-bottom:10px">${qi+1}. ${q.q}</p>
              <div>${q.options.map((o,oi)=>`<button onclick="App.answerInlineQ(this,${oi},${q.answer},'${q.explanation?.replace(/'/g,"\\'")||''}')" style="display:block;width:100%;text-align:left;padding:9px 12px;margin-bottom:6px;border:2px solid var(--border);border-radius:var(--r2);background:var(--paper);font-family:var(--font-b);font-size:.82rem;cursor:pointer;transition:all .2s">${o}</button>`).join('')}</div>
            </div>`).join('')}
        </div>`:''}
      ${!ud.topicsCompleted.includes(topic.id)?`<button onclick="App.markTopicComplete('${topic.id}');App.showToast('✅ Topic marked complete! +25 XP');this.style.display='none'" style="width:100%;padding:13px;background:var(--green);color:#fff;border:none;border-radius:var(--r3);font-family:var(--font-b);font-size:.9rem;font-weight:700;cursor:pointer;margin-bottom:10px">✅ Mark as Complete (+25 XP)</button>`:'<p style="text-align:center;color:var(--green);font-weight:700;font-size:.85rem;margin-bottom:10px">✅ Topic completed!</p>'}
      <div style="height:20px"></div>`;
    // Mark as reading (track time)
    // Mark as read after 30s of reading (clear any previous timer)
    clearTimeout(state._readTimer);
    state._readTimer = setTimeout(()=>{ if(document.getElementById('topicReader')?.classList.contains('hidden')===false) markTopicComplete(topic.id); }, 30000);
  }

  function setExplainLevel(level, subjectId, topicId){
    state.explainLevel=level;
    openTopic(subjectId, topicId);
  }

  function answerInlineQ(btn, selected, correct, explanation){
    const container=btn.parentElement;
    if(container.dataset.answered) return;
    container.dataset.answered='1';
    Array.from(container.children).forEach((b,i)=>{
      b.disabled=true;
      if(i===correct) b.style.cssText+='border-color:var(--green3);background:rgba(61,191,112,.12);color:var(--green)';
      else if(i===selected) b.style.cssText+='border-color:#ff6464;background:rgba(255,100,100,.08);color:#cc3333';
    });
    if(selected===correct){ addXP(5,'Correct answer'); }
    if(explanation){ const exp=document.createElement('p'); exp.style.cssText='font-size:.75rem;color:var(--ink4);margin-top:8px;padding-top:8px;border-top:1px solid var(--border);line-height:1.5'; exp.textContent='💡 '+explanation; btn.parentElement.parentElement.appendChild(exp); }
  }

  function toggleBookmark(topicId){
    const idx=ud.bookmarks.indexOf(topicId);
    if(idx<0){ ud.bookmarks.push(topicId); showToast('📌 Bookmarked!'); document.getElementById('readerBookmark').textContent='✅'; }
    else{ ud.bookmarks.splice(idx,1); showToast('Bookmark removed'); document.getElementById('readerBookmark').textContent='📌'; }
    saveUD();
  }

  // ==================== QUIZ ENGINE ====================
  function renderQuizLanding(){
    const mGrid=document.getElementById('quizModes');
    const tGrid=document.getElementById('timedGrid');
    if(!mGrid) return;
    const modes=[
      { ico:'⚡',title:'Quick Quiz',desc:'10 random questions across all subjects',onclick:"App.startQuiz('quick')" },
      { ico:'📚',title:'Subject Quiz',desc:'Pick a subject and test specific topics',onclick:"App.showSubjectPicker()" },
      { ico:'🧠',title:'Weak Areas',desc:'Questions from your weakest topics',onclick:"App.startQuiz('weak')" },
      { ico:'⚔️',title:'Quiz Duel',desc:'Challenge a friend to a 1v1 battle',onclick:"App.navigateTo('Social')" }
    ];
    mGrid.innerHTML=modes.map(m=>`<div class="qm-card" onclick="${m.onclick}"><div class="qm-ico">${m.ico}</div><div class="qm-title">${m.title}</div><div class="qm-desc">${m.desc}</div></div>`).join('');
    const timedModes=[
      { ico:'📋',title:'30-Min Exam',desc:'Simulate a real exam environment',onclick:"App.startTimedExam(30)" },
      { ico:'⏰',title:'15-Min Sprint',desc:'Speed round — race the clock',onclick:"App.startTimedExam(15)" },
      { ico:'💀',title:'Sudden Death',desc:'One wrong answer and it\'s over',onclick:"App.startQuiz('sudden')" },
      { ico:'♾️',title:'Endless Mode',desc:'Keep going until you want to stop',onclick:"App.startQuiz('endless')" }
    ];
    tGrid.innerHTML=timedModes.map(m=>`<div class="qm-card" onclick="${m.onclick}"><div class="qm-ico">${m.ico}</div><div class="qm-title">${m.title}</div><div class="qm-desc">${m.desc}</div></div>`).join('');
  }

  function getAllQuestions(){
    const qs=[];
    CONTENT.subjects.forEach(s=>s.units.forEach(u=>u.topics.forEach(t=>t.questions?.forEach(q=>qs.push({...q,subjectId:s.id,subjectName:s.name,topicName:t.name})))));
    return qs;
  }

  function shuffleArr(arr){ return [...arr].sort(()=>Math.random()-.5); }

  function startQuiz(mode, subjectId=null){
    document.getElementById('quizLanding').classList.add('hidden');
    document.getElementById('quizResult').classList.add('hidden');
    document.getElementById('answerReview').classList.add('hidden');
    document.getElementById('quizActive').classList.remove('hidden');
    let questions=getAllQuestions();
    if(subjectId) questions=questions.filter(q=>q.subjectId===subjectId);
    if(mode==='weak'){
      // Bias towards subjects with low scores
      questions=shuffleArr(questions);
    }
    questions=shuffleArr(questions).slice(0,mode==='endless'?questions.length:10);
    state.quiz={ active:true, questions, currentIndex:0, answers:[], timer:null, timeLeft:30, subject:subjectId||'All Subjects', mode, startTime:Date.now() };
    renderQuestion();
  }

  function startSubjectQuiz(subjectId){
    document.getElementById('subjectOverlay').classList.add('hidden');
    navigateTo('Quiz');
    setTimeout(()=>startQuiz('subject', subjectId),100);
  }

  function startTopicQuiz(topic, subjectId){
    document.getElementById('topicReader').classList.add('hidden');
    navigateTo('Quiz');
    setTimeout(()=>{
      const qs=topic.questions?.map(q=>({...q,subjectId,topicName:topic.name}));
      if(!qs?.length){ showToast('No quiz questions for this topic yet'); return; }
      document.getElementById('quizLanding').classList.add('hidden');
      document.getElementById('quizActive').classList.remove('hidden');
      state.quiz={ active:true, questions:qs, currentIndex:0, answers:[], timer:null, timeLeft:30, subject:subjectId, mode:'topic', startTime:Date.now() };
      renderQuestion();
    },100);
  }

  function showSubjectPicker(){
    const c=document.getElementById('quizModes');
    c.innerHTML='<div style="grid-column:1/-1;margin-bottom:8px"><button onclick="App.renderQuizLanding()" style="background:transparent;border:none;color:var(--green);font-family:var(--font-b);font-size:.85rem;font-weight:600;cursor:pointer">← Back to modes</button></div>'+
    CONTENT.subjects.filter(s=>s.units.length).map(s=>`<div class="qm-card" onclick="App.startQuiz('subject','${s.id}')"><div class="qm-ico">${s.icon}</div><div class="qm-title">${s.name}</div><div class="qm-desc">${s.topicCount} topics</div></div>`).join('');
  }

  function startTimedExam(minutes){
    document.getElementById('quizLanding').classList.add('hidden');
    document.getElementById('quizActive').classList.remove('hidden');
    const questions=shuffleArr(getAllQuestions()).slice(0,minutes===30?30:15);
    state.quiz={ active:true, questions, currentIndex:0, answers:[], timer:null, timeLeft:minutes*60, subject:'All Subjects', mode:'timed_'+minutes, startTime:Date.now(), totalTime:minutes*60 };
    renderQuestion();
  }

  function renderQuestion(){
    const q=state.quiz;
    if(q.currentIndex>=q.questions.length){ endQuiz(); return; }
    const question=q.questions[q.currentIndex];
    const fill=document.getElementById('quizFill');
    if(fill) fill.style.width=(q.currentIndex/q.questions.length*100)+'%';
    document.getElementById('quizCounter').textContent=`Q${q.currentIndex+1}/${q.questions.length}`;
    document.getElementById('quizSubject').textContent=question.subjectName||'Quiz';
    document.getElementById('quizQuestion').textContent=question.q;
    const opts=document.getElementById('quizOptions');
    opts.innerHTML=question.options.map((o,i)=>`<button class="q-opt" onclick="App.selectAnswer(${i})">${o}</button>`).join('');
    document.getElementById('nextQBtn').classList.add('hidden');
    // Reset timer
    clearInterval(q.timer);
    q.timeLeft=q.mode?.startsWith('timed_')?q.timeLeft:30;
    if(!q.mode?.startsWith('timed_')){
      updateTimerDisplay(30);
      q.timer=setInterval(()=>{ q.timeLeft--; updateTimerDisplay(q.timeLeft); if(q.timeLeft<=0){ clearInterval(q.timer); timeoutQuestion(); }},1000);
    } else {
      updateTimerDisplay(q.timeLeft);
      q.timer=setInterval(()=>{ q.timeLeft--; updateTimerDisplay(q.timeLeft); if(q.timeLeft<=0){ clearInterval(q.timer); endQuiz(); }},1000);
    }
  }

  function updateTimerDisplay(secs){
    const el=document.getElementById('quizTimer');
    if(!el) return;
    if(state.quiz.mode?.startsWith('timed_')){
      const m=Math.floor(secs/60); const s=secs%60;
      el.textContent=`⏱ ${m}:${s.toString().padStart(2,'0')}`;
    } else { el.textContent=`⏱ ${secs}s`; }
    el.style.color=secs<=10?'var(--red)':'var(--gold)';
  }

  function timeoutQuestion(){
    const question=state.quiz.questions[state.quiz.currentIndex];
    state.quiz.answers.push(-1);
    document.querySelectorAll('.q-opt').forEach((o,i)=>{ o.disabled=true; if(i===question.answer) o.classList.add('correct'); });
    document.getElementById('nextQBtn').classList.remove('hidden');
    if(state.quiz.mode==='sudden'){ setTimeout(()=>endQuiz(),1000); }
  }

  function selectAnswer(idx){
    clearInterval(state.quiz.timer);
    const question=state.quiz.questions[state.quiz.currentIndex];
    state.quiz.answers.push(idx);
    document.querySelectorAll('.q-opt').forEach((o,i)=>{
      o.disabled=true;
      if(i===question.answer) o.classList.add('correct');
      else if(i===idx) o.classList.add('wrong');
    });
    const correct=idx===question.answer;
    if(correct) addXP(10,'Correct answer');
    if(state.quiz.mode==='sudden'&&!correct){ setTimeout(()=>endQuiz(),800); return; }
    // Show explanation
    if(question.explanation){
      const expEl=document.createElement('p');
      expEl.style.cssText='font-size:.78rem;color:var(--ink4);margin-top:12px;padding:10px;background:var(--border2);border-radius:var(--r2);line-height:1.5';
      expEl.textContent=(correct?'✅ ':'❌ ')+question.explanation;
      document.getElementById('quizOptions').appendChild(expEl);
    }
    document.getElementById('nextQBtn').classList.remove('hidden');
  }

  document.addEventListener('click',e=>{
    if(e.target.id==='nextQBtn'){ state.quiz.currentIndex++; renderQuestion(); }
    if(e.target.id==='retryBtn'){ const mode=state.quiz.mode; const sub=state.quiz.subject; startQuiz(mode,sub==='All Subjects'?null:sub); }
    if(e.target.id==='reviewBtn'){ showReview(); }
  });

  function endQuiz(){
    clearInterval(state.quiz.timer);
    state.quiz.active=false;
    document.getElementById('quizActive').classList.add('hidden');
    document.getElementById('quizResult').classList.remove('hidden');
    const q=state.quiz;
    const correct=q.answers.filter((a,i)=>a===q.questions[i]?.answer).length;
    const total=q.questions.length;
    const pct=Math.round((correct/total)*100);
    ud.quizzesDone++;
    ud.quizScores.push(pct);
    if(ud.quizScores.length>50) ud.quizScores=ud.quizScores.slice(-50);
    if(pct>=70) checkMission('quiz');
    addXP(Math.round(pct/10)*5,'Quiz completed');
    saveUD(); checkBadges();
    const emojis={100:'🏆',90:'🌟',80:'🎯',70:'😊',60:'💪',0:'📚'};
    const emoji=Object.entries(emojis).reverse().find(([k])=>pct>=parseInt(k))?.[1]||'📚';
    const msgs={100:'Perfect score! You\'re unstoppable! 🔥',90:'Excellent work! Almost perfect!',80:'Great job! Keep it up!',70:'Good work! Room to grow.',60:'Keep practising — you\'re getting there!',0:'Review your notes and try again!'};
    const msg=Object.entries(msgs).reverse().find(([k])=>pct>=parseInt(k))?.[1]||'Keep practising!';
    document.getElementById('resultEmoji').textContent=emoji;
    document.getElementById('resultTitle').textContent=pct>=80?'Well Done!':pct>=60?'Good Effort!':'Keep Practising!';
    document.getElementById('resultScore').textContent=`${correct}/${total}`;
    document.getElementById('resultMsg').textContent=`You scored ${pct}% — ${msg}`;
    const timeTaken=Math.round((Date.now()-q.startTime)/1000);
    document.getElementById('resultBreakdown').innerHTML=`
      <div class="rb-item">✅ Correct: ${correct} / ${total}</div>
      <div class="rb-item">❌ Wrong: ${total-correct}</div>
      <div class="rb-item">⏱ Time: ${Math.floor(timeTaken/60)}m ${timeTaken%60}s</div>
      <div class="rb-item">⚡ XP earned: ${Math.round(pct/10)*5}</div>`;
  }

  function showReview(){
    document.getElementById('quizResult').classList.add('hidden');
    document.getElementById('answerReview').classList.remove('hidden');
    const q=state.quiz;
    document.getElementById('reviewList').innerHTML=q.questions.map((question,i)=>{
      const yourAns=q.answers[i];
      const ok=yourAns===question.answer;
      return `<div class="review-item ${ok?'ok':'no'}">
        <div class="ri-q">${i+1}. ${question.q}</div>
        <div class="ri-yours" style="color:${ok?'var(--green)':'var(--red)'}">Your answer: ${yourAns>=0?question.options[yourAns]:'No answer'} ${ok?'✅':'❌'}</div>
        ${!ok?`<div class="ri-correct" style="color:var(--green)">Correct: ${question.options[question.answer]}</div>`:''}
        ${question.explanation?`<div class="ri-exp">💡 ${question.explanation}</div>`:''}
      </div>`;
    }).join('');
  }

  function closeReview(){
    document.getElementById('answerReview').classList.add('hidden');
    document.getElementById('quizResult').classList.remove('hidden');
  }

  // ==================== PAST PAPERS ====================
  function openPastPaper(paperId){
    const paper=CONTENT.pastPapers.find(p=>p.id===paperId);
    if(!paper) return;
    document.getElementById('ppTitle').textContent=paper.name;
    const overlay=document.getElementById('pastPaperOverlay');
    overlay.classList.remove('hidden');
    // 2.5 hour timer
    let secs=paper.subject==='mathematics'?7200:9000;
    clearInterval(state.ppTimerInterval);
    const updatePPTimer=()=>{
      const h=Math.floor(secs/3600); const m=Math.floor((secs%3600)/60); const s=secs%60;
      document.getElementById('ppTimer').textContent=`${h}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
      if(secs<=0){ clearInterval(state.ppTimerInterval); showToast('Time is up!'); }
      secs--;
    };
    updatePPTimer();
    state.ppTimerInterval=setInterval(updatePPTimer,1000);
    const saved=S.load('pp_answers_'+paperId,{});
    document.getElementById('ppContent').innerHTML=paper.questions.map((q,i)=>`
      <div class="pp-q">
        <div class="pp-q-num">Question ${i+1} [${q.marks} mark${q.marks>1?'s':''}]</div>
        <div class="pp-q-text">${q.q}</div>
        ${q.type==='diagram'?'<div style="background:var(--border2);border:2px dashed var(--border);border-radius:var(--r2);height:100px;display:flex;align-items:center;justify-content:center;margin-bottom:10px;color:var(--ink4);font-size:.82rem">Draw your diagram here</div>':''}
        <textarea class="pp-answer" placeholder="Write your answer here..." rows="4" id="pp_q_${i}" onchange="App.savePPAnswer('${paperId}',${i},this.value)">${saved[i]||''}</textarea>
      </div>`).join('')+`
      <div class="pp-footer">
        <button class="btn-outline-sm" style="flex:1" onclick="App.closePastPaper()">← Exit Exam</button>
        <button class="btn-primary-sm" style="flex:1" onclick="App.submitPastPaper('${paperId}')">Submit Paper</button>
      </div>`;
    document.getElementById('ppContent').querySelector('textarea')?.focus();
    document.querySelector('#pastPaperOverlay .back-btn')?.addEventListener('click',()=>closePastPaper());
  }

  function savePPAnswer(paperId, qIdx, value){
    const saved=S.load('pp_answers_'+paperId,{});
    saved[qIdx]=value;
    S.save('pp_answers_'+paperId,saved);
  }

  function closePastPaper(){
    clearInterval(state.ppTimerInterval);
    document.getElementById('pastPaperOverlay').classList.add('hidden');
  }

  function submitPastPaper(paperId){
    clearInterval(state.ppTimerInterval);
    addXP(100,'Past paper completed');
    showToast('📋 Paper submitted! +100 XP');
    document.getElementById('pastPaperOverlay').classList.add('hidden');
    checkBadges();
  }

  // ==================== PROGRESS PAGE ====================
  function renderProgress(){
    const allTopics=getAllTopics().length;
    const pct=allTopics?Math.round((ud.topicsCompleted.length/allTopics)*100):0;
    document.getElementById('overallPct').textContent=pct+'%';
    const dashoffset=314-(314*pct/100);
    document.getElementById('ringFill').style.strokeDashoffset=dashoffset;
    document.getElementById('piStreak').textContent=ud.streak;
    document.getElementById('piPoints').textContent=ud.points;
    document.getElementById('piLevel').textContent=ud.level;
    // Level card
    const levelTitles=LEVEL_TITLES;
    const title=levelTitles[Math.min(ud.level,levelTitles.length-1)];
    document.getElementById('levelTitle').textContent=`Level ${ud.level} — ${title}`;
    const thresholds=[0,500,1200,2200,3500,5000,7000,9500,12500,16000,20000];
    const curr=thresholds[ud.level-1]||0;
    const next=thresholds[ud.level]||curr+500;
    const lvlPct=Math.min(100,Math.round((ud.points-curr)/(next-curr)*100));
    document.getElementById('levelXP').textContent=`${ud.points-curr} / ${next-curr} XP`;
    document.getElementById('levelFill').style.width=lvlPct+'%';
    // Study stats
    const scores=ud.quizScores;
    const avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;
    const best=scores.length?Math.max(...scores):0;
    document.getElementById('studyStatsGrid').innerHTML=[
      { label:'Topics Completed', value:ud.topicsCompleted.length, icon:'📖' },
      { label:'Quizzes Taken', value:ud.quizzesDone, icon:'🧪' },
      { label:'Avg Quiz Score', value:avg+'%', icon:'📊' },
      { label:'Best Score', value:best+'%', icon:'🏆' },
      { label:'Badges Earned', value:ud.badgesEarned.length, icon:'🥇' },
      { label:'Day Streak', value:ud.streak, icon:'🔥' }
    ].map(s=>`<div class="stat-card"><div class="stat-num">${s.value}</div><div class="stat-lbl">${s.icon} ${s.label}</div></div>`).join('');
    // Subject progress
    document.getElementById('subjectProgress').innerHTML=CONTENT.subjects.map(s=>{
      const p=getSubjectProgress(s.id);
      return `<div class="subject-prog"><div class="sp-row"><span class="sp-name">${s.icon} ${s.name}</span><span class="sp-pct">${p}%</span></div><div class="sp-bar"><div class="sp-fill" style="width:${p}%"></div></div></div>`;
    }).join('');
    // Spaced rep
    const now=Date.now();
    const due=Object.entries(ud.spacedRepetition).filter(([,d])=>d.nextDue<=now);
    const allT=getAllTopics();
    document.getElementById('spacedRepProgress').innerHTML=due.length?due.slice(0,5).map(([id])=>{
      const t=allT.find(t=>t.id===id); if(!t) return '';
      return `<div class="sr-item" onclick="App.openTopic('${t.subjectId}','${t.id}')"><span style="font-size:1.1rem">${t.subjectIcon}</span><div class="sr-info"><div class="sr-topic">${t.name}</div><div class="sr-due">📅 Due today</div></div><button class="sr-btn" onclick="event.stopPropagation();App.markRevised('${id}')">Review</button></div>`;
    }).join(''):'<p style="font-size:.82rem;color:var(--ink4);padding-bottom:8px">Nothing due today — you\'re all caught up! 🎉</p>';
    // Weak areas
    renderWeakAreas();
    // Badges
    document.getElementById('badgesGrid').innerHTML=CONTENT.badges.map(b=>
      `<div class="badge-item"><div class="badge-ico ${ud.badgesEarned.includes(b.id)?'earned':'locked'}">${b.icon}</div><div class="badge-name">${b.name}</div></div>`
    ).join('');
  }

  function renderWeakAreas(){
    const c=document.getElementById('weakAreasList');
    if(!c) return;
    const subScores={};
    // Calculate per-subject quiz performance (simplified)
    CONTENT.subjects.forEach(s=>{ const p=getSubjectProgress(s.id); if(p<50&&s.units.length) subScores[s.id]={name:s.name,icon:s.icon,score:p,subjectId:s.id}; });
    const weak=Object.values(subScores).sort((a,b)=>a.score-b.score).slice(0,3);
    c.innerHTML=weak.length?weak.map(s=>`
      <div class="weak-card">
        <div class="weak-sub">${s.icon} ${s.name} — ${s.score}% complete</div>
        <div class="weak-bar-wrap"><div class="weak-fill" style="width:${s.score}%"></div></div>
        <div style="margin-top:8px;display:flex;gap:8px">
          <button onclick="App.openSubject('${s.subjectId}')" class="btn-sm-primary" style="font-size:.75px;padding:6px 12px">Study Now</button>
        </div>
      </div>`).join(''):'<p style="font-size:.82rem;color:var(--ink4);padding-bottom:8px">No weak areas detected yet. Keep quizzing! 💪</p>';
  }

  // ==================== PROFILE PAGE ====================
  function renderProfile(){
    const title=LEVEL_TITLES[Math.min(ud.level,LEVEL_TITLES.length-1)];
    document.getElementById('profileAvatar').textContent=(ud.name||'S')[0].toUpperCase();
    document.getElementById('profileName').textContent=ud.name||'Student';
    document.getElementById('profileCurric').textContent=ud.curriculum?.replace('_',' — ').toUpperCase()||'UCE';
    document.getElementById('profileLevel').textContent=ud.level;
    document.getElementById('profileLevelName').textContent=title;
    document.getElementById('psStreak').textContent=ud.streak;
    document.getElementById('psBadges').textContent=ud.badgesEarned.length;
    document.getElementById('psTopics').textContent=ud.topicsCompleted.length;
    document.getElementById('psXP').textContent=ud.points;
    document.getElementById('schoolDisplay').textContent=ud.school||'Not set';
    document.getElementById('schoolInput').value=ud.school||'';
    document.getElementById('darkToggle').checked=document.body.getAttribute('data-dark')==='true';
    document.getElementById('shareBtn').onclick=shareProgress;
    document.getElementById('logoutBtn').onclick=logout;
    document.getElementById('resetBtn').onclick=resetProgress;
    document.getElementById('darkToggle').onchange=e=>setDarkMode(e.target.checked);
    document.getElementById('notifToggle').onchange=e=>{ ud.notifEnabled=e.target.checked; saveUD(); };
  }

  function saveSchool(){
    const val=document.getElementById('schoolInput').value.trim();
    if(!val) return;
    ud.school=val; saveUD();
    document.getElementById('schoolDisplay').textContent=val;
    showToast('🏫 School saved!');
  }

  function generateParentReport(){
    const scores=ud.quizScores;
    const avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;
    const report=document.getElementById('parentReport');
    const title=LEVEL_TITLES[Math.min(ud.level,LEVEL_TITLES.length-1)];
    report.innerHTML=`<strong>Progress Report for ${ud.name}</strong><br/><br/>
      📚 Topics Completed: ${ud.topicsCompleted.length}<br/>
      🧪 Quizzes Taken: ${ud.quizzesDone}<br/>
      📊 Average Score: ${avg}%<br/>
      🔥 Study Streak: ${ud.streak} days<br/>
      🎖 Level: ${ud.level} (${title})<br/>
      🥇 Badges: ${ud.badgesEarned.length}<br/><br/>
      Generated: ${new Date().toLocaleDateString()}`;
    report.classList.remove('hidden');
    showToast('Parent report generated!');
  }

  function shareProgress(){
    const title=LEVEL_TITLES[Math.min(ud.level,LEVEL_TITLES.length-1)];
    const text=`🎓 My Open Shelf Progress!\n\n📚 Topics: ${ud.topicsCompleted.length} completed\n🔥 Streak: ${ud.streak} days\n⚡ XP: ${ud.points} (Level ${ud.level} — ${title})\n🥇 Badges: ${ud.badgesEarned.length}\n\nJoin me on Open Shelf — Learn Without Limits! 📖`;
    if(navigator.share){ navigator.share({title:'My Open Shelf Progress',text}); }
    else { navigator.clipboard?.writeText(text).then(()=>showToast('Progress copied to clipboard!')).catch(()=>showToast('Share: '+text.substring(0,50)+'...')); }
  }

  function setTextSize(delta){
    state.textSizeLevel=Math.max(0,Math.min(2,state.textSizeLevel+delta));
    const sizes=['small','medium','large'];
    const px=[14,16,18];
    document.body.style.fontSize=px[state.textSizeLevel]+'px';
    document.getElementById('textSizeLabel').textContent=sizes[state.textSizeLevel].charAt(0).toUpperCase()+sizes[state.textSizeLevel].slice(1);
    S.save('textSize',state.textSizeLevel);
  }

  function logout(){
    if(!confirm('Are you sure you want to log out?')) return;
    showScreen('setup');
    document.getElementById('mainApp').classList.add('hidden');
  }

  function resetProgress(){
    if(!confirm('Reset ALL progress? This cannot be undone!')) return;
    S.del('userData');
    location.reload();
  }

  // ==================== STUDY TOOLS ====================
  function renderStudyTools(){
    const g=document.getElementById('toolsGrid');
    if(!g) return;
    const tools=[
      { ico:'🍅',name:'Pomodoro Timer',desc:'25-min focus sessions with breaks',id:'pomodoro' },
      { ico:'🃏',name:'Flashcards',desc:'Spaced-rep flashcard deck',id:'flashcards' },
      { ico:'📐',name:'Formula Solver',desc:'Step-by-step formula calculations',id:'formulas' },
      { ico:'📝',name:'My Notes',desc:'Personal study notes by subject',id:'notes' },
      { ico:'📅',name:'Study Planner',desc:'Plan your revision schedule',id:'planner' },
      { ico:'📌',name:'Bookmarks',desc:'Your saved topics',id:'bookmarks' },
      { ico:'📊',name:'Topic Summaries',desc:'Quick revision summaries',id:'summaries' },
      { ico:'🚨',name:'Emergency Mode',desc:'Exam in <7 days? Rapid cram mode',id:'emergency' }
    ];
    g.innerHTML=tools.map(t=>`<div class="tool-card" onclick="App.openTool('${t.id}')"><div class="tool-ico">${t.ico}</div><div class="tool-name">${t.name}</div><div class="tool-desc">${t.desc}</div></div>`).join('');
    document.getElementById('activeTool').classList.add('hidden');
  }

  function openTool(toolId){
    const c=document.getElementById('activeTool');
    c.classList.remove('hidden');
    c.style.padding='16px';
    if(toolId==='pomodoro') renderPomodoro(c);
    else if(toolId==='flashcards') renderFlashcards(c);
    else if(toolId==='formulas') renderFormulaSolver(c);
    else if(toolId==='notes') renderMyNotes(c);
    else if(toolId==='planner') renderStudyPlanner(c);
    else if(toolId==='bookmarks') renderBookmarks(c);
    else if(toolId==='summaries') renderSummaries(c);
    else if(toolId==='emergency') openEmergency();
    c.scrollIntoView({behavior:'smooth'});
  }

  // POMODORO
  function renderPomodoro(c){
    let phase='focus', sessions=0, running=false, secs=25*60;
    const total=25*60;
    c.innerHTML=`<div class="active-tool">
      <div class="tool-header"><h3>🍅 Pomodoro Timer</h3><button class="tool-close" onclick="document.getElementById('activeTool').classList.add('hidden')">✕</button></div>
      <div class="pomo-wrap">
        <div class="pomo-phase" id="pomoPhase">FOCUS SESSION</div>
        <div class="pomo-ring">
          <svg viewBox="0 0 120 120">
            <circle class="bg" cx="60" cy="60" r="50"/>
            <circle class="fg" id="pomoCircle" cx="60" cy="60" r="50" transform="rotate(-90 60 60)"/>
          </svg>
          <div class="pomo-time-inner"><div class="pomo-display" id="pomoDisplay">25:00</div><div class="pomo-sublabel" id="pomoSub">Ready to focus</div></div>
        </div>
        <div class="pomo-controls">
          <button class="pomo-btn p" id="pomoStart" onclick="pomoToggle()">▶ Start</button>
          <button class="pomo-btn s" onclick="pomoReset()">↺ Reset</button>
        </div>
        <div class="pomo-sessions">Sessions completed: <span id="pomoSessions">0</span></div>
        <div class="pomo-dots" id="pomoDots">${[1,2,3,4].map(i=>`<div class="pomo-dot" id="pd${i}"></div>`).join('')}</div>
      </div>
    </div>`;
    let interval=null;
    window.pomoToggle=()=>{
      running=!running;
      document.getElementById('pomoStart').textContent=running?'⏸ Pause':'▶ Resume';
      if(running){
        interval=setInterval(()=>{
          secs--;
          const m=Math.floor(secs/60); const s=secs%60;
          document.getElementById('pomoDisplay').textContent=`${m}:${s.toString().padStart(2,'0')}`;
          const progress=secs/total;
          document.getElementById('pomoCircle').style.strokeDashoffset=(314*(1-progress)).toString();
          document.getElementById('pomoCircle').style.stroke=phase==='focus'?'var(--green)':'var(--gold)';
          if(secs<=0){
            clearInterval(interval); running=false;
            if(phase==='focus'){ sessions++; document.getElementById('pomoSessions').textContent=sessions; if(sessions<=4) document.getElementById('pd'+sessions).classList.add('done'); phase='break'; secs=5*60; document.getElementById('pomoPhase').textContent='BREAK TIME'; document.getElementById('pomoSub').textContent='Rest for 5 minutes'; addXP(20,'Pomodoro session'); showToast('🍅 Focus session done! Take a break.'); }
            else { phase='focus'; secs=25*60; document.getElementById('pomoPhase').textContent='FOCUS SESSION'; document.getElementById('pomoSub').textContent='Ready to focus'; showToast('Break over! Back to work 💪'); }
            document.getElementById('pomoStart').textContent='▶ Start';
          }
        },1000);
      } else { clearInterval(interval); }
    };
    window.pomoReset=()=>{ clearInterval(interval); running=false; phase='focus'; secs=25*60; document.getElementById('pomoDisplay').textContent='25:00'; document.getElementById('pomoCircle').style.strokeDashoffset='0'; document.getElementById('pomoStart').textContent='▶ Start'; document.getElementById('pomoSub').textContent='Ready to focus'; };
  }

  // FLASHCARDS
  function renderFlashcards(c){
    const allTopics=getAllTopics();
    const cards=[];
    allTopics.forEach(t=>{ if(t.keyFact) cards.push({front:`${t.subjectIcon} ${t.name}`,back:t.keyFact,subject:t.subjectName}); if(t.formula) cards.push({front:`📐 Formula: ${t.name}`,back:t.formula,subject:t.subjectName}); });
    const customCards=S.load('flashcards',[]);
    const allCards=[...cards,...customCards];
    let idx=0; let flipped=false;
    const render=()=>{
      const card=allCards[idx%allCards.length];
      c.innerHTML=`<div class="active-tool">
        <div class="tool-header"><h3>🃏 Flashcards</h3><button class="tool-close" onclick="document.getElementById('activeTool').classList.add('hidden')">✕</button></div>
        <div class="fc-count">${idx+1} / ${allCards.length} cards</div>
        <div class="fc-scene" onclick="flipCard()">
          <div class="fc-card${flipped?' flipped':''}" id="fcCard">
            <div class="fc-face">
              <div class="fc-face-label">${card.subject}</div>
              <div class="fc-face-text">${card.front}</div>
              <div class="fc-face-hint">Tap to reveal answer</div>
            </div>
            <div class="fc-face fc-back">
              <div class="fc-face-label">Answer</div>
              <div class="fc-face-text">${card.back}</div>
            </div>
          </div>
        </div>
        <div class="fc-controls">
          <button class="fc-btn wrong" onclick="nextCard(false)">✗ Again</button>
          <button class="fc-btn right" onclick="nextCard(true)">✓ Got it</button>
        </div>
        <div class="fc-add">
          <p>+ Add your own card</p>
          <input id="fcFront" type="text" placeholder="Question / Term..."/>
          <input id="fcBack" type="text" placeholder="Answer / Definition..."/>
          <button class="btn-sm-primary" onclick="addFlashcard()">Add Card</button>
        </div>
      </div>`;
      window.flipCard=()=>{ flipped=!flipped; document.getElementById('fcCard').classList.toggle('flipped',flipped); };
      window.nextCard=(ok)=>{ if(ok) addXP(3,'Flashcard'); idx++; flipped=false; render(); };
      window.addFlashcard=()=>{
        const f=document.getElementById('fcFront').value.trim();
        const b=document.getElementById('fcBack').value.trim();
        if(!f||!b) return;
        const custom=S.load('flashcards',[]); custom.push({front:f,back:b,subject:'My Cards'}); S.save('flashcards',custom);
        allCards.push({front:f,back:b,subject:'My Cards'}); showToast('Card added!'); render();
      };
    };
    render();
  }

  // FORMULA SOLVER
  function renderFormulaSolver(c){
    const formulas=[
      { name:'Quadratic Formula', vars:[{k:'a',l:'Coefficient a'},{k:'b',l:'Coefficient b'},{k:'c',l:'Coefficient c'}], solve:v=>{ const d=v.b*v.b-4*v.a*v.c; if(d<0) return {ans:'No real roots (Δ<0)',steps:`Discriminant = ${d} < 0 → no real solutions`}; const r1=((-v.b+Math.sqrt(d))/(2*v.a)).toFixed(4); const r2=((-v.b-Math.sqrt(d))/(2*v.a)).toFixed(4); return {ans:`x = ${r1} or x = ${r2}`,steps:`Δ = b²-4ac = ${d}\n√Δ = ${Math.sqrt(d).toFixed(4)}\nx = (-${v.b} ± ${Math.sqrt(d).toFixed(3)}) / ${2*v.a}`}; } },
      { name:"Newton's 2nd Law (F=ma)", vars:[{k:'m',l:'Mass (kg)'},{k:'a',l:'Acceleration (m/s²)'}], solve:v=>({ans:`F = ${(v.m*v.a).toFixed(2)} N`,steps:`F = m × a = ${v.m} × ${v.a} = ${(v.m*v.a).toFixed(2)} N`}) },
      { name:'Weight (W=mg)', vars:[{k:'m',l:'Mass (kg)'}], solve:v=>({ans:`W = ${(v.m*9.8).toFixed(2)} N`,steps:`W = m × g = ${v.m} × 9.8 = ${(v.m*9.8).toFixed(2)} N`}) },
      { name:'Kinetic Energy (KE=½mv²)', vars:[{k:'m',l:'Mass (kg)'},{k:'v',l:'Velocity (m/s)'}], solve:v=>({ans:`KE = ${(0.5*v.m*v.v*v.v).toFixed(2)} J`,steps:`KE = ½mv² = 0.5 × ${v.m} × ${v.v}² = ${(0.5*v.m*v.v*v.v).toFixed(2)} J`}) },
      { name:'Ohm\'s Law (V=IR)', vars:[{k:'I',l:'Current I (A)'},{k:'R',l:'Resistance R (Ω)'}], solve:v=>({ans:`V = ${(v.I*v.R).toFixed(2)} V`,steps:`V = I × R = ${v.I} × ${v.R} = ${(v.I*v.R).toFixed(2)} V`}) },
      { name:'Circle Area', vars:[{k:'r',l:'Radius r'}], solve:v=>({ans:`A = ${(Math.PI*v.r*v.r).toFixed(4)}`,steps:`A = πr² = π × ${v.r}² = ${(Math.PI*v.r*v.r).toFixed(4)}`}) }
    ];
    let sel=0;
    const render=()=>{
      const f=formulas[sel];
      c.innerHTML=`<div class="active-tool">
        <div class="tool-header"><h3>📐 Formula Solver</h3><button class="tool-close" onclick="document.getElementById('activeTool').classList.add('hidden')">✕</button></div>
        <select class="fs-select" onchange="selFormula(this.value)">${formulas.map((f,i)=>`<option value="${i}"${i===sel?' selected':''}>${f.name}</option>`).join('')}</select>
        ${f.vars.map(v=>`<div class="fs-input-row"><label>${v.l}</label><input type="number" id="fs_${v.k}" placeholder="Enter ${v.k}"/></div>`).join('')}
        <button class="fs-solve-btn" onclick="solveFormula()">Calculate →</button>
        <div class="fs-result hidden" id="fsResult"><div class="fs-answer" id="fsAnswer"></div><div class="fs-steps" id="fsSteps"></div></div>
      </div>`;
      window.selFormula=i=>{ sel=parseInt(i); render(); };
      window.solveFormula=()=>{
        const vals={};
        f.vars.forEach(v=>{ vals[v.k]=parseFloat(document.getElementById('fs_'+v.k).value)||0; });
        const result=f.solve(vals);
        document.getElementById('fsAnswer').textContent='✅ '+result.ans;
        document.getElementById('fsSteps').innerHTML='Steps:<br/>'+result.steps.replace(/\n/g,'<br/>');
        document.getElementById('fsResult').classList.remove('hidden');
        addXP(2,'Formula solved');
      };
    };
    render();
  }

  // MY NOTES
  function renderMyNotes(c){
    const refresh=()=>{
      c.innerHTML=`<div class="active-tool">
        <div class="tool-header"><h3>📝 My Notes</h3><button class="tool-close" onclick="document.getElementById('activeTool').classList.add('hidden')">✕</button></div>
        <div class="notes-form">
          <select id="noteSubject">${CONTENT.subjects.map(s=>`<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}</select>
          <textarea id="noteText" placeholder="Write your note here... (key facts, reminders, anything you want to remember)"></textarea>
          <button class="btn-sm-primary" onclick="App.saveNote()">Save Note</button>
        </div>
        <div style="margin-top:14px">${ud.notes.length?ud.notes.slice(-20).reverse().map((n,i)=>`
          <div class="note-item">
            <div class="note-sub">${CONTENT.subjects.find(s=>s.id===n.subject)?.icon||'📝'} ${n.subject}</div>
            <div class="note-text">${n.text}</div>
            <div style="display:flex;justify-content:space-between;margin-top:5px"><span class="note-date">${new Date(n.date).toLocaleDateString()}</span><button onclick="App.deleteNote(${ud.notes.length-1-i})" style="background:none;border:none;color:var(--red);cursor:pointer;font-size:.75rem">Delete</button></div>
          </div>`).join(''):'<p style="color:var(--ink4);font-size:.82rem">No notes yet. Start writing!</p>'}</div>
      </div>`;
    };
    refresh();
    window.noteRefresh=refresh;
  }

  function saveNote(){
    const subject=document.getElementById('noteSubject')?.value;
    const text=document.getElementById('noteText')?.value.trim();
    if(!text) return;
    ud.notes.push({subject,text,date:Date.now()});
    saveUD(); showToast('📝 Note saved!');
    if(window.noteRefresh) window.noteRefresh();
  }

  function deleteNote(idx){
    ud.notes.splice(idx,1); saveUD();
    if(window.noteRefresh) window.noteRefresh();
  }

  // STUDY PLANNER
  function renderStudyPlanner(c){
    const days=7;
    const allTopics=getAllTopics();
    const incomplete=allTopics.filter(t=>!ud.topicsCompleted.includes(t.id));
    const perDay=Math.ceil(incomplete.length/days);
    c.innerHTML=`<div class="active-tool">
      <div class="tool-header"><h3>📅 Study Planner</h3><button class="tool-close" onclick="document.getElementById('activeTool').classList.add('hidden')">✕</button></div>
      <div class="planner-stats">
        <div class="ps-stat"><div class="ps-num">${ud.topicsCompleted.length}</div><div class="ps-label">Done</div></div>
        <div class="ps-stat"><div class="ps-num">${incomplete.length}</div><div class="ps-label">Remaining</div></div>
        <div class="ps-stat"><div class="ps-num">${perDay}</div><div class="ps-label">Per Day</div></div>
      </div>
      ${Array.from({length:days},(_,i)=>{
        const date=new Date(); date.setDate(date.getDate()+i);
        const isToday=i===0;
        const dayTopics=incomplete.slice(i*2,(i+1)*2);
        return `<div class="plan-day${isToday?' today':''}">
          <div class="plan-date">${date.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})} ${isToday?'<span class="today-badge">TODAY</span>':''}</div>
          <div class="plan-topics">${dayTopics.length?dayTopics.map(t=>`${t.subjectIcon} ${t.name}`).join('<br/>'):'🎉 Rest day or catch-up'}</div>
        </div>`;
      }).join('')}
    </div>`;
  }

  // BOOKMARKS
  function renderBookmarks(c){
    const allT=getAllTopics();
    const bookmarked=allT.filter(t=>ud.bookmarks.includes(t.id));
    c.innerHTML=`<div class="active-tool">
      <div class="tool-header"><h3>📌 Bookmarks</h3><button class="tool-close" onclick="document.getElementById('activeTool').classList.add('hidden')">✕</button></div>
      ${bookmarked.length?bookmarked.map(t=>`
        <div class="topic-card" onclick="App.openTopic('${t.subjectId}','${t.id}')">
          <div class="tc-ico">📌</div>
          <div class="tc-info"><div class="tc-name">${t.name}</div><div class="tc-meta">${t.subjectIcon} ${t.subjectName}</div></div>
          <div class="tc-status">${ud.topicsCompleted.includes(t.id)?'✅ Done':'Read →'}</div>
        </div>`).join(''):'<p style="color:var(--ink4);font-size:.85rem">No bookmarks yet. Tap 📌 while reading a topic to bookmark it.</p>'}
    </div>`;
  }

  // SUMMARIES
  function renderSummaries(c){
    c.innerHTML=`<div class="active-tool">
      <div class="tool-header"><h3>📊 Topic Summaries</h3><button class="tool-close" onclick="document.getElementById('activeTool').classList.add('hidden')">✕</button></div>
      ${CONTENT.subjects.filter(s=>s.units.length).map(s=>`
        <div class="summary-box">
          <h3>${s.icon} ${s.name}</h3>
          ${s.units.map(u=>`<div style="margin-bottom:10px"><strong style="font-size:.78rem;color:var(--ink3);text-transform:uppercase;letter-spacing:.5px">${u.name}</strong><ul class="summary-bullets">${u.topics.map(t=>`<li><strong>${t.name}:</strong> ${t.content?.simple?.substring(0,100)||'Content coming soon.'}...</li>`).join('')}</ul></div>`).join('')}
        </div>`).join('')}
    </div>`;
  }

  // EMERGENCY MODE
  function openEmergency(){
    const days=ud.examDate?Math.ceil((new Date(ud.examDate)-new Date())/(1000*60*60*24)):7;
    document.getElementById('emDaysLeft').textContent=Math.max(0,days)+' DAYS';
    const overlay=document.getElementById('emergencyOverlay');
    overlay.classList.remove('hidden');
    const allT=getAllTopics();
    const incomplete=allT.filter(t=>!ud.topicsCompleted.includes(t.id));
    const priority=incomplete.slice(0,6);
    document.getElementById('emContent').innerHTML=`
      <p style="color:rgba(255,255,255,.55);font-size:.82rem;margin-bottom:16px">Focused rapid revision — highest priority topics only</p>
      ${priority.map((t,i)=>`
        <div class="em-card">
          <div class="em-priority">${i<2?'🔴 CRITICAL':'🟡 HIGH'} PRIORITY</div>
          <div class="em-topic">${t.subjectIcon} ${t.name}</div>
          <div class="em-summary">${t.content?.simple||'Review this topic carefully.'}</div>
          <div class="em-must"><strong>⭐ KEY FACT</strong><p>${t.keyFact||'Review the notes carefully.'}</p></div>
          ${t.formula?`<div class="formula-box" style="margin-top:8px;font-size:.82rem">${t.formula}</div>`:''}
          <div class="em-actions">
            <button class="em-btn study" onclick="App.openTopic('${t.subjectId}','${t.id}')">📖 Study</button>
            <button class="em-btn quiz" onclick="App.startTopicQuizEM('${t.subjectId}','${t.id}')">🧪 Quiz</button>
          </div>
        </div>`).join('')}
      ${!priority.length?'<p style="color:rgba(255,255,255,.5);text-align:center;padding:20px">🎉 All topics completed! You\'re ready for the exam!</p>':''}`;
  }

  function startTopicQuizEM(subjectId, topicId){
    document.getElementById('emergencyOverlay').classList.add('hidden');
    const sub=CONTENT.subjects.find(s=>s.id===subjectId);
    if(!sub) return;
    const topic=getAllTopics().find(t=>t.id===topicId);
    if(topic) startTopicQuiz(topic, subjectId);
  }

  // ==================== REMINDERS ====================
  function openReminders(){
    document.getElementById('remindersOverlay').classList.remove('hidden');
    renderRemindersList();
  }
  function closeReminders(){ document.getElementById('remindersOverlay').classList.add('hidden'); }

  function saveReminder(){
    const title=document.getElementById('remTitle').value.trim();
    const dt=document.getElementById('remDateTime').value;
    const type=document.getElementById('remType').value;
    if(!title||!dt){ showToast('Please fill in all fields'); return; }
    ud.reminders.push({ id:Date.now(), title, dt, type, active:true });
    saveUD(); showToast('🔔 Reminder set!');
    document.getElementById('remTitle').value='';
    document.getElementById('remDateTime').value='';
    renderRemindersList();
  }

  function renderRemindersList(){
    const c=document.getElementById('remindersList');
    if(!c) return;
    const typeIcons={ study:'📖', quiz:'🧪', revision:'🔄', exam:'📋' };
    const upcoming=ud.reminders.filter(r=>new Date(r.dt)>new Date()).sort((a,b)=>new Date(a.dt)-new Date(b.dt));
    c.innerHTML=upcoming.length?upcoming.map(r=>`
      <div class="reminder-item">
        <span class="rem-ico">${typeIcons[r.type]||'🔔'}</span>
        <div class="rem-info"><div class="rem-title">${r.title}</div><div class="rem-time">${new Date(r.dt).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</div></div>
        <button class="rem-del" onclick="App.deleteReminder(${r.id})">🗑</button>
      </div>`).join(''):'<p style="color:var(--ink4);font-size:.82rem">No upcoming reminders.</p>';
  }

  function deleteReminder(id){ ud.reminders=ud.reminders.filter(r=>r.id!==id); saveUD(); renderRemindersList(); showToast('Reminder deleted'); }

  function checkReminders(){
    const now=new Date();
    ud.reminders.forEach(r=>{
      const dt=new Date(r.dt);
      if(Math.abs(dt-now)<60000 && r.active){ showToast(`🔔 Reminder: ${r.title}`); r.active=false; }
    });
    saveUD();
    setTimeout(checkReminders, 60000);
  }

  // ==================== SEARCH ====================
  function setupSearch(){
    document.getElementById('searchClose')?.addEventListener('click',closeSearch);
    document.getElementById('searchInput')?.addEventListener('input',e=>runSearch(e.target.value));
  }

  function openSearch(){
    document.getElementById('searchOverlay').classList.remove('hidden');
    setTimeout(()=>document.getElementById('searchInput')?.focus(),100);
    state.searchOpen=true;
  }

  function closeSearch(){
    document.getElementById('searchOverlay').classList.add('hidden');
    document.getElementById('searchInput').value='';
    document.getElementById('searchResults').innerHTML='';
    state.searchOpen=false;
  }

  function runSearch(q){
    const c=document.getElementById('searchResults');
    if(!q.trim()){ c.innerHTML=''; return; }
    const ql=q.toLowerCase();
    const results=[];
    CONTENT.subjects.forEach(s=>s.units.forEach(u=>u.topics.forEach(t=>{
      if(t.name.toLowerCase().includes(ql)||t.content?.standard?.toLowerCase().includes(ql)||s.name.toLowerCase().includes(ql)){
        results.push({subject:s,topic:t});
      }
    })));
    // Search peers
    const peerResults=MOCK_PEERS.filter(p=>p.name.toLowerCase().includes(ql)||p.school.toLowerCase().includes(ql));
    c.innerHTML=[
      ...results.slice(0,6).map(r=>`<div class="sri" onclick="App.closeSearch();App.openTopic('${r.subject.id}','${r.topic.id}')"><div class="sri-sub">${r.subject.icon} ${r.subject.name}</div><div class="sri-topic">${r.topic.name}</div><div class="sri-preview">${r.topic.content?.simple?.substring(0,80)||''}...</div></div>`),
      ...peerResults.slice(0,3).map(p=>`<div class="sri" onclick="App.closeSearch();App.navigateTo('Social')"><div class="sri-sub">👤 Student</div><div class="sri-topic">${p.name}</div><div class="sri-preview">${p.school} · Expert in ${p.strong.join(', ')}</div></div>`)
    ].join('')||'<p style="color:rgba(255,255,255,.5);font-size:.85rem;padding:8px">No results found for "'+q+'"</p>';
  }

  // ==================== DARK MODE ====================
  function setupDarkMode(){
    const saved=S.load('darkMode',false);
    setDarkMode(saved);
  }
  function setDarkMode(on){
    document.body.setAttribute('data-dark',on?'true':'false');
    S.save('darkMode',on);
  }

  // ==================== OFFLINE ====================
  function setupOffline(){
    const update=()=>{ const b=document.getElementById('offlineBanner'); if(b) b.classList.toggle('show',!navigator.onLine); };
    window.addEventListener('online',update); window.addEventListener('offline',update); update();
  }

  function setupServiceWorker(){
    if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }
  }

  function setupExternalListeners(){
    // Text size restore
    const ts=S.load('textSize',1);
    state.textSizeLevel=ts;
    const sizes=[14,16,18]; document.body.style.fontSize=sizes[ts]+'px';
  }

  // ==================== CELEBRATION ====================
  function celebrate(emoji, title, msg){
    document.getElementById('celebEmoji').textContent=emoji;
    document.getElementById('celebTitle').textContent=title;
    document.getElementById('celebMsg').textContent=msg;
    document.getElementById('celebOverlay').classList.remove('hidden');
    // Confetti
    const c=document.getElementById('confetti');
    c.innerHTML='';
    const colors=['#3dbf70','#f5c040','#ff6b6b','#2255cc','#ff9f43'];
    for(let i=0;i<25;i++){
      const p=document.createElement('div');
      const size=6+Math.random()*8;
      p.style.cssText=`position:absolute;width:${size}px;height:${size}px;background:${colors[Math.floor(Math.random()*colors.length)]};left:${Math.random()*100}%;animation:confettiFall ${1.5+Math.random()}s ${Math.random()}s linear forwards;border-radius:${Math.random()>0.5?'50%':'2px'};transform:rotate(${Math.random()*360}deg)`;
      c.appendChild(p);
    }
  }

  function closeCelebration(){ document.getElementById('celebOverlay').classList.add('hidden'); }

  // ==================== TOAST ====================
  function showToast(msg,dur=3000){
    const t=document.getElementById('toast');
    t.textContent=msg; t.classList.add('show');
    setTimeout(()=>t.classList.remove('show'),dur);
  }

  // ==================== Q&A ====================
  function openPostQ(){ document.getElementById('postQOverlay').classList.remove('hidden'); }
  function closePostQ(){ document.getElementById('postQOverlay').classList.add('hidden'); }

  function submitQuestion(){
    const subject=document.getElementById('qaSubjectSel').value;
    const text=document.getElementById('qaText').value.trim();
    if(!text){ showToast('Please write your question'); return; }
    const qa=S.load('qaItems',[]);
    qa.unshift({ id:Date.now(), subject, question:text, askedBy:ud.name||'Anonymous', school:ud.school||'', answers:[], date:Date.now() });
    S.save('qaItems',qa);
    document.getElementById('qaText').value='';
    closePostQ();
    showToast('✅ Question posted! +10 XP');
    addXP(10,'Posted a question');
    Social.renderQA?.();
  }

  // ==================== PUBLIC API ====================
  return {
    init, navigateTo, openSubject, openTopic, setExplainLevel,
    answerChallenge, answerInlineQ, toggleBookmark, saveSchool, generateParentReport, shareProgress,
    startQuiz, startSubjectQuiz, startTopicQuiz, showSubjectPicker, startTimedExam, startTopicQuizEM,
    closeReview, showReview, openPastPaper, closePastPaper, submitPastPaper, savePPAnswer,
    renderQuizLanding, renderProgress, renderProfile, markRevised,
    openTool, saveNote, deleteNote, openReminders, closeReminders, saveReminder, deleteReminder,
    openSearch, closeSearch, setDarkMode, setTextSize,
    celebrate, closeCelebration, showToast,
    openPostQ, closePostQ, submitQuestion, openEmergency,
    getUserData:()=>ud, saveUD, addXP, markTopicComplete
  };
})();

// Auto-init
document.addEventListener('DOMContentLoaded',()=>App.init());
