const NAMES=["Даша / Dasha","Лёша / Lesha","Дарина / Darina","Лариса / Larisa","Толик / Tolik","Павел / Paweł"];
const QUESTIONS=[
"Кто скорее всего заблудится даже с включённой навигацией? / Kto najprędzej zgubi się nawet z włączoną nawigacją?",
"Кто скорее всего скажет «я уже выхожу», хотя ещё даже не оделся? / Kto najprędzej powie „już wychodzę”, choć nawet się jeszcze nie ubrał?",
"Кто скорее всего купит ненужную вещь просто потому, что была скидка? / Kto najprędzej kupi niepotrzebną rzecz tylko dlatego, że była promocja?",
"Кто скорее всего уснёт во время фильма, который сам предложил посмотреть? / Kto najprędzej zaśnie podczas filmu, który sam zaproponował?",
"Кто скорее всего начнёт танцевать первым, когда заиграет музыка? / Kto najprędzej zacznie tańczyć, gdy tylko poleci muzyka?",
"Кто скорее всего съест последний кусочек и сделает вид, что ничего не знает? / Kto najprędzej zje ostatni kawałek i będzie udawać, że nic nie wie?",
"Кто скорее всего соберёт чемодан за 10 минут до выезда? / Kto najprędzej spakuje walizkę 10 minut przed wyjazdem?",
"Кто скорее всего заведёт разговор с совершенно незнакомым человеком? / Kto najprędzej zacznie rozmowę z zupełnie obcą osobą?",
"Кто скорее всего будет фотографировать еду до того, как её попробовать? / Kto najprędzej zrobi zdjęcie jedzeniu, zanim go spróbuje?",
"Кто скорее всего забудет, зачем зашёл в комнату? / Kto najprędzej zapomni, po co wszedł do pokoju?",
"Кто скорее всего начнёт генеральную уборку вместо того, чтобы просто убрать одну вещь? / Kto najprędzej zacznie wielkie sprzątanie zamiast odłożyć jedną rzecz?",
"Кто скорее всего выиграет спор, даже если изначально был не прав? / Kto najprędzej wygra kłótnię, nawet jeśli od początku nie miał racji?",
"Кто скорее всего закажет одно и то же блюдо в любом ресторане? / Kto najprędzej zamówi to samo danie w każdej restauracji?",
"Кто скорее всего отправит голосовое сообщение на пять минут вместо одного предложения? / Kto najprędzej wyśle pięciominutową wiadomość głosową zamiast jednego zdania?",
"Кто скорее всего начнёт смеяться в самый неподходящий момент? / Kto najprędzej zacznie się śmiać w najmniej odpowiednim momencie?",
"Кто скорее всего потеряет телефон, пока держит его в руке? / Kto najprędzej zgubi telefon, trzymając go w ręce?",
"Кто скорее всего решит: «А давайте прямо сейчас куда-нибудь поедем!»? / Kto najprędzej rzuci: „A może pojedziemy gdzieś już teraz!”?",
"Кто скорее всего будет петь громче всех, даже не зная слов? / Kto najprędzej będzie śpiewać najgłośniej, nawet nie znając słów?",
"Кто скорее всего принесёт домой ещё одно растение, кружку или какую-нибудь безделушку? / Kto najprędzej przyniesie do domu kolejną roślinę, kubek albo drobiazg?",
"Кто скорее всего начнёт рассказывать историю и забудет, чем она закончилась? / Kto najprędzej zacznie opowiadać historię i zapomni, jak się skończyła?",
"Кто скорее всего первым пойдёт за добавкой? / Kto najprędzej jako pierwszy pójdzie po dokładkę?",
"Кто скорее всего будет готовиться к отпуску дольше, чем длится сам отпуск? / Kto najprędzej będzie przygotowywać się do urlopu dłużej, niż sam urlop trwa?",
"Кто скорее всего случайно поставит лайк на очень старую фотографию? / Kto najprędzej przypadkiem polubi bardzo stare zdjęcie?",
"Кто скорее всего станет главным экспертом по теме после просмотра одного видео? / Kto najprędzej zostanie ekspertem w danej dziedzinie po obejrzeniu jednego filmiku?",
"Кто скорее всего начнёт собирать всех на общую фотографию? / Kto najprędzej zacznie ustawiać wszystkich do wspólnego zdjęcia?",
"Кто скорее всего будет торговаться даже там, где цена фиксированная? / Kto najprędzej będzie się targować nawet tam, gdzie cena jest stała?",
"Кто скорее всего первым предложит настольную игру, а потом будет спорить о правилах? / Kto najprędzej zaproponuje grę planszową, a potem będzie się spierać o zasady?",
"Кто скорее всего случайно расскажет секрет, который обещал хранить? / Kto najprędzej przypadkiem zdradzi sekret, który obiecał zachować?",
"Кто скорее всего превратит обычный поход в магазин в приключение на полдня? / Kto najprędzej zamieni zwykłe wyjście do sklepu w półdniową przygodę?",
"Кто скорее всего скажет «последний кусочек» и возьмёт ещё три? / Kto najprędzej powie „to już ostatni kawałek” i weźmie jeszcze trzy?"
];
const AWARDS=[
["🤪","Главный генератор хаоса / Główny generator chaosu","Там, где ты — там точно что-то происходит. / Gdzie jesteś ty, tam zawsze coś się dzieje."],
["🥳","Душа компании / Dusza towarzystwa","Без тебя вечеринка была бы не такой громкой. / Bez ciebie impreza byłaby znacznie spokojniejsza."],
["🚀","Человек-авантюра / Człowiek-przygoda","План? Какой план? Поехали! / Plan? Jaki plan? Ruszamy!"],
["🎭","Мастер неожиданных поворотов / Mistrz niespodziewanych zwrotów","От тебя никто не знает, чего ожидать. / Po tobie nikt nie wie, czego się spodziewać."],
["🕵️","Тихий агент влияния / Cichy agent wpływu","Ты не шумный, но все почему-то выбирают тебя. / Nie robisz hałasu, ale wszyscy jakoś wybierają właśnie ciebie."],
["🦄","Главная загадка вечера / Największa zagadka wieczoru","Тебя невозможно предсказать. И в этом твоя сила. / Nie da się ciebie przewidzieć. I to jest twoja siła."]
];
const MEMES=[
["😂","Семья всё видит! / Rodzina wszystko widzi!"],
["😳","Никто не ожидал такого! / Nikt się tego nie spodziewał!"],
["🔥","Попадание прямо в точку! / Prosto w punkt!"],
["🤡","Ну, тут всё понятно… / No cóż, wszystko jasne…"],
["👀","Мы запомним этот выбор. / Zapamiętamy ten wybór."],
["💀","Это уже семейная история. / To już rodzinna historia."]
];
const SUPABASE_CONFIG=Object.freeze({url:"https://omxzmlawvyjvmvwziiph.supabase.co",key:"sb_publishable_l6Qs2LtXWVR8T3Z57vfBqg_AYK_fZD0"});
let client=null, channel=null, role=document.body.dataset.mode==="host"?"host":"player", room="", myId=localStorage.getItem("partyPlayerId")||crypto.randomUUID(), myName="", hostState=null, myVote=null, currentView=role==="host"?"hostConnect":"joinScreen";
localStorage.setItem("partyPlayerId",myId);
const $=id=>document.getElementById(id);
let joinTimeout=null, joinRetry=null, joining=false, hostTimeout=null;
function view(id){
  document.querySelectorAll("main[data-screen]").forEach(screen=>screen.classList.toggle("hidden",screen.id!==id));
  currentView=id;
}
function ensureClient(){if(!window.supabase)throw Error("Не удалось загрузить библиотеку подключения. Проверьте интернет. / Nie udało się załadować biblioteki. Sprawdź internet.");if(!client)client=window.supabase.createClient(SUPABASE_CONFIG.url,SUPABASE_CONFIG.key,{realtime:{params:{eventsPerSecond:10}}});return client}
function randomCode(){
  const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const values=crypto.getRandomValues(new Uint32Array(6));
  return Array.from(values,n=>alphabet[n%alphabet.length]).join("");
}
function send(event,payload){if(channel)channel.send({type:"broadcast",event,payload})}
function drawLobby(){const ps=hostState?.players||[];$("playerCount").textContent=ps.length+"/6";$("lobbyPlayers").innerHTML=NAMES.map(n=>{const p=ps.find(x=>x.name===n);return `<div class="pill">${n}<span class="${p?'online':'offline'}">${p?'● В сети':'○ Ждём'}</span></div>`}).join("");$("startGame").disabled=ps.length!==6;$("lobbyStatus").textContent=ps.length===6?"Все на месте! Можно начинать. / Wszyscy są! Można zaczynać.":"Подключилось "+ps.length+" из 6. / Dołączyło "+ps.length+" z 6."}
function inviteUrl(code){
  const url=new URL("./join.html",window.location.href);
  url.searchParams.set("code",code);
  return url.href;
}
function showInvitation(){
  const url=inviteUrl(room);
  $("roomCode").textContent=room;
  $("roomJoinLink").href=url;
  $("copyStatus").textContent="";
  try{
    const qr=window.qrcode(0,"M");
    qr.addData(url);
    qr.make();
    $("roomQr").src=qr.createDataURL(7,28);
    $("roomQr").classList.remove("hidden");
    $("qrStatus").classList.add("hidden");
  }catch(error){
    $("roomQr").classList.add("hidden");
    $("qrStatus").textContent="QR недоступен. Используйте код или ссылку. / QR niedostępny. Użyj kodu lub linku.";
    $("qrStatus").classList.remove("hidden");
  }
}
function disconnect(){
  const old=channel;
  channel=null;
  if(old&&client)client.removeChannel(old);
}
function hostFailure(message){
  clearTimeout(hostTimeout);
  disconnect();
  $("hostConnectStatus").textContent=message;
  $("hostRetry").classList.remove("hidden");
  view("hostConnect");
}
function hostCreate(){
  clearTimeout(hostTimeout);
  disconnect();
  view("hostConnect");
  $("hostRetry").classList.add("hidden");
  $("hostConnectStatus").textContent="Создаём комнату… / Tworzymy pokój…";
  try{
    ensureClient();
    room=randomCode();
    hostState={phase:"lobby",room,players:[],q:0,votes:{},totals:Object.fromEntries(NAMES.map(n=>[n,0]))};
    const active=channel=client.channel("party-room-"+room,{config:{broadcast:{self:false}}});
    hostTimeout=setTimeout(()=>{if(channel===active&&currentView==="hostConnect")hostFailure("Не удалось создать комнату. / Nie udało się utworzyć pokoju.");},12000);
    active.on("broadcast",{event:"join"},({payload})=>{
      if(channel!==active||!payload?.id||!NAMES.includes(payload.name))return;
      const existing=hostState.players.find(p=>p.name===payload.name&&p.id!==payload.id);
      if(existing){send("reject",{id:payload.id,message:"Это имя уже выбрали. / To imię jest już zajęte."});return}
      const byId=hostState.players.find(p=>p.id===payload.id);
      if(byId&&byId.name!==payload.name){send("reject",{id:payload.id,message:"Вы уже в игре под другим именем. / Jesteś już w grze pod innym imieniem."});return}
      if(!byId){
        if(hostState.phase!=="lobby"){send("reject",{id:payload.id,message:"Игра уже началась. / Gra już się rozpoczęła."});return}
        hostState.players.push({id:payload.id,name:payload.name});
      }
      drawLobby();send("state",hostState);
    }).on("broadcast",{event:"vote"},({payload})=>{
      if(channel!==active||hostState.phase!=="question"||!payload?.id||!NAMES.includes(payload.target))return;
      if(!hostState.players.some(p=>p.id===payload.id))return;
      hostState.votes[payload.id]=payload.target;
      const count=Object.keys(hostState.votes).length;
      send("state",hostState);
      $("hostVoteStatus").textContent="Проголосовало: "+count+" из 6 / Głosowało: "+count+" z 6";
      if(count===6)revealVotes();
    }).subscribe(status=>{
      if(channel!==active)return;
      if(status==="SUBSCRIBED"&&currentView==="hostConnect"){
        clearTimeout(hostTimeout);showInvitation();drawLobby();view("hostLobby");send("state",hostState);
      }else if(["CHANNEL_ERROR","TIMED_OUT","CLOSED"].includes(status)&&currentView==="hostConnect"){
        hostFailure("Не удалось подключиться. Попробуйте снова. / Nie udało się połączyć. Spróbuj ponownie.");
      }
    });
  }catch(error){hostFailure(error.message)}
}
function broadcastState(){send("state",hostState)}
function startGame(){hostState.phase="question";hostState.q=0;hostState.votes={};broadcastState();renderHostQuestion();view("hostGame")}
function renderHostQuestion(){const q=hostState.q;$("hostQnum").textContent="ВОПРОС "+(q+1)+" ИЗ 30 / PYTANIE "+(q+1)+" Z 30";$("hostQuestion").textContent=QUESTIONS[q];$("hostReaction").textContent="🤔";$("hostMeme").textContent="Ну-ка, признавайтесь! / No przyznajcie się!";$("hostVoteStatus").textContent="Проголосовало: 0 из 6 / Głosowało: 0 z 6";$("hostReveal").classList.remove("hidden");$("hostNext").classList.add("hidden")}
function resultsHTML(votes){const counts=Object.fromEntries(NAMES.map(n=>[n,0]));Object.values(votes||{}).forEach(n=>{if(counts[n]!==undefined)counts[n]++});const max=Math.max(1,...Object.values(counts));return NAMES.map(n=>`<div class="resultrow"><strong>${n}</strong><div class="track"><div class="fill" style="width:${counts[n]/max*100}%"></div></div><b>${counts[n]}</b></div>`).join("")}
function revealVotes(){if(hostState.phase!=="question")return;hostState.phase="reveal";Object.values(hostState.votes).forEach(n=>hostState.totals[n]=(hostState.totals[n]||0)+1);broadcastState();const vals=Object.values(hostState.votes);const max=Math.max(...NAMES.map(n=>vals.filter(v=>v===n).length));const meme=max>=4?MEMES[2]:max===1?MEMES[4]:MEMES[Math.floor(Math.random()*MEMES.length)];$("revealEmoji").textContent=meme[0];$("revealMeme").textContent=meme[1];$("hostResults").innerHTML=resultsHTML(hostState.votes);$("hostReveal").classList.add("hidden");view("hostReveal")}
function nextQuestion(){if(hostState.q===29){hostState.phase="done";broadcastState();showAwards();return}hostState.q++;hostState.votes={};hostState.phase="question";broadcastState();renderHostQuestion();view("hostGame")}
function showAwards(){const sorted=[...NAMES].sort((a,b)=>(hostState.totals[b]||0)-(hostState.totals[a]||0)||NAMES.indexOf(a)-NAMES.indexOf(b));$("awards").innerHTML=sorted.map((name,i)=>{const a=AWARDS[i];return `<div class="award"><div class="medal">${a[0]}</div><strong>${a[1]}</strong><b>${name}</b><br><small>${a[2]}</small><br><small>Голоса: ${hostState.totals[name]||0} / Głosy: ${hostState.totals[name]||0}</small></div>`}).join("");view("awardsScreen");broadcastState()}
function clearJoinTimers(){clearTimeout(joinTimeout);clearInterval(joinRetry);joinTimeout=null;joinRetry=null;}
function joinFailed(message){
  clearJoinTimers();joining=false;disconnect();
  $("joinBtn").disabled=false;
  $("joinStatus").textContent=message;
  view("joinScreen");
}
function joinRoom(){
  if(joining)return;
  room=$("joinCode").value.trim().toUpperCase();
  myName=$("joinName").value;
  if(!/^[A-Z0-9]{6}$/.test(room)||!NAMES.includes(myName)){
    $("joinStatus").textContent="Введите код и выберите имя. / Wpisz kod i wybierz imię.";return;
  }
  clearJoinTimers();
  disconnect();
  joining=true;
  $("joinBtn").disabled=true;
  $("joinStatus").textContent="Подключаемся к ведущему… / Łączenie z prowadzącym…";
  try{
    ensureClient();
    const active=channel=client.channel("party-room-"+room,{config:{broadcast:{self:false}}});
    joinTimeout=setTimeout(()=>{if(channel===active&&joining)joinFailed("Комната не найдена. Проверьте код и подключение ведущего. / Nie znaleziono pokoju. Sprawdź kod i połączenie prowadzącego.");},10000);
    active.on("broadcast",{event:"state"},({payload})=>{
      if(channel!==active||payload?.room!==room)return;
      if(joining){
        if(!payload.players?.some(p=>p.id===myId&&p.name===myName))return;
        clearJoinTimers();joining=false;$("joinBtn").disabled=false;
        $("waitText").textContent="Ты подключился как "+myName+". Ждём остальных и ведущего. / Dołączono jako "+myName+". Czekamy na pozostałych i prowadzącego.";
      }
      onState(payload);
    }).on("broadcast",{event:"reject"},({payload})=>{
      if(channel===active&&payload?.id===myId)joinFailed(payload.message);
    }).subscribe(status=>{
      if(channel!==active)return;
      if(status==="SUBSCRIBED"&&joining){
        const announce=()=>{if(channel===active&&joining)send("join",{id:myId,name:myName});};
        announce();if(joining&&joinRetry===null)joinRetry=setInterval(announce,1200);
      }else if(["CHANNEL_ERROR","TIMED_OUT","CLOSED"].includes(status)&&joining){
        joinFailed("Не удалось подключиться. Попробуйте снова. / Nie udało się połączyć. Spróbuj ponownie.");
      }
    });
  }catch(error){joinFailed(error.message)}
}
function onState(s){hostState=s;if(role!=="player")return;if(s.phase==="lobby"){view("playerWait");return}if(s.phase==="question"){if(currentView!=="playerGame"||window._lastQ!==s.q){myVote=null;window._lastQ=s.q;renderPlayerQuestion(s.q)}view("playerGame")}else if(s.phase==="reveal"){renderPlayerReveal(s);view("playerReveal")}else if(s.phase==="done"){ $("playerRevealTitle").innerHTML="ИГРА ОКОНЧЕНА!<span>KONIEC GRY!</span>";$("playerResults").innerHTML="";view("playerReveal")}}
function renderPlayerQuestion(q){$("playerProgress").textContent="ВОПРОС "+(q+1)+" ИЗ 30 / PYTANIE "+(q+1)+" Z 30";$("playerQuestion").textContent=QUESTIONS[q];$("voteButtons").innerHTML=NAMES.map(n=>`<button class="vote" data-name="${n}">${n}</button>`).join("");document.querySelectorAll(".vote").forEach(b=>b.onclick=()=>{myVote=b.dataset.name;document.querySelectorAll(".vote").forEach(x=>x.classList.toggle("selected",x.dataset.name===myVote));send("vote",{id:myId,name:myName,target:myVote});$("playerVoteStatus").textContent="Голос принят: "+myVote+" / Głos przyjęty: "+myVote})}
function renderPlayerReveal(s){const meme=MEMES[Math.floor(Math.random()*MEMES.length)];$("playerRevealEmoji").textContent=meme[0];$("playerResults").innerHTML=resultsHTML(s.votes)}
if(role==="host"){
  $("hostRetry").onclick=hostCreate;
  $("startGame").onclick=startGame;
  $("cancelHost").onclick=()=>{disconnect();location.href="./index.html";};
  $("hostRevealBtn").onclick=revealVotes;
  $("hostNext").onclick=nextQuestion;
  $("revealNext").onclick=nextQuestion;
  $("playAgain").onclick=hostCreate;
  $("copyJoinLink").onclick=async()=>{
    try{await navigator.clipboard.writeText(inviteUrl(room));$("copyStatus").textContent="Ссылка скопирована / Link skopiowany";}
    catch(error){$("copyStatus").textContent="Откройте ссылку и скопируйте адрес. / Otwórz link i skopiuj adres."; }
  };
  hostCreate();
}else{
  const prefill=new URLSearchParams(location.search).get("code")?.trim().toUpperCase();
  if(/^[A-Z0-9]{6}$/.test(prefill||""))$("joinCode").value=prefill;
  $("joinCode").addEventListener("input",()=>{$("joinCode").value=$("joinCode").value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6);});
  $("joinForm").addEventListener("submit",event=>{event.preventDefault();joinRoom();});
}
