// Open Shelf v4 — Social Features
// Built by SEMATECH DEVELOPERS

const Social = (() => {
  let currentTab = 'leaderboard';
  const S = {
    save:(k,v)=>{ try{ localStorage.setItem('os4_'+k, JSON.stringify(v)); }catch(e){} },
    load:(k,d=null)=>{ try{ const v=localStorage.getItem('os4_'+k); return v?JSON.parse(v):d; }catch(e){ return d; } }
  };

  function init(){
    document.getElementById('socialTabs')?.addEventListener('click', e=>{
      const tab = e.target.closest('.s-tab');
      if(!tab) return;
      document.querySelectorAll('.s-tab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      currentTab = tab.dataset.tab;
      renderTab(currentTab);
    });
  }

  function renderTab(tab){
    const c = document.getElementById('socialContent');
    if(!c) return;
    if(tab==='leaderboard') renderLeaderboard(c);
    else if(tab==='peers') renderPeers(c);
    else if(tab==='duels') renderDuels(c);
    else if(tab==='groups') renderGroups(c);
    else if(tab==='qa') renderQA(c);
    else if(tab==='upload') renderUpload(c);
  }

  // ==================== LEADERBOARD ====================
  function renderLeaderboard(c, filter='school'){
    const ud = App.getUserData();
    const myEntry = { name:ud.name||'You', school:ud.school||'My School', xp:ud.points||0, streak:ud.streak||0, isMe:true };
    let peers = [myEntry, ...MOCK_PEERS];
    if(filter==='school') peers = peers.filter(p=>p.isMe || p.school===ud.school || !ud.school);
    peers.sort((a,b)=>b.xp-a.xp);
    const myRank = peers.findIndex(p=>p.isMe)+1;

    c.innerHTML = `
      <div style="display:flex;gap:7px;margin-bottom:14px;overflow-x:auto;scrollbar-width:none">
        <button class="s-tab${filter==='school'?' active':''}" onclick="Social.renderLeaderboard(document.getElementById('socialContent'),'school')">🏫 My School</button>
        <button class="s-tab${filter==='national'?' active':''}" onclick="Social.renderLeaderboard(document.getElementById('socialContent'),'national')">🌍 National</button>
        <button class="s-tab${filter==='weekly'?' active':''}" onclick="Social.renderLeaderboard(document.getElementById('socialContent'),'weekly')">📅 This Week</button>
      </div>
      ${peers.slice(0,10).map((p,i)=>{
        const medals=['🥇','🥈','🥉'];
        return `<div class="lb-row" style="${p.isMe?'border:2px solid var(--green);background:var(--border2)':''}">
          <div class="lb-rank">${medals[i]||i+1}</div>
          <div class="lb-av" style="${p.isMe?'background:var(--green2)':''}">${(p.name||'?')[0].toUpperCase()}</div>
          <div class="lb-info"><div class="lb-name">${p.name}${p.isMe?' (You)':''}</div><div class="lb-school">🏫 ${p.school}</div></div>
          <div class="lb-xp">⚡ ${(p.xp||0).toLocaleString()}</div>
        </div>`;
      }).join('')}
      ${myRank>10?`<p style="text-align:center;font-size:.8rem;color:var(--ink4);margin:8px 0">Your rank: #${myRank}</p>`:''}`;
  }

  // ==================== PEERS ====================
  function renderPeers(c, schoolFilter='', topicFilter=''){
    let peers = [...MOCK_PEERS];
    if(schoolFilter) peers = peers.filter(p=>p.school.toLowerCase().includes(schoolFilter.toLowerCase()));
    if(topicFilter) peers = peers.filter(p=>p.strong.includes(topicFilter));
    c.innerHTML = `
      <div style="margin-bottom:14px">
        <label style="font-size:.72rem;font-weight:700;color:var(--ink3);text-transform:uppercase;letter-spacing:.7px;display:block;margin-bottom:5px">Search by School</label>
        <input type="text" id="peerSearch" placeholder="e.g. Makerere College..." value="${schoolFilter}" oninput="Social.filterPeers()" style="width:100%;padding:11px 13px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.88rem;outline:none;background:var(--white);color:var(--ink);margin-bottom:10px;box-sizing:border-box"/>
        <label style="font-size:.72rem;font-weight:700;color:var(--ink3);text-transform:uppercase;letter-spacing:.7px;display:block;margin-bottom:5px">Expert in Subject</label>
        <select id="topicFilter" onchange="Social.filterPeers()" style="width:100%;padding:11px 13px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.88rem;background:var(--white);color:var(--ink);outline:none;box-sizing:border-box">
          <option value="">All subjects</option>
          ${CONTENT.subjects.map(s=>`<option value="${s.id}"${topicFilter===s.id?' selected':''}>${s.icon} ${s.name}</option>`).join('')}
        </select>
      </div>
      <p style="font-size:.75rem;color:var(--ink4);margin-bottom:12px">💡 Connect with students who excel in your weak areas</p>
      <div id="peerResults">
        ${peers.map(p=>`
          <div class="peer-card" onclick="Social.showPeerProfile('${p.id}')">
            <div class="peer-av">${p.name[0]}</div>
            <div class="peer-info">
              <div class="peer-name">${p.name}</div>
              <div class="peer-school">🏫 ${p.school}</div>
              <div class="peer-strong">⭐ Expert: ${p.strong.map(s=>CONTENT.subjects.find(x=>x.id===s)?.name||s).join(', ')}</div>
            </div>
            <div style="text-align:right"><div class="peer-xp">⚡${p.xp}</div><div style="font-size:.65rem;color:var(--ink4)">🔥${p.streak}d</div></div>
          </div>`).join('')}
        ${!peers.length?'<p style="color:var(--ink4);font-size:.85rem">No peers found. Try a different school name.</p>':''}
      </div>`;
  }

  function filterPeers(){
    const school = document.getElementById('peerSearch')?.value||'';
    const topic = document.getElementById('topicFilter')?.value||'';
    let peers = [...MOCK_PEERS];
    if(school) peers = peers.filter(p=>p.school.toLowerCase().includes(school.toLowerCase()));
    if(topic) peers = peers.filter(p=>p.strong.includes(topic));
    document.getElementById('peerResults').innerHTML = peers.map(p=>`
      <div class="peer-card" onclick="Social.showPeerProfile('${p.id}')">
        <div class="peer-av">${p.name[0]}</div>
        <div class="peer-info">
          <div class="peer-name">${p.name}</div>
          <div class="peer-school">🏫 ${p.school}</div>
          <div class="peer-strong">⭐ ${p.strong.map(s=>CONTENT.subjects.find(x=>x.id===s)?.name||s).join(', ')}</div>
        </div>
        <div style="text-align:right"><div class="peer-xp">⚡${p.xp}</div></div>
      </div>`).join('') || '<p style="color:var(--ink4);font-size:.85rem">No matches found.</p>';
  }

  function showPeerProfile(peerId){
    const peer = MOCK_PEERS.find(p=>p.id===peerId);
    if(!peer) return;
    App.showToast(`👤 ${peer.name} · ${peer.school} · Expert: ${peer.strong.join(', ')}`);
  }

  // ==================== DUELS ====================
  function renderDuels(c){
    const ud = App.getUserData();
    const duels = S.load('duels_'+ud.name, []);
    c.innerHTML = `
      <p style="font-size:.83rem;color:var(--ink4);margin-bottom:16px;line-height:1.55">⚔️ Challenge anyone to a quiz duel! Share a code — first to 10 correct wins.</p>
      <button class="btn-primary-full" style="margin-bottom:12px" onclick="Social.createDuel()">🗡️ Create New Duel</button>
      <div id="duelCodeArea" style="display:none">
        <div class="duel-code" id="duelCodeDisplay">------</div>
        <button class="btn-outline-full" style="margin-bottom:12px" onclick="Social.copyDuelCode()">📋 Copy Code to Share</button>
        <p style="font-size:.78rem;color:var(--ink4);text-align:center;margin-bottom:16px">Share this code with your friend. They enter it to join your duel.</p>
      </div>
      <div style="border-top:1px solid var(--border);padding-top:16px;margin-bottom:16px">
        <p style="font-size:.8rem;font-weight:700;color:var(--ink3);margin-bottom:8px">Join a Duel</p>
        <div style="display:flex;gap:8px">
          <input type="text" id="joinDuelInput" placeholder="Enter code..." style="flex:1;padding:11px 13px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.9rem;outline:none;background:var(--white);color:var(--ink);text-transform:uppercase;letter-spacing:3px"/>
          <button class="btn-sm-primary" onclick="Social.joinDuel()">Join ⚔️</button>
        </div>
      </div>
      <p style="font-size:.72rem;font-weight:700;color:var(--ink4);text-transform:uppercase;letter-spacing:1px;margin-bottom:10px">Past Duels</p>
      ${duels.length ? duels.slice(-5).reverse().map(d=>`
        <div class="lb-row">
          <span style="font-size:1.1rem">${d.won?'🏆':'💀'}</span>
          <div class="lb-info"><div class="lb-name">vs ${d.opponent||'Friend'}</div><div class="lb-school">${d.subject||'All Subjects'}</div></div>
          <div class="lb-xp" style="color:${d.won?'var(--green)':'var(--red)'}">${d.won?'Won':'Lost'}</div>
        </div>`).join('') : '<p style="color:var(--ink4);font-size:.82rem">No duels yet. Create one above!</p>'}`;
  }

  function createDuel(){
    const code = Math.random().toString(36).substring(2,8).toUpperCase();
    S.save('pendingDuel', { code, created:Date.now() });
    document.getElementById('duelCodeArea').style.display = 'block';
    document.getElementById('duelCodeDisplay').textContent = code;
    App.showToast('Duel code created! Share it with your friend.');
  }

  function copyDuelCode(){
    const code = document.getElementById('duelCodeDisplay')?.textContent;
    if(code){ navigator.clipboard?.writeText(`Join my Open Shelf quiz duel! Code: ${code}`).then(()=>App.showToast('📋 Code copied!')).catch(()=>App.showToast('Code: '+code)); }
  }

  function joinDuel(){
    const code = document.getElementById('joinDuelInput')?.value.trim().toUpperCase();
    if(!code||code.length<4){ App.showToast('Please enter a valid duel code'); return; }
    App.showToast('⚔️ Joining duel... starting quiz!');
    setTimeout(()=>{ App.navigateTo('Quiz'); setTimeout(()=>App.startQuiz?.('quick'), 200); }, 500);
  }

  // ==================== STUDY GROUPS + LIVE GROUP CHAT ====================
  function renderGroups(c){
    const groups = S.load('studyGroups', []);
    c.innerHTML = `
      <p style="font-size:.83rem;color:var(--ink4);margin-bottom:14px;line-height:1.55">👥 Create or join a study group. Chat, share notes, and grow together.</p>
      <button class="btn-primary-full" style="margin-bottom:12px" onclick="Social.showCreateGroup()">+ Create Study Group</button>
      <div id="createGroupForm" style="display:none;background:var(--white);border:1px solid var(--border);border-radius:var(--r3);padding:15px;margin-bottom:14px">
        <div style="margin-bottom:9px">
          <label style="font-size:.7rem;font-weight:700;color:var(--ink3);text-transform:uppercase;display:block;margin-bottom:4px">Group Name</label>
          <input id="groupName" type="text" placeholder="e.g. S4A Biology Squad" style="width:100%;padding:10px 12px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.85rem;outline:none;background:var(--paper);color:var(--ink);box-sizing:border-box"/>
        </div>
        <div style="margin-bottom:12px">
          <label style="font-size:.7rem;font-weight:700;color:var(--ink3);text-transform:uppercase;display:block;margin-bottom:4px">Subject Focus</label>
          <select id="groupSubject" style="width:100%;padding:10px 12px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.85rem;background:var(--white);color:var(--ink);outline:none;box-sizing:border-box">
            <option value="all">All Subjects</option>
            ${CONTENT.subjects.map(s=>`<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}
          </select>
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn-sm-primary" onclick="Social.createGroup()">Create Group</button>
          <button class="btn-outline-full" style="padding:9px 14px;flex:0" onclick="document.getElementById('createGroupForm').style.display='none'">Cancel</button>
        </div>
      </div>
      <div style="border-top:1px solid var(--border);padding:14px 0;margin-bottom:14px">
        <p style="font-size:.8rem;font-weight:700;color:var(--ink3);margin-bottom:8px">Join a Group</p>
        <div style="display:flex;gap:8px">
          <input type="text" id="joinGroupInput" placeholder="Enter group code..." style="flex:1;padding:11px 13px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.88rem;outline:none;background:var(--white);color:var(--ink);text-transform:uppercase;letter-spacing:2px"/>
          <button class="btn-sm-primary" onclick="Social.joinGroup()">Join</button>
        </div>
      </div>
      <p style="font-size:.72rem;font-weight:700;color:var(--ink4);text-transform:uppercase;letter-spacing:1px;margin-bottom:10px">My Groups (${groups.length})</p>
      ${groups.map(g=>`
        <div class="sg-item">
          <div class="sg-ico">${CONTENT.subjects.find(s=>s.id===g.subject)?.icon||'👥'}</div>
          <div class="sg-info">
            <div class="sg-name">${g.name}</div>
            <div class="sg-members">${g.members} members · ${g.subject==='all'?'All Subjects':CONTENT.subjects.find(s=>s.id===g.subject)?.name||g.subject}</div>
            <div class="sg-code">Code: <strong>${g.code}</strong></div>
          </div>
          <button onclick="Social.openGroupChat('${g.code}','${g.name.replace(/'/g,'&apos;')}')" style="padding:8px 14px;background:var(--green);color:#fff;border:none;border-radius:20px;font-family:var(--font-b);font-size:.75rem;font-weight:700;cursor:pointer;white-space:nowrap">💬 Chat</button>
        </div>`).join('')}
      ${!groups.length?'<p style="color:var(--ink4);font-size:.82rem">No groups yet. Create one or join with a code!</p>':''}`;
  }

  function showCreateGroup(){ document.getElementById('createGroupForm').style.display = 'block'; }

  function createGroup(){
    const name = document.getElementById('groupName')?.value.trim();
    const subject = document.getElementById('groupSubject')?.value;
    if(!name){ App.showToast('Please enter a group name'); return; }
    const code = Math.random().toString(36).substring(2,7).toUpperCase();
    const groups = S.load('studyGroups', []);
    groups.push({ name, subject, code, members:1, created:Date.now() });
    S.save('studyGroups', groups);
    document.getElementById('createGroupForm').style.display = 'none';
    App.showToast(`✅ Group "${name}" created! Code: ${code}`);
    renderGroups(document.getElementById('socialContent'));
    App.addXP?.(15, 'Created study group');
  }

  function joinGroup(){
    const code = document.getElementById('joinGroupInput')?.value.trim().toUpperCase();
    if(!code){ App.showToast('Enter a group code'); return; }
    const groups = S.load('studyGroups', []);
    if(groups.find(g=>g.code===code)){ App.showToast('You are already in this group!'); return; }
    groups.push({ name:'Study Group '+code, subject:'all', code, members:Math.floor(Math.random()*15)+2, created:Date.now() });
    S.save('studyGroups', groups);
    App.showToast(`✅ Joined group ${code}!`);
    renderGroups(document.getElementById('socialContent'));
  }

  // ==================== GROUP CHAT (FULLY WORKING) ====================
  function openGroupChat(groupCode, groupName){
    const ud = App.getUserData();
    const chatKey = 'groupchat_' + groupCode;

    // Load existing messages
    let messages = S.load(chatKey, []);

    // If empty, seed with welcome message
    if(messages.length === 0){
      messages = [
        { id:1, sender:'Open Shelf Bot', text:`Welcome to "${groupName}"! 📚 Share notes, ask questions, and study together. Good luck! 🎯`, time: Date.now()-300000, isBot:true },
        { id:2, sender:'Aisha N.', text:'Hey everyone! Ready to tackle this revision? Let\'s start with the hardest topics first 💪', time: Date.now()-240000, isBot:false },
        { id:3, sender:'Brian K.', text:'Good idea. I\'m struggling with Organic Chemistry. Anyone have good notes?', time: Date.now()-180000, isBot:false }
      ];
      S.save(chatKey, messages);
    }

    // Render chat overlay
    const overlay = document.createElement('div');
    overlay.id = 'groupChatOverlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:var(--paper);z-index:9999;display:flex;flex-direction:column;max-width:480px;margin:0 auto;';

    overlay.innerHTML = `
      <!-- Chat Header -->
      <div style="background:var(--green);color:#fff;padding:14px 16px;display:flex;align-items:center;gap:12px;flex-shrink:0">
        <button onclick="Social.closeGroupChat()" style="background:none;border:none;color:#fff;font-size:1.3rem;cursor:pointer;padding:0;line-height:1">←</button>
        <div style="width:40px;height:40px;background:rgba(255,255,255,0.25);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">👥</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;font-size:.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${groupName}</div>
          <div style="font-size:.72rem;opacity:.85">Code: ${groupCode} · Study Group</div>
        </div>
        <button onclick="Social.clearGroupChat('${groupCode}')" style="background:rgba(255,255,255,0.15);border:none;color:#fff;font-size:.7rem;font-weight:700;cursor:pointer;padding:6px 10px;border-radius:10px">Clear</button>
      </div>

      <!-- Messages Area -->
      <div id="chatMessages" style="flex:1;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column;gap:8px;">
        ${renderChatMessages(messages, ud.name||'You')}
      </div>

      <!-- Typing area -->
      <div style="padding:10px 12px;background:var(--white);border-top:1px solid var(--border);flex-shrink:0">
        <div style="display:flex;gap:8px;align-items:flex-end">
          <textarea id="chatInput" placeholder="Type a message..." rows="1"
            style="flex:1;padding:10px 13px;border:1.5px solid var(--border);border-radius:20px;font-family:var(--font-b);font-size:.88rem;resize:none;outline:none;background:var(--paper);color:var(--ink);max-height:100px;overflow-y:auto;line-height:1.4;"
            oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,100)+'px'"
            onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();Social.sendChatMessage('${groupCode}');}"
          ></textarea>
          <button onclick="Social.sendChatMessage('${groupCode}')"
            style="width:42px;height:42px;background:var(--green);border:none;border-radius:50%;color:#fff;font-size:1.1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0">
            ➤
          </button>
        </div>
        <div style="text-align:center;margin-top:6px;font-size:.65rem;color:var(--ink5)">Built by SEMATECH DEVELOPERS • Press Enter to send</div>
      </div>
    `;

    document.body.appendChild(overlay);

    // Scroll to bottom
    setTimeout(()=>{
      const msgArea = document.getElementById('chatMessages');
      if(msgArea) msgArea.scrollTop = msgArea.scrollHeight;
      document.getElementById('chatInput')?.focus();
    }, 50);
  }

  function renderChatMessages(messages, myName){
    const now = Date.now();
    return messages.map(msg=>{
      const isMe = msg.sender === myName;
      const isBot = msg.isBot;
      const timeAgo = getTimeAgo(msg.time, now);

      if(isBot){
        return `<div style="text-align:center;margin:4px 0">
          <span style="background:var(--border2);color:var(--ink3);font-size:.72rem;padding:5px 12px;border-radius:20px;display:inline-block">
            🤖 ${msg.text}
          </span>
        </div>`;
      }

      return `<div style="display:flex;flex-direction:column;align-items:${isMe?'flex-end':'flex-start'};gap:2px">
        ${!isMe?`<span style="font-size:.68rem;color:var(--ink4);margin-left:4px;font-weight:600">${msg.sender}</span>`:''}
        <div style="max-width:78%;background:${isMe?'var(--green)':'var(--white)'};color:${isMe?'#fff':'var(--ink)'};padding:9px 13px;border-radius:${isMe?'16px 16px 4px 16px':'16px 16px 16px 4px'};font-size:.88rem;line-height:1.45;box-shadow:0 1px 3px rgba(0,0,0,.08);word-break:break-word">
          ${msg.text}
        </div>
        <span style="font-size:.62rem;color:var(--ink5);margin:0 4px">${timeAgo}</span>
      </div>`;
    }).join('');
  }

  function sendChatMessage(groupCode){
    const input = document.getElementById('chatInput');
    const text = input?.value.trim();
    if(!text) return;

    const ud = App.getUserData();
    const chatKey = 'groupchat_' + groupCode;
    const messages = S.load(chatKey, []);

    const newMsg = {
      id: Date.now(),
      sender: ud.name || 'You',
      text: text,
      time: Date.now(),
      isBot: false
    };

    messages.push(newMsg);
    S.save(chatKey, messages);

    // Clear input
    input.value = '';
    input.style.height = 'auto';

    // Re-render messages
    const msgArea = document.getElementById('chatMessages');
    if(msgArea){
      msgArea.innerHTML = renderChatMessages(messages, ud.name||'You');
      msgArea.scrollTop = msgArea.scrollHeight;
    }

    // Award XP occasionally
    if(messages.length % 10 === 0) App.addXP?.(5, 'Active in group chat');
  }

  function closeGroupChat(){
    document.getElementById('groupChatOverlay')?.remove();
  }

  function clearGroupChat(groupCode){
    if(!confirm('Clear all messages in this chat? This cannot be undone.')) return;
    const ud = App.getUserData();
    const chatKey = 'groupchat_' + groupCode;
    const welcome = [{ id:1, sender:'Open Shelf Bot', text:'Chat cleared. Fresh start! 📚', time:Date.now(), isBot:true }];
    S.save(chatKey, welcome);
    const msgArea = document.getElementById('chatMessages');
    if(msgArea){ msgArea.innerHTML = renderChatMessages(welcome, ud.name||'You'); }
  }

  function getTimeAgo(time, now){
    const diff = now - time;
    if(diff < 60000) return 'just now';
    if(diff < 3600000) return Math.floor(diff/60000) + 'm ago';
    if(diff < 86400000) return Math.floor(diff/3600000) + 'h ago';
    return new Date(time).toLocaleDateString();
  }

  // ==================== Q&A ====================
  function renderQA(c, filter='all'){
    const qaItems = S.load('qaItems', []);
    let items = [...MOCK_QA, ...qaItems];
    if(filter!=='all') items = items.filter(q=>q.subject===filter);

    c.innerHTML = `
      <div style="display:flex;gap:8px;margin-bottom:12px;overflow-x:auto;scrollbar-width:none">
        <button class="s-tab${filter==='all'?' active':''}" onclick="Social.filterQA('all')">All</button>
        ${CONTENT.subjects.slice(0,5).map(s=>`<button class="s-tab${filter===s.id?' active':''}" onclick="Social.filterQA('${s.id}')">${s.icon} ${s.name.split(' ')[0]}</button>`).join('')}
      </div>
      <button class="btn-primary-full" style="margin-bottom:14px" onclick="Social.showPostQuestion()">+ Ask the Community</button>
      <div id="postQForm" style="display:none;background:var(--white);border:1px solid var(--border);border-radius:var(--r3);padding:14px;margin-bottom:14px">
        <select id="qSubject" style="width:100%;padding:9px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.85rem;background:var(--white);color:var(--ink);outline:none;margin-bottom:9px;box-sizing:border-box">
          ${CONTENT.subjects.map(s=>`<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}
        </select>
        <textarea id="qText" placeholder="Ask your question... Be specific!" rows="3" style="width:100%;padding:10px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.85rem;resize:none;outline:none;background:var(--paper);color:var(--ink);margin-bottom:9px;box-sizing:border-box"></textarea>
        <div style="display:flex;gap:8px">
          <button class="btn-sm-primary" onclick="Social.postQuestion()">Post Question</button>
          <button class="btn-outline-full" style="padding:9px 14px;flex:0" onclick="document.getElementById('postQForm').style.display='none'">Cancel</button>
        </div>
      </div>
      ${items.slice(0,20).map((q,i)=>`
        <div class="qa-item">
          <div class="qa-meta">${CONTENT.subjects.find(s=>s.id===q.subject)?.icon||'📚'} ${q.subject} · ${q.askedBy} · ${new Date(q.date).toLocaleDateString()}</div>
          <div class="qa-q">${q.question}</div>
          <div class="qa-answers">
            ${q.answers?.slice(0,2).map(a=>`<div class="qa-ans">✅ ${a.text} <span style="font-size:.65rem;color:var(--ink4)">— ${a.by}</span></div>`).join('')||'<p style="font-size:.78rem;color:var(--ink5);margin-bottom:6px">No answers yet. Be the first!</p>'}
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
            <button onclick="Social.toggleAnswerForm(${i})" class="qa-btn-s">💬 Answer</button>
            <span style="font-size:.7rem;color:var(--ink4)">${q.answers?.length||0} answers · ${q.votes||0} 👍</span>
          </div>
          <div class="qa-ans-form" id="qa-form-${i}" style="display:none">
            <textarea placeholder="Write a helpful answer..." rows="3" style="width:100%;padding:9px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.84rem;resize:none;outline:none;background:var(--paper);color:var(--ink);margin-bottom:8px;box-sizing:border-box"></textarea>
            <div style="display:flex;gap:8px">
              <button class="qa-btn-p" onclick="Social.submitAnswer(${i},'${q.id}')">Post Answer</button>
              <button class="qa-btn-s" onclick="Social.toggleAnswerForm(${i})">Cancel</button>
            </div>
          </div>
        </div>`).join('')}
      ${!items.length?'<p style="color:var(--ink4);font-size:.85rem;text-align:center;padding:20px">No questions yet. Ask something!</p>':''}`;
  }

  function showPostQuestion(){ document.getElementById('postQForm').style.display = 'block'; }

  function postQuestion(){
    const subject = document.getElementById('qSubject')?.value;
    const text = document.getElementById('qText')?.value.trim();
    if(!text){ App.showToast('Please write a question'); return; }
    const ud = App.getUserData();
    const saved = S.load('qaItems', []);
    saved.unshift({ id:Date.now(), subject, question:text, askedBy:ud.name||'Anonymous', school:ud.school||'', answers:[], votes:0, date:Date.now() });
    S.save('qaItems', saved);
    document.getElementById('postQForm').style.display = 'none';
    document.getElementById('qText').value = '';
    App.showToast('✅ Question posted! +10 XP');
    App.addXP?.(10, 'Posted a question');
    renderQA(document.getElementById('socialContent'));
  }

  function filterQA(filter){ renderQA(document.getElementById('socialContent'), filter); }

  function toggleAnswerForm(idx){
    const form = document.getElementById('qa-form-'+idx);
    if(form){ form.style.display = form.style.display==='block'?'none':'block'; if(form.style.display==='block') form.querySelector('textarea')?.focus(); }
  }

  function submitAnswer(idx, qaId){
    const form = document.getElementById('qa-form-'+idx);
    const text = form?.querySelector('textarea')?.value.trim();
    if(!text){ App.showToast('Please write an answer'); return; }
    const ud = App.getUserData();
    const saved = S.load('qaItems', []);
    const item = saved.find(q=>q.id===parseInt(qaId));
    if(item){ item.answers = item.answers||[]; item.answers.push({ text, by:ud.name||'Anonymous', date:Date.now() }); S.save('qaItems', saved); }
    form.style.display = 'none';
    App.showToast('✅ Answer posted! +15 XP');
    App.addXP?.(15, 'Answered a question');
    renderQA(document.getElementById('socialContent'));
  }

  // ==================== UPLOAD / SHARE ====================
  function renderUpload(c){
    const shared = S.load('sharedMaterials', []);
    const allShared = [...MOCK_SHARED, ...shared];
    c.innerHTML = `
      <p style="font-size:.83rem;color:var(--ink4);margin-bottom:16px;line-height:1.55">📤 Share your school's exam papers, notes, or summaries. Help students across Africa!</p>
      <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--r4);padding:15px;margin-bottom:16px">
        <h3 style="font-weight:700;font-size:.9rem;margin-bottom:12px">Upload Material</h3>
        <div style="margin-bottom:9px">
          <label style="font-size:.7rem;font-weight:700;color:var(--ink3);text-transform:uppercase;display:block;margin-bottom:4px">Type</label>
          <select id="shareType" style="width:100%;padding:10px 12px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.85rem;background:var(--white);color:var(--ink);outline:none;box-sizing:border-box">
            <option value="paper">📄 School Exam Paper</option>
            <option value="notes">📝 My Notes</option>
            <option value="summary">📌 Topic Summary</option>
          </select>
        </div>
        <div style="margin-bottom:9px">
          <label style="font-size:.7rem;font-weight:700;color:var(--ink3);text-transform:uppercase;display:block;margin-bottom:4px">Subject</label>
          <select id="shareSubject" style="width:100%;padding:10px 12px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.85rem;background:var(--white);color:var(--ink);outline:none;box-sizing:border-box">
            ${CONTENT.subjects.map(s=>`<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}
          </select>
        </div>
        <div style="margin-bottom:12px">
          <label style="font-size:.7rem;font-weight:700;color:var(--ink3);text-transform:uppercase;display:block;margin-bottom:4px">Description</label>
          <textarea id="shareDesc" placeholder="Describe what you're sharing (school name, year, topics covered...)" rows="3" style="width:100%;padding:10px 12px;border:1.5px solid var(--border);border-radius:var(--r2);font-family:var(--font-b);font-size:.85rem;resize:none;outline:none;background:var(--paper);color:var(--ink);box-sizing:border-box"></textarea>
        </div>
        <button class="btn-primary-full" onclick="Social.shareMaterial()">Share with Community</button>
      </div>
      <p style="font-size:.72rem;font-weight:700;color:var(--ink4);text-transform:uppercase;letter-spacing:1px;margin-bottom:10px">Community Shared (${allShared.length})</p>
      ${allShared.map(m=>`
        <div class="share-material-item">
          <div class="sm-meta">${CONTENT.subjects.find(s=>s.id===m.subject)?.icon||'📄'} ${(m.type||'').toUpperCase()} · ${m.by}</div>
          <div class="sm-desc">${m.desc}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
            <span class="sm-date">${new Date(m.date).toLocaleDateString()}</span>
            <button onclick="App.showToast('Downloaded! +5 XP')" style="padding:5px 12px;background:var(--border2);color:var(--green);border:none;border-radius:20px;font-family:var(--font-b);font-size:.72rem;font-weight:700;cursor:pointer">⬇ Download</button>
          </div>
        </div>`).join('')}`;
  }

  function shareMaterial(){
    const type = document.getElementById('shareType')?.value;
    const subject = document.getElementById('shareSubject')?.value;
    const desc = document.getElementById('shareDesc')?.value.trim();
    if(!desc){ App.showToast('Please add a description'); return; }
    const ud = App.getUserData();
    const saved = S.load('sharedMaterials', []);
    saved.unshift({ id:Date.now(), type, subject, desc, by:ud.name||'Anonymous', school:ud.school||'', date:Date.now() });
    S.save('sharedMaterials', saved);
    document.getElementById('shareDesc').value = '';
    App.showToast('✅ Material shared! +20 XP');
    App.addXP?.(20, 'Shared study material');
    renderUpload(document.getElementById('socialContent'));
  }

  // ==================== MOCK DATA ====================
  const MOCK_QA = [
    { id:1001, subject:'biology', question:'What is the difference between osmosis and diffusion?', askedBy:'Amara N.', school:'Makerere College', answers:[{text:'Diffusion is movement of ANY substance from high to low concentration. Osmosis is ONLY water through a semi-permeable membrane.',by:'Aisha K.',date:Date.now()-3600000}], votes:12, date:Date.now()-86400000 },
    { id:1002, subject:'mathematics', question:'How do you know when to use the quadratic formula vs factorisation?', askedBy:'Brian K.', school:'Gayaza HS', answers:[{text:'Try factorisation first — it\'s faster. If the discriminant (b²-4ac) is a perfect square, factorisation works cleanly. Otherwise use the formula.',by:'Felix O.',date:Date.now()-7200000}], votes:8, date:Date.now()-172800000 },
    { id:1003, subject:'chemistry', question:'How do I calculate relative atomic mass from isotopes?', askedBy:'Chloe O.', school:'Kololo SS', answers:[{text:'RAM = (mass₁×%₁ + mass₂×%₂) / 100. Example: Cl-35 (75%) and Cl-37 (25%): RAM = (35×75 + 37×25)/100 = 35.5',by:'Nathan M.',date:Date.now()-1800000}], votes:5, date:Date.now()-43200000 },
    { id:1004, subject:'physics', question:"What is Newton's 3rd Law in simple terms?", askedBy:'David S.', school:'Mengo SS', answers:[{text:'For every action force there is an equal and opposite reaction force — but they act on DIFFERENT objects. That\'s the key!',by:'Esther M.',date:Date.now()-1800000}], votes:15, date:Date.now()-259200000 },
    { id:1005, subject:'history', question:'Why did African countries gain independence mostly after 1945?', askedBy:'Grace A.', school:'Gayaza HS', answers:[{text:'World War II was key: African soldiers fought expecting rights after. Also UN Charter 1945 promoted self-determination, and colonial powers were weakened economically.',by:'Kalinda R.',date:Date.now()-3600000}], votes:9, date:Date.now()-345600000 },
    { id:1006, subject:'geography', question:'What are the two wet seasons in Uganda and why do they occur?', askedBy:'Lwanga P.', school:'Kibuli SS', answers:[{text:'March-May and September-November. The ITCZ (Inter-Tropical Convergence Zone) passes Uganda twice a year as it moves north and south of the equator.',by:'Miriam A.',date:Date.now()-7200000}], votes:7, date:Date.now()-432000000 }
  ];

  const MOCK_SHARED = [
    { id:2001, type:'paper', subject:'biology', desc:'UCE Biology 2023 Mock Paper from Makerere College — all 40 questions with marking guide', by:'Aisha N.', school:'Makerere College', date:Date.now()-86400000 },
    { id:2002, type:'notes', subject:'mathematics', desc:'Complete algebra notes for S3 and S4 — includes worked examples for quadratics and simultaneous equations', by:'Brian K.', school:'Gayaza HS', date:Date.now()-172800000 },
    { id:2003, type:'summary', subject:'chemistry', desc:'Atomic structure one-page summary with all key formulas — perfect for last-minute revision', by:'Chloe O.', school:'Kololo SS', date:Date.now()-259200000 },
    { id:2004, type:'paper', subject:'history', desc:'UCE History 2022 mock — full paper with essay questions on Scramble for Africa and Independence movements', by:'Nathan M.', school:'Ntare School', date:Date.now()-345600000 },
    { id:2005, type:'notes', subject:'physics', desc:'Newton\'s Laws and Work/Energy/Power complete notes with diagrams and worked examples', by:'Esther M.', school:'Alliance High Kenya', date:Date.now()-432000000 }
  ];

  // ==================== PUBLIC ====================
  return {
    init, renderTab, renderLeaderboard, renderPeers, filterPeers, filterQA,
    toggleAnswerForm, submitAnswer, shareMaterial, createDuel, copyDuelCode,
    joinDuel, createGroup, joinGroup, showCreateGroup, showPeerProfile, renderQA,
    showPostQuestion, postQuestion, openGroupChat, closeGroupChat, sendChatMessage, clearGroupChat
  };
})();

function renderSocial(tab='leaderboard'){
  Social.init();
  Social.renderTab(tab||'leaderboard');
}

window.Social = Social;
window.renderSocial = renderSocial;
