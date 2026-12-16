(()=>{var Up=Object.defineProperty;var Fp=(n,t)=>{for(var e in t)Up(n,e,{get:t[e],enumerable:!0})};var jn="darb",Du="darb1/",Nu="darb:";var bc=new TextEncoder,Uu=new TextDecoder,Fu={brokers:["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://test.mosquitto.org:8081/mqtt"],eager:2,ice:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]},Qn=(n=10)=>[...crypto.getRandomValues(new Uint8Array(n))].map(t=>"23456789abcdefghjkmnpqrstuvwxyz"[t%31]).join(""),wc=class{constructor(t,e,{onMsg:i,onUp:s,onDown:r}){Object.assign(this,{url:t,topic:e,onMsg:i,onUp:s,onDown:r}),this.up=!1,this.tries=0,this.dead=!1,this.open()}open(){if(this.dead)return;clearTimeout(this.retry);let t;try{t=new WebSocket(this.url,"mqtt")}catch{return this.again()}this.ws=t,t.binaryType="arraybuffer",this.buf=new Uint8Array(0),this.guard=setTimeout(()=>this.up||t.close(),14e3),t.onopen=()=>this.raw(16,[...Zo("MQTT"),4,2,0,40,...Zo(jn+Qn(14))]),t.onmessage=e=>this.feed(new Uint8Array(e.data)),t.onclose=()=>{this.ws===t&&(clearInterval(this.ping),clearTimeout(this.guard),this.up&&(this.up=!1,this.onDown?.()),this.again())},t.onerror=()=>{}}again(){this.dead||(this.retry=setTimeout(()=>this.open(),Math.min(1e3*1.7**this.tries++,15e3)))}kick(){this.dead||(!this.ws||this.ws.readyState>1?(this.tries=0,this.open()):this.up&&this.probe())}probe(){this.pong=!1,this.raw(192,[]),setTimeout(()=>{if(!this.pong&&this.up){let t=this.ws;this.up=!1,this.ws=null;try{t.close()}catch{}this.onDown?.(),this.tries=0,this.open()}},3500)}close(){this.dead=!0,clearInterval(this.ping),clearTimeout(this.retry),clearTimeout(this.guard);try{this.ws?.close()}catch{}}raw(t,e){if(this.ws?.readyState!==1)return;let i=[],s=e.length;do{let o=s%128;s>>=7,s&&(o|=128),i.push(o)}while(s);let r=new Uint8Array(1+i.length+e.length);r[0]=t,r.set(i,1),r.set(e,1+i.length),this.ws.send(r)}pub(t,e,i){if(!this.up)return!1;let s=Zo(t),r=new Uint8Array(s.length+e.length);return r.set(s),r.set(e,s.length),this.raw(i?49:48,r),!0}feed(t){let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let i=0;for(;e.length-i>=2;){let s=0,r=1,o=i+1,a;do{if(o>=e.length){this.buf=e.slice(i);return}a=e[o++],s+=(a&127)*r,r*=128}while(a&128);if(o+s>e.length)break;this.packet(e[i],e.subarray(o,o+s)),i=o+s}this.buf=e.slice(i)}packet(t,e){let i=t>>4;if(i===2){if(e[1])return this.ws.close();this.raw(130,[0,1,...Zo(this.topic+"/#"),0]),this.ping=setInterval(()=>this.raw(192,[]),25e3)}else if(i===9)this.up=!0,this.tries=0,clearTimeout(this.guard),this.onUp?.();else if(i===13)this.pong=!0;else if(i===3){let s=e[0]<<8|e[1];this.pong=!0,this.onMsg(Uu.decode(e.subarray(2,2+s)),e.slice(2+s))}}},Zo=n=>{let t=bc.encode(n);return[t.length>>8,t.length&255,...t]};async function Ou(n,t,{onJson:e,onAudio:i,onLink:s,cfg:r}){let o=async b=>new Uint8Array(await crypto.subtle.digest("SHA-256",bc.encode(Nu+b+":"+n))),a=Du+[...(await o("topic")).slice(0,12)].map(b=>b.toString(16).padStart(2,"0")).join(""),l=await crypto.subtle.importKey("raw",await o("key"),"AES-GCM",!1,["encrypt","decrypt"]),c=async b=>{let R=crypto.getRandomValues(new Uint8Array(12)),w=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:R},l,b)),P=new Uint8Array(12+w.length);return P.set(R),P.set(w,12),P},h=async b=>new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},l,b.slice(12))),u=new Set,f=[];async function d(b,R){try{let w=await h(R),P=b.slice(a.length+1);if(P[0]==="a")return i?.(w,P.slice(2));let C=JSON.parse(Uu.decode(w));if(C.f===t||u.has(C.q))return;u.add(C.q),u.size>400&&u.delete(u.values().next().value),e(C.k,C.d,C.f,C.r)}catch{}}let g=()=>s?.(f.filter(b=>b.up).length),S=b=>f.push(new wc(b,a,{onMsg:d,onUp:()=>{g(),p.onUp?.()},onDown:g})),p={get online(){return f.some(b=>b.up)},get brokers(){return f.map((b,R)=>b.up?r.brokers.indexOf(b.url):-1).filter(b=>b>=0)},async send(b,R,w,P){let C=await c(bc.encode(JSON.stringify({f:t,q:Qn(8),k:b,d:R,r:w}))),m=`${a}/${P?b+"/"+w:b}`;for(let x of f)x.pub(m,C,!!P)},async audio(b,R,w){let P=await c(b),C=f.filter(E=>E.up),m=E=>r.brokers.indexOf(E.url),x=R.filter(E=>E.length);for(;x.length;){let E=C.map(T=>[T,x.filter(A=>A.includes(m(T))).length]).sort((T,A)=>A[1]-T[1])[0];if(!E?.[1])break;E[0].pub(a+"/a/"+w,P),x=x.filter(T=>!T.includes(m(E[0])))}},kick(){f.forEach(b=>b.kick())},close(){f.forEach(b=>b.close()),clearTimeout(_)}};r.brokers.slice(0,r.eager).forEach(S);let _=setTimeout(()=>{p.online||r.brokers.slice(r.eager).forEach(S)},6e3);return p}var Tc=[];for(let n=0,t=7;n<89;n++)Tc.push(Math.min(32767,Math.round(t))),t=Math.max(t+1,t*1.1);var Bu=[-1,-1,-1,-1,2,4,6,8],Jo=(n,t,e)=>n<t?t:n>e?e:n;function Op(n){let t=n[0],e=20,i=new Uint8Array(4+n.length/2);i[0]=t&255,i[1]=t>>8&255,i[2]=e;for(let s=0;s<n.length;s++){let r=n[s]-t,o=0,a=Tc[e],l=a>>3;r<0&&(o=8,r=-r),r>=a&&(o|=4,r-=a,l+=a),r>=a>>1&&(o|=2,r-=a>>1,l+=a>>1),r>=a>>2&&(o|=1,l+=a>>2),t=Jo(o&8?t-l:t+l,-32768,32767),e=Jo(e+Bu[o&7],0,88),i[4+(s>>1)]|=s&1?o<<4:o}return i}function Bp(n){let t=(n[0]|n[1]<<8)<<16>>16,e=n[2],i=new Float32Array((n.length-4)*2);for(let s=0;s<i.length;s++){let r=n[4+(s>>1)]>>(s&1?4:0)&15,o=Tc[e],a=o>>3;r&4&&(a+=o),r&2&&(a+=o>>1),r&1&&(a+=o>>2),t=Jo(r&8?t-a:t+a,-32768,32767),e=Jo(e+Bu[r&7],0,88),i[s]=t/32768}return i}var kp=`registerProcessor('tap', class extends AudioWorkletProcessor{constructor(){super();this.o=new Int16Array(1600);this.n=0;this.s=0;this.c=0;this.t=0;this.k=sampleRate/16000}
process(i){const x=i[0][0];if(x)for(let j=0;j<x.length;j++){this.s+=x[j];this.c++;this.t++;if(this.t>=this.k){this.t-=this.k;const v=this.s/this.c;this.s=this.c=0;this.o[this.n++]=Math.max(-1,Math.min(1,v))*32767;if(this.n===1600){this.port.postMessage(this.o.slice());this.n=0}}}return true}})`;function ku({me:n,canTalk:t,ice:e,send:i,relay:s,onChange:r}){let o="all",a=null,l=null,c=null,h=!1,u=null,f=null,d=0,g=0,S=!1,p=new Map,_=new Map,b=document.createElement("div");b.hidden=!0,document.body.append(b);let R=()=>r?.(),w=O=>o==="all"||O.mate,P=()=>{for(let O of p.values())O.sender?.replaceTrack(c&&w(O)?c:null).catch(()=>{})};function C(){let O=!a;if(a??(a=new(window.AudioContext||window.webkitAudioContext)),a.state!=="running"&&a.resume().catch(()=>{}),O)for(let k of p.values())k.watch();return a}let m=O=>{let k=a.createAnalyser();return k.fftSize=512,O.connect(k),k},x=O=>{if(!O)return 0;let k=new Float32Array(O.fftSize);O.getFloatTimeDomainData(k);let D=0;for(let q of k)D+=q*q;return Math.min(1,Math.sqrt(D/k.length)*7)},E=O=>new Promise(k=>{if(O.iceGatheringState==="complete")return k();let D=setTimeout(k,2200);O.addEventListener("icegatheringstatechange",()=>O.iceGatheringState==="complete"&&(clearTimeout(D),k()))});class T{constructor(k){Object.assign(this,k,{mode:"connecting",pc:null,pid:null,sender:null,answer:null,remote:null,an:null,fails:0,nextT:0,rxLevel:0,rxAt:0,seen:[],dead:!1}),this.start()}start(){if(this.relayOnly){this.mode="relay",N();return}this.offerer?this.connect():this.wait=setTimeout(()=>!this.dead&&this.mode==="connecting"&&this.giveUp(),15e3)}drop(){clearTimeout(this.timer),this.pc&&(this.pc.onconnectionstatechange=this.pc.ontrack=null,this.pc.close()),this.pc=this.sender=null}end(){this.dead=!0,clearTimeout(this.retry),clearTimeout(this.wait),this.drop(),this.el?.remove(),this.node?.disconnect()}set(k){this.mode!==k&&(this.mode=k,N(),R())}fresh(k){this.drop(),this.pid=k;let D=this.pc=new RTCPeerConnection({iceServers:e});return D.ontrack=q=>{this.remote=q.streams[0]??new MediaStream([q.track]),this.el||(this.el=Object.assign(document.createElement("audio"),{autoplay:!0}),this.el.setAttribute("playsinline",""),b.append(this.el)),this.el.srcObject=this.remote,this.play(),this.watch()},D.onconnectionstatechange=()=>{if(this.pc!==D)return;let q=D.connectionState;q==="connected"?(clearTimeout(this.timer),this.fails=0,this.set("direct")):q==="failed"?this.giveUp():q==="disconnected"&&(clearTimeout(this.timer),this.timer=setTimeout(()=>this.pc===D&&D.connectionState!=="connected"&&this.giveUp(),4e3))},this.timer=setTimeout(()=>this.pc===D&&D.connectionState!=="connected"&&this.giveUp(),12e3),this.mode!=="relay"&&this.set("connecting"),D}giveUp(){this.drop(),!this.dead&&(this.fails++,this.set("relay"),this.offerer&&(clearTimeout(this.retry),this.retry=setTimeout(()=>!this.dead&&this.mode!=="direct"&&this.connect(),Math.min(15e3*this.fails,6e4))))}async connect(){let k=Math.random().toString(36).slice(2,9),D=this.fresh(k);try{let q=D.addTransceiver("audio",{direction:this.talks?"sendrecv":"sendonly"});if(this.sender=q.sender,c&&w(this)&&await this.sender.replaceTrack(c),await D.setLocalDescription(await D.createOffer()),await E(D),this.pc!==D)return;let X={k:"offer",id:k,sdp:D.localDescription.sdp};i(this.id,X);for(let tt of[3e3,6500])setTimeout(()=>this.pc===D&&D.signalingState==="have-local-offer"&&i(this.id,X),tt)}catch{this.pc===D&&this.giveUp()}}async signal(k){try{if(k.k==="offer"&&!this.offerer){if(this.pc&&k.id===this.pid){this.answer?.id===this.pid&&i(this.id,this.answer);return}let D=this.fresh(k.id);await D.setRemoteDescription({type:"offer",sdp:k.sdp}),this.said=t();let q=D.getTransceivers()[0];if(this.said?(q.direction="sendrecv",this.sender=q.sender,c&&w(this)&&await this.sender.replaceTrack(c)):q.direction="recvonly",await D.setLocalDescription(await D.createAnswer()),await E(D),this.pc!==D)return;this.answer={k:"answer",id:k.id,sdp:D.localDescription.sdp},i(this.id,this.answer)}else k.k==="again"&&this.offerer?performance.now()-(this.redo??-9e9)>1500&&(this.redo=performance.now(),clearTimeout(this.retry),this.connect()):k.k==="answer"&&this.offerer&&k.id===this.pid&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:k.sdp})}catch{this.giveUp()}}play(){this.el?.play().then(()=>{S&&(S=!1,R())}).catch(k=>{k.name==="NotAllowedError"&&!S&&(S=!0,R())})}watch(){if(!a&&this.remote&&navigator.userActivation?.hasBeenActive)return void C();!a||!this.remote||(this.node?.disconnect(),this.node=a.createMediaStreamSource(this.remote),this.an=m(this.node))}hear(k){if(this.mode==="direct")return;let D=k[3];if(this.seen.includes(D))return;this.seen.push(D),this.seen.length>12&&this.seen.shift();let q=C();if(q.state!=="running"){S||(S=!0,R());return}let X=Bp(k),tt=q.createBuffer(1,X.length,16e3);tt.copyToChannel(X,0);let ct=q.createBufferSource();ct.buffer=tt,ct.connect(q.destination);let vt=q.currentTime;if(this.nextT<vt+.02&&(this.nextT=vt+.22),this.nextT>vt+1.2)return;ct.start(this.nextT),this.nextT+=tt.duration;let It=0;for(let nt of X)It+=nt*nt;this.rxLevel=Math.min(1,Math.sqrt(It/X.length)*7),this.rxAt=performance.now()}get level(){return this.mode==="direct"?x(this.an):performance.now()-this.rxAt<260?this.rxLevel:0}}function A(O){let k=new Map(O.map(D=>[D.id,D]));for(let[D,q]of p){let X=k.get(D);!X||X.sn!==q.sn||X.offerer!==q.offerer||X.talks!==q.talks?(q.end(),p.delete(D),R()):(q.mate!==X.mate&&(q.mate=X.mate,P()),q.mine!==X.mine&&(q.mine=X.mine,!q.offerer&&q.answer&&q.said!==X.mine&&i(D,{k:"again"})))}for(let[D,q]of k)if(!p.has(D)){let X=new T(q);p.set(D,X);let tt=_.get(D);_.delete(D),tt&&!X.offerer&&performance.now()-tt.at<12e3&&X.signal(tt.m)}}async function F(O){if(O&&!c){if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error,{name:"Unsupported"});l=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),c=l.getAudioTracks()[0],c.onended=()=>{c=null,h=!1,f?.disconnect(),f=null;for(let k of p.values())k.sender?.replaceTrack(null).catch(()=>{});R()},C(),u=m(a.createMediaStreamSource(l)),P()}h=O,c&&(c.enabled=O),N(),R()}let V=()=>t()?[...p.values()].filter(O=>O.mode==="relay"&&w(O)).map(O=>O.id):[];async function N(){if(!(!(h&&c&&V().length)||f))try{C();let O=URL.createObjectURL(new Blob([kp],{type:"text/javascript"}));if(await a.audioWorklet.addModule(O),URL.revokeObjectURL(O),f||!l)return;f=new AudioWorkletNode(a,"tap",{numberOfOutputs:0}),a.createMediaStreamSource(l).connect(f),f.port.onmessage=k=>{let D=h?V():[];if(!D.length)return;let q=k.data,X=0;for(let tt=0;tt<q.length;tt+=4)X+=q[tt]*q[tt];if(Math.sqrt(X/(q.length/4))>220&&(d=performance.now()),performance.now()-d<700){let tt=Op(q);tt[3]=g=g+1&255,s(tt,D,o)}}}catch{f=null}}return{setPeers:A,setMic:F,links:p,get scope(){return o},setScope(O){o!==O&&(o=O,P(),N(),R())},onSignal(O,k){let D=p.get(O);k.k==="offer"&&(!D||D.offerer)?_.set(O,{m:k,at:performance.now()}):D?.signal(k)},onRelay(O,k){p.get(O)?.hear(k)},get micOn(){return h},get blocked(){return S},mode(O){return p.get(O)?.mode},unlock(){C();let O=!1;for(let k of p.values())k.el&&(k.play(),O=!0),k.remote&&!k.an&&k.watch();!O&&S&&(S=!1,R())},level(O){return O===n?h?x(u):0:p.get(O)?.level??0},stats:O=>p.get(O)?.pc?.getStats()}}var Is=function(n,t){let s=n,r=wr[t],o=null,a=0,l=null,c=[],h={},u=function(m,x){a=s*4+17,o=(function(E){let T=new Array(E);for(let A=0;A<E;A+=1){T[A]=new Array(E);for(let F=0;F<E;F+=1)T[A][F]=null}return T})(a),f(0,0),f(a-7,0),f(0,a-7),S(),g(),_(m,x),s>=7&&p(m),l==null&&(l=w(s,r,c)),b(l,x)},f=function(m,x){for(let E=-1;E<=7;E+=1)if(!(m+E<=-1||a<=m+E))for(let T=-1;T<=7;T+=1)x+T<=-1||a<=x+T||(0<=E&&E<=6&&(T==0||T==6)||0<=T&&T<=6&&(E==0||E==6)||2<=E&&E<=4&&2<=T&&T<=4?o[m+E][x+T]=!0:o[m+E][x+T]=!1)},d=function(){let m=0,x=0;for(let E=0;E<8;E+=1){u(!0,E);let T=Fi.getLostPoint(h);(E==0||m>T)&&(m=T,x=E)}return x},g=function(){for(let m=8;m<a-8;m+=1)o[m][6]==null&&(o[m][6]=m%2==0);for(let m=8;m<a-8;m+=1)o[6][m]==null&&(o[6][m]=m%2==0)},S=function(){let m=Fi.getPatternPosition(s);for(let x=0;x<m.length;x+=1)for(let E=0;E<m.length;E+=1){let T=m[x],A=m[E];if(o[T][A]==null)for(let F=-2;F<=2;F+=1)for(let V=-2;V<=2;V+=1)F==-2||F==2||V==-2||V==2||F==0&&V==0?o[T+F][A+V]=!0:o[T+F][A+V]=!1}},p=function(m){let x=Fi.getBCHTypeNumber(s);for(let E=0;E<18;E+=1){let T=!m&&(x>>E&1)==1;o[Math.floor(E/3)][E%3+a-8-3]=T}for(let E=0;E<18;E+=1){let T=!m&&(x>>E&1)==1;o[E%3+a-8-3][Math.floor(E/3)]=T}},_=function(m,x){let E=r<<3|x,T=Fi.getBCHTypeInfo(E);for(let A=0;A<15;A+=1){let F=!m&&(T>>A&1)==1;A<6?o[A][8]=F:A<8?o[A+1][8]=F:o[a-15+A][8]=F}for(let A=0;A<15;A+=1){let F=!m&&(T>>A&1)==1;A<8?o[8][a-A-1]=F:A<9?o[8][15-A-1+1]=F:o[8][15-A-1]=F}o[a-8][8]=!m},b=function(m,x){let E=-1,T=a-1,A=7,F=0,V=Fi.getMaskFunction(x);for(let N=a-1;N>0;N-=2)for(N==6&&(N-=1);;){for(let O=0;O<2;O+=1)if(o[T][N-O]==null){let k=!1;F<m.length&&(k=(m[F]>>>A&1)==1),V(T,N-O)&&(k=!k),o[T][N-O]=k,A-=1,A==-1&&(F+=1,A=7)}if(T+=E,T<0||a<=T){T-=E,E=-E;break}}},R=function(m,x){let E=0,T=0,A=0,F=new Array(x.length),V=new Array(x.length);for(let D=0;D<x.length;D+=1){let q=x[D].dataCount,X=x[D].totalCount-q;T=Math.max(T,q),A=Math.max(A,X),F[D]=new Array(q);for(let It=0;It<F[D].length;It+=1)F[D][It]=255&m.getBuffer()[It+E];E+=q;let tt=Fi.getErrorCorrectPolynomial(X),vt=Tr(F[D],tt.getLength()-1).mod(tt);V[D]=new Array(tt.getLength()-1);for(let It=0;It<V[D].length;It+=1){let nt=It+vt.getLength()-V[D].length;V[D][It]=nt>=0?vt.getAt(nt):0}}let N=0;for(let D=0;D<x.length;D+=1)N+=x[D].totalCount;let O=new Array(N),k=0;for(let D=0;D<T;D+=1)for(let q=0;q<x.length;q+=1)D<F[q].length&&(O[k]=F[q][D],k+=1);for(let D=0;D<A;D+=1)for(let q=0;q<x.length;q+=1)D<V[q].length&&(O[k]=V[q][D],k+=1);return O},w=function(m,x,E){let T=zu.getRSBlocks(m,x),A=Gu();for(let V=0;V<E.length;V+=1){let N=E[V];A.put(N.getMode(),4),A.put(N.getLength(),Fi.getLengthInBits(N.getMode(),m)),N.write(A)}let F=0;for(let V=0;V<T.length;V+=1)F+=T[V].dataCount;if(A.getLengthInBits()>F*8)throw"code length overflow. ("+A.getLengthInBits()+">"+F*8+")";for(A.getLengthInBits()+4<=F*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=F*8||(A.put(236,8),A.getLengthInBits()>=F*8));)A.put(17,8);return R(A,T)};h.addData=function(m,x){x=x||"Byte";let E=null;switch(x){case"Numeric":E=zp(m);break;case"Alphanumeric":E=Gp(m);break;case"Byte":E=Vp(m);break;case"Kanji":E=Hp(m);break;default:throw"mode:"+x}c.push(E),l=null},h.isDark=function(m,x){if(m<0||a<=m||x<0||a<=x)throw m+","+x;return o[m][x]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let m=1;for(;m<40;m++){let x=zu.getRSBlocks(m,r),E=Gu();for(let A=0;A<c.length;A++){let F=c[A];E.put(F.getMode(),4),E.put(F.getLength(),Fi.getLengthInBits(F.getMode(),m)),F.write(E)}let T=0;for(let A=0;A<x.length;A++)T+=x[A].dataCount;if(E.getLengthInBits()<=T*8)break}s=m}u(!1,d())},h.createTableTag=function(m,x){m=m||2,x=typeof x>"u"?m*4:x;let E="";E+='<table style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: "+x+"px;",E+='">',E+="<tbody>";for(let T=0;T<h.getModuleCount();T+=1){E+="<tr>";for(let A=0;A<h.getModuleCount();A+=1)E+='<td style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: 0px;",E+=" width: "+m+"px;",E+=" height: "+m+"px;",E+=" background-color: ",E+=h.isDark(T,A)?"#000000":"#ffffff",E+=";",E+='"/>';E+="</tr>"}return E+="</tbody>",E+="</table>",E},h.createSvgTag=function(m,x,E,T){let A={};typeof arguments[0]=="object"&&(A=arguments[0],m=A.cellSize,x=A.margin,E=A.alt,T=A.title),m=m||2,x=typeof x>"u"?m*4:x,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-description":null,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-title":null;let F=h.getModuleCount()*m+x*2,V,N,O,k,D="",q;for(q="l"+m+",0 0,"+m+" -"+m+",0 0,-"+m+"z ",D+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',D+=A.scalable?"":' width="'+F+'px" height="'+F+'px"',D+=' viewBox="0 0 '+F+" "+F+'" ',D+=' preserveAspectRatio="xMinYMin meet"',D+=T.text||E.text?' role="img" aria-labelledby="'+P([T.id,E.id].join(" ").trim())+'"':"",D+=">",D+=T.text?'<title id="'+P(T.id)+'">'+P(T.text)+"</title>":"",D+=E.text?'<description id="'+P(E.id)+'">'+P(E.text)+"</description>":"",D+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',D+='<path d="',O=0;O<h.getModuleCount();O+=1)for(k=O*m+x,V=0;V<h.getModuleCount();V+=1)h.isDark(O,V)&&(N=V*m+x,D+="M"+N+","+k+q);return D+='" stroke="transparent" fill="black"/>',D+="</svg>",D},h.createDataURL=function(m,x){m=m||2,x=typeof x>"u"?m*4:x;let E=h.getModuleCount()*m+x*2,T=x,A=E-x;return qp(E,E,function(F,V){if(T<=F&&F<A&&T<=V&&V<A){let N=Math.floor((F-T)/m),O=Math.floor((V-T)/m);return h.isDark(O,N)?0:1}else return 1})},h.createImgTag=function(m,x,E){m=m||2,x=typeof x>"u"?m*4:x;let T=h.getModuleCount()*m+x*2,A="";return A+="<img",A+=' src="',A+=h.createDataURL(m,x),A+='"',A+=' width="',A+=T,A+='"',A+=' height="',A+=T,A+='"',E&&(A+=' alt="',A+=P(E),A+='"'),A+="/>",A};let P=function(m){let x="";for(let E=0;E<m.length;E+=1){let T=m.charAt(E);switch(T){case"<":x+="&lt;";break;case">":x+="&gt;";break;case"&":x+="&amp;";break;case'"':x+="&quot;";break;default:x+=T;break}}return x},C=function(m){m=typeof m>"u"?2:m;let E=h.getModuleCount()*1+m*2,T=m,A=E-m,F,V,N,O,k,D={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},q={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},X="";for(F=0;F<E;F+=2){for(N=Math.floor((F-T)/1),O=Math.floor((F+1-T)/1),V=0;V<E;V+=1)k="\u2588",T<=V&&V<A&&T<=F&&F<A&&h.isDark(N,Math.floor((V-T)/1))&&(k=" "),T<=V&&V<A&&T<=F+1&&F+1<A&&h.isDark(O,Math.floor((V-T)/1))?k+=" ":k+="\u2588",X+=m<1&&F+1>=A?q[k]:D[k];X+=`
`}return E%2&&m>0?X.substring(0,X.length-E-1)+Array(E+1).join("\u2580"):X.substring(0,X.length-1)};return h.createASCII=function(m,x){if(m=m||1,m<2)return C(x);m-=1,x=typeof x>"u"?m*2:x;let E=h.getModuleCount()*m+x*2,T=x,A=E-x,F,V,N,O,k=Array(m+1).join("\u2588\u2588"),D=Array(m+1).join("  "),q="",X="";for(F=0;F<E;F+=1){for(N=Math.floor((F-T)/m),X="",V=0;V<E;V+=1)O=1,T<=V&&V<A&&T<=F&&F<A&&h.isDark(N,Math.floor((V-T)/m))&&(O=0),X+=O?k:D;for(N=0;N<m;N+=1)q+=X+`
`}return q.substring(0,q.length-1)},h.renderTo2dContext=function(m,x){x=x||2;let E=h.getModuleCount();for(let T=0;T<E;T++)for(let A=0;A<E;A++)m.fillStyle=h.isDark(T,A)?"black":"white",m.fillRect(A*x,T*x,x,x)},h};Is.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};Is.createStringToBytes=function(n,t){let e=(function(){let s=Xp(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),f=String.fromCharCode(l<<8|c),d=h<<8|u;a[f]=d,o+=1}if(o!=t)throw o+" != "+t;return a})(),i=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var hn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},wr={L:1,M:0,Q:3,H:2},Ui={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Fi=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^i},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return n[o-1]},s.getMaskFunction=function(o){switch(o){case Ui.PATTERN000:return function(a,l){return(a+l)%2==0};case Ui.PATTERN001:return function(a,l){return a%2==0};case Ui.PATTERN010:return function(a,l){return l%3==0};case Ui.PATTERN011:return function(a,l){return(a+l)%3==0};case Ui.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Ui.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Ui.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Ui.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Tr([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Tr([1,Oi.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case hn.MODE_NUMBER:return 10;case hn.MODE_ALPHA_NUM:return 9;case hn.MODE_8BIT_BYTE:return 8;case hn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case hn.MODE_NUMBER:return 12;case hn.MODE_ALPHA_NUM:return 11;case hn.MODE_8BIT_BYTE:return 16;case hn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case hn.MODE_NUMBER:return 14;case hn.MODE_ALPHA_NUM:return 13;case hn.MODE_8BIT_BYTE:return 16;case hn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1){let d=0,g=o.isDark(u,f);for(let S=-1;S<=1;S+=1)if(!(u+S<0||a<=u+S))for(let p=-1;p<=1;p+=1)f+p<0||a<=f+p||S==0&&p==0||g==o.isDark(u+S,f+p)&&(d+=1);d>5&&(l+=3+d-5)}for(let u=0;u<a-1;u+=1)for(let f=0;f<a-1;f+=1){let d=0;o.isDark(u,f)&&(d+=1),o.isDark(u+1,f)&&(d+=1),o.isDark(u,f+1)&&(d+=1),o.isDark(u+1,f+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(u,f)&&!o.isDark(u,f+1)&&o.isDark(u,f+2)&&o.isDark(u,f+3)&&o.isDark(u,f+4)&&!o.isDark(u,f+5)&&o.isDark(u,f+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,u)&&!o.isDark(f+1,u)&&o.isDark(f+2,u)&&o.isDark(f+3,u)&&o.isDark(f+4,u)&&!o.isDark(f+5,u)&&o.isDark(f+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1)o.isDark(f,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),Oi=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),Tr=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let o=0;o<n.length-s;o+=1)r[o]=n[o+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let o=0;o<i.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Oi.gexp(Oi.glog(i.getAt(o))+Oi.glog(s.getAt(a)));return Tr(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=Oi.glog(i.getAt(0))-Oi.glog(s.getAt(0)),o=new Array(i.getLength());for(let a=0;a<i.getLength();a+=1)o[a]=i.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Oi.gexp(Oi.glog(s.getAt(a))+r);return Tr(o,0).mod(s)},i},zu=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},i=function(s,r){switch(r){case wr.L:return n[(s-1)*4+0];case wr.M:return n[(s-1)*4+1];case wr.Q:return n[(s-1)*4+2];case wr.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=i(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],f=o[c*3+2];for(let d=0;d<h;d+=1)l.push(t(u,f))}return l},e})(),Gu=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},zp=function(n){let t=hn.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(o){return e.length},i.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return i},Gp=function(n){let t=hn.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},Vp=function(n){let t=hn.MODE_8BIT_BYTE,e=n,i=Is.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let o=0;o<i.length;o+=1)r.put(i[o],8)},s},Hp=function(n){let t=hn.MODE_KANJI,e=n,i=Is.stringToBytes;(function(o,a){let l=i(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Vu=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},Wp=function(){let n=0,t=0,e=0,i="",s={},r=function(a){i+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(n=n<<8|a&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)i+="="}},s.toString=function(){return i},s},Xp=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|o(l.charCodeAt(0)),s+=6}let a=i>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},$p=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let f=0;for(;u.length-f>255;)c.writeByte(255),c.writeBytes(u,f,255),f+=255;c.writeByte(u.length-f),c.writeBytes(u,f,u.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,f=0,d={};return d.write=function(g,S){if(g>>>S)throw"length over";for(;u+S>=8;)h.writeByte(255&(g<<u|f)),S-=8-u,g>>>=8-u,f=0,u=0;f=g<<u|f,u=u+S},d.flush=function(){u>0&&h.writeByte(f)},d},a=function(c){let h=1<<c,u=(1<<c)+1,f=c+1,d=l();for(let b=0;b<h;b+=1)d.add(String.fromCharCode(b));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(u));let g=Vu(),S=o(g);S.write(h,f);let p=0,_=String.fromCharCode(s[p]);for(p+=1;p<s.length;){let b=String.fromCharCode(s[p]);p+=1,d.contains(_+b)?_=_+b:(S.write(d.indexOf(_),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(_+b)),_=b)}return S.write(d.indexOf(_),f),S.write(u,f),S.flush(),g.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(f){if(u.contains(f))throw"dup key:"+f;c[f]=h,h+=1},u.size=function(){return h},u.indexOf=function(f){return c[f]},u.contains=function(f){return typeof c[f]<"u"},u};return r},qp=function(n,t,e){let i=$p(n,t);for(let a=0;a<t;a+=1)for(let l=0;l<n;l+=1)i.setPixel(l,a,e(l,a));let s=Vu();i.write(s);let r=Wp(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},Hu=Is,Wy=Is.stringToBytes;var Kt=n=>document.querySelector(n),ke=n=>String(n).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),ei=n=>String(n).replace(/\d/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]),jo=n=>String(n??"").replace(/[\u0000-\u001f‪-‮⁦-⁩<>]/g,"").replace(/\s+/g," ").trim().slice(0,14),oe=(n,t,e="")=>`<button id="${n}" class="${e}">${t}</button>`,Qo=(n,t,e,i)=>`<fieldset class="pickone"><legend>${t}</legend><div class="seg" style="--n:${e.length}">${e.map(([s,r])=>`<button role="radio" aria-checked="${i===s}" data-set="${n}" data-v="${s}">${r}</button>`).join("")}</div></fieldset>`,ti=(n,t)=>{let e=Kt(n);e&&e.textContent!==t&&(e.textContent=t)},ta=(n,t)=>{let e=Kt(n);e&&e._h!==t&&(e._h=t,e.innerHTML=t)},Er={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,t){try{localStorage.setItem(n,t)}catch{}}},Ac=n=>{try{return JSON.parse(n)}catch{return null}},qe={get:n=>Ac(Er.get(jn+":"+n)),set(n,t){Er.set(jn+":"+n,JSON.stringify(t))},del(n){try{localStorage.removeItem(jn+":"+n)}catch{}}},Yp=()=>{for(let n of["store:nm","shz:nm"]){let t=Er.get(n);if(t){let e=Ac(t);return jo(typeof e=="string"?e:e===null?t:"")}}return""},Ko={get(n){try{return sessionStorage.getItem(jn+":"+n)}catch{return null}},set(n,t){try{sessionStorage.setItem(jn+":"+n,t)}catch{}}},Ec=6048e5,Zp=6,Jp=8,Kp="https://asam42916-lgtm.github.io/store/games.json",jp=(document.currentScript?.src.match(/v=(\w+)/)??[])[1];function Wu(n){let t={...Fu,...window.GAME_CFG||{}},e=n.sfx,i=document.title,s={S:null,cfg:t,room:null,me:null,kind:"p",want:null,entered:!1,myName:Yp(),opt:{...n.defaults,...qe.get("opt")},links:0,voice:null,net:null,peers:new Map,sheet:null,backTo:null,bornAt:1/0,booted:!1,sn:Qn(6)};s.S=n.fresh();let{peers:r}=s,o=()=>n.seats(s.S),a=v=>o().find(L=>s.S.seats[L]?.id===v)??null,l=()=>s.me&&a(s.me),c=v=>{if(v===s.me)return!0;let L=r.get(v);return!!L&&performance.now()-L.at<17e3},h=v=>!!s.S.seats[v]&&c(s.S.seats[v].id),u=()=>s.S.h&&c(s.S.h)&&a(s.S.h)?s.S.h:s.S.seats[o().find(h)]?.id??null,f=()=>s.entered&&!!s.me&&u()===s.me&&(s.S.h===s.me||performance.now()-s.bornAt>12e3),d=new Map,g=v=>c(v)?(d.delete(v),0):(d.has(v)||d.set(v,performance.now()),performance.now()-d.get(v)),S=()=>o().every(v=>s.S.seats[v]),p=()=>[...r].filter(([v,L])=>L.in&&c(v)&&!a(v)).map(([v])=>v).sort(),_=v=>s.S.seats[v]?.nm||(v===l()?"\u0623\u0646\u062A":n.nameFor(v)),b=v=>{let L=a(v);return L?_(L):r.get(v)?.nm||"\u0636\u064A\u0641"},R=v=>!s.S.seats[v]||s.S.seats[v].id!==s.me&&g(s.S.seats[v].id)>25e3,w=()=>location.origin+location.pathname,P=()=>w()+"#"+s.room,C=()=>w()+"#g-"+s.room,m=()=>s.kind==="p"&&!l()&&!x(s.me),x=v=>s.S.pm.mute.includes(v),E=v=>!x(v)&&(!!a(v)||s.S.pm.open&&s.S.pm.ok.includes(v));function T(v){f()&&(s.S={...s.S,pm:{...s.S.pm,...v,v:s.S.pm.v+1}},N(!0),vt(!0))}function A(){if(!f()||!s.S.pm.open)return;let v=p(),L=Math.max(0,Jp-o().filter(Q=>s.S.seats[Q]&&!n.isBot?.(Q)).length),z=[...s.S.pm.ok.filter(Q=>v.includes(Q)&&!x(Q)),...v.filter(Q=>!s.S.pm.ok.includes(Q)&&!x(Q))].slice(0,L);z.join()!==s.S.pm.ok.join()&&T({ok:z})}let F=(v,L)=>T({mute:L?[...new Set([...s.S.pm.mute,v])].slice(-60):s.S.pm.mute.filter(z=>z!==v)});function V(){if(!s.room)return;let v=qe.get("room:"+s.room)??{},L=(v.ids??[]).filter(z=>z.id!==s.me);L.push({id:s.me,kind:s.kind,in:s.entered}),qe.set("room:"+s.room,{ids:L.slice(-6),S:s.S,X:n.keep?.(),t:Date.now()})}function N(v){let L=!s.booted;s.booted=!0,n.onState({local:v,boot:L}),V(),v&&k(),["end","join","invite","people"].includes(s.sheet)&&ht(s.sheet,!0),$t(),dt()}let O=0,k=()=>{s.net&&l()&&(O=performance.now(),s.net.send("s",s.S,l(),!0))};function D(v){s.S=v,N(!0)}function q(v,L){s.S={...s.S,seats:{...s.S.seats,...v},sv:s.S.sv+1},s.S.on=s.S.on||!!L||!n.manualStart&&S(),N(!0)}function X(v,L){if(!f()||L.k!=="p"||!L.in)return;let z=a(v),Q=jo(L.nm);if(z){s.S.seats[z].nm!==Q&&q({[z]:{id:v,nm:Q}});return}let gt=o().filter(Wt=>!s.S.seats[Wt]),Ot=o().filter(Wt=>s.S.seats[Wt]&&s.S.seats[Wt].id!==s.me&&g(s.S.seats[Wt].id)>25e3),ne=gt.includes(L.want)||Ot.includes(L.want)?L.want:gt[0]??Ot[0];ne&&q({[ne]:{id:v,nm:Q}})}function tt(v){l()||!R(v)||(s.kind="p",s.want=v,V(),B("\u0646\u062C\u0647\u0651\u0632 \u0645\u0642\u0639\u062F\u0643\u2026"),vt(!0),dt())}let ct=0;function vt(v){let L=performance.now();!s.net||!v&&L-ct<900||(ct=L,s.net.send("p",{k:s.kind,in:s.entered,nm:s.myName,want:s.want,sn:s.sn,mic:!!s.voice?.micOn,sc:s.voice?.scope,v:n.stamp(s.S),br:s.net.brokers,pm:f()?s.S.pm:void 0,...n.hiExtra?.()},"p"))}function It(v,L,z){if(v==="s"){let ne=n.stamp(s.S),Wt=n.merge(s.S,L);(n.stamp(Wt)!==ne||JSON.stringify(Wt)!==JSON.stringify(s.S))&&(s.S=Wt,N(!1));return}if(v==="x"){L.to===s.me&&(L.k==="app"?n.onMsg?.("x",L,z):At().onSignal(z,L));return}if(v!=="p")return n.onMsg?.(v,L,z);if(L.bye)return r.delete(z),nt();let Q=c(z),gt={k:L.k==="v"?"v":"p",in:!!L.in,nm:jo(L.nm),want:L.want,mic:!!L.mic,sn:L.sn,br:Array.isArray(L.br)?L.br:[],sc:L.sc==="team"?"team":"all",at:performance.now()},Ot=s.entered&&gt.in&&!r.get(z)?.in&&gt.k==="v";if(L.pm){let ne=n.newerPerm(s.S.pm,L.pm);ne!==s.S.pm&&ne.v!==s.S.pm.v&&(s.S={...s.S,pm:ne},N(!1))}n.onHi?.(L,z),r.set(z,gt),d.delete(z),X(z,gt),A(),Q||vt(!0),Ot&&l()&&B((gt.nm||"\u0636\u064A\u0641")+" \u062D\u0636\u0631"),L.v!==n.stamp(s.S)&&l()&&performance.now()-O>700&&k(),nt()}function nt(){$t(),dt(),["join","guest","invite","people"].includes(s.sheet)&&ht(s.sheet,!0)}let Et=!1,Rt=()=>!!n.twoTeams?.(),Gt=v=>{let L=a(v),z=l();return!!L&&!!z&&L!==z&&L[0]===z[0]};function At(){return s.voice??(s.voice=ku({me:s.me,canTalk:()=>E(s.me),ice:t.ice,send:(v,L)=>s.net.send("x",{...L,to:v},"x"),relay:(v,L,z)=>s.net.audio(v,L.map(Q=>r.get(Q)?.br??[]),z==="team"?s.me+"/t":s.me),onChange:()=>{dt(),vt(!0)}})),!Et&&Rt()&&l()&&s.voice.setScope("team"),window.__voice=s.voice,s.voice}function $t(){if(!s.entered||!s.net)return;let v=E(s.me),L=[...p(),...l()?[]:[s.me]].sort(),z=gt=>L.indexOf(gt)>=Zp,Q=[];for(let[gt,Ot]of r){if(!Ot.in||!c(gt))continue;let ne=E(gt);!v&&!ne||Q.push({id:gt,sn:Ot.sn,offerer:v&&(!ne||s.me<gt),talks:ne,mine:v,mate:Rt()&&Gt(gt),relayOnly:z(gt)||z(s.me)})}At(),Et||s.voice.setScope(Rt()&&l()?"team":"all"),s.voice.setPeers(Q),!v&&!m()&&s.voice.micOn&&(s.voice.setMic(!1),(!l()||x(s.me))&&B("\u0627\u0644\u0631\u0626\u064A\u0633 \u0642\u0641\u0644 \u0645\u0627\u064A\u0643\u0643"))}let _e=(v,L)=>{let[z,Q]=L.split("/");z!==s.me&&E(z)&&(!Q||Gt(z))&&s.voice?.onRelay(z,v)},kt={NotAllowedError:"\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0627\u0646\u0639 \u0627\u0644\u0645\u0627\u064A\u0643. \u0627\u0633\u0645\u062D \u0644\u0647 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \u0627\u0644\u0632\u0631 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",NotFoundError:"\u0645\u0627 \u0644\u0642\u064A\u0646\u0627 \u0645\u0627\u064A\u0643 \u0641\u064A \u062C\u0647\u0627\u0632\u0643. \u0648\u0635\u0651\u0644 \u0633\u0645\u0627\u0639\u0629 \u0641\u064A\u0647\u0627 \u0645\u0627\u064A\u0643 \u0648\u062C\u0631\u0651\u0628.",NotReadableError:"\u0627\u0644\u0645\u0627\u064A\u0643 \u0645\u0634\u063A\u0648\u0644 \u0628\u0628\u0631\u0646\u0627\u0645\u062C \u062B\u0627\u0646\u064A. \u0627\u0642\u0641\u0644\u0647 \u0648\u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",Unsupported:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u0627\u064A\u0643. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0633\u0641\u0627\u0631\u064A \u0623\u0648 \u0643\u0631\u0648\u0645."};async function Qt(v){if(e.unlock(),v&&!E(s.me)&&!m()){B("\u0627\u0644\u0631\u0626\u064A\u0633 \u0642\u0627\u0641\u0644 \u0645\u0627\u064A\u0643\u0643");return}try{await At().setMic(v)}catch(L){B(kt[L.name]??"\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0627\u064A\u0643. \u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",6e3)}dt(),vt(!0)}let se=v=>{let L=r.get(v);return!!L?.mic&&E(v)&&(L.sc!=="team"||Gt(v))};setInterval(()=>{if(!(!s.voice||document.hidden)){Kt("#mic").style.setProperty("--lvl",s.voice.level(s.me).toFixed(2));for(let v of document.querySelectorAll("[data-id]")){let L=s.voice.level(v.dataset.id);v.style.setProperty("--lvl",L.toFixed(2)),v.classList.toggle("talk",L>.06)}}},110);async function ft(v){let L=(qe.get("room:"+s.room)?.ids??[]).filter(Q=>Q.kind===v||Q.kind==="p"),z=Ko.get("id:"+s.room);L.sort((Q,gt)=>(gt.id===z)-(Q.id===z));for(let Q of L)if(await yt(Q.id,Q.id===z?1500:450))return Q;return null}async function yt(v,L){if(!navigator.locks)return!0;let z=performance.now()+L;do{if(await new Promise(gt=>navigator.locks.request(`${jn}:${s.room}:${v}`,{ifAvailable:!0},Ot=>(gt(!!Ot),Ot?new Promise(()=>{}):null))))return!0;await new Promise(gt=>setTimeout(gt,120))}while(performance.now()<z);return!1}async function St(v,L){s.kind=v;let z=null;if(L)s.room=Qn(12),s.entered=!0,s.me=Qn(),history.replaceState(null,"","#"+s.room),await yt(s.me,0),s.S=L(s.me);else{z=await ft(v);let Q=qe.get("room:"+s.room);if(Q&&Date.now()-Q.t<(n.stay??Ec)&&n.valid(Q.S))s.S=Q.S,n.restore?.(Q.X);else if(z)return qe.del("room:"+s.room),history.replaceState(null,"",location.pathname),location.reload();z?(s.me=z.id,s.kind=z.kind,s.entered=z.in):(s.me=Qn(),await yt(s.me,0))}Ko.set("id:"+s.room,s.me),j(),document.body.classList.add("in"),n.onEnter?.(L?"new":s.entered?"back":"door"),N(!1),s.entered?ht(L?"invite":null):ht(s.kind==="v"?"guest":"join"),s.net=await Ou(s.room,s.me,{cfg:t,onJson:It,onAudio:_e,onLink:Q=>{s.links=Q,Q&&s.bornAt===1/0&&(s.bornAt=performance.now()),dt(),Q&&vt()}}),s.net.onUp=()=>{vt(!0),k()},setInterval(()=>{vt();for(let[Q,gt]of r)performance.now()-gt.at>9e4&&r.delete(Q);for(let Q of o())s.S.seats[Q]&&g(s.S.seats[Q].id);A(),nt()},6e3),Tt()}let j=()=>{s.entered&&s.kind==="p"&&qe.set("last",{room:s.room,t:Date.now()})};function H(){let v=Kt("#nm");v&&(s.myName=jo(v.value),Er.set("store:nm",JSON.stringify(s.myName)))}function Z(v){H(),s.entered=!0,j(),e.unlock(),At().unlock(),ht(null),n.onEnter?.("in"),vt(!0),N(!1),v&&setTimeout(()=>Qt(!0),0)}addEventListener("pagehide",()=>s.net?.send("p",{bye:1},"p")),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&(s.net?.kick(),setTimeout(()=>vt(!0),300),Tt(),document.title=i)}),addEventListener("online",()=>s.net?.kick()),addEventListener("pageshow",v=>v.persisted&&s.net?.kick());let rt=()=>{let v=location.hash.match(/^#(g-)?([2-9a-hjkmnp-z]{8,16})$/);return v&&{room:v[2],k:v[1]?"v":"p"}};addEventListener("hashchange",()=>{let v=rt();v&&v.room!==s.room&&location.reload()});async function Tt(){try{await navigator.wakeLock?.request("screen")}catch{}}function qt(){try{for(let v of Object.keys(localStorage))v.startsWith(jn+":room:")&&Date.now()-(Ac(Er.get(v))?.t??0)>Ec&&localStorage.removeItem(v)}catch{}}async function Pt(){try{let v=((await(await fetch(location.pathname,{cache:"no-store"})).text()).match(/app\.js\?v=(\w+)/)??[])[1];if(!v||v===jp||Ko.get("upd")===v||!Y.includes(s.sheet))return;Ko.set("upd",v),location.reload()}catch{}}let U=null,fe=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,Jt=()=>{let v=navigator.userAgent,L=/iPhone|iPad|iPod/.test(v)||/Macintosh/.test(v)&&navigator.maxTouchPoints>1,z=/Safari/.test(v)&&!/Chrome|Chromium|CriOS|Edg|OPR|Android/.test(v);return L?"\u0627\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0641\u064A \u0633\u0641\u0627\u0631\u064A\u060C \u0627\u0636\u063A\u0637 \u0632\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629\u060C \u062B\u0645 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\xBB.":z?"\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \xAB\u0645\u0644\u0641\xBB \u0641\u064A \u0633\u0641\u0627\u0631\u064A \u0627\u062E\u062A\u0631 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 Dock\xBB.":/Firefox/.test(v)?"\u0641\u0627\u064A\u0631\u0641\u0648\u0643\u0633 \u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u062D\u0645\u064A\u0644. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0643\u0631\u0648\u0645 \u0648\u0627\u0636\u063A\u0637 \u0646\u0641\u0633 \u0627\u0644\u0632\u0631.":"\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0643\u0631\u0648\u0645 (\u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u062B\u0644\u0627\u062B \u0641\u0648\u0642) \u0627\u062E\u062A\u0631 \u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0635\u0641\u062D\u0629 \u0643\u062A\u0637\u0628\u064A\u0642. \u0625\u0630\u0627 \u0645\u0627 \u0644\u0642\u064A\u062A\u0647\u0627\u060C \u0641\u0627\u0644\u0644\u0639\u0628\u0629 \u0645\u062D\u0645\u0651\u0644\u0629 \u0639\u0646\u062F\u0643 \u0645\u0646 \u0642\u0628\u0644."};addEventListener("beforeinstallprompt",v=>{v.preventDefault(),U=v}),addEventListener("appinstalled",()=>{U=null,B("\u062A\u062D\u0645\u0651\u0644\u062A \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643"),s.sheet==="home"&&ht("home")});let te=[];function bt(v){let L=Array.isArray(v)?v:v?.games;if(!Array.isArray(L))return;let z=w().replace(/\/$/,"");te=L.map(Q=>({name:String(Q?.name??Q?.title??"").slice(0,40),url:String(Q?.url??Q?.link??"")})).filter(Q=>Q.name&&/^https?:\/\//.test(Q.url)&&Q.url.replace(/\/$/,"")!==z).slice(0,30),te.length&&s.sheet==="home"&&ht("home",!0)}let Re=()=>fetch(t.store??Kp,{cache:"no-cache"}).then(v=>v.ok?v.json():null).then(bt).catch(()=>{}),Yt=()=>`<label class="field"><span>\u0627\u0633\u0645\u0643 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)</span><input id="nm" maxlength="14" autocomplete="nickname" enterkeyhint="done" value="${ke(s.myName)}"></label>`,jt=v=>`<div class="teams">${n.groups().map(L=>`<div>${L.h?`<h3>${L.h}</h3>`:""}${L.seats.map(z=>{let Q=s.S.seats[z],gt=!Q||v&&!h(z),Ot=n.seatTag?.(z)??"";return v&&gt?`<button class="seat" data-seat="${z}" aria-pressed="${s.want===z}">${Ot}${s.want===z?"\u0645\u0643\u0627\u0646\u0643":"\u0627\u062C\u0644\u0633 \u0647\u0646\u0627"}</button>`:`<div class="seat taken">${Ot}<span>${Q?ke(Q.nm||(Q.id===s.me?"\u0623\u0646\u062A":"\u0644\u0627\u0639\u0628")):n.words.empty??"\u0641\u0627\u0636\u064A"}</span></div>`}).join("")}</div>`).join("")}</div>`,I=(v,L)=>`<div class="row">${oe("share"+v,"\u0623\u0631\u0633\u0644",L)}${oe("copy"+v,"\u0627\u0646\u0633\u062E")}${oe("qr"+v,"QR","slimb")}</div>`,y={home(){let v=qe.get("last"),L=v&&Date.now()-v.t<(n.stay??Ec)&&qe.get("room:"+v.room)?.S,z=!1;try{z=n.valid(L)&&n.resumable(L)}catch{}return`<h1>${n.title[0]}${n.title[1]?` <span lang="en" dir="ltr">${n.title[1]}</span>`:""}</h1><p>${n.words.home}</p><div class="row">${oe("setup","\u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629","main")}${z?oe("resume","\u0627\u0631\u062C\u0639 \u0644\u062C\u0644\u0633\u062A\u0643"):oe("tips","\u0643\u064A\u0641 \u0623\u0644\u0639\u0628")}</div><div class="row slim">${fe()?"":oe("install","\u062D\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643")}${te.length?oe("store","\u0623\u0644\u0639\u0627\u0628\u0646\u0627","slimb"):""}</div>`},store:()=>`<h2>\u0623\u0644\u0639\u0627\u0628\u0646\u0627</h2><div class="list">${te.map(v=>`<a class="lnk" href="${ke(v.url)}">${ke(v.name)}</a>`).join("")}${oe("close","\u0631\u062C\u0648\u0639")}</div>`,setup:()=>`<h2>\u062C\u0647\u0651\u0632 \u0627\u0644\u062C\u0644\u0633\u0629</h2>${n.setup(s.opt)}${Yt()}<div class="row">${oe("new","\u0627\u0641\u062A\u062D \u0627\u0644\u062C\u0644\u0633\u0629","main")}${oe("home","\u0631\u062C\u0648\u0639")}</div>`,install:()=>`<h2>\u062D\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643</h2><p>${Jt()}</p><div class="row">${oe("close","\u0631\u062C\u0648\u0639","main")}</div>`,invite(){let v=!S()&&!s.S.over,L=f()&&!s.S.on&&n.canStart();return`<h2>${v?"\u0623\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u0644\u0627\u0639\u0628\u064A\u0646":"\u0627\u062F\u0639\u064F \u0636\u064A\u0648\u0641 \u064A\u062D\u0636\u0631\u0648\u0646"}</h2><p class="sub">${n.ruleText(s.S)}</p>${n.showSeats?.()===!1?"":jt(!1)}
      ${v?`<div class="inv"><b>\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646</b><span>${n.words.pLink()}</span>${I("P","main")}</div>`:""}
      <div class="inv"><b>\u0631\u0627\u0628\u0637 \u0627\u0644\u0636\u064A\u0648\u0641</b><span>${n.words.gLink}</span>${I("G",v?"":"main")}</div>
      ${L?`<div class="row slim">${oe("startNow",n.words.start(),"main")}</div>`:""}${s.S.on||s.backTo?`<div class="row slim">${oe("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`:""}`},qr:()=>`<h2>${pt==="P"?"\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646":"\u0631\u0627\u0628\u0637 \u0627\u0644\u0636\u064A\u0648\u0641"}</h2><p class="sub">\u064A\u0648\u062C\u0651\u0647 \u0643\u0627\u0645\u064A\u0631\u0627 \u062C\u0648\u0627\u0644\u0647 \u0639\u0644\u0649 \u0627\u0644\u0631\u0645\u0632 \u0648\u062A\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0646\u062F\u0647.</p><div class="qr">${_t(pt==="P"?P():C())}</div><div class="row">${oe("close","\u0631\u062C\u0648\u0639","main")}</div>`,tips:()=>`<h2>\u0643\u064A\u0641 \u0623\u0644\u0639\u0628</h2><ol class="tips">${n.tips().map(([v,L])=>`<li><b>${v}</b> ${L}</li>`).join("")}</ol><div class="row">${oe("tipsOk",s.room?"\u0641\u0647\u0645\u062A\u060C \u0646\u0644\u0639\u0628":"\u0631\u062C\u0648\u0639","main")}</div>`,join(){let v=o().some(h);return S()&&o().every(h)?`<h2>\u0627\u0644\u0645\u0642\u0627\u0639\u062F \u0645\u0643\u062A\u0645\u0644\u0629</h2><p>\u062A\u0642\u062F\u0631 \u062A\u062D\u0636\u0631 \u0643\u0636\u064A\u0641: \u062A\u0634\u0648\u0641 \u0627\u0644\u0644\u0639\u0628 \u0648\u062A\u0633\u0645\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646.</p>${Yt()}<div class="row">${oe("asGuest","\u0627\u062F\u062E\u0644 \u0643\u0636\u064A\u0641","main")}${oe("mine","\u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629 \u062C\u062F\u064A\u062F\u0629")}</div>`:((!s.want||!o().includes(s.want)||h(s.want))&&(s.want=o().find(z=>!h(z))??null),`<h2>\u0635\u0627\u062D\u0628\u0643 \u064A\u062F\u0639\u0648\u0643 \u0644\u0644\u0639\u0628</h2>${v?`<p class="sub">${n.ruleText(s.S)}</p>`:""}${n.showSeats?.()===!1?`<p>${v?n.words.waits:"\u0627\u062F\u062E\u0644\u060C \u0648\u062A\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628\u0629 \u0623\u0648\u0644 \u0645\u0627 \u064A\u0643\u0648\u0646 \u0635\u0627\u062D\u0628\u0643 \u0641\u0627\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629."}</p>`:jt(!0)}${Yt()}<div class="row">${oe("inMic","\u0627\u062F\u062E\u0644 \u0648\u0643\u0644\u0651\u0645\u0647\u0645","main")}${oe("inQuiet","\u0627\u062F\u062E\u0644 \u0628\u062F\u0648\u0646 \u0645\u0627\u064A\u0643")}</div><div class="row slim">${oe("asGuest","\u0627\u062F\u062E\u0644 \u0643\u0636\u064A\u0641")}</div>`)},guest:()=>`<h2>\u0623\u0646\u062A \u0645\u062F\u0639\u0648 \u062A\u062D\u0636\u0631 \u0627\u0644\u0644\u0639\u0628\u0629</h2><p>\u062A\u0634\u0648\u0641 \u0627\u0644\u0644\u0639\u0628 \u0648\u062A\u0633\u0645\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646. ${s.S.pm.open?"\u0648\u0645\u0627\u064A\u0643\u0643 \u064A\u0634\u062A\u063A\u0644 \u0625\u0630\u0627 \u0636\u063A\u0637\u062A\u0647.":"\u0648\u0645\u0627\u064A\u0643\u0643 \u0645\u0642\u0641\u0648\u0644 \u0644\u064A\u0646 \u064A\u0641\u062A\u062D\u0647 \u0627\u0644\u0631\u0626\u064A\u0633."}</p>${Yt()}<div class="row">${oe("asGuest","\u0627\u062F\u062E\u0644 \u0643\u0636\u064A\u0641","main")}</div>`,people(){let v=p(),L=f(),z=!l()&&s.entered,Q=s.S.pm.mute.filter(Ot=>a(Ot)),gt=(Ot,ne)=>`<div class="man" data-id="${ke(Ot)}"><i class="ear"></i><span>${ke(ne)}${x(Ot)?"\u060C \u0645\u0643\u062A\u0648\u0645":r.get(Ot)?.mic&&E(Ot)?"\u060C \u0645\u0627\u064A\u0643\u0647 \u0634\u063A\u0651\u0627\u0644":""}</span>${L&&Ot!==s.me?`<button data-mute="${ke(Ot)}">${x(Ot)?"\u0627\u0641\u062A\u062D \u0645\u0627\u064A\u0643\u0647":"\u0627\u0643\u062A\u0645\u0647"}</button>`:""}</div>`;return`<h2>\u0627\u0644\u062D\u0636\u0648\u0631</h2>${L?`<p class="sub">${s.S.pm.open?"\u0645\u0627\u064A\u0643\u0627\u062A \u0627\u0644\u0636\u064A\u0648\u0641 \u0645\u0641\u062A\u0648\u062D\u0629: \u0643\u0644 \u0636\u064A\u0641 \u064A\u0634\u063A\u0651\u0644 \u0645\u0627\u064A\u0643\u0647 \u0628\u0646\u0641\u0633\u0647.":"\u0645\u0627\u064A\u0643\u0627\u062A \u0627\u0644\u0636\u064A\u0648\u0641 \u0645\u0642\u0641\u0648\u0644\u0629: \u064A\u0633\u0645\u0639\u0648\u0646 \u0628\u0633."}</p><div class="row">${oe("gOpen",s.S.pm.open?"\u0627\u0642\u0641\u0644 \u0645\u0627\u064A\u0643\u0627\u062A \u0627\u0644\u0636\u064A\u0648\u0641":"\u0627\u0641\u062A\u062D \u0645\u0627\u064A\u0643\u0627\u062A \u0627\u0644\u0636\u064A\u0648\u0641","main")}${v.length&&s.S.pm.open?oe("gMute",v.every(x)?"\u0627\u0641\u062A\u062D \u0644\u0644\u0643\u0644":"\u0627\u0643\u062A\u0645 \u0627\u0644\u0643\u0644"):""}</div>`:""}<div class="men">${z?gt(s.me,s.myName||"\u0623\u0646\u062A"):""}${[...v,...Q].map(Ot=>gt(Ot,b(Ot))).join("")}${!v.length&&!z&&!Q.length?"<p>\u0645\u0627 \u062F\u062E\u0644 \u0636\u064A\u0648\u0641 \u0644\u0644\u062D\u064A\u0646.</p>":""}</div><div class="row slim">${oe("invite","\u0627\u062F\u0639\u064F \u0636\u064A\u0648\u0641")}${oe("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`},...n.sheets},Y=["home","setup","join","guest","store","door"],pt="P",ut=()=>Y.includes(s.sheet)||!s.room;function _t(v){let L=Hu(0,"M");L.addData(v),L.make();let z=L.getModuleCount(),Q="";for(let gt=0;gt<z;gt++)for(let Ot=0;Ot<z;Ot++)L.isDark(gt,Ot)&&(Q+=`M${Ot} ${gt}h1v1h-1z`);return`<svg viewBox="-3 -3 ${z+6} ${z+6}" role="img" aria-label="\u0631\u0645\u0632 QR \u0644\u0644\u0631\u0627\u0628\u0637" shape-rendering="crispEdges"><rect x="-3" y="-3" width="${z+6}" height="${z+6}" fill="#fff"/><path d="${Q}" fill="#12302b"/></svg>`}function ht(v,L){let z=Kt("#sheet"),Q=Kt("#sheetIn"),gt=v?y[v]():"";if(L&&s.sheet===v){let Ot=Kt("#nm"),ne=Ot?.value,Wt=document.activeElement===Ot&&Ot,Me=Wt&&Ot.selectionStart;if(Q._h===gt)return;if(Q._h=gt,Q.innerHTML=gt,Ot&&Kt("#nm")&&(Kt("#nm").value=ne,Wt)){Kt("#nm").focus();try{Kt("#nm").setSelectionRange(Me,Me)}catch{}}return n.onSheet?.(v,!0),it()}s.sheet=v,document.body.classList.toggle("home",!!v&&ut()),z.classList.toggle("open",!!v),z.dataset.k=v??"",v&&(Q._h=gt,Q.innerHTML=gt,Q.scrollTop=0),Kt("#hud").inert=!!v&&ut(),n.onSheet?.(v,!1),it()}function it(){let v=document.documentElement.style;v.setProperty("--dock",(innerWidth>innerHeight?0:Kt("#dock").offsetHeight)+"px"),v.setProperty("--foe",Kt("#foe").offsetHeight+"px"),n.inset({W:innerWidth,H:innerHeight,wide:innerWidth>innerHeight,home:document.body.classList.contains("home"),sheet:s.sheet?Kt("#sheet").offsetHeight:0,sheetW:s.sheet?Kt("#sheet").offsetWidth:0,foe:Kt("#foe").offsetHeight,dock:Kt("#dock").offsetHeight,col:Kt("#hud").offsetWidth})}addEventListener("resize",()=>setTimeout(it,30));let ot=new ResizeObserver(()=>it());ot.observe(Kt("#dock")),ot.observe(Kt("#foe"));let wt;function B(v,L=3200){let z=Kt("#toast");z.textContent=v,z.classList.add("show"),clearTimeout(wt),wt=setTimeout(()=>z.classList.remove("show"),L)}async function at(v){try{await navigator.clipboard.writeText(v)}catch{let L=Object.assign(document.createElement("textarea"),{value:v});document.body.append(L),L.select(),document.execCommand("copy"),L.remove()}B("\u0627\u0646\u062A\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637")}async function st(v){if(navigator.share)try{await navigator.share({url:v})}catch(L){L.name!=="AbortError"&&at(v)}else open("https://wa.me/?text="+encodeURIComponent(v),"_blank","noopener")}let Mt=null,xt=()=>{Mt=s.backTo,s.backTo="invite",ht("qr")},mt={setup(){ht("setup")},home(){H(),ht("home")},new(){H(),qe.set("opt",s.opt),St("p",v=>n.create(v,s.opt,s.myName))},resume(){location.hash=qe.get("last").room,location.reload()},mine(){history.replaceState(null,"",location.pathname),location.reload()},invite(){s.backTo=s.sheet==="people"?"people":"menu",ht("invite")},close(){let v=s.backTo==="menu"&&s.sheet==="invite"?null:s.backTo;s.backTo=s.sheet==="qr"?Mt:null,ht(v)},store(){s.backTo="home",ht("store")},async install(){if(!U)return H(),s.backTo=s.sheet,ht("install");let v=U;U=null,v.prompt(),(await v.userChoice).outcome!=="accepted"&&(U=v),s.sheet==="home"&&ht("home")},shareP:()=>st(P()),copyP:()=>at(P()),shareG:()=>st(C()),copyG:()=>at(C()),qrP(){pt="P",xt()},qrG(){pt="G",xt()},tips(){s.backTo=null,ht("tips")},tipsOk(){qe.set("seen",1),ht(s.room?null:"home"),dt()},people(){s.backTo=null,ht("people")},gOpen(){T({open:!s.S.pm.open,ok:[]}),A(),ht("people",!0)},gMute(){let v=p(),L=v.every(x);T({mute:L?s.S.pm.mute.filter(z=>!v.includes(z)):[...new Set([...s.S.pm.mute,...v])].slice(-60)}),A(),ht("people",!0)},startNow(){n.start?n.start():q({},!0)},inMic:()=>Z(!0),inQuiet:()=>Z(!1),asGuest(){s.kind="v",Z(!1)},...n.act};Kt("#sheet").addEventListener("click",v=>{let L=v.target.closest("button");if(!(!L||L.disabled)){if(e.unlock(),s.voice?.unlock(),L.dataset.set){let z=L.dataset.v;return s.opt={...s.opt,[L.dataset.set]:typeof n.defaults[L.dataset.set]=="number"?+z:z},ht("setup",!0)}if(L.dataset.seat)return s.want=L.dataset.seat,ht("join",!0);if(L.dataset.mute)return F(L.dataset.mute,!x(L.dataset.mute)),A(),ht("people",!0);n.onClick?.(L)||mt[L.id]?.()}}),Kt("#sheet").addEventListener("keydown",v=>{v.key==="Enter"&&v.target.id==="nm"&&(v.preventDefault(),v.target.blur())}),Kt("#mic").onclick=()=>Qt(!s.voice?.micOn),Kt("#crowd").onclick=()=>{s.backTo=null,ht("people")},Kt("#hear").onclick=()=>{s.voice?.unlock(),dt()};let Ct=()=>{s.backTo=null,ht(s.sheet==="menu"?null:!s.S.on&&l()?"invite":"menu")};Kt("#menu").onclick=()=>n.onMenu?.()||Ct();let re=Kt("#scope");re&&(re.onclick=()=>{Et=!0,At().setScope(s.voice.scope==="team"?"all":"team"),B(s.voice.scope==="team"?"\u0635\u0648\u062A\u0643 \u0627\u0644\u062D\u064A\u0646 \u064A\u0648\u0635\u0644 \u0644\u0634\u0631\u064A\u0643\u0643 \u0641\u0642\u0637":"\u0627\u0644\u062D\u064A\u0646 \u064A\u0633\u0645\u0639\u0643 \u0627\u0644\u0643\u0644\u060C \u0648\u0645\u0639\u0647\u0645 \u0627\u0644\u0636\u064A\u0648\u0641"),dt(),vt(!0)}),Kt("#sit").onclick=()=>{let v=Kt("#sit").dataset.k;v&&tt(v)};function dt(){if(!s.room)return;let v=l(),L=s.entered&&!v,z=s.voice,Q=!!z?.micOn,gt=Kt("#mic"),Ot=s.entered&&E(s.me);gt.classList.toggle("on",Q),gt.setAttribute("aria-pressed",Q),gt.hidden=!!L&&!Ot,ti("#micLabel",Q?"\u0627\u0644\u0645\u0627\u064A\u0643 \u0634\u063A\u0651\u0627\u0644":v&&x(s.me)?"\u0645\u0627\u064A\u0643\u0643 \u0645\u0643\u062A\u0648\u0645":"\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0627\u064A\u0643");let ne=p().length+(L?1:0);if(Kt("#crowd").hidden=!ne,ta("#crowd",`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/></svg><span>${ei(ne)}</span>`),Kt("#crowd").setAttribute("aria-label",`\u0627\u0644\u062D\u0636\u0648\u0631 ${ei(ne)}`),re){let Ue=z?z.scope==="team":Rt();re.hidden=!(Rt()&&v),re.classList.toggle("all",!Ue),ti("#scope",Ue?"\u064A\u0633\u0645\u0639\u0643: \u0634\u0631\u064A\u0643\u0643":"\u064A\u0633\u0645\u0639\u0643: \u0627\u0644\u0643\u0644")}let Wt=z?[...z.links].filter(([Ue])=>Q||r.get(Ue)?.mic).map(([,Ue])=>Ue.mode):[];ti("#voice",z?.blocked?"":Wt.includes("relay")?"\u0627\u0644\u0635\u0648\u062A \u0639\u0628\u0631 \u062E\u0627\u062F\u0645 \u0648\u0633\u064A\u0637 (\u062A\u0623\u062E\u064A\u0631 \u0628\u0633\u064A\u0637)":""),Kt("#hear").hidden=!z?.blocked;let Me=L&&s.S.on&&!n.isOver?.()?o().find(R):null,Ne=Kt("#vacant");Ne.hidden=!Me||s.kind==="p",Me&&(ti("#vacantText",s.S.seats[Me]?`${_(Me)} \u063A\u0627\u064A\u0628`:n.words.vacant??"\u0641\u064A\u0647 \u0645\u0642\u0639\u062F \u0641\u0627\u0636\u064A"),Kt("#sit").dataset.k=Me),n.hud(),document.hidden&&document.body.classList.contains("mine")&&(document.title="\u062F\u0648\u0631\u0643: "+i)}let Xt=(v,L="")=>{let z=s.S.seats[v];if(!z)return'<span class="chip empty">\u0645\u0642\u0639\u062F \u0641\u0627\u0636\u064A</span>';let Q=z.id===s.me?s.voice?.micOn:se(z.id);return`<span class="chip ${h(v)?"":"away"} ${Q?"mic":""} ${L}" data-id="${ke(z.id)}"><i class="ear"></i><span>${ke(_(v))}</span></span>`};function W(){qt();let v=rt();v?(s.room=v.room,St(v.k)):ht("home"),document.body.classList.add("ready"),Pt(),Re(),document.fonts?.ready.then(it)}return Object.assign(s,{seatsNow:o,seatOf:a,mySeat:l,alive:c,present:h,boss:u,amBoss:f,goneFor:g,freeSeat:R,full:S,guests:p,nameOf:_,personName:b,speaks:E,muted:x,mute:F,setPerm:T,changed:N,commit:D,setSeats:q,takeSeat:tt,publish:k,hi:vt,onJson:It,refresh:nt,mic:Qt,audible:se,sameTeam:Gt,show:ht,insets:it,toast:B,hud:dt,chip:Xt,seatList:jt,ACT:mt,start:W,store:qe,send:(v,L,z)=>s.net?.send(v,L,z??v),tell:(v,L)=>s.net?.send("x",{...L,k:"app",to:v},"x"),pLink:P,gLink:C,TITLE:i,isEntry:ut})}var Tf=0,fh=1,Ef=2;var xo=1,Af=2,sr=3,Ki=0,sn=1,li=2,ms=0,rr=1,dh=2,ph=3,mh=4,Rf=5;var gs=100,Cf=101,If=102,Pf=103,Lf=104,Df=200,Nf=201,Uf=202,Ff=203,gh=204,_h=205,Of=206,Bf=207,kf=208,zf=209,Gf=210,Vf=211,Hf=212,Wf=213,Xf=214,Ea=0,Aa=1,Ra=2,$s=3,Ca=4,Ia=5,Pa=6,La=7,ll=0,$f=1,qf=2,ci=0,xh=1,vh=2,yh=3,Sh=4,Mh=5,bh=6,vo=7;var wh=300,_s=301,or=302,cl=303,hl=304,Da=1e3,ii=1001,Na=1002,tn=1003,Yf=1004;var yo=1005;var vn=1006,ul=1007;var Ri=1008;var wn=1009,Th=1010,Eh=1011,ar=1012,fl=1013,$n=1014,Bn=1015,qn=1016,dl=1017,pl=1018,xs=1020,Ah=35902,Rh=35899,Ch=1021,Ih=1022,Yn=1023,Ti=1026,Ci=1027,ml=1028,gl=1029,ji=1030,_l=1031;var xl=1033,So=33776,Mo=33777,bo=33778,wo=33779,vl=35840,yl=35841,Sl=35842,Ml=35843,bl=36196,wl=37492,Tl=37496,El=37488,Al=37489,To=37490,Rl=37491,Cl=37808,Il=37809,Pl=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,kl=37818,zl=37819,Gl=37820,Vl=37821,Hl=36492,Wl=36494,Xl=36495,$l=36283,ql=36284,Eo=36285,Yl=36286;var Or=2300,Ua=2301,wa=2302,Qc=2303,th=2400,eh=2401,nh=2402;var Zf=3200;var Ao=0,Jf=1,Ii="",xn="srgb",Br="srgb-linear",kr="linear",Te="srgb";var Ta=7680;var Kf=519,jf=512,Qf=513,td=514,Ph=515,ed=516,nd=517,Lh=518,Dh=519,id=35044;var Nh="300 es",Fn=2e3,qs=2001;function Qp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function tm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sd(){let n=zr("canvas");return n.style.display="block",n}var Xu={},Ys=null;function Uh(...n){let t="THREE."+n.shift();Ys?Ys("log",t,...n):console.log(t,...n)}function rd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ee(...n){n=rd(n);let t="THREE."+n.shift();if(Ys)Ys("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ie(...n){n=rd(n);let t="THREE."+n.shift();if(Ys)Ys("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Nr(...n){let t=n.join(" ");t in Xu||(Xu[t]=!0,ee(...n))}function od(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ad={[Ea]:Ea,[Ra]:Pa,[Ca]:Ca,[$s]:Ia,[Aa]:Aa,[Pa]:Ra,[La]:La,[Ia]:$s},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rc=Math.PI/180,Fa=180/Math.PI;function lr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function em(n,t){return(n%t+t)%t}function Cc(n,t,e){return(1-e)*n+e*t}function ld(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nm(n,t){if(t.constructor===Float32Array)return n;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function im(n,t){if(t.constructor===Float32Array)return n;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Vh=class Vh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vh.prototype.isVector2=!0;var Nt=Vh,Sn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],S=r[o+3];if(u!==S||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*S;p<0&&(f=-f,d=-d,g=-g,S=-S,p=-p);let _=1-a;if(p<.9995){let b=Math.acos(p),R=Math.sin(b);_=Math.sin(_*b)/R,a=Math.sin(a*b)/R,l=l*_+f*a,c=c*_+d*a,h=h*_+g*a,u=u*_+S*a}else{l=l*_+f*a,c=c*_+d*a,h=h*_+g*a,u=u*_+S*a;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ic.copy(this).projectOnVector(t),this.sub(Ic)}reflect(t){return this.sub(Ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var $=Hh,Ic=new $,$u=new Sn,Wh=class Wh{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],S=s[0],p=s[3],_=s[6],b=s[1],R=s[4],w=s[7],P=s[2],C=s[5],m=s[8];return r[0]=o*S+a*b+l*P,r[3]=o*p+a*R+l*C,r[6]=o*_+a*w+l*m,r[1]=c*S+h*b+u*P,r[4]=c*p+h*R+u*C,r[7]=c*_+h*w+u*m,r[2]=f*S+d*b+g*P,r[5]=f*p+d*R+g*C,r[8]=f*_+d*w+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=u*S,t[1]=(s*c-h*i)*S,t[2]=(a*i-s*o)*S,t[3]=f*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=d*S,t[7]=(i*l-c*e)*S,t[8]=(o*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return Nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return Nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wh.prototype.isMatrix3=!0;var ae=Wh,Pc=new ae,qu=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let n={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Br]:{primaries:t,whitePoint:i,transfer:kr,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}var ye=sm();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ps,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ps===void 0&&(Ps=zr("canvas")),Ps.width=t.width,Ps.height=t.height;let s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ps}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wi(e[i]/255)*255):e[i]=wi(e[i]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rm=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var om=0,Dc=new $,yn=class n extends si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ii,s=ii,r=vn,o=Ri,a=Yn,l=wn,c=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=lr(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Da:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Da:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=wh;yn.DEFAULT_ANISOTROPY=1;var Xh=class Xh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],S=l[2],p=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-S)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+S)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,w=(d+1)/2,P=(_+1)/2,C=(h+f)/4,m=(u+S)/4,x=(g+p)/4;return R>w&&R>P?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=C/i,r=m/i):w>P?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=C/s,r=x/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=m/r,s=x/r),this.set(i,s,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(u-S)*(u-S)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-S)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xh.prototype.isVector4=!0;var Oe=Xh,Ba=class extends si{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Ba{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Gr=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var al=class al{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,S,p)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,S,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=f,_[3]=d,_[7]=g,_[11]=S,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new al().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),o=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,S=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-S*c,e[9]=-a*l,e[2]=S-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,S=c*u;e[0]=f+S*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=S+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,S=c*u;e[0]=f-S*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=S-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,S=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+S,e[1]=l*u,e[5]=S*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,S=a*c;e[0]=l*h,e[4]=S-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-S*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,S=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+S,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=S*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(am,t,lm)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Bi.crossVectors(i,An),Bi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Bi.crossVectors(i,An)),Bi.normalize(),ea.crossVectors(An,Bi),s[0]=Bi.x,s[4]=ea.x,s[8]=An.x,s[1]=Bi.y,s[5]=ea.y,s[9]=An.y,s[2]=Bi.z,s[6]=ea.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],S=i[6],p=i[10],_=i[14],b=i[3],R=i[7],w=i[11],P=i[15],C=s[0],m=s[4],x=s[8],E=s[12],T=s[1],A=s[5],F=s[9],V=s[13],N=s[2],O=s[6],k=s[10],D=s[14],q=s[3],X=s[7],tt=s[11],ct=s[15];return r[0]=o*C+a*T+l*N+c*q,r[4]=o*m+a*A+l*O+c*X,r[8]=o*x+a*F+l*k+c*tt,r[12]=o*E+a*V+l*D+c*ct,r[1]=h*C+u*T+f*N+d*q,r[5]=h*m+u*A+f*O+d*X,r[9]=h*x+u*F+f*k+d*tt,r[13]=h*E+u*V+f*D+d*ct,r[2]=g*C+S*T+p*N+_*q,r[6]=g*m+S*A+p*O+_*X,r[10]=g*x+S*F+p*k+_*tt,r[14]=g*E+S*V+p*D+_*ct,r[3]=b*C+R*T+w*N+P*q,r[7]=b*m+R*A+w*O+P*X,r[11]=b*x+R*F+w*k+P*tt,r[15]=b*E+R*V+w*D+P*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],S=t[7],p=t[11],_=t[15],b=l*d-c*f,R=a*d-c*u,w=a*f-l*u,P=o*d-c*h,C=o*f-l*h,m=o*u-a*h;return e*(S*b-p*R+_*w)-i*(g*b-p*P+_*C)+s*(g*R-S*P+_*m)-r*(g*w-S*C+p*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],S=t[13],p=t[14],_=t[15],b=e*a-i*o,R=e*l-s*o,w=e*c-r*o,P=i*l-s*a,C=i*c-r*a,m=s*c-r*l,x=h*S-u*g,E=h*p-f*g,T=h*_-d*g,A=u*p-f*S,F=u*_-d*S,V=f*_-d*p,N=b*V-R*F+w*A+P*T-C*E+m*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return t[0]=(a*V-l*F+c*A)*O,t[1]=(s*F-i*V-r*A)*O,t[2]=(S*m-p*C+_*P)*O,t[3]=(f*C-u*m-d*P)*O,t[4]=(l*T-o*V-c*E)*O,t[5]=(e*V-s*T+r*E)*O,t[6]=(p*w-g*m-_*R)*O,t[7]=(h*m-f*w+d*R)*O,t[8]=(o*F-a*T+c*x)*O,t[9]=(i*T-e*F-r*x)*O,t[10]=(g*C-S*w+_*b)*O,t[11]=(u*w-h*C-d*b)*O,t[12]=(a*E-o*A-l*x)*O,t[13]=(e*A-i*E+s*x)*O,t[14]=(S*R-g*P-p*b)*O,t[15]=(h*P-u*R+f*b)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,S=o*h,p=o*u,_=a*u,b=l*c,R=l*h,w=l*u,P=i.x,C=i.y,m=i.z;return s[0]=(1-(S+_))*P,s[1]=(d+w)*P,s[2]=(g-R)*P,s[3]=0,s[4]=(d-w)*C,s[5]=(1-(f+_))*C,s[6]=(p+b)*C,s[7]=0,s[8]=(g+R)*m,s[9]=(p-b)*m,s[10]=(1-(f+S))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ls.set(s[0],s[1],s[2]).length(),a=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vn.copy(this);let c=1/o,h=1/a,u=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Fn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===Fn)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===qs)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Fn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===Fn)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===qs)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};al.prototype.isMatrix4=!0;var Ee=al,Ls=new $,Vn=new Ee,am=new $(0,0,0),lm=new $(1,1,1),Bi=new $,ea=new $,An=new $,Zu=new Ee,Ju=new Sn,On=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cm=0,Ku=new $,Ds=new Sn,vi=new Ee,na=new $,Ar=new $,hm=new $,um=new Sn,ju=new $(1,0,0),Qu=new $(0,1,0),tf=new $(0,0,1),ef={type:"added"},fm={type:"removed"},Ns={type:"childadded",child:null},Nc={type:"childremoved",child:null},nn=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new On,i=new Sn,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ae}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?na.copy(t):na.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Ar,na,this.up):vi.lookAt(na,Ar,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(vi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,hm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new $(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,i),_=this._getHandJoint(c,S);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Uc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=em(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Uc(o,r,t+1/3),this.g=Uc(o,r,t),this.b=Uc(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function i(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let i=cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ye.workingToColorSpace(fn.copy(this),t),Math.round(me(fn.r*255,0,255))*65536+Math.round(me(fn.g*255,0,255))*256+Math.round(me(fn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(fn.copy(this),e);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=xn){ye.workingToColorSpace(fn.copy(this),t);let e=fn.r,i=fn.g,s=fn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(ia);let i=Cc(ki.h,ia.h,e),s=Cc(ki.s,ia.s,e),r=Cc(ki.l,ia.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ue;ue.NAMES=cd;var ds=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new $,yi=new $,Fc=new $,Si=new $,Us=new $,Fs=new $,nf=new $,Oc=new $,Bc=new $,kc=new $,zc=new Oe,Gc=new Oe,Vc=new Oe,Hi=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),yi.subVectors(i,e),Fc.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(yi),l=Hn.dot(Fc),c=yi.dot(yi),h=yi.dot(Fc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return zc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),zc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,i),Vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zc,r.x),o.addScaledVector(Gc,r.y),o.addScaledVector(Vc,r.z),o}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),yi.subVectors(t,e),Hn.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Hn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,i),Fs.subVectors(r,i),Oc.subVectors(t,i);let l=Us.dot(Oc),c=Fs.dot(Oc);if(l<=0&&c<=0)return e.copy(i);Bc.subVectors(t,s);let h=Us.dot(Bc),u=Fs.dot(Bc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Us,o);kc.subVectors(t,r);let d=Us.dot(kc),g=Fs.dot(kc);if(g>=0&&d<=g)return e.copy(r);let S=d*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Fs,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return nf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(nf,a);let _=1/(p+S+f);return o=S*_,a=f*_,e.copy(i).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),ra.subVectors(this.max,Rr),Os.subVectors(t.a,Rr),Bs.subVectors(t.b,Rr),ks.subVectors(t.c,Rr),zi.subVectors(Bs,Os),Gi.subVectors(ks,Bs),ls.subVectors(Os,ks);let e=[0,-zi.z,zi.y,0,-Gi.z,Gi.y,0,-ls.z,ls.y,zi.z,0,-zi.x,Gi.z,0,-Gi.x,ls.z,0,-ls.x,-zi.y,zi.x,0,-Gi.y,Gi.x,0,-ls.y,ls.x,0];return!Hc(e,Os,Bs,ks,ra)||(e=[1,0,0,0,1,0,0,0,1],!Hc(e,Os,Bs,ks,ra))?!1:(oa.crossVectors(zi,Gi),e=[oa.x,oa.y,oa.z],Hc(e,Os,Bs,ks,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new $,new $,new $,new $,new $,new $,new $,new $],Wn=new $,sa=new ri,Os=new $,Bs=new $,ks=new $,zi=new $,Gi=new $,ls=new $,Rr=new $,ra=new $,oa=new $,cs=new $;function Hc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cs.fromArray(n,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ye=new $,aa=new Nt,pm=0,In=class extends si{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=id,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?Fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):im(t,this.array)}};var Vr=class extends In{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Hr=class extends In{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Fe=class extends In{constructor(t,e,i){super(new Float32Array(t),e,i)}},mm=new ri,Cr=new $,Wc=new $,Wi=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):mm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Cr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Wc)),this.expandByPoint(Cr.copy(t.center).sub(Wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gm=0,Un=new Ee,Xc=new nn,zs=new $,Rn=new ri,Ir=new ri,Qe=new $,Mn=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qp(t)?Hr:Vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,i){return Un.makeTranslation(t,e,i),this.applyMatrix4(Un),this}scale(t,e,i){return Un.makeScale(t,e,i),this.applyMatrix4(Un),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Rn.min,Ir.min),Rn.expandByPoint(Qe),Qe.addVectors(Rn.max,Ir.max),Rn.expandByPoint(Qe)):(Rn.expandByPoint(Ir.min),Rn.expandByPoint(Ir.max))}Rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),Qe.add(zs)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new $,l[E]=new $;let h=new $,u=new $,f=new $,d=new Nt,g=new Nt,S=new Nt,p=new $,_=new $;function b(E,T,A){c[E]=c[T]=c[A]=1,h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),S.fromBufferAttribute(r,A),u.sub(h),f.sub(h),g.sub(d),S.sub(d);let F=1/(g.x*S.y-S.x*g.y);isFinite(F)&&(p.copy(u).multiplyScalar(S.y).addScaledVector(f,-g.y).multiplyScalar(F),_.copy(f).multiplyScalar(g.x).addScaledVector(u,-S.x).multiplyScalar(F),a[E].add(p),a[T].add(p),a[A].add(p),l[E].add(_),l[T].add(_),l[A].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let E=0,T=R.length;E<T;++E){let A=R[E],F=A.start,V=A.count;for(let N=F,O=F+V;N<O;N+=3)b(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let w=new $,P=new $,C=new $,m=new $;function x(E){C.fromBufferAttribute(s,E),m.copy(C);let T=a[E];w.copy(T),w.sub(C.multiplyScalar(C.dot(T))).normalize(),P.crossVectors(m,T);let F=P.dot(l[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,F)}for(let E=0,T=i.count;E<T;++E)c[E]&&x(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,u=new $;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),S=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let S=0,p=l.length;S<p;S++){a.isInterleavedBufferAttribute?d=l[S]*a.data.stride+a.offset:d=l[S]*h;for(let _=0;_<h;_++)f[g++]=c[d++]}return new In(f,h,u)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $c=new $,_m=new $,xm=new ae,Cn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$c.subVectors(i,e).cross(_m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||xm.getNormalMatrix(t),s=this.coplanarPoint($c).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vm=0,Ei=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=rr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=_h,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Cn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new $,qc=new $,la=new $,ca=new $,Wr=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){qc.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(la),a=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let S=1/h;u*=S,f*=S,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qc).addScaledVector(la,f),d}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,S=e.y-o.y,p=e.z-o.z,_=i.x-o.x,b=i.y-o.y,R=i.z-o.z,w=Math.abs(l),P=Math.abs(c),C=Math.abs(h),m,x,E,T,A,F,V,N,O,k,D,q;if(w>=P&&w>=C?(E=l,F=u,O=g,q=_,l>=0?(m=c,x=h,T=f,A=d,V=S,N=p,k=b,D=R):(m=h,x=c,T=d,A=f,V=p,N=S,k=R,D=b)):P>=C?(E=c,F=f,O=S,q=b,c>=0?(m=h,x=l,T=d,A=u,V=p,N=g,k=R,D=_):(m=l,x=h,T=u,A=d,V=g,N=p,k=_,D=R)):(E=h,F=d,O=p,q=R,h>=0?(m=l,x=c,T=u,A=f,V=g,N=S,k=_,D=b):(m=c,x=l,T=f,A=u,V=S,N=g,k=b,D=_)),E===0)return null;let X=m/E,tt=x/E,ct=1/E,vt=T-X*F,It=A-tt*F,nt=V-X*O,Et=N-tt*O,Rt=k-X*q,Gt=D-tt*q,At=Rt*Et-Gt*nt,$t=vt*Gt-It*Rt,_e=nt*It-Et*vt;if(s){if(At<0||$t<0||_e<0)return null}else if((At<0||$t<0||_e<0)&&(At>0||$t>0||_e>0))return null;let kt=At+$t+_e;if(kt===0)return null;let Qt=ct*(At*F+$t*O+_e*q);return(kt>0?Qt<0:Qt>0)?null:this.at(Qt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xi=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sf=new Ee,hs=new Wr,ha=new Wi,rf=new $,ua=new $,fa=new $,da=new $,Yc=new $,pa=new $,of=new $,ma=new $,we=class extends nn{constructor(t=new Mn,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Yc.fromBufferAttribute(u,t),o?pa.addScaledVector(Yc,h):pa.addScaledVector(Yc.sub(e),h))}e.add(pa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(ha.containsPoint(hs.origin)===!1&&(hs.intersectSphere(ha,rf)===null||hs.origin.distanceToSquared(rf)>(t.far-t.near)**2))&&(sf.copy(r).invert(),hs.copy(t.ray).applyMatrix4(sf),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=f.length;g<S;g++){let p=f[g],_=o[p.materialIndex],b=Math.max(p.start,d.start),R=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let w=b,P=R;w<P;w+=3){let C=a.getX(w),m=a.getX(w+1),x=a.getX(w+2);s=ga(this,_,t,i,c,h,u,C,m,x),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let p=g,_=S;p<_;p+=3){let b=a.getX(p),R=a.getX(p+1),w=a.getX(p+2);s=ga(this,o,t,i,c,h,u,b,R,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=f.length;g<S;g++){let p=f[g],_=o[p.materialIndex],b=Math.max(p.start,d.start),R=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let w=b,P=R;w<P;w+=3){let C=w,m=w+1,x=w+2;s=ga(this,_,t,i,c,h,u,C,m,x),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let p=g,_=S;p<_;p+=3){let b=p,R=p+1,w=p+2;s=ga(this,o,t,i,c,h,u,b,R,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ym(n,t,e,i,s,r,o,a){let l;if(t.side===sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ki,a),l===null)return null;ma.copy(a),ma.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ma);return c<e.near||c>e.far?null:{distance:c,point:ma.clone(),object:n}}function ga(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ua),n.getVertexPosition(l,fa),n.getVertexPosition(c,da);let h=ym(n,t,e,i,ua,fa,da,of);if(h){let u=new $;Hi.getBarycoord(of,ua,fa,da,u),s&&(h.uv=Hi.getInterpolatedAttribute(s,a,l,c,u,new Nt)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,a,l,c,u,new Nt)),o&&(h.normal=Hi.getInterpolatedAttribute(o,a,l,c,u,new $),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new $,materialIndex:0};Hi.getNormal(ua,fa,da,f.normal),h.face=f,h.barycoord=u}return h}var Xr=class extends yn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=tn,h=tn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var js=class extends In{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new Ee,af=new Ee,_a=[],lf=new ri,Sm=new Ee,Pr=new we,Lr=new Wi,$r=class extends we{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Sm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gs),lf.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gs),Lr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),af.multiplyMatrices(i,Gs),Pr.matrixWorld=af,Pr.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,ml,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},us=new Wi,Mm=new Nt(.5,.5),xa=new $,$i=class{constructor(t=new Cn,e=new Cn,i=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],S=r[9],p=r[10],_=r[11],b=r[12],R=r[13],w=r[14],P=r[15];if(s[0].setComponents(c-o,d-h,_-g,P-b).normalize(),s[1].setComponents(c+o,d+h,_+g,P+b).normalize(),s[2].setComponents(c+a,d+u,_+S,P+R).normalize(),s[3].setComponents(c-a,d-u,_-S,P-R).normalize(),i)s[4].setComponents(l,f,p,w).normalize(),s[5].setComponents(c-l,d-f,_-p,P-w).normalize();else if(s[4].setComponents(c-l,d-f,_-p,P-w).normalize(),e===Fn)s[5].setComponents(c+l,d+f,_+p,P+w).normalize();else if(e===qs)s[5].setComponents(l,f,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=Mm.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cf=new Ee,za=class n{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $i),i[s].setFromProjectionMatrix(cf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $i),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var qr=class extends yn{constructor(t=[],e=_s,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yr=class extends yn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends yn{constructor(t,e,i=$n,s,r,o,a=tn,l=tn,c,h=Ti,u=1){if(h!==Ti&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zr=class extends Ai{constructor(t,e=$n,i=_s,s,r,o=tn,a=tn,l,c=Ti){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bn=class n extends Mn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function g(S,p,_,b,R,w,P,C,m,x,E){let T=w/m,A=P/x,F=w/2,V=P/2,N=C/2,O=m+1,k=x+1,D=0,q=0,X=new $;for(let tt=0;tt<k;tt++){let ct=tt*A-V;for(let vt=0;vt<O;vt++){let It=vt*T-F;X[S]=It*b,X[p]=ct*R,X[_]=N,c.push(X.x,X.y,X.z),X[S]=0,X[p]=0,X[_]=C>0?1:-1,h.push(X.x,X.y,X.z),u.push(vt/m),u.push(1-tt/x),D+=1}}for(let tt=0;tt<x;tt++)for(let ct=0;ct<m;ct++){let vt=f+ct+O*tt,It=f+ct+O*(tt+1),nt=f+(ct+1)+O*(tt+1),Et=f+(ct+1)+O*tt;l.push(vt,It,Et),l.push(It,nt,Et),q+=6}a.addGroup(d,q,E),d+=q,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qs=class n extends Mn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,S=[],p=i/2,_=0;b(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(d,2));function b(){let w=new $,P=new $,C=0,m=(e-t)/i;for(let x=0;x<=r;x++){let E=[],T=x/r,A=T*(e-t)+t;for(let F=0;F<=s;F++){let V=F/s,N=V*l+a,O=Math.sin(N),k=Math.cos(N);P.x=A*O,P.y=-T*i+p,P.z=A*k,u.push(P.x,P.y,P.z),w.set(O,m,k).normalize(),f.push(w.x,w.y,w.z),d.push(V,1-T),E.push(g++)}S.push(E)}for(let x=0;x<s;x++)for(let E=0;E<r;E++){let T=S[E][x],A=S[E+1][x],F=S[E+1][x+1],V=S[E][x+1];(t>0||E!==0)&&(h.push(T,A,V),C+=3),(e>0||E!==r-1)&&(h.push(A,F,V),C+=3)}c.addGroup(_,C,0),_+=C}function R(w){let P=g,C=new Nt,m=new $,x=0,E=w===!0?t:e,T=w===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*T,0),f.push(0,T,0),d.push(.5,.5),g++;let A=g;for(let F=0;F<=s;F++){let N=F/s*l+a,O=Math.cos(N),k=Math.sin(N);m.x=E*k,m.y=p*T,m.z=E*O,u.push(m.x,m.y,m.z),f.push(0,T,0),C.x=O*.5+.5,C.y=k*.5*T+.5,d.push(C.x,C.y),g++}for(let F=0;F<s;F++){let V=P+F,N=A+F;w===!0?h.push(N,N+1,V):h.push(N+1,N,V),x+=3}c.addGroup(_,x,w===!0?1:2),_+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Nt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,s=[],r=[],o=[],a=new $,l=new Ee;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends Ln{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Nt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ga=class extends tr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var hf=new $,uf=new $,Zc=new Oh,Jc=new Oh,Kc=new Oh,Va=class extends Ln{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(uf.subVectors(s[0],s[1]).add(s[0]),c=uf);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),S=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);S<1e-4&&(S=1),g<1e-4&&(g=S),p<1e-4&&(p=S),Zc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,S,p),Jc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,S,p),Kc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,S,p)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Jc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Kc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Zc.calc(l),Jc.calc(l),Kc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ff(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function bm(n,t){let e=1-n;return e*e*t}function wm(n,t){return 2*(1-n)*n*t}function Tm(n,t){return n*n*t}function Ur(n,t,e,i){return bm(n,t)+wm(n,e)+Tm(n,i)}function Em(n,t){let e=1-n;return e*e*e*t}function Am(n,t){let e=1-n;return 3*e*e*n*t}function Rm(n,t){return 3*(1-n)*n*n*t}function Cm(n,t){return n*n*n*t}function Fr(n,t,e,i,s){return Em(n,t)+Am(n,e)+Rm(n,i)+Cm(n,s)}var Kr=class extends Ln{constructor(t=new Nt,e=new Nt,i=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Nt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends Ln{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y),Fr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends Ln{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Ln{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends Ln{constructor(t=new Nt,e=new Nt,i=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Nt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Ln{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y),Ur(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(ff(a,l.x,c.x,h.x,u.x),ff(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},ih=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:Va,CubicBezierCurve:Kr,CubicBezierCurve3:Ha,EllipseCurve:tr,LineCurve:jr,LineCurve3:Wa,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:Xa,SplineCurve:to}),$a=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ih[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},eo=class extends $a{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new jr(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Qr(this.currentPoint.clone(),new Nt(t,e),new Nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Kr(this.currentPoint.clone(),new Nt(t,e),new Nt(i,s),new Nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new to(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new tr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},er=class extends eo{constructor(t){super(t),this.uuid=lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new eo().fromJSON(s))}return this}};function Im(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=hd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Um(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return no(r,o,e,a,l,c,0),o}function hd(n,t,e,i,s){let r;if(s===$m(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=df(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=df(o/i|0,n[o],n[o+1],r);return r&&nr(r,r.next)&&(so(r),r=r.next),r}function ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(nr(e,e.next)||ze(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function no(n,t,e,i,s,r,o){if(!n)return;!o&&r&&zm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Lm(n,i,s,r):Pm(n)){t.push(l.i,n.i,c.i),so(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Dm(ps(n),t),no(n,t,e,i,s,r,2)):o===2&&Nm(n,t,e,i,s,r):no(ps(n),t,e,i,s,r,1);break}}}function Pm(n){let t=n.prev,e=n,i=n.next;if(ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Dr(s,a,r,l,o,c,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),S=Math.max(a,l,c),p=Math.max(h,u,f),_=sh(d,g,t,e,i),b=sh(S,p,t,e,i),R=n.prevZ,w=n.nextZ;for(;R&&R.z>=_&&w&&w.z<=b;){if(R.x>=d&&R.x<=S&&R.y>=g&&R.y<=p&&R!==s&&R!==o&&Dr(a,h,l,u,c,f,R.x,R.y)&&ze(R.prev,R,R.next)>=0||(R=R.prevZ,w.x>=d&&w.x<=S&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&Dr(a,h,l,u,c,f,w.x,w.y)&&ze(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;R&&R.z>=_;){if(R.x>=d&&R.x<=S&&R.y>=g&&R.y<=p&&R!==s&&R!==o&&Dr(a,h,l,u,c,f,R.x,R.y)&&ze(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;w&&w.z<=b;){if(w.x>=d&&w.x<=S&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&Dr(a,h,l,u,c,f,w.x,w.y)&&ze(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Dm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!nr(i,s)&&fd(i,e,e.next,s)&&io(i,s)&&io(s,i)&&(t.push(i.i,e.i,s.i),so(e),so(e.next),e=n=s),e=e.next}while(e!==n);return ps(e)}function Nm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hm(o,a)){let l=dd(o,a);o=ps(o,o.next),l=ps(l,l.next),no(o,t,e,i,s,r,0),no(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Um(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=hd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Vm(c))}s.sort(Fm);for(let r=0;r<s.length;r++)e=Om(s[r],e);return e}function Fm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Om(n,t){let e=Bm(n,t);if(!e)return t;let i=dd(e,n);return ps(i,i.next),ps(e,e.next)}function Bm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(nr(n,e))return e;do{if(nr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ud(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);io(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&km(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function km(n,t){return ze(n.prev,n,t.prev)<0&&ze(t.next,n,n.next)<0}function zm(n,t,e,i){let s=n;do s.z===0&&(s.z=sh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Gm(s)}function Gm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function sh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Vm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ud(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Dr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ud(n,t,e,i,s,r,o,a)}function Hm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Wm(n,t)&&(io(n,t)&&io(t,n)&&Xm(n,t)&&(ze(n.prev,n,t.prev)||ze(n,t.prev,t))||nr(n,t)&&ze(n.prev,n,n.next)>0&&ze(t.prev,t,t.next)>0)}function ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function nr(n,t){return n.x===t.x&&n.y===t.y}function fd(n,t,e,i){let s=ya(ze(n,t,e)),r=ya(ze(n,t,i)),o=ya(ze(e,i,n)),a=ya(ze(e,i,t));return!!(s!==r&&o!==a||s===0&&va(n,e,t)||r===0&&va(n,i,t)||o===0&&va(e,n,i)||a===0&&va(e,t,i))}function va(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ya(n){return n>0?1:n<0?-1:0}function Wm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function io(n,t){return ze(n.prev,n,n.next)<0?ze(n,t,n.next)>=0&&ze(n,n.prev,t)>=0:ze(n,t,n.prev)<0||ze(n,n.next,t)<0}function Xm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function dd(n,t){let e=rh(n.i,n.x,n.y),i=rh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function df(n,t,e,i){let s=rh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function so(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $m(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var oh=class{static triangulate(t,e,i=2){return Im(t,e,i)}},fs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pf(t),mf(i,t);let o=t.length;e.forEach(pf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,mf(i,e[l]);let a=oh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ro=class n extends Mn{constructor(t=new er([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:qm,R,w=!1,P,C,m,x;if(_){R=_.getSpacedPoints(h),w=!0,f=!1;let ft=_.isCatmullRomCurve3?_.closed:!1;P=_.computeFrenetFrames(h,ft),C=new $,m=new $,x=new $}f||(p=0,d=0,g=0,S=0);let E=a.extractPoints(c),T=E.shape,A=E.holes;if(!fs.isClockWise(T)){T=T.reverse();for(let ft=0,yt=A.length;ft<yt;ft++){let St=A[ft];fs.isClockWise(St)&&(A[ft]=St.reverse())}}function V(ft){let St=10000000000000001e-36,j=ft[0];for(let H=1;H<=ft.length;H++){let Z=H%ft.length,rt=ft[Z],Tt=rt.x-j.x,qt=rt.y-j.y,Pt=Tt*Tt+qt*qt,U=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(j.x),Math.abs(j.y)),fe=St*U*U;if(Pt<=fe){ft.splice(Z,1),H--;continue}j=rt}}V(T),A.forEach(V);let N=A.length,O=T;for(let ft=0;ft<N;ft++){let yt=A[ft];T=T.concat(yt)}function k(ft,yt,St){return yt||ie("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(yt,St)}let D=T.length;function q(ft,yt,St){let j,H,Z,rt=ft.x-yt.x,Tt=ft.y-yt.y,qt=St.x-ft.x,Pt=St.y-ft.y,U=rt*rt+Tt*Tt,fe=rt*Pt-Tt*qt;if(Math.abs(fe)>Number.EPSILON){let Jt=Math.sqrt(U),te=Math.sqrt(qt*qt+Pt*Pt),bt=yt.x-Tt/Jt,Re=yt.y+rt/Jt,Yt=St.x-Pt/te,jt=St.y+qt/te,I=((Yt-bt)*Pt-(jt-Re)*qt)/(rt*Pt-Tt*qt);j=bt+rt*I-ft.x,H=Re+Tt*I-ft.y;let y=j*j+H*H;if(y<=2)return new Nt(j,H);Z=Math.sqrt(y/2)}else{let Jt=!1;rt>Number.EPSILON?qt>Number.EPSILON&&(Jt=!0):rt<-Number.EPSILON?qt<-Number.EPSILON&&(Jt=!0):Math.sign(Tt)===Math.sign(Pt)&&(Jt=!0),Jt?(j=-Tt,H=rt,Z=Math.sqrt(U)):(j=rt,H=Tt,Z=Math.sqrt(U/2))}return new Nt(j/Z,H/Z)}let X=[];for(let ft=0,yt=O.length,St=yt-1,j=ft+1;ft<yt;ft++,St++,j++)St===yt&&(St=0),j===yt&&(j=0),X[ft]=q(O[ft],O[St],O[j]);let tt=[],ct,vt=X.concat();for(let ft=0,yt=N;ft<yt;ft++){let St=A[ft];ct=[];for(let j=0,H=St.length,Z=H-1,rt=j+1;j<H;j++,Z++,rt++)Z===H&&(Z=0),rt===H&&(rt=0),ct[j]=q(St[j],St[Z],St[rt]);tt.push(ct),vt=vt.concat(ct)}let It;if(p===0)It=fs.triangulateShape(O,A);else{let ft=[],yt=[];for(let St=0;St<p;St++){let j=St/p,H=d*Math.cos(j*Math.PI/2),Z=g*Math.sin(j*Math.PI/2)+S;for(let rt=0,Tt=O.length;rt<Tt;rt++){let qt=k(O[rt],X[rt],Z);$t(qt.x,qt.y,-H),j===0&&ft.push(qt)}for(let rt=0,Tt=N;rt<Tt;rt++){let qt=A[rt];ct=tt[rt];let Pt=[];for(let U=0,fe=qt.length;U<fe;U++){let Jt=k(qt[U],ct[U],Z);$t(Jt.x,Jt.y,-H),j===0&&Pt.push(Jt)}j===0&&yt.push(Pt)}}It=fs.triangulateShape(ft,yt)}let nt=It.length,Et=g+S;for(let ft=0;ft<D;ft++){let yt=f?k(T[ft],vt[ft],Et):T[ft];w?(m.copy(P.normals[0]).multiplyScalar(yt.x),C.copy(P.binormals[0]).multiplyScalar(yt.y),x.copy(R[0]).add(m).add(C),$t(x.x,x.y,x.z)):$t(yt.x,yt.y,0)}for(let ft=1;ft<=h;ft++)for(let yt=0;yt<D;yt++){let St=f?k(T[yt],vt[yt],Et):T[yt];w?(m.copy(P.normals[ft]).multiplyScalar(St.x),C.copy(P.binormals[ft]).multiplyScalar(St.y),x.copy(R[ft]).add(m).add(C),$t(x.x,x.y,x.z)):$t(St.x,St.y,u/h*ft)}for(let ft=p-1;ft>=0;ft--){let yt=ft/p,St=d*Math.cos(yt*Math.PI/2),j=g*Math.sin(yt*Math.PI/2)+S;for(let H=0,Z=O.length;H<Z;H++){let rt=k(O[H],X[H],j);$t(rt.x,rt.y,u+St)}for(let H=0,Z=A.length;H<Z;H++){let rt=A[H];ct=tt[H];for(let Tt=0,qt=rt.length;Tt<qt;Tt++){let Pt=k(rt[Tt],ct[Tt],j);w?$t(Pt.x,Pt.y+R[h-1].y,R[h-1].x+St):$t(Pt.x,Pt.y,u+St)}}}Rt(),Gt();function Rt(){let ft=s.length/3;if(f){let yt=0,St=D*yt;for(let j=0;j<nt;j++){let H=It[j];_e(H[2]+St,H[1]+St,H[0]+St)}yt=h+p*2,St=D*yt;for(let j=0;j<nt;j++){let H=It[j];_e(H[0]+St,H[1]+St,H[2]+St)}}else{for(let yt=0;yt<nt;yt++){let St=It[yt];_e(St[2],St[1],St[0])}for(let yt=0;yt<nt;yt++){let St=It[yt];_e(St[0]+D*h,St[1]+D*h,St[2]+D*h)}}i.addGroup(ft,s.length/3-ft,0)}function Gt(){let ft=s.length/3,yt=0;At(O,yt),yt+=O.length;for(let St=0,j=A.length;St<j;St++){let H=A[St];At(H,yt),yt+=H.length}i.addGroup(ft,s.length/3-ft,1)}function At(ft,yt){let St=ft.length;for(;--St>=0;){let j=St,H=St-1;H<0&&(H=ft.length-1);for(let Z=0,rt=h+p*2;Z<rt;Z++){let Tt=D*Z,qt=D*(Z+1),Pt=yt+j+Tt,U=yt+H+Tt,fe=yt+H+qt,Jt=yt+j+qt;kt(Pt,U,fe,Jt)}}}function $t(ft,yt,St){l.push(ft),l.push(yt),l.push(St)}function _e(ft,yt,St){Qt(ft),Qt(yt),Qt(St);let j=s.length/3,H=b.generateTopUV(i,s,j-3,j-2,j-1);se(H[0]),se(H[1]),se(H[2])}function kt(ft,yt,St,j){Qt(ft),Qt(yt),Qt(j),Qt(yt),Qt(St),Qt(j);let H=s.length/3,Z=b.generateSideWallUV(i,s,H-6,H-3,H-2,H-1);se(Z[0]),se(Z[1]),se(Z[3]),se(Z[1]),se(Z[2]),se(Z[3])}function Qt(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function se(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ym(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ih[s.type]().fromJSON(s)),new n(i,t.options)}},qm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Nt(r,o),new Nt(a,l),new Nt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],S=t[r*3],p=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Nt(o,1-l),new Nt(c,1-u),new Nt(f,1-g),new Nt(S,1-_)]:[new Nt(a,1-l),new Nt(h,1-u),new Nt(d,1-g),new Nt(p,1-_)]}};function Ym(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var oi=class n extends Mn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],S=[],p=[];for(let _=0;_<h;_++){let b=_*f-o;for(let R=0;R<c;R++){let w=R*u-r;g.push(w,-b,0),S.push(0,0,1),p.push(R/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let b=0;b<a;b++){let R=b+c*_,w=b+c*(_+1),P=b+1+c*(_+1),C=b+1+c*_;d.push(R,w,C),d.push(w,P,C)}this.setIndex(d),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(S,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},oo=class n extends Mn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new $,g=new Nt;for(let S=0;S<=s;S++){for(let p=0;p<=i;p++){let _=r+p/i*o;d.x=u*Math.cos(_),d.y=u*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let S=0;S<s;S++){let p=S*(i+1);for(let _=0;_<i;_++){let b=_+p,R=b,w=b+i+1,P=b+i+2,C=b+1;a.push(R,w,C),a.push(w,P,C)}}this.setIndex(a),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ao=class n extends Mn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new $,f=new $,d=[],g=[],S=[],p=[];for(let _=0;_<=i;_++){let b=[],R=_/i,w=o+R*a,P=t*Math.cos(w),C=Math.sqrt(t*t-P*P),m=0;_===0&&o===0?m=.5/e:_===i&&l===Math.PI&&(m=-.5/e);for(let x=0;x<=e;x++){let E=x/e,T=s+E*r;u.x=-C*Math.cos(T),u.y=P,u.z=C*Math.sin(T),g.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),p.push(E+m,1-R),b.push(c++)}h.push(b)}for(let _=0;_<i;_++)for(let b=0;b<e;b++){let R=h[_][b+1],w=h[_][b],P=h[_+1][b],C=h[_+1][b+1];(_!==0||o>0)&&d.push(R,w,C),(_!==i-1||l<Math.PI)&&d.push(w,P,C)}this.setIndex(d),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(S,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(gf(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(gf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=vs(n[e]);for(let s in i)t[s]=i[s]}return t}function gf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var pd={clone:vs,merge:pn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qa=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qi=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var lo=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ll,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ya=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends Yi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=t,a=2*e-i;break;case nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eh:o=t,l=2*i-e;break;case nh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),S=g*g,p=S*g,_=-f*p+2*f*S-f*g,b=(1+f)*p+(-1.5-2*f)*S+(-.5+f)*g+1,R=(-1-d)*p+(1.5+d)*S+.5*g,w=d*p-d*S;for(let P=0;P!==a;++P)r[P]=_*o[h+P]+b*o[c+P]+R*o[l+P]+w*o[u+P];return r}},Ka=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ja=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends Yi{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),S=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*S+o[l+p]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let S=o[c+g],p=o[l+g],_=d*f+g*2,b=u[_],R=u[_+1],w=t*f+g*2,P=h[w],C=h[w+1],m=Qm(i,e,b,P,s);r[g]=md(m,S,R,C,p)}return r}};function md(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function jm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Qm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=md(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=jm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sa(t.settings)&&(i.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case Ua:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case Qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ee("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Sa(this.settings)&&(_f(this.settings.inTangents,t),_f(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sa(this.settings)&&(xf(this.settings.inTangents,t),xf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ie("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&tm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let S=e[u+g];if(S!==e[f+g]||S!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _f(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function xf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Ua;var Zi=class extends Dn{constructor(t,e,i){super(t,e,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Or;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};tl.prototype.ValueTypeName="color";var el=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};el.prototype.ValueTypeName="number";var nl=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},co=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Dn{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Or;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new sl,rl=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var jc=new Ee,vf=new $,yf=new $,uo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(vf),yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ma=new $,ba=new Sn,ni=new $,fo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,ba,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ba,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ma,ba,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ba,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new $,Sf=new Nt,Mf=new Nt,dn=class extends fo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(Rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Sf,Mf),e.subVectors(Mf,Sf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ah=class extends uo{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},po=class extends ho{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},mo=class extends fo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends uo{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hs=-90,Ws=1,ir=class extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Hs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new dn(Hs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new dn(Hs,Ws,t,e);o.layers=this.layers,this.add(o);let a=new dn(Hs,Ws,t,e);a.layers=this.layers,this.add(a);let l=new dn(Hs,Ws,t,e);l.layers=this.layers,this.add(l);let c=new dn(Hs,Ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ol=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kh="\\[\\]\\.:\\/",t0=new RegExp("["+kh+"]","g"),zh="[^"+kh+"]",e0="[^"+kh.replace("\\.","")+"]",n0=/((?:WC+[\/:])*)/.source.replace("WC",zh),i0=/(WCOD+)?/.source.replace("WCOD",e0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),r0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),o0=new RegExp("^"+n0+i0+s0+r0+"$"),a0=["material","materials","bones","map"],ch=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t0,"")}static parseTrackName(t){let e=o0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);a0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=ch;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ky=new Float32Array(1);var bf=new Ee,_o=class{constructor(t,e,i=0,s=1/0){this.ray=new Wr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(t,e=!0,i=[]){return hh(t,this,i,e),i.sort(wf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)hh(t[s],this,i,e);return i.sort(wf),i}};function wf(n,t){return n.distance-t.distance}function hh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)hh(r[o],t,e,!0)}}var $h=class $h{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};$h.prototype.isMatrix2=!0;var uh=$h;function Gh(n,t,e,i){let s=l0(i);switch(e){case Ch:return n*t;case ml:return n*t/s.components*s.byteLength;case gl:return n*t/s.components*s.byteLength;case ji:return n*t*2/s.components*s.byteLength;case _l:return n*t*2/s.components*s.byteLength;case Ih:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case xl:return n*t*4/s.components*s.byteLength;case So:case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bo:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:case Ml:return Math.max(n,16)*Math.max(t,8)/4;case vl:case Sl:return Math.max(n,8)*Math.max(t,8)/2;case bl:case wl:case El:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tl:case To:case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $l:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Eo:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l0(n){switch(n){case wn:case Th:return{byteLength:1,components:1};case ar:case Eh:case qn:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case $n:case fl:case Bn:return{byteLength:4,components:1};case Ah:case Rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function g0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],S=u[d];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++f,u[f]=S)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let S=u[d];n.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,I0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,P0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,G0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Eg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,e_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,u_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,b_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,w_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,T_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,C_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,P_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,U_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,O_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,B_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,G_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,X_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:_0,alphahash_pars_fragment:x0,alphamap_fragment:v0,alphamap_pars_fragment:y0,alphatest_fragment:S0,alphatest_pars_fragment:M0,aomap_fragment:b0,aomap_pars_fragment:w0,batching_pars_vertex:T0,batching_vertex:E0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:I0,bumpmap_pars_fragment:P0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:k0,common:z0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:H0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:$0,colorspace_pars_fragment:q0,envmap_fragment:Y0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:J0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:lg,envmap_vertex:j0,fog_vertex:Q0,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:fg,lights_physical_fragment:dg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:_g,lightprobes_pars_fragment:xg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:Mg,map_fragment:bg,map_pars_fragment:wg,map_particle_fragment:Tg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Cg,morphcolor_vertex:Ig,morphnormal_vertex:Pg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ng,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:Og,normal_vertex:Bg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Hg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:$g,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:__,backgroundCube_vert:x_,backgroundCube_frag:v_,cube_vert:y_,cube_frag:S_,depth_vert:M_,depth_frag:b_,distance_vert:w_,distance_frag:T_,equirect_vert:E_,equirect_frag:A_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:I_,meshbasic_frag:P_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:O_,meshphong_vert:B_,meshphong_frag:k_,meshphysical_vert:z_,meshphysical_frag:G_,meshtoon_vert:V_,meshtoon_frag:H_,points_vert:W_,points_frag:X_,shadow_vert:$_,shadow_frag:q_,sprite_vert:Y_,sprite_frag:Z_},Ut={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ui={basic:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ue(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:pn([Ut.points,Ut.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:pn([Ut.common,Ut.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:pn([Ut.sprite,Ut.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:pn([Ut.lights,Ut.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ui.physical={uniforms:pn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Zl={r:0,b:0,g:0},J_=new Ee,kd=new ae;kd.set(-1,0,0,0,1,0,0,0,1);function K_(n,t,e,i,s,r){let o=new ue(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(b){let R=b.isScene===!0?b.background:null;if(R&&R.isTexture){let w=b.backgroundBlurriness>0;R=t.get(R,w)}return R}function g(b){let R=!1,w=d(b);w===null?p(o,a):w&&w.isColor&&(p(w,1),R=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(b,R){let w=d(R);w&&w.isCubeTexture?(c===void 0&&(c=new we(new bn(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:vs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,C,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(R.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kd),c.material.toneMapped=ye.getTransfer(w.colorSpace)!==Te,(h!==w||u!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new we(new oi(2,2),new ai({name:"BackgroundMaterial",uniforms:vs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=ye.getTransfer(w.colorSpace)!==Te,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,R){b.getRGB(Zl,Bh(n)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,R,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,R=1){o.set(b),a=R,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(o,a)},render:g,addToRenderList:S,dispose:_}}function j_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(A,F,V,N,O){let k=!1,D=u(A,N,V,F);r!==D&&(r=D,c(r.object)),k=d(A,N,V,O),k&&g(A,N,V,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,w(A,F,V,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function h(A){return n.deleteVertexArray(A)}function u(A,F,V,N){let O=N.wireframe===!0,k=i[F.id];k===void 0&&(k={},i[F.id]=k);let D=A.isInstancedMesh===!0?A.id:0,q=k[D];q===void 0&&(q={},k[D]=q);let X=q[V.id];X===void 0&&(X={},q[V.id]=X);let tt=X[O];return tt===void 0&&(tt=f(l()),X[O]=tt),tt}function f(A){let F=[],V=[],N=[];for(let O=0;O<e;O++)F[O]=0,V[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:N,object:A,attributes:{},index:null}}function d(A,F,V,N){let O=r.attributes,k=F.attributes,D=0,q=V.getAttributes();for(let X in q)if(q[X].location>=0){let ct=O[X],vt=k[X];if(vt===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(vt=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(vt=A.instanceColor)),ct===void 0||ct.attribute!==vt||vt&&ct.data!==vt.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(A,F,V,N){let O={},k=F.attributes,D=0,q=V.getAttributes();for(let X in q)if(q[X].location>=0){let ct=k[X];ct===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(ct=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(ct=A.instanceColor));let vt={};vt.attribute=ct,ct&&ct.data&&(vt.data=ct.data),O[X]=vt,D++}r.attributes=O,r.attributesNum=D,r.index=N}function S(){let A=r.newAttributes;for(let F=0,V=A.length;F<V;F++)A[F]=0}function p(A){_(A,0)}function _(A,F){let V=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;V[A]=1,N[A]===0&&(n.enableVertexAttribArray(A),N[A]=1),O[A]!==F&&(n.vertexAttribDivisor(A,F),O[A]=F)}function b(){let A=r.newAttributes,F=r.enabledAttributes;for(let V=0,N=F.length;V<N;V++)F[V]!==A[V]&&(n.disableVertexAttribArray(V),F[V]=0)}function R(A,F,V,N,O,k,D){D===!0?n.vertexAttribIPointer(A,F,V,O,k):n.vertexAttribPointer(A,F,V,N,O,k)}function w(A,F,V,N){S();let O=N.attributes,k=V.getAttributes(),D=F.defaultAttributeValues;for(let q in k){let X=k[q];if(X.location>=0){let tt=O[q];if(tt===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(tt=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(tt=A.instanceColor)),tt!==void 0){let ct=tt.normalized,vt=tt.itemSize,It=t.get(tt);if(It===void 0)continue;let nt=It.buffer,Et=It.type,Rt=It.bytesPerElement,Gt=Et===n.INT||Et===n.UNSIGNED_INT||tt.gpuType===fl;if(tt.isInterleavedBufferAttribute){let At=tt.data,$t=At.isInterleavedBuffer===!0?At.stride:At.itemSize,_e=tt.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let kt=0;kt<X.locationSize;kt++)_(X.location+kt,At.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let kt=0;kt<X.locationSize;kt++)p(X.location+kt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let kt=0;kt<X.locationSize;kt++)R(X.location+kt,vt/X.locationSize,Et,ct,$t*Rt,(_e+vt/X.locationSize*kt)*Rt,Gt)}else{if(tt.isInstancedBufferAttribute){for(let At=0;At<X.locationSize;At++)_(X.location+At,tt.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let At=0;At<X.locationSize;At++)p(X.location+At);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let At=0;At<X.locationSize;At++)R(X.location+At,vt/X.locationSize,Et,ct,vt*Rt,vt/X.locationSize*At*Rt,Gt)}}else if(D!==void 0){let ct=D[q];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(X.location,ct);break;case 3:n.vertexAttrib3fv(X.location,ct);break;case 4:n.vertexAttrib4fv(X.location,ct);break;default:n.vertexAttrib1fv(X.location,ct)}}}}b()}function P(){E();for(let A in i){let F=i[A];for(let V in F){let N=F[V];for(let O in N){let k=N[O];for(let D in k)h(k[D].object),delete k[D];delete N[O]}}delete i[A]}}function C(A){if(i[A.id]===void 0)return;let F=i[A.id];for(let V in F){let N=F[V];for(let O in N){let k=N[O];for(let D in k)h(k[D].object),delete k[D];delete N[O]}}delete i[A.id]}function m(A){for(let F in i){let V=i[F];for(let N in V){let O=V[N];if(O[A.id]===void 0)continue;let k=O[A.id];for(let D in k)h(k[D].object),delete k[D];delete O[A.id]}}}function x(A){for(let F in i){let V=i[F],N=A.isInstancedMesh===!0?A.id:0,O=V[N];if(O!==void 0){for(let k in O){let D=O[k];for(let q in D)h(D[q].object),delete D[q];delete O[k]}delete V[N],Object.keys(V).length===0&&delete i[F]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:x,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:p,disableUnusedAttributes:b}}function Q_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function tx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Yn&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let x=m===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==wn&&m!==Bn&&!x&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:w,maxSamples:P,samples:C}}function ex(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Cn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,S=u.clipIntersection,p=u.clipShadows,_=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let b=r?0:i,R=b*4,w=_.clippingState||null;l.value=w,w=h(g,f,R,d);for(let P=0;P!==R;++P)w[P]=e[P];_.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let S=u!==null?u.length:0,p=null;if(S!==0){if(p=l.value,g!==!0||p===null){let _=d+S*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<_)&&(p=new Float32Array(_));for(let R=0,w=d;R!==S;++R,w+=4)o.copy(u[R]).applyMatrix4(b,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}var Io=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new bn(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:ms});r.uniforms.tEquirect.value=e;let o=new we(s,r),a=e.minFilter;return e.minFilter===Ri&&(e.minFilter=vn),new ir(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},_d=256,nx=3,ix=20,zd=256,Gd=16,sx=3,rx=new $,ox=new ue,hr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ir(1,10,null),this._boxMesh=new we(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=rx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(ox));let p=new ir(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_d,ld(t))}_fromTexture(t,e){t.mapping===_s||t.mapping===or?this._setSize(t.image.length===0?_d:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=xd(t,!1,!1),i=Math.log2(t)-nx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===_s||t.mapping===or?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=lx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-sx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(zd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function xd(n,t,e){return new Io(n,{minFilter:Ri,generateMipmaps:t,type:qn,colorSpace:Br,depthBuffer:e})}function Po(n,t,e){return new ai({name:n,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:sn,blending:ms,depthTest:!1,depthWrite:!1})}function ax(){return Po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lx(){return Po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cx(){return Po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ix}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vd(){return Po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yd(){return Po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===cl||d===hl)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let S=new Io(g.height);return S.fromEquirectangularTexture(n,f),t.set(f,S),f.addEventListener("dispose",c),a(S.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===cl||d===hl,S=d===_s||d===or;if(g||S){let p=e.get(f),_=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new hr(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let b=f.image;return g&&b&&b.height>0||S&&b&&l(b)?(i===null&&(i=new hr(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===cl?f.mapping=_s:d===hl&&(f.mapping=or),f}function l(f){let d=0,g=6;for(let S=0;S<g;S++)f[S]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ux(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Nr("WebGLRenderer: "+i+" extension not supported."),s}}}function fx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let S=r.get(g);S&&(t.remove(S),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(g){let S=g.attributes;for(let p in S)t.update(S[p],n.ARRAY_BUFFER)}function u(g){let S=g.index,p=g.attributes.position,_=0;if(p===void 0)return;let b=S!==null?S.array.length:p.array.length/3-1,R=p.count>=65535?Hr:Vr,w=new R(Math.ceil(b/3)*6,1),P=w.array;if(S!==null){let m=S.array;_=S.version;for(let x=0,E=0;x<b;x+=3){let T=m[x+0],A=m[x+1],F=m[x+2];P[E++]=T,P[E++]=A,P[E++]=A,P[E++]=F,P[E++]=F,P[E++]=T}}else{_=p.version;for(let m=0,x=0;m<b;m+=3){let E=m+0,T=m+1,A=m+2;P[x++]=E,P[x++]=T,P[x++]=T,P[x++]=A,P[x++]=A,P[x++]=E}}w.version=_;let C=r.get(g);C&&t.remove(C),r.set(g,w)}function f(g){let S=r.get(g);if(S){let p=g.index;p!==null&&S.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function dx(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let S=0;for(let p=0;p<d;p++)S+=f[p];e.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function px(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function mx(n,t,e){let i=new WeakMap,s=new Oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let E=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],R=0;d===!0&&(R=1),g===!0&&(R=2),S===!0&&(R=3);let w=a.attributes.position.count*R,P=1;w>t.maxTextureSize&&(P=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let C=new Float32Array(w*P*4*u),m=new Gr(C,w,P,u);m.type=Bn,m.needsUpdate=!0;let x=R*4;for(let T=0;T<u;T++){let A=p[T],F=_[T],V=b[T],N=w*P*4*T;for(let O=0;O<A.count;O++){let k=O*x;d===!0&&(s.fromBufferAttribute(A,O),C[N+k+0]=s.x,C[N+k+1]=s.y,C[N+k+2]=s.z,C[N+k+3]=0),g===!0&&(s.fromBufferAttribute(F,O),C[N+k+4]=s.x,C[N+k+5]=s.y,C[N+k+6]=s.z,C[N+k+7]=0),S===!0&&(s.fromBufferAttribute(V,O),C[N+k+8]=s.x,C[N+k+9]=s.y,C[N+k+10]=s.z,C[N+k+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:m,size:new Nt(w,P)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function gx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var _x={[xh]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[bh]:"AGX_TONE_MAPPING",[vo]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function xx(n,t,e,i,s,r){let o=new Pn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Mn;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new we(h,u),d=new mo(-1,1,1,-1,0,1),g=null,S=null,p=!1,_,b=null,R=[],w=!1;this.setSize=function(P,C){o.setSize(P,C),a!==null&&a.setSize(P,C),l!==null&&l.setSize(P,C);for(let m=0;m<R.length;m++){let x=R[m];x.setSize&&x.setSize(P,C)}},this.setEffects=function(P){R=P,w=R.length>0&&R[0].isRenderPass===!0;let C=o.width,m=o.height;R.length>0&&a===null&&(a=new Pn(C,m,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(C,m,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&R.some(E=>E.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&c===null&&(c=new Ai(C,m),r===!0&&(c.format=Ci,c.type=xs)),o.dispose(),o.depthTexture=x?c:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let E=0;E<R.length;E++){let T=R[E];T.setSize&&T.setSize(C,m),x&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(P,C){if(p||P.toneMapping===ci&&R.length===0)return!1;if(b=C,C!==null){let m=C.width,x=C.height;(o.width!==m||o.height!==x)&&this.setSize(m,x)}return w===!1&&P.setRenderTarget(o),_=P.toneMapping,P.toneMapping=ci,!0},this.hasRenderPass=function(){return w},this.end=function(P,C){P.toneMapping=_,p=!0;let m=o,x=a;for(let E=0;E<R.length;E++){let T=R[E];T.enabled!==!1&&(T.render(P,x,m,C),T.needsSwap!==!1&&(m=x,x=x===a?l:a))}if(g!==P.outputColorSpace||S!==P.toneMapping){g=P.outputColorSpace,S=P.toneMapping,u.defines={},ye.getTransfer(g)===Te&&(u.defines.SRGB_TRANSFER="");let E=_x[S];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=m.texture,P.setRenderTarget(b),P.render(f,d),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Vd=new yn,Hd=new Ai(1,1),Wd=new Zr(1),Xd=new Gr,$d=new ka,qd=new qr,Sd=[],Md=[],bd=new Float32Array(16),wd=new Float32Array(9),Td=new Float32Array(4);function ur(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jl(n,t){let e=Md[t];e===void 0&&(e=new Int32Array(t),Md[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function vx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function Mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Td.set(i),n.uniformMatrix2fv(this.addr,!1,Td),Je(e,i)}}function wx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;wd.set(i),n.uniformMatrix3fv(this.addr,!1,wd),Je(e,i)}}function Tx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;bd.set(i),n.uniformMatrix4fv(this.addr,!1,bd),Je(e,i)}}function Ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function Ix(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function Ql(n){return n.version===0&&(n.compareFunction=Dh,n.needsUpdate=!0),n}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ql(Hd):r=Vd,e.setTexture2D(t||r,s)}function Ux(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||$d,s)}function Fx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ql(Wd):r=qd,e.setTextureCube(t||r,s)}function Ox(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Xd,s)}function Bx(n){switch(n){case 5126:return vx;case 35664:return yx;case 35665:return Sx;case 35666:return Mx;case 35674:return bx;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ex;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Ix;case 36294:return Px;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}function kx(n,t){n.uniform1fv(this.addr,t)}function zx(n,t){let e=ur(t,this.size,2);n.uniform2fv(this.addr,e)}function Gx(n,t){let e=ur(t,this.size,3);n.uniform3fv(this.addr,e)}function Vx(n,t){let e=ur(t,this.size,4);n.uniform4fv(this.addr,e)}function Hx(n,t){let e=ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Wx(n,t){let e=ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Xx(n,t){let e=ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $x(n,t){n.uniform1iv(this.addr,t)}function qx(n,t){n.uniform2iv(this.addr,t)}function Yx(n,t){n.uniform3iv(this.addr,t)}function Zx(n,t){n.uniform4iv(this.addr,t)}function Jx(n,t){n.uniform1uiv(this.addr,t)}function Kx(n,t){n.uniform2uiv(this.addr,t)}function jx(n,t){n.uniform3uiv(this.addr,t)}function Qx(n,t){n.uniform4uiv(this.addr,t)}function tv(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ql(Hd):o=Vd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ev(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$d,r[o])}function nv(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ql(Wd):o=qd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function iv(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xd,r[o])}function sv(n){switch(n){case 5126:return kx;case 35664:return zx;case 35665:return Gx;case 35666:return Vx;case 35674:return Hx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return $x;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var Zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},Jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Ed(n,t){n.seq.push(t),n.map[t.id]=t}function rv(n,t,e){let i=n.name,s=i.length;for(qh.lastIndex=0;;){let r=qh.exec(i),o=qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ed(e,c===void 0?new Zh(a,n,t):new Jh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Kh(a),Ed(e,u)),e=u}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);rv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ad(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ov=37297,av=0;function lv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Rd=new ae;function cv(n){ye._getMatrix(Rd,ye.workingColorSpace,n);let t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case kr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Cd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+lv(n.getShaderSource(t),a)}else return r}function hv(n,t){let e=cv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uv={[xh]:"Linear",[vh]:"Reinhard",[yh]:"Cineon",[Sh]:"ACESFilmic",[bh]:"AgX",[vo]:"Neutral",[Mh]:"Custom"};function fv(n,t){let e=uv[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new $;function dv(){ye.getLuminanceCoefficients(Jl);let n=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function mv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function gv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Co(n){return n!==""}function Id(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(n){return n.replace(_v,xv)}function xv(n,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(n){return n.replace(vv,yv)}function yv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Sv={[xo]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function Mv(n){return Sv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[or]:"ENVMAP_MODE_REFRACTION"};function wv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tv={[ll]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[qf]:"ENVMAP_BLENDING_ADD"};function Ev(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Tv[n.combine]||"ENVMAP_BLENDING_NONE"}function Av(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Mv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wv(e),u=Ev(e),f=pv(e),d=mv(r),g=s.createProgram(),S,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Co).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Co).join(`
`),p.length>0&&(p+=`
`)):(S=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),p=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?pe.tonemapping_pars_fragment:"",e.toneMapping!==ci?fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,hv("linearToOutputTexel",e.outputColorSpace),dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),o=jh(o),o=Id(o,e),o=Pd(o,e),a=jh(a),a=Id(a,e),a=Pd(a,e),o=Ld(o),a=Ld(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+S+o,R=_+p+a,w=Ad(s,s.VERTEX_SHADER,b),P=Ad(s,s.FRAGMENT_SHADER,R);s.attachShader(g,w),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(T){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(w)||"",V=s.getShaderInfoLog(P)||"",N=A.trim(),O=F.trim(),k=V.trim(),D=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,P);else{let X=Cd(s,w,"vertex"),tt=Cd(s,P,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+X+`
`+tt)}else N!==""?ee("WebGLProgram: Program Info Log:",N):(O===""||k==="")&&(q=!1);q&&(T.diagnostics={runnable:D,programLog:N,vertexShader:{log:O,prefix:S},fragmentShader:{log:k,prefix:p}})}s.deleteShader(w),s.deleteShader(P),m=new cr(s,g),x=gv(s,g)}let m;this.getUniforms=function(){return m===void 0&&C(this),m};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,ov)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=P,this}var Rv=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new tu(t),e.set(t,i)),i}},tu=class{constructor(t){this.id=Rv++,this.code=t,this.usedTimes=0}};function Cv(n){return n===ji||n===To||n===Eo}function Iv(n,t,e,i,s,r){let o=new Js,a=new Qh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,x,E,T,A,F){let V=T.fog,N=A.geometry,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,D=t.get(m.envMap||O,k),q=f[m.type],X=i.precision;m.precision!==null&&(X=i.getMaxPrecision(m.precision),X!==m.precision&&ee("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ct=tt!==void 0?tt.length:0,vt=0;N.morphAttributes.position!==void 0&&(vt=1),N.morphAttributes.normal!==void 0&&(vt=2),N.morphAttributes.color!==void 0&&(vt=3);let It,nt,Et,Rt;if(q){let v=ui[q];It=v.vertexShader,nt=v.fragmentShader}else{It=m.vertexShader,nt=m.fragmentShader;let v=a.getVertexShaderStage(m),L=a.getFragmentShaderStage(m);a.update(m,v,L),Et=v.id,Rt=L.id}let Gt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),$t=A.isInstancedMesh===!0,_e=A.isBatchedMesh===!0,kt=!!m.map,Qt=!!m.matcap,se=!!D,ft=se&&D.isPMREMTexture===!0,yt=!!m.aoMap,St=!!m.lightMap,j=!!m.bumpMap&&m.wireframe===!1,H=!!m.normalMap,Z=!!m.displacementMap,rt=!!m.emissiveMap,Tt=!!m.metalnessMap,qt=!!m.roughnessMap,Pt=m.anisotropy>0,U=m.clearcoat>0,fe=m.diffuseRoughness>0,Jt=m.dispersion>0,te=m.retroreflectivity>0,bt=m.iridescence>0,Re=m.sheen>0,Yt=m.transmission>0,jt=Pt&&!!m.anisotropyMap,I=U&&!!m.clearcoatMap,y=U&&!!m.clearcoatNormalMap,Y=U&&!!m.clearcoatRoughnessMap,pt=fe&&!!m.diffuseRoughnessMap,ut=bt&&!!m.iridescenceMap,_t=bt&&!!m.iridescenceThicknessMap,ht=Re&&!!m.sheenColorMap,it=Re&&!!m.sheenRoughnessMap,ot=!!m.specularMap,wt=!!m.specularColorMap,B=!!m.specularIntensityMap,at=Yt&&!!m.transmissionMap,st=Yt&&!!m.thicknessMap,Mt=!!m.gradientMap,xt=!!m.alphaMap,mt=m.alphaTest>0,Ct=!!m.alphaHash,re=!!m.extensions,dt=ci;m.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(dt=n.toneMapping);let Xt=ft?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,W={shaderID:q,shaderType:m.type,shaderName:m.name,vertexShader:It,fragmentShader:nt,defines:m.defines,customVertexShaderID:Et,customFragmentShaderID:Rt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:_e,batchingColor:_e&&A._colorsTexture!==null,instancing:$t,instancingColor:$t&&A.instanceColor!==null,instancingMorph:$t&&A.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:kt,matcap:Qt,envMap:se,envMapMode:se&&D.mapping,envMapPMREM:ft,envMapMaxLod:ft?Xt.length-1:null,envMapSize:ft?Xt[0].width:null,aoMap:yt,lightMap:St,bumpMap:j,normalMap:H,displacementMap:Z,emissiveMap:rt,normalMapObjectSpace:H&&m.normalMapType===Jf,normalMapTangentSpace:H&&m.normalMapType===Ao,packedNormalMap:H&&m.normalMapType===Ao&&Cv(m.normalMap.format),metalnessMap:Tt,roughnessMap:qt,anisotropy:Pt,anisotropyMap:jt,clearcoat:U,clearcoatMap:I,clearcoatNormalMap:y,clearcoatRoughnessMap:Y,diffuseRoughness:fe,diffuseRoughnessMap:pt,dispersion:Jt,retroreflection:te,iridescence:bt,iridescenceMap:ut,iridescenceThicknessMap:_t,sheen:Re,sheenColorMap:ht,sheenRoughnessMap:it,specularMap:ot,specularColorMap:wt,specularIntensityMap:B,transmission:Yt,transmissionMap:at,thicknessMap:st,gradientMap:Mt,opaque:m.transparent===!1&&m.blending===rr&&m.alphaToCoverage===!1,alphaMap:xt,alphaTest:mt,alphaHash:Ct,combine:m.combine,mapUv:kt&&d(m.map.channel),aoMapUv:yt&&d(m.aoMap.channel),lightMapUv:St&&d(m.lightMap.channel),bumpMapUv:j&&d(m.bumpMap.channel),normalMapUv:H&&d(m.normalMap.channel),displacementMapUv:Z&&d(m.displacementMap.channel),emissiveMapUv:rt&&d(m.emissiveMap.channel),metalnessMapUv:Tt&&d(m.metalnessMap.channel),roughnessMapUv:qt&&d(m.roughnessMap.channel),anisotropyMapUv:jt&&d(m.anisotropyMap.channel),clearcoatMapUv:I&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(m.sheenRoughnessMap.channel),specularMapUv:ot&&d(m.specularMap.channel),specularColorMapUv:wt&&d(m.specularColorMap.channel),specularIntensityMapUv:B&&d(m.specularIntensityMap.channel),transmissionMapUv:at&&d(m.transmissionMap.channel),thicknessMapUv:st&&d(m.thicknessMap.channel),alphaMapUv:xt&&d(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(H||Pt),vertexNormals:!!N.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(kt||xt),fog:!!V,useFog:m.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||N.attributes.normal===void 0&&H===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:vt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:F.filter(v=>v.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:kt&&m.map.isVideoTexture===!0&&ye.getTransfer(m.map.colorSpace)===Te,decodeVideoTextureEmissive:rt&&m.emissiveMap.isVideoTexture===!0&&ye.getTransfer(m.emissiveMap.colorSpace)===Te,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===li,flipSided:m.side===sn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:re&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&m.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return W.vertexUv1s=l.has(1),W.vertexUv2s=l.has(2),W.vertexUv3s=l.has(3),l.clear(),W}function S(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let E in m.defines)x.push(E),x.push(m.defines[E]);return m.isRawShaderMaterial===!1&&(p(x,m),_(x,m),x.push(n.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()}function p(m,x){m.push(x.precision),m.push(x.outputColorSpace),m.push(x.envMapMode),m.push(x.envMapPMREM),m.push(x.envMapMaxLod),m.push(x.envMapSize),m.push(x.mapUv),m.push(x.alphaMapUv),m.push(x.lightMapUv),m.push(x.aoMapUv),m.push(x.bumpMapUv),m.push(x.normalMapUv),m.push(x.displacementMapUv),m.push(x.emissiveMapUv),m.push(x.metalnessMapUv),m.push(x.roughnessMapUv),m.push(x.anisotropyMapUv),m.push(x.clearcoatMapUv),m.push(x.clearcoatNormalMapUv),m.push(x.clearcoatRoughnessMapUv),m.push(x.diffuseRoughnessMapUv),m.push(x.iridescenceMapUv),m.push(x.iridescenceThicknessMapUv),m.push(x.sheenColorMapUv),m.push(x.sheenRoughnessMapUv),m.push(x.specularMapUv),m.push(x.specularColorMapUv),m.push(x.specularIntensityMapUv),m.push(x.transmissionMapUv),m.push(x.thicknessMapUv),m.push(x.combine),m.push(x.fogExp2),m.push(x.sizeAttenuation),m.push(x.morphTargetsCount),m.push(x.numSunLights),m.push(x.numDirLights),m.push(x.numPointLights),m.push(x.numSpotLights),m.push(x.numSpotLightMaps),m.push(x.numHemiLights),m.push(x.numRectAreaLights),m.push(x.numSunLightShadows),m.push(x.numDirLightShadows),m.push(x.numPointLightShadows),m.push(x.numSpotLightShadows),m.push(x.numSpotLightShadowsWithMaps),m.push(x.numLightProbes),m.push(x.numLightProbeGrids),m.push(x.shadowMapType),m.push(x.toneMapping),m.push(x.numClippingPlanes),m.push(x.numClipIntersection),m.push(x.depthPacking)}function _(m,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function b(m){let x=f[m.type],E;if(x){let T=ui[x];E=pd.clone(T.uniforms)}else E=m.uniforms;return E}function R(m,x){let E=h.get(x);return E!==void 0?++E.usedTimes:(E=new Av(n,x,m,s),c.push(E),h.set(x,E)),E}function w(m){if(--m.usedTimes===0){let x=c.indexOf(m);c[x]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function P(m){a.remove(m)}function C(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:b,acquireProgram:R,releaseProgram:w,releaseShaderCache:P,programs:c,dispose:C}}function Pv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Lv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Nd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ud(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,S,p,_){let b=n[t];return b===void 0?(b={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:S,renderOrder:f.renderOrder,z:p,group:_},n[t]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=g,b.materialVariant=o(f),b.groupOrder=S,b.renderOrder=f.renderOrder,b.z=p,b.group=_),t++,b}function l(f,d,g,S,p,_,b){b.reversedDepth===!0&&(p=-p);let R=a(f,d,g,S,p,_);g.transmission>0?i.push(R):g.transparent===!0?s.push(R):e.push(R)}function c(f,d,g,S,p,_){let b=a(f,d,g,S,p,_);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,d){e.length>1&&e.sort(f||Lv),i.length>1&&i.sort(d||Nd),s.length>1&&s.sort(d||Nd)}function u(){for(let f=t,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Dv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ud,n.set(i,[o])):s>=r.length?(o=new Ud,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Nv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new ue};break;case"SpotLight":e={position:new $,direction:new $,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function Uv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Fv=0;function Ov(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Bv(n){let t=new Nv,e=Uv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let s=new $,r=new Ee,o=new Ee;function a(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,g=0,S=0,p=0,_=0,b=0,R=0,w=0,P=0,C=0,m=0,x=0,E=0,T=0;c.sort(Ov);for(let F=0,V=c.length;F<V;F++){let N=c[F],O=N.color,k=N.intensity,D=N.distance,q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ji?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*k,u+=O.g*k,f+=O.b*k;else if(N.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(N.sh.coefficients[X],k);T++}else if(N.isSunLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let tt=N.shadow,ct=e.get(N);ct.shadowIntensity=tt.intensity,ct.shadowBias=tt.bias,ct.shadowNormalBias=tt.normalBias,ct.shadowRadius=tt.radius,ct.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[g]=ct,i.sunShadowMap[g]=q;let vt=tt.getViewportCount();for(let It=0;It<vt;It++)i.sunShadowMatrix[S+It]=tt.getMatrix(It),i.sunShadowCascade[S+It]=tt._cascadeData[It];S+=vt,g++}i.sun[d]=X,d++}else if(N.isDirectionalLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let tt=N.shadow,ct=e.get(N);ct.shadowIntensity=tt.intensity,ct.shadowBias=tt.bias,ct.shadowNormalBias=tt.normalBias,ct.shadowRadius=tt.radius,ct.shadowMapSize=tt.mapSize,i.directionalShadow[p]=ct,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=N.shadow.matrix,P++}i.directional[p]=X,p++}else if(N.isSpotLight){let X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(O).multiplyScalar(k),X.distance=D,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,i.spot[b]=X;let tt=N.shadow;if(N.map&&(i.spotLightMap[x]=N.map,x++,tt.updateMatrices(N),N.castShadow&&E++),i.spotLightMatrix[b]=tt.matrix,N.castShadow){let ct=e.get(N);ct.shadowIntensity=tt.intensity,ct.shadowBias=tt.bias,ct.shadowNormalBias=tt.normalBias,ct.shadowRadius=tt.radius,ct.shadowMapSize=tt.mapSize,i.spotShadow[b]=ct,i.spotShadowMap[b]=q,m++}b++}else if(N.isRectAreaLight){let X=t.get(N);X.color.copy(O).multiplyScalar(k),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),i.rectArea[R]=X,R++}else if(N.isPointLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let tt=N.shadow,ct=e.get(N);ct.shadowIntensity=tt.intensity,ct.shadowBias=tt.bias,ct.shadowNormalBias=tt.normalBias,ct.shadowRadius=tt.radius,ct.shadowMapSize=tt.mapSize,ct.shadowCameraNear=tt.camera.near,ct.shadowCameraFar=tt.camera.far,i.pointShadow[_]=ct,i.pointShadowMap[_]=q,i.pointShadowMatrix[_]=N.shadow.matrix,C++}i.point[_]=X,_++}else if(N.isHemisphereLight){let X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(k),X.groundColor.copy(N.groundColor).multiplyScalar(k),i.hemi[w]=X,w++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==_||A.spotLength!==b||A.rectAreaLength!==R||A.hemiLength!==w||A.numSunShadows!==g||A.numDirectionalShadows!==P||A.numPointShadows!==C||A.numSpotShadows!==m||A.numSpotMaps!==x||A.numLightProbes!==T)&&(i.sun.length=d,i.directional.length=p,i.spot.length=b,i.rectArea.length=R,i.point.length=_,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,A.sunLength=d,A.directionalLength=p,A.pointLength=_,A.spotLength=b,A.rectAreaLength=R,A.hemiLength=w,A.numSunShadows=g,A.numDirectionalShadows=P,A.numPointShadows=C,A.numSpotShadows=m,A.numSpotMaps=x,A.numLightProbes=T,i.version=Fv++)}function l(c,h){let u=0,f=0,d=0,g=0,S=0,p=0,_=h.matrixWorldInverse;for(let b=0,R=c.length;b<R;b++){let w=c[b];if(w.isSunLight){let P=i.sun[u];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(_),u++}else if(w.isDirectionalLight){let P=i.directional[f];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(_),f++}else if(w.isSpotLight){let P=i.spot[g];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(_),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(_),g++}else if(w.isRectAreaLight){let P=i.rectArea[S];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(_),o.identity(),r.copy(w.matrixWorld),r.premultiply(_),o.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),S++}else if(w.isPointLight){let P=i.point[d];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(_),d++}else if(w.isHemisphereLight){let P=i.hemi[p];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:i}}function Fd(n){let t=new Bv(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fd(n),t.set(s,[a])):r>=o.length?(a=new Fd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Vv=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Hv=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Od=new Ee,Ro=new $,Yh=new $;function Wv(n,t,e){let i=new $i,s=new Nt,r=new Nt,o=new Oe,a=new Ya,l=new Za,c={},h=e.maxTextureSize,u={[Ki]:sn,[sn]:Ki,[li]:li},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:zv,fragmentShader:Gv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mn;g.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new we(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let _=this.type;this.render=function(C,m,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===Af&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let E=n.getRenderTarget(),T=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ms),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=_!==this.type;V&&m.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=C.length;N<O;N++){let k=C[N],D=k.shadow;if(D===void 0){ee("WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let q=D.getFrameExtents();s.multiply(q),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,D.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=X,D.map===null||V===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===sr){if(k.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Pn(s.x,s.y,{format:ji,type:qn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),D.map.texture.name=k.name+".shadowMap",D.map.depthTexture=new Ai(s.x,s.y,Bn),D.map.depthTexture.name=k.name+".shadowMapDepth",D.map.depthTexture.format=Ti,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=tn,D.map.depthTexture.magFilter=tn}else k.isPointLight?(D.map=new Io(s.x),D.map.depthTexture=new Zr(s.x,$n)):(D.map=new Pn(s.x,s.y),D.map.depthTexture=new Ai(s.x,s.y,$n)),D.map.depthTexture.name=k.name+".shadowMap",D.map.depthTexture.format=Ti,this.type===xo?(D.map.depthTexture.compareFunction=X?Lh:Ph,D.map.depthTexture.minFilter=vn,D.map.depthTexture.magFilter=vn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=tn,D.map.depthTexture.magFilter=tn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let tt=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();k.isPointLight!==!0&&D.updateMatrices(k,x);let ct=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:x.layers;for(let vt=0;vt<tt;vt++){let It=D.getCamera(vt);if(k.isPointLight){let nt=D.camera,Et=D.matrix,Rt=k.distance||nt.far;Rt!==nt.far&&(nt.far=Rt,nt.updateProjectionMatrix()),Ro.setFromMatrixPosition(k.matrixWorld),nt.position.copy(Ro),Yh.copy(nt.position),Yh.add(Vv[vt]),nt.up.copy(Hv[vt]),nt.lookAt(Yh),nt.updateMatrixWorld(),Et.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Od.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Od,nt.coordinateSystem,nt.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,vt),n.clear();else{vt===0&&(n.setRenderTarget(D.map),n.clear());let nt=D.getViewport(vt);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),F.viewport(o)}i=D.getFrustum(vt),w(m,x,It,k,ct,this.type)}D.isPointLightShadow!==!0&&this.type===sr&&b(D,x),D.needsUpdate=!1}_=this.type,p.needsUpdate=!1,n.setRenderTarget(E,T,A)};function b(C,m){let x=t.update(S);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new Pn(s.x,s.y,{format:ji,type:qn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(m,null,x,f,S,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(m,null,x,d,S,null)}function R(C,m,x,E){let T=null,A=x.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)T=A;else if(T=x.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=T.uuid,V=m.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let O=N[V];O===void 0&&(O=T.clone(),N[V]=O,m.addEventListener("dispose",P)),T=O}if(T.visible=m.visible,T.wireframe=m.wireframe,E===sr?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:u[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=n.properties.get(T);F.light=x}return T}function w(C,m,x,E,T,A){if(C.visible===!1)return;if(C.layers.test(T)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&A===sr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,C.matrixWorld);let N=t.update(C),O=C.material;if(Array.isArray(O)){let k=N.groups;for(let D=0,q=k.length;D<q;D++){let X=k[D],tt=O[X.materialIndex];if(tt&&tt.visible){let ct=R(C,tt,E,A);C.onBeforeShadow(n,C,m,x,N,ct,X),n.renderBufferDirect(x,null,N,ct,C,X),C.onAfterShadow(n,C,m,x,N,ct,X)}}}else if(O.visible){let k=R(C,O,E,A);C.onBeforeShadow(n,C,m,x,N,k,null),n.renderBufferDirect(x,null,N,k,C,null),C.onAfterShadow(n,C,m,x,N,k,null)}}let V=C.children;for(let N=0,O=V.length;N<O;N++)w(V[N],m,x,E,T,A)}function P(C){C.target.removeEventListener("dispose",P);for(let x in c){let E=c[x],T=C.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function Xv(n,t){function e(){let B=!1,at=new Oe,st=null,Mt=new Oe(0,0,0,0);return{setMask:function(xt){st!==xt&&!B&&(n.colorMask(xt,xt,xt,xt),st=xt)},setLocked:function(xt){B=xt},setClear:function(xt,mt,Ct,re,dt){dt===!0&&(xt*=re,mt*=re,Ct*=re),at.set(xt,mt,Ct,re),Mt.equals(at)===!1&&(n.clearColor(xt,mt,Ct,re),Mt.copy(at))},reset:function(){B=!1,st=null,Mt.set(-1,0,0,0)}}}function i(){let B=!1,at=!1,st=null,Mt=null,xt=null;return{setReversed:function(mt){if(at!==mt){let Ct=t.get("EXT_clip_control");mt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),at=mt;let re=xt;xt=null,this.setClear(re)}},getReversed:function(){return at},setTest:function(mt){mt?At(n.DEPTH_TEST):$t(n.DEPTH_TEST)},setMask:function(mt){st!==mt&&!B&&(n.depthMask(mt),st=mt)},setFunc:function(mt){if(at&&(mt=ad[mt]),Mt!==mt){switch(mt){case Ea:n.depthFunc(n.NEVER);break;case Aa:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case Ca:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case Pa:n.depthFunc(n.GREATER);break;case La:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=mt}},setLocked:function(mt){B=mt},setClear:function(mt){xt!==mt&&(xt=mt,at&&(mt=1-mt),n.clearDepth(mt))},reset:function(){B=!1,st=null,Mt=null,xt=null,at=!1}}}function s(){let B=!1,at=null,st=null,Mt=null,xt=null,mt=null,Ct=null,re=null,dt=null;return{setTest:function(Xt){B||(Xt?At(n.STENCIL_TEST):$t(n.STENCIL_TEST))},setMask:function(Xt){at!==Xt&&!B&&(n.stencilMask(Xt),at=Xt)},setFunc:function(Xt,W,v){(st!==Xt||Mt!==W||xt!==v)&&(n.stencilFunc(Xt,W,v),st=Xt,Mt=W,xt=v)},setOp:function(Xt,W,v){(mt!==Xt||Ct!==W||re!==v)&&(n.stencilOp(Xt,W,v),mt=Xt,Ct=W,re=v)},setLocked:function(Xt){B=Xt},setClear:function(Xt){dt!==Xt&&(n.clearStencil(Xt),dt=Xt)},reset:function(){B=!1,at=null,st=null,Mt=null,xt=null,mt=null,Ct=null,re=null,dt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],S=null,p=!1,_=null,b=null,R=null,w=null,P=null,C=null,m=null,x=new ue(0,0,0),E=0,T=!1,A=null,F=null,V=null,N=null,O=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,q=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),D=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),D=q>=2);let tt=null,ct={},vt=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),nt=new Oe().fromArray(vt),Et=new Oe().fromArray(It);function Rt(B,at,st,Mt){let xt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(B,mt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<st;Ct++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(at+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return mt}let Gt={};Gt[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(n.DEPTH_TEST),o.setFunc($s),j(!1),H(fh),At(n.CULL_FACE),yt(ms);function At(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function $t(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function _e(B,at){return f[B]!==at?(n.bindFramebuffer(B,at),f[B]=at,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=at),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=at),!0):!1}function kt(B,at){let st=g,Mt=!1;if(B){st=d.get(at),st===void 0&&(st=[],d.set(at,st));let xt=B.textures;if(st.length!==xt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Ct=xt.length;mt<Ct;mt++)st[mt]=n.COLOR_ATTACHMENT0+mt;st.length=xt.length,Mt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(st)}function Qt(B){return S!==B?(n.useProgram(B),S=B,!0):!1}let se={[gs]:n.FUNC_ADD,[Cf]:n.FUNC_SUBTRACT,[If]:n.FUNC_REVERSE_SUBTRACT};se[Pf]=n.MIN,se[Lf]=n.MAX;let ft={[Df]:n.ZERO,[Nf]:n.ONE,[Uf]:n.SRC_COLOR,[gh]:n.SRC_ALPHA,[Gf]:n.SRC_ALPHA_SATURATE,[kf]:n.DST_COLOR,[Of]:n.DST_ALPHA,[Ff]:n.ONE_MINUS_SRC_COLOR,[_h]:n.ONE_MINUS_SRC_ALPHA,[zf]:n.ONE_MINUS_DST_COLOR,[Bf]:n.ONE_MINUS_DST_ALPHA,[Vf]:n.CONSTANT_COLOR,[Hf]:n.ONE_MINUS_CONSTANT_COLOR,[Wf]:n.CONSTANT_ALPHA,[Xf]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(B,at,st,Mt,xt,mt,Ct,re,dt,Xt){if(B===ms){p===!0&&($t(n.BLEND),p=!1);return}if(p===!1&&(At(n.BLEND),p=!0),B!==Rf){if(B!==_||Xt!==T){if((b!==gs||P!==gs)&&(n.blendEquation(n.FUNC_ADD),b=gs,P=gs),Xt)switch(B){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dh:n.blendFunc(n.ONE,n.ONE);break;case ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ie("WebGLState: Invalid blending: ",B);break}else switch(B){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ph:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",B);break}R=null,w=null,C=null,m=null,x.set(0,0,0),E=0,_=B,T=Xt}return}xt=xt||at,mt=mt||st,Ct=Ct||Mt,(at!==b||xt!==P)&&(n.blendEquationSeparate(se[at],se[xt]),b=at,P=xt),(st!==R||Mt!==w||mt!==C||Ct!==m)&&(n.blendFuncSeparate(ft[st],ft[Mt],ft[mt],ft[Ct]),R=st,w=Mt,C=mt,m=Ct),(re.equals(x)===!1||dt!==E)&&(n.blendColor(re.r,re.g,re.b,dt),x.copy(re),E=dt),_=B,T=!1}function St(B,at){B.side===li?$t(n.CULL_FACE):At(n.CULL_FACE);let st=B.side===sn;at&&(st=!st),j(st),B.blending===rr&&B.transparent===!1?yt(ms):yt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Mt=B.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),rt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):$t(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(B){A!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),A=B)}function H(B){B!==Tf?(At(n.CULL_FACE),B!==F&&(B===fh?n.cullFace(n.BACK):B===Ef?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$t(n.CULL_FACE),F=B}function Z(B){B!==V&&(D&&n.lineWidth(B),V=B)}function rt(B,at,st){B?(At(n.POLYGON_OFFSET_FILL),(N!==at||O!==st)&&(N=at,O=st,o.getReversed()&&(at=-at,st=-st),n.polygonOffset(at,st))):$t(n.POLYGON_OFFSET_FILL)}function Tt(B){B?At(n.SCISSOR_TEST):$t(n.SCISSOR_TEST)}function qt(B){B===void 0&&(B=n.TEXTURE0+k-1),tt!==B&&(n.activeTexture(B),tt=B)}function Pt(B,at,st){st===void 0&&(tt===null?st=n.TEXTURE0+k-1:st=tt);let Mt=ct[st];Mt===void 0&&(Mt={type:void 0,texture:void 0},ct[st]=Mt),(Mt.type!==B||Mt.texture!==at)&&(tt!==st&&(n.activeTexture(st),tt=st),n.bindTexture(B,at||Gt[B]),Mt.type=B,Mt.texture=at)}function U(){let B=ct[tt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function Jt(){try{n.compressedTexImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function te(){try{n.texSubImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function bt(){try{n.texSubImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function Re(){try{n.compressedTexSubImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function jt(){try{n.texStorage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function I(){try{n.texStorage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function y(){try{n.texImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function Y(){try{n.texImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function pt(B){return u[B]!==void 0?u[B]:n.getParameter(B)}function ut(B,at){u[B]!==at&&(n.pixelStorei(B,at),u[B]=at)}function _t(B){nt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),nt.copy(B))}function ht(B){Et.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Et.copy(B))}function it(B,at){let st=c.get(at);st===void 0&&(st=new WeakMap,c.set(at,st));let Mt=st.get(B);Mt===void 0&&(Mt=n.getUniformBlockIndex(at,B.name),n.uniformBlockBinding(at,Mt,Mt),st.set(B,Mt))}function ot(B,at,st){let xt=c.get(at).get(B);l[xt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,st),l[xt]=st)}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,ct={},f={},l={},d=new WeakMap,g=[],S=null,p=!1,_=null,b=null,R=null,w=null,P=null,C=null,m=null,x=new ue(0,0,0),E=0,T=!1,A=null,F=null,V=null,N=null,O=null,nt.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:At,disable:$t,bindFramebuffer:_e,drawBuffers:kt,useProgram:Qt,setBlending:yt,setMaterial:St,setFlipSided:j,setCullFace:H,setLineWidth:Z,setPolygonOffset:rt,setScissorTest:Tt,activeTexture:qt,bindTexture:Pt,unbindTexture:U,compressedTexImage2D:fe,compressedTexImage3D:Jt,texImage2D:y,texImage3D:Y,pixelStorei:ut,getParameter:pt,updateUBOMapping:it,uniformBlockBinding:ot,texStorage2D:jt,texStorage3D:I,texSubImage2D:te,texSubImage3D:bt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Yt,scissor:_t,viewport:ht,reset:wt}}function $v(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,S=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,y){return p?new OffscreenCanvas(I,y):zr("canvas")}function b(I,y,Y){let pt=1,ut=jt(I);if((ut.width>Y||ut.height>Y)&&(pt=Y/Math.max(ut.width,ut.height)),pt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let _t=Math.floor(pt*ut.width),ht=Math.floor(pt*ut.height);f===void 0&&(f=_(_t,ht));let it=y?_(_t,ht):f;return it.width=_t,it.height=ht,it.getContext("2d").drawImage(I,0,0,_t,ht),ee("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+_t+"x"+ht+")."),it}else return"data"in I&&ee("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function R(I){return I.generateMipmaps}function w(I){n.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(I,y,Y,pt,ut,_t=!1){if(I!==null){if(n[I]!==void 0)return n[I];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ht;pt&&(ht=t.get("EXT_texture_norm16"),ht||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=y;if(y===n.RED&&(Y===n.FLOAT&&(it=n.R32F),Y===n.HALF_FLOAT&&(it=n.R16F),Y===n.UNSIGNED_BYTE&&(it=n.R8),Y===n.UNSIGNED_SHORT&&ht&&(it=ht.R16_EXT),Y===n.SHORT&&ht&&(it=ht.R16_SNORM_EXT)),y===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.R8UI),Y===n.UNSIGNED_SHORT&&(it=n.R16UI),Y===n.UNSIGNED_INT&&(it=n.R32UI),Y===n.BYTE&&(it=n.R8I),Y===n.SHORT&&(it=n.R16I),Y===n.INT&&(it=n.R32I)),y===n.RG&&(Y===n.FLOAT&&(it=n.RG32F),Y===n.HALF_FLOAT&&(it=n.RG16F),Y===n.UNSIGNED_BYTE&&(it=n.RG8),Y===n.UNSIGNED_SHORT&&ht&&(it=ht.RG16_EXT),Y===n.SHORT&&ht&&(it=ht.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.RG8UI),Y===n.UNSIGNED_SHORT&&(it=n.RG16UI),Y===n.UNSIGNED_INT&&(it=n.RG32UI),Y===n.BYTE&&(it=n.RG8I),Y===n.SHORT&&(it=n.RG16I),Y===n.INT&&(it=n.RG32I)),y===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(it=n.RGB16UI),Y===n.UNSIGNED_INT&&(it=n.RGB32UI),Y===n.BYTE&&(it=n.RGB8I),Y===n.SHORT&&(it=n.RGB16I),Y===n.INT&&(it=n.RGB32I)),y===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),Y===n.UNSIGNED_INT&&(it=n.RGBA32UI),Y===n.BYTE&&(it=n.RGBA8I),Y===n.SHORT&&(it=n.RGBA16I),Y===n.INT&&(it=n.RGBA32I)),y===n.RGB&&(Y===n.UNSIGNED_SHORT&&ht&&(it=ht.RGB16_EXT),Y===n.SHORT&&ht&&(it=ht.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),y===n.RGBA){let ot=_t?kr:ye.getTransfer(ut);Y===n.FLOAT&&(it=n.RGBA32F),Y===n.HALF_FLOAT&&(it=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(it=ot===Te?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&ht&&(it=ht.RGBA16_EXT),Y===n.SHORT&&ht&&(it=ht.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function m(I,y){let Y;return I?y===null||y===$n||y===xs?Y=n.DEPTH24_STENCIL8:y===Bn?Y=n.DEPTH32F_STENCIL8:y===ar&&(Y=n.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===$n||y===xs?Y=n.DEPTH_COMPONENT24:y===Bn?Y=n.DEPTH_COMPONENT32F:y===ar&&(Y=n.DEPTH_COMPONENT16),Y}function x(I,y){return R(I)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==vn?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function E(I){let y=new WeakRef(I);i.get(I).__ref=y,g.add(y),S.register(I,y,y)}function T(I){let y=i.get(I).__ref;y!==void 0&&(g.delete(y),S.unregister(y))}function A(I){V(I.target)}function F(I){N(I.target)}function V(I){I.removeEventListener("dispose",A),T(I),k(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function N(I){I.removeEventListener("dispose",F),T(I),q(I)}function O(){for(let I of g){let y=I.deref();y!==void 0&&(y.isRenderTarget===!0?N(y):V(y))}g.clear(),u.clear()}function k(I){let y=i.get(I);if(y.__webglInit===void 0)return;let Y=I.source,pt=d.get(Y);if(pt){let ut=pt[y.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&D(I),Object.keys(pt).length===0&&d.delete(Y)}i.remove(I)}function D(I){let y=i.get(I);n.deleteTexture(y.__webglTexture);let Y=I.source,pt=d.get(Y);delete pt[y.__cacheKey],o.memory.textures--}function q(I){let y=i.get(I);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&V(Y),I.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(y.__webglFramebuffer[ut]))for(let _t=0;_t<y.__webglFramebuffer[ut].length;_t++)n.deleteFramebuffer(y.__webglFramebuffer[ut][_t]);else n.deleteFramebuffer(y.__webglFramebuffer[ut]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ut])}else{if(Array.isArray(y.__webglFramebuffer))for(let ut=0;ut<y.__webglFramebuffer.length;ut++)n.deleteFramebuffer(y.__webglFramebuffer[ut]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ut=0;ut<y.__webglColorRenderbuffer.length;ut++)y.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ut]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let pt=I.textures;for(let ut=0,_t=pt.length;ut<_t;ut++){let ht=i.get(pt[ut]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),o.memory.textures--),i.remove(pt[ut])}i.remove(I)}let X=0;function tt(){X=0}function ct(){return X}function vt(I){X=I}function It(){let I=X;return I>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function nt(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.mipmapsAutoUpdate),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function Et(I,y){let Y=i.get(I);if(I.isVideoTexture&&Re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let pt=I.image;if(pt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{St(Y,I,y);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+y)}function Rt(I,y){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){St(Y,I,y);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+y)}function Gt(I,y){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){St(Y,I,y);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+y)}function At(I,y){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){j(Y,I,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+y)}let $t={[Da]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},_e={[tn]:n.NEAREST,[Yf]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[ul]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},kt={[jf]:n.NEVER,[Dh]:n.ALWAYS,[Qf]:n.LESS,[Ph]:n.LEQUAL,[td]:n.EQUAL,[Lh]:n.GEQUAL,[ed]:n.GREATER,[nd]:n.NOTEQUAL};function Qt(I,y){if(y.type===Bn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===vn||y.magFilter===ul||y.magFilter===yo||y.magFilter===Ri||y.minFilter===vn||y.minFilter===ul||y.minFilter===yo||y.minFilter===Ri)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,$t[y.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,$t[y.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,$t[y.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,_e[y.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,_e[y.minFilter]),y.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,kt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===tn||y.minFilter!==yo&&y.minFilter!==Ri||y.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function se(I,y){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",A),E(y));let pt=y.source,ut=d.get(pt);ut===void 0&&(ut={},d.set(pt,ut));let _t=nt(y);if(_t!==I.__cacheKey){ut[_t]===void 0&&(ut[_t]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ut[_t].usedTimes++;let ht=ut[I.__cacheKey];ht!==void 0&&(ut[I.__cacheKey].usedTimes--,ht.usedTimes===0&&D(y)),I.__cacheKey=_t,I.__webglTexture=ut[_t].texture}return Y}function ft(I,y,Y){return Math.floor(Math.floor(I/Y)/y)}function yt(I,y,Y,pt){let _t=I.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,Y,pt,y.data);else{_t.sort((B,at)=>B.start-at.start);let ht=0;for(let B=1;B<_t.length;B++){let at=_t[ht],st=_t[B],Mt=at.start+at.count,xt=ft(st.start,y.width,4),mt=ft(at.start,y.width,4);st.start<=Mt+1&&xt===mt&&ft(st.start+st.count-1,y.width,4)===xt?at.count=Math.max(at.count,st.start+st.count-at.start):(++ht,_t[ht]=st)}_t.length=ht+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),ot=e.getParameter(n.UNPACK_SKIP_PIXELS),wt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let B=0,at=_t.length;B<at;B++){let st=_t[B],Mt=Math.floor(st.start/4),xt=Math.ceil(st.count/4),mt=Mt%y.width,Ct=Math.floor(Mt/y.width),re=xt,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,mt,Ct,re,dt,Y,pt,y.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt)}}function St(I,y,Y){let pt=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(pt=n.TEXTURE_3D);let ut=se(I,y),_t=y.source;e.bindTexture(pt,I.__webglTexture,n.TEXTURE0+Y);let ht=i.get(_t);if(_t.version!==ht.__version||ut===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let dt=ye.getPrimaries(ye.workingColorSpace),Xt=y.colorSpace===Ii?null:ye.getPrimaries(y.colorSpace),W=y.colorSpace===Ii||dt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let ot=b(y.image,!1,s.maxTextureSize);ot=Yt(y,ot);let wt=r.convert(y.format,y.colorSpace),B=r.convert(y.type),at=C(y.internalFormat,wt,B,y.normalized,y.colorSpace,y.isVideoTexture);Qt(pt,y);let st,Mt=y.mipmaps,xt=y.isVideoTexture!==!0,mt=ht.__version===void 0||ut===!0,Ct=_t.dataReady,re=x(y,ot);if(y.isDepthTexture)at=m(y.format===Ci,y.type),mt&&(xt?e.texStorage2D(n.TEXTURE_2D,1,at,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,at,ot.width,ot.height,0,wt,B,null));else if(y.isDataTexture)if(Mt.length>0){xt&&mt&&e.texStorage2D(n.TEXTURE_2D,re,at,Mt[0].width,Mt[0].height);for(let dt=0,Xt=Mt.length;dt<Xt;dt++)st=Mt[dt],xt?Ct&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,st.width,st.height,wt,B,st.data):e.texImage2D(n.TEXTURE_2D,dt,at,st.width,st.height,0,wt,B,st.data);y.generateMipmaps=!1}else xt?(mt&&e.texStorage2D(n.TEXTURE_2D,re,at,ot.width,ot.height),Ct&&yt(y,ot,wt,B)):e.texImage2D(n.TEXTURE_2D,0,at,ot.width,ot.height,0,wt,B,ot.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){xt&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,at,Mt[0].width,Mt[0].height,ot.depth);for(let dt=0,Xt=Mt.length;dt<Xt;dt++)if(st=Mt[dt],y.format!==Yn)if(wt!==null)if(xt){if(Ct)if(y.layerUpdates.size>0){let W=Gh(st.width,st.height,y.format,y.type);for(let v of y.layerUpdates){let L=st.data.subarray(v*W/st.data.BYTES_PER_ELEMENT,(v+1)*W/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,v,st.width,st.height,1,wt,L)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,ot.depth,wt,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,at,st.width,st.height,ot.depth,0,st.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,ot.depth,wt,B,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,at,st.width,st.height,ot.depth,0,wt,B,st.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{xt&&mt&&e.texStorage2D(n.TEXTURE_2D,re,at,Mt[0].width,Mt[0].height);for(let dt=0,Xt=Mt.length;dt<Xt;dt++)st=Mt[dt],y.format!==Yn?wt!==null?xt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,st.width,st.height,wt,st.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,at,st.width,st.height,0,st.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Ct&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,st.width,st.height,wt,B,st.data):e.texImage2D(n.TEXTURE_2D,dt,at,st.width,st.height,0,wt,B,st.data)}else if(y.isDataArrayTexture)if(xt){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,at,ot.width,ot.height,ot.depth),Ct)if(y.layerUpdates.size>0){let dt=Gh(ot.width,ot.height,y.format,y.type);for(let Xt of y.layerUpdates){let W=ot.data.subarray(Xt*dt/ot.data.BYTES_PER_ELEMENT,(Xt+1)*dt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xt,ot.width,ot.height,1,wt,B,W)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,wt,B,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,at,ot.width,ot.height,ot.depth,0,wt,B,ot.data);else if(y.isData3DTexture)xt?(mt&&e.texStorage3D(n.TEXTURE_3D,re,at,ot.width,ot.height,ot.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,wt,B,ot.data)):e.texImage3D(n.TEXTURE_3D,0,at,ot.width,ot.height,ot.depth,0,wt,B,ot.data);else if(y.isFramebufferTexture){if(mt)if(xt)e.texStorage2D(n.TEXTURE_2D,re,at,ot.width,ot.height);else{let dt=ot.width,Xt=ot.height;for(let W=0;W<re;W++)e.texImage2D(n.TEXTURE_2D,W,at,dt,Xt,0,wt,B,null),dt>>=1,Xt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let dt=n.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),ot.parentNode!==dt){dt.appendChild(ot),u.add(y),dt.onpaint=Xt=>{let W=Xt.changedElements;for(let v of u)W.includes(v.image)&&(v.needsUpdate=!0)},dt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ot);else{let W=n.RGBA,v=n.RGBA,L=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,W,v,L,ot)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(xt&&mt){let dt=jt(Mt[0]);e.texStorage2D(n.TEXTURE_2D,re,at,dt.width,dt.height)}for(let dt=0,Xt=Mt.length;dt<Xt;dt++)st=Mt[dt],xt?Ct&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,wt,B,st):e.texImage2D(n.TEXTURE_2D,dt,at,wt,B,st);y.generateMipmaps=!1}else if(xt){if(mt){let dt=jt(ot);e.texStorage2D(n.TEXTURE_2D,re,at,dt.width,dt.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,B,ot)}else e.texImage2D(n.TEXTURE_2D,0,at,wt,B,ot);R(y)&&y.mipmapsAutoUpdate===!0&&w(pt),ht.__version=_t.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function j(I,y,Y){if(y.image.length!==6)return;let pt=se(I,y),ut=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let _t=i.get(ut);if(ut.version!==_t.__version||pt===!0){e.activeTexture(n.TEXTURE0+Y);let ht=ye.getPrimaries(ye.workingColorSpace),it=y.colorSpace===Ii?null:ye.getPrimaries(y.colorSpace),ot=y.colorSpace===Ii||ht===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let wt=y.isCompressedTexture||y.image[0].isCompressedTexture,B=y.image[0]&&y.image[0].isDataTexture,at=[];for(let v=0;v<6;v++)!wt&&!B?at[v]=b(y.image[v],!0,s.maxCubemapSize):at[v]=B?y.image[v].image:y.image[v],at[v]=Yt(y,at[v]);let st=at[0],Mt=r.convert(y.format,y.colorSpace),xt=r.convert(y.type),mt=C(y.internalFormat,Mt,xt,y.normalized,y.colorSpace),Ct=y.isVideoTexture!==!0,re=_t.__version===void 0||pt===!0,dt=ut.dataReady,Xt=x(y,st);Qt(n.TEXTURE_CUBE_MAP,y);let W;if(y.isDepthTexture){if(mt=m(y.format===Ci,y.type),re)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,st.width,st.height);else for(let v=0;v<6;v++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,mt,st.width,st.height,0,Mt,xt,null)}else if(wt){Ct&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,mt,st.width,st.height);for(let v=0;v<6;v++){W=at[v].mipmaps;for(let L=0;L<W.length;L++){let z=W[L];y.format!==Yn?Mt!==null?Ct?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,L,0,0,z.width,z.height,Mt,z.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,L,mt,z.width,z.height,0,z.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,L,0,0,z.width,z.height,Mt,xt,z.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,L,mt,z.width,z.height,0,Mt,xt,z.data)}}}else{if(W=y.mipmaps,Ct&&re){W.length>0&&Xt++;let v=jt(at[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,mt,v.width,v.height)}for(let v=0;v<6;v++)if(B){Ct?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,0,0,at[v].width,at[v].height,Mt,xt,at[v].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,mt,at[v].width,at[v].height,0,Mt,xt,at[v].data);for(let L=0;L<W.length;L++){let Q=W[L].image[v].image;Ct?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,L+1,0,0,Q.width,Q.height,Mt,xt,Q.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,L+1,mt,Q.width,Q.height,0,Mt,xt,Q.data)}}else{Ct?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,0,0,Mt,xt,at[v]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,mt,Mt,xt,at[v]);for(let L=0;L<W.length;L++){let z=W[L];Ct?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,L+1,0,0,Mt,xt,z.image[v]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,L+1,mt,Mt,xt,z.image[v])}}}R(y)&&y.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),_t.__version=ut.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function H(I,y,Y,pt,ut,_t){let ht=r.convert(Y.format,Y.colorSpace),it=r.convert(Y.type),ot=C(Y.internalFormat,ht,it,Y.normalized,Y.colorSpace),wt=i.get(y),B=i.get(Y);if(B.__renderTarget=y,!wt.__hasExternalTextures){let at=Math.max(1,y.width>>_t),st=Math.max(1,y.height>>_t);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,_t,ot,at,st,y.depth,0,ht,it,null):e.texImage2D(ut,_t,ot,at,st,0,ht,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),bt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ut,B.__webglTexture,0,te(y)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ut,B.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Z(I,y,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),y.depthBuffer){let pt=y.depthTexture,ut=pt&&pt.isDepthTexture?pt.type:null,_t=m(y.stencilBuffer,ut),ht=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te(y),_t,y.width,y.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,te(y),_t,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,_t,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,I)}else{let pt=y.textures;for(let ut=0;ut<pt.length;ut++){let _t=pt[ut],ht=r.convert(_t.format,_t.colorSpace),it=r.convert(_t.type),ot=C(_t.internalFormat,ht,it,_t.normalized,_t.colorSpace);bt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te(y),ot,y.width,y.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,te(y),ot,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ot,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(I,y,Y){let pt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=i.get(y.depthTexture);ut.__renderTarget=y;let _t=pt?y.depthTexture.image[0]:y.depthTexture.image;(!ut.__webglTexture||_t.width!==y.width||_t.height!==y.height)&&(_t.width=y.width,_t.height=y.height,y.depthTexture.needsUpdate=!0),pt?At(y.depthTexture,0):Et(y.depthTexture,0);let ht=ut.__webglTexture,it=te(y),ot=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,wt=y.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ti)bt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,ot,ht,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,wt,ot,ht,0);else if(y.depthTexture.format===Ci)bt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,ot,ht,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,wt,ot,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(I){let y=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let pt=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),pt){let ut=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,pt.removeEventListener("dispose",ut)};pt.addEventListener("dispose",ut),y.__depthDisposeCallback=ut}y.__boundDepthTexture=pt}if(I.depthTexture&&!y.__autoAllocateDepthBuffer)if(Y)for(let pt=0;pt<6;pt++)rt(y.__webglFramebuffer[pt],I,pt);else I.texture.mipmaps.length>0?rt(y.__webglFramebuffer[0],I,0):rt(y.__webglFramebuffer,I,0);else if(Y){y.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[pt]),y.__webglDepthbuffer[pt]===void 0)y.__webglDepthbuffer[pt]=n.createRenderbuffer(),Z(y.__webglDepthbuffer[pt],I,!1);else{let ut=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,_t)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Z(y.__webglDepthbuffer,I,!1);else{let ut=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(I,y,Y){let pt=i.get(I);y!==void 0&&H(pt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Tt(I)}function Pt(I){let y=I.texture,Y=i.get(I),pt=i.get(y);I.addEventListener("dispose",F),E(I);let ut=I.textures,_t=I.isWebGLCubeRenderTarget===!0,ht=ut.length>1;if(ht||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=y.version,o.memory.textures++),_t){Y.__webglFramebuffer=[];for(let it=0;it<6;it++)if(y.mipmaps.length>0){Y.__webglFramebuffer[it]=[];for(let ot=0;ot<y.mipmaps.length;ot++)Y.__webglFramebuffer[it][ot]=n.createFramebuffer()}else Y.__webglFramebuffer[it]=n.createFramebuffer()}else{if(y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let it=0;it<y.mipmaps.length;it++)Y.__webglFramebuffer[it]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ht)for(let it=0,ot=ut.length;it<ot;it++){let wt=i.get(ut[it]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&bt(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let it=0;it<ut.length;it++){let ot=ut[it];Y.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[it]);let wt=r.convert(ot.format,ot.colorSpace),B=r.convert(ot.type),at=C(ot.internalFormat,wt,B,ot.normalized,ot.colorSpace,I.isXRRenderTarget===!0),st=te(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,at,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,Y.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Z(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,y);for(let it=0;it<6;it++)if(y.mipmaps.length>0)for(let ot=0;ot<y.mipmaps.length;ot++)H(Y.__webglFramebuffer[it][ot],I,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,ot);else H(Y.__webglFramebuffer[it],I,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);R(y)?w(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let it=0,ot=ut.length;it<ot;it++){let wt=ut[it],B=i.get(wt),at=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(at=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,B.__webglTexture),Qt(at,wt),H(Y.__webglFramebuffer,I,wt,n.COLOR_ATTACHMENT0+it,at,0),R(wt)&&w(at)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(it=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,pt.__webglTexture),Qt(it,y),y.mipmaps.length>0)for(let ot=0;ot<y.mipmaps.length;ot++)H(Y.__webglFramebuffer[ot],I,y,n.COLOR_ATTACHMENT0,it,ot);else H(Y.__webglFramebuffer,I,y,n.COLOR_ATTACHMENT0,it,0);R(y)?w(it):y.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Tt(I)}function U(I){let y=I.textures;for(let Y=0,pt=y.length;Y<pt;Y++){let ut=y[Y];if(R(ut)&&ut.mipmapsAutoUpdate===!0){let _t=P(I),ht=i.get(ut).__webglTexture;e.bindTexture(_t,ht),w(_t),e.unbindTexture()}}}let fe=[];function Jt(I){if(I.samples>0){if(bt(I)===!1){let y=I.textures,Y=I.width,pt=I.height,ut=n.COLOR_BUFFER_BIT,_t=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(I),it=y.length>1;if(it)for(let wt=0;wt<y.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let wt=0;wt<y.length;wt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[wt]);let B=i.get(y[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,Y,pt,0,0,Y,pt,ut,n.NEAREST),l===!0&&(fe.length=0,fe.push(n.COLOR_ATTACHMENT0+wt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&fe.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let wt=0;wt<y.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,ht.__webglColorRenderbuffer[wt]);let B=i.get(y[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,B,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let y=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function te(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let y=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Re(I){let y=o.render.frame;h.get(I)!==y&&(h.set(I,y),I.update())}function Yt(I,y){let Y=I.colorSpace,pt=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Br&&Y!==Ii&&(ye.getTransfer(Y)===Te?(pt!==Yn||ut!==wn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",Y)),y}function jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=tt,this.getTextureUnits=ct,this.setTextureUnits=vt,this.setTexture2D=Et,this.setTexture2DArray=Rt,this.setTexture3D=Gt,this.setTextureCube=At,this.rebindTextures=qt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=H,this.useMultisampledRTT=bt,this.dispose=O}function qv(n,t){function e(i,s=Ii){let r,o=ye.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Th)return n.BYTE;if(i===Eh)return n.SHORT;if(i===ar)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===Ch)return n.ALPHA;if(i===Ih)return n.RGB;if(i===Yn)return n.RGBA;if(i===Ti)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===ml)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===ji)return n.RG;if(i===_l)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===So||i===Mo||i===bo||i===wo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===yl||i===Sl||i===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===wl||i===Tl||i===El||i===Al||i===To||i===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bl||i===wl)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===El)return r.COMPRESSED_R11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===To)return r.COMPRESSED_RG11_EAC;if(i===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Gl||i===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===Wl||i===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hl)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===ql||i===Eo||i===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ai({vertexShader:Yv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends si{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,S=typeof XRWebGLBinding<"u",p=new eu,_={},b=e.getContextAttributes(),R=null,w=null,P=[],C=[],m=new Nt,x=null,E=null,T=new dn;T.viewport=new Oe;let A=new dn;A.viewport=new Oe;let F=[T,A],V=new ol,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let Et=P[nt];return Et===void 0&&(Et=new Ks,P[nt]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(nt){let Et=P[nt];return Et===void 0&&(Et=new Ks,P[nt]=Et),Et.getGripSpace()},this.getHand=function(nt){let Et=P[nt];return Et===void 0&&(Et=new Ks,P[nt]=Et),Et.getHandSpace()};function k(nt){let Et=C.indexOf(nt.inputSource);if(Et===-1)return;let Rt=P[Et];Rt!==void 0&&(Rt.update(nt.inputSource,nt.frame,c||o),Rt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function D(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",q);for(let nt=0;nt<P.length;nt++){let Et=C[nt];Et!==null&&(C[nt]=null,P[nt].disconnect(Et))}N=null,O=null,p.reset();for(let nt in _)delete _[nt];if(t.setRenderTarget(R),d=null,f=null,u=null,s=null,w=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(m.width,m.height,!1),E!==null){let nt=E.camera;nt.fov=E.fov,nt.zoom=E.zoom,nt.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",D),s.addEventListener("inputsourceschange",q),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Gt=null,At=null;b.depth&&(At=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=b.stencil?Ci:Ti,Gt=b.stencil?xs:$n);let $t={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer($t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Pn(f.textureWidth,f.textureHeight,{format:Yn,type:wn,depthTexture:new Ai(f.textureWidth,f.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Pn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(nt){for(let Et=0;Et<nt.removed.length;Et++){let Rt=nt.removed[Et],Gt=C.indexOf(Rt);Gt>=0&&(C[Gt]=null,P[Gt].disconnect(Rt))}for(let Et=0;Et<nt.added.length;Et++){let Rt=nt.added[Et],Gt=C.indexOf(Rt);if(Gt===-1){for(let $t=0;$t<P.length;$t++)if($t>=C.length){C.push(Rt),Gt=$t;break}else if(C[$t]===null){C[$t]=Rt,Gt=$t;break}if(Gt===-1)break}let At=P[Gt];At&&At.connect(Rt)}}function X(nt,Et){Et===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(Et.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let Et=nt.near,Rt=nt.far;p.texture!==null&&(p.depthNear>0&&(Et=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),V.near=A.near=T.near=Et,V.far=A.far=T.far=Rt,(N!==V.near||O!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,O=V.far),V.layers.mask=nt.layers.mask|6,T.layers.mask=V.layers.mask&-5,A.layers.mask=V.layers.mask&-3;let Gt=nt.parent,At=V.cameras;X(V,Gt);for(let $t=0;$t<At.length;$t++)X(At[$t],Gt);V.projectionMatrix.copy(T.projectionMatrix),V.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&nt.isPerspectiveCamera&&(E={camera:nt,fov:nt.fov,zoom:nt.zoom}),tt(nt,V,Gt)};function tt(nt,Et,Rt){Rt===null?nt.matrix.copy(Et.matrixWorld):(nt.matrix.copy(Rt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(Et.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(Et.projectionMatrix),nt.projectionMatrixInverse.copy(Et.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Fa*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(nt){return _[nt]};let ct=null;function vt(nt,Et){if(h=Et.getViewerPose(c||o),g=Et,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let Gt=!1;Rt.length!==V.cameras.length&&(V.cameras.length=0,Gt=!0);for(let kt=0;kt<Rt.length;kt++){let Qt=Rt[kt],se=null;if(d!==null)se=d.getViewport(Qt);else{let yt=u.getViewSubImage(f,Qt);se=yt.viewport,kt===0&&(t.setRenderTargetTextures(w,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(w))}let ft=F[kt];ft===void 0&&(ft=new dn,ft.layers.enable(kt),ft.viewport=new Oe,F[kt]=ft),ft.matrix.fromArray(Qt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Qt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(se.x,se.y,se.width,se.height),kt===0&&(V.matrix.copy(ft.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Gt===!0&&V.cameras.push(ft)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=i.getBinding();let kt=u.getDepthInformation(Rt[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(At&&At.includes("camera-access")&&S){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<Rt.length;kt++){let Qt=Rt[kt].camera;if(Qt){let se=_[Qt];se||(se=new Jr,_[Qt]=se);let ft=u.getCameraImage(Qt);se.sourceTexture=ft}}}}for(let Rt=0;Rt<P.length;Rt++){let Gt=C[Rt],At=P[Rt];Gt!==null&&At!==void 0&&At.update(Gt,Et,c||o)}ct&&ct(nt,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),g=null}let It=new Bd;It.setAnimationLoop(vt),this.setAnimationLoop=function(nt){ct=nt},this.dispose=function(){}}},Jv=new Ee,Yd=new ae;Yd.set(-1,0,0,0,1,0,0,0,1);function Kv(n,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function i(p,_){_.color.getRGB(p.fogColor.value,Bh(n)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,b,R,w){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),u(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),f(p,_),_.isMeshPhysicalMaterial&&d(p,_,w)):_.isMeshMatcapMaterial?(r(p,_),g(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),S(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,b,R):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===sn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===sn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let b=t.get(_),R=b.envMap,w=b.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Yd),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,b,R){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*b,p.scale.value=R*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function u(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function f(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function d(p,_,b){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===sn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,_){_.matcap&&(p.matcap.value=_.matcap)}function S(p,_){let b=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jv(n,t,e,i){let s={},r={};function o(b,R){let w=R.program;i.uniformBlockBinding(b,w,s[b.id])}function a(b,R){let w=s[b.id];w===void 0&&(g(b),w=l(b),s[b.id]=w,b.addEventListener("dispose",p));let P=R.program;i.updateUBOMapping(b,P);let C=t.render.frame;r[b.id]!==C&&(c(b),r[b.id]=C)}function l(b){let R=n.createBuffer(),w=b.__size,P=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,w,P),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(b){let R=s[b.id],w=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let C=0,m=w.length;C<m;C++){let x=w[C];if(Array.isArray(x))for(let E=0,T=x.length;E<T;E++)h(x[E],C,E,P);else h(x,C,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,R,w,P){if(f(b,R,w,P)===!0){let C=b.__offset,m=b.value;if(Array.isArray(m)){let x=0;for(let E=0;E<m.length;E++){let T=m[E],A=S(T,!0);u(T,b.__data,x),x+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,b.__data)}}function u(b,R,w){typeof b=="number"||typeof b=="boolean"?R[w]=b:b.isMatrix3?(R[w]=b.elements[0],R[w+1]=b.elements[1],R[w+2]=b.elements[2],R[w+3]=0,R[w+4]=b.elements[3],R[w+5]=b.elements[4],R[w+6]=b.elements[5],R[w+7]=0,R[w+8]=b.elements[6],R[w+9]=b.elements[7],R[w+10]=b.elements[8],R[w+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-w),w):b.toArray(R,w)}function f(b,R,w,P){let C=b.value,m=R+"_"+w;if(Array.isArray(C)){P[m]===void 0&&(P[m]=[]);let x=P[m],E=!1;for(let T=0;T<C.length;T++)d(C[T],x,T)===!0&&(E=!0);return E}return d(C,P,m)}function d(b,R,w){if(R[w]===void 0)return typeof b=="number"||typeof b=="boolean"?R[w]=b:ArrayBuffer.isView(b)?R[w]=b.slice():R[w]=b.clone(),!0;{let P=R[w];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return R[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function g(b){let R=b.uniforms,w=0,P=16;for(let m=0,x=R.length;m<x;m++){let E=Array.isArray(R[m])?R[m]:[R[m]];for(let T=0,A=E.length;T<A;T++){let F=E[T],V=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(R[m])||Array.isArray(F.value),O=w;for(let D=0,q=V.length;D<q;D++){let X=V[D],tt=S(X,N),ct=w%P,vt=ct%tt.boundary,It=ct+vt;w+=vt,It!==0&&P-It<tt.storage&&(w+=P-It),D===0&&(O=w),w+=tt.storage}let k=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new k((w-O)/Float32Array.BYTES_PER_ELEMENT),F.__offset=O}}let C=w%P;return C>0&&(w+=P-C),b.__size=w,b.__cache={},this}function S(b,R){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(b){let R=b.target;R.removeEventListener("dispose",p),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function _(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:_}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function ty(){return hi===null&&(hi=new Xr(Qv,16,16,ji,qn),hi.name="DFG_LUT",hi.minFilter=vn,hi.magFilter=vn,hi.wrapS=ii,hi.wrapT=ii,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Kl=class{constructor(t={}){let{canvas:e=sd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=wn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let S=d,p=new Set([xl,_l,gl]),_=new Set([wn,$n,ar,xs,dl,pl]),b=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},P=null,C=null,m=[],x=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,F=null,V=null,N=null,O=null;this._outputColorSpace=xn;let k=0,D=0,q=null,X=-1,tt=null,ct=new Oe,vt=new Oe,It=null,nt=new ue(0),Et=0,Rt=e.width,Gt=e.height,At=1,$t=null,_e=null,kt=new Oe(0,0,Rt,Gt),Qt=new Oe(0,0,Rt,Gt),se=!1,ft=new $i,yt=new za,St=!1,j=!1,H=new Ee,Z=new $,rt=new Oe,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Pt(){return q===null?At:1}let U=i;function fe(M,G){return e.getContext(M,G)}let Jt,te,bt,Re,Yt,jt,I,y,Y,pt,ut,_t,ht,it,ot,wt,B,at,st,Mt,xt,mt,Ct;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",W,!1),e.addEventListener("webglcontextcreationerror",v,!1),U===null){let G="webgl2";if(U=fe(G,M),U===null)throw fe(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(M){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",v,!1),ie("WebGLRenderer: "+M.message),M}function re(){Jt=new ux(U),Jt.init(),xt=new qv(U,Jt),te=new tx(U,Jt,t,xt),bt=new Xv(U,Jt),te.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),V=U.createFramebuffer(),N=U.createFramebuffer(),O=U.createFramebuffer(),Re=new px(U),Yt=new Pv,jt=new $v(U,Jt,bt,Yt,te,xt,Re),I=new hx(T),y=new g0(U),mt=new j_(U,y),Y=new fx(U,y,Re,mt),pt=new gx(U,Y,y,mt,Re),at=new mx(U,te,jt),ot=new ex(Yt),ut=new Iv(T,I,Jt,te,mt,ot),_t=new Kv(T,Yt),ht=new Dv,it=new kv(Jt),B=new K_(T,I,bt,pt,g,l),wt=new Wv(T,pt,te),Ct=new jv(U,Re,te,bt),st=new Q_(U,Jt,Re),Mt=new dx(U,Jt,Re),Re.programs=ut.programs,T.capabilities=te,T.extensions=Jt,T.properties=Yt,T.renderLists=ht,T.shadowMap=wt,T.state=bt,T.info=Re}S!==wn&&(E=new xx(S,e.width,e.height,a,s,r));let dt=new nu(T,U);this.xr=dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=Jt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Jt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(M){M!==void 0&&(At=M,this.setSize(Rt,Gt,!1))},this.getSize=function(M){return M.set(Rt,Gt)},this.setSize=function(M,G,et=!0){if(dt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=M,Gt=G,e.width=Math.floor(M*At),e.height=Math.floor(G*At),et===!0&&(e.style.width=M+"px",e.style.height=G+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,M,G)},this.getDrawingBufferSize=function(M){return M.set(Rt*At,Gt*At).floor()},this.setDrawingBufferSize=function(M,G,et){Rt=M,Gt=G,At=et,e.width=Math.floor(M*et),e.height=Math.floor(G*et),this.setViewport(0,0,M,G)},this.setEffects=function(M){if(S===wn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let G=0;G<M.length;G++)if(M[G].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ct)},this.getViewport=function(M){return M.copy(kt)},this.setViewport=function(M,G,et,J){M.isVector4?kt.set(M.x,M.y,M.z,M.w):kt.set(M,G,et,J),bt.viewport(ct.copy(kt).multiplyScalar(Pt()).round())},this.getScissor=function(M){return M.copy(Qt)},this.setScissor=function(M,G,et,J){M.isVector4?Qt.set(M.x,M.y,M.z,M.w):Qt.set(M,G,et,J),bt.scissor(vt.copy(Qt).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(M){bt.setScissorTest(se=M)},this.setOpaqueSort=function(M){$t=M},this.setTransparentSort=function(M){_e=M},this.getClearColor=function(M){return M.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(M=!0,G=!0,et=!0){let J=0;if(M){let K=!1;if(q!==null){let Dt=q.texture.format;K=p.has(Dt)}if(K){let Dt=q.texture.type,zt=_.has(Dt),Lt=B.getClearColor(),Ft=B.getClearAlpha(),Zt=Lt.r,ce=Lt.g,xe=Lt.b;zt?(b[0]=Zt,b[1]=ce,b[2]=xe,b[3]=Ft,U.clearBufferuiv(U.COLOR,0,b)):(R[0]=Zt,R[1]=ce,R[2]=xe,R[3]=Ft,U.clearBufferiv(U.COLOR,0,R))}else J|=U.COLOR_BUFFER_BIT}G&&(J|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",v,!1),B.dispose(),ht.dispose(),it.dispose(),jt.dispose(),Yt.dispose(),I.dispose(),pt.dispose(),Y.dispose(),mt.dispose(),Ct.dispose(),ut.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Wt),dt.removeEventListener("sessionend",Me),Ne.stop()};function Xt(M){M.preventDefault(),Uh("WebGLRenderer: Context Lost."),A=!0}function W(){Uh("WebGLRenderer: Context Restored."),A=!1;let M=Re.autoReset,G=wt.enabled,et=wt.autoUpdate,J=wt.needsUpdate,K=wt.type;re(),Re.autoReset=M,wt.enabled=G,wt.autoUpdate=et,wt.needsUpdate=J,wt.type=K}function v(M){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function L(M){let G=M.target;G.removeEventListener("dispose",L),z(G)}function z(M){Q(M),Yt.remove(M)}function Q(M){let G=Yt.get(M).programs;G!==void 0&&(G.forEach(function(et){ut.releaseProgram(et)}),M.isShaderMaterial&&ut.releaseShaderCache(M))}this.renderBufferDirect=function(M,G,et,J,K,Dt){G===null&&(G=Tt);let zt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Lt=Lp(M,G,et,J,K);bt.setMaterial(J,zt);let Ft=et.index,Zt=1;if(J.wireframe===!0){if(Ft=Y.getWireframeAttribute(et),Ft===void 0)return;Zt=2}let ce=et.drawRange,xe=et.attributes.position,Vt=ce.start*Zt,ve=(ce.start+ce.count)*Zt;Dt!==null&&(Vt=Math.max(Vt,Dt.start*Zt),ve=Math.min(ve,(Dt.start+Dt.count)*Zt)),Ft!==null?(Vt=Math.max(Vt,0),ve=Math.min(ve,Ft.count)):xe!=null&&(Vt=Math.max(Vt,0),ve=Math.min(ve,xe.count));let $e=ve-Vt;if($e<0||$e===1/0)return;mt.setup(K,J,Lt,et,Ft);let Pe,Ce=st;if(Ft!==null&&(Pe=y.get(Ft),Ce=Mt,Ce.setIndex(Pe)),K.isMesh)J.wireframe===!0?(bt.setLineWidth(J.wireframeLinewidth*Pt()),Ce.setMode(U.LINES)):Ce.setMode(U.TRIANGLES);else if(K.isLine){let ln=J.linewidth;ln===void 0&&(ln=1),bt.setLineWidth(ln*Pt()),K.isLineSegments?Ce.setMode(U.LINES):K.isLineLoop?Ce.setMode(U.LINE_LOOP):Ce.setMode(U.LINE_STRIP)}else K.isPoints?Ce.setMode(U.POINTS):K.isSprite&&Ce.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let ln=K._multiDrawStarts,Ht=K._multiDrawCounts,_n=K._multiDrawCount,be=Ft?y.get(Ft).bytesPerElement:1,os=Yt.get(J).currentProgram.getUniforms();for(let cn=0;cn<_n;cn++)os.setValue(U,"_gl_DrawID",cn),Ce.render(ln[cn]/be,Ht[cn])}else if(K.isInstancedMesh)Ce.renderInstances(Vt,$e,K.count);else if(et.isInstancedBufferGeometry){let ln=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ht=Math.min(et.instanceCount,ln);Ce.renderInstances(Vt,$e,Ht)}else Ce.render(Vt,$e)};function gt(M,G,et,J){F!==null&&M.isNodeMaterial&&F.setObject(J,M),St===!0&&ot.setState(M,et,!1),M.transparent===!0&&M.side===li&&M.forceSinglePass===!1?(M.side=sn,M.needsUpdate=!0,br(M,G,J),M.side=Ki,M.needsUpdate=!0,br(M,G,J),M.side=li):br(M,G,J)}this.compile=function(M,G,et=null){et===null&&(et=M),F!==null&&F.renderStart(M,G,et),C=it.get(et),C.init(G),x.push(C),et.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(C.pushLight(K),K.castShadow&&C.pushShadow(K))}),M!==et&&M.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(C.pushLight(K),K.castShadow&&C.pushShadow(K))}),C.setupLights(),F!==null&&F.updateLights(C.state.lightsArray),j=this.localClippingEnabled,St=ot.init(this.clippingPlanes,j),St===!0&&ot.setGlobalState(this.clippingPlanes,G),F!==null&&wt.render(C.state.shadowsArray,et,G);let J=new Set;return M.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Dt=K.material;if(Dt)if(Array.isArray(Dt))for(let zt=0;zt<Dt.length;zt++){let Lt=Dt[zt];gt(Lt,et,G,K),J.add(Lt)}else gt(Dt,et,G,K),J.add(Dt)}),C=x.pop(),F!==null&&F.renderEnd(),J},this.compileAsync=function(M,G,et=null){let J=this.compile(M,G,et);return new Promise(K=>{function Dt(){if(J.forEach(function(zt){let Ft=Yt.get(zt).currentProgram;(Ft===void 0||Ft.isReady())&&J.delete(zt)}),J.size===0){K(M);return}setTimeout(Dt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Ot=null;function ne(M){Ot&&Ot(M)}function Wt(){Ne.stop()}function Me(){Ne.start()}let Ne=new Bd;Ne.setAnimationLoop(ne),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(M){Ot=M,dt.setAnimationLoop(M),M===null?Ne.stop():Ne.start()},dt.addEventListener("sessionstart",Wt),dt.addEventListener("sessionend",Me),this.render=function(M,G){if(G!==void 0&&G.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;F!==null&&F.renderStart(M,G);let et=dt.enabled===!0&&dt.isPresenting===!0,J=E!==null&&(q===null||et)&&E.begin(T,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(G),G=dt.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,G,q),C=it.get(M,x.length),C.init(G),C.state.textureUnits=jt.getTextureUnits(),x.push(C),H.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?yt.setFromArrayCamera(G):ft.setFromProjectionMatrix(H,Fn,G.reversedDepth),j=this.localClippingEnabled,St=ot.init(this.clippingPlanes,j),P=ht.get(M,m.length),P.init(),m.push(P),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let zt=T.xr.getDepthSensingMesh();zt!==null&&Ue(zt,G,-1/0,T.sortObjects)}Ue(M,G,0,T.sortObjects),P.finish(),F!==null&&F.updateLights(C.state.lightsArray),T.sortObjects===!0&&P.sort($t,_e),qt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,qt&&B.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),St===!0&&ot.beginShadows();let K=C.state.shadowsArray;if(wt.render(K,M,G),St===!0&&ot.endShadows(),(J&&E.hasRenderPass())===!1){let zt=P.opaque,Lt=P.transmissive;if(C.setupLights(),G.isArrayCamera){let Ft=G.cameras;if(Lt.length>0)for(let Zt=0,ce=Ft.length;Zt<ce;Zt++){let xe=Ft[Zt];He(zt,Lt,M,xe)}qt&&B.render(M);for(let Zt=0,ce=Ft.length;Zt<ce;Zt++){let xe=Ft[Zt];Le(P,M,xe,xe.viewport)}}else Lt.length>0&&He(zt,Lt,M,G),qt&&B.render(M),Le(P,M,G)}q!==null&&D===0&&(jt.updateMultisampleRenderTarget(q),jt.updateRenderTargetMipmap(q)),J&&E.end(T),M.isScene===!0&&M.onAfterRender(T,M,G),mt.resetDefaultState(),X=-1,tt=null,x.pop(),x.length>0?(C=x[x.length-1],jt.setTextureUnits(C.state.textureUnits),St===!0&&ot.setGlobalState(T.clippingPlanes,C.state.camera)):C=null,m.pop(),m.length>0?P=m[m.length-1]:P=null,F!==null&&F.renderEnd()};function Ue(M,G,et,J){if(M.visible===!1)return;if(M.layers.test(G.layers)){if(M.isGroup)et=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(G);else if(M.isLight)C.pushLight(M),M.castShadow&&C.pushShadow(M);else if(M.isSprite){let zt=G.isArrayCamera?yt:ft;if(!M.frustumCulled||M.intersectsFrustum(zt)){J&&rt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(H);let Lt=pt.update(M),Ft=M.material;Ft.visible&&P.push(M,Lt,Ft,et,rt.z,null,G)}}else if(M.isMesh||M.isLine||M.isPoints){let zt=G.isArrayCamera?yt:ft;if(!M.frustumCulled||M.intersectsFrustum(zt)){let Lt=pt.update(M),Ft=M.material;if(J&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),rt.copy(M.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),rt.copy(Lt.boundingSphere.center)),rt.applyMatrix4(M.matrixWorld).applyMatrix4(H)),Array.isArray(Ft)){let Zt=Lt.groups;for(let ce=0,xe=Zt.length;ce<xe;ce++){let Vt=Zt[ce],ve=Ft[Vt.materialIndex];ve&&ve.visible&&P.push(M,Lt,ve,et,rt.z,Vt,G)}}else Ft.visible&&P.push(M,Lt,Ft,et,rt.z,null,G)}}}let Dt=M.children;for(let zt=0,Lt=Dt.length;zt<Lt;zt++)Ue(Dt[zt],G,et,J)}function Le(M,G,et,J){let{opaque:K,transmissive:Dt,transparent:zt}=M;C.setupLightsView(et),St===!0&&ot.setGlobalState(T.clippingPlanes,et),J&&bt.viewport(ct.copy(J)),K.length>0&&an(K,G,et),Dt.length>0&&an(Dt,G,et),zt.length>0&&an(zt,G,et),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function He(M,G,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[J.id]===void 0){let Vt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[J.id]=new Pn(1,1,{generateMipmaps:!0,type:Vt?qn:wn,minFilter:Ri,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Dt=C.state.transmissionRenderTarget[J.id],zt=J.viewport||ct;Dt.setSize(zt.z*T.transmissionResolutionScale,zt.w*T.transmissionResolutionScale);let Lt=T.getRenderTarget(),Ft=T.getActiveCubeFace(),Zt=T.getActiveMipmapLevel();T.setRenderTarget(Dt),T.getClearColor(nt),Et=T.getClearAlpha(),Et<1&&T.setClearColor(16777215,.5),T.clear(),qt&&B.render(et);let ce=T.toneMapping;T.toneMapping=ci;let xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),C.setupLightsView(J),St===!0&&ot.setGlobalState(T.clippingPlanes,J),an(M,et,J),jt.updateMultisampleRenderTarget(Dt),jt.updateRenderTargetMipmap(Dt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ve=0,$e=G.length;ve<$e;ve++){let Pe=G[ve],{object:Ce,geometry:ln,material:Ht,group:_n}=Pe;if(Ht.side===li&&Ce.layers.test(J.layers)){let be=Ht.side;Ht.side=sn,Ht.needsUpdate=!0,Mr(Ce,et,J,ln,Ht,_n),Ht.side=be,Ht.needsUpdate=!0,Vt=!0}}Vt===!0&&(jt.updateMultisampleRenderTarget(Dt),jt.updateRenderTargetMipmap(Dt))}T.setRenderTarget(Lt,Ft,Zt),T.setClearColor(nt,Et),xe!==void 0&&(J.viewport=xe),T.toneMapping=ce}function an(M,G,et){let J=G.isScene===!0?G.overrideMaterial:null;for(let K=0,Dt=M.length;K<Dt;K++){let zt=M[K],{object:Lt,geometry:Ft,group:Zt}=zt,ce=zt.material;ce.allowOverride===!0&&J!==null&&(ce=J),Lt.layers.test(et.layers)&&Mr(Lt,G,et,Ft,ce,Zt)}}function Mr(M,G,et,J,K,Dt){F!==null&&K.isNodeMaterial&&F.setObject(M,K),M.onBeforeRender(T,G,et,J,K,Dt),M.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),K.onBeforeRender(T,G,et,J,M,Dt),K.transparent===!0&&K.side===li&&K.forceSinglePass===!1?(K.side=sn,K.needsUpdate=!0,T.renderBufferDirect(et,G,J,K,M,Dt),K.side=Ki,K.needsUpdate=!0,T.renderBufferDirect(et,G,J,K,M,Dt),K.side=li):T.renderBufferDirect(et,G,J,K,M,Dt),M.onAfterRender(T,G,et,J,K,Dt)}function zn(M){let G=0;for(let et of M)et.texture!==null&&G++;return G}function br(M,G,et){G.isScene!==!0&&(G=Tt);let J=Yt.get(M),K=C.state.lights,Dt=C.state.shadowsArray,zt=K.state.version,Lt=ut.getParameters(M,K.state,Dt,G,et,C.state.lightProbeGridArray),Ft=ut.getProgramCacheKey(Lt),Zt=J.programs;J.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;let ce=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;J.envMap=I.get(M.envMap||J.environment,ce),J.envMapRotation=J.environment!==null&&M.envMap===null?G.environmentRotation:M.envMapRotation,Zt===void 0&&(M.addEventListener("dispose",L),Zt=new Map,J.programs=Zt,J.programVariants=new Map);let xe=Zt.get(Ft);if(xe!==void 0){if(J.currentProgram===xe&&J.lightsStateVersion===zt)return Iu(M,Lt),xe}else Lt.uniforms=ut.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,et,Lt),M.onBeforeCompile(Lt,T),xe=ut.acquireProgram(Lt,Ft),Zt.set(Ft,xe),J.uniforms=Lt.uniforms;let Vt=J.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Vt.clippingPlanes=ot.uniform),Iu(M,Lt),J.needsLights=Np(M),J.lightsStateVersion=zt,J.needsLights&&(Vt.ambientLightColor.value=K.state.ambient,Vt.lightProbe.value=K.state.probe,Vt.sunLights.value=K.state.sun,Vt.sunLightShadows.value=K.state.sunShadow,Vt.directionalLights.value=K.state.directional,Vt.directionalLightShadows.value=K.state.directionalShadow,Vt.spotLights.value=K.state.spot,Vt.spotLightShadows.value=K.state.spotShadow,Vt.rectAreaLights.value=K.state.rectArea,Vt.ltc_1.value=K.state.rectAreaLTC1,Vt.ltc_2.value=K.state.rectAreaLTC2,Vt.pointLights.value=K.state.point,Vt.pointLightShadows.value=K.state.pointShadow,Vt.hemisphereLights.value=K.state.hemi,Vt.sunShadowMatrix.value=K.state.sunShadowMatrix,Vt.sunShadowCascade.value=K.state.sunShadowCascade,Vt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Vt.spotLightMatrix.value=K.state.spotLightMatrix,Vt.spotLightMap.value=K.state.spotLightMap,Vt.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=zn(C.state.lightProbeGridArray),J.currentProgram=xe,J.uniformsList=null,xe}function Pp(M,G,et,J,K){let Dt=Yt.get(M),zt=Dt.currentProgram.id+","+J+","+K,Lt=Dt.programVariants.get(zt);return Lt===void 0?(Lt=br(M,G,et),Dt.programVariants.set(zt,Lt)):(Dt.currentProgram=Lt,Dt.uniformsList=null,Dt.outputColorSpace=J,Dt.toneMapping=K),Lt}function Cu(M){if(M.uniformsList===null){let G=M.currentProgram.getUniforms();M.uniformsList=cr.seqWithValue(G.seq,M.uniforms)}return M.uniformsList}function Iu(M,G){let et=Yt.get(M);et.outputColorSpace=G.outputColorSpace,et.batching=G.batching,et.batchingColor=G.batchingColor,et.instancing=G.instancing,et.instancingColor=G.instancingColor,et.instancingMorph=G.instancingMorph,et.skinning=G.skinning,et.morphTargets=G.morphTargets,et.morphNormals=G.morphNormals,et.morphColors=G.morphColors,et.morphTargetsCount=G.morphTargetsCount,et.numClippingPlanes=G.numClippingPlanes,et.numIntersection=G.numClipIntersection,et.vertexAlphas=G.vertexAlphas,et.vertexTangents=G.vertexTangents,et.toneMapping=G.toneMapping}function Lp(M,G,et,J,K){G.isScene!==!0&&(G=Tt),jt.resetTextureUnits();let Dt=G.fog,zt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,Lt=q===null?T.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ye.workingColorSpace,Ft=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Zt=I.get(J.envMap||zt,Ft),ce=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,xe=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Vt=!!et.morphAttributes.position,ve=!!et.morphAttributes.normal,$e=!!et.morphAttributes.color,Pe=ci;J.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Pe=T.toneMapping);let Ce=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ln=Ce!==void 0?Ce.length:0,Ht=Yt.get(J),_n=C.state.lights;if(St===!0&&(j===!0||M!==tt)){let Be=M===tt&&J.id===X;ot.setState(J,M,Be)}let be=!1,os=!1;J.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==_n.state.version||K.isBatchedMesh&&Ht.batching===!1||!K.isBatchedMesh&&Ht.batching===!0||K.isBatchedMesh&&Ht.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ht.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ht.instancing===!1||!K.isInstancedMesh&&Ht.instancing===!0||K.isSkinnedMesh&&Ht.skinning===!1||!K.isSkinnedMesh&&Ht.skinning===!0||K.isInstancedMesh&&Ht.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ht.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ht.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ht.instancingMorph===!1&&K.morphTexture!==null||Ht.envMap!==Zt||J.fog===!0&&Ht.fog!==Dt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ot.numPlanes||Ht.numIntersection!==ot.numIntersection)||Ht.vertexAlphas!==ce||Ht.vertexTangents!==xe||Ht.morphTargets!==Vt||Ht.morphNormals!==ve||Ht.morphColors!==$e||Ht.morphTargetsCount!==ln||Ht.numLightProbeGrids!==zn(C.state.lightProbeGridArray)?be=!0:(Ht.outputColorSpace!==Lt||Ht.toneMapping!==Pe)&&(os=!0):(be=!0,Ht.__version=J.version);let cn=Ht.currentProgram;(be===!0||os===!0)&&(cn=os===!0?Pp(J,G,K,Lt,Pe):br(J,G,K),F&&J.isNodeMaterial&&F.onUpdateProgram(J,cn,Ht));let Yo=!1,Ni=!1,as=!1,Se=cn.getUniforms(),en=Ht.uniforms;if(bt.useProgram(cn.program)&&(Yo=!0,Ni=!0,as=!0),J.id!==X&&(X=J.id,Ni=!0),Yo||tt!==M){bt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Se.setValue(U,"projectionMatrix",M.projectionMatrix),Se.setValue(U,"viewMatrix",M.matrixWorldInverse);let je=Se.map.cameraPosition;je!==void 0&&je.setValue(U,Z.setFromMatrixPosition(M.matrixWorld)),te.logarithmicDepthBuffer&&Se.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,Ni=!0,as=!0)}if(Ht.needsLights&&(_n.state.sunShadowMap.length>0&&Se.setValue(U,"sunShadowMap",_n.state.sunShadowMap,jt),_n.state.directionalShadowMap.length>0&&Se.setValue(U,"directionalShadowMap",_n.state.directionalShadowMap,jt),_n.state.spotShadowMap.length>0&&Se.setValue(U,"spotShadowMap",_n.state.spotShadowMap,jt),_n.state.pointShadowMap.length>0&&Se.setValue(U,"pointShadowMap",_n.state.pointShadowMap,jt)),K.isSkinnedMesh){Se.setOptional(U,K,"bindMatrix"),Se.setOptional(U,K,"bindMatrixInverse");let Be=K.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Se.setValue(U,"boneTexture",Be.boneTexture,jt))}K.isBatchedMesh&&(Se.setOptional(U,K,"batchingTexture"),Se.setValue(U,"batchingTexture",K._matricesTexture,jt),Se.setOptional(U,K,"batchingIdTexture"),Se.setValue(U,"batchingIdTexture",K._indirectTexture,jt),Se.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Se.setValue(U,"batchingColorTexture",K._colorsTexture,jt));let Gn=et.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&at.update(K,et,cn),(Ni||Ht.receiveShadow!==K.receiveShadow)&&(Ht.receiveShadow=K.receiveShadow,Se.setValue(U,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(en.envMapIntensity.value=G.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=ty()),Ni){if(Se.setValue(U,"toneMappingExposure",T.toneMappingExposure),Ht.needsLights&&Dp(en,as),Dt&&J.fog===!0&&_t.refreshFogUniforms(en,Dt),_t.refreshMaterialUniforms(en,J,At,Gt,C.state.transmissionRenderTarget[M.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Be=w,je=0;for(let xi of C.state.lightProbeGridArray)xi.texture!==null&&(Be.textures[je]=xi.texture,Be.min[je]=xi.boundingBox.min,Be.max[je]=xi.boundingBox.max,Be.resolution[je]=xi.resolution,je++);for(let xi in Be)Be[xi].length=je;en.probesSH.value=Be.textures,en.probesMin.value=Be.min,en.probesMax.value=Be.max,en.probesResolution.value=Be.resolution}cr.upload(U,Cu(Ht),en,jt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(cr.upload(U,Cu(Ht),en,jt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(U,"center",K.center),Se.setValue(U,"modelViewMatrix",K.modelViewMatrix),Se.setValue(U,"normalMatrix",K.normalMatrix),Se.setValue(U,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Be=J.uniformsGroups;for(let je=0,xi=Be.length;je<xi;je++){let Lu=Be[je];Ct.update(Lu,cn),Ct.bind(Lu,cn)}}return cn}function Dp(M,G){M.ambientLightColor.needsUpdate=G,M.lightProbe.needsUpdate=G,M.sunLights.needsUpdate=G,M.sunLightShadows.needsUpdate=G,M.directionalLights.needsUpdate=G,M.directionalLightShadows.needsUpdate=G,M.pointLights.needsUpdate=G,M.pointLightShadows.needsUpdate=G,M.spotLights.needsUpdate=G,M.spotLightShadows.needsUpdate=G,M.rectAreaLights.needsUpdate=G,M.hemisphereLights.needsUpdate=G}function Np(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,G,et){let J=Yt.get(M);J.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Yt.get(M.texture).__webglTexture=G,Yt.get(M.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,G){let et=Yt.get(M);et.__webglFramebuffer=G,et.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(M,G=0,et=0){q=M,k=G,D=et;let J=null,K=!1,Dt=!1;if(M){let Lt=Yt.get(M);if(Lt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(U.FRAMEBUFFER,Lt.__webglFramebuffer),ct.copy(M.viewport),vt.copy(M.scissor),It=M.scissorTest,bt.viewport(ct),bt.scissor(vt),bt.setScissorTest(It),X=-1;return}else if(Lt.__webglFramebuffer===void 0)jt.setupRenderTarget(M);else if(Lt.__hasExternalTextures)jt.rebindTextures(M,Yt.get(M.texture).__webglTexture,Yt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ce=M.depthTexture;if(Lt.__boundDepthTexture!==ce){if(ce!==null&&Yt.has(ce)&&(M.width!==ce.image.width||M.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(M)}}let Ft=M.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Dt=!0);let Zt=Yt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Zt[G])?J=Zt[G][et]:J=Zt[G],K=!0):M.samples>0&&jt.useMultisampledRTT(M)===!1?J=Yt.get(M).__webglMultisampledFramebuffer:Array.isArray(Zt)?J=Zt[et]:J=Zt,ct.copy(M.viewport),vt.copy(M.scissor),It=M.scissorTest}else ct.copy(kt).multiplyScalar(At).floor(),vt.copy(Qt).multiplyScalar(At).floor(),It=se;if(et!==0&&(J=V),bt.bindFramebuffer(U.FRAMEBUFFER,J)&&bt.drawBuffers(M,J),bt.viewport(ct),bt.scissor(vt),bt.setScissorTest(It),K){let Lt=Yt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Lt.__webglTexture,et)}else if(Dt){let Lt=G;for(let Ft=0;Ft<M.textures.length;Ft++){let Zt=Yt.get(M.textures[Ft]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ft,Zt.__webglTexture,et,Lt)}}else if(M!==null&&et!==0){let Lt=Yt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Lt.__webglTexture,et)}X=-1};function Pu(M){let G=Yt.get(M);return(G.__readFormat!==M.format||G.__readType!==M.type)&&(G.__readFormat=M.format,G.__readType=M.type,G.__formatReadable=te.textureFormatReadable(M.format),G.__typeReadable=te.textureTypeReadable(M.type)),G}this.readRenderTargetPixels=function(M,G,et,J,K,Dt,zt,Lt=0){if(!(M&&M.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Yt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){bt.bindFramebuffer(U.FRAMEBUFFER,Ft);try{let Zt=M.textures[Lt],ce=Zt.format,xe=Zt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Lt);let Vt=Pu(Zt);if(Vt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=M.width-J&&et>=0&&et<=M.height-K&&U.readPixels(G,et,J,K,xt.convert(ce),xt.convert(xe),Dt)}finally{let Zt=q!==null?Yt.get(q).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(M,G,et,J,K,Dt,zt,Lt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Yt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(G>=0&&G<=M.width-J&&et>=0&&et<=M.height-K){bt.bindFramebuffer(U.FRAMEBUFFER,Ft);let Zt=M.textures[Lt],ce=Zt.format,xe=Zt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Lt);let Vt=Pu(Zt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.bufferData(U.PIXEL_PACK_BUFFER,Dt.byteLength,U.STREAM_READ),U.readPixels(G,et,J,K,xt.convert(ce),xt.convert(xe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let $e=q!==null?Yt.get(q).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,$e);let Pe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await od(U,Pe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ve),U.deleteSync(Pe),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,G=null,et=0){let J=Math.pow(2,-et),K=Math.floor(M.image.width*J),Dt=Math.floor(M.image.height*J),zt=G!==null?G.x:0,Lt=G!==null?G.y:0;jt.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,et,0,0,zt,Lt,K,Dt),bt.unbindTexture()},this.copyTextureToTexture=function(M,G,et=null,J=null,K=0,Dt=0){let zt,Lt,Ft,Zt,ce,xe,Vt,ve,$e,Pe=M.isCompressedTexture?M.mipmaps[Dt]:M.image;if(et!==null)zt=et.max.x-et.min.x,Lt=et.max.y-et.min.y,Ft=et.isBox3?et.max.z-et.min.z:1,Zt=et.min.x,ce=et.min.y,xe=et.isBox3?et.min.z:0;else{let Se=Math.pow(2,-K);zt=Math.floor(Pe.width*Se),Lt=Math.floor(Pe.height*Se),M.isDataArrayTexture?Ft=Pe.depth:M.isData3DTexture?Ft=Math.floor(Pe.depth*Se):Ft=1,Zt=0,ce=0,xe=0}J!==null?(Vt=J.x,ve=J.y,$e=J.z):(Vt=0,ve=0,$e=0);let Ce=xt.convert(G.format),ln=xt.convert(G.type),Ht;G.isData3DTexture?(jt.setTexture3D(G,0),Ht=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(jt.setTexture2DArray(G,0),Ht=U.TEXTURE_2D_ARRAY):(jt.setTexture2D(G,0),Ht=U.TEXTURE_2D),bt.activeTexture(U.TEXTURE0),bt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),bt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),bt.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let _n=bt.getParameter(U.UNPACK_ROW_LENGTH),be=bt.getParameter(U.UNPACK_IMAGE_HEIGHT),os=bt.getParameter(U.UNPACK_SKIP_PIXELS),cn=bt.getParameter(U.UNPACK_SKIP_ROWS),Yo=bt.getParameter(U.UNPACK_SKIP_IMAGES);bt.pixelStorei(U.UNPACK_ROW_LENGTH,Pe.width),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pe.height),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),bt.pixelStorei(U.UNPACK_SKIP_ROWS,ce),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);let Ni=M.isDataArrayTexture||M.isData3DTexture,as=G.isDataArrayTexture||G.isData3DTexture;if(M.isDepthTexture){let Se=Yt.get(M),en=Yt.get(G),Gn=Yt.get(Se.__renderTarget),Be=Yt.get(en.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Gn.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let je=0;je<Ft;je++)Ni&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.get(M).__webglTexture,K,xe+je),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.get(G).__webglTexture,Dt,$e+je)),U.blitFramebuffer(Zt,ce,Zt+zt,ce+Lt,Vt,ve,Vt+zt,ve+Lt,U.DEPTH_BUFFER_BIT,U.NEAREST);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||M.isRenderTargetTexture||Yt.has(M)){let Se=Yt.get(M),en=Yt.get(G);bt.bindFramebuffer(U.READ_FRAMEBUFFER,N),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let Gn=0;Gn<Ft;Gn++)Ni?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.__webglTexture,K,xe+Gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,K),as?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,Dt,$e+Gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,Dt),K!==0?U.blitFramebuffer(Zt,ce,Zt+zt,ce+Lt,Vt,ve,Vt+zt,ve+Lt,U.COLOR_BUFFER_BIT,U.NEAREST):as?U.copyTexSubImage3D(Ht,Dt,Vt,ve,$e+Gn,Zt,ce,zt,Lt):U.copyTexSubImage2D(Ht,Dt,Vt,ve,Zt,ce,zt,Lt);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else as?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Ht,Dt,Vt,ve,$e,zt,Lt,Ft,Ce,ln,Pe.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,Dt,Vt,ve,$e,zt,Lt,Ft,Ce,Pe.data):U.texSubImage3D(Ht,Dt,Vt,ve,$e,zt,Lt,Ft,Ce,ln,Pe):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Dt,Vt,ve,zt,Lt,Ce,ln,Pe.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Dt,Vt,ve,Pe.width,Pe.height,Ce,Pe.data):U.texSubImage2D(U.TEXTURE_2D,Dt,Vt,ve,zt,Lt,Ce,ln,Pe);bt.pixelStorei(U.UNPACK_ROW_LENGTH,_n),bt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be),bt.pixelStorei(U.UNPACK_SKIP_PIXELS,os),bt.pixelStorei(U.UNPACK_SKIP_ROWS,cn),bt.pixelStorei(U.UNPACK_SKIP_IMAGES,Yo),Dt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&U.generateMipmap(Ht),bt.unbindTexture()},this.initRenderTarget=function(M){Yt.get(M).__webglFramebuffer===void 0&&jt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?jt.setTextureCube(M,0):M.isData3DTexture?jt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?jt.setTexture2DArray(M,0):jt.setTexture2D(M,0),bt.unbindTexture()},this.resetState=function(){k=0,D=0,q=null,bt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var tc=class extends ds{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new bn;t.deleteAttribute("uv");let e=new qi({side:sn}),i=new qi,s=new po(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new we(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new $r(t,i,6),a=new nn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new we(t,fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new we(t,fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new we(t,fr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new we(t,fr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new we(t,fr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new we(t,fr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function fr(n){return new lo({color:0,emissive:16777215,emissiveIntensity:n})}function Jd(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Mn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Zd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let S=0;S<o[h].length;++S)d.push(o[h][S][f]);let g=Zd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Zd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new In(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let S=h.getComponent(f,g);a.setComponent(f+u,g,S)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Zn=[{n:"\u062A\u0631\u0643\u064A\u0627",c:"#7a4fa3",h:50},{n:"\u0625\u0633\u0628\u0627\u0646\u064A\u0627",c:"#23a3b5",h:60},{n:"\u0625\u064A\u0637\u0627\u0644\u064A\u0627",c:"#d8488a",h:90},{n:"\u0627\u0644\u0635\u064A\u0646",c:"#e8832a",h:100},{n:"\u0641\u0631\u0646\u0633\u0627",c:"#c7352d",h:140},{n:"\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627",c:"#e2b71f",h:150},{n:"\u0627\u0644\u064A\u0627\u0628\u0627\u0646",c:"#3c9a4d",h:190},{n:"\u0623\u0645\u0631\u064A\u0643\u0627",c:"#2c4fa8",h:200}],Ge=(n,t,e,i)=>({k:"land",g:n,n:t,p:e,r:i}),Bt=[{k:"go",n:"\u0627\u0644\u0628\u062F\u0627\u064A\u0629"},Ge(0,"\u0623\u0646\u0637\u0627\u0644\u064A\u0627",70,4),{k:"chest",n:"\u0627\u0644\u0635\u0646\u062F\u0648\u0642"},Ge(0,"\u0625\u0633\u0637\u0646\u0628\u0648\u0644",80,5),{k:"tax",n:"\u0636\u0631\u064A\u0628\u0629 \u0627\u0644\u062F\u062E\u0644",v:200},{k:"rail",n:"\u0645\u062D\u0637\u0629 \u0627\u0644\u0634\u0645\u0627\u0644",p:200},Ge(1,"\u0625\u0634\u0628\u064A\u0644\u064A\u0629",110,7),{k:"luck",n:"\u0627\u0644\u062D\u0638"},Ge(1,"\u0645\u062F\u0631\u064A\u062F",110,7),Ge(1,"\u0628\u0631\u0634\u0644\u0648\u0646\u0629",130,9),{k:"jail",n:"\u0627\u0644\u0633\u062C\u0646"},Ge(2,"\u0627\u0644\u0628\u0646\u062F\u0642\u064A\u0629",150,11),{k:"util",n:"\u0634\u0631\u0643\u0629 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621",p:150},Ge(2,"\u0645\u064A\u0644\u0627\u0646\u0648",150,11),Ge(2,"\u0631\u0648\u0645\u0627",170,13),{k:"rail",n:"\u0645\u062D\u0637\u0629 \u0627\u0644\u0634\u0631\u0642",p:200},Ge(3,"\u0643\u0627\u0646\u062A\u0648\u0646",190,15),{k:"chest",n:"\u0627\u0644\u0635\u0646\u062F\u0648\u0642"},Ge(3,"\u0628\u0643\u064A\u0646",190,15),Ge(3,"\u0634\u0646\u063A\u0647\u0627\u064A",210,17),{k:"park",n:"\u0645\u0648\u0642\u0641 \u0645\u062C\u0627\u0646\u064A"},Ge(4,"\u0646\u064A\u0633",230,19),{k:"luck",n:"\u0627\u0644\u062D\u0638"},Ge(4,"\u0644\u064A\u0648\u0646",230,19),Ge(4,"\u0628\u0627\u0631\u064A\u0633",250,21),{k:"rail",n:"\u0645\u062D\u0637\u0629 \u0627\u0644\u062C\u0646\u0648\u0628",p:200},Ge(5,"\u0644\u064A\u0641\u0631\u0628\u0648\u0644",270,23),Ge(5,"\u0645\u0627\u0646\u0634\u0633\u062A\u0631",270,23),{k:"util",n:"\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0627\u0621",p:150},Ge(5,"\u0644\u0646\u062F\u0646",290,25),{k:"gojail",n:"\u0627\u0630\u0647\u0628 \u0644\u0644\u0633\u062C\u0646"},Ge(6,"\u0643\u064A\u0648\u062A\u0648",310,27),Ge(6,"\u0623\u0648\u0633\u0627\u0643\u0627",310,27),{k:"chest",n:"\u0627\u0644\u0635\u0646\u062F\u0648\u0642"},Ge(6,"\u0637\u0648\u0643\u064A\u0648",330,29),{k:"rail",n:"\u0645\u062D\u0637\u0629 \u0627\u0644\u063A\u0631\u0628",p:200},{k:"luck",n:"\u0627\u0644\u062D\u0638"},Ge(7,"\u0634\u064A\u0643\u0627\u063A\u0648",360,36),{k:"tax",n:"\u0636\u0631\u064A\u0628\u0629 \u0627\u0644\u0631\u0641\u0627\u0647\u064A\u0629",v:100},Ge(7,"\u0646\u064A\u0648\u064A\u0648\u0631\u0643",420,48)];Bt.forEach((n,t)=>n.i=t);var fi=40,iu=10,Kd=1500,jd=200,Qi=50,dr=32,ec=12,Ke=Bt.filter(n=>n.p).map(n=>n.i),Tn=n=>{let t=Bt[n];return Bt.filter(e=>t.k==="land"?e.g===t.g&&e.k==="land":e.k===t.k).map(e=>e.i)},ny=n=>Math.round(n/5)*5,iy=[1,5,14,33,42,52],Lo=n=>iy.map((t,e)=>e?ny(Bt[n].r*t):Bt[n].r),mn=n=>Zn[Bt[n].g].h,di=n=>Bt[n].p/2,ys=n=>Math.ceil(di(n)*1.1),nc=[25,50,100,200],sy=[{t:"\u062A\u0630\u0643\u0631\u0629 \u0631\u062C\u0648\u0639 \u0644\u0644\u0628\u062F\u0627\u064A\u0629",d:"\u0627\u0631\u062C\u0639 \u0644\u0644\u0628\u062F\u0627\u064A\u0629 \u0648\u0627\u0633\u062A\u0644\u0645 \u0662\u0660\u0660.",go:0},{t:"\u062D\u0641\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0633\u0637\u062D",d:"\u0645\u0639\u0632\u0648\u0645 \u0641\u064A \u0646\u064A\u0648\u064A\u0648\u0631\u0643\u060C \u0631\u0648\u062D \u0644\u0647\u0627.",go:39},{t:"\u0639\u0634\u0627\u0621 \u0639\u0644\u0649 \u0636\u0648\u0621 \u0627\u0644\u0628\u0631\u062C",d:"\u0637\u064A\u0631\u0627\u0646 \u0645\u0628\u0627\u0634\u0631 \u0625\u0644\u0649 \u0628\u0627\u0631\u064A\u0633.",go:24},{t:"\u062C\u0648\u0644\u0629 \u0641\u064A \u0627\u0644\u0642\u0648\u0627\u0631\u0628",d:"\u0631\u0648\u062D \u0625\u0644\u0649 \u0627\u0644\u0628\u0646\u062F\u0642\u064A\u0629.",go:11},{t:"\u0642\u0637\u0627\u0631 \u0627\u0644\u0644\u064A\u0644",d:"\u0631\u0648\u062D \u0644\u0623\u0642\u0631\u0628 \u0645\u062D\u0637\u0629 \u0642\u062F\u0627\u0645\u0643. \u0644\u0648 \u0644\u0647\u0627 \u0635\u0627\u062D\u0628 \u062A\u062F\u0641\u0639 \u0644\u0647 \u0627\u0644\u0636\u0639\u0641.",near:"rail"},{t:"\u0641\u0627\u062A\u062A\u0643 \u0627\u0644\u0631\u062D\u0644\u0629",d:"\u0643\u0645\u0651\u0644 \u0628\u0627\u0644\u0642\u0637\u0627\u0631: \u0623\u0642\u0631\u0628 \u0645\u062D\u0637\u0629 \u0642\u062F\u0627\u0645\u0643\u060C \u0648\u0644\u0648 \u0644\u0647\u0627 \u0635\u0627\u062D\u0628 \u062A\u062F\u0641\u0639 \u0644\u0647 \u0627\u0644\u0636\u0639\u0641.",near:"rail"},{t:"\u0627\u0644\u0644\u0645\u0628\u0627\u062A \u0627\u0646\u0637\u0641\u062A",d:"\u0631\u0648\u062D \u0644\u0623\u0642\u0631\u0628 \u0634\u0631\u0643\u0629 \u0642\u062F\u0627\u0645\u0643. \u0644\u0648 \u0644\u0647\u0627 \u0635\u0627\u062D\u0628 \u062A\u062F\u0641\u0639 \u0661\u0660 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F.",near:"util"},{t:"\u0646\u0633\u064A\u062A \u0634\u0646\u0637\u062A\u0643",d:"\u0627\u0631\u062C\u0639 \u062B\u0644\u0627\u062B \u062E\u0637\u0648\u0627\u062A.",back:3},{t:"\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u0635\u0648\u0651\u0631\u062A\u0643",d:"\u0631\u0648\u062D \u0627\u0644\u0633\u062C\u0646 \u0639\u0644\u0649 \u0637\u0648\u0644\u060C \u0648\u0628\u062F\u0648\u0646 \u0662\u0660\u0660.",jail:1},{t:"\u0628\u0637\u0627\u0642\u0629 \u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0633\u062C\u0646",d:"\u0627\u062D\u062A\u0641\u0638 \u0641\u064A\u0647\u0627 \u0644\u064A\u0646 \u062A\u062D\u062A\u0627\u062C\u0647\u0627.",free:1},{t:"\u0635\u0648\u0631\u062A\u0643 \u0641\u0627\u0632\u062A \u0628\u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629",d:"\u0627\u0633\u062A\u0644\u0645 \u0665\u0660.",cash:50},{t:"\u0628\u0639\u062A \u0641\u0643\u0631\u062A\u0643 \u0644\u0634\u0631\u0643\u0629",d:"\u0627\u0633\u062A\u0644\u0645 \u0661\u0665\u0660.",cash:150},{t:"\u0648\u0642\u0641\u062A \u0641\u064A \u0645\u0643\u0627\u0646 \u063A\u0644\u0637",d:"\u0627\u062F\u0641\u0639 \u0645\u062E\u0627\u0644\u0641\u0629 \u0661\u0665.",cash:-15},{t:"\u0647\u0632\u0651\u0629 \u062E\u0641\u064A\u0641\u0629",d:"\u0635\u064A\u0627\u0646\u0629: \u0662\u0665 \u0644\u0643\u0644 \u0628\u064A\u062A \u0648\u0661\u0660\u0660 \u0644\u0643\u0644 \u0641\u0646\u062F\u0642.",rep:[25,100]},{t:"\u0627\u0644\u0639\u0632\u064A\u0645\u0629 \u0639\u0644\u064A\u0643",d:"\u0627\u062F\u0641\u0639 \u0665\u0660 \u0644\u0643\u0644 \u0644\u0627\u0639\u0628.",each:-50},{t:"\u0642\u0637\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062D",d:"\u0631\u0648\u062D \u0625\u0644\u0649 \u0645\u062D\u0637\u0629 \u0627\u0644\u0634\u0645\u0627\u0644.",go:5}],ry=[{t:"\u0628\u0639\u062A \u062F\u0631\u0627\u062C\u062A\u0643 \u0627\u0644\u0642\u062F\u064A\u0645\u0629",d:"\u0627\u0633\u062A\u0644\u0645 \u0662\u0660\u0660.",cash:200},{t:"\u062C\u0648\u0627\u0644\u0643 \u0637\u0627\u062D \u0641\u064A \u0627\u0644\u0645\u0648\u064A\u0647",d:"\u0627\u062F\u0641\u0639 \u0665\u0660 \u0644\u0644\u062A\u0635\u0644\u064A\u062D.",cash:-50},{t:"\u0641\u0644\u0648\u0633 \u0641\u064A \u062C\u064A\u0628 \u0627\u0644\u062C\u0627\u0643\u064A\u062A",d:"\u0627\u0633\u062A\u0644\u0645 \u0662\u0660.",cash:20},{t:"\u0628\u0637\u0627\u0642\u0629 \u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0633\u062C\u0646",d:"\u0627\u062D\u062A\u0641\u0638 \u0641\u064A\u0647\u0627 \u0644\u064A\u0646 \u062A\u062D\u062A\u0627\u062C\u0647\u0627.",free:1},{t:"\u0646\u0633\u064A\u062A \u062A\u0630\u0643\u0631\u0629 \u0627\u0644\u0642\u0637\u0627\u0631",d:"\u0631\u0648\u062D \u0627\u0644\u0633\u062C\u0646 \u0639\u0644\u0649 \u0637\u0648\u0644\u060C \u0648\u0628\u062F\u0648\u0646 \u0662\u0660\u0660.",jail:1},{t:"\u0631\u0627\u0647\u0646\u062A\u0647\u0645 \u0639\u0644\u0649 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629",d:"\u0643\u0644 \u0644\u0627\u0639\u0628 \u064A\u0639\u0637\u064A\u0643 \u0661\u0660.",each:10},{t:"\u0635\u0627\u062D\u0628\u0643 \u0631\u062C\u0651\u0639 \u0627\u0644\u0633\u0644\u0641",d:"\u0627\u0633\u062A\u0644\u0645 \u0661\u0660\u0660.",cash:100},{t:"\u0637\u0628\u062E\u062A\u0643 \u0639\u062C\u0628\u062A\u0647\u0645",d:"\u0643\u0644 \u0644\u0627\u0639\u0628 \u064A\u0639\u0637\u064A\u0643 \u0665\u0660.",each:50},{t:"\u0642\u0646\u0627\u062A\u0643 \u0643\u0628\u0631\u062A",d:"\u0627\u0633\u062A\u0644\u0645 \u0661\u0660\u0660 \u0645\u0646 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A.",cash:100},{t:"\u0627\u0644\u0645\u0643\u064A\u0641 \u062E\u0631\u0628",d:"\u0627\u062F\u0641\u0639 \u0661\u0660\u0660.",cash:-100},{t:"\u0643\u062A\u0628 \u0627\u0644\u062F\u0648\u0631\u0629",d:"\u0627\u062F\u0641\u0639 \u0665\u0660.",cash:-50},{t:"\u0631\u062C\u0651\u0639\u062A \u0628\u0636\u0627\u0639\u0629",d:"\u0627\u0633\u062A\u0644\u0645 \u0662\u0665.",cash:25},{t:"\u062F\u0647\u0627\u0646 \u0648\u0633\u0628\u0627\u0643\u0629",d:"\u0635\u064A\u0627\u0646\u0629: \u0664\u0660 \u0644\u0643\u0644 \u0628\u064A\u062A \u0648\u0661\u0662\u0660 \u0644\u0643\u0644 \u0641\u0646\u062F\u0642.",rep:[40,120]},{t:"\u0642\u0633\u064A\u0645\u0629 \u062E\u0635\u0645 \u0646\u0633\u064A\u062A\u0647\u0627",d:"\u0627\u0633\u062A\u0644\u0645 \u0661\u0665.",cash:15},{t:"\u0623\u0631\u0628\u0627\u062D \u0627\u0644\u0623\u0633\u0647\u0645",d:"\u0627\u0633\u062A\u0644\u0645 \u0661\u0660\u0660.",cash:100},{t:"\u0637\u0631\u064A\u0642 \u0645\u062E\u062A\u0635\u0631",d:"\u0627\u0631\u062C\u0639 \u0644\u0644\u0628\u062F\u0627\u064A\u0629 \u0648\u0627\u0633\u062A\u0644\u0645 \u0662\u0660\u0660.",go:0}],kn={luck:sy,chest:ry};var Do=[{c:"#d8392f",n:"\u0627\u0644\u0637\u064A\u0627\u0631\u0629"},{c:"#1f6fd6",n:"\u0627\u0644\u0642\u0637\u0627\u0631"},{c:"#0f9468",n:"\u0627\u0644\u0633\u0641\u064A\u0646\u0629"},{c:"#8a44b8",n:"\u0627\u0644\u0633\u064A\u0627\u0631\u0629"}],sc=["M12 2c.9 0 1.500.8 1.500 1.800v4.700l7.500 4.500v2l-7.500-2.300v4.300l2.200 1.700v1.500L12 19.200l-3.700 1v-1.500l2.200-1.700v-4.300L3 15v-2l7.500-4.500V3.800C10.500 2.800 11.100 2 12 2z","M6.500 3h11A2.500 2.500 0 0 1 20 5.500V15a3 3 0 0 1-2.600 3l1.600 2.700h-2.300L15.100 18H8.900l-1.600 2.700H5L6.600 18A3 3 0 0 1 4 15V5.500A2.500 2.500 0 0 1 6.500 3zM6.500 6v4.500h11V6zM8 12.700a1.400 1.400 0 1 0 0 2.800 1.400 1.400 0 0 0 0-2.800zm8 0a1.400 1.400 0 1 0 0 2.800 1.400 1.400 0 0 0 0-2.800z","M11 2.500h2V6h4.500v5l3 1.200-2.200 6.600c-1.100.9-2 .9-3.100 0-1.100.9-2.100.9-3.200 0-1.100.9-2.100.9-3.200 0-1.100.9-2 .9-3.100 0L3.500 12.200l3-1.200V6H11zM8.500 8v2.200L12 8.800l3.500 1.400V8z","M6.800 5h10.400l2.100 5.300 1.700 1.200V18h-2v1.700h-2.800V18H7.800v1.700H5V18H3v-6.500l1.700-1.200zM8.200 7.200 7 10.300h10l-1.200-3.100zM6.700 12.600a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600zm10.600 0a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600z"],gr=(n,t=26)=>`<svg class="tok" width="${t}" height="${t}" viewBox="-5 -5 34 34" aria-hidden="true"><circle cx="12" cy="12" r="17" fill="${Do[n].c}"/><path d="${sc[n]}" fill="#fff" fill-rule="evenodd"/></svg>`,su=n=>String(n).replace(/\d/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]),Nn=6.1,Pi=1.6,pr=168,pi=2*Nn*pr;function Ss(n){let t=n/10|0,e=n%10,i=e?Pi+e-.5:Pi/2,s=Nn-Pi/2,r=t===0?[Nn-i,s]:t===1?[-s,Nn-i]:t===2?[-Nn+i,-s]:[s,-Nn+i];return{x:r[0],z:r[1],s:t,w:e?1:Pi,a:-t*Math.PI/2}}var ic=[[0,-1],[1,0],[0,1],[-1,0]],ru=[[-1,0],[0,-1],[1,0],[0,1]],No=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]},Uo=n=>{let t=new Yr(n);return t.colorSpace=xn,t.anisotropy=8,t},rn=(n,t=600)=>`${t} ${n}px Plex, system-ui, sans-serif`;function Qd(n,t,e,i,s,r=1.12){let o=t.split(" "),a=[""],l=i;n.font=rn(l);for(let c of o){let h=a.at(-1),u=h?h+" "+c:c;h&&n.measureText(u).width>e?a.push(c):a[a.length-1]=u}for(;a.some(c=>n.measureText(c).width>e)&&l>10;)n.font=rn(--l);return a.forEach((c,h)=>n.fillText(c,0,s+h*l*r)),a.length}var au=(n,t,e,i,s,r)=>{n.save(),n.translate(i-12*e,s-12*e),n.scale(e,e),n.fillStyle=r,n.fill(new Path2D(t),"evenodd"),n.restore()},ou={luck(n){n.fillStyle="#c2571a",n.font=rn(104),n.fillText("\u061F",0,46)},chest(n){n.fillStyle="#1b6f8a",n.fillRect(-36,-16,72,46),n.fillStyle="#2b91b0",n.beginPath(),n.moveTo(-40,-18),n.lineTo(-32,-42),n.lineTo(32,-42),n.lineTo(40,-18),n.closePath(),n.fill(),n.fillStyle="#f2c94c",n.fillRect(-9,-24,18,22)},rail(n){au(n,sc[1],3.6,0,0,"#2b3a36")},util(n,t){t===12?(n.fillStyle="#e0a21b",n.beginPath(),n.moveTo(10,-46),n.lineTo(-26,8),n.lineTo(-2,8),n.lineTo(-12,46),n.lineTo(28,-12),n.lineTo(4,-12),n.closePath(),n.fill()):(n.fillStyle="#2a86c8",n.beginPath(),n.moveTo(0,-46),n.bezierCurveTo(22,-14,32,0,32,16),n.arc(0,16,32,0,Math.PI),n.bezierCurveTo(-32,0,-22,-14,0,-46),n.fill())},tax(n){n.fillStyle="#fff",n.strokeStyle="#5d4a2c",n.lineWidth=4,n.beginPath(),n.moveTo(-28,-40),n.lineTo(28,-40),n.lineTo(28,36);for(let t=1;t<=6;t++)n.lineTo(28-t*56/6,t%2?26:36);n.closePath(),n.fill(),n.stroke(),n.fillStyle="#a5322c",n.font=rn(48),n.fillText("\u066A",0,14)},bars(n,t=1,e="#2b3a36"){n.strokeStyle=e,n.lineWidth=9*t,n.strokeRect(-44*t,-44*t,88*t,88*t),n.beginPath();for(let i of[-22,0,22])n.moveTo(i*t,-44*t),n.lineTo(i*t,44*t);n.stroke()}};function tp(n){let t=n.getContext("2d"),e=n.width,i=e/pi;t.setTransform(i,0,0,i,0,0),t.fillStyle="#f5ecd7",t.fillRect(0,0,pi,pi),t.textAlign="center",t.textBaseline="alphabetic",t.direction="rtl";let s=Pi*pr;t.fillStyle="#17443b",t.fillRect(s,s,pi-2*s,pi-2*s),t.save(),t.beginPath(),t.rect(s,s,pi-2*s,pi-2*s),t.clip(),t.strokeStyle="rgba(243,231,201,.2)",t.lineWidth=5,t.setLineDash([4,17]),t.lineCap="round";let r=[[.24,.3],[.43,.22],[.7,.27],[.79,.5],[.66,.76],[.4,.8],[.21,.62]].map(o=>o.map(a=>a*pi));r.forEach((o,a)=>{let l=r[(a+1)%r.length],c=r[(a+3)%r.length];for(let h of[l,c])t.beginPath(),t.moveTo(...o),t.quadraticCurveTo((o[0]+h[0])/2+(o[1]-h[1])*.22,(o[1]+h[1])/2+(h[0]-o[0])*.22,...h),t.stroke()}),t.setLineDash([]);for(let o of r)t.fillStyle="#d8a63f",t.beginPath(),t.arc(...o,9,0,7),t.fill();t.restore(),t.fillStyle="#f3e7c9",t.font=rn(150),t.fillText("\u062F\u0631\u0628 \u0627\u0644\u0642\u0648\u0627\u0641\u0644",pi/2,pi/2+46);for(let o of Bt){let a=Ss(o.i),l=a.w*pr,c=Pi*pr;t.save(),t.translate((a.x+Nn)*pr,(a.z+Nn)*pr),t.rotate(a.s*Math.PI/2);let h="#20302b";t.strokeStyle="#3c4a40",t.lineWidth=3,t.strokeRect(-l/2,-c/2,l,c),t.fillStyle=h,o.k==="land"?(t.fillStyle=Zn[o.g].c,t.fillRect(-l/2+1.5,-c/2+1.5,l-3,62),t.strokeRect(-l/2,-c/2,l,62),t.fillStyle=h,Qd(t,o.n,l-12,33,-24),t.font=rn(21,400),t.fillStyle="#5c6a5c",t.fillText(Zn[o.g].n,0,8),t.fillStyle=h,t.font=rn(34),t.fillText(su(o.p),0,62)):o.i%10?(Qd(t,o.n,l-12,27,-94),t.save(),t.translate(0,2),ou[o.k](t,o.i),t.restore(),t.fillStyle=h,t.font=rn(32),o.p?t.fillText(su(o.p),0,80):o.v&&(t.font=rn(30),t.fillText("\u0627\u062F\u0641\u0639 "+su(o.v),0,80))):(t.rotate(-Math.PI/4),o.i===0&&(t.fillStyle="#1c7a4e",t.font=rn(58),t.fillText("\u0627\u0644\u0628\u062F\u0627\u064A\u0629",0,-10),t.fillStyle="#a5322c",t.beginPath(),t.moveTo(-70,44),t.lineTo(-38,22),t.lineTo(-38,36),t.lineTo(66,36),t.lineTo(66,54),t.lineTo(-38,54),t.lineTo(-38,68),t.closePath(),t.fill(),t.fillStyle=h,t.font=rn(28),t.fillText("\u0627\u0633\u062A\u0644\u0645 \u0662\u0660\u0660",0,-72)),o.i===10&&(t.fillStyle="#e8832a",t.fillRect(-62,-78,124,124),ou.bars(t,1.1,"#20302b"),t.fillStyle=h,t.font=rn(30),t.fillText("\u0627\u0644\u0633\u062C\u0646",0,86),t.font=rn(22,400),t.fillText("\u0623\u0648 \u0632\u064A\u0627\u0631\u0629",0,-90)),o.i===20&&(t.fillStyle="#1f6fd6",t.beginPath(),t.roundRect(-46,-62,92,92,14),t.fill(),au(t,sc[3],3,0,-18,"#fff"),t.fillStyle=h,t.font=rn(31),t.fillText("\u0645\u0648\u0642\u0641 \u0645\u062C\u0627\u0646\u064A",0,74)),o.i===30&&(t.save(),t.translate(0,-24),ou.bars(t,.95,"#a5322c"),t.restore(),t.fillStyle=h,t.font=rn(31),t.fillText("\u0627\u0630\u0647\u0628 \u0644\u0644\u0633\u062C\u0646",0,66))),t.restore()}}var mi=(n,t,e,i,s,r)=>new bn(n,t,e).translate(i,s,r),Jn=(n,t,e,i,s,r="y",o=n,a=18)=>{let l=new Qs(o,n,t,a);return r==="x"&&l.rotateZ(Math.PI/2),r==="z"&&l.rotateX(Math.PI/2),l.translate(e,i,s)},mr=n=>Jd(n.map(t=>t.index?t.toNonIndexed():t)),Ms=(n,t,e=.008)=>{let i=new er;return n.forEach((s,r)=>r?i.lineTo(...s):i.moveTo(...s)),i.closePath(),new ro(i,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2})},oy=[()=>mr([Jn(.06,.46,0,.2,0,"x"),new ao(.06,16,12).scale(1.5,1,1).translate(-.23,.2,0),Ms([[-.06,-.3],[.06,-.3],[.1,0],[.06,.3],[-.06,.3],[-.1,0]],.022).rotateX(-Math.PI/2).translate(0,.18,0),Ms([[.15,-.12],[.23,-.12],[.23,.12],[.15,.12]],.016).rotateX(-Math.PI/2).translate(0,.21,0),mi(.09,.13,.018,.2,.28,0),Jn(.018,.12,0,.1,0)]),()=>mr([Jn(.095,.3,-.07,.2,0,"x"),mi(.16,.23,.2,.15,.215,0),mi(.2,.025,.24,.15,.34,0),Jn(.03,.12,-.15,.33,0,"y",.045),mi(.5,.05,.17,0,.085,0),...[-.16,-.02,.14].flatMap(n=>[Jn(.055,.03,n,.075,.1,"z"),Jn(.055,.03,n,.075,-.1,"z")]),Ms([[-.28,.03],[-.21,.03],[-.21,.12]],.16).translate(0,0,-.08)]),()=>mr([Ms([[-.34,.17],[.28,.17],[.24,.04],[-.24,.04]],.17).translate(0,0,-.085),mi(.32,.075,.13,.04,.215,0),mi(.2,.06,.11,.06,.28,0),Jn(.034,.12,.1,.36,0),Jn(.034,.1,0,.35,0),Jn(.008,.2,-.2,.27,0)]),()=>mr([mi(.5,.1,.23,0,.115,0),Ms([[-.13,.16],[.17,.16],[.11,.28],[-.06,.28]],.19).translate(0,0,-.095),...[-.15,.15].flatMap(n=>[Jn(.062,.045,n,.065,.105,"z"),Jn(.062,.045,n,.065,-.105,"z")])])],ay=()=>mr([mi(.17,.13,.2,0,.065,0),Ms([[-.11,.13],[.11,.13],[0,.225]],.2,.004).translate(0,0,-.1)]),ly=()=>mr([mi(.62,.2,.24,0,.1,0),Ms([[-.15,.2],[.15,.2],[0,.31]],.62,.004).rotateY(Math.PI/2).translate(-.31,0,0),mi(.12,.12,.05,0,.06,.135)]),cy={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]},hy=n=>{let[t,e]=No(128,128);e.fillStyle="#fbf6ea",e.fillRect(0,0,128,128),e.fillStyle=n===1?"#a5322c":"#1b2a25";for(let[i,s]of cy[n])e.beginPath(),e.arc(64+i*32,64+s*32,n===1?17:12,0,7),e.fill();return Uo(t)},uy=[3,4,1,6,2,5];var fy=n=>{let t=new Sn,e={1:[0,0,0],6:[Math.PI,0,0],3:[0,0,Math.PI/2],4:[0,0,-Math.PI/2],2:[-Math.PI/2,0,0],5:[Math.PI/2,0,0]}[n];return t.setFromEuler(new On(...e))};function ep(n,{onCell:t,onView:e,onLite:i,light:s=!1,auto:r=!0}={}){let o=new Kl({canvas:n,antialias:!0,powerPreference:"high-performance"});o.toneMapping=vo,o.toneMappingExposure=.98,o.shadowMap.enabled=!s,o.shadowMap.autoUpdate=!1;let a=Math.min(window.devicePixelRatio||1,s?1.5:2),l=new ds;l.background=new ue("#223430");let c=new hr(o);l.environment=c.fromScene(new tc,.04).texture,l.environmentIntensity=.55,c.dispose();let h=new dn(30,1,.3,90),u=new go("#ffedcb",2.2);u.position.set(-5,11,4),u.castShadow=!0,u.shadow.mapSize.setScalar(2048),Object.assign(u.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:2,far:22}),u.shadow.bias=-5e-4,u.shadow.normalBias=.012,u.shadow.radius=3,l.add(u,u.target);let f=W=>new qi({roughness:.6,metalness:0,...W}),d=(W,v,L=3)=>{let z=new we(W,v);return z.receiveShadow=!!(L&1),z.castShadow=!!(L&2),l.add(z),z},g=No(s?1536:2048,s?1536:2048)[0];tp(g);let S=Uo(g);d(new oi(2*Nn,2*Nn).rotateX(-Math.PI/2),f({map:S,roughness:.72}),1);let p=d(new bn(2*Nn+.34,.24,2*Nn+.34),f({color:"#7a5128",roughness:.5}));p.position.y=-.125;let _=d(new oi(70,70).rotateX(-Math.PI/2),f({color:"#2a3f39",roughness:1}),1);_.position.y=-.25,document.fonts?.load?.("600 40px Plex","\u062F\u0631\u0628").then(()=>document.fonts.load("400 20px Plex","\u062F\u0631\u0628")).then(()=>{tp(g),S.needsUpdate=!0,R.forEach(w),Ct()});let b=(W,v,L,z,Q)=>{let gt=new Xn,Ot=f({color:"#f5ecd7"}),[ne,Wt]=No(256,360);Wt.fillStyle=W,Wt.fillRect(0,0,256,360),Wt.strokeStyle="#f5ecd7",Wt.lineWidth=10,Wt.strokeRect(16,16,224,328),Wt.textAlign="center",Wt.save(),Wt.translate(128,170),Wt.scale(1.5,1.5),v==="luck"?(Wt.fillStyle="#f5ecd7",Wt.font=rn(110),Wt.fillText("\u061F",0,44)):(Wt.fillStyle="#f5ecd7",Wt.fillRect(-36,-16,72,46),Wt.beginPath(),Wt.moveTo(-40,-20),Wt.lineTo(-32,-42),Wt.lineTo(32,-42),Wt.lineTo(40,-20),Wt.fill(),Wt.fillStyle=W,Wt.fillRect(-9,-24,18,22)),Wt.restore();let Me=new we(new bn(1.15,.14,1.62),[Ot,Ot,f({map:Uo(ne),roughness:.5}),Ot,Ot,Ot]);return Me.castShadow=Me.receiveShadow=!0,Me.position.y=.07,gt.add(Me),gt.position.set(L,0,z),gt.rotation.y=Q,l.add(gt),gt};b("#c2571a","luck",2.5,2.5,.5),b("#1b6f8a","chest",-2.5,-2.5,.5);let R=Do.map((W,v)=>{let[L]=No(256,80),z={c:L,i:v,t:Uo(L)};return w(z),z.m=f({map:z.t,roughness:.6}),z});function w(W){let v=W.c.getContext("2d");v.fillStyle=Do[W.i].c,v.fillRect(0,0,256,80),au(v,sc[W.i],2.9,128,40,"#fff"),W.t&&(W.t.needsUpdate=!0)}let P=new bn(.94,.03,.27),C=(()=>{let[W,v]=No(168,200);v.fillStyle="rgba(40,40,40,.34)",v.fillRect(0,0,168,200),v.strokeStyle="rgba(255,255,255,.28)",v.lineWidth=7;for(let L=-200;L<200;L+=26)v.beginPath(),v.moveTo(L,200),v.lineTo(L+200,0),v.stroke();return v.fillStyle="#a5322c",v.fillRect(0,106,168,48),v.fillStyle="#fff",v.textAlign="center",v.font=rn(34),v.fillText("\u0645\u0631\u0647\u0648\u0646\u0629",84,141),new Xi({map:Uo(W),transparent:!0,depthWrite:!1,toneMapped:!1})})(),m=new oi(.98,1.2).rotateX(-Math.PI/2),x=ay(),E=ly(),T=f({color:"#2f9457",roughness:.45}),A=f({color:"#c23a2e",roughness:.45}),F=new Xn;l.add(F);let V="";function N(W){let v=JSON.stringify([W?.own,W?.b,W?.m]);if(v!==V){if(V=v,F.clear(),W)for(let L in W.own){let z=Ss(+L),[Q,gt]=ic[z.s],[Ot,ne]=ru[z.s],Wt=new we(P,R[W.own[L]].m);if(Wt.position.set(z.x-Q*.655,.016,z.z-gt*.655),Wt.rotation.y=z.a,Wt.castShadow=!0,Wt.receiveShadow=!0,F.add(Wt),W.m[L]){let Ne=new we(m,C);Ne.position.set(z.x-Q*.02,.006,z.z-gt*.02),Ne.rotation.y=z.a,Ne.renderOrder=1,F.add(Ne)}let Me=W.b[L]??0;for(let Ne=0;Ne<(Me===5?1:Me);Ne++){let Ue=new we(Me===5?E:x,Me===5?A:T),Le=Me===5?0:(Ne-(Me-1)/2)*.225;Ue.position.set(z.x+Q*.615+Ot*Le,0,z.z+gt*.615+ne*Le),Ue.rotation.y=z.a,Ue.castShadow=Ue.receiveShadow=!0,F.add(Ue)}}mt(),Ct()}}let O=Do.map((W,v)=>{let L=new Xn,z=new we(new Qs(.25,.27,.05,36).translate(0,.025,0),f({color:W.c,roughness:.35})),Q=new we(oy[v](),f({color:new ue(W.c).lerp(new ue("#ffffff"),.12),roughness:.3,metalness:.25}));Q.position.y=.03,Q.scale.setScalar(1.05);for(let gt of[z,Q])gt.castShadow=!0,gt.receiveShadow=!0,L.add(gt);return L.visible=!1,l.add(L),{g:L,b:Q,at:0,on:!1}}),k=new we(new oo(.31,.39,44).rotateX(-Math.PI/2),new Xi({color:"#ffd772",transparent:!0,depthWrite:!1,toneMapped:!1}));k.position.y=.012,k.visible=!1,l.add(k);let D=new we(new oi(1,Pi).rotateX(-Math.PI/2),new Xi({color:"#ffd772",transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));D.visible=!1,l.add(D);let q=(W,v)=>{let L=O.map((He,an)=>an).filter(He=>O[He].on&&(He===W?v:O[He].at)===v),z=L.length,Q=L.indexOf(W),gt=Ss(v),[Ot,ne]=ic[gt.s],[Wt,Me]=ru[gt.s],Ne=gt.w>1?.42:.26,Ue=z<2?0:(Q%2?1:-1)*Ne,Le=(v%10?-.33:0)+(z>2?Q<2?.27:-.27:0);return[gt.x+Wt*Ue+Ot*Le,gt.z+Me*Ue+ne*Le,gt.a]},X=W=>{let v=O[W],[L,z,Q]=q(W,v.at);v.g.position.set(L,0,z),v.b.rotation.y=Q,v.g.scale.setScalar(1)};function tt(W){W.p.forEach((v,L)=>{O[L].on=!v.out,O[L].at=v.at,O[L].g.visible=!v.out}),O.forEach((v,L)=>X(L)),vt(W.ph==="over"?W.win:W.t),mt(),Ct()}let ct=null;function vt(W){ct=W,k.visible=W!==null&&O[W]?.on,k.visible&&(k.position.x=O[W].g.position.x,k.position.z=O[W].g.position.z,k.material.color.set(Do[W].c).lerp(new ue("#ffd772"),.55)),Ct()}let It=[],nt=(W,v,L,z=0)=>{It.push({t0:performance.now()+z,dur:W,step:v,done:L}),Ct()},Et=W=>new Promise(v=>setTimeout(v,W)),Rt=!1;async function Gt(W,v,L){let z=O[W],Q=performance.now(),gt=()=>performance.now()-Q>v.length*330+500;for(let Ot of v){let ne=z.g.position.clone(),Wt=z.b.rotation.y;z.at=Ot;let[Me,Ne,Ue]=q(W,Ot),Le=Ue-Wt;if(Le=Math.atan2(Math.sin(Le),Math.cos(Le)),Rt||gt()){X(W);continue}await new Promise(He=>nt(v.length>14?120:190,an=>{z.g.position.set(ne.x+(Me-ne.x)*an,Math.sin(Math.PI*an)*.34,ne.z+(Ne-ne.z)*an),z.b.rotation.y=Wt+Le*an,k.position.x=z.g.position.x,k.position.z=z.g.position.z,Z.mode==="follow"&&!Z.moved&&fe(z.g.position.x,z.g.position.z,Ot)},He)),L?.(Ot)}O.forEach((Ot,ne)=>X(ne)),ct!==null&&vt(ct),mt(),Ct()}async function At(W,v){let L=O[W],z=L.g.position.clone();L.at=v;let[Q,gt]=q(W,v);Rt||await new Promise(Ot=>nt(850,ne=>{let Wt=ne*ne*(3-2*ne);L.g.position.set(z.x+(Q-z.x)*Wt,Math.sin(Math.PI*ne)*2.2,z.z+(gt-z.z)*Wt),Z.mode==="follow"&&!Z.moved&&fe(L.g.position.x,L.g.position.z,v)},Ot)),O.forEach((Ot,ne)=>X(ne)),ct!==null&&vt(ct),mt(),Ct()}let $t=new bn(.5,.5,.5,1,1,1),_e=uy.map(W=>f({map:hy(W),roughness:.3})),kt=[0,1].map(()=>{let W=new we($t,_e);return W.castShadow=!0,W.visible=!1,l.add(W),W}),Qt=!1,se=[0,0],ft=W=>{let v=Ss(W),[L,z]=ic[v.s],Q=v.x+L*2.5,gt=v.z+z*2.5;return Q=Math.max(-3.2,Math.min(3.2,Q)),gt=Math.max(-3.2,Math.min(3.2,gt)),[Q,gt,v.s]};function yt(W){let[v,L]=ft(W);se=[v,L],Qt=!0,kt.forEach(z=>z.visible=!0),Ct()}async function St(W,v,L){let[z,Q,gt]=ft(v),[Ot,ne]=ru[gt];se=[z,Q],Qt=!1;let Wt=W.map((Le,He)=>({q:fy(Le).premultiply(new Sn().setFromAxisAngle(new $(0,1,0),-gt*Math.PI/2+(He?.35:-.28))),x:z+Ot*(He?-.42:.42),z:Q+ne*(He?-.42:.42)}));if(kt.forEach(Le=>Le.visible=!0),L||Rt){kt.forEach((Le,He)=>{Le.position.set(Wt[He].x,.25,Wt[He].z),Le.quaternion.copy(Wt[He].q)}),mt(),Ct();return}let Me=kt.map(Le=>({p:Le.position.clone(),q:Le.quaternion.clone()})),Ne=new $(.7,.2,.6).normalize(),Ue=new Sn;await new Promise(Le=>nt(720,He=>{let an=1-(1-He)**3;kt.forEach((Mr,zn)=>{Mr.position.set(Me[zn].p.x+(Wt[zn].x-Me[zn].p.x)*an,.25+Math.abs(Math.cos(He*Math.PI*2.5))*(1-He)**1.6*1.3,Me[zn].p.z+(Wt[zn].z-Me[zn].p.z)*an),Ue.setFromAxisAngle(Ne,(1-an)*(9+zn*2)),Mr.quaternion.copy(Wt[zn].q).multiply(Ue)})},Le)),mt()}let j=()=>{Qt=!1,kt.forEach(W=>W.visible=!1),mt(),Ct()};function H(W){if(D.visible=W!=null,W!=null){let v=Ss(W);D.position.set(v.x,.009,v.z),D.rotation.y=v.a,D.scale.x=v.w}Ct()}let Z={mode:"home",az:0,x:0,z:0,el:.9,w:5.4,zoom:1,moved:!1,port:!0,inset:{t:60,b:160,l:0,r:0}},rt={az:0,x:0,z:0,el:.9,d:20},Tt={az:0,x:0,z:0,el:.9,d:26},qt=1,Pt=1;function U(W,v,L){let z=h.fov*Math.PI/360,Q=Z.inset,gt=Math.max(50,qt-Q.l-Q.r),Ot=Math.max(50,Pt-Q.t-Q.b),ne=Pt/2/Math.tan(z);return Math.max(W*ne/gt,v*Math.sin(L)*ne/Ot)}function fe(W,v,L){let z=L==null?0:L/10|0,[Q,gt]=ic[z];Z.port?(Object.assign(rt,{x:W+Q*1.62,z:v+gt*1.62,az:-z*Math.PI/2,el:.98}),rt.x=Math.max(-4,Math.min(4,rt.x)),rt.z=Math.max(-4,Math.min(4,rt.z)),rt.d=U(4.75,4.9,.98)):Object.assign(rt,{x:0,z:.25,az:0,el:1,d:U(14.6,14.6,1)*1.04}),Ct()}function Jt(){if(Z.moved)return;if(Z.mode==="home"){Object.assign(rt,{x:Z.port?1.6:0,z:Z.port?1.6:.4,az:.5,el:.62,d:U(Z.port?9:15,Z.port?8:13,.62)}),Ct();return}if(Z.mode==="top"){Object.assign(rt,{x:0,z:0,az:0,el:1.5,d:U(12.75,12.75,1.5)}),Ct();return}let W=O[ct??0];fe(W.g.position.x,W.g.position.z,W.at)}function te(){let W=Tt.az,v=Tt.el,L=Tt.d/Z.zoom,z=Z.inset,Q=z.l+(qt-z.l-z.r)/2,gt=z.t+(Pt-z.t-z.b)/2;h.aspect=qt/Pt,h.position.set(Tt.x+Math.sin(W)*Math.cos(v)*L,Math.sin(v)*L,Tt.z+Math.cos(W)*Math.cos(v)*L),h.up.set(-Math.sin(W),v>1.45?.001:1,-Math.cos(W)),v<=1.45&&h.up.set(0,1,0),h.lookAt(Tt.x,0,Tt.z),h.setViewOffset(qt,Pt,qt/2-Q,Pt/2-gt,qt,Pt),h.updateProjectionMatrix(),h.updateMatrixWorld()}let bt=()=>e?.({off:Z.moved||Z.zoom!==1,top:Z.mode==="top"});function Re(W){Z.mode=W,Z.moved=!1,Z.zoom=1,Jt(),bt()}let Yt=()=>Re(Z.mode),jt=new _o,I=new Cn(new $(0,1,0),0),y=new Nt,Y=new $,pt=(W,v)=>{let L=n.getBoundingClientRect();return y.set((W-L.left)/L.width*2-1,1-(v-L.top)/L.height*2),jt.setFromCamera(y,h),jt.ray.intersectPlane(I,Y)?{x:Y.x,z:Y.z}:null},ut=W=>{if(!W||Math.max(Math.abs(W.x),Math.abs(W.z))>Nn)return null;let v=null;for(let L=0;L<fi;L++){let z=Ss(L),Q=Math.abs(W.x-z.x),gt=Math.abs(W.z-z.z),Ot=z.s%2?Pi/2:z.w/2,ne=z.s%2?z.w/2:Pi/2;Q<=Ot&&gt<=ne&&(v=L)}return v},_t=new Map,ht=null,it=null;n.addEventListener("pointerdown",W=>{if(n.setPointerCapture?.(W.pointerId),_t.set(W.pointerId,[W.clientX,W.clientY]),_t.size===2){let[v,L]=[..._t.values()];it={d:Math.hypot(v[0]-L[0],v[1]-L[1]),z:Z.zoom},ht=null}else ht={x:W.clientX,y:W.clientY,lx:W.clientX,ly:W.clientY,m:!1,t:W.pointerType==="touch"}}),n.addEventListener("pointermove",W=>{if(!_t.has(W.pointerId))return;if(_t.set(W.pointerId,[W.clientX,W.clientY]),it&&_t.size===2){let[z,Q]=[..._t.values()];wt(it.z*Math.hypot(z[0]-Q[0],z[1]-Q[1])/it.d);return}if(!ht||Z.mode==="home")return;if(!ht.m){if(Math.hypot(W.clientX-ht.x,W.clientY-ht.y)<(ht.t?10:5))return;ht.m=!0}let v=pt(ht.lx,ht.ly),L=pt(W.clientX,W.clientY);if(ht.lx=W.clientX,ht.ly=W.clientY,!(!v||!L)){Z.moved=!0;for(let z of[rt,Tt])z.x=Math.max(-6,Math.min(6,Tt.x+v.x-L.x)),z.z=Math.max(-6,Math.min(6,Tt.z+v.z-L.z));te(),bt(),Ct()}});let ot=W=>{let v=ht;if(_t.delete(W.pointerId),_t.size<2&&(it=null),ht=null,v&&!v.m&&W.type==="pointerup"&&Z.mode!=="home"){let L=ut(pt(W.clientX,W.clientY));L!==null&&t?.(L)}};n.addEventListener("pointerup",ot),n.addEventListener("pointercancel",ot);function wt(W){Z.zoom=Math.max(.75,Math.min(3.2,W)),Math.abs(Z.zoom-1)<.04&&(Z.zoom=1),te(),bt(),Ct()}n.addEventListener("wheel",W=>{W.preventDefault(),Z.mode!=="home"&&wt(Z.zoom*Math.exp(-W.deltaY*.0013))},{passive:!1});let B=!1,at=0,st=!0,Mt=16,xt=!1,mt=()=>{s||(o.shadowMap.needsUpdate=!0)};function Ct(){!B&&!st&&(B=!0,requestAnimationFrame(re))}function re(){B=!1;let W=performance.now(),v=Math.min(120,W-at),L=!1;if(It.length){let z=It;It=[];for(let Q of z){let gt=(W-Q.t0)/Q.dur;gt<0?It.push(Q):gt>=1?(Q.step(1),Q.done?.()):(Q.step(gt),It.push(Q))}L=!0,mt()}Qt&&(kt.forEach((z,Q)=>{let gt=W/1e3*(Q?1.13:1);z.position.set(se[0]+(Q?-.4:.4)+Math.sin(gt*13+Q)*.16,.55+Math.abs(Math.sin(gt*9+Q*2))*.5,se[1]+Math.cos(gt*11+Q)*.16),z.rotation.set(gt*11,gt*8+Q,gt*6)}),L=!0,mt());{let z=1-Math.exp(-v/210),Q=rt.az-Tt.az;Q=Math.atan2(Math.sin(Q),Math.cos(Q)),Math.abs(rt.x-Tt.x)+Math.abs(rt.z-Tt.z)+Math.abs(Q)+Math.abs(rt.el-Tt.el)+Math.abs(rt.d-Tt.d)*.1>.004?(Tt.x+=(rt.x-Tt.x)*z,Tt.z+=(rt.z-Tt.z)*z,Tt.az+=Q*z,Tt.el+=(rt.el-Tt.el)*z,Tt.d+=(rt.d-Tt.d)*z,L=!0):Object.assign(Tt,rt),te()}o.render(l,h),L&&xt&&(Mt=Mt*.9+Math.min(W-at,400)*.1,Mt>42&&(a>1?(a=Math.max(1,a-.5),Mt=16,Xt()):Mt>54&&!s&&r&&dt())),at=W,xt=L,L&&Ct()}function dt(){s||(s=!0,i?.(),o.shadowMap.enabled=!1,u.castShadow=!1,l.traverse(W=>{for(let v of[W.material].flat())v&&(v.needsUpdate=!0)}),Ct())}s&&(u.castShadow=!1);function Xt(){let W=n.clientWidth,v=n.clientHeight;if(!W||!v)return;qt=W,Pt=v;let L=Z.inset;Z.port=qt-L.l-L.r<(Pt-L.t-L.b)*1.02,o.setPixelRatio(a),o.setSize(W,v,!1),Jt(),te(),mt(),Ct()}return addEventListener("resize",Xt),n.addEventListener("webglcontextrestored",()=>{mt(),Ct()}),{estate:N,people:tt,lead:vt,hop:Gt,jump:At,shakeDice:yt,showDice:St,hideDice:j,glow:H,setMode:Re,resetView:Yt,view:Z,cam:h,gl:o,scene:l,toks:O,get idle(){return!It.length&&!Qt},set rush(W){if(Rt=W,W){let v=It;It=[];for(let L of v)L.step(1),L.done?.()}},get rush(){return Rt},instant(){Object.assign(Tt,rt),te(),Ct()},setInset(W){let v=JSON.stringify(W);v!==Z.ik&&(Z.ik=v,Object.assign(Z.inset,W),Xt())},screenOf(W){let v=Ss(W),L=new $(v.x,0,v.z).project(h);return[(L.x+1)/2*qt,(1-L.y)/2*Pt]},start(){st=!1,Xt(),Object.assign(Tt,rt),te(),mt(),Ct()},render(){te(),mt(),o.render(l,h)},frameIt:Jt,wake:Ct,get light(){return s},sleep:Et}}var _u={};Fp(_u,{CELLS:()=>Bt,DECKS:()=>kn,GROUPS:()=>Zn,MIN:()=>ac,PROPS:()=>Ke,SEATS:()=>gi,act:()=>fc,actor:()=>zo,alive:()=>Ts,bot:()=>dc,botOffer:()=>cp,canBuild:()=>Es,canMort:()=>ko,canSell:()=>Oo,canTrade:()=>ws,cardsLeft:()=>fu,forced:()=>du,fresh:()=>lc,hasGroup:()=>En,houses:()=>xr,judgeOffer:()=>oc,liquid:()=>vr,merge:()=>gu,newGame:()=>cc,newerPerm:()=>mc,offerOk:()=>Li,owns:()=>Di,permOk:()=>pu,rank:()=>uc,rent:()=>hc,stamp:()=>mu,stuckHotel:()=>Bo,valid:()=>pc,worth:()=>_r});var gi=["s1","s2","s3","s4"],ac=6e4,dy=n=>JSON.parse(JSON.stringify(n)),lc=(n={})=>({n:1,tl:0,auc:"open",tt:0,h:null,seats:{s1:null,s2:null,s3:null,s4:null},on:!1,sv:0,q:0,pm:{v:0,open:!0,mute:[],ok:[]},re:[],sc:[0,0,0,0],...n,g:n.g??null}),cc=n=>({p:[0,1,2,3].map(()=>({c:Kd,at:0,j:0,k:[],out:0})),own:{},b:{},m:{},t:n,ph:"roll",dbl:0,again:!1,d:[0,0],x:null,a:null,aq:[],debts:[],then:null,dc:null,deck:{luck:[],chest:[]},of:[],card:null,mv:null,log:[],used:0,turns:0,win:null,done:[],first:n}),Ts=n=>n.p.map((t,e)=>e).filter(t=>!n.p[t].out),Di=(n,t,e)=>n.own[e]===t,En=(n,t,e)=>Tn(e).every(i=>n.own[i]===t),xr=n=>{let t=0,e=0;for(let i in n.b)n.b[i]===5?e++:t+=n.b[i];return{h:t,t:e}};function hc(n,t,e=7,i={}){let s=Bt[t],r=n.own[t];if(r==null||n.m[t])return 0;if(s.k==="rail")return nc[Tn(t).filter(l=>n.own[l]===r).length-1]*(i.twice?2:1);if(s.k==="util")return e*(i.ten||Tn(t).every(l=>n.own[l]===r)?10:4);let o=n.b[t]??0,a=Lo(t)[o];return!o&&En(n,r,t)?a*2:a}var Es=(n,t,e)=>{let i=Bt[e],s=n.b[e]??0,r=Tn(e),o=xr(n);return i.k==="land"&&En(n,t,e)&&!r.some(a=>n.m[a])&&s<5&&r.every(a=>(n.b[a]??0)>=s)&&(s===4?o.t<ec:o.h<dr)},Oo=(n,t,e)=>{let i=n.b[e]??0;return Di(n,t,e)&&i>0&&Tn(e).every(s=>(n.b[s]??0)<=i)&&(i<5||xr(n).h+4<=dr)},rp=(n,t)=>Tn(t).some(e=>Bt[t].k==="land"&&n.b[e]),Bo=(n,t,e)=>Di(n,t,e)&&n.b[e]===5&&xr(n).h+4>dr,ko=(n,t,e)=>Di(n,t,e)&&!n.m[e]&&!rp(n,e),ws=(n,t,e)=>Di(n,t,e)&&!rp(n,e),vr=(n,t)=>{let e=n.p[t].c;for(let i of Ke)Di(n,t,i)&&(e+=(n.b[i]??0)*(Bt[i].k==="land"?mn(i)/2:0),n.m[i]||(e+=di(i)));return e},_r=(n,t)=>{let e=n.p[t].c;for(let i of Ke)Di(n,t,i)&&(e+=(n.m[i]?di(i):Bt[i].p)+(n.b[i]??0)*(Bt[i].k==="land"?mn(i):0));return e},uc=n=>n.p.map((t,e)=>e).sort((t,e)=>(n.p[t].out||1e9)<(n.p[e].out||1e9)?1:(n.p[t].out||1e9)>(n.p[e].out||1e9)?-1:_r(n,e)-_r(n,t)),Ve=(n,t,e)=>{n.log.unshift({p:t,t:e}),n.log.length>24&&(n.log.length=24)};function bs(n,t,e,i,s){i<=0||n.p[t].out||(n.debts.length||n.p[t].c<i?n.debts.push({p:t,to:e,amt:i,why:s}):(n.p[t].c-=i,e!=null&&(n.p[e].c+=i)))}function np(n){for(;n.debts.length;){let t=n.debts[0];if(n.p[t.p].out||t.to!=null&&n.p[t.to].out&&(t.to=null,!1)){n.debts.shift();continue}if(n.p[t.p].c<t.amt||t.hold)break;n.p[t.p].c-=t.amt,t.to!=null&&(n.p[t.to].c+=t.amt),n.debts.shift()}if(!n.debts.length&&n.then){let t=n.then;n.then=null,t.k==="move"&&!n.p[t.p].out&&Fo(n,t.p,t.n)}}function op(n,t){let e=Ts(n);n.a={i:t,n:0,by:null,out:[],in:[]},n.ph="auc",e.length||(n.a=null)}function hu(n){if(n.aq.length){let t=n.aq.shift();op(n,t),Ve(n,null,`${Bt[t].n} \u0641\u064A \u0627\u0644\u0645\u0632\u0627\u062F`)}else n.a=null,n.ph=n.back??"end",n.back=null,n.p[n.t].out&&n.ph!=="over"&&lp(n)}function ip(n){let t=n.a;t&&(t.by!=null&&n.p[t.by].c>=t.n&&!n.p[t.by].out?(n.p[t.by].c-=t.n,n.own[t.i]=t.by,Ve(n,t.by,`\u0623\u062E\u0630 ${Bt[t.i].n} \u0645\u0646 \u0627\u0644\u0645\u0632\u0627\u062F \u0628\u0640${t.n}`),n.last={i:t.i,by:t.by,n:t.n,q:n.q0+1}):(Ve(n,null,`\u0645\u0627 \u0623\u062D\u062F \u0623\u062E\u0630 ${Bt[t.i].n}`),n.last={i:t.i,by:null,n:0,q:n.q0+1}),hu(n))}function py(n,t,e){let i=n.p[t],s=Ke.filter(o=>n.own[o]===t);for(let o of s)n.b[o]&&(i.c+=n.b[o]*mn(o)/2,delete n.b[o]);if(e!=null){n.p[e].c+=i.c,n.p[e].k.push(...i.k);for(let o of s)n.own[o]=e}else{for(let o of s)delete n.own[o],delete n.m[o];for(let o of i.k);n.aq.push(...s)}i.c=0,i.k=[],i.j=0,i.out=1+n.p.filter(o=>o.out).length,n.of=n.of.filter(o=>o.f!==t&&o.to!==t),n.debts=n.debts.filter(o=>o.p!==t);for(let o of n.debts)o.to===t&&(o.to=e);if(Ve(n,t,e!=null?"\u0623\u0641\u0644\u0633\u060C \u0648\u0623\u0645\u0644\u0627\u0643\u0647 \u0631\u0627\u062D\u062A \u0644\u0644\u064A \u064A\u0637\u0644\u0628\u0647":"\u0623\u0641\u0644\u0633\u060C \u0648\u0623\u0645\u0644\u0627\u0643\u0647 \u0641\u064A \u0627\u0644\u0645\u0632\u0627\u062F"),n.then?.p===t&&(n.then=null),Ts(n).length<=1)return lu(n);if(n.ph==="auc"){n.a?.by===t&&(n.a.by=null,n.a.n=0);return}n.back=n.t===t||n.ph==="draw"||n.ph==="buy"?"end":n.ph,n.t===t&&(n.again=!1),n.debts.length||hu(n)}function lu(n){n.ph="over",n.win=uc(n)[0],n.debts=[],n.a=null,n.aq=[],n.dc=null,n.of=[]}function uu(n,t){let e=n.p[t];n.mv={...n.mv?.q===n.q0+1?n.mv:{path:[]},p:t,q:n.q0+1,jump:iu,jail:1},e.at=iu,e.j=1,n.again=!1,n.ph="end"}function Fo(n,t,e,i={}){let s=n.p[t],r=[];for(let o=1;o<=Math.abs(e);o++)r.push((s.at+(e<0?-o:o)+fi)%fi);s.at=r.at(-1),n.mv={p:t,path:r,q:n.q0+1,...i.card?{card:1}:{}},e>0&&r.includes(0)&&(s.c+=jd,n.mv.go=1),my(n,t,i)}function my(n,t,e={}){let i=n.p[t],s=Bt[i.at];if(n.ph="end",s.p){let r=n.own[s.i];if(r==null){n.ph="buy";return}if(r!==t&&!n.m[s.i]){let o=hc(n,s.i,n.d[0]+n.d[1],e);n.x={k:"rent",p:t,o:r,i:s.i,n:o},Ve(n,t,`\u062F\u0641\u0639 ${o} \u0625\u064A\u062C\u0627\u0631 ${s.n}`),bs(n,t,r,o,`\u0625\u064A\u062C\u0627\u0631 ${s.n}`)}else r!==t&&(n.x={k:"free",p:t,i:s.i});return}s.k==="tax"?(n.x={k:"tax",p:t,i:s.i,n:s.v},Ve(n,t,`\u062F\u0641\u0639 ${s.v} ${s.n}`),bs(n,t,null,s.v,s.n)):s.k==="gojail"?(uu(n,t),Ve(n,t,"\u0631\u0627\u062D \u0627\u0644\u0633\u062C\u0646")):(s.k==="luck"||s.k==="chest")&&(n.ph="draw",n.dc={id:n.turns+"."+n.q0,k:s.k,p:t})}var ap=(n,t)=>{let e=n.p.flatMap(r=>r.k),i=kn[t].map((r,o)=>o).filter(r=>!(kn[t][r].free&&e.includes(t))),s=i.filter(r=>!n.deck[t].includes(r));return s.length?s:i},fu=ap;function gy(n,t,e,i){let s=kn[e][i],r=n.p[t],o=ap(n,e);(o.length<=1||!o.includes(i))&&(n.deck[e]=[]),n.deck[e]=[...n.deck[e].filter(c=>o.length>1||c===i),i],(o.length===kn[e].length||n.deck[e].length>=kn[e].length)&&(n.deck[e]=[i]),n.card={k:e,i,p:t,q:n.q0+1},n.mv=null,n.ph="end",Ve(n,t,`${e==="luck"?"\u062D\u0638":"\u0635\u0646\u062F\u0648\u0642"}: ${s.t}`);let a=Ts(n).filter(c=>c!==t);if(s.cash>0?r.c+=s.cash:s.cash<0&&bs(n,t,null,-s.cash,s.t),s.free&&r.k.push(e),s.jail)return uu(n,t);if(s.each>0)for(let c of a)bs(n,c,t,s.each,s.t);else if(s.each<0)for(let c of a)bs(n,t,c,-s.each,s.t);if(s.rep){let c=0;for(let h of Ke)n.own[h]===t&&n.b[h]&&(c+=n.b[h]===5?s.rep[1]:n.b[h]*s.rep[0]);c&&(n.card.n=c,bs(n,t,null,c,s.t))}if(s.back)return Fo(n,t,-s.back,{card:1});let l=s.go;if(s.near){l=r.at;do l=(l+1)%fi;while(Bt[l].k!==s.near)}l!=null&&Fo(n,t,(l-r.at+fi)%fi||fi,{card:1,twice:s.near==="rail",ten:s.near==="util"})}function lp(n){n.dbl=0,n.again=!1,n.card=null,n.x=null,n.d=[0,0];for(let t=0;t<4&&(n.t=(n.t+1)%4,!!n.p[n.t].out);t++);n.ph="roll",n.turns++,n.mv=null,n.of=n.of.filter(t=>n.turns-t.at<5)}var sp=(n,t,e)=>e&&Number.isInteger(e.c)&&e.c>=0&&Array.isArray(e.i)&&new Set(e.i).size===e.i.length&&e.i.length<=28&&e.i.every(i=>Ke.includes(i))&&Number.isInteger(e.j)&&e.j>=0&&e.c<=n.p[t].c&&e.j<=n.p[t].k.length&&e.i.every(i=>ws(n,t,i)),Li=(n,t)=>t.f!==t.to&&n.p[t.f]&&n.p[t.to]&&!n.p[t.f].out&&!n.p[t.to].out&&sp(n,t.f,t.give)&&sp(n,t.to,t.take)&&t.give.c+t.give.i.length+t.give.j+t.take.c+t.take.i.length+t.take.j>0;function _y(n,t){let e=n.p[t.f],i=n.p[t.to];e.c+=t.take.c-t.give.c,i.c+=t.give.c-t.take.c;for(let s of t.give.i)n.own[s]=t.to;for(let s of t.take.i)n.own[s]=t.f;i.k.push(...e.k.splice(0,t.give.j)),e.k.push(...i.k.splice(0,t.take.j)),i.k.length>t.give.j&&t.take.j}function fc(n,t,e){if(!n.g||!e||typeof e.t!="string")return null;let i=dy(n),s=i.g,r=s.p[t];if(s.ph==="over"||!(e.t[0]==="$")&&(!r||r.out))return null;if(e.id){if(s.done.includes(e.id))return null;s.done=[...s.done,e.id].slice(-24)}s.q0=n.q;let a=e.i,l=()=>(np(s),i.q=n.q+1,typeof e.ms=="number"&&(s.used+=Math.max(0,Math.min(e.ms,6e5))),i),c=s.debts[0],h=s.t===t;switch(e.t){case"build":return c||!Es(s,t,a)||r.c<mn(a)||s.ph==="auc"?null:(r.c-=mn(a),s.b[a]=(s.b[a]??0)+1,s.mv=null,Ve(s,t,`\u0628\u0646\u0649 ${s.b[a]===5?"\u0641\u0646\u062F\u0642":"\u0628\u064A\u062A"} \u0641\u064A ${Bt[a].n}`),l());case"sell":if(!Oo(s,t,a)){if(!Bo(s,t,a))return null;for(let u of Tn(a))s.b[u]&&(r.c+=s.b[u]*mn(u)/2,delete s.b[u]);return Ve(s,t,`\u0628\u0627\u0639 \u0645\u0628\u0627\u0646\u064A ${Zn[Bt[a].g].n} \u0643\u0644\u0647\u0627`),l()}return r.c+=mn(a)/2,--s.b[a]||delete s.b[a],Ve(s,t,`\u0628\u0627\u0639 ${s.b[a]===4?"\u0641\u0646\u062F\u0642":"\u0628\u064A\u062A"} \u0641\u064A ${Bt[a].n}`),l();case"mort":return ko(s,t,a)?(s.m[a]=1,r.c+=di(a),Ve(s,t,`\u0631\u0647\u0646 ${Bt[a].n}`),l()):null;case"free":return!Di(s,t,a)||!s.m[a]||r.c<ys(a)||c&&c.p===t?null:(delete s.m[a],r.c-=ys(a),Ve(s,t,`\u0641\u0643 \u0631\u0647\u0646 ${Bt[a].n}`),l());case"raise":return!c||c.p!==t?null:(xy(s,t,c.amt),l());case"bust":return!c||c.p!==t||vr(s,t)>=c.amt?null:(py(s,t,c.to),s.ph!=="over"&&(np(s),!s.debts.length&&s.ph!=="auc"&&(s.aq.length||s.p[s.t].out)&&hu(s)),l());case"offer":{let u={id:String(e.oid??"").slice(0,12)||"o"+n.q,f:t,to:e.to,give:e.give,take:e.take};if(!Li(s,u))return null;if(e.re){let f=s.of.find(d=>d.id===e.re);if(!f||f.to!==t||f.f!==u.to)return null;s.of=s.of.filter(d=>d!==f)}return u.at=s.turns,e.mark&&(s.asked={...s.asked??{},[t]:s.turns}),s.of=[...s.of.filter(f=>f.f!==t),u].slice(-4),s.mv=null,l()}case"yes":{let u=s.of.find(f=>f.id===e.oid);return!u||u.to!==t?null:(s.of=s.of.filter(f=>f!==u),Li(s,u)?(_y(s,u),s.of=s.of.filter(f=>Li(s,f)),s.tr={id:u.id,f:u.f,to:t,ok:1},Ve(s,u.f,"\u0633\u0648\u0651\u0649 \u0635\u0641\u0642\u0629 \u0645\u0639"),s.log[0].w=t,l()):(s.tr={id:u.id,f:u.f,to:t,ok:0},Ve(s,t,"\u0627\u0644\u0635\u0641\u0642\u0629 \u0645\u0627 \u062A\u0645\u062A: \u062A\u063A\u064A\u0651\u0631\u062A \u0627\u0644\u0623\u0645\u0644\u0627\u0643 \u0623\u0648 \u0627\u0644\u0641\u0644\u0648\u0633"),l()))}case"no":{let u=s.of.find(f=>f.id===e.oid);return!u||u.to!==t&&u.f!==t?null:(s.of=s.of.filter(f=>f!==u),u.to===t&&(s.tr={id:u.id,f:u.f,to:t,ok:-1}),l())}case"bid":{let u=s.a,f=e.n;return!u||n.auc!=="open"||!Number.isInteger(f)||f<=u.n||f>r.c||u.by===t||u.out.includes(t)?null:(u.n=f,u.by=t,l())}case"seal":{let u=s.a,f=e.n;return!u||n.auc!=="shut"||!Number.isInteger(f)||f<0||f>r.c||u.in.includes(t)?null:(u.in.push(t),l())}case"pass":{let u=s.a;return!u||n.auc!=="open"||u.by===t||u.out.includes(t)?null:(u.out.push(t),Ts(s).every(f=>f===u.by||u.out.includes(f))&&ip(s),l())}case"$close":if(!s.a)return null;if(Array.isArray(e.bids)){let u=null;for(let f of e.bids)!s.p[f.p].out&&f.n>0&&f.n<=s.p[f.p].c&&(!u||f.n>u.n)&&(u=f);u&&(s.a.by=u.p,s.a.n=u.n)}return ip(s),l();case"$over":return lu(s),l();case"$reseal":return s.a?(s.a.in=[],l()):null;case"$dc":return s.dc={...s.dc,...e.dc},i.q=n.q+1,i}if(c&&e.t!=="$end")return null;switch(e.t){case"bail":return!h||s.ph!=="roll"||!r.j||r.c<Qi?null:(r.c-=Qi,r.j=0,Ve(s,t,"\u062F\u0641\u0639 \u0665\u0660 \u0648\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0633\u062C\u0646"),l());case"use":return!h||s.ph!=="roll"||!r.j||!r.k.length?null:(r.k.shift(),r.j=0,Ve(s,t,"\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0633\u062C\u0646 \u0628\u0627\u0644\u0628\u0637\u0627\u0642\u0629"),l());case"roll":return!h||s.ph!=="roll"?null:(s.ph="draw",s.dc={id:s.turns+"."+n.q,k:"dice",p:t,h:typeof e.h=="string"?e.h.slice(0,64):null},s.card=null,s.x=null,s.mv=null,l());case"$dice":{if(s.ph!=="draw"||s.dc?.k!=="dice")return null;let[u,f]=e.d,d=s.t,g=s.p[d],S=u===f,p=g.j;return s.d=[u,f],s.pf=e.pf??null,s.dc=null,s.mv=null,s.roll=(s.roll??0)+1,p?S?(g.j=0,Ve(s,d,"\u062A\u0633\u0627\u0648\u064A \u0627\u0644\u0646\u0631\u062F\u064A\u0646\u060C \u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0633\u062C\u0646"),Fo(s,d,u+f),s.again=!1,l()):p<3?(g.j++,s.ph="end",s.x={k:"stay",p:d,n:3-p},l()):(g.j=0,Ve(s,d,"\u062B\u0627\u0644\u062B \u0645\u062D\u0627\u0648\u0644\u0629\u060C \u062F\u0641\u0639 \u0665\u0660 \u0648\u0637\u0644\u0639"),s.then={k:"move",p:d,n:u+f},bs(s,d,null,Qi,"\u0627\u0644\u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0633\u062C\u0646"),s.ph="end",l()):(s.dbl=S?s.dbl+1:0,s.dbl===3?(Ve(s,d,"\u062B\u0627\u0644\u062B \u062A\u0633\u0627\u0648\u064A \u0648\u0631\u0627 \u0628\u0639\u0636\u060C \u0631\u0627\u062D \u0627\u0644\u0633\u062C\u0646"),uu(s,d),s.x={k:"three",p:d},l()):(s.again=S,Fo(s,d,u+f),l()))}case"$card":{if(s.ph!=="draw"||!kn[s.dc?.k]||!kn[s.dc.k][e.i])return null;let{k:u,p:f}=s.dc;return s.dc=null,s.pf=e.pf??null,s.roll=(s.roll??0)+1,gy(s,f,u,e.i),l()}case"buy":return!h||s.ph!=="buy"||r.c<Bt[r.at].p?null:(r.c-=Bt[r.at].p,s.own[r.at]=t,s.ph="end",s.mv=null,Ve(s,t,`\u0627\u0634\u062A\u0631\u0649 ${Bt[r.at].n}`),l());case"skip":return!h||s.ph!=="buy"?null:(s.mv=null,s.back="end",s.aq=[],op(s,r.at),Ve(s,t,`${Bt[r.at].n} \u0631\u0627\u062D\u062A \u0644\u0644\u0645\u0632\u0627\u062F`),l());case"end":return!h||s.ph!=="end"||s.a?null:n.tl&&s.used>=n.tl*ac?(lu(s),s.time=1,l()):s.again&&!r.j?(s.again=!1,s.ph="roll",s.card=null,s.x=null,s.mv=null,l()):(lp(s),l())}return null}function xy(n,t,e){for(let i=0;i<200&&n.p[t].c<e;i++){let s=Ke.filter(o=>Oo(n,t,o)).sort((o,a)=>mn(o)-mn(a))[0],r=Ke.filter(o=>ko(n,t,o)).sort((o,a)=>En(n,t,o)-En(n,t,a)||Bt[o].p-Bt[a].p)[0];if(r!=null&&!En(n,t,r))n.m[r]=1,n.p[t].c+=di(r);else if(s!=null)n.p[t].c+=mn(s)/2,--n.b[s]||delete n.b[s];else if(r!=null)n.m[r]=1,n.p[t].c+=di(r);else{let o=Ke.find(a=>Bo(n,t,a));if(o==null)break;for(let a of Tn(o))n.b[a]&&(n.p[t].c+=n.b[a]*mn(a)/2,delete n.b[a])}}}var rc=(n,t,e,i=[])=>{let s=Bt[e],r=Tn(e),o=r.filter(l=>n.own[l]===t||i.includes(l)).length,a=n.m[e]?s.p*.55:s.p;return s.k==="rail"?a*(.9+.25*o):s.k==="util"?a*(.8+.2*o):a*(o>=r.length?2.6:o===r.length-1&&r.length>2?1.35:1)},vy=(n,t,e,i,s)=>{let r={...n,own:{...n.own}};for(let a of s)delete r.own[a];let o=0;for(let a of i)r.own[a]=t;for(let a of i)o+=rc(r,t,a);for(let a of s)o-=rc(n,t,a);return o},yy=(n,t,e)=>Tn(e).every(s=>s===e||n.own[s]===t);function oc(n,t,e){let i=e===t.f?t.take:t.give,s=e===t.f?t.give:t.take,r=e===t.f?t.to:t.f,o=vy(n,e,t,i.i,s.i)+i.c-s.c+(i.j-s.j)*45;for(let a of s.i)Bt[a].k==="land"&&yy(n,r,a)&&(o-=Bt[a].p*.9);return o}function dc(n,t,e=Math.random){let i=n.g,s=i.p[t];if(i.ph==="over"||s.out)return null;let r=i.of.find(l=>l.to===t);if(r)return{t:Li(i,r)&&oc(i,r,t)>20?"yes":"no",oid:r.id};let o=i.debts[0];if(o)return o.p!==t?null:vr(i,t)<o.amt?{t:"bust"}:{t:"raise"};if(i.a){let l=i.a,c=Math.floor(Math.min(s.c-40,rc(i,t,l.i,[l.i])*(.82+.1*((t*7+l.i)%4))));if(n.auc==="shut")return l.in.includes(t)?null:{t:"seal",n:Math.max(0,Math.round(c*(.75+e()*.25)))};if(l.by===t||l.out.includes(t))return null;let h=l.n+(c-l.n>120?40:c-l.n>40?15:5);return h<=c?{t:"bid",n:Math.max(5,h)}:{t:"pass"}}if(i.t!==t)return null;let a=120+(i.turns>60?130:40);if(i.ph==="buy")return{t:s.c-Bt[s.at].p>=40&&(s.c>=Bt[s.at].p+90||rc(i,t,s.at,[s.at])>Bt[s.at].p)?"buy":"skip"};if(i.ph==="roll"||i.ph==="end"){let l=Ke.filter(h=>Bt[h].k==="land"&&Es(i,t,h)&&s.c-mn(h)>=a).sort((h,u)=>((i.b[h]??0)<3?0:1)-((i.b[u]??0)<3?0:1)||Bt[u].r-Bt[h].r)[0];if(l!=null)return{t:"build",i:l};let c=Ke.filter(h=>Di(i,t,h)&&i.m[h]&&s.c-ys(h)>=a+(En(i,t,h)?0:150)).sort((h,u)=>En(i,t,u)-En(i,t,h)||Bt[u].p-Bt[h].p)[0];if(c!=null)return{t:"free",i:c}}if(i.ph==="roll"){if(s.j){let l=i.turns>80;if(s.k.length&&!l)return{t:"use"};if(!l&&s.c>Qi+150)return{t:"bail"}}return{t:"roll"}}return i.ph==="end"?cp(n,t,e)??{t:"end"}:null}function cp(n,t,e=Math.random){let i=n.g;if(i.of.some(r=>r.f===t)||(i.asked?.[t]??-9)>i.turns-10||e()>.45)return null;let s=null;for(let r of Ke){let o=i.own[r];if(o==null||o===t||i.p[o].out||!ws(i,o,r)||Bt[r].k!=="land")continue;let a=Tn(r);if(a.filter(c=>i.own[c]===t).length!==a.length-1||a.some(c=>i.b[c]))continue;let l=[null,...Ke.filter(c=>ws(i,t,c)&&!a.includes(c)&&!En(i,t,c))];for(let c of l){let h=Math.max(0,i.p[t].c-160);for(let u of[0,.3,.6,1]){let f=Math.min(h,Math.round(Bt[r].p*2.2*u/10)*10),d={f:t,to:o,give:{c:f,i:c==null?[]:[c],j:0},take:{c:0,i:[r],j:0}};if(!Li(i,d))continue;let g=oc(i,d,t),S=oc(i,d,o);g>30&&S>25&&(!s||g+S>s.v)&&(s={v:g+S,o:d})}}}return s&&{t:"offer",to:s.o.to,give:s.o.give,take:s.o.take,mark:1}}function du(n,t){let e=n.g,i=e.debts[0];return i?i.p===t?vr(e,t)<i.amt?{t:"bust"}:{t:"raise"}:null:e.t!==t||e.a?null:e.ph==="roll"?{t:"roll"}:e.ph==="buy"?{t:"skip"}:e.ph==="end"?{t:"end"}:null}var zo=n=>n.debts.length?n.debts[0].p:n.a?null:n.t,ts=Number.isInteger,Sy=n=>n===null||typeof n?.id=="string"&&n.id.length<24&&typeof n.nm=="string"&&n.nm.length<24,pu=n=>!!n&&ts(n.v)&&n.v>=0&&typeof n.open=="boolean"&&[n.mute,n.ok].every(t=>Array.isArray(t)&&t.length<80&&t.every(e=>typeof e=="string"&&e.length<24)),My=n=>n===null||n&&Array.isArray(n.p)&&n.p.length===4&&n.p.every(t=>ts(t.c)&&t.c>=0&&ts(t.at)&&t.at>=0&&t.at<fi&&Array.isArray(t.k))&&ts(n.t)&&n.t>=0&&n.t<4&&typeof n.ph=="string"&&n.own&&n.b&&n.m&&Array.isArray(n.debts)&&Array.isArray(n.of)&&Array.isArray(n.log)&&Array.isArray(n.aq)&&n.deck&&Object.entries(n.own).every(([t,e])=>Ke.includes(+t)&&ts(e)&&e>=0&&e<4),pc=n=>!!n&&ts(n.n)&&n.n>0&&ts(n.q)&&n.q>=0&&[0,60,90].includes(n.tl)&&["open","shut"].includes(n.auc)&&[0,60].includes(n.tt)&&ts(n.sv)&&n.seats&&gi.every(t=>Sy(n.seats[t]))&&My(n.g)&&Array.isArray(n.re)&&pu(n.pm),mu=n=>[n.n,n.sv,n.q,n.re.length,n.pm.v,n.g?1:0].join("."),cu=(n,t)=>JSON.stringify(t)<JSON.stringify(n)?t:n,mc=(n,t)=>pu(t)?t.v>n.v?t:t.v<n.v?n:cu(n,t):n;function gu(n,t){if(!pc(t))return n;let e=r=>({seats:r.seats,sv:r.sv,on:r.on,tl:r.tl,auc:r.auc,tt:r.tt,h:r.h}),i={...t.sv>n.sv?e(t):t.sv<n.sv?e(n):cu(e(n),e(t)),pm:mc(n.pm,t.pm)};return n.n!==t.n?{...t.n>n.n?t:n,...i}:{...t.q!==n.q?t.q>n.q?t:n:!n.g!=!t.g?n.g?n:t:cu(n.g,t.g)===n.g?n:t,...i,re:[...new Set([...n.re,...t.re])].sort()}}var by=new TextEncoder,hp=n=>[...n].map(t=>t.toString(16).padStart(2,"0")).join(""),up=async n=>new Uint8Array(await crypto.subtle.digest("SHA-256",by.encode(n))),Go=()=>hp(crypto.getRandomValues(new Uint8Array(16))),As=(n,t)=>typeof n=="string"&&n.length===t&&/^[0-9a-f]+$/.test(n),Vo=async n=>hp(await up("darb-commit:"+n));async function*fp(n,t,e,i){for(let s=0;;s++)yield*await up(`darb-draw:${n}:${t}:${e}:${i}:${s}`)}async function xu(n,t,e){let i=[];for await(let s of fp("dice",n,t,e))if(s<252&&(i.push(s%6+1),i.length===2))return i}async function vu(n,t,e,i,s){let r=256-256%s;for await(let o of fp(n,t,e,i))if(o<r)return o%s}async function dp(n){if(!As(n.r1,32)||!As(n.r2,32)||await Vo(n.r1)!==n.h)return!1;if(n.k==="dice"){let e=await xu(n.id,n.r1,n.r2);return e[0]===n.d[0]&&e[1]===n.d[1]}let t=n.l?.length;return t>0&&t<=16&&n.l[await vu(n.k,n.id,n.r1,n.r2,t)]===n.i}var Rs={first:14e3,next:8e3,shut:22e3};function pp({A:n,ready:t,rid:e,toast:i,k:s=1}){let r=()=>performance.now(),o=j=>gi.indexOf(n.seatOf(j)),a=()=>gi.indexOf(n.mySeat()),l=()=>n.S.g,c=j=>{let H=n.S.seats[gi[j]];return!!H&&n.alive(H.id)&&(H.id===n.me||!!n.peers.get(H.id)?.in)},h=()=>[0,1,2,3].filter(c),u=j=>!n.S.seats[gi[j]],f=j=>u(j)||!c(j)&&n.goneFor(n.S.seats[gi[j]].id)>8e3,d=()=>n.entered&&n.links>0&&n.amBoss()&&r()-n.bornAt>(n.S.q?2500:0),g=r(),S=!1,p=null,_=0,b=0,R="",w=0,P={k:"",at:0},C={k:"",at:0},m="",x=!1,E={},T=new Map;function A(j){return g=r(),n.commit(j),!0}function F(j,H){let Z=fc(n.S,j,{...H,ms:Math.round(r()-g)});return Z?A(Z):!1}function V(j){return j={...j,id:e(6)},d()?N(a(),j)||(i("\u0645\u0627 \u062A\u0645\u062A\u060C \u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0648\u0636\u0639"),!1):(p={a:j,at:r(),n:1},n.send("q",{a:j}),!0)}function N(j,H){if(j<0||typeof H?.t!="string"||H.t[0]==="$")return!1;if(H.t==="again")return O(j);if(H.t==="seal"){let Z=yt();if(!Z)return!1;let rt=F(j,{...H});return rt&&T.set(Z+":"+j,H.n),rt}return H.t==="roll"&&!As(H.h,64)&&(H={...H,h:null}),F(j,H)}function O(j){if(l()?.ph!=="over")return!1;let H=[...new Set([...n.S.re,j])];if(h().every(rt=>H.includes(rt))){let rt=[...n.S.sc];return rt[l().win]++,A({...n.S,n:n.S.n+1,q:0,re:[],sc:rt,g:cc(Math.floor(Math.random()*4))})}return n.commit({...n.S,re:H}),!0}function k(j,H,Z){if(j==="q"&&d()){let rt=o(Z);if(rt<0||!H.a)return;if(l()?.done.includes(H.a.id))return n.publish();N(rt,H.a)||n.send("r",{id:H.a.id,to:Z})}else j==="r"?p&&H.id===p.a.id&&H.to===n.me&&(p=null,i("\u0645\u0627 \u062A\u0645\u062A\u060C \u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0648\u0636\u0639"),n.hud()):j==="d"&&d()&&Gt(o(Z),H)}let D=new Map;try{for(let[j,H]of JSON.parse(sessionStorage.getItem("darb:sec")??"[]"))D.set(j,H)}catch{}let q=()=>{try{sessionStorage.setItem("darb:sec",JSON.stringify([...D].slice(-8)))}catch{}};async function X(){let j=Go(),H=await Vo(j);return D.set(H,j),q(),H}let tt=new Map,ct=j=>(tt.has(j)||tt.set(j,Go()),tt.get(j)),vt="",It=new Set;async function nt(){let j=l(),H=j?.dc,Z=a();if(!H||Z<0||j.ph!=="draw"||j.debts.length||!n.entered)return;let rt=`${H.id}|${H.c}|${!!H.h}|${H.w}|${!!H.r2}`;It.has(rt)||(It.add(rt),setTimeout(()=>It.delete(rt),1100),vt=rt,H.c===Z&&!H.h?Et({id:H.id,h:await X()}):H.w===Z&&H.h&&!H.r2?Et({id:H.id,r2:ct(H.id)}):H.c===Z&&H.h&&H.r2&&D.has(H.h)&&Et({id:H.id,r1:D.get(H.h)}))}let Et=j=>d()?Gt(a(),j):n.send("d",j),Rt=j=>n.commit(fc(n.S,0,{t:"$dc",dc:j}));async function Gt(j,H){let Z=l(),rt=Z?.dc;if(!(!rt||j<0||H.id!==rt.id||Z.ph!=="draw"||Z.debts.length)){if(H.h&&j===rt.c&&!rt.h&&As(H.h,64))return Rt({h:H.h});if(H.r2&&j===rt.w&&rt.h&&!rt.r2&&As(H.r2,32))return Rt({r2:H.r2});H.r1&&j===rt.c&&rt.r2&&As(H.r1,32)&&await Vo(H.r1)===rt.h&&At(rt,H.r1)}}async function At(j,H,Z){if(!x){x=!0;try{let{k:rt,id:Tt,h:qt,r2:Pt,c:U,w:fe}=j,Jt={k:rt,id:Tt,h:qt,r1:H,r2:Pt,c:U,w:fe,...Z?{solo:1}:{}},te=rt==="dice"?null:fu(l(),rt),bt=rt==="dice"?{t:"$dice",d:await xu(Tt,H,Pt)}:{t:"$card",i:te[await vu(rt,Tt,H,Pt,te.length)]};if(l()?.dc?.id!==Tt||!d())return;F(l().t,{...bt,pf:rt==="dice"?{...Jt,d:bt.d}:{...Jt,l:te,i:bt.i}})}finally{x=!1}}}function $t(){let j=l(),H=h(),Z=j.dc,rt=JSON.stringify(Z);rt!==R&&(R=rt,w=r());let Tt=r()-w;if(H.length<=1){!x&&Tt>60&&(async()=>{let U=Go(),fe=Go();At({...Z,h:await Vo(U),r2:fe,c:j.t,w:j.t},U,1)})();return}let qt=Z.id.split("#")[0],Pt=(...U)=>H.find(fe=>!U.includes(fe));if(Z.c==null){let U=H.includes(j.t)?j.t:Pt(),fe=Pt(U);return Rt({c:U,w:fe,h:U===j.t?Z.h??null:null,r2:null,tried:[]})}if(!H.includes(Z.c)){let U=Pt(Z.c,Z.w)??Pt(Z.c);return Rt({id:qt+"#"+((Z.no??0)+1),no:(Z.no??0)+1,c:U,w:Pt(U),h:null,r2:null,tried:[]})}if(!Z.h){if(Tt>5e3&&H.length>2){let U=Pt(Z.c,Z.w)??Pt(Z.c);Rt({id:qt+"#"+((Z.no??0)+1),no:(Z.no??0)+1,c:U,w:Pt(U),h:null,r2:null,tried:[],late:Z.c})}return}if(!Z.r2){if(!H.includes(Z.w)||Tt>2e3){let U=[...Z.tried??[],Z.w],fe=Pt(Z.c,...U);fe!==void 0?Rt({w:fe,tried:U}):H.filter(Jt=>Jt!==Z.c).length>1&&Rt({w:Pt(Z.c),tried:[]})}return}if(Tt>5e3&&H.length>2){let U=Pt(Z.c,Z.w);Rt({id:qt+"#"+((Z.no??0)+1),no:(Z.no??0)+1,c:U,w:Z.w,h:null,r2:null,tried:[],late:Z.c})}}let _e=new Map,kt="",Qt=0,se=0;async function ft(){let j=l();if(!j)return;if(j.dc?.h){let Pt=_e.get(j.dc.id)??{};_e.set(j.dc.id,{h:Pt.h??j.dc.h,r2:Pt.r2??j.dc.r2}),_e.size>30&&_e.delete(_e.keys().next().value)}let H=j.pf;if(!H||H.id===kt)return;let Z=!kt;kt=H.id;let rt=_e.get(H.id),Tt=a();await dp(H)&&(!rt||(!rt.h||rt.h===H.h)&&(!rt.r2||rt.r2===H.r2))&&(H.solo||H.w!==Tt||!tt.has(H.id)||tt.get(H.id)===H.r2)?se++:Z||(Qt++,i("\u062A\u0646\u0628\u064A\u0647: \u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u0646\u0631\u062F \u0645\u0627 \u0637\u0627\u0628\u0642\u062A \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0645\u0631\u0633\u0644\u0629",6e3))}let yt=()=>{let j=l()?.a;return j&&`${n.S.n}.${l().turns}.${j.i}.${l().aq.length}`};function St(){p&&l()?.done.includes(p.a.id)&&(p=null),p&&r()-p.at>1300&&(++p.n>8?(p=null,i("\u0645\u0627 \u0648\u0635\u0644 \u0627\u0644\u0637\u0644\u0628. \u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629"),n.hud()):(p.at=r(),n.send("q",{a:p.a}))),nt();let j=d();j&&!S&&(g=r()),S=j;let H=n.S,Z=H.g;if(!j)return;if(H.on&&!Z)return A({...H,q:H.q+1,g:cc(Math.floor(Math.random()*4))});if(!Z)return;if(Z.ph==="over"){H.re.length&&h().every(Pt=>H.re.includes(Pt))&&O(H.re[0]);return}if(Z.ph==="draw"&&!Z.debts.length)return $t();if(!t()){b=r();return}let rt=r()-b;if(Z.a){let Pt=yt(),U=Pt+Z.a.n+Z.a.by;P.k!==U&&(P={k:U,at:r(),key:Pt});let fe=r()-P.at;if(H.auc==="shut"){let Jt=Ts(Z);if(Z.a.in.some(te=>!T.has(Pt+":"+te)))return void F(0,{t:"$reseal"});if(Jt.every(te=>Z.a.in.includes(te))||fe>Rs.shut*s)return void F(0,{t:"$close",bids:Z.a.in.map(te=>({p:te,n:T.get(Pt+":"+te)}))})}else if(fe>(Z.a.by==null?Rs.first:Rs.next)*s)return void F(0,{t:"$close"})}let Tt=zo(Z),qt=`${H.n}.${Z.turns}.${Z.dbl}.${Tt}.${!!Z.a}`;if(C.k!==qt&&(C={k:qt,at:r()},m=""),H.tt&&Tt!==null&&!f(Tt)&&r()-C.at>H.tt*1e3&&(m=qt),!(rt<250*s||r()<_)){if(m===qt){let Pt=du(H,Tt);Pt&&(_=r()+800,F(Tt,Pt));return}for(let Pt of[...[0,1,2,3].filter(U=>U!==Tt),Tt].filter(U=>U!==null&&f(U)&&!Z.p[U].out).sort(()=>Z.a?Math.random()-.5:0)){let U=dc(H,Pt);if(U&&!u(Pt)&&["yes","no","offer"].includes(U.t)&&(U=U.t==="offer"?{t:"end"}:dc({...H,g:{...Z,of:[]}},Pt)),U?.t==="offer"&&!u(Pt)&&(U={t:"end"}),!U)continue;let fe={roll:700,buy:800,skip:800,end:Z.x||Z.card?1500:800,bid:900+Math.random()*1300,pass:700+Math.random()*900,seal:800,yes:1500,no:1500}[U.t]??700;E.q!==H.q&&(E={q:H.q});let Jt=Pt+U.t;if(E[Jt]??(E[Jt]={at:r(),wait:fe*s}),!(r()-E[Jt].at<E[Jt].wait)){U.t==="seal"&&T.set(yt()+":"+Pt,U.n),F(Pt,U);return}}}}return setInterval(St,120),{request:V,onMsg:k,check:ft,seal:X,tick:St,humans:h,auto:f,here:c,rules:d,get pending(){return!!p},get stats(){return{good:se,bad:Qt}},get turnAt(){return C.at},asked:()=>vt}}var gn,Kn=()=>{try{return gn??(gn=new(window.AudioContext||window.webkitAudioContext)),gn.state==="suspended"&&gn.resume(),gn.state!=="closed"}catch{return!1}};function ns(n,t,e,i,s="sine",r=n){let o=gn.createOscillator(),a=gn.createGain();o.type=s,o.frequency.setValueAtTime(n,t),o.frequency.exponentialRampToValueAtTime(r,t+e),a.gain.setValueAtTime(i,t),a.gain.exponentialRampToValueAtTime(1e-4,t+e),o.connect(a).connect(gn.destination),o.start(t),o.stop(t+e)}var gc;function es(n,t,e,i,s=1){if(!gc){let l=gn.sampleRate*.5|0;gc=gn.createBuffer(1,l,gn.sampleRate);let c=gc.getChannelData(0);for(let h=0;h<l;h++)c[h]=Math.random()*2-1}let r=gn.createBufferSource(),o=gn.createBiquadFilter(),a=gn.createGain();r.buffer=gc,o.type="bandpass",o.frequency.value=i,o.Q.value=s,a.gain.setValueAtTime(e,n),a.gain.exponentialRampToValueAtTime(1e-4,n+t),r.connect(o).connect(a).connect(gn.destination),r.start(n,Math.random()*.2,t)}var _i=()=>gn.currentTime,yr=(n,t,e=.1,i="triangle")=>{if(!Kn())return;let s=_i();n.forEach((r,o)=>ns(r,s+o*t,.34,e,i,r))},We={unlock:Kn,shake(){if(!Kn())return;let n=_i();for(let t=0;t<6;t++)es(n+t*.085+Math.random()*.03,.035,.24,2300+Math.random()*1400,2)},dice(){if(!Kn())return;let n=_i();for(let[t,e]of[[0,.5],[.11,.4],[.25,.3],[.36,.22],[.5,.14]])es(n+t,.03,e,1700,1.4),ns(260,n+t,.04,e*.3,"triangle",190)},step(){if(!Kn())return;let n=_i();es(n,.03,.24,1300,2),ns(340,n,.05,.09,"triangle",240)},cash(){if(!Kn())return;let n=_i();for(let[t,e]of[[0,2100],[.06,2650],[.12,3150]])ns(e,n+t,.14,.055,"sine",e*.99)},pay(){if(!Kn())return;let n=_i();ns(520,n,.12,.09,"triangle",420),ns(390,n+.1,.18,.09,"triangle",300)},card(){if(!Kn())return;let n=_i();es(n,.12,.22,3600,.8),es(n+.09,.06,.18,1800,1)},build(){if(!Kn())return;let n=_i();for(let t of[0,.13,.26])es(n+t,.04,.4,900,1.5),ns(190,n+t,.06,.18,"triangle",120)},jail(){if(!Kn())return;let n=_i();for(let t of[0,.14])es(n+t,.3,.25,2600,6),ns(150,n+t,.25,.22,"sawtooth",90)},bid(){yr([660],.1,.08)},turn(){yr([523,784],.12,.09)},join(){yr([392,440,587],.11)},win(){yr([523,659,784,1047],.13)},lose(){yr([392,330,262],.17)},tick(){Kn()&&es(_i(),.03,.2,2400,3)},offer(){yr([587,740],.09,.08)}};var ss=null,is=[],Ho=!1,yu=-1,Su=0,Mu=!1,bu={k:"",at:0},wu={k:"",at:0},vc=null,Eu=0,de=null,mp=null;var gp="",_p=!1,xp=-1,vp=null;var Ae=()=>lt.S.g,on=()=>ss??lt.S.g,rs=gi,he=()=>rs.indexOf(lt.mySeat()),Ie=n=>lt.nameOf(rs[n]),$o=()=>!Ho&&!is.length,le=n=>ei(String(n)),Cs=()=>lt.S.on&&!!Ae()&&Ae().ph!=="over",wy=matchMedia("(prefers-reduced-motion: reduce)").matches,qo=()=>lt.entered&&Cs()&&he()>=0&&!Ae().p[he()].out&&$o()&&!Xe.pending,ge=ep(Kt("#board"),{light:(window.GAME_CFG??{}).light??(Date.now()-(qe.get("lite")??0)<6048e5||(navigator.deviceMemory??8)<=2),auto:(window.GAME_CFG??{}).light===void 0,onLite(){qe.set("lite",Date.now())},onCell(n){We.unlock(),lt.voice?.unlock(),vc=n,ge.glow(n),lt.backTo=null,lt.show("cell")},onView({off:n,top:t}){Kt("#reset").classList.toggle("show",n&&!!lt.room),ti("#flip",t?"\u0642\u0631\u0651\u0628":"\u0645\u0646 \u0641\u0648\u0642")}});function Ty({boot:n}){let t=lt.S;if(t.on&&!Mu&&(Mu=!0,lt.sheet==="invite"&&!lt.backTo&&lt.show(null),lt.entered&&!n&&(lt.toast("\u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629"),We.join()),he()>=0&&lt.entered&&!qe.get("seen")&&!lt.sheet&&lt.show("tips")),t.g&&(t.q!==yu||t.n!==Su)){let e=n||t.n!==Su||!ss||t.q<yu;yu=t.q,Su=t.n,e?(is=[],Ey(t.g)):(is.push({q:t.q,g:t.g}),bp())}Xe.check(),lt.sheet==="end"&&t.g?.ph!=="over"&&lt.show(null)}function Ey(n){ss=n,ge.hideDice(),ge.estate(n),ge.people(n),lt.entered&&ge.view.mode==="home"?ge.setMode(qe.get("top")?"top":"follow"):ge.frameIt(),wp(null,n)}async function bp(){if(!Ho){Ho=!0;try{for(;is.length;){let n=is.shift();(is.length>4||document.hidden||Ay)&&(ge.rush=!0);let t=ss;if(await Ry(t,n.g,n.q),ss!==t)break;ss=n.g,wp(t,ss),is.length||(ge.rush=!1)}}catch(n){console.error(n)}if(Ho=!1,ge.rush=!1,is.length)return bp();Au(),lt.hud()}}var Ay=!!(window.GAME_CFG??{}).fast,_c=n=>ge.rush?Promise.resolve():ge.sleep(wy?n*.4:n),yp=0;async function Ry(n,t,e){let i=t.t,s=n.p[n.t].at;if(t.ph==="draw"&&t.dc?.k==="dice"&&!t.debts.length&&n.ph!=="draw"){ge.lead(t.t),ge.shakeDice(t.p[t.t].at),We.shake(),yp=performance.now(),yc(null),lt.hud(t);return}if((t.roll??0)!==(n.roll??0)&&n.dc?.k==="dice"){let o=620-(performance.now()-yp);o>0&&await _c(o),We.dice(),await ge.showDice(t.d,s),await _c(380)}if(t.card?.q===e){let o=kn[t.card.k][t.card.i];We.card(),yc(t.card),await _c(o.go!=null||o.near||o.back||o.jail?2100:1500)}t.mv?.q===e?(t.mv.path.length&&await ge.hop(t.mv.p,t.mv.path,o=>{We.step(),o===0&&t.mv.go&&(We.cash(),lt.toast(`${Wo(t.mv.p,"\u0627\u0633\u062A\u0644\u0645\u062A","\u0627\u0633\u062A\u0644\u0645")} \u0662\u0660\u0660`,1500))}),t.mv.jump!=null&&(We.jail(),await ge.jump(t.mv.p,t.mv.jump)),await _c(160)):t.p.some((o,a)=>o.at!==n.p[a].at)&&(ge.people(t),ge.frameIt());let r=o=>Object.values(o.b).reduce((a,l)=>a+l,0);if(r(t)>r(n)?We.build():t.p.some((o,a)=>o.c!==n.p[a].c)&&t.ph!=="auc"&&((t.p[he()]?.c??0)<(n.p[he()]?.c??0)?We.pay():We.cash()),t.a&&n.a&&t.a.n>n.a.n&&We.bid(),t.last?.q===e&&lt.toast(t.last.by==null?`\u0645\u0627 \u0623\u062D\u062F \u0623\u062E\u0630 ${Bt[t.last.i].n}`:`${Wo(t.last.by,"\u0623\u062E\u0630\u062A","\u0623\u062E\u0630")} ${Bt[t.last.i].n} \u0628\u0640${le(t.last.n)}`,3200),t.tr&&t.tr.id!==n.tr?.id&&lt.entered){let{f:o,to:a,ok:l}=t.tr;l===1?lt.toast(o===he()||a===he()?`\u062A\u0645\u062A \u0635\u0641\u0642\u062A\u0643 \u0645\u0639 ${Ie(o===he()?a:o)}`:`\u062A\u0645\u062A \u0627\u0644\u0635\u0641\u0642\u0629 \u0628\u064A\u0646 ${Ie(o)} \u0648${Ie(a)}`,3600):o===he()?lt.toast(l===0?"\u0627\u0644\u0635\u0641\u0642\u0629 \u0645\u0627 \u062A\u0645\u062A: \u062A\u063A\u064A\u0651\u0631\u062A \u0627\u0644\u0623\u0645\u0644\u0627\u0643 \u0623\u0648 \u0627\u0644\u0641\u0644\u0648\u0633":`${Ie(a)} \u0631\u0641\u0636 \u0627\u0644\u0635\u0641\u0642\u0629`,3600):a===he()&&!l&&lt.toast("\u0627\u0644\u0635\u0641\u0642\u0629 \u0645\u0627 \u062A\u0645\u062A: \u062A\u063A\u064A\u0651\u0631\u062A \u0627\u0644\u0623\u0645\u0644\u0627\u0643 \u0623\u0648 \u0627\u0644\u0641\u0644\u0648\u0633",3600)}for(let o=0;o<4;o++)t.p[o].out&&!n.p[o].out&&(lt.toast(Wo(o,"\u0623\u0641\u0644\u0633\u062A","\u0623\u0641\u0644\u0633"),4200),We.lose())}var Wo=(n,t,e)=>n===he()?t:`${Ie(n)} ${e}`;function wp(n,t){ge.estate(t),!n||n.t!==t.t||t.ph==="over"?(ge.people(t),n&&n.t!==t.t&&(ge.hideDice(),yc(null),(t.t===he()||!ge.view.moved)&&ge.view.moved&&ge.resetView(),ge.frameIt())):ge.lead(t.t);let e=t.of.find(i=>i.to===he());e&&e.id!==mp&&lt.entered&&Li(t,e)&&(mp=e.id,We.offer(),lt.sheet===null&&(lt.backTo=null,lt.show("offer"))),lt.sheet==="offer"&&!e&&lt.show(null),t.ph==="over"&&yc(null),t.ph==="over"&&gp!==lt.S.n+""&&(gp=lt.S.n+"",setTimeout(()=>{Ae()?.ph==="over"&&lt.entered&&(n&&(t.win===he()||he()<0?We.win():We.lose()),["join","guest","invite"].includes(lt.sheet)||lt.show("end"))},n?900:0)),["cell","assets","offer","log"].includes(lt.sheet)&&lt.show(lt.sheet,!0),Ho||Au(),lt.hud()}function yc(n){let t=Kt("#pop");if(clearTimeout(vp),!n)return t.classList.remove("show");let e=kn[n.k][n.i];t.style.setProperty("--c",n.k==="luck"?"#c2571a":"#1b6f8a"),t.innerHTML=`<small>${n.k==="luck"?"\u0627\u0644\u062D\u0638":"\u0627\u0644\u0635\u0646\u062F\u0648\u0642"}\u060C ${ke(Ie(n.p))}</small><b>${e.t}</b><p>${e.d}${n.n?` \u0627\u0644\u0645\u062C\u0645\u0648\u0639 ${le(n.n)}.`:""}</p>`,t.classList.add("show"),vp=setTimeout(()=>t.classList.remove("show"),4600)}var Xo=()=>Ae()?zo(Ae()):null;function Au(){if(!Ae())return;let n=Xo(),t=`${lt.S.n}.${Ae().turns}.${Ae().dbl}.${n}.${!!Ae().a}`;if(bu.k!==t&&(bu={k:t,at:Date.now()}),qo()&&n===he()&&!_p&&lt.entered&&(We.turn(),navigator.userActivation?.hasBeenActive&&navigator.vibrate?.([45,60,45])),_p=n===he(),Ae().a){let i=Ae().a.i+"."+Ae().turns+"."+Ae().a.n+"."+Ae().a.by;wu.k!==i&&(wu={k:i,at:Date.now()})}}var Cy=n=>{let t=Math.max(0,Math.ceil(n/1e3));return ei(`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`)};setInterval(()=>{let n=Kt("#clock"),t=lt.S,e=Ae();if(!lt.room)return;let i="",s=!1,r=!1;if(Cs()){if(e.a&&$o()){let o=t.auc==="shut"?Rs.shut:e.a.by==null?Rs.first:Rs.next,a=o-(Date.now()-wu.at);i=ei(Math.max(0,Math.ceil(a/1e3))),s=!0,r=a<4e3,r&&a>0&&Math.ceil(a/1e3)!==xp&&(xp=Math.ceil(a/1e3),We.tick())}else if(t.tt&&$o()&&Xo()!==null&&!Xe.auto(Xo())){let o=t.tt*1e3-(Date.now()-bu.at);i=ei(Math.max(0,Math.ceil(o/1e3))),s=Xo()===he(),r=o<1e4}else if(t.tl){let o=t.tl*ac-e.used-(Date.now()-Tu);i=Cy(o),r=o<12e4}}n.hidden=!i,ti("#clock",i),n.classList.toggle("run",s),n.classList.toggle("low",r)},250);var Tu=Date.now();var Mc=n=>`style="--c:${Bt[n].k==="land"?Zn[Bt[n].g].c:"#5d6b63"}"`,Tp=n=>n?`<span class="bl">${n===5?'<i class="h"></i>':"<i></i>".repeat(n)}</span>`:"",Ep={\u0623\u062E\u0630:"\u0623\u062E\u0630\u062A",\u0623\u0641\u0644\u0633:"\u0623\u0641\u0644\u0633\u062A",\u062F\u0641\u0639:"\u062F\u0641\u0639\u062A",\u0631\u0627\u062D:"\u0631\u062D\u062A",\u0628\u0646\u0649:"\u0628\u0646\u064A\u062A",\u0628\u0627\u0639:"\u0628\u0639\u062A",\u0631\u0647\u0646:"\u0631\u0647\u0646\u062A",\u0641\u0643:"\u0641\u0643\u064A\u062A",\u0633\u0648\u0651\u0649:"\u0633\u0648\u0651\u064A\u062A",\u0637\u0644\u0639:"\u0637\u0644\u0639\u062A",\u0627\u0634\u062A\u0631\u0649:"\u0627\u0634\u062A\u0631\u064A\u062A"},Ap=Object.keys(Ep).join("|"),Iy=n=>n.replace(new RegExp(`(^|\u060C | \u0648)(${Ap})(?=[ \u060C]|$)`,"g"),(t,e,i)=>e+Ep[i]).replace("\u0648\u0623\u0645\u0644\u0627\u0643\u0647","\u0648\u0623\u0645\u0644\u0627\u0643\u0643"),Sr=n=>{let t=n.p!=null&&n.p===he(),e=t?Iy(n.t):n.t,i=n.w==null?"":n.w===he()?"\u0643":" "+Ie(n.w);return ke((n.p==null||t?"":Ie(n.p)+(new RegExp(`^(${Ap})[ \u060C]`).test(e)?" ":": "))+e.replace(/\d+/g,ei)+i)},Py=n=>`${n.tl?`\u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629 ${le(n.tl)} \u062F\u0642\u064A\u0642\u0629`:"\u0628\u062F\u0648\u0646 \u0648\u0642\u062A \u0644\u0644\u0645\u0628\u0627\u0631\u0627\u0629"}\u060C \u0627\u0644\u0645\u0632\u0627\u062F ${n.auc==="open"?"\u0645\u0641\u062A\u0648\u062D":"\u0645\u0642\u0641\u0648\u0644"}\u060C ${n.tt?`${le(n.tt)} \u062B\u0627\u0646\u064A\u0629 \u0644\u0644\u062F\u0648\u0631`:"\u0627\u0644\u062F\u0648\u0631 \u0628\u062F\u0648\u0646 \u0648\u0642\u062A"}`;function Ly(n){let t=lt.S,e=n??on(),i=he(),s=lt.entered&&i<0,r=[],o="",a="";n||(Tu=Sp===t.q?Tu:(Sp=t.q,Date.now())),ta("#pls",[0,1,2,3].map(u=>{let f=t.seats[rs[u]],d=e?.p[u],g=!f||lt.present(rs[u]),S=f&&(f.id===lt.me?lt.voice?.micOn:lt.audible(f.id));return`<button class="pl ${e&&Cs()&&(e.debts[0]?.p??(e.a?null:e.t))===u?"turn":""} ${d?.out?"out":""} ${g?"":"away"} ${S?"mic":""} ${u===i?"me":""}" data-p="${u}" ${f?`data-id="${ke(f.id)}"`:""}><b>${ke(Ie(u))}</b>${gr(u,28)}<i>${d?d.out?"\u0623\u0641\u0644\u0633":le(d.c):f?"":"\u2026"}</i>${d?.j?'<span class="jl" title="\u0641\u064A \u0627\u0644\u0633\u062C\u0646"></span>':""}</button>`}).join(""));let l=qo(),c=(u,f,d="",g=!1)=>r.push(`<button data-act="${u}" class="${d}" ${g||!l?"disabled":""}>${f}</button>`);if(!lt.links)o=lt.net?"\u0646\u0648\u0635\u0651\u0644\u0643 \u0628\u0627\u0644\u062C\u0644\u0633\u0629\u2026":"";else if(lt.kind==="p"&&s&&!t.on)o="\u0646\u062C\u0647\u0651\u0632 \u0645\u0642\u0639\u062F\u0643\u2026";else if(!t.on||!e)o="\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0628\u062F\u0627\u064A\u0629",a=lt.amBoss()?"\u0623\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637\u060C \u062B\u0645 \u0627\u0628\u062F\u0623. \u0627\u0644\u0645\u0642\u0627\u0639\u062F \u0627\u0644\u0641\u0627\u0636\u064A\u0629 \u064A\u0644\u0639\u0628\u0647\u0627 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631":"\u0627\u0644\u0631\u0626\u064A\u0633 \u064A\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628\u0629 \u0644\u0645\u0627 \u064A\u062C\u0647\u0632\u0648\u0646",lt.amBoss()&&i>=0&&r.push('<button data-act="start" class="go">\u0627\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628\u0629</button><button data-act="inv">\u0627\u0644\u062F\u0639\u0648\u0629</button>');else{let u=e.debts[0],f=e.t,d=e.p[i],g=e.log[0],S=p=>p===i?"\u062F\u0648\u0631\u0643":`\u062F\u0648\u0631 ${Ie(p)}`;if(e.ph==="over")o=e.win===i?"\u0641\u0632\u062A":`\u0641\u0627\u0632 ${Ie(e.win)}`,a=e.time?"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A\u060C \u0648\u0627\u0644\u0641\u0648\u0632 \u0644\u0644\u0623\u063A\u0646\u0649":"\u0622\u062E\u0631 \u0648\u0627\u062D\u062F \u0628\u0627\u0642\u064A",r.push('<button data-act="end" class="go">\u0627\u0644\u0646\u062A\u064A\u062C\u0629</button>');else if(u)if(o=u.p===i?`\u0639\u0644\u064A\u0643 ${le(u.amt)}`:`${Ie(u.p)} \u0639\u0644\u064A\u0647 ${le(u.amt)}`,a=`${ke(u.why)}${u.to!=null?` \u0644\u0640${Ie(u.to)}`:""}. `,u.p===i){let p=vr(e,i),_=p>=u.amt;a+=_?`\u0646\u0627\u0642\u0635\u0643 ${le(u.amt-d.c)}: \u0628\u064A\u0639 \u0628\u064A\u0648\u062A \u0623\u0648 \u0627\u0631\u0647\u0646`:`\u0643\u0644 \u0623\u0645\u0644\u0627\u0643\u0643 \u062A\u062C\u064A\u0628 ${le(p)}\u060C \u0645\u0627 \u062A\u0643\u0641\u064A`,_?(c("raise","\u062F\u0628\u0651\u0631\u0647\u0627 \u0644\u064A","go"),c("mine","\u0623\u062E\u062A\u0627\u0631 \u0628\u0646\u0641\u0633\u064A")):(c("bust","\u0623\u0639\u0644\u0646 \u0627\u0644\u0625\u0641\u0644\u0627\u0633","bad"),c("deal","\u062C\u0631\u0651\u0628 \u0635\u0641\u0642\u0629"))}else a+="\u064A\u062F\u0628\u0651\u0631 \u0627\u0644\u0645\u0628\u0644\u063A";else if(e.a){let p=e.a,_=Bt[p.i];o=`\u0645\u0632\u0627\u062F: ${_.n}`;let b=t.auc==="open";if(a=b?p.by==null?`\u0633\u0639\u0631\u0647\u0627 \u0627\u0644\u0623\u0635\u0644\u064A ${le(_.p)}\u060C \u0648\u0645\u0627 \u0623\u062D\u062F \u0632\u0627\u064A\u062F \u0644\u0644\u062D\u064A\u0646`:p.by===i?`\u0623\u0646\u062A \u0627\u0644\u0623\u0639\u0644\u0649 \u0628\u0640${le(p.n)}`:`\u0627\u0644\u0623\u0639\u0644\u0649 ${Ie(p.by)} \u0628\u0640${le(p.n)}`:`\u0645\u0632\u0627\u062F \u0645\u0642\u0641\u0648\u0644: \u0643\u0644 \u0648\u0627\u062D\u062F \u064A\u0643\u062A\u0628 \u0645\u0628\u0644\u063A\u0647 \u0645\u0631\u0629 \u0648\u062D\u062F\u0629\u060C \u0648\u0627\u0644\u0623\u0639\u0644\u0649 \u064A\u0627\u062E\u0630\u0647\u0627. \u0633\u0639\u0631\u0647\u0627 \u0627\u0644\u0623\u0635\u0644\u064A ${le(_.p)}`,i>=0&&!d.out)if(b){if(p.out.includes(i))a+=". \u0637\u0644\u0639\u062A \u0645\u0646 \u0627\u0644\u0645\u0632\u0627\u062F";else if(p.by!==i){for(let R of[10,50,100])p.n+R<=d.c&&c("bid"+R,le(p.n+R),R===10?"go":"");p.n+10>d.c&&p.n+1<=d.c&&c("bid1",le(p.n+1),"go"),c("pass","\u0645\u0627 \u0623\u0628\u064A\u0647\u0627")}}else p.in.includes(i)?a="\u0648\u0635\u0644 \u0645\u0628\u0644\u063A\u0643. \u0646\u0646\u062A\u0638\u0631 \u0627\u0644\u0628\u0642\u064A\u0629":(r.push(`<span class="amt"><input id="sealN" inputmode="numeric" maxlength="5" aria-label="\u0645\u0628\u0644\u063A\u0643 \u0641\u064A \u0627\u0644\u0645\u0632\u0627\u062F" value="${Sc}"></span>`),c("seal","\u0642\u062F\u0651\u0645","go"),c("seal0","\u0645\u0627 \u0623\u0628\u064A\u0647\u0627"))}else if(e.ph==="draw")o=e.dc?.k==="dice"?"\u0627\u0644\u0646\u0631\u062F \u064A\u062F\u0648\u0631\u2026":"\u064A\u0633\u062D\u0628 \u0628\u0637\u0627\u0642\u0629\u2026",a=e.dc?.late!=null?`${Ie(e.dc.late)} \u0645\u0627 \u0643\u0634\u0641 \u0631\u0642\u0645\u0647\u060C \u0646\u0639\u064A\u062F\u0647\u0627 \u0645\u0639 \u0644\u0627\u0639\u0628 \u062B\u0627\u0644\u062B`:f===i?"":S(f);else if(e.ph==="buy"){let p=Bt[e.p[f].at];if(o=f===i?`${p.n} \u0628\u0640${le(p.p)}`:`${Ie(f)} \u0641\u064A ${p.n}`,f===i){let _=p.p-d.c;a=_>0?`\u0646\u0627\u0642\u0635\u0643 ${le(_)}. \u062A\u0642\u062F\u0631 \u062A\u0631\u0647\u0646 \u0623\u0648 \u062A\u0628\u064A\u0639 \u0623\u0648\u0644\u060C \u0623\u0648 \u062A\u062E\u0644\u064A\u0647\u0627 \u0644\u0644\u0645\u0632\u0627\u062F`:p.k==="land"?`${Zn[p.g].n}. \u0625\u064A\u062C\u0627\u0631\u0647\u0627 \u064A\u0628\u062F\u0623 \u0645\u0646 ${le(p.r)}\u060C \u0648\u0645\u0639 \u0627\u0644\u0641\u0646\u062F\u0642 ${le(Lo(p.i)[5])}`:p.k==="rail"?"\u0625\u064A\u062C\u0627\u0631 \u0627\u0644\u0645\u062D\u0637\u0627\u062A \u0662\u0665 \u0648\u0665\u0660 \u0648\u0661\u0660\u0660 \u0648\u0662\u0660\u0660 \u062D\u0633\u0628 \u0639\u062F\u062F\u0647\u0627":"\u0625\u064A\u062C\u0627\u0631\u0647\u0627 \u0664 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F\u060C \u0648\u0645\u0639 \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629 \u0661\u0660 \u0623\u0636\u0639\u0627\u0641",c("buy",`\u0627\u0634\u062A\u0631\u0650 \u0628\u0640${le(p.p)}`,"go",_>0),c("skip","\u0644\u0644\u0645\u0632\u0627\u062F"),_>0&&c("mine","\u0623\u0645\u0644\u0627\u0643\u064A")}else a="\u064A\u0641\u0643\u0631 \u064A\u0634\u062A\u0631\u064A\u0647\u0627"}else if(e.ph==="roll")o=S(f),f===i?d.j?(a=`\u0623\u0646\u062A \u0641\u064A \u0627\u0644\u0633\u062C\u0646\u060C \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 ${le(d.j)} \u0645\u0646 \u0663`,c("roll","\u062C\u0631\u0651\u0628 \u0627\u0644\u0646\u0631\u062F","go"),d.k.length&&c("use","\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0628\u0637\u0627\u0642\u0629"),c("bail",`\u0627\u062F\u0641\u0639 ${le(Qi)}`,"",d.c<Qi)):(a=e.dbl?"\u062A\u0633\u0627\u0648\u0649 \u0627\u0644\u0646\u0631\u062F\u064A\u0646\u060C \u0644\u0643 \u0631\u0645\u064A\u0629 \u062B\u0627\u0646\u064A\u0629":g?Sr(g):"\u0627\u0631\u0645\u0650 \u0627\u0644\u0646\u0631\u062F\u064A\u0646",c("roll","\u0627\u0631\u0645\u0650 \u0627\u0644\u0646\u0631\u062F","go"),Ke.some(p=>Es(e,i,p))&&c("mine","\u0627\u0628\u0646\u0650")):a=g?Sr(g):"";else{o=S(f);let p=e.x;a=p?.k==="rent"?`${Wo(p.p,"\u062F\u0641\u0639\u062A","\u062F\u0641\u0639")} ${le(p.n)} \u0625\u064A\u062C\u0627\u0631 ${Bt[p.i].n} \u0644\u0640${p.o===i?"\u0643":Ie(p.o)}`.replace("\u0644\u0640\u0643","\u0644\u0643"):p?.k==="tax"?`${Wo(p.p,"\u062F\u0641\u0639\u062A","\u062F\u0641\u0639")} ${le(p.n)} ${Bt[p.i].n}`:p?.k==="stay"?`\u0645\u0627 \u062A\u0633\u0627\u0648\u0649 \u0627\u0644\u0646\u0631\u062F\u064A\u0646. ${p.n===1?"\u0628\u0627\u0642\u064A \u0645\u062D\u0627\u0648\u0644\u0629 \u0648\u062D\u062F\u0629":"\u0628\u0627\u0642\u064A \u0645\u062D\u0627\u0648\u0644\u062A\u064A\u0646"}`:p?.k==="three"?"\u062B\u0627\u0644\u062B \u062A\u0633\u0627\u0648\u064A \u0648\u0631\u0627 \u0628\u0639\u0636: \u0627\u0644\u0633\u062C\u0646":p?.k==="free"?`${Bt[p.i].n} \u0645\u0631\u0647\u0648\u0646\u0629\u060C \u0645\u0627 \u0639\u0644\u064A\u0647\u0627 \u0625\u064A\u062C\u0627\u0631`:g?Sr(g):"",f===i&&(c("end",e.again?"\u0643\u0645\u0651\u0644\u060C \u0644\u0643 \u0631\u0645\u064A\u0629 \u062B\u0627\u0646\u064A\u0629":"\u0623\u0646\u0647\u0650 \u062F\u0648\u0631\u0643","go"),Ke.some(_=>Es(e,i,_))&&c("mine","\u0627\u0628\u0646\u0650"))}s&&e.ph!=="over"&&(a=a||"\u0623\u0646\u062A \u0636\u064A\u0641: \u062A\u0634\u0648\u0641 \u0648\u062A\u0633\u0645\u0639")}ti("#status",o),ti("#hint",a),document.activeElement?.id==="sealN"&&r.join("").includes("sealN")||ta("#acts",r.join("")||(e&&t.on?`<ul class="feed">${e.log.filter(u=>Sr(u)!==a).slice(0,2).map(u=>`<li>${Sr(u)}</li>`).join("")}</ul>`:"")),document.body.classList.toggle("mine",l&&Xo()===i),Kt("#mine").hidden=Kt("#deal").hidden=i<0||!t.on;let h=e?.of.find(u=>u.to===i);Kt("#ask").hidden=!h||lt.sheet==="offer",h&&ti("#askText",`\u0639\u0646\u062F\u0643 \u0635\u0641\u0642\u0629 \u0645\u0646 ${Ie(h.f)}`)}var Sp=-1,Sc="";function Rp(n){let t=on(),e=he(),i=Bt[n];if(e<0||t.own[n]!==e||!Cs())return"";let s=(a,l,c)=>`<button data-do="${a}" data-i="${n}" ${c&&qo()?"":"disabled"}>${l}</button>`,r=t.b[n]??0,o="";return i.k==="land"&&En(t,e,n)&&!t.m[n]&&(o+=r<5?s("build",r===4?"\u0641\u0646\u062F\u0642":"\u0627\u0628\u0646\u0650",Es(t,e,n)&&t.p[e].c>=mn(n)&&!t.debts.length&&t.ph!=="auc"):"",r&&(o+=s("sell","\u0628\u064A\u0639",Oo(t,e,n)||Bo(t,e,n)))),t.m[n]?o+=s("free",`\u0641\u0643 ${le(ys(n))}`,t.p[e].c>=ys(n)):r||(o+=s("mort",`\u0627\u0631\u0647\u0646 ${le(di(n))}`,ko(t,e,n))),o}function Dy(){let n=vc,t=Bt[n],e=on(),i=e?.own[n],s=e?.b[n]??0;if(!t.p){let u={go:"\u0643\u0644 \u0645\u0627 \u062A\u0645\u0631 \u0639\u0644\u064A\u0647\u0627 \u0623\u0648 \u062A\u0648\u0642\u0641 \u0641\u064A\u0647\u0627 \u062A\u0633\u062A\u0644\u0645 \u0662\u0660\u0660.",jail:"\u0625\u0630\u0627 \u0648\u0642\u0641\u062A \u0647\u0646\u0627 \u0628\u0646\u0641\u0633\u0643 \u0641\u0647\u064A \u0632\u064A\u0627\u0631\u0629 \u0628\u0633. \u0627\u0644\u0633\u062C\u064A\u0646 \u064A\u0637\u0644\u0639 \u0628\u0640\u0665\u0660\u060C \u0623\u0648 \u0628\u0628\u0637\u0627\u0642\u0629\u060C \u0623\u0648 \u0625\u0630\u0627 \u062A\u0633\u0627\u0648\u0649 \u0627\u0644\u0646\u0631\u062F\u064A\u0646. \u0648\u0628\u0639\u062F \u062B\u0627\u0644\u062B \u0645\u062D\u0627\u0648\u0644\u0629 \u064A\u062F\u0641\u0639 \u0648\u064A\u0637\u0644\u0639.",park:"\u0645\u0627 \u0641\u064A\u0647 \u0634\u064A. \u0627\u0631\u062A\u0627\u062D \u0644\u064A\u0646 \u062F\u0648\u0631\u0643 \u0627\u0644\u062C\u0627\u064A.",gojail:"\u062A\u0631\u0648\u062D \u0627\u0644\u0633\u062C\u0646 \u0639\u0644\u0649 \u0637\u0648\u0644\u060C \u0648\u0645\u0627 \u062A\u0633\u062A\u0644\u0645 \u0662\u0660\u0660.",luck:"\u0627\u0633\u062D\u0628 \u0628\u0637\u0627\u0642\u0629 \u062D\u0638: \u0641\u0644\u0648\u0633\u060C \u0633\u0641\u0631\u060C \u0623\u0648 \u0645\u0641\u0627\u062C\u0623\u0629.",chest:"\u0627\u0633\u062D\u0628 \u0628\u0637\u0627\u0642\u0629 \u0635\u0646\u062F\u0648\u0642: \u0631\u0628\u062D \u0623\u0648 \u0645\u0635\u0631\u0648\u0641.",tax:`\u062A\u062F\u0641\u0639 ${le(t.v)} \u0644\u0644\u0628\u0646\u0643.`};return`<div class="deed"><header><span>${t.n}</span></header><p style="padding-top:12px">${u[t.k]}</p></div><div class="row">${oe("close","\u0631\u062C\u0648\u0639","main")}</div>`}let r=["\u0628\u062F\u0648\u0646 \u0628\u064A\u0648\u062A","\u0628\u064A\u062A","\u0628\u064A\u062A\u064A\u0646","\u0663 \u0628\u064A\u0648\u062A","\u0664 \u0628\u064A\u0648\u062A","\u0641\u0646\u062F\u0642"],o=i!=null&&En(e,i,n),a=i!=null?Tn(n).filter(u=>e.own[u]===i).length:0,l=(u,f,d)=>`<dt class="${d?"now":""}">${u}</dt><dd class="${d?"now":""}">${f}</dd>`,c=t.k==="land"?Lo(n).map((u,f)=>l(f?`\u0645\u0639 ${r[f]}`:"\u0625\u064A\u062C\u0627\u0631 \u0627\u0644\u0623\u0631\u0636",le(u),i!=null&&s===f&&!(f===0&&o))).join("")+l("\u0627\u0644\u0644\u0648\u0646 \u0643\u0627\u0645\u0644 \u0628\u062F\u0648\u0646 \u0628\u064A\u0648\u062A",le(t.r*2),o&&!s)+l("\u0633\u0639\u0631 \u0627\u0644\u0628\u064A\u062A \u0623\u0648 \u0627\u0644\u0641\u0646\u062F\u0642",le(mn(n))):t.k==="rail"?nc.map((u,f)=>l(["\u0645\u062D\u0637\u0629 \u0648\u062D\u062F\u0629","\u0645\u062D\u0637\u062A\u064A\u0646","\u0663 \u0645\u062D\u0637\u0627\u062A","\u0664 \u0645\u062D\u0637\u0627\u062A"][f],le(u),a===f+1)).join(""):l("\u0634\u0631\u0643\u0629 \u0648\u062D\u062F\u0629","\u0664 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F",a===1)+l("\u0627\u0644\u0634\u0631\u0643\u062A\u064A\u0646","\u0661\u0660 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F",a===2),h=Rp(n);return`<div class="deed ${t.g===5?"lt":""}" ${Mc(n)}><header><span>${t.n}</span><small>${t.k==="land"?Zn[t.g].n:""}</small></header><dl>${l("\u0627\u0644\u0633\u0639\u0631",le(t.p))}${c}${l("\u0627\u0644\u0631\u0647\u0646",le(di(n)))}</dl><p>${i==null?"\u0645\u0627 \u0644\u0647\u0627 \u0635\u0627\u062D\u0628.":`\u0635\u0627\u062D\u0628\u0647\u0627 ${ke(Ie(i))}${e.m[n]?"\u060C \u0648\u0645\u0631\u0647\u0648\u0646\u0629: \u0645\u0627 \u0639\u0644\u064A\u0647\u0627 \u0625\u064A\u062C\u0627\u0631":""}.`} ${Tp(s)}</p></div>${h?`<div class="row slim">${h}</div>`:""}<div class="row">${i!=null&&i!==he()&&he()>=0&&Cs()&&ws(e,i,n)?oe("askFor","\u0627\u0637\u0644\u0628\u0647\u0627 \u0628\u0635\u0641\u0642\u0629","main"):""}${oe("close","\u0631\u062C\u0648\u0639",i!=null&&i!==he()&&he()>=0?"":"main")}</div>`}var Cp=(n,t)=>Ke.filter(e=>n.own[e]===t).sort((e,i)=>(Bt[e].g??(Bt[e].k==="rail"?20:21))-(Bt[i].g??(Bt[i].k==="rail"?20:21))||e-i);function Ny(){let n=on(),t=Eu;if(!n)return"";let e=Cp(n,t),i=n.p[t],s=xr(n),r=t===he();return`<h2>${r?"\u0623\u0645\u0644\u0627\u0643\u064A":`\u0623\u0645\u0644\u0627\u0643 ${ke(Ie(t))}`}</h2><p class="sub">\u0627\u0644\u0646\u0642\u062F ${le(i.c)}\u060C \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0645\u0639 \u0627\u0644\u0623\u0645\u0644\u0627\u0643 ${le(_r(n,t))}${i.k.length?`\u060C ${r?"\u0648\u0645\u0639\u0643":"\u0648\u0645\u0639\u0647"} ${i.k.length>1?"\u0628\u0637\u0627\u0642\u062A\u064A\u0646":"\u0628\u0637\u0627\u0642\u0629"} \u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0633\u062C\u0646`:""}. ${r?`\u0639\u0646\u062F \u0627\u0644\u0628\u0646\u0643 ${le(dr-s.h)} \u0628\u064A\u062A \u0648${le(ec-s.t)} \u0641\u0646\u062F\u0642.`:""}</p><div class="grp">${e.map(o=>`<div class="as ${n.m[o]?"m":""}" ${Mc(o)}><span>${Bt[o].n} ${Tp(n.b[o])}<small>${n.m[o]?"\u0645\u0631\u0647\u0648\u0646\u0629":Bt[o].k==="util"?`${En(n,t,o)?"\u0661\u0660":"\u0664"} \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F`:`\u0625\u064A\u062C\u0627\u0631\u0647\u0627 ${le(hc(n,o))}`}</small></span>${r?Rp(o):""}</div>`).join("")||"<p>\u0645\u0627 \u0639\u0646\u062F\u0647 \u0623\u0645\u0644\u0627\u0643 \u0644\u0644\u062D\u064A\u0646.</p>".replace("\u0639\u0646\u062F\u0647",r?"\u0639\u0646\u062F\u0643":"\u0639\u0646\u062F\u0647")}</div><div class="row">${!r&&he()>=0&&Cs()&&!i.out?oe("dealWith","\u0635\u0641\u0642\u0629 \u0645\u0639\u0647","main"):""}${oe("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629",r?"main":"")}</div>`}var xc=n=>({to:n,give:{c:0,i:[],j:0},take:{c:0,i:[],j:0},re:null});function Uy(){let n=on(),t=he();if(!n||t<0)return"";let e=[0,1,2,3].filter(s=>s!==t&&!n.p[s].out);(!de||!e.includes(de.to))&&(de=xc(e[0]));let i=(s,r,o)=>`<div><h3>${o}</h3><div class="cash"><button data-cash="${s}" data-d="50" aria-label="\u0632\u0650\u062F \u0665\u0660">+</button><input data-in="${s}" inputmode="numeric" maxlength="6" aria-label="${o}: \u0641\u0644\u0648\u0633" value="${ei(de[s].c)}"><button data-cash="${s}" data-d="-50" aria-label="\u0646\u0642\u0651\u0635 \u0665\u0660">\u2212</button></div><p class="sub">\u0645\u0639\u0647 ${le(n.p[r].c)}</p><div class="pickp">${Cp(n,r).map(a=>`<button data-pk="${s}" data-i="${a}" ${Mc(a)} aria-pressed="${de[s].i.includes(a)}" ${ws(n,r,a)?"":"disabled"}>${Bt[a].n}${n.m[a]?" (\u0645\u0631\u0647\u0648\u0646\u0629)":""}</button>`).join("")}${n.p[r].k.length?`<button data-jk="${s}" aria-pressed="${de[s].j>0}">\u0628\u0637\u0627\u0642\u0629 \u0633\u062C\u0646</button>`:""}</div></div>`.replace("\u0645\u0639\u0647",r===t?"\u0645\u0639\u0643":"\u0645\u0639\u0647");return`<h2>${de.re?"\u0639\u062F\u0651\u0644 \u0627\u0644\u0635\u0641\u0642\u0629":"\u0635\u0641\u0642\u0629"}</h2><div class="who3">${e.map(s=>`<button data-to="${s}" aria-pressed="${de.to===s}" ${de.re&&de.to!==s?"disabled":""}>${gr(s,24)}<span>${ke(Ie(s))}</span></button>`).join("")}</div><div class="sides">${i("take",de.to,"\u062A\u0627\u062E\u0630")}${i("give",t,"\u062A\u0639\u0637\u064A")}</div><p class="sub">\u0627\u0644\u0644\u064A \u062A\u062D\u062A\u0647 \u0628\u064A\u0648\u062A \u0645\u0627 \u064A\u062F\u062E\u0644 \u0641\u064A \u0635\u0641\u0642\u0629 \u0644\u064A\u0646 \u062A\u0646\u0628\u0627\u0639 \u0628\u064A\u0648\u062A\u0647.</p><div class="row">${oe("sendDeal","\u0623\u0631\u0633\u0644 \u0627\u0644\u0635\u0641\u0642\u0629","main")}${oe("close","\u0631\u062C\u0648\u0639")}</div>`}var Mp=(n,t)=>`<ul>${t.c?`<li>${le(t.c)} \u0641\u0644\u0648\u0633</li>`:""}${t.i.map(e=>`<li ${Mc(e)}>${Bt[e].n}${n.m[e]?" (\u0645\u0631\u0647\u0648\u0646\u0629)":""}</li>`).join("")}${t.j?"<li>\u0628\u0637\u0627\u0642\u0629 \u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0633\u062C\u0646</li>":""}${!t.c&&!t.i.length&&!t.j?"<li>\u0648\u0644\u0627 \u0634\u064A</li>":""}</ul>`;function Fy(){let n=on(),t=n?.of.find(e=>e.to===he());return t?`<h2>\u0635\u0641\u0642\u0629 \u0645\u0646 ${ke(Ie(t.f))}</h2><div class="swap"><div><h3>\u062A\u0627\u062E\u0630</h3>${Mp(n,t.give)}</div><div class="l"><h3>\u062A\u0639\u0637\u064A</h3>${Mp(n,t.take)}</div></div><div class="row">${oe("yes","\u0648\u0627\u0641\u0642","main")}${oe("no","\u0627\u0631\u0641\u0636")}${oe("edit","\u0639\u062F\u0651\u0644")}</div><div class="row slim">${oe("close","\u0628\u0639\u062F\u064A\u0646")}</div>`:'<h2>\u0645\u0627 \u0641\u064A\u0647 \u0635\u0641\u0642\u0629</h2><div class="row"><button id="close">\u0631\u062C\u0648\u0639</button></div>'}function Oy(){let n=Ae();if(n?.ph!=="over")return"";let t=uc(n),e=he(),i=lt.S.sc,s=i.map((r,o)=>r+(o===n.win?1:0));return`<h2>${n.win===e?"\u0641\u0632\u062A":`\u0641\u0627\u0632 ${ke(Ie(n.win))}`}</h2><p>${n.time?"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A\u060C \u0648\u0627\u0644\u0641\u0648\u0632 \u0644\u0644\u0623\u063A\u0646\u0649.":"\u0622\u062E\u0631 \u0648\u0627\u062D\u062F \u0628\u0627\u0642\u064A."}</p><div class="grp">${t.map(r=>`<div class="rank">${gr(r,30)}<span>${ke(Ie(r))}</span><b>${n.p[r].out?"\u0623\u0641\u0644\u0633":le(_r(n,r))}</b></div>`).join("")}</div>${lt.S.n>1?`<p class="sub">\u0645\u0631\u0627\u062A \u0627\u0644\u0641\u0648\u0632: ${s.map((r,o)=>`${ke(Ie(o))} ${le(r)}`).join("\u060C ")}</p>`:""}<div class="row">${e>=0?oe("again",lt.S.re.includes(e)?"\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0628\u0642\u064A\u0629\u2026":lt.S.re.length?"\u064A\u0628\u0648\u0646 \u0644\u0639\u0628\u0629 \u062B\u0627\u0646\u064A\u0629\u060C \u0627\u0628\u062F\u0623":"\u0644\u0639\u0628\u0629 \u062B\u0627\u0646\u064A\u0629","main"):""}${oe("close","\u0634\u0641 \u0627\u0644\u0644\u0648\u062D\u0629")}</div>`}var lt=Wu({sfx:We,title:["\u062F\u0631\u0628 \u0627\u0644\u0642\u0648\u0627\u0641\u0644"],defaults:{tl:0,auc:"open",tt:0},fresh:n=>lc(n),valid:pc,merge:gu,stamp:mu,newerPerm:mc,seats:()=>rs,groups:()=>rs.map(n=>({seats:[n]})),seatTag:n=>gr(rs.indexOf(n),28),nameFor:n=>(lt.S.seats[n]?"\u0644\u0627\u0639\u0628 ":"\u0643\u0645\u0628\u064A\u0648\u062A\u0631 ")+ei(rs.indexOf(n)+1),resumable:n=>n.on&&n.g?.ph!=="over",isOver:()=>Ae()?.ph==="over",canStart:()=>!0,ruleText:Py,onState:Ty,hud:()=>Ly(),create:(n,t,e)=>{let i=lc({...t,sv:1,h:n});return i.seats={...i.seats,s1:{id:n,nm:e}},i},onMsg:(n,t,e)=>Xe.onMsg(n,t,e),onEnter(n){Mu=lt.S.on&&n!=="new",(n==="in"||n==="new"||n==="back")&&ge.setMode(qe.get("top")?"top":"follow"),n==="in"&&setTimeout(()=>{ge.frameIt(),Au(),lt.hud()},0)},words:{home:"\u0623\u0631\u0628\u0639\u0629 \u0644\u0627\u0639\u0628\u064A\u0646 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0648\u062D\u062F\u0629: \u0627\u0634\u062A\u0631\u0650\u060C \u0627\u0628\u0646\u0650\u060C \u0648\u062D\u0635\u0651\u0644 \u0627\u0644\u0625\u064A\u062C\u0627\u0631. \u0648\u062A\u062A\u0643\u0644\u0645\u0648\u0646 \u0648\u0623\u0646\u062A\u0645 \u062A\u0644\u0639\u0628\u0648\u0646.",pLink:()=>"\u0644\u064A\u0646 \u0623\u0631\u0628\u0639\u0629 \u0644\u0627\u0639\u0628\u064A\u0646\u060C \u0648\u0643\u0644 \u0648\u0627\u062D\u062F \u064A\u062E\u062A\u0627\u0631 \u0645\u0642\u0639\u062F\u0647",gLink:"\u064A\u0634\u0648\u0641\u0648\u0646 \u0627\u0644\u0644\u0639\u0628 \u0648\u064A\u062A\u0643\u0644\u0645\u0648\u0646\u060C \u0648\u0645\u0627 \u064A\u0644\u0639\u0628\u0648\u0646",start:()=>lt.full()?"\u0627\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628\u0629":"\u0627\u0628\u062F\u0623\u060C \u0648\u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u064A\u0643\u0645\u0651\u0644 \u0627\u0644\u0628\u0627\u0642\u064A",waits:"",empty:"\u0643\u0645\u0628\u064A\u0648\u062A\u0631",vacant:"\u0641\u064A\u0647 \u0645\u0642\u0639\u062F \u064A\u0644\u0639\u0628\u0647 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631"},setup:n=>`${Qo("tl","\u0648\u0642\u062A \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629",[[0,"\u0628\u062F\u0648\u0646"],[60,"\u0666\u0660 \u062F\u0642\u064A\u0642\u0629"],[90,"\u0669\u0660 \u062F\u0642\u064A\u0642\u0629"]],n.tl)}${Qo("auc","\u0627\u0644\u0645\u0632\u0627\u062F",[["open","\u0645\u0641\u062A\u0648\u062D"],["shut","\u0645\u0642\u0641\u0648\u0644"]],n.auc)}<p class="sub">${n.auc==="open"?"\u0627\u0644\u0643\u0644 \u064A\u0632\u0627\u064A\u062F \u0642\u062F\u0627\u0645 \u0627\u0644\u0643\u0644.":"\u0643\u0644 \u0648\u0627\u062D\u062F \u064A\u0643\u062A\u0628 \u0645\u0628\u0644\u063A\u0647 \u0645\u0631\u0629 \u0648\u062D\u062F\u0629\u060C \u0648\u0627\u0644\u0623\u0639\u0644\u0649 \u064A\u0627\u062E\u0630\u0647\u0627."}</p>${Qo("tt","\u0648\u0642\u062A \u0627\u0644\u062F\u0648\u0631",[[0,"\u0628\u062F\u0648\u0646"],[60,"\u0666\u0660 \u062B\u0627\u0646\u064A\u0629"]],n.tt)}`,tips:()=>[["\u0627\u0644\u062F\u0648\u0631:","\u0627\u0631\u0645\u0650 \u0627\u0644\u0646\u0631\u062F\u064A\u0646 \u0648\u0627\u0645\u0634\u0650. \u0625\u0630\u0627 \u062A\u0633\u0627\u0648\u0648\u0627 \u0644\u0643 \u0631\u0645\u064A\u0629 \u062B\u0627\u0646\u064A\u0629\u060C \u0648\u062B\u0627\u0644\u062B \u0645\u0631\u0629 \u0648\u0631\u0627 \u0628\u0639\u0636 \u0627\u0644\u0633\u062C\u0646."],["\u0627\u0644\u0634\u0631\u0627\u0621:","\u0648\u0642\u0641\u062A \u0639\u0644\u0649 \u0645\u0643\u0627\u0646 \u0641\u0627\u0636\u064A\u061F \u0627\u0634\u062A\u0631\u0650\u0647\u060C \u0623\u0648 \u062E\u0644\u0647 \u0644\u0644\u0645\u0632\u0627\u062F."],["\u0627\u0644\u0625\u064A\u062C\u0627\u0631:","\u0648\u0642\u0641\u062A \u0639\u0646\u062F \u063A\u064A\u0631\u0643 \u062A\u062F\u0641\u0639 \u0644\u0647. \u0648\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0643\u0627\u0645\u0644 \u0625\u064A\u062C\u0627\u0631\u0647 \u0636\u0639\u0641."],["\u0627\u0644\u0628\u0646\u0627\u0621:","\u0645\u0644\u0643\u062A \u0627\u0644\u0644\u0648\u0646 \u0643\u0627\u0645\u0644\u061F \u0627\u0628\u0646\u0650 \u0628\u0627\u0644\u062A\u0633\u0627\u0648\u064A: \u0623\u0631\u0628\u0639 \u0628\u064A\u0648\u062A \u062B\u0645 \u0641\u0646\u062F\u0642\u060C \u0645\u0646 \xAB\u0623\u0645\u0644\u0627\u0643\u064A\xBB."],["\u0627\u0644\u0635\u0641\u0642\u0627\u062A:","\u0632\u0631 \xAB\u0635\u0641\u0642\u0629\xBB \u064A\u0634\u062A\u063A\u0644 \u0641\u064A \u0623\u064A \u0648\u0642\u062A: \u0623\u0631\u0627\u0636\u064A \u0648\u0641\u0644\u0648\u0633 \u0648\u0628\u0637\u0627\u0642\u0627\u062A."],["\u0627\u0644\u0644\u0648\u062D\u0629:","\u0627\u0636\u063A\u0637 \u0623\u064A \u0645\u0631\u0628\u0639 \u062A\u0634\u0648\u0641 \u0628\u0637\u0627\u0642\u062A\u0647. \xAB\u0645\u0646 \u0641\u0648\u0642\xBB \u064A\u0648\u0631\u064A\u0643 \u0627\u0644\u0644\u0648\u062D\u0629 \u0643\u0627\u0645\u0644\u0629."],["\u0627\u0644\u0641\u0648\u0632:","\u0622\u062E\u0631 \u0648\u0627\u062D\u062F \u0628\u0627\u0642\u064A\u060C \u0623\u0648 \u0627\u0644\u0623\u063A\u0646\u0649 \u0625\u0630\u0627 \u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A."]],sheets:{cell:Dy,assets:Ny,deal:Uy,offer:Fy,end:Oy,log:()=>`<h2>\u0622\u062E\u0631 \u0627\u0644\u0623\u062D\u062F\u0627\u062B</h2><ul class="logl">${(on()?.log??[]).map(n=>`<li>${n.p==null?"":gr(n.p,22)}<span>${Sr(n)}</span></li>`).join("")||"<li>\u0645\u0627 \u0635\u0627\u0631 \u0634\u064A \u0644\u0644\u062D\u064A\u0646.</li>"}</ul>${on()?.pf?`<p class="sub">\u0622\u062E\u0631 \u0633\u062D\u0628\u0629: ${on().pf.solo?"\u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632\u060C \u0644\u0623\u0646 \u0641\u064A\u0647 \u0644\u0627\u0639\u0628 \u0648\u0627\u062D\u062F \u0628\u0633":`\u0645\u0646 ${[on().pf.c,on().pf.w].map(n=>n===he()?"\u0631\u0642\u0645\u0643":`\u0631\u0642\u0645 ${ke(Ie(n))}`).join(" \u0648")}`}. \u062A\u0623\u0643\u062F \u062C\u0647\u0627\u0632\u0643 \u0645\u0646 ${le(Xe.stats.good)}${Xe.stats.bad?`\u060C \u0648\u0645\u0627 \u0637\u0627\u0628\u0642\u062A ${le(Xe.stats.bad)}`:""}.</p>`:""}<div class="row">${oe("close","\u0631\u062C\u0648\u0639","main")}</div>`,menu(){return`<h2>\u062E\u064A\u0627\u0631\u0627\u062A</h2><div class="list">${oe("invite",lt.full()?"\u0627\u062F\u0639\u064F \u0636\u064A\u0648\u0641":"\u0627\u062F\u0639\u064F \u0644\u0627\u0639\u0628\u064A\u0646 \u0623\u0648 \u0636\u064A\u0648\u0641")}${oe("people",lt.amBoss()?"\u0627\u0644\u062D\u0636\u0648\u0631 \u0648\u0645\u0627\u064A\u0643\u0627\u062A \u0627\u0644\u0636\u064A\u0648\u0641":"\u0627\u0644\u062D\u0636\u0648\u0631")}${lt.S.g?oe("log","\u0622\u062E\u0631 \u0627\u0644\u0623\u062D\u062F\u0627\u062B"):""}${oe("tips","\u0643\u064A\u0641 \u0623\u0644\u0639\u0628")}${oe("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`}},act:{end(){lt.show("end")},log(){lt.backTo=null,lt.show("log")},askFor(){let n=on().own[vc];de=xc(n),de.take.i=[vc],ge.glow(null),lt.show("deal")},dealWith(){de=xc(Eu),lt.show("deal")},sendDeal(){if(!de)return;let n={t:"offer",oid:Qn(8),to:de.to,give:de.give,take:de.take,...de.re?{re:de.re}:{}};if(!Li(Ae(),{f:he(),...n})){lt.toast(de.give.c>Ae().p[he()].c?"\u0645\u0627 \u0645\u0639\u0643 \u0647\u0627\u0644\u0645\u0628\u0644\u063A":de.take.c>Ae().p[de.to].c?"\u0645\u0627 \u0645\u0639\u0647 \u0647\u0627\u0644\u0645\u0628\u0644\u063A":"\u0627\u062E\u062A\u0631 \u0634\u064A \u062A\u0627\u062E\u0630\u0647 \u0623\u0648 \u062A\u0639\u0637\u064A\u0647");return}Xe.request(n)&&(lt.toast(`\u0623\u0631\u0633\u0644\u0646\u0627 \u0627\u0644\u0635\u0641\u0642\u0629 \u0644\u0640${Ie(de.to)}`),de=null,lt.show(null))},yes(){let n=on().of.find(t=>t.to===he());n&&(Xe.request({t:"yes",oid:n.id}),lt.show(null))},no(){let n=on().of.find(t=>t.to===he());n&&(Xe.request({t:"no",oid:n.id}),lt.show(null))},edit(){let n=on().of.find(t=>t.to===he());n&&(de={to:n.f,give:structuredClone(n.take),take:structuredClone(n.give),re:n.id},lt.show("deal"))},again(){Xe.request({t:"again"}),setTimeout(()=>lt.sheet==="end"&&lt.show("end",!0),200)}},onClick(n){let t=n.dataset;if(t.do)return Xe.request({t:t.do,i:+t.i}),!0;if(t.to)return de=xc(+t.to),lt.show("deal",!0),!0;if(t.pk){let e=de[t.pk],i=+t.i;return e.i=e.i.includes(i)?e.i.filter(s=>s!==i):[...e.i,i],lt.show("deal",!0),!0}if(t.jk)return de[t.jk].j=de[t.jk].j?0:1,lt.show("deal",!0),!0;if(t.cash){let e=t.cash==="give"?he():de.to;return de[t.cash].c=Math.max(0,Math.min(on().p[e].c,de[t.cash].c+ +t.d)),lt.show("deal",!0),!0}},onMenu(){if(Ae()?.ph==="over"&&lt.sheet===null)return lt.backTo=null,lt.show("end"),!0},onSheet(n){n!=="cell"&&ge.glow(null)},start(){lt.show(null),lt.setSeats({},!0)},inset(n){let t=n.home;ge.setInset(n.wide?{t:6,b:6,l:6,r:(t?Math.max(n.sheetW,n.col):n.col)+6}:{t:t?10:n.foe,b:t?Math.min(n.sheet,n.H*.62):n.dock,l:0,r:0})}}),Xe=pp({A:lt,ready:$o,rid:Qn,toast:lt.toast,k:(window.GAME_CFG??{}).fast?.12:1}),Ip=n=>parseInt(String(n).replace(/[٠-٩]/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(t)).replace(/\D/g,"")||"0",10);Kt("#sheet").addEventListener("input",n=>{let t=n.target.dataset.in;t&&de&&(de[t].c=Math.max(0,Ip(n.target.value)))});Kt("#sheet").addEventListener("change",n=>{let t=n.target.dataset.in;t&&de&&(de[t].c=Math.min(de[t].c,on().p[t==="give"?he():de.to].c),lt.show("deal",!0))});Kt("#dock").addEventListener("input",n=>{n.target.id==="sealN"&&(Sc=n.target.value)});Kt("#acts").onclick=async n=>{let t=n.target.closest("[data-act]")?.dataset.act;if(t){if(We.unlock(),lt.voice?.unlock(),t==="start")return lt.ACT.startNow();if(t==="inv")return lt.backTo=null,lt.show("invite");if(t==="end"&&Ae()?.ph==="over")return lt.show("end");if(t==="mine")return Ru(he());if(t==="deal")return de=null,lt.show("deal");if(qo()){if(t==="roll"){let e=Xe.humans().length>1?await Xe.seal():null;Xe.request({t,h:e})}else if(t.startsWith("bid"))Xe.request({t:"bid",n:Ae().a.n+ +t.slice(3)});else if(t==="seal"||t==="seal0"){let e=t==="seal0"?0:Ip(Sc);if(e>Ae().p[he()].c)return lt.toast(`\u0645\u0639\u0643 ${le(Ae().p[he()].c)} \u0628\u0633`);document.activeElement?.blur?.(),Sc="",Xe.request({t:"seal",n:e})}else Xe.request({t});lt.hud()}}};function Ru(n){n<0||!Ae()||(Eu=n,lt.backTo=null,lt.show("assets"))}Kt("#pls").onclick=n=>{let t=n.target.closest("[data-p]");t&&Ae()&&Ru(+t.dataset.p)};Kt("#mine").onclick=()=>Ru(he());Kt("#deal").onclick=()=>{Cs()&&(de=null,lt.backTo=null,lt.show("deal"))};Kt("#askGo").onclick=()=>{lt.backTo=null,lt.show("offer")};Kt("#flip").onclick=()=>{let n=ge.view.mode!=="top";qe.set("top",n),ge.setMode(n?"top":"follow")};Kt("#reset").onclick=()=>ge.resetView();addEventListener("keydown",n=>{n.key==="Escape"&&lt.sheet&&!lt.isEntry()&&lt.sheet!=="invite"&&lt.ACT.close()});var By=/[?&]r=/.test(location.search);location.search&&history.replaceState(null,"",location.pathname+location.hash);ge.start();lt.start();By&&!lt.room&&lt.toast("\u0647\u0630\u0627 \u0631\u0627\u0628\u0637 \u062C\u0644\u0633\u0629 \u0645\u0646 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629. \u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629 \u062C\u062F\u064A\u062F\u0629",6e3);window.__game={A:lt,stage:ge,Q:_u,R:Xe,get S(){return lt.S},get g(){return lt.S.g},get vg(){return ss},get me(){return lt.me},get seat(){return he()},get links(){return lt.links},get ready(){return $o()},canAct:qo,mySeat:lt.mySeat,boss:lt.boss,guests:lt.guests,peers:lt.peers,async do(n){return n.t==="roll"&&(n={...n,h:await Xe.seal()}),Xe.request(n)}};})();
