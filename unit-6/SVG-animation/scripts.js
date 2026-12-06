function restart(el, cls){ el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); }
function setup(path, dur){
  var L = path.getTotalLength();
  path.style.animation = 'none';
  path.style.strokeDasharray = L;
  path.style.strokeDashoffset = L;
  void path.getBoundingClientRect();
  path.style.animation = 'draw ' + dur + 's ease-out forwards';
  return L;
}
var wave = document.getElementById('wave');
function playWave(){
  var dur = document.getElementById('slow').checked ? 4 : 1.2;
  document.getElementById('len').textContent = Math.round(setup(wave, dur));
}
playWave();
document.getElementById('replay').onclick = playWave;
document.getElementById('slow').onchange = playWave;
setup(document.getElementById('heroC'), 1.2);
(function(){ var p = document.getElementById('heroP'); var L = p.getTotalLength();
  p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
  p.style.animation = 'draw .6s ease-out 1.1s forwards'; })();

var tb = document.getElementById('tbStage'), pb = document.getElementById('pauseTb');
pb.onclick = function(){
  var on = tb.classList.toggle('paused');
  document.getElementById('loops').classList.toggle('paused', on);
  pb.textContent = on ? 'Resume' : 'Pause'; pb.setAttribute('aria-pressed', on);
};

var chk = document.getElementById('chk');
function playChk(){
  chk.classList.toggle('noforwards', document.getElementById('nofwd').checked);
  restart(chk, 'go');
}
document.getElementById('playChk').onclick = playChk;
document.getElementById('nofwd').onchange = playChk;
document.getElementById('rm').onchange = function(e){
  document.getElementById('loopStage').classList.toggle('reduced', e.target.checked);
};