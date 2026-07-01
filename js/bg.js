(function(){
  const c = document.createElement('canvas');
  c.id = 'bg-canvas';
  c.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0';
  document.body.prepend(c);
  const x = c.getContext('2d');
  let b = [], t = 0;

  const colors = [
    'rgba(245,240,232,',
    'rgba(237,229,216,',
    'rgba(240,235,225,',
    'rgba(230,222,212,',
    'rgba(248,243,237,'
  ];

  function resize(){
    c.width = window.innerWidth;
    c.height = window.innerHeight;
  }

  function init(){
    resize();
    b = [];
    for(let i = 0; i < 6; i++){
      b.push({
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        r: 180 + Math.random() * 320,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        color: colors[i % colors.length],
        o: 0.08 + Math.random() * 0.08
      });
    }
  }

  function draw(){
    x.clearRect(0, 0, c.width, c.height);

    for(const d of b){
      d.x += d.vx; d.y += d.vy;
      const m = d.r;
      if(d.x < -m) d.x = c.width + m;
      if(d.x > c.width + m) d.x = -m;
      if(d.y < -m) d.y = c.height + m;
      if(d.y > c.height + m) d.y = -m;

      const g = x.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r);
      g.addColorStop(0, d.color + d.o + ')');
      g.addColorStop(0.4, d.color + (d.o * 0.5) + ')');
      g.addColorStop(0.7, d.color + (d.o * 0.15) + ')');
      g.addColorStop(1, d.color + '0)');

      x.fillStyle = g;
      x.fillRect(d.x - d.r, d.y - d.r, d.r * 2, d.r * 2);
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();

  // Paper noise overlay
  const nd = document.createElement('div');
  nd.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9998;opacity:0.3';
  const nc = document.createElement('canvas');
  nc.width = 128;
  nc.height = 128;
  const nx = nc.getContext('2d');
  const img = nx.createImageData(128, 128);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 210 + Math.random() * 45;
    img.data[i] = v;
    img.data[i+1] = v - 2;
    img.data[i+2] = v - 5;
    img.data[i+3] = 18;
  }
  nx.putImageData(img, 0, 0);
  nd.style.backgroundImage = 'url(' + nc.toDataURL() + ')';
  nd.style.backgroundRepeat = 'repeat';
  document.body.appendChild(nd);
})();
