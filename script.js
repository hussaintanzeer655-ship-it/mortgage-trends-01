(() => {
  const yr30 = document.getElementById('yr30');
  const yr15 = document.getElementById('yr15');
  const arm5 = document.getElementById('arm5');
  const chart = document.getElementById('chart');
  const pointsInput = document.getElementById('points');
  const refreshBtn = document.getElementById('refresh');

  function rand(a,b){return (Math.random()*(b-a)+a);}
  function fetchRates(){
    // pretend fetch; generate plausible values
    const base30 = rand(5.5,7.0);
    const base15 = base30 - rand(0.15,0.5);
    const baseARM = base30 + rand(0.05,0.5);
    yr30.textContent = base30.toFixed(2) + '%';
    yr15.textContent = base15.toFixed(2) + '%';
    arm5.textContent = baseARM.toFixed(2) + '%';
  }
  function drawChart(points){
    chart.innerHTML = '';
    const w = 600, h = 180, pad = 24;
    const data = Array.from({length:points}, ()=> rand(4.8,7.5));
    const min = Math.min(...data), max = Math.max(...data);
    const range = max - min || 1;
    const stepX = (w - pad*2) / (points - 1);
    let path = '';
    data.forEach((v,i)=>{
      const x = pad + i*stepX;
      const y = h - pad - ((v - min)/range)*(h - pad*2);
      path += (i? 'L':'M')+x+','+y;
    });
    const poly = document.createElementNS('http://www.w3.org/2000/svg','polyline');
    // build polyline from data
    const pts = data.map((v,i)=>{
      const x = pad + i*stepX;
      const y = h - pad - ((v - min)/range)*(h - pad*2);
      return x+','+y;
    }).join(' ');
    const polyline = document.createElementNS('http://www.w3.org/2000/svg','polyline');
    polyline.setAttribute('points', pts);
    polyline.setAttribute('fill','none');
    polyline.setAttribute('stroke','#2e7dff');
    polyline.setAttribute('stroke-width','2');
    chart.appendChild(polyline);
    // axes/grid
    for(let i=0;i<=4;i++){
      const y = pad + i*(h - pad*2)/4;
      const line = document.createElementNS('http://www.w3.org/2000/svg','line');
      line.setAttribute('x1',pad); line.setAttribute('x2',w-pad);
      line.setAttribute('y1',y); line.setAttribute('y2',y);
      line.setAttribute('stroke','#eee');
      chart.appendChild(line);
    }
  }
  function init(){ fetchRates(); drawChart(parseInt(pointsInput.value)); }
  pointsInput.addEventListener('input', ()=> drawChart(parseInt(pointsInput.value)));
  refreshBtn.addEventListener('click', ()=>{ fetchRates(); drawChart(parseInt(pointsInput.value)); });
  init();
})();