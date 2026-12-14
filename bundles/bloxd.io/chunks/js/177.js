export const id = 177;
export const ids = [177, 265];
export const modules = {
  37741: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      CAPPED_COUNTS_VISIT_CAP: () => zp,
      reportCappedWasmFailure: () => ap,
      reportUncappedWasmFailure: () => Dp,
      reportWasmCrash: () => Tp,
      reportWasmFailure: () => Op
    });
    var Zp = gp(2397);

    function Tp(pp) {
      (0, Zp.reportClientError)("wasm_load", pp.message, pp.code)
    }
    const zp = Zp.MAX_ERRORS_PER_VISIT - 4;

    function Op(pp, op, gp, Tp) {
      (0, Zp.reportClientError)(pp, op, gp, !1, Zp.MAX_ERRORS_PER_VISIT, {
        context: Tp
      })
    }

    function Dp(pp, op, gp, Tp) {
      (0, Zp.reportClientError)(pp, op, gp, !1, 1 / 0, {
        context: Tp
      })
    }

    function ap(pp, op, gp, Tp) {
      (0, Zp.reportClientError)(pp, op, gp, !1, zp, {
        context: Tp
      })
    }
  },
  40550: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      WasmTextureWorker: () => Fp
    });
    var Zp = gp(767),
      Tp = gp(5970),
      zp = gp(40553),
      Op = gp.n(zp);

    function Dp() {
      return Op()('(()=>{var pp={d:(op,gp)=>{for(var Zp in gp)pp.o(gp,Zp)&&!pp.o(op,Zp)&&Object.defineProperty(op,Zp,{enumerable:!0,get:gp[Zp]})},o:(pp,op)=>Object.prototype.hasOwnProperty.call(pp,op),r:pp=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(pp,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(pp,"__esModule",{value:!0})}},op={};pp.r(op),pp.d(op,{op:()=>gp,To:()=>Zp,default:()=>kp,initSync:()=>Lp,Do:()=>Tp});class gp{__destroy_into_raw(){const pp=this.__wbg_ptr;return this.__wbg_ptr=0,Op.unregister(this),pp}free(){const pp=this.__destroy_into_raw();yp.sp2J(pp,0)}io(pp){const op=function(pp,op){const gp=op(1*pp.length,1)>>>0;return qp().set(pp,gp/1),sp=pp.length,gp}(pp,yp.X9Mw),gp=sp;return yp.zH5B(this.__wbg_ptr,op,gp)>>>0}do(){const pp=yp.fO8X(this.__wbg_ptr);var op=Dp(pp[0],pp[1]).slice();return yp.oIYh(pp[0],4*pp[1],4),op}So(){let pp,op;try{const gp=yp.lMGL(this.__wbg_ptr);return pp=gp[0],op=gp[1],Ip(gp[0],gp[1])}finally{yp.oIYh(pp,op,1)}}Lo(){return yp.ILxc(this.__wbg_ptr)>>>0}wg(){return yp.JLG6(this.__wbg_ptr)>>>0}eg(){let pp,op;try{const gp=yp.o0Yf(this.__wbg_ptr);return pp=gp[0],op=gp[1],Ip(gp[0],gp[1])}finally{yp.oIYh(pp,op,1)}}BT(){const pp=yp.ppcS(this.__wbg_ptr);var op=Dp(pp[0],pp[1]).slice();return yp.oIYh(pp[0],4*pp[1],4),op}LT(){const pp=yp.Sfjw(this.__wbg_ptr);var op,gp,Zp=(op=pp[0],gp=pp[1],op>>>=0,Bp().subarray(op/8,op/8+gp)).slice();return yp.oIYh(pp[0],8*pp[1],8),Zp}NO(){return yp.tBrT(this.__wbg_ptr)>>>0}Za(pp){const op=yp.ipw1(this.__wbg_ptr,pp);if(op[1])throw dp(op[0])}MB(){yp.sYPa(this.__wbg_ptr)}ll(){yp.nLur(this.__wbg_ptr)}HD(){const pp=yp.cUCu(this.__wbg_ptr);if(pp[1])throw dp(pp[0])}Wl(){return yp.dWbV(this.__wbg_ptr)>>>0}KB(){const pp=yp.x29N(this.__wbg_ptr);if(pp[1])throw dp(pp[0])}cl(pp,op){const gp=yp.jk8W(this.__wbg_ptr,pp,op);if(gp[1])throw dp(gp[0])}Gl(pp){let op,gp;try{const zp=yp.r8SG(this.__wbg_ptr,pp);var Zp=zp[0],Tp=zp[1];if(zp[3])throw Zp=0,Tp=0,dp(zp[2]);return op=Zp,gp=Tp,Ip(Zp,Tp)}finally{yp.oIYh(op,gp,1)}}wl(pp){return yp.ctY5(this.__wbg_ptr,pp)>>>0}Pl(pp){return yp.of4s(this.__wbg_ptr,pp)>>>0}ID(){const pp=yp.outm(this.__wbg_ptr);var op=Dp(pp[0],pp[1]).slice();return yp.oIYh(pp[0],4*pp[1],4),op}Hl(){return 0!==yp.UqPq(this.__wbg_ptr)}constructor(pp,op,gp,Zp,Tp,zp){const Dp=rp(pp,yp.X9Mw,yp.HoWY),ap=sp,Ip=Up(op,yp.X9Mw),lp=sp,bp=function(pp,op){const gp=op(8*pp.length,8)>>>0;return Bp().set(pp,gp/8),sp=pp.length,gp}(gp,yp.X9Mw),jp=sp,qp=Up(Zp,yp.X9Mw),Cp=sp,ip=Up(Tp,yp.X9Mw),Vp=sp,vp=yp.ursy(Dp,ap,Ip,lp,bp,jp,qp,Cp,ip,Vp,zp);if(vp[2])throw dp(vp[1]);return this.__wbg_ptr=vp[0],Op.register(this,this.__wbg_ptr,this),this}ul(){let pp,op;try{const gp=yp.Eyvm(this.__wbg_ptr);return pp=gp[0],op=gp[1],Ip(gp[0],gp[1])}finally{yp.oIYh(pp,op,1)}}Yl(pp,op){const gp=rp(pp,yp.X9Mw,yp.HoWY),Zp=sp,Tp=Up(op,yp.X9Mw),zp=sp,Op=yp.hvU2(this.__wbg_ptr,gp,Zp,Tp,zp);if(Op[1])throw dp(Op[0])}xl(){return yp.Juvm(this.__wbg_ptr)>>>0}Ql(){return yp.cGPO(this.__wbg_ptr)>>>0}ml(){return yp.KQR8(this.__wbg_ptr)>>>0}FD(){return yp.PYBH(this.__wbg_ptr)>>>0}warnings(){let pp,op;try{const gp=yp.IMDV(this.__wbg_ptr);return pp=gp[0],op=gp[1],Ip(gp[0],gp[1])}finally{yp.oIYh(pp,op,1)}}}function Zp(pp,op){const gp=rp(pp,yp.X9Mw,yp.HoWY),Zp=sp,Tp=yp.n0WS(gp,Zp,op);if(Tp[1])throw dp(Tp[0])}function Tp(){yp.aTxj()}function zp(){return{__proto__:null,Avxj:{__proto__:null,TUA5:function(pp,op){return function(pp){ip===Cp.length&&Cp.push(Cp.length+1);const op=ip;return ip=Cp[op],Cp[op]=pp,op}(Error(Ip(pp,op)))},v9qq:function(pp,op){throw new Error(Ip(pp,op))},D8Fi:function(pp,op){console.error(Ip(pp,op))}}}}Symbol.dispose&&(gp.prototype[Symbol.dispose]=gp.prototype.free);const Op="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((pp=>yp.sp2J(pp,1)));function Dp(pp,op){return pp>>>=0,bp().subarray(pp/4,pp/4+op)}let ap=null;function Bp(){return null!==ap&&0!==ap.byteLength||(ap=new Float64Array(yp.memory.buffer)),ap}function Ip(pp,op){return function(pp,op){Sp+=op,Sp>=vp&&(Vp=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Vp.decode(),Sp=op);return Vp.decode(qp().subarray(pp,pp+op))}(pp>>>0,op)}let lp=null;function bp(){return null!==lp&&0!==lp.byteLength||(lp=new Uint32Array(yp.memory.buffer)),lp}let jp=null;function qp(){return null!==jp&&0!==jp.byteLength||(jp=new Uint8Array(yp.memory.buffer)),jp}let Cp=new Array(1024).fill(void 0);Cp.push(void 0,null,!0,!1);let ip=Cp.length;function Up(pp,op){const gp=op(4*pp.length,4)>>>0;return bp().set(pp,gp/4),sp=pp.length,gp}function rp(pp,op,gp){if(void 0===gp){const gp=Rp.encode(pp),Zp=op(gp.length,1)>>>0;return qp().subarray(Zp,Zp+gp.length).set(gp),sp=gp.length,Zp}let Zp=pp.length,Tp=op(Zp,1)>>>0;const zp=qp();let Op=0;for(;Op<Zp;Op++){const op=pp.charCodeAt(Op);if(op>127)break;zp[Tp+Op]=op}if(Op!==Zp){0!==Op&&(pp=pp.slice(Op)),Tp=gp(Tp,Zp,Zp=Op+3*pp.length,1)>>>0;const op=qp().subarray(Tp+Op,Tp+Zp);Op+=Rp.encodeInto(pp,op).written,Tp=gp(Tp,Zp,Op,1)>>>0}return sp=Op,Tp}function dp(pp){const op=function(pp){return Cp[pp]}(pp);return function(pp){pp<1028||(Cp[pp]=ip,ip=pp)}(pp),op}let Vp=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Vp.decode();const vp=2146435072;let Sp=0;const Rp=new TextEncoder;"encodeInto"in Rp||(Rp.encodeInto=function(pp,op){const gp=Rp.encode(pp);return op.set(gp),{read:pp.length,written:gp.length}});let Fp,Ap,yp,sp=0;function Jp(pp,op){return Ap=pp,yp=pp.exports,Fp=op,ap=null,lp=null,jp=null,yp.PUPa(),yp}function Lp(pp){if(void 0!==yp)return yp;void 0!==pp&&(Object.getPrototypeOf(pp)===Object.prototype?({module:pp}=pp):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const op=zp();pp instanceof WebAssembly.Module||(pp=new WebAssembly.Module(pp));return Jp(new WebAssembly.Instance(pp,op),pp)}async function kp(pp){if(void 0!==yp)return yp;void 0!==pp&&(Object.getPrototypeOf(pp)===Object.prototype?({module_or_path:pp}=pp):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const op=zp();("string"===typeof pp||"function"===typeof Request&&pp instanceof Request||"function"===typeof URL&&pp instanceof URL)&&(pp=fetch(pp));const{instance:gp,module:Zp}=await async function(pp,op){if("function"===typeof Response&&pp instanceof Response){if(!pp.ok)throw new Error(`failed to fetch Wasm: ${pp.status} ${pp.statusText} fetching \'${pp.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(pp,op)}catch(gp){if(!function(pp){switch(pp){case"basic":case"cors":case"default":return!0}return!1}(pp.type)||"application/wasm"===pp.headers.get("Content-Type"))throw gp;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",gp)}const Zp=await pp.arrayBuffer();return await WebAssembly.instantiate(Zp,op)}{const gp=await WebAssembly.instantiate(pp,op);return gp instanceof WebAssembly.Instance?{instance:gp,module:pp}:gp}}(await pp,op);return Jp(gp,Zp)}let Mp=null,np=null;function Xp(pp){if(null!==np)throw np;if(null===Mp)try{const{memory:gp}=Lp({module:pp});Mp={wasm:op,memory:gp}}catch(gp){throw np=function(pp,op){return new Error(`${pp}: ${op instanceof Error?`${op.name}: ${op.message}`:String(op)}`,{cause:op})}("instantiate",gp),np}return Mp}function mp(pp){return pp instanceof Error?pp.message:String(pp)}const Wp=0,cp=1,Gp=2,wp=3,Pp=4;Error;function Hp(pp){return`the texture module didn\'t load (${mp(pp)})`}function Yp(pp){return""===pp?[]:pp.split("\\0")}const xp=self;let Qp=null,Ep=null,hp=Wp,tp=0;function ep(pp){const op=performance.now();var gp,Zp;(pp!==hp||op-tp>=1e3)&&(hp=pp,tp=op,xp.postMessage({type:"progress",stage:pp,wasmBytes:null!==(gp=null===(Zp=Ep)||void 0===Zp?void 0:Zp.buffer.byteLength)&&void 0!==gp?gp:0}))}const{FileReaderSync:fp}=self;function Kp(pp){return(new fp).readAsDataURL(new Blob([pp],{type:"image/png"}))}function Np(pp,op){xp.postMessage({type:"sheet",sheet:pp,pixels:op},[op.buffer])}function po(pp){let op;ep(cp);try{op=Xp(pp.module)}catch(Op){return void xp.postMessage({type:"failed",reason:Hp(Op),moduleLoad:!0})}Ep=op.memory,ep(Gp);const{assets:gp,layerCap:Zp,warnings:Tp,generator:zp}=function(pp,op,gp,Zp,Tp,zp,Op){var Dp;const{wasm:ap,memory:Bp}=pp,{strings:Ip,blocks:lp,numbers:bp,index:jp,armour:qp}=op,Cp=new ap.op(Ip,lp,bp,jp,qp,gp),ip=Zp.sources.map((pp=>(null===zp||void 0===zp||zp(Gp),Cp.io(pp)))),Up=new Uint32Array(2*Zp.sourceOfName.length);for(const[sp,Jp]of Zp.sourceOfName.entries())Up[2*sp]=sp,Up[2*sp+1]=ip[Jp];Cp.Yl(Zp.names,Up),null===zp||void 0===zp||zp(wp),Cp.cl(Tp,null!==(Dp=null===Op||void 0===Op?void 0:Op.layers)&&void 0!==Dp?Dp:0),null===zp||void 0===zp||zp(Pp);const rp={};for(const[sp,Jp]of Yp(Cp.ul()).entries())null===zp||void 0===zp||zp(Pp),rp[Jp]=Cp.Gl(sp);const dp={},Vp=Cp.do(),vp=new Map;for(const[sp,Jp]of Yp(Cp.So()).entries()){const pp=Vp[sp];vp.has(pp)||(null===zp||void 0===zp||zp(Pp),vp.set(pp,Cp.Gl(pp))),dp[Jp]=vp.get(pp)}Cp.MB();const Sp=Array.from(Cp.ID()),Rp=[],Fp=[],Ap=(pp,op)=>new Uint8ClampedArray(Bp.buffer,pp,op).slice();if(Op){for(let pp=0;pp<Sp.length;pp++)null===zp||void 0===zp||zp(Pp),Cp.Za(pp),Cp.HD(),Rp.push(Op.dataUrl(new Uint8Array(Bp.buffer,Cp.ml(),Cp.Ql()))),Op.onSheet(pp,Ap(Cp.FD(),Cp.xl()));Cp.ll()}const yp=Cp.Wl();for(let sp=yp;sp<yp+Cp.wg();sp++)null===zp||void 0===zp||zp(Pp),Rp.push(Cp.Gl(sp)),Fp.push(Ap(Cp.Pl(sp),Cp.wl(sp)));return{assets:{rotatedBlockTextures:rp,animatedBlockTextures:dp,blockAtlasArr:Rp,blockAtlasPixels:Fp,armourAtlas:Cp.Gl(Cp.Lo()),imagesPerAtlas:Sp,blockAtlasWidth:Cp.NO()},layerCap:Cp.Hl()?Tp:0,warnings:Cp.warnings(),generator:Cp}}(op,pp.inputs,pp.isDefaultPack,{sources:pp.sources,names:pp.names,sourceOfName:pp.sourceOfName},pp.maxLayerWidth,ep,pp.sheetLayers>0?{layers:pp.sheetLayers,onSheet:Np,dataUrl:Kp}:void 0);Qp=zp,xp.postMessage({type:"required",assets:gp,layerCap:Zp,warnings:Tp},gp.blockAtlasPixels.map((pp=>pp.buffer)))}self.onmessageerror=()=>{xp.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=pp=>{let{data:op}=pp;try{"required"===op.type?po(op):function(){if(!Qp)throw new Error("No required assets to follow");const{colours:pp,warnings:op}=function(pp){return pp.KB(),{colours:{blocks:pp.eg(),counts:pp.BT(),values:pp.LT()},warnings:pp.warnings()}}(Qp);xp.postMessage({type:"optional",...pp,warnings:op},[pp.counts.buffer,pp.values.buffer])}()}catch(gp){const pp=mp(gp),op=gp instanceof WebAssembly.RuntimeError?`wasm trapped (${pp})`:pp;xp.postMessage({type:"failed",reason:op,stack:gp instanceof Error?gp.stack:void 0})}}})();', "Worker", void 0, gp.p + "generation.worker.8f2664ad.worker.js")
    }
    var ap = gp(3341),
      Bp = gp(40575),
      Ip = gp(9293);
    let lp = null;

    function bp() {
      return lp ??= (async () => (0, Bp.e)((() => (0, ap.A)(new URL(new URL(new gp.U(gp(40582)).href, globalThis.location?.href).href), (0, Ip.b)("bloxd_wasm_textures", "optional")))))().catch((pp => {
        throw function(pp, op) {
          return new Error(`${pp}: ${op instanceof Error?`${op.name}: ${op.message}`:String(op)}`, {
            cause: op
          })
        }((0, ap.G)(pp), pp)
      })), lp
    }
    var jp = gp(3339),
      qp = (gp(37741), gp(5995), gp(5993));
    gp(2397), gp(40561), gp(40569);
    gp(1050);

    function Cp() {
      return "undefined" === typeof WebAssembly
    }
    var ip = gp(6010),
      Up = gp(6004),
      rp = gp(5976);

    function dp(pp) {
      return "" === pp ? [] : pp.split("\0")
    }

    function Vp(pp) {
      if ("" !== pp)
        for (const op of pp.split("\n")) console.error(op)
    }

    function vp(pp, op) {
      return async function(pp, op) {
        const gp = Object.keys(pp),
          Zp = [],
          Tp = new Map,
          zp = new Uint32Array(gp.length);
        for (const [Op, Dp] of gp.entries()) {
          const {
            url: op
          } = pp[Dp];
          Tp.has(op) || (Tp.set(op, Zp.length), Zp.push(op)), zp[Op] = Tp.get(op)
        }
        return {
          sources: await op(Zp),
          names: gp.join("\0"),
          sourceOfName: zp
        }
      }(pp, (async pp => {
        const gp = await async function(pp, op) {
          const gp = new AbortController,
            Zp = () => {
              gp.abort()
            };
          op.addEventListener("abort", Zp);
          try {
            const op = await Promise.all(pp.map((async pp => {
              try {
                const op = await fetch(pp, {
                  signal: gp.signal
                });
                if (!op.ok) throw new Error(`HTTP ${op.status}`);
                return [pp, await op.blob()]
              } catch (op) {
                throw gp.abort(), new ip.m(ip.k.Fetch, `fetching ${pp} failed: ${(0,Up.e)(op)}`)
              }
            })));
            return new Map(op)
          } finally {
            op.removeEventListener("abort", Zp)
          }
        }(pp.filter((pp => !pp.startsWith("data:"))), op);
        return Promise.all(pp.map((pp => {
          var op;
          return (0, rp.h)(null !== (op = gp.get(pp)) && void 0 !== op ? op : pp)
        })))
      }))
    }

    function Sp(pp, op) {
      const gp = ip.m.from(pp, op ? ip.k.Optional : ip.k.Error);
      return gp.code !== ip.k.Fetch && gp.code !== ip.k.Error && (0, qp.e)(gp.message), gp
    }

    function Rp(pp) {
      return pp.message ? new Error(`the texture worker failed: ${pp.message}`) : new ip.m(ip.k.Load, "the texture worker failed to start")
    }
    class Fp {
      constructor(pp) {
        this.worker = pp, this.failure = void 0, this.abandonStep = null, pp.addEventListener("error", (pp => {
          pp.preventDefault(), this.failure ??= Rp(pp)
        }))
      }
      static async generateRequired(pp, op, gp, zp) {
        let Op = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ip.b,
          ap = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Bp = function() {
          if (Cp()) return "this browser has no WebAssembly";
          const pp = (0, jp.n)();
          return "compile" === pp || "instantiate" === pp ? `the core wasm didn't load here (${(0,jp.f)()})` : null
        }();
        if (null !== Bp) throw Sp(new ip.m(ip.k.Load, Bp), !1);
        let Ip;
        const lp = new AbortController;
        try {
          Ip = new Fp(function() {
            try {
              return new Dp
            } catch (pp) {
              throw new ip.m(ip.k.Load, `the texture worker failed to start: ${(0,Up.e)(pp)}`)
            }
          }());
          const Bp = bp().catch((pp => {
              throw new ip.m(ip.k.Load, function(pp) {
                return `the texture module didn't load (${(0,Up.e)(pp)})`
              }(pp))
            })),
            jp = (async () => {
              const zp = function(pp, op, gp) {
                const Zp = [],
                  Tp = new Map,
                  zp = pp => {
                    let op = Tp.get(pp);
                    return void 0 === op && (op = Zp.length, Zp.push(pp), Tp.set(pp, op)), op
                  },
                  Op = [],
                  Dp = [],
                  ap = new Map,
                  Bp = (pp, op) => {
                    const gp = "object" === typeof pp && null !== pp && "animTextures" in pp ? pp.animTextures : void 0;
                    if (!Array.isArray(gp) || !gp.every((pp => "string" === typeof pp))) throw new Error(`Block ${op} has textureInfo the encoding doesn't cover`);
                    Op.push(gp.length, ...gp.map(zp))
                  };
                let Ip = 0;
                for (const jp in pp) {
                  const op = pp[jp];
                  Op.push(zp(jp));
                  const gp = (op.transTex ? 1 : 0) | (op.El ? 2 : 0) | (op.particlesIgnoreBlack ? 4 : 0),
                    Zp = "string" === typeof op.itemTexture ? zp(op.itemTexture) : 4294967295,
                    Tp = `${gp},${Zp}`,
                    lp = op.textureInfo,
                    bp = ap.get(lp);
                  if ((null === bp || void 0 === bp ? void 0 : bp.fields) !== Tp)
                    if (ap.set(lp, {
                        entry: Ip++,
                        fields: Tp
                      }), Op.push(1, gp, Zp), "string" === typeof lp) Op.push(1, zp(lp));
                    else if (Array.isArray(lp)) {
                    Op.push(3, lp.length);
                    for (const pp of lp) "string" === typeof pp ? Op.push(0, zp(pp)) : "number" === typeof pp ? (Op.push(2, Dp.length), Dp.push(pp)) : (Op.push(1), Bp(pp, jp))
                  } else lp ? (Op.push(2), Bp(lp, jp)) : Op.push(0);
                  else Op.push(0, bp.entry), Ip++
                }
                const lp = [];
                for (const jp in op) lp.push(zp(jp), op[jp]);
                const bp = new Uint32Array(gp.map(zp));
                return {
                  strings: Zp.join("\0"),
                  blocks: new Uint32Array(Op),
                  numbers: new Float64Array(Dp),
                  index: new Uint32Array(lp),
                  armour: bp
                }
              }(pp, op, Zp.f.map(Tp.h));
              return {
                inputs: zp,
                sources: await vp(gp, lp.signal)
              }
            })(),
            [qp, {
              inputs: Cp,
              sources: rp
            }] = await Promise.all([Bp, jp]),
            dp = [Cp.blocks.buffer, Cp.numbers.buffer, Cp.index.buffer, Cp.armour.buffer, rp.sourceOfName.buffer];
          for (const pp of rp.sources) dp.push(pp.buffer);
          const Sp = [],
            {
              assets: Rp,
              layerCap: Ap,
              warnings: yp
            } = await Ip.request({
              type: "required",
              module: qp,
              inputs: Cp,
              isDefaultPack: zp,
              maxLayerWidth: Op,
              sheetLayers: ap,
              ...rp
            }, dp, ((pp, op) => {
              Sp[pp] = op
            }));
          return ap > 0 && (Rp.blockAtlasPixels = function(pp, op) {
            const gp = [];
            for (let Zp = 0; Zp < op; Zp++) {
              const Tp = pp[Zp];
              if (void 0 === Tp) throw new Error(`the texture worker's sheet ${Zp} of ${op} didn't arrive`);
              gp.push(Tp)
            }
            return gp
          }(Sp, Rp.imagesPerAtlas.length)), Vp(yp), {
            assets: Rp,
            layerCap: Ap,
            worker: Ip
          }
        } catch (rp) {
          var qp;
          throw lp.abort(), null === (qp = Ip) || void 0 === qp || qp.terminate(), Sp(rp, !1)
        }
      }
      async generateOptional() {
        let pp;
        try {
          pp = await this.request({
            type: "optional"
          }, [])
        } catch (op) {
          throw Sp(op, !0)
        } finally {
          this.terminate()
        }
        return Vp(pp.warnings),
          function(pp) {
            let {
              blocks: op,
              counts: gp,
              values: Zp
            } = pp;
            const Tp = {};
            let zp = 0;
            for (const [Op, Dp] of dp(op).entries()) {
              const pp = [];
              for (let op = 0; op < gp[Op]; op++, zp += 3) pp.push([Zp[zp], Zp[zp + 1], Zp[zp + 2]]);
              Tp[Dp] = pp
            }
            return Tp
          }(pp)
      }
      terminate() {
        var pp;
        this.worker.terminate(), null === (pp = this.abandonStep) || void 0 === pp || pp.call(this)
      }
      request(pp, op, gp) {
        return new Promise(((Zp, Tp) => {
          if (void 0 !== this.failure) return void Tp(this.failure);
          let zp = ip.o.None,
            Op = 0,
            Dp = null;
          const ap = () => {
            var pp;
            null === (pp = Dp) || void 0 === pp || pp.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            ap(), Tp(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = op => {
            let {
              data: Bp
            } = op;
            var Ip;
            if ("progress" === Bp.type) return zp = Bp.stage, Op = Bp.wasmBytes, void(null === (Ip = Dp) || void 0 === Ip || Ip.restart(zp === ip.o.Generating ? ip.f : ip.g));
            "sheet" === Bp.type && gp ? gp(Bp.sheet, Bp.pixels) : (ap(), "failed" === Bp.type ? Tp(Bp.moduleLoad ? new ip.m(ip.k.Load, Bp.reason) : function(pp, op) {
              let {
                reason: gp,
                stack: Zp
              } = pp;
              const Tp = new Error(Ap(gp, op));
              void 0 !== Zp && (Tp.stack = Zp);
              return Tp
            }(Bp, Op)) : Bp.type !== pp.type ? Tp(new Error(`the texture worker answered ${Bp.type} to ${pp.type}`)) : Zp(Bp))
          }, this.worker.onerror = pp => {
            ap(), Tp(Rp(pp))
          }, this.worker.onmessageerror = () => {
            ap(), Tp(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(pp, op), Dp = (0, ip.s)((() => {
              ap();
              const op = new ip.m("required" === pp.type ? `${ip.k.Stalled}${zp}` : ip.k.Optional, Ap("the texture worker stopped responding", Op));
              Tp(op)
            }))
          } catch (Bp) {
            ap(), Tp(Bp)
          }
        }))
      }
    }

    function Ap(pp, op) {
      return op > 0 ? `${pp}, its module's memory ${Math.round(op/2**20)} MiB` : pp
    }
  },
  40561: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp,
      f: () => Tp,
      j: () => zp
    });
    const Zp = 1024,
      Tp = 1024 * Zp;

    function zp(pp) {
      return (pp / Tp).toFixed(1)
    }
  },
  40569: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      h: () => zp,
      j: () => Bp
    });
    var Zp = gp(8);
    const Tp = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function zp(pp) {
      if (pp instanceof WebAssembly.RuntimeError) return !0;
      const op = pp instanceof Error ? pp.stack : void 0;
      return "string" === typeof op && Tp.test(op)
    }
    const Op = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Dp(pp) {
      var op;
      let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(pp instanceof Error) || !Op.test(pp.message)) return {};
      if (!("detached" in gp)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Zp.S)(null === (op = (0, Zp.L)(gp, "detached")) || void 0 === op ? void 0 : op.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ap = 500;

    function Bp(pp) {
      let op = "[object Object]";
      try {
        op = String(pp)
      } catch {}
      if ("[object Object]" !== op) return op;
      try {
        var gp, Zp;
        return null !== (gp = null === (Zp = JSON.stringify(pp)) || void 0 === Zp ? void 0 : Zp.slice(0, ap)) && void 0 !== gp ? gp : op
      } catch {
        return op
      }
    }
  },
  40553: pp => {
    pp.exports = function(pp, op, gp, Zp) {
      var Tp = self || window;
      try {
        try {
          var zp;
          try {
            zp = new Tp.Blob([pp])
          } catch (Bp) {
            (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
          }
          var Op = Tp.URL || Tp.webkitURL,
            Dp = Op.createObjectURL(zp),
            ap = new Tp[op](Dp, gp);
          return Op.revokeObjectURL(Dp), ap
        } catch (Bp) {
          return new Tp[op]("data:application/javascript,".concat(encodeURIComponent(pp)), gp)
        }
      } catch (Bp) {
        if (!Zp) throw Error("Inline worker is not supported");
        return new Tp[op](Zp, gp)
      }
    }
  },
  40582: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/bloxd_wasm_textures_bg.0f8cde1fc8bfab6693ed.wasm"
  },
  40575: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      i: () => Bp,
      l: () => Ip,
      o: () => zp
    });
    var Zp = gp(3350);
    let Tp = null;

    function zp() {
      if (null === Tp) {
        const pp = (0, Zp.i)((pp => {
          pp()
        }));
        Tp = {
          core: pp,
          optional: pp
        }
      }
    }

    function Op(pp) {
      return (0, Zp.i)((op => {
        const gp = () => {
          op()
        };
        (0, Zp.p)(pp, gp, gp)
      }))
    }

    function Dp(pp, op) {
      return (0, Zp.i)(((gp, Tp) => {
        const zp = () => {
          let pp;
          try {
            pp = op()
          } catch (zp) {
            return void Tp(zp)
          }(0, Zp.p)(pp, gp, Tp)
        };
        (0, Zp.p)(pp, zp, zp)
      }))
    }

    function ap(pp) {
      if (null === Tp) return pp();
      const op = Dp(Tp.core, pp);
      return Tp.core = Op(op), op
    }

    function Bp(pp) {
      if (null === Tp) return pp();
      const op = Tp.optional,
        gp = Dp((0, Zp.i)((pp => {
          const gp = () => {
              pp()
            },
            zp = () => {
              (0, Zp.p)((0, Zp.i)((pp => {
                const op = () => {
                  const gp = Tp?.core;
                  if (void 0 === gp) return void pp();
                  const zp = () => {
                    Tp?.core === gp ? pp() : op()
                  };
                  (0, Zp.p)(gp, zp, zp)
                };
                op()
              })), gp, gp)
            };
          (0, Zp.p)(op, zp, zp)
        })), pp);
      return Tp.optional = Op(gp), gp
    }

    function Ip() {
      return null !== Tp
    }
  },
  9293: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(3341);
    const Tp = {
      bloxd_wasm: () => "55fdb021467d36a07712fe136c0c80dd0450a34a7ddfbc2abb48f78265fb37f5",
      bloxd_wasm_client: () => "8b297022599d52e29b8a0d0980090f094ec2b07948c0bc5fdf5a21e1d25d6d3f",
      bloxd_wasm_workers: () => "c770fd42c79efd6c4991b154ecafdf0518e2b3d77e6a84784d0b0d9820e5495d",
      bloxd_wasm_models: () => "bdffb2cbeabc3ab55c8806f78f63bd530efe0a0e94623504f59264f7709959f5",
      bloxd_wasm_webgpu: () => "de6d6369c90d8911c865893bc37a0280d65b1999a747bd9f334eec26275447ed",
      bloxd_wasm_webgl: () => "982aa9c3cfbd6ed204b778535cbf7a698dfa5a72cd138f4f6082a9ec21672dc2",
      bloxd_wasm_webgl1: () => "4615864545992fbf9bfaa5170ecb052cb228af9577d0c8e233dfa3d6a8ad4355",
      bloxd_wasm_replay: () => "ccf207f8bf8ca12e5243cdec6b380199b3904725f065ef2e84bebcb11c1d97b0",
      bloxd_wasm_recorder: () => "b770fe20fb1b1280c1317ce4816e5b769992031aeb79ec90f9af6d4b883cf9d4",
      bloxd_wasm_anim: () => "4939c3a337ccc020cdf13410737fe79f04ccd8b257bee4916a4f5997c01599bb",
      bloxd_wasm_textures: () => "cf1858202e8af4636fc6726370d503264042a1758c31a35f28da180be60b8ea6",
      bloxd_wasm_shader_pack: () => "9bc3d7b9a6a557d2fc0a5196a839697ff6e186b74e20ed04c7ad59eeae0d9070"
    };
    var zp = gp(7247);

    function Op(pp, op) {
      const gp = Object.prototype.hasOwnProperty.call(Tp, pp) ? Tp[pp]() : void 0;
      if (void 0 !== gp) return {
        sha256: gp,
        onMismatch: () => {
          (0, zp.q)(pp, op)
        },
        onReloaded: () => {
          (0, zp.q)(pp, "reload")
        }
      };
      throw new Zp.g(`${pp} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);