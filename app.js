const audio=document.getElementById('audio');
const play=document.getElementById('play');
const seek=document.getElementById('seek');
const title=document.getElementById('title');
const artist=document.getElementById('artist');
let songs=[],index=0,mode='audio';

document.getElementById('fileInput').onchange=e=>{
songs=[...e.target.files];
if(songs.length) loadSong(0);
};
function loadSong(i){
index=i;
audio.src=URL.createObjectURL(songs[i]);
title.textContent=songs[i].name.replace(/\.[^.]+$/,'');
artist.textContent='Local Music';
audio.play();
play.textContent='⏸';
}
play.onclick=()=>{
if(!audio.src){document.getElementById('fileInput').click();return;}
if(audio.paused){audio.play();play.textContent='⏸';}
else{audio.pause();play.textContent='▶';}
};
document.getElementById('next').onclick=()=>{if(songs.length)loadSong((index+1)%songs.length);};
document.getElementById('prev').onclick=()=>{if(songs.length)loadSong((index-1+songs.length)%songs.length);};
document.getElementById('shuffle').onclick=()=>{if(songs.length)loadSong(Math.floor(Math.random()*songs.length));};
document.getElementById('repeat').onclick=e=>{audio.loop=!audio.loop;e.target.classList.toggle('active',audio.loop);};
document.getElementById('like').onclick=e=>{e.target.classList.toggle('liked');e.target.textContent=e.target.classList.contains('liked')?'♥':'♡';};
audio.ontimeupdate=()=>{
if(audio.duration)seek.value=audio.currentTime/audio.duration*100;
document.getElementById('current').textContent=format(audio.currentTime);
document.getElementById('duration').textContent=format(audio.duration||0);
};
seek.oninput=()=>{if(audio.duration)audio.currentTime=seek.value/100*audio.duration;};
function format(s){return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');}

const localBtn=document.getElementById('localBtn');
const streamBtn=document.getElementById('streamBtn');
localBtn.onclick=()=>{localBtn.classList.add('active');streamBtn.classList.remove('active');document.getElementById('streamBox').classList.add('hidden');};
streamBtn.onclick=()=>{streamBtn.classList.add('active');localBtn.classList.remove('active');document.getElementById('streamBox').classList.remove('hidden');};

document.getElementById('audioMode').onclick=e=>setMode('audio',e.target);
document.getElementById('videoMode').onclick=e=>setMode('video',e.target);
function setMode(m,btn){
mode=m;
document.querySelectorAll('.mode button').forEach(b=>b.classList.remove('active'));
btn.classList.add('active');
document.getElementById('videoBox').classList.toggle('hidden',m==='audio');
document.getElementById('cover').classList.toggle('hidden',m==='video');
}
document.getElementById('loadYt').onclick=()=>{
const url=document.getElementById('ytInput').value;
const id=url.match(/(?:v=|youtu\.be\/|shorts\/)([\w-]{11})/)?.[1];
if(!id){alert('Paste a correct YouTube link');return;}
audio.pause();
document.getElementById('videoBox').innerHTML=`<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
document.getElementById('videoBox').classList.toggle('hidden',mode==='audio');
title.textContent='YouTube Stream';
artist.textContent=mode==='audio'?'Audio Mode':'Video Mode';
};
document.getElementById('lyricsBtn').onclick=()=>document.getElementById('lyrics').classList.toggle('hidden');
document.getElementById('downloadBtn').onclick=()=>{
alert('Download server not connected yet. This is step 2.');
};
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}
