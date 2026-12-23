// Moteur WebGL sans dépendance : fondu liquide entre deux captures, ondulation au curseur,
// courbure et séparation des couleurs selon la vitesse du défilement.
const VS = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const FS = `precision mediump float;varying vec2 v;uniform sampler2D A,B;uniform float p,vel,t,h;uniform vec2 m,ra,rb;
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
float a=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5),b=fract(sin(dot(i+vec2(1,0),vec2(12.9,78.2)))*43758.5),
c=fract(sin(dot(i+vec2(0,1),vec2(12.9,78.2)))*43758.5),d=fract(sin(dot(i+1.,vec2(12.9,78.2)))*43758.5);
return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
vec3 s(sampler2D tx,vec2 u,vec2 r,float k){u=(u-.5)*r+.5;u.x=mix(u.x,(u.x-.5)*r.x+.5,0.);
return vec3(texture2D(tx,u+vec2(k,0)).r,texture2D(tx,u).g,texture2D(tx,u-vec2(k,0)).b);}
void main(){vec2 u=v;u.y+=sin(u.x*3.14159)*vel*.09;
float d=distance(v,m);u+=normalize(v-m+.0001)*sin(d*38.-t*5.)*.012*smoothstep(.35,0.,d)*h;
float z=n(v*4.+t*.15);float e=smoothstep(0.,1.,clamp(p*1.8-(z*.5+v.y*.3),0.,1.));
float w=sin(p*3.14159);vec2 o=vec2(n(v*6.)-.5,n(v*6.+7.)-.5)*w*.25;float k=vel*.012+w*.007;
vec3 c=mix(s(A,(u-.5)*(1.-e*.15)+.5+o*e,ra,k),s(B,(u-.5)*(.85+e*.15)+.5-o*(1.-e),rb,k),e);
gl_FragColor=vec4(c+vec3(.45,.43,.65)*w*e*(1.-e),1.);}`;

export default function createLiquid(canvas, sources) {
  const gl = canvas.getContext('webgl', { antialias: false });
  if (!gl) return null;
  const prog = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, code);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const U = Object.fromEntries(['A', 'B', 'p', 'vel', 't', 'h', 'm', 'ra', 'rb'].map((k) => [k, gl.getUniformLocation(prog, k)]));
  gl.uniform1i(U.A, 0);
  gl.uniform1i(U.B, 1);

  const textures = sources.map(({ src, name }) => {
    const tex = { id: gl.createTexture(), ratio: 1.6 };
    const upload = (source) => {
      gl.bindTexture(gl.TEXTURE_2D, tex.id);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    };
    // Affiche typographique tant qu'il n'y a pas de capture.
    const poster = document.createElement('canvas');
    poster.width = 1280;
    poster.height = 800;
    const c = poster.getContext('2d');
    const g = c.createLinearGradient(0, 0, 1280, 800);
    g.addColorStop(0, '#7773a6');
    g.addColorStop(1, '#202033');
    c.fillStyle = g;
    c.fillRect(0, 0, 1280, 800);
    c.fillStyle = '#f2f0f5';
    c.font = 'italic 900 112px Poppins, Arial';
    c.textAlign = 'center';
    c.fillText(name.toUpperCase(), 640, 440, 1150);
    upload(poster);
    if (src) {
      const img = new Image();
      img.onload = () => {
        tex.ratio = img.width / img.height;
        upload(img);
      };
      img.src = src;
    }
    return tex;
  });

  return ({ from, to, p, vel, t, mouse, hover }) => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    const w = Math.round(canvas.clientWidth * ratio);
    const h = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    [textures[from], textures[to]].forEach((tex, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, tex.id);
      const k = w / h / tex.ratio;
      gl.uniform2f(i ? U.rb : U.ra, Math.min(1, k), Math.min(1, 1 / k));
    });
    gl.uniform1f(U.p, p);
    gl.uniform1f(U.vel, vel);
    gl.uniform1f(U.t, t);
    gl.uniform1f(U.h, hover);
    gl.uniform2f(U.m, mouse[0], mouse[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
