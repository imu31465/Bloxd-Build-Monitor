export const id = 176;
export const ids = [176, 254];
export const modules = {
  37249: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      CAPPED_COUNTS_VISIT_CAP: () => vx,
      reportCappedWasmFailure: () => fx,
      reportUncappedWasmFailure: () => ox,
      reportWasmCrash: () => rx,
      reportWasmFailure: () => Bx
    });
    var Kx = Hx(2225);

    function rx(xx) {
      (0, Kx.reportClientError)("wasm_load", xx.message, xx.code)
    }
    const vx = Kx.MAX_ERRORS_PER_VISIT - 4;

    function Bx(xx, Ex, Hx, rx) {
      (0, Kx.reportClientError)(xx, Ex, Hx, !1, Kx.MAX_ERRORS_PER_VISIT, {
        context: rx
      })
    }

    function ox(xx, Ex, Hx, rx) {
      (0, Kx.reportClientError)(xx, Ex, Hx, !1, 1 / 0, {
        context: rx
      })
    }

    function fx(xx, Ex, Hx, rx) {
      (0, Kx.reportClientError)(xx, Ex, Hx, !1, vx, {
        context: rx
      })
    }
  },
  39730: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      WasmTextureWorker: () => Ax
    });
    var Kx = Hx(730),
      rx = Hx(5653),
      vx = Hx(39733),
      Bx = Hx.n(vx);

    function ox() {
      return Bx()('(()=>{var xx={d:(Ex,Hx)=>{for(var Kx in Hx)xx.o(Hx,Kx)&&!xx.o(Ex,Kx)&&Object.defineProperty(Ex,Kx,{enumerable:!0,get:Hx[Kx]})},o:(xx,Ex)=>Object.prototype.hasOwnProperty.call(xx,Ex),r:xx=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(xx,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(xx,"__esModule",{value:!0})}},Ex={};xx.r(Ex),xx.d(Ex,{tx:()=>Hx,sx:()=>Kx,default:()=>Fx,initSync:()=>Dx,HE:()=>rx});class Hx{__destroy_into_raw(){const xx=this.__wbg_ptr;return this.__wbg_ptr=0,Bx.unregister(this),xx}free(){const xx=this.__destroy_into_raw();Qx.akOZ(xx,0)}BE(xx){const Ex=function(xx,Ex){const Hx=Ex(1*xx.length,1)>>>0;return Zx().set(xx,Hx/1),nx=xx.length,Hx}(xx,Qx.yn7g),Hx=nx;return Qx.wSKL(this.__wbg_ptr,Ex,Hx)>>>0}MH(){const xx=Qx.qL74(this.__wbg_ptr);var Ex=ox(xx[0],xx[1]).slice();return Qx.k5Ry(xx[0],4*xx[1],4),Ex}LH(){let xx,Ex;try{const Hx=Qx.faEU(this.__wbg_ptr);return xx=Hx[0],Ex=Hx[1],Tx(Hx[0],Hx[1])}finally{Qx.k5Ry(xx,Ex,1)}}Or(){return Qx.JAfm(this.__wbg_ptr)>>>0}MB(){return Qx.mIMQ(this.__wbg_ptr)>>>0}To(){let xx,Ex;try{const Hx=Qx.bFRX(this.__wbg_ptr);return xx=Hx[0],Ex=Hx[1],Tx(Hx[0],Hx[1])}finally{Qx.k5Ry(xx,Ex,1)}}So(){const xx=Qx.U6sE(this.__wbg_ptr);var Ex=ox(xx[0],xx[1]).slice();return Qx.k5Ry(xx[0],4*xx[1],4),Ex}do(){const xx=Qx.LBWk(this.__wbg_ptr);var Ex,Hx,Kx=(Ex=xx[0],Hx=xx[1],Ex>>>=0,cx().subarray(Ex/8,Ex/8+Hx)).slice();return Qx.k5Ry(xx[0],8*xx[1],8),Kx}Do(){return Qx.pWIm(this.__wbg_ptr)>>>0}If(xx){const Ex=Qx.uBex(this.__wbg_ptr,xx);if(Ex[1])throw Gx(Ex[0])}cc(){Qx.vCUi(this.__wbg_ptr)}ec(){Qx.H5W1(this.__wbg_ptr)}xf(){const xx=Qx.yqr0(this.__wbg_ptr);if(xx[1])throw Gx(xx[0])}LT(){return Qx.JLcc(this.__wbg_ptr)>>>0}ac(){const xx=Qx.GHt0(this.__wbg_ptr);if(xx[1])throw Gx(xx[0])}op(xx,Ex){const Hx=Qx.Nw4w(this.__wbg_ptr,xx,Ex);if(Hx[1])throw Gx(Hx[0])}ip(xx){let Ex,Hx;try{const vx=Qx.Pdfc(this.__wbg_ptr,xx);var Kx=vx[0],rx=vx[1];if(vx[3])throw Kx=0,rx=0,Gx(vx[2]);return Ex=Kx,Hx=rx,Tx(Kx,rx)}finally{Qx.k5Ry(Ex,Hx,1)}}Eh(xx){return Qx.cyVc(this.__wbg_ptr,xx)>>>0}Hh(xx){return Qx.GlVp(this.__wbg_ptr,xx)>>>0}Lo(){const xx=Qx.EnOm(this.__wbg_ptr);var Ex=ox(xx[0],xx[1]).slice();return Qx.k5Ry(xx[0],4*xx[1],4),Ex}Kh(){return 0!==Qx.FNKW(this.__wbg_ptr)}constructor(xx,Ex,Hx,Kx,rx,vx){const ox=dx(xx,Qx.yn7g,Qx.kMVU),fx=nx,Tx=Sx(Ex,Qx.yn7g),px=nx,hx=function(xx,Ex){const Hx=Ex(8*xx.length,8)>>>0;return cx().set(xx,Hx/8),nx=xx.length,Hx}(Hx,Qx.yn7g),Px=nx,Zx=Sx(Kx,Qx.yn7g),jx=nx,Yx=Sx(rx,Qx.yn7g),ux=nx,ax=Qx.Lev8(ox,fx,Tx,px,hx,Px,Zx,jx,Yx,ux,vx);if(ax[2])throw Gx(ax[1]);return this.__wbg_ptr=ax[0],Bx.register(this,this.__wbg_ptr,this),this}rh(){let xx,Ex;try{const Hx=Qx.x5iO(this.__wbg_ptr);return xx=Hx[0],Ex=Hx[1],Tx(Hx[0],Hx[1])}finally{Qx.k5Ry(xx,Ex,1)}}Bh(xx,Ex){const Hx=dx(xx,Qx.yn7g,Qx.kMVU),Kx=nx,rx=Sx(Ex,Qx.yn7g),vx=nx,Bx=Qx.YuJJ(this.__wbg_ptr,Hx,Kx,rx,vx);if(Bx[1])throw Gx(Bx[0])}oh(){return Qx.U5V9(this.__wbg_ptr)>>>0}fh(){return Qx.DrJ7(this.__wbg_ptr)>>>0}BT(){return Qx.Xr0S(this.__wbg_ptr)>>>0}io(){return Qx.d1Y9(this.__wbg_ptr)>>>0}warnings(){let xx,Ex;try{const Hx=Qx.MdBX(this.__wbg_ptr);return xx=Hx[0],Ex=Hx[1],Tx(Hx[0],Hx[1])}finally{Qx.k5Ry(xx,Ex,1)}}}function Kx(xx,Ex){const Hx=dx(xx,Qx.yn7g,Qx.kMVU),Kx=nx,rx=Qx.XUj9(Hx,Kx,Ex);if(rx[1])throw Gx(rx[0])}function rx(){Qx.lpQv()}function vx(){return{__proto__:null,rcJ4:{__proto__:null,bYeq:function(xx,Ex){return function(xx){Yx===jx.length&&jx.push(jx.length+1);const Ex=Yx;return Yx=jx[Ex],jx[Ex]=xx,Ex}(Error(Tx(xx,Ex)))},zSsC:function(xx,Ex){throw new Error(Tx(xx,Ex))},zJtO:function(xx,Ex){console.error(Tx(xx,Ex))}}}}Symbol.dispose&&(Hx.prototype[Symbol.dispose]=Hx.prototype.free);const Bx="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((xx=>Qx.akOZ(xx,1)));function ox(xx,Ex){return xx>>>=0,hx().subarray(xx/4,xx/4+Ex)}let fx=null;function cx(){return null!==fx&&0!==fx.byteLength||(fx=new Float64Array(Qx.memory.buffer)),fx}function Tx(xx,Ex){return function(xx,Ex){Rx+=Ex,Rx>=ax&&(ux=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),ux.decode(),Rx=Ex);return ux.decode(Zx().subarray(xx,xx+Ex))}(xx>>>0,Ex)}let px=null;function hx(){return null!==px&&0!==px.byteLength||(px=new Uint32Array(Qx.memory.buffer)),px}let Px=null;function Zx(){return null!==Px&&0!==Px.byteLength||(Px=new Uint8Array(Qx.memory.buffer)),Px}let jx=new Array(1024).fill(void 0);jx.push(void 0,null,!0,!1);let Yx=jx.length;function Sx(xx,Ex){const Hx=Ex(4*xx.length,4)>>>0;return hx().set(xx,Hx/4),nx=xx.length,Hx}function dx(xx,Ex,Hx){if(void 0===Hx){const Hx=tx.encode(xx),Kx=Ex(Hx.length,1)>>>0;return Zx().subarray(Kx,Kx+Hx.length).set(Hx),nx=Hx.length,Kx}let Kx=xx.length,rx=Ex(Kx,1)>>>0;const vx=Zx();let Bx=0;for(;Bx<Kx;Bx++){const Ex=xx.charCodeAt(Bx);if(Ex>127)break;vx[rx+Bx]=Ex}if(Bx!==Kx){0!==Bx&&(xx=xx.slice(Bx)),rx=Hx(rx,Kx,Kx=Bx+3*xx.length,1)>>>0;const Ex=Zx().subarray(rx+Bx,rx+Kx);Bx+=tx.encodeInto(xx,Ex).written,rx=Hx(rx,Kx,Bx,1)>>>0}return nx=Bx,rx}function Gx(xx){const Ex=function(xx){return jx[xx]}(xx);return function(xx){xx<1028||(jx[xx]=Yx,Yx=xx)}(xx),Ex}let ux=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});ux.decode();const ax=2146435072;let Rx=0;const tx=new TextEncoder;"encodeInto"in tx||(tx.encodeInto=function(xx,Ex){const Hx=tx.encode(xx);return Ex.set(Hx),{read:xx.length,written:Hx.length}});let Ax,bx,Qx,nx=0;function wx(xx,Ex){return bx=xx,Qx=xx.exports,Ax=Ex,fx=null,px=null,Px=null,Qx.Abpb(),Qx}function Dx(xx){if(void 0!==Qx)return Qx;void 0!==xx&&(Object.getPrototypeOf(xx)===Object.prototype?({module:xx}=xx):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const Ex=vx();xx instanceof WebAssembly.Module||(xx=new WebAssembly.Module(xx));return wx(new WebAssembly.Instance(xx,Ex),xx)}async function Fx(xx){if(void 0!==Qx)return Qx;void 0!==xx&&(Object.getPrototypeOf(xx)===Object.prototype?({module_or_path:xx}=xx):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const Ex=vx();("string"===typeof xx||"function"===typeof Request&&xx instanceof Request||"function"===typeof URL&&xx instanceof URL)&&(xx=fetch(xx));const{instance:Hx,module:Kx}=await async function(xx,Ex){if("function"===typeof Response&&xx instanceof Response){if(!xx.ok)throw new Error(`failed to fetch Wasm: ${xx.status} ${xx.statusText} fetching \'${xx.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(xx,Ex)}catch(Hx){if(!function(xx){switch(xx){case"basic":case"cors":case"default":return!0}return!1}(xx.type)||"application/wasm"===xx.headers.get("Content-Type"))throw Hx;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",Hx)}const Kx=await xx.arrayBuffer();return await WebAssembly.instantiate(Kx,Ex)}{const Hx=await WebAssembly.instantiate(xx,Ex);return Hx instanceof WebAssembly.Instance?{instance:Hx,module:xx}:Hx}}(await xx,Ex);return wx(Hx,Kx)}let Xx=null,qx=null;function gx(xx){if(null!==qx)throw qx;if(null===Xx)try{const{memory:Hx}=Dx({module:xx});Xx={wasm:Ex,memory:Hx}}catch(Hx){throw qx=function(xx,Ex){return new Error(`${xx}: ${Ex instanceof Error?`${Ex.name}: ${Ex.message}`:String(Ex)}`,{cause:Ex})}("instantiate",Hx),qx}return Xx}function Vx(xx){return xx instanceof Error?xx.message:String(xx)}const Ix=0,lx=1,yx=2,Ux=3,kx=4;Error;function Mx(xx){return`the texture module didn\'t load (${Vx(xx)})`}function Jx(xx){return""===xx?[]:xx.split("\\0")}const ex=self;let mx=null,Lx=null,Ox=Ix,Wx=0;function ix(xx){const Ex=performance.now();var Hx,Kx;(xx!==Ox||Ex-Wx>=1e3)&&(Ox=xx,Wx=Ex,ex.postMessage({type:"progress",stage:xx,wasmBytes:null!==(Hx=null===(Kx=Lx)||void 0===Kx?void 0:Kx.buffer.byteLength)&&void 0!==Hx?Hx:0}))}const{FileReaderSync:zx}=self;function Nx(xx){return(new zx).readAsDataURL(new Blob([xx],{type:"image/png"}))}function Cx(xx,Ex){ex.postMessage({type:"sheet",sheet:xx,pixels:Ex},[Ex.buffer])}function sx(xx){let Ex;ix(lx);try{Ex=gx(xx.module)}catch(Bx){return void ex.postMessage({type:"failed",reason:Mx(Bx),moduleLoad:!0})}Lx=Ex.memory,ix(yx);const{assets:Hx,layerCap:Kx,warnings:rx,generator:vx}=function(xx,Ex,Hx,Kx,rx,vx,Bx){var ox;const{wasm:fx,memory:cx}=xx,{strings:Tx,blocks:px,numbers:hx,index:Px,armour:Zx}=Ex,jx=new fx.tx(Tx,px,hx,Px,Zx,Hx),Yx=Kx.sources.map((xx=>(null===vx||void 0===vx||vx(yx),jx.BE(xx)))),Sx=new Uint32Array(2*Kx.sourceOfName.length);for(const[nx,wx]of Kx.sourceOfName.entries())Sx[2*nx]=nx,Sx[2*nx+1]=Yx[wx];jx.Bh(Kx.names,Sx),null===vx||void 0===vx||vx(Ux),jx.op(rx,null!==(ox=null===Bx||void 0===Bx?void 0:Bx.layers)&&void 0!==ox?ox:0),null===vx||void 0===vx||vx(kx);const dx={};for(const[nx,wx]of Jx(jx.rh()).entries())null===vx||void 0===vx||vx(kx),dx[wx]=jx.ip(nx);const Gx={},ux=jx.MH(),ax=new Map;for(const[nx,wx]of Jx(jx.LH()).entries()){const xx=ux[nx];ax.has(xx)||(null===vx||void 0===vx||vx(kx),ax.set(xx,jx.ip(xx))),Gx[wx]=ax.get(xx)}jx.cc();const Rx=Array.from(jx.Lo()),tx=[],Ax=[],bx=(xx,Ex)=>new Uint8ClampedArray(cx.buffer,xx,Ex).slice();if(Bx){for(let xx=0;xx<Rx.length;xx++)null===vx||void 0===vx||vx(kx),jx.If(xx),jx.xf(),tx.push(Bx.dataUrl(new Uint8Array(cx.buffer,jx.BT(),jx.fh()))),Bx.onSheet(xx,bx(jx.io(),jx.oh()));jx.ec()}const Qx=jx.LT();for(let nx=Qx;nx<Qx+jx.MB();nx++)null===vx||void 0===vx||vx(kx),tx.push(jx.ip(nx)),Ax.push(bx(jx.Hh(nx),jx.Eh(nx)));return{assets:{rotatedBlockTextures:dx,animatedBlockTextures:Gx,blockAtlasArr:tx,blockAtlasPixels:Ax,armourAtlas:jx.ip(jx.Or()),imagesPerAtlas:Rx,blockAtlasWidth:jx.Do()},layerCap:jx.Kh()?rx:0,warnings:jx.warnings(),generator:jx}}(Ex,xx.inputs,xx.isDefaultPack,{sources:xx.sources,names:xx.names,sourceOfName:xx.sourceOfName},xx.maxLayerWidth,ix,xx.sheetLayers>0?{layers:xx.sheetLayers,onSheet:Cx,dataUrl:Nx}:void 0);mx=vx,ex.postMessage({type:"required",assets:Hx,layerCap:Kx,warnings:rx},Hx.blockAtlasPixels.map((xx=>xx.buffer)))}self.onmessageerror=()=>{ex.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=xx=>{let{data:Ex}=xx;try{"required"===Ex.type?sx(Ex):function(){if(!mx)throw new Error("No required assets to follow");const{colours:xx,warnings:Ex}=function(xx){return xx.ac(),{colours:{blocks:xx.To(),counts:xx.So(),values:xx.do()},warnings:xx.warnings()}}(mx);ex.postMessage({type:"optional",...xx,warnings:Ex},[xx.counts.buffer,xx.values.buffer])}()}catch(Hx){const xx=Vx(Hx),Ex=Hx instanceof WebAssembly.RuntimeError?`wasm trapped (${xx})`:xx;ex.postMessage({type:"failed",reason:Ex,stack:Hx instanceof Error?Hx.stack:void 0})}}})();', "Worker", void 0, Hx.p + "generation.worker.27bb727f.worker.js")
    }
    var fx = Hx(3148),
      cx = Hx(39748),
      Tx = Hx(9044);
    let px = null;

    function hx() {
      return px ??= (async () => (0, cx.d)((() => (0, fx.E)(new URL(new URL(new Hx.U(Hx(39754)).href, globalThis.location?.href).href), (0, Tx.b)("bloxd_wasm_textures", "optional")))))().catch((xx => {
        throw function(xx, Ex) {
          return new Error(`${xx}: ${Ex instanceof Error?`${Ex.name}: ${Ex.message}`:String(Ex)}`, {
            cause: Ex
          })
        }((0, fx.I)(xx), xx)
      })), px
    }
    var Px = Hx(3139),
      Zx = (Hx(37249), Hx(5680), Hx(5675));
    Hx(2225), Hx(39739), Hx(39744);
    Hx(971);

    function jx() {
      return "undefined" === typeof WebAssembly
    }
    var Yx = Hx(5686),
      Sx = Hx(5683),
      dx = Hx(5662);

    function Gx(xx) {
      return "" === xx ? [] : xx.split("\0")
    }

    function ux(xx) {
      if ("" !== xx)
        for (const Ex of xx.split("\n")) console.error(Ex)
    }

    function ax(xx, Ex) {
      return async function(xx, Ex) {
        const Hx = Object.keys(xx),
          Kx = [],
          rx = new Map,
          vx = new Uint32Array(Hx.length);
        for (const [Bx, ox] of Hx.entries()) {
          const {
            url: Ex
          } = xx[ox];
          rx.has(Ex) || (rx.set(Ex, Kx.length), Kx.push(Ex)), vx[Bx] = rx.get(Ex)
        }
        return {
          sources: await Ex(Kx),
          names: Hx.join("\0"),
          sourceOfName: vx
        }
      }(xx, (async xx => {
        const Hx = await async function(xx, Ex) {
          const Hx = new AbortController,
            Kx = () => {
              Hx.abort()
            };
          Ex.addEventListener("abort", Kx);
          try {
            const Ex = await Promise.all(xx.map((async xx => {
              try {
                const Ex = await fetch(xx, {
                  signal: Hx.signal
                });
                if (!Ex.ok) throw new Error(`HTTP ${Ex.status}`);
                return [xx, await Ex.blob()]
              } catch (Ex) {
                throw Hx.abort(), new Yx.o(Yx.n.Fetch, `fetching ${xx} failed: ${(0,Sx.g)(Ex)}`)
              }
            })));
            return new Map(Ex)
          } finally {
            Ex.removeEventListener("abort", Kx)
          }
        }(xx.filter((xx => !xx.startsWith("data:"))), Ex);
        return Promise.all(xx.map((xx => {
          var Ex;
          return (0, dx.f)(null !== (Ex = Hx.get(xx)) && void 0 !== Ex ? Ex : xx)
        })))
      }))
    }

    function Rx(xx, Ex) {
      const Hx = Yx.o.from(xx, Ex ? Yx.n.Optional : Yx.n.Error);
      return Hx.code !== Yx.n.Fetch && Hx.code !== Yx.n.Error && (0, Zx.h)(Hx.message), Hx
    }

    function tx(xx) {
      return xx.message ? new Error(`the texture worker failed: ${xx.message}`) : new Yx.o(Yx.n.Load, "the texture worker failed to start")
    }
    class Ax {
      constructor(xx) {
        this.worker = xx, this.failure = void 0, this.abandonStep = null, xx.addEventListener("error", (xx => {
          xx.preventDefault(), this.failure ??= tx(xx)
        }))
      }
      static async generateRequired(xx, Ex, Hx, vx) {
        let Bx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Yx.e,
          fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const cx = function() {
          if (jx()) return "this browser has no WebAssembly";
          const xx = (0, Px.q)();
          return "compile" === xx || "instantiate" === xx ? `the core wasm didn't load here (${(0,Px.j)()})` : null
        }();
        if (null !== cx) throw Rx(new Yx.o(Yx.n.Load, cx), !1);
        let Tx;
        const px = new AbortController;
        try {
          Tx = new Ax(function() {
            try {
              return new ox
            } catch (xx) {
              throw new Yx.o(Yx.n.Load, `the texture worker failed to start: ${(0,Sx.g)(xx)}`)
            }
          }());
          const cx = hx().catch((xx => {
              throw new Yx.o(Yx.n.Load, function(xx) {
                return `the texture module didn't load (${(0,Sx.g)(xx)})`
              }(xx))
            })),
            Px = (async () => {
              const vx = function(xx, Ex, Hx) {
                const Kx = [],
                  rx = new Map,
                  vx = xx => {
                    let Ex = rx.get(xx);
                    return void 0 === Ex && (Ex = Kx.length, Kx.push(xx), rx.set(xx, Ex)), Ex
                  },
                  Bx = [],
                  ox = [],
                  fx = new Map,
                  cx = (xx, Ex) => {
                    const Hx = "object" === typeof xx && null !== xx && "animTextures" in xx ? xx.animTextures : void 0;
                    if (!Array.isArray(Hx) || !Hx.every((xx => "string" === typeof xx))) throw new Error(`Block ${Ex} has textureInfo the encoding doesn't cover`);
                    Bx.push(Hx.length, ...Hx.map(vx))
                  };
                let Tx = 0;
                for (const Px in xx) {
                  const Ex = xx[Px];
                  Bx.push(vx(Px));
                  const Hx = (Ex.transTex ? 1 : 0) | (Ex.Th ? 2 : 0) | (Ex.particlesIgnoreBlack ? 4 : 0),
                    Kx = "string" === typeof Ex.itemTexture ? vx(Ex.itemTexture) : 4294967295,
                    rx = `${Hx},${Kx}`,
                    px = Ex.textureInfo,
                    hx = fx.get(px);
                  if ((null === hx || void 0 === hx ? void 0 : hx.fields) !== rx)
                    if (fx.set(px, {
                        entry: Tx++,
                        fields: rx
                      }), Bx.push(1, Hx, Kx), "string" === typeof px) Bx.push(1, vx(px));
                    else if (Array.isArray(px)) {
                    Bx.push(3, px.length);
                    for (const xx of px) "string" === typeof xx ? Bx.push(0, vx(xx)) : "number" === typeof xx ? (Bx.push(2, ox.length), ox.push(xx)) : (Bx.push(1), cx(xx, Px))
                  } else px ? (Bx.push(2), cx(px, Px)) : Bx.push(0);
                  else Bx.push(0, hx.entry), Tx++
                }
                const px = [];
                for (const Px in Ex) px.push(vx(Px), Ex[Px]);
                const hx = new Uint32Array(Hx.map(vx));
                return {
                  strings: Kx.join("\0"),
                  blocks: new Uint32Array(Bx),
                  numbers: new Float64Array(ox),
                  index: new Uint32Array(px),
                  armour: hx
                }
              }(xx, Ex, Kx.e.map(rx.k));
              return {
                inputs: vx,
                sources: await ax(Hx, px.signal)
              }
            })(),
            [Zx, {
              inputs: jx,
              sources: dx
            }] = await Promise.all([cx, Px]),
            Gx = [jx.blocks.buffer, jx.numbers.buffer, jx.index.buffer, jx.armour.buffer, dx.sourceOfName.buffer];
          for (const xx of dx.sources) Gx.push(xx.buffer);
          const Rx = [],
            {
              assets: tx,
              layerCap: bx,
              warnings: Qx
            } = await Tx.request({
              type: "required",
              module: Zx,
              inputs: jx,
              isDefaultPack: vx,
              maxLayerWidth: Bx,
              sheetLayers: fx,
              ...dx
            }, Gx, ((xx, Ex) => {
              Rx[xx] = Ex
            }));
          return fx > 0 && (tx.blockAtlasPixels = function(xx, Ex) {
            const Hx = [];
            for (let Kx = 0; Kx < Ex; Kx++) {
              const rx = xx[Kx];
              if (void 0 === rx) throw new Error(`the texture worker's sheet ${Kx} of ${Ex} didn't arrive`);
              Hx.push(rx)
            }
            return Hx
          }(Rx, tx.imagesPerAtlas.length)), ux(Qx), {
            assets: tx,
            layerCap: bx,
            worker: Tx
          }
        } catch (dx) {
          var Zx;
          throw px.abort(), null === (Zx = Tx) || void 0 === Zx || Zx.terminate(), Rx(dx, !1)
        }
      }
      async generateOptional() {
        let xx;
        try {
          xx = await this.request({
            type: "optional"
          }, [])
        } catch (Ex) {
          throw Rx(Ex, !0)
        } finally {
          this.terminate()
        }
        return ux(xx.warnings),
          function(xx) {
            let {
              blocks: Ex,
              counts: Hx,
              values: Kx
            } = xx;
            const rx = {};
            let vx = 0;
            for (const [Bx, ox] of Gx(Ex).entries()) {
              const xx = [];
              for (let Ex = 0; Ex < Hx[Bx]; Ex++, vx += 3) xx.push([Kx[vx], Kx[vx + 1], Kx[vx + 2]]);
              rx[ox] = xx
            }
            return rx
          }(xx)
      }
      terminate() {
        var xx;
        this.worker.terminate(), null === (xx = this.abandonStep) || void 0 === xx || xx.call(this)
      }
      request(xx, Ex, Hx) {
        return new Promise(((Kx, rx) => {
          if (void 0 !== this.failure) return void rx(this.failure);
          let vx = Yx.p.None,
            Bx = 0,
            ox = null;
          const fx = () => {
            var xx;
            null === (xx = ox) || void 0 === xx || xx.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            fx(), rx(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = Ex => {
            let {
              data: cx
            } = Ex;
            var Tx;
            if ("progress" === cx.type) return vx = cx.stage, Bx = cx.wasmBytes, void(null === (Tx = ox) || void 0 === Tx || Tx.restart(vx === Yx.p.Generating ? Yx.g : Yx.j));
            "sheet" === cx.type && Hx ? Hx(cx.sheet, cx.pixels) : (fx(), "failed" === cx.type ? rx(cx.moduleLoad ? new Yx.o(Yx.n.Load, cx.reason) : function(xx, Ex) {
              let {
                reason: Hx,
                stack: Kx
              } = xx;
              const rx = new Error(bx(Hx, Ex));
              void 0 !== Kx && (rx.stack = Kx);
              return rx
            }(cx, Bx)) : cx.type !== xx.type ? rx(new Error(`the texture worker answered ${cx.type} to ${xx.type}`)) : Kx(cx))
          }, this.worker.onerror = xx => {
            fx(), rx(tx(xx))
          }, this.worker.onmessageerror = () => {
            fx(), rx(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(xx, Ex), ox = (0, Yx.t)((() => {
              fx();
              const Ex = new Yx.o("required" === xx.type ? `${Yx.n.Stalled}${vx}` : Yx.n.Optional, bx("the texture worker stopped responding", Bx));
              rx(Ex)
            }))
          } catch (cx) {
            fx(), rx(cx)
          }
        }))
      }
    }

    function bx(xx, Ex) {
      return Ex > 0 ? `${xx}, its module's memory ${Math.round(Ex/2**20)} MiB` : xx
    }
  },
  39739: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      e: () => rx,
      g: () => vx
    });
    const Kx = 1024,
      rx = 1024 * Kx;

    function vx(xx) {
      return (xx / rx).toFixed(1)
    }
  },
  39744: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      g: () => vx,
      j: () => cx
    });
    var Kx = Hx(16);
    const rx = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function vx(xx) {
      if (xx instanceof WebAssembly.RuntimeError) return !0;
      const Ex = xx instanceof Error ? xx.stack : void 0;
      return "string" === typeof Ex && rx.test(Ex)
    }
    const Bx = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function ox(xx) {
      var Ex;
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(xx instanceof Error) || !Bx.test(xx.message)) return {};
      if (!("detached" in Hx)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Kx.Y)(null === (Ex = (0, Kx.Q)(Hx, "detached")) || void 0 === Ex ? void 0 : Ex.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const fx = 500;

    function cx(xx) {
      let Ex = "[object Object]";
      try {
        Ex = String(xx)
      } catch {}
      if ("[object Object]" !== Ex) return Ex;
      try {
        var Hx, Kx;
        return null !== (Hx = null === (Kx = JSON.stringify(xx)) || void 0 === Kx ? void 0 : Kx.slice(0, fx)) && void 0 !== Hx ? Hx : Ex
      } catch {
        return Ex
      }
    }
  },
  39733: xx => {
    xx.exports = function(xx, Ex, Hx, Kx) {
      var rx = self || window;
      try {
        try {
          var vx;
          try {
            vx = new rx.Blob([xx])
          } catch (cx) {
            (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
          }
          var Bx = rx.URL || rx.webkitURL,
            ox = Bx.createObjectURL(vx),
            fx = new rx[Ex](ox, Hx);
          return Bx.revokeObjectURL(ox), fx
        } catch (cx) {
          return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
        }
      } catch (cx) {
        if (!Kx) throw Error("Inline worker is not supported");
        return new rx[Ex](Kx, Hx)
      }
    }
  },
  39754: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/bloxd_wasm_textures_bg.46679707832e41db7f47.wasm"
  },
  39748: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      g: () => cx,
      k: () => Tx,
      m: () => vx
    });
    var Kx = Hx(3152);
    let rx = null;

    function vx() {
      if (null === rx) {
        const xx = (0, Kx.g)((xx => {
          xx()
        }));
        rx = {
          core: xx,
          optional: xx
        }
      }
    }

    function Bx(xx) {
      return (0, Kx.g)((Ex => {
        const Hx = () => {
          Ex()
        };
        (0, Kx.p)(xx, Hx, Hx)
      }))
    }

    function ox(xx, Ex) {
      return (0, Kx.g)(((Hx, rx) => {
        const vx = () => {
          let xx;
          try {
            xx = Ex()
          } catch (vx) {
            return void rx(vx)
          }(0, Kx.p)(xx, Hx, rx)
        };
        (0, Kx.p)(xx, vx, vx)
      }))
    }

    function fx(xx) {
      if (null === rx) return xx();
      const Ex = ox(rx.core, xx);
      return rx.core = Bx(Ex), Ex
    }

    function cx(xx) {
      if (null === rx) return xx();
      const Ex = rx.optional,
        Hx = ox((0, Kx.g)((xx => {
          const Hx = () => {
              xx()
            },
            vx = () => {
              (0, Kx.p)((0, Kx.g)((xx => {
                const Ex = () => {
                  const Hx = rx?.core;
                  if (void 0 === Hx) return void xx();
                  const vx = () => {
                    rx?.core === Hx ? xx() : Ex()
                  };
                  (0, Kx.p)(Hx, vx, vx)
                };
                Ex()
              })), Hx, Hx)
            };
          (0, Kx.p)(Ex, vx, vx)
        })), xx);
      return rx.optional = Bx(Hx), Hx
    }

    function Tx() {
      return null !== rx
    }
  },
  9044: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(3148);
    const rx = {
      bloxd_wasm: () => "d5510041a48281a46df011292188a65a9b590e28e63f87de7b6b6f96e9565500",
      bloxd_wasm_client: () => "fac9f9890e3419944485994f0821fb87d764c70334d2a936d92ab5afd0ef0210",
      bloxd_wasm_workers: () => "9671855d883b8b50171732c7639f1cdb51bde92abbc67f920dd79f5f55f0fa4f",
      bloxd_wasm_models: () => "459a0e622d21277cae11c2eeb0c78b2e6281842adb1f47966ba12b22bba472d9",
      bloxd_wasm_webgpu: () => "361e8edd310721edeefebcdb6a42de88bd74c53745af66eb38a93e4874b16a9f",
      bloxd_wasm_webgl: () => "11a6b556e93ae57e204068f47f28edc6fea5efc73bc013698d63610334aade11",
      bloxd_wasm_webgl1: () => "5b1c71d2395485582ffa8ee9fbbd0194a5b97e09e1ff64623d0f404db1dc9916",
      bloxd_wasm_replay: () => "83f9905c9f19e878599908fe5dc21545ec1bd26e22957df1f80a21e5d3c0a431",
      bloxd_wasm_recorder: () => "d64e5a78f9b2c81b57ada475d3e7c9b7ebbafc9e7031265b7ec0504e1f37ebfe",
      bloxd_wasm_anim: () => "cdc5cd89112831feb345af2ac1036772afda83fef0c2a512a84a7f466bd4942e",
      bloxd_wasm_textures: () => "ca6b12ba1b3f1edeba9623081bad8bf127e934187b14c1df5092e84ff6d7ae60",
      bloxd_wasm_shader_pack: () => "5d13031b094f4cbfdb801b28c69db37565d439a5787b23fb871668197095f040"
    };
    var vx = Hx(6999);

    function Bx(xx, Ex) {
      const Hx = Object.prototype.hasOwnProperty.call(rx, xx) ? rx[xx]() : void 0;
      if (void 0 !== Hx) return {
        sha256: Hx,
        onMismatch: () => {
          (0, vx.k)(xx, Ex)
        },
        onReloaded: () => {
          (0, vx.k)(xx, "reload")
        }
      };
      throw new Kx.i(`${xx} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);