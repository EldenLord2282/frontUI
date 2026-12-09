import {naturalStudies} from './natural-studies.js';
export const atlas = [
  {
    id: "liquid", title: "Liquid Glass", category: "Glass and light",
    markup: "<div class=\"stripes\"></div><svg width=\"0\" height=\"0\"><filter id=\"bend\"><feTurbulence baseFrequency=\".018 .045\" numOctaves=\"2\" seed=\"4\" result=\"noise\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"noise\" scale=\"22\"/></filter></svg><button class=\"glass\">Liquid<br><em>optics</em></button>",
    css: ".stripes{position:absolute;inset:-15%;background:repeating-linear-gradient(126deg,var(--bg) 0 15px,var(--fg) 16px 23px,#8799d5 24px 37px)}.glass{transform:translate(var(--dx),var(--dy));backdrop-filter:url(#bend) blur(1px);border-radius:35%;background:linear-gradient(135deg,#fff9,#fff1 42%,#fff5);box-shadow:inset 2px 2px 2px white,inset -2px -2px 4px #fff9,0 12px 18px #12152d44;color:#11192e;text-shadow:0 1px 5px white;padding:10% 14%;font-size:13cqw;line-height:.85}",
    hint: "Move the lens. Press it to change refraction.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      track();button(()=>{const map=q('feDisplacementMap');map.setAttribute('scale',map.getAttribute('scale')==='22'?'46':'22')})
    }
  },
  {
    id: "frost", title: "Frosted glassmorphism", category: "Glass and light",
    markup: "<div class=\"orb\"></div><section><small>WEATHER STATION</small><strong>18°</strong><button>Tomorrow →</button></section>",
    css: ".orb{position:absolute;width:80%;height:44%;background:linear-gradient(90deg,#ff9966,#797dff);border-radius:100%;rotate:-32deg}section{padding:8%;width:70%;display:grid;gap:6px;background:#ffffff29;border:1px solid #ffffffa8;backdrop-filter:blur(14px);border-radius:16px;box-shadow:0 12px 28px #0002}strong{font-size:23cqw}button{justify-self:start}",
    hint: "Switch the forecast.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(e=>{toggle();q('strong').textContent=isOn()?'21°':'18°';e.textContent=isOn()?'Today ←':'Tomorrow →'})
    }
  },
  {
    id: "prism", title: "Prism and chromatic-aberration glass", category: "Glass and light",
    markup: "<button class=\"crystal\"><small>SPECTRAL OPTICS</small><strong>Prism.</strong></button>",
    css: ".crystal{padding:14% 8%;border-radius:21px;background:linear-gradient(var(--a),#ffffff42,transparent,#ffffff66);backdrop-filter:blur(10px);box-shadow:calc(3px + var(--dx)*.18) 1px 0 #00dbff,calc(-3px + var(--dx)*.18) -1px 0 #ff478a;transform:perspective(420px) rotateY(var(--ry));text-align:left}strong{text-shadow:2px 0 #43e2ff,-2px 0 #ff5f9d}",
    hint: "Move across the prism to split its edges.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      track();button(()=>nudge())
    }
  },
  {
    id: "foil", title: "Holographic and iridescent foil", category: "Glass and light",
    markup: "<button class=\"foil\"><small>FUTURE PRESS</small><strong>✳</strong><b>HOLO / 001</b></button>",
    css: ".foil{width:64%;border-radius:12px;display:grid;gap:4px;padding:7%;color:#202339;background:linear-gradient(var(--a),#b4b8de,#f4b3ec,#9ff4dc,#fff4b9,#aab9fb);box-shadow:inset 0 0 0 2px #fffa,0 9px 20px #0003;transform:perspective(480px) rotateY(var(--ry)) rotateX(var(--rx))}.foil strong{font-size:21cqw}",
    hint: "Move the pointer or tap to enable supported tilt controls.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      track();button(async()=>{nudge();if(typeof DeviceOrientationEvent==='undefined')return;if(typeof DeviceOrientationEvent.requestPermission==='function'&&await DeviceOrientationEvent.requestPermission()!=='granted')return;window.ondeviceorientation=e=>point(Math.min(1,Math.max(0,.5+(e.gamma||0)/70)),Math.min(1,Math.max(0,.5+(e.beta||0)/140)))})
    }
  },
  {
    id: "aurora", title: "Aurora and mesh gradients", category: "Glass and light",
    markup: "<div class=\"mist\"></div><button>Shift sky ↻</button>",
    css: ".mist{position:absolute;inset:-35%;background:radial-gradient(ellipse at 20% 35%,#58d9c3 0,transparent 40%),radial-gradient(ellipse at 76% 50%,#ba83eb 0,transparent 48%),radial-gradient(ellipse at 45% 80%,var(--fg),var(--bg) 55%);animation:fbDrift 9s ease-in-out infinite alternate;filter:hue-rotate(var(--h,0deg))}&:after{content:\"\";position:absolute;inset:0;opacity:.13;pointer-events:none;background:repeating-conic-gradient(#fff 0 25%,transparent 0 50%) 0/3px 3px}button{background:#16233799;color:white}",
    hint: "Shift the colors of the moving mesh.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      let hue=0;button(()=>root.style.setProperty('--h',(hue+=55)+'deg'))
    }
  },
  {
    id: "neon", title: "Neon glow and light trails", category: "Glass and light",
    markup: "<button class=\"rail\"><b>Light circuit</b></button>",
    css: ".rail{padding:3px;border:0;overflow:hidden;position:relative;border-radius:17px;box-shadow:0 0 26px color-mix(in srgb,var(--fg) 40%,transparent)}.rail:before{content:\"\";position:absolute;inset:-160%;background:conic-gradient(transparent 30%,#82ffff,#c37dff,transparent 60%);animation:fbTurn var(--speed,3s) linear infinite}.rail b{position:relative;display:block;border-radius:14px;background:#161522;color:#f5f4ff;padding:16% 5cqw;white-space:nowrap;font-size:8cqw}",
    hint: "Press to accelerate the light trail.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>{toggle();root.style.setProperty('--speed',isOn()?'1s':'3s')})
    }
  },
  {
    id: "water", title: "Caustics and water ripples", category: "Glass and light",
    markup: "<button class=\"pool\"><b>Tidal pool</b><i></i></button>",
    css: ".pool{width:100%;height:100%;border:0;border-radius:0;color:white;background:repeating-radial-gradient(ellipse at 20% 15%,#ffffff36 0 2%,transparent 5% 11%),linear-gradient(130deg,#167789,var(--bg),#184e65);overflow:hidden}.pool i{position:absolute;left:var(--x);top:var(--y);width:18%;aspect-ratio:1;border-radius:50%;border:2px solid #fff9;box-shadow:0 0 0 8px #d9ffff33,0 0 0 19px #ffffff25;transform:translate(-50%,-50%)}.pool b{font:italic 13cqw Georgia;text-shadow:0 2px 8px #154554}",
    hint: "Touch the water to send a ripple.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      track();button(()=>{if(!reduced)q('i').animate([{scale:'.25',opacity:1},{scale:'4',opacity:0}],{duration:850})})
    }
  },
  {
    id: "dial", title: "Skeuomorphic revival", category: "Tactile and material",
    markup: "<section><small>MASTER GAIN</small><div class=\"knob\"></div><input type=\"range\" aria-label=\"Gain\" value=\"50\"><output>50%</output></section>",
    css: "section{text-align:center;display:grid;justify-items:center;gap:6px}.knob{width:32cqw;aspect-ratio:1;border-radius:50%;border:5px solid #414343;background:radial-gradient(circle at 28% 18%,#fff,#abaea9 48%,#62645f 72%,#ddd);box-shadow:3px 6px 7px #0005,inset 2px 2px 2px white;position:relative;transform:rotate(var(--turn,0deg))}.knob:after{content:\"\";position:absolute;left:48%;top:8%;width:4%;height:24%;background:#252724}input{width:45cqw}",
    hint: "Adjust gain to turn the weighted dial.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      q('input').oninput=e=>{q('output').value=e.target.value+'%';root.style.setProperty('--turn',(e.target.value-50)*2.7+'deg')}
    }
  },
  {
    id: "clay", title: "Claymorphism and jelly UI", category: "Tactile and material",
    markup: "<button class=\"candy\">✿</button><output>Press to squish</output>",
    css: ".candy{border:0;border-radius:36%;font-size:24cqw;line-height:1;padding:10%;color:#fffbef;background:linear-gradient(145deg,#ffb8ba,#e580aa 68%,#ad588d);box-shadow:inset 6px 7px 10px #ffffff70,inset -6px -8px 12px #8b477666,4px 12px 16px #77395840}output{position:absolute;bottom:6%}",
    hint: "Press the clay flower to spring it back.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      let taps=0;button(el=>{q('output').value='Squish '+ ++taps;if(!reduced)el.animate([{transform:'scale(1)'},{transform:'scale(1.22,.76)'},{transform:'scale(.9,1.12)'},{transform:'scale(1.05,.96)'},{transform:'scale(1)'}],{duration:520})})
    }
  },
  {
    id: "soft", title: "Soft UI · Neumorphism", category: "Tactile and material",
    markup: "<section><small>DESK LIGHT</small><button role=\"switch\" aria-checked=\"false\"><i></i></button><output>Off</output></section>",
    css: "section{display:grid;gap:12px;justify-items:center}button{width:34cqw;padding:4px;border-radius:40px;background:var(--bg);box-shadow:inset 3px 3px 6px #0004,inset -3px -3px 6px #fff7;border:1px solid color-mix(in srgb,var(--fg) 38%,transparent)}i{display:block;width:45%;aspect-ratio:1;border-radius:50%;background:var(--fg);box-shadow:2px 3px 4px #0005;transition:transform .22s}[aria-checked=true] i{transform:translateX(120%)}",
    hint: "Toggle the recessed desk-light switch.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(el=>{toggle();el.setAttribute('aria-checked',isOn());q('output').value=isOn()?'On':'Off'})
    }
  },
  {
    id: "origami", title: "Paper, origami and fold effects", category: "Tactile and material",
    markup: "<button class=\"note\"><small>FOLD STUDIES</small><strong>Unfold.</strong><i></i></button>",
    css: ".note{position:relative;background:#ffedbb;color:#533b2a;border:0;border-radius:0;box-shadow:4px 8px 12px #0003;width:66%;aspect-ratio:1.35;text-align:left;padding:6%;transform:rotate(-5deg)}i{position:absolute;right:0;top:0;width:36%;aspect-ratio:1;background:linear-gradient(45deg,#bf955b,#ffe7ac 49%,var(--bg) 51%);filter:drop-shadow(-2px 3px 2px #0002);transform-origin:top right;transition:transform .45s}&.active i{transform:scale(.15)}strong{font:italic 10cqw Georgia}",
    hint: "Open the folded corner.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>{toggle();q('strong').textContent=isOn()?'Refold.':'Unfold.'})
    }
  },
  {
    id: "chrome", title: "Chrome and metal · Y2K", category: "Tactile and material",
    markup: "<button><small>POLISHED ALLOY</small><strong>Cr</strong><b>FINISH / 01</b></button>",
    css: "button{display:grid;place-items:center;padding:6% 15%;color:#222731;background:repeating-linear-gradient(0deg,#ffffff25 0 1px,transparent 1px 3px),linear-gradient(var(--a),#c3c5ce,#f1f4fb,#818a95,#d7dde6);border:2px outset #eee;border-radius:26px}strong{font:bold italic 31cqw/.95 Georgia;background:linear-gradient(#fff 9%,#343845 36%,white 49%,#41445c 52%,#f8faff 90%);background-clip:text;color:transparent;filter:drop-shadow(0 2px 1px #343848)}",
    hint: "Move the light over brushed metal.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      track();button(()=>{toggle();nudge();q('b').textContent=isOn()?'FINISH / 02':'FINISH / 01'})
    }
  },
  {
    id: "felt", title: "Stitched fabric and felt", category: "Tactile and material",
    markup: "<button class=\"patch\"><small>FIELD EQUIPMENT</small><strong>Alpine</strong><b>SEWN / 07</b></button>",
    css: "background:repeating-linear-gradient(42deg,transparent 0 2px,#ffffff19 2px 3px),var(--bg);.patch{border:2px dashed currentColor;outline:6px solid #314d43;border-radius:45% 45% 22% 22%;background:repeating-linear-gradient(-45deg,#ffffff0a 0 1px,transparent 1px 3px),#314d43;color:#fff2c7;padding:8% 10%;box-shadow:4px 9px 8px #0004}&.active .patch{rotate:5deg}strong{font:italic bold 12cqw Georgia}",
    hint: "Flip the stitched trail patch.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>{toggle();q('strong').textContent=isOn()?'Summit':'Alpine';q('b').textContent=isOn()?'SEWN / 08':'SEWN / 07'})
    }
  },
  {
    id: "brutal", title: "Neo-brutalism", category: "Retro and print",
    markup: "<button><small>INDEPENDENT PRESS</small><strong>LOUD!</strong><b>Stamp it ↘</b></button>",
    css: "background:#fcadce;button{background:#e8ff62;color:#211d25;border:4px solid;box-shadow:7px 7px 0;border-radius:0;padding:6%;rotate:-5deg}strong{font-size:18cqw;letter-spacing:-.1em}&.active button{translate:5px 5px;box-shadow:2px 2px 0;background:var(--fg)}",
    hint: "Press the poster stamp.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>{toggle();q('b').textContent=isOn()?'STAMPED ✓':'Stamp it ↘'})
    }
  },
  {
    id: "aero", title: "Frutiger Aero and Y2K", category: "Retro and print",
    markup: "<button class=\"bubble\"><i>◈</i><b>Aqua</b></button>",
    css: "background:radial-gradient(ellipse at 70% 25%,white,transparent 22%),linear-gradient(#68b9ee 0%,#c9f5ff 62%,#7ccc77 64%,var(--bg));.bubble{width:46%;aspect-ratio:1;border:1px solid white;border-radius:50%;color:#08445c;background:radial-gradient(ellipse at 35% 16%,#fffd,transparent 38%),linear-gradient(#77ccea,#59bddd 58%,#8effec);box-shadow:inset 0 -7px 13px #ffffffa0,0 6px 12px #105a7444}.bubble i{display:block;font-size:13cqw}&.active .bubble{transform:translateY(-12%)}",
    hint: "Lift the glossy aqua bubble.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>{toggle();q('b').textContent=isOn()?'Air':'Aqua'})
    }
  },
  {
    id: "synth", title: "Synthwave and retro-futurism", category: "Retro and print",
    markup: "<i class=\"sun\"></i><div class=\"grid\"></div><button>Drive →</button>",
    css: "background:linear-gradient(#24123e,#77285e 62%,#161431);.sun{position:absolute;top:12%;width:41%;aspect-ratio:1;border-radius:50%;background:repeating-linear-gradient(transparent 0 9%,#4d2448 10% 12%),linear-gradient(#ffc77a,#f85892)}.grid{position:absolute;inset:53% -40% -25%;background:repeating-linear-gradient(0deg,transparent 0 15px,#fe72ca 16px 17px),repeating-linear-gradient(90deg,transparent 0 22px,#a562ff 23px 24px);transform:perspective(80px) rotateX(35deg)}button{align-self:end;margin:5%;color:#fff;background:#321b45}&.active .grid{animation:fbRoad .65s linear infinite}",
    hint: "Set the horizon grid in motion.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(el=>{toggle();el.textContent=isOn()?'Park ■':'Drive →'})
    }
  },
  {
    id: "desktop", title: "OS-in-the-browser", category: "Retro and print",
    markup: "<section><header>Pixel Desk <button aria-label=\"Collapse window\">−</button></header><div><b>▦ Files</b><p>3 items on disk</p></div></section>",
    css: "background:repeating-conic-gradient(#428486 0 25%,#509394 0 50%) 0/4px 4px;section{background:#d2d1ca;color:#202529;border:3px outset #eee;width:76%;font-family:monospace}header{position:static;display:flex;justify-content:space-between;align-items:center;padding:3px 7px;background:#354262;color:#fff}header button{padding:0 6px;border:2px outset white;border-radius:0}section>div{padding:8%}&.active section>div{display:none}",
    hint: "Collapse and restore the pixel desktop window.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(el=>{toggle();el.textContent=isOn()?'+':'−';el.setAttribute('aria-label',isOn()?'Expand window':'Collapse window')})
    }
  },
  {
    id: "terminal", title: "Terminal and TUI", category: "Retro and print",
    markup: "<section><small>FIELD SHELL / LOCAL</small><pre> /\\_/\\\\\\n( o.o )\\n &gt; ^ &lt;</pre><output>ready</output><form><label>❯ <input aria-label=\"Command\" placeholder=\"help\" autocomplete=\"off\"></label></form></section>",
    css: "background:#14211b;color:#bbefbc;font-family:monospace;section{width:85%}pre{background:none;color:#8bdcab;padding:4px 0;font:7cqw/1 monospace}output{display:block;margin-bottom:4px}input{background:transparent;color:inherit;border:0;border-bottom:1px solid;width:78%;font:inherit}",
    hint: "Type help, date, or clear and press Enter.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      q('form').onsubmit=e=>{e.preventDefault();const cmd=q('input').value.trim();q('output').value=({help:'Commands: help, date, clear',date:new Date().toLocaleDateString(),clear:''})[cmd]??'Unknown command. Try help.';q('input').value=''}
    }
  },
  {
    id: "riso", title: "Risograph, halftone and print", category: "Retro and print",
    markup: "<button><small>TWO INKS / 02</small><i></i><strong>Overprint</strong></button>",
    css: "background:#f2e7ca;color:#303d66;button{border:0;background:none;color:inherit;width:80%;text-align:left}i{display:block;width:30cqw;height:30cqw;border-radius:50%;background:radial-gradient(#193b7d 1px,transparent 1.6px) 0/4px 4px,#819ccd;box-shadow:var(--offset,16px) 4px 0 #fa745e;mix-blend-mode:multiply;margin:5% auto}strong{font:italic bold 11cqw Georgia}",
    hint: "Press to align the two ink plates.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>{toggle();root.style.setProperty('--offset',isOn()?'4px':'16px')})
    }
  },
  {
    id: "swiss", title: "Swiss and editorial typography", category: "Retro and print",
    markup: "<section><small>INTERNATIONAL STYLE</small><strong>Grid<br>systems.</strong><button>Plate 01 →</button></section>",
    css: "background:linear-gradient(90deg,transparent 69%,#ee624b 69%),#f2f0e8;color:#202323;section{width:85%;border-top:2px solid;padding-top:3%}strong{font-size:16cqw;line-height:.85;letter-spacing:-.09em;margin:9% 0 5%}button{border:0;border-radius:0;border-top:1px solid;background:none;color:inherit}",
    hint: "Turn the typographic plate.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(el=>{toggle();q('strong').innerHTML=isOn()?'Neue<br>Form.':'Grid<br>systems.';el.textContent=isOn()?'Plate 02 →':'Plate 01 →'})
    }
  },
  {
    id: "spatial", title: "Spatial UI", category: "Spatial and 3D",
    markup: "<div class=\"layer\"></div><button><small>SPATIAL NOTES</small><strong>Focus room</strong></button>",
    css: "perspective:480px;background:radial-gradient(ellipse at 30% 70%,#9379b4,transparent 55%),var(--bg);.layer,button{width:64%;height:45%;border:1px solid #fff8;border-radius:16px;background:#ffffff38}.layer{position:absolute;transform:translate(-9%,-16%) rotateY(-12deg)}button{backdrop-filter:blur(8px);transform:translate(var(--dx),var(--dy)) rotateY(var(--ry));box-shadow:0 10px 20px #0003}strong{font-size:8cqw}",
    hint: "Explore the depth between floating panels.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      track();button(()=>nudge())
    }
  },
  {
    id: "shader", title: "WebGL shader backgrounds", category: "Spatial and 3D",
    markup: "<canvas></canvas><b>Flow field</b>",
    css: "background:repeating-radial-gradient(ellipse at 65% 25%,var(--bg),#846fa8 16%,var(--fg) 28%,var(--bg) 35%);canvas{position:absolute;inset:0;width:100%;height:100%}b{pointer-events:none;color:white;text-shadow:0 2px 8px #0009;font:italic 12cqw Georgia}",
    hint: "Move through a live WebGL interference field.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      const canvas=q('canvas'), gl=canvas.getContext('webgl',{antialias:false});
if(gl){
 const shader=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s};
 const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(program,shader(gl.FRAGMENT_SHADER,'precision mediump float;uniform vec2 size,mouse;uniform float t;uniform vec3 ink,paper;void main(){vec2 p=gl_FragCoord.xy/size;float a=sin(6.*p.y+t+3.*sin(4.*p.x+t*.3));float b=sin(8.*length(p-mouse)+2.*a-t*.4);gl_FragColor=vec4(mix(paper,ink,.5+.46*b),1.);}'));
 gl.linkProgram(program);gl.useProgram(program);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 const u=Object.fromEntries(['size','mouse','t','ink','paper'].map(k=>[k,gl.getUniformLocation(program,k)]));
 let x=.5,y=.5;function paint(time){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(u.size,canvas.width,canvas.height);gl.uniform2f(u.mouse,x,y);gl.uniform1f(u.t,reduced?0:time/1300);
 for(const [k,v] of [['ink','--fg'],['paper','--bg']]){const hex=getComputedStyle(root).getPropertyValue(v).trim().slice(1);gl.uniform3fv(u[k],[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)/255))}
 gl.drawArrays(gl.TRIANGLES,0,3)}
 root.onpointermove=e=>{const r=root.getBoundingClientRect();x=(e.clientX-r.left)/r.width;y=1-(e.clientY-r.top)/r.height;if(reduced)paint(0)};
 function tick(time){paint(time);if(!reduced)requestAnimationFrame(tick)}requestAnimationFrame(tick);window.addEventListener('recolor',()=>paint(0));
}else{track();root.onpointermove=e=>{root.style.backgroundPosition=e.offsetX+'px '+e.offsetY+'px'}}
    }
  },
  {
    id: "scene", title: "Scroll-driven 3D scene", category: "Spatial and 3D",
    markup: "<div class=\"scroll\"><div class=\"space\"><div class=\"city\"><i></i><i></i><i></i></div></div><div class=\"runway\"></div></div>",
    css: ".scroll{position:absolute;inset:0;overflow:auto;perspective:450px}.space{height:100%;position:sticky;top:0;display:grid;place-items:center;perspective:420px}.city{display:flex;align-items:end;gap:8px;transform:rotateX(25deg) rotateY(var(--orbit,-28deg));transform-style:preserve-3d}.city i{width:12cqw;height:28cqw;background:repeating-linear-gradient(0deg,transparent 0 6px,#fff6 7px 9px),var(--fg);box-shadow:7px -4px 0 #68798b}.city i:nth-child(2){height:40cqw;transform:translateZ(12px)}.city i:nth-child(3){height:20cqw}.runway{height:180%}",
    hint: "Scroll inside the scene to orbit the skyline.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      q('.scroll').tabIndex=0;q('.scroll').onscroll=e=>{const el=e.target;root.style.setProperty('--orbit',(-28+120*el.scrollTop/(el.scrollHeight-el.clientHeight))+'deg')}
    }
  },
  {
    id: "tilt", title: "3D tilt and parallax", category: "Spatial and 3D",
    markup: "<button><i>◯</i><small>TOPOGRAPHIC SERIES</small><strong>Altitude</strong></button>",
    css: "perspective:420px;button{width:72%;height:64%;background:linear-gradient(135deg,var(--fg),#798fac);color:var(--bg);transform:rotateY(var(--ry)) rotateX(var(--rx));transform-style:preserve-3d;box-shadow:8px 10px 18px #0003}strong{transform:translateZ(24px);font:italic 11cqw Georgia}i{position:absolute;right:12%;top:8%;font-size:14cqw;transform:translateZ(38px)}",
    hint: "Move across the card to shift its depth layers.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      track();button(()=>nudge())
    }
  },
  {
    id: "iso", title: "Isometric dashboard", category: "Spatial and 3D",
    markup: "<button><div class=\"blocks\"><i></i><i></i><i></i></div><b>Inventory / Q1</b></button>",
    css: "button{width:80%;background:none;border:0}.blocks{display:flex;align-items:end;justify-content:center;height:38cqw;gap:3cqw;transform:skewY(-14deg);padding:6%}.blocks i{width:11cqw;height:48%;background:var(--fg);box-shadow:6px -4px 0 color-mix(in srgb,var(--fg),var(--bg) 35%);transition:height .4s}.blocks i:nth-child(2){height:92%}.blocks i:nth-child(3){height:67%}&.active .blocks i:first-child{height:85%}&.active .blocks i:nth-child(2){height:55%}",
    hint: "Compare quarterly inventory volumes.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>{toggle();q('b').textContent=isOn()?'Inventory / Q2':'Inventory / Q1'})
    }
  },
  {
    id: "bento", title: "Animated bento grid", category: "Spatial and 3D",
    markup: "<div class=\"bento\"><button>01<br>Studio</button><button>02<br>Works</button><button>03<br>Notes</button></div>",
    css: ".bento{display:grid;width:82%;height:68%;grid-template-columns:1.35fr 1fr;gap:5px}.bento button{background:var(--fg);color:var(--bg);border:0;border-radius:12px;font-size:5cqw;transition:scale .2s}.bento button:first-child{grid-row:span 2;font-size:8cqw}.bento button:hover{scale:.95}.bento button:nth-child(2){opacity:.83}",
    hint: "Select a tile to feature it in the grid.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      q('.bento').onclick=e=>{const el=e.target.closest('button');if(el){const grid=q('.bento');if(el===grid.firstElementChild)grid.append(el);else grid.prepend(el);if(!reduced)grid.firstElementChild.animate([{opacity:.5,transform:'scale(.88)'},{opacity:1,transform:'scale(1)'}],260)}}
    }
  },
  {
    id: "timeline", title: "Native scroll animation", category: "Motion-first",
    markup: "<div class=\"reader\" tabindex=\"0\"><i></i><section><small>SCROLL ESSAY</small><strong>Motion<br>in print.</strong></section><section><strong>In<br>sequence.</strong></section></div>",
    css: ".reader{position:absolute;inset:0;overflow:auto;scroll-timeline-name:--read}.reader i{display:block;position:sticky;top:0;height:6px;background:var(--fg);transform-origin:left;animation:fbProgress linear both;animation-timeline:--read}.reader section{height:100%;display:grid;align-content:center;padding:12%}strong{font:italic 15cqw/.92 Georgia}.reader section+section{background:var(--fg);color:var(--bg)}",
    hint: "Scroll the essay to fill its CSS-driven progress bar.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      
    }
  },
  {
    id: "kinetic", title: "Kinetic typography", category: "Motion-first",
    markup: "<button aria-label=\"Animate letters\"><small>TYPE IN MOTION</small><strong><i>F</i><i>L</i><i>U</i><i>X</i></strong></button>",
    css: "button{background:none;border:0}strong{display:flex;font:900 21cqw/1 system-ui;letter-spacing:-.12em}i{font-style:normal;transform:translateY(calc(var(--dy)*var(--k,1))) skewX(var(--ry));transition:transform .12s}i:nth-child(even){--k:-1}",
    hint: "Move or tap to split the letterforms.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      track();button(()=>nudge())
    }
  },
  {
    id: "magnet", title: "Magnetic button and cursor", category: "Motion-first",
    markup: "<i></i><button>Attract ↗</button>",
    css: "i{position:absolute;top:var(--y);left:var(--x);width:8%;aspect-ratio:1;border-radius:50%;border:1px solid var(--fg);pointer-events:none}button{background:var(--fg);color:var(--bg);border:0;border-radius:50px;padding:6% 10%;font-size:7cqw;transform:translate(var(--dx),var(--dy));transition:transform .1s}",
    hint: "Move near the button to pull it toward the cursor.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      track();button(el=>{toggle();el.textContent=isOn()?'Connected ✓':'Attract ↗'})
    }
  },
  {
    id: "goo", title: "Gooey and morphing blobs", category: "Motion-first",
    markup: "<svg viewBox=\"0 0 200 100\"><defs><filter id=\"goo\"><feGaussianBlur stdDeviation=\"4\"/><feColorMatrix values=\"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9\"/></filter></defs><g filter=\"url(#goo)\" fill=\"currentColor\"><circle cx=\"82\" cy=\"50\" r=\"29\"/><circle class=\"drop\" cx=\"119\" cy=\"50\" r=\"20\"/></g></svg><button>Split drops</button>",
    css: "svg{width:88%;position:absolute;top:13%}.drop{transition:transform .55s}&.active .drop{transform:translateX(36px)}button{align-self:end;margin:6%}",
    hint: "Split and merge the filtered droplets.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(el=>{toggle();el.textContent=isOn()?'Merge drops':'Split drops'})
    }
  },
  {
    id: "physics", title: "Physics UI", category: "Motion-first",
    markup: "<div class=\"tray\"><button class=\"sticker\">✿</button><button class=\"sticker\">★</button><button class=\"sticker\">✦</button></div>",
    css: ".tray{position:absolute;inset:0;background:linear-gradient(0deg,#0002 2%,transparent 3%)}.sticker{position:absolute;width:18%;aspect-ratio:1;padding:0;line-height:1;border-radius:25%;background:#ffab95;color:#402d39;font-size:10cqw;touch-action:none;cursor:grab;top:12%;left:14%}.sticker:nth-child(2){background:#cedf76;left:40%;top:35%}.sticker:nth-child(3){background:#bdabe4;left:62%;top:50%}",
    hint: "Drag and drop the stickers, or focus one and press Space.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      const tray=q('.tray'), bodies=[...tray.children].map(el=>({el,x:el.offsetLeft,y:el.offsetTop,v:0,held:false}));let last=0;
 for(const b of bodies){function move(e){const r=tray.getBoundingClientRect();b.x=Math.max(0,Math.min(r.width-b.el.offsetWidth,e.clientX-r.left-b.el.offsetWidth/2));b.y=Math.max(0,Math.min(r.height-b.el.offsetHeight,e.clientY-r.top-b.el.offsetHeight/2))}
 b.el.onpointerdown=e=>{b.held=true;b.v=0;b.el.setPointerCapture(e.pointerId);move(e)};
 b.el.onpointermove=e=>{if(b.held)move(e)};b.el.onlostpointercapture=()=>b.held=false;b.el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();b.v=-320}}}
 function tick(t){const dt=Math.min((t-last)/1000,.032);last=t;for(const b of [...bodies].sort((a,b)=>b.y-a.y)){
 const w=b.el.offsetWidth,h=b.el.offsetHeight;let floor=tray.clientHeight-h;
 for(const other of bodies)if(other!==b&&other.y>b.y&&Math.abs(other.x-b.x)<w*.85)floor=Math.min(floor,other.y-h);
 if(!b.held){b.v+=850*dt;b.y+=b.v*dt;if(b.y>=floor){b.y=floor;b.v=Math.abs(b.v)>50?-b.v*.32:0}}
 b.el.style.left=b.x+'px';b.el.style.top=b.y+'px'}requestAnimationFrame(tick)}requestAnimationFrame(tick)
    }
  },
  {
    id: "transition", title: "Shared-element transitions", category: "Motion-first",
    markup: "<button><i>✳</i><section><small>FIELD GUIDE</small><strong>Index</strong></section></button>",
    css: "button{width:76%;display:flex;align-items:center;justify-content:space-around;background:var(--fg);color:var(--bg);border:0;padding:7% 4%}i{font-size:14cqw;view-transition-name:field-symbol}&.active button{flex-direction:column}&.active i{font-size:22cqw}strong{font-size:8cqw}",
    hint: "Open the specimen and follow the shared symbol.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>{const change=()=>{toggle();q('strong').textContent=isOn()?'Specimen':'Index'};if(document.startViewTransition&&!reduced)document.startViewTransition(change);else change()})
    }
  },
  {
    id: "island", title: "Dynamic Island morphing", category: "Motion-first",
    markup: "<button aria-expanded=\"false\"><i>▥</i><b>Now playing</b><span>Studio radio　Ⅱ</span></button>",
    css: "button{background:#18191e;color:#f7f6ff;border:0;border-radius:40px;width:58%;min-height:15%;transition:width .3s,min-height .3s;overflow:hidden}&.active button{width:84%;min-height:45%}i{color:#a5ec99;margin-right:6px}span{display:none;margin-top:9px}&.active span{display:block}",
    hint: "Expand and collapse the playback pill.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(el=>{toggle();el.setAttribute('aria-expanded',isOn())})
    }
  },
  {
    id: "dither", title: "Dithered, ASCII and glitch", category: "Experimental and rare",
    markup: "<button><pre>░░▒▒▓██▓▒▒░░<br>▒▓█▓░░░░▓█▓▒<br>██░░ ◉◉ ░░██<br>▒▓█▓░░░░▓█▓▒<br>░░▒▒▓██▓▒▒░░</pre><small>SIGNAL / LOCKED</small></button>",
    css: "background:repeating-linear-gradient(0deg,#13241e 0 2px,#24372f 3px);button{background:none;border:0;color:#c5e9ac}pre{padding:0;background:none;font:bold 5cqw/.98 monospace;letter-spacing:.03em}&.active pre{text-shadow:3px 0 #f799af,-3px 0 #69e6fa;transform:skewX(-6deg)}",
    hint: "Distort the scanline signal.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>{toggle();q('small').textContent=isOn()?'SIGNAL / DRIFT':'SIGNAL / LOCKED'})
    }
  },
  {
    id: "sketch", title: "Hand-drawn and sketchy", category: "Experimental and rare",
    markup: "<button><small>NOTE TO SELF</small><strong>Try this!</strong><b>↳ pencil draft</b></button>",
    css: "background:radial-gradient(#8a79664d 1px,transparent 1px) 0/12px 12px,#f5efde;button{background:#fff9e8;border:2px solid #383630;border-radius:53% 9% 42% 5% / 7% 43% 9% 50%;color:#37332b;box-shadow:3px 4px 0 #887f6b;transform:rotate(-4deg);padding:7% 9%}strong{font:italic 12cqw Georgia;text-decoration:underline wavy #dc7452 1.5px}b{font:italic 4cqw Georgia}",
    hint: "Mark the sketch as a keeper.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>{toggle();q('strong').textContent=isOn()?'Keep this.':'Try this!';q('b').textContent=isOn()?'↳ circled idea':'↳ pencil draft'})
    }
  },
  {
    id: "chaos", title: "Anti-design layouts", category: "Experimental and rare",
    markup: "<button><small>UNSORTED ARCHIVE</small><strong>dis<br>order.</strong><i>↗</i></button>",
    css: "background:repeating-linear-gradient(90deg,var(--bg) 0 19%,#8884 20%);button{position:relative;width:84%;text-align:left;border:0;background:none}strong{font:900 18cqw/.74 system-ui;letter-spacing:-.12em;rotate:-9deg}i{position:absolute;right:6%;top:0;background:#ff653c;color:black;font:14cqw/.9 system-ui}&.active strong{rotate:6deg;translate:10% 0}&.active i{top:65%;right:3%}",
    hint: "Remix the broken grid.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(()=>toggle())
    }
  },
  {
    id: "noise", title: "Generative noise art", category: "Experimental and rare",
    markup: "<canvas></canvas><button>New seed ↻</button>",
    css: "background:repeating-radial-gradient(ellipse at 0% 0%,var(--bg) 0 4px,var(--fg) 5px 6px);canvas{position:absolute;inset:0;width:100%;height:100%}button{align-self:end;margin-bottom:5%}",
    hint: "Generate a new seeded contour field.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      const canvas=q('canvas'),ctx=canvas.getContext('2d');let seed=0;
 function draw(){const w=canvas.width=520,h=canvas.height=320;ctx.fillStyle=getComputedStyle(root).getPropertyValue('--bg');ctx.fillRect(0,0,w,h);ctx.strokeStyle=getComputedStyle(root).getPropertyValue('--fg');ctx.lineWidth=1.3;for(let i=-60;i<h+60;i+=5){ctx.beginPath();for(let x=0;x<=w;x+=3){const y=i+20*Math.sin(x/64+seed+i/52)+19*Math.cos(x/112-i/71+seed*.71);if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}}
 button(()=>{seed=crypto.getRandomValues(new Uint32Array(1))[0]/10000;draw()});draw();window.addEventListener('recolor',draw)
    }
  },
  {
    id: "ai", title: "AI-native interface", category: "Experimental and rare",
    markup: "<section><small>COMPOSER</small><p>Draft a component brief.</p><button>Stream example ↗</button></section>",
    css: "section{width:80%;padding:7%;border-radius:16px;border:2px solid transparent;background:linear-gradient(var(--bg),var(--bg)) padding-box,linear-gradient(var(--a),#e1a5fd,#6de1d7,#f6c283) border-box}p{min-height:3em;margin:8px 0;font-size:5cqw}",
    hint: "Run the local streaming-text example.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      let timer;button(el=>{clearInterval(timer);const words='Create an accessible search field with keyboard shortcuts, visible focus, and an empty state.'.split(' ');let i=0;q('p').textContent='';el.textContent='Replay stream';timer=setInterval(()=>{q('p').textContent+=words[i++]+' ';root.style.setProperty('--a',(100+i*13)+'deg');if(i===words.length)clearInterval(timer)},85)})
    }
  },
  {
    id: "hud", title: "HUD and sci-fi instruments", category: "Experimental and rare",
    markup: "<div class=\"scope\"><i></i></div><button>Radar / scanning</button>",
    css: "background:#111e24;color:#9ae4b8;.scope{width:45%;aspect-ratio:1;border-radius:50%;border:1px solid;position:absolute;top:10%;background:radial-gradient(circle at 63% 34%,#e9ff9e 0 2%,transparent 3%),repeating-radial-gradient(circle,transparent 0 20%,#79bfa84d 21% 22%)}.scope i{position:absolute;inset:0;border-radius:50%;background:conic-gradient(transparent 70%,#94efb780,transparent);animation:fbTurn 3s linear infinite}&.active .scope i{animation-play-state:paused}button{align-self:end;margin:5%;background:#13251e;color:#c3f8d1}",
    hint: "Freeze and resume the radar sweep.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      button(el=>{toggle();el.textContent=isOn()?'Radar / hold':'Radar / scanning'})
    }
  },
  {
    id: "audio", title: "Audio-reactive UI", category: "Experimental and rare",
    markup: "<section><small>SPECTRUM ANALYZER</small><div class=\"eq\"><i style=\"height:20%\"></i><i style=\"height:51%\"></i><i style=\"height:82%\"></i><i style=\"height:38%\"></i><i style=\"height:69%\"></i><i style=\"height:25%\"></i><i style=\"height:56%\"></i><i style=\"height:87%\"></i><i style=\"height:43%\"></i><i style=\"height:74%\"></i><i style=\"height:30%\"></i><i style=\"height:61%\"></i><i style=\"height:92%\"></i><i style=\"height:48%\"></i></div><button>Play sequence ▶</button></section>",
    css: "section{width:80%}.eq{display:flex;gap:3%;align-items:end;height:25cqw;margin:8% 0}.eq i{flex:1;background:linear-gradient(var(--fg),#9a87cb);border-radius:4px}",
    hint: "Play the synthesized sequence to drive the spectrum.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      let ctx,osc,interval,raf;const bars=[...root.querySelectorAll('.eq i')];
 button(async el=>{if(ctx){cancelAnimationFrame(raf);clearInterval(interval);osc.stop();await ctx.close();ctx=null;el.textContent='Play sequence ▶';return}
 ctx=new AudioContext();await ctx.resume();const analyser=ctx.createAnalyser(),gain=ctx.createGain();analyser.fftSize=1024;gain.gain.value=.035;osc=ctx.createOscillator();osc.type='triangle';osc.connect(analyser).connect(gain).connect(ctx.destination);const notes=[220,330,392,294,262,440];let i=0;function note(){osc.frequency.setTargetAtTime(notes[i++%notes.length],ctx.currentTime,.035)}note();osc.start();interval=setInterval(note,360);el.textContent='Stop ■';const bins=new Uint8Array(analyser.frequencyBinCount);function draw(){analyser.getByteFrequencyData(bins);bars.forEach((b,i)=>b.style.height=(6+90*bins[3+i*2]/255)+'%');raf=requestAnimationFrame(draw)}draw()})
    }
  },
  {
    id: "story", title: "Scrollytelling", category: "Experimental and rare",
    markup: "<div class=\"chapters\" tabindex=\"0\"><section><small>01 / DEPARTURE</small><strong>Shore.</strong></section><section><small>02 / DRIFT</small><strong>Open sea.</strong></section><section><small>03 / ARRIVAL</small><strong>Harbor.</strong></section></div><output>01 / 03</output>",
    css: ".chapters{position:absolute;inset:0;overflow:auto;scroll-snap-type:y proximity}.chapters section{height:100%;display:grid;align-content:center;padding:12%;scroll-snap-align:start;background:linear-gradient(150deg,transparent,var(--fg) 200%)}.chapters section:nth-child(2){background:#2a515e;color:white}.chapters section:nth-child(3){background:#eac9ae;color:#523f41}strong{font:italic 15cqw Georgia}output{position:absolute;bottom:5%;right:6%;background:#161923;color:white;padding:4px 8px;border-radius:20px;pointer-events:none}",
    hint: "Scroll through the three chapters.",
    run({root,q,button,track,point,nudge,toggle,isOn,reduced}) {
      q('.chapters').onscroll=e=>{const el=e.target;q('output').value='0'+(1+Math.round(el.scrollTop/el.clientHeight))+' / 03'}
    }
  }
];

atlas.push(...naturalStudies);
const baseStyles = `
.sample{position:relative;display:grid;place-items:center;isolation:isolate;container-type:inline-size;width:100%;height:100%;overflow:hidden;background:var(--bg);color:var(--fg);font:600 14px/1.2 system-ui,sans-serif;--x:50%;--y:50%;--dx:0px;--dy:0px;--rx:0deg;--ry:0deg;--a:132deg}
.sample *{box-sizing:border-box}.sample>*{grid-area:1/1}.sample button{position:relative;border:1px solid currentColor;border-radius:8px;background:var(--bg);color:var(--fg);padding:6px 10px;font:inherit;cursor:pointer}.sample strong,.sample small{display:block}.sample strong{font-size:12cqw;line-height:.98;letter-spacing:-.055em}.sample small,.sample output,.sample b{font:600 clamp(8px,3.5cqw,14px)/1.3 ui-monospace,monospace}.sample button:focus-visible,.sample input:focus-visible{outline:3px solid #fa904c;outline-offset:2px}
.sample:before{content:"";position:absolute;inset:0;background:linear-gradient(135deg,transparent 42%,var(--bg));opacity:.18;pointer-events:none;z-index:2}
@keyframes stripeRipple{from{transform:skewX(-9deg) translateX(-2px)}to{transform:skewX(9deg) translateX(2px)}}@keyframes thread{to{stroke-dashoffset:-16}}@keyframes plushBounce{from{transform:translateY(1%) scale(1.02,.98)}to{transform:translateY(-4%) scale(.98,1.02)}}@keyframes fbTurn{to{transform:rotate(1turn)}}@keyframes fbDrift{to{transform:rotate(22deg) scale(1.2)}}@keyframes fbRoad{to{background-position:0 17px}}@keyframes fbProgress{from{transform:scaleX(0)}to{transform:scaleX(1)}}
`;
function scoped(style){return '.sample.fx-'+style.id+'{'+style.css+'}'}
const rest = '@media(prefers-reduced-motion:reduce){.sample *,.sample *:before,.sample *:after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition:none!important}}';
export const feedStyles=baseStyles+atlas.map(scoped).join('\n')+rest+'\n.cover .sample *,.cover .sample *:before{animation-play-state:paused!important}.shot:hover .sample *,.shot:hover .sample *:before{animation-play-state:running!important}';
export function specimen(s){return '<div class="sample fx-'+s.style.id+'" style="--bg:'+s.bg+';--fg:'+s.fg+'">'+s.body+'</div>'}
function boot(run){
 const root=document.querySelector('.sample'),q=selector=>root.querySelector(selector);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let enabled=false,step=0;
 function toggle(){enabled=!enabled;root.classList.toggle('active',enabled)}
 function point(x,y){
   const values={'--x':x*100+'%','--y':y*100+'%','--dx':(x-.5)*32+'px','--dy':(y-.5)*24+'px','--ry':(x-.5)*28+'deg','--rx':(.5-y)*20+'deg','--a':(60+x*250)+'deg'};
   for(const [key,value] of Object.entries(values))root.style.setProperty(key,value);
 }
 function track(){root.onpointermove=e=>{const r=root.getBoundingClientRect();point((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}}
 function nudge(){step++;point(step%2?.82:.24,step%2?.36:.72)}
 function button(handler){q('button').onclick=e=>handler(e.currentTarget)}
 run({root,q,button,track,point,nudge,toggle,isOn:()=>enabled,reduced});
}
export function atlasSource(s){
 const script=s.style.run.toString().replace(/^run\(/,'function(');
 const behavior=s.style.id==='timeline'?'':'<script>('+boot.toString()+')('+script+');</script>';
 const css=baseStyles+scoped(s.style)+rest+'*{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;align-content:center;justify-items:center;gap:10px;padding:12px;background:var(--bg);color:var(--fg);font:14px system-ui}.frame{width:min(100%,560px,100vh);height:clamp(170px,68vh,350px);border-radius:16px;overflow:hidden;border:1px solid color-mix(in srgb,var(--fg) 32%,transparent)}.desk{max-width:540px;text-align:center;font-size:13px}';
 return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+s.title+'</title><!-- Frameboard Originals | CC0-1.0 --><style>'+css+'</style><body style="--bg:'+s.bg+';--fg:'+s.fg+'"><main class="frame">'+specimen(s)+'</main><div class="desk">'+s.style.hint+'</div>'+behavior+'</body></html>';
}
