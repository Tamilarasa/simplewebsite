(function(){
  const c = document.createElement('canvas');
  c.id = 'bg-canvas';
  c.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0';
  document.body.prepend(c);
  const x = c.getContext('2d');
  let b = [], t = 0;

  const colors = [
    'rgba(245,240,232,',  // warm cream
    'rgba(237,229,216,',  // warmer beige
    'rgba(240,235,225,',  // soft warm
    'rgba(230,222,212,',  // muted warm
    'rgba(248,243,237,'   // light cream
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
})();
