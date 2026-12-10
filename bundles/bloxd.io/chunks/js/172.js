export const id = 172;
export const ids = [172, 247];
export const modules = {
  37167: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      CAPPED_COUNTS_VISIT_CAP: () => Lf,
      reportCappedWasmFailure: () => af,
      reportUncappedWasmFailure: () => Ef,
      reportWasmCrash: () => ef,
      reportWasmFailure: () => nf
    });
    var bf = If(2200);

    function ef(ff) {
      (0, bf.reportClientError)("wasm_load", ff.message, ff.code)
    }
    const Lf = bf.MAX_ERRORS_PER_VISIT - 4;

    function nf(ff, tf, If, ef) {
      (0, bf.reportClientError)(ff, tf, If, !1, bf.MAX_ERRORS_PER_VISIT, {
        context: ef
      })
    }

    function Ef(ff, tf, If, ef) {
      (0, bf.reportClientError)(ff, tf, If, !1, 1 / 0, {
        context: ef
      })
    }

    function af(ff, tf, If, ef) {
      (0, bf.reportClientError)(ff, tf, If, !1, Lf, {
        context: ef
      })
    }
  },
  39530: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      WasmTextureWorker: () => Kf
    });
    var bf = If(726),
      ef = If(5500),
      Lf = If(39537),
      nf = If.n(Lf);

    function Ef() {
      return nf()('(()=>{var ff={d:(tf,If)=>{for(var bf in If)ff.o(If,bf)&&!ff.o(tf,bf)&&Object.defineProperty(tf,bf,{enumerable:!0,get:If[bf]})},o:(ff,tf)=>Object.prototype.hasOwnProperty.call(ff,tf),r:ff=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ff,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ff,"__esModule",{value:!0})}},tf={};ff.r(tf),ff.d(tf,{If:()=>If,xf:()=>bf,default:()=>Sf,initSync:()=>Af,It:()=>ef});class If{__destroy_into_raw(){const ff=this.__wbg_ptr;return this.__wbg_ptr=0,nf.unregister(this),ff}free(){const ff=this.__destroy_into_raw();Bf.pw4M(ff,0)}At(ff){const tf=function(ff,tf){const If=tf(1*ff.length,1)>>>0;return Xf().set(ff,If/1),Qf=ff.length,If}(ff,Bf.Xm6t),If=Qf;return Bf.mJJ4(this.__wbg_ptr,tf,If)>>>0}qt(){const ff=Bf.mcu0(this.__wbg_ptr);var tf=Ef(ff[0],ff[1]).slice();return Bf.NAux(ff[0],4*ff[1],4),tf}we(){let ff,tf;try{const If=Bf.TJGU(this.__wbg_ptr);return ff=If[0],tf=If[1],sf(If[0],If[1])}finally{Bf.NAux(ff,tf,1)}}re(){return Bf.fUnl(this.__wbg_ptr)>>>0}le(){return Bf.VOtg(this.__wbg_ptr)>>>0}me(){let ff,tf;try{const If=Bf.qbHT(this.__wbg_ptr);return ff=If[0],tf=If[1],sf(If[0],If[1])}finally{Bf.NAux(ff,tf,1)}}ve(){const ff=Bf.Yd5R(this.__wbg_ptr);var tf=Ef(ff[0],ff[1]).slice();return Bf.NAux(ff[0],4*ff[1],4),tf}We(){const ff=Bf.zFSo(this.__wbg_ptr);var tf,If,bf=(tf=ff[0],If=ff[1],tf>>>=0,df().subarray(tf/8,tf/8+If)).slice();return Bf.NAux(ff[0],8*ff[1],8),bf}SL(){return Bf.iuZ3(this.__wbg_ptr)>>>0}BE(ff){const tf=Bf.QGeX(this.__wbg_ptr,ff);if(tf[1])throw Jf(tf[0])}HE(){Bf.qXU7(this.__wbg_ptr)}td(){Bf.BqUX(this.__wbg_ptr)}On(){const ff=Bf.towD(this.__wbg_ptr);if(ff[1])throw Jf(ff[0])}ec(){return Bf.LIGF(this.__wbg_ptr)>>>0}Za(){const ff=Bf.qJd3(this.__wbg_ptr);if(ff[1])throw Jf(ff[0])}ac(ff,tf){const If=Bf.Yyuj(this.__wbg_ptr,ff,tf);if(If[1])throw Jf(If[0])}cc(ff){let tf,If;try{const Lf=Bf.ahGr(this.__wbg_ptr,ff);var bf=Lf[0],ef=Lf[1];if(Lf[3])throw bf=0,ef=0,Jf(Lf[2]);return tf=bf,If=ef,sf(bf,ef)}finally{Bf.NAux(tf,If,1)}}fs(ff){return Bf.GgSr(this.__wbg_ptr,ff)>>>0}ns(ff){return Bf.ISZ9(this.__wbg_ptr,ff)>>>0}In(){const ff=Bf.Xlna(this.__wbg_ptr);var tf=Ef(ff[0],ff[1]).slice();return Bf.NAux(ff[0],4*ff[1],4),tf}us(){return 0!==Bf.dKAu(this.__wbg_ptr)}constructor(ff,tf,If,bf,ef,Lf){const Ef=Uf(ff,Bf.Xm6t,Bf.Nbou),af=Qf,sf=wf(tf,Bf.Xm6t),Df=Qf,zf=function(ff,tf){const If=tf(8*ff.length,8)>>>0;return df().set(ff,If/8),Qf=ff.length,If}(If,Bf.Xm6t),uf=Qf,Xf=wf(bf,Bf.Xm6t),of=Qf,Cf=wf(ef,Bf.Xm6t),rf=Qf,Tf=Bf.iWef(Ef,af,sf,Df,zf,uf,Xf,of,Cf,rf,Lf);if(Tf[2])throw Jf(Tf[1]);return this.__wbg_ptr=Tf[0],nf.register(this,this.__wbg_ptr,this),this}As(){let ff,tf;try{const If=Bf.uagn(this.__wbg_ptr);return ff=If[0],tf=If[1],sf(If[0],If[1])}finally{Bf.NAux(ff,tf,1)}}ID(ff,tf){const If=Uf(ff,Bf.Xm6t,Bf.Nbou),bf=Qf,ef=wf(tf,Bf.Xm6t),Lf=Qf,nf=Bf.DvjP(this.__wbg_ptr,If,bf,ef,Lf);if(nf[1])throw Jf(nf[0])}dD(){return Bf.LlUA(this.__wbg_ptr)>>>0}cD(){return Bf.fil8(this.__wbg_ptr)>>>0}md(){return Bf.z1wy(this.__wbg_ptr)>>>0}en(){return Bf.XUkb(this.__wbg_ptr)>>>0}warnings(){let ff,tf;try{const If=Bf.ot6i(this.__wbg_ptr);return ff=If[0],tf=If[1],sf(If[0],If[1])}finally{Bf.NAux(ff,tf,1)}}}function bf(ff,tf){const If=Uf(ff,Bf.Xm6t,Bf.Nbou),bf=Qf,ef=Bf.yO7s(If,bf,tf);if(ef[1])throw Jf(ef[0])}function ef(){Bf.Iw4q()}function Lf(){return{__proto__:null,ZxhK:{__proto__:null,dbkW:function(ff,tf){return function(ff){Cf===of.length&&of.push(of.length+1);const tf=Cf;return Cf=of[tf],of[tf]=ff,tf}(Error(sf(ff,tf)))},Y1JK:function(ff,tf){throw new Error(sf(ff,tf))},puXm:function(ff,tf){console.error(sf(ff,tf))}}}}Symbol.dispose&&(If.prototype[Symbol.dispose]=If.prototype.free);const nf="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((ff=>Bf.pw4M(ff,1)));function Ef(ff,tf){return ff>>>=0,zf().subarray(ff/4,ff/4+tf)}let af=null;function df(){return null!==af&&0!==af.byteLength||(af=new Float64Array(Bf.memory.buffer)),af}function sf(ff,tf){return function(ff,tf){Of+=tf,Of>=Tf&&(rf=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),rf.decode(),Of=tf);return rf.decode(Xf().subarray(ff,ff+tf))}(ff>>>0,tf)}let Df=null;function zf(){return null!==Df&&0!==Df.byteLength||(Df=new Uint32Array(Bf.memory.buffer)),Df}let uf=null;function Xf(){return null!==uf&&0!==uf.byteLength||(uf=new Uint8Array(Bf.memory.buffer)),uf}let of=new Array(1024).fill(void 0);of.push(void 0,null,!0,!1);let Cf=of.length;function wf(ff,tf){const If=tf(4*ff.length,4)>>>0;return zf().set(ff,If/4),Qf=ff.length,If}function Uf(ff,tf,If){if(void 0===If){const If=kf.encode(ff),bf=tf(If.length,1)>>>0;return Xf().subarray(bf,bf+If.length).set(If),Qf=If.length,bf}let bf=ff.length,ef=tf(bf,1)>>>0;const Lf=Xf();let nf=0;for(;nf<bf;nf++){const tf=ff.charCodeAt(nf);if(tf>127)break;Lf[ef+nf]=tf}if(nf!==bf){0!==nf&&(ff=ff.slice(nf)),ef=If(ef,bf,bf=nf+3*ff.length,1)>>>0;const tf=Xf().subarray(ef+nf,ef+bf);nf+=kf.encodeInto(ff,tf).written,ef=If(ef,bf,nf,1)>>>0}return Qf=nf,ef}function Jf(ff){const tf=function(ff){return of[ff]}(ff);return function(ff){ff<1028||(of[ff]=Cf,Cf=ff)}(ff),tf}let rf=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});rf.decode();const Tf=2146435072;let Of=0;const kf=new TextEncoder;"encodeInto"in kf||(kf.encodeInto=function(ff,tf){const If=kf.encode(ff);return tf.set(If),{read:ff.length,written:If.length}});let Kf,lf,Bf,Qf=0;function Yf(ff,tf){return lf=ff,Bf=ff.exports,Kf=tf,af=null,Df=null,uf=null,Bf.qIhW(),Bf}function Af(ff){if(void 0!==Bf)return Bf;void 0!==ff&&(Object.getPrototypeOf(ff)===Object.prototype?({module:ff}=ff):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const tf=Lf();ff instanceof WebAssembly.Module||(ff=new WebAssembly.Module(ff));return Yf(new WebAssembly.Instance(ff,tf),ff)}async function Sf(ff){if(void 0!==Bf)return Bf;void 0!==ff&&(Object.getPrototypeOf(ff)===Object.prototype?({module_or_path:ff}=ff):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const tf=Lf();("string"===typeof ff||"function"===typeof Request&&ff instanceof Request||"function"===typeof URL&&ff instanceof URL)&&(ff=fetch(ff));const{instance:If,module:bf}=await async function(ff,tf){if("function"===typeof Response&&ff instanceof Response){if(!ff.ok)throw new Error(`failed to fetch Wasm: ${ff.status} ${ff.statusText} fetching \'${ff.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(ff,tf)}catch(If){if(!function(ff){switch(ff){case"basic":case"cors":case"default":return!0}return!1}(ff.type)||"application/wasm"===ff.headers.get("Content-Type"))throw If;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",If)}const bf=await ff.arrayBuffer();return await WebAssembly.instantiate(bf,tf)}{const If=await WebAssembly.instantiate(ff,tf);return If instanceof WebAssembly.Instance?{instance:If,module:ff}:If}}(await ff,tf);return Yf(If,bf)}let Vf=null,jf=null;function Rf(ff){if(null!==jf)throw jf;if(null===Vf)try{const{memory:If}=Af({module:ff});Vf={wasm:tf,memory:If}}catch(If){throw jf=function(ff,tf){return new Error(`${ff}: ${tf instanceof Error?`${tf.name}: ${tf.message}`:String(tf)}`,{cause:tf})}("instantiate",If),jf}return Vf}function Pf(ff){return ff instanceof Error?ff.message:String(ff)}const yf=0,mf=1,hf=2,vf=3,Nf=4;Error;function Gf(ff){return`the texture module didn\'t load (${Pf(ff)})`}function Zf(ff){return""===ff?[]:ff.split("\\0")}const xf=self;let Mf=null,Wf=null,qf=yf,gf=0;function pf(ff){const tf=performance.now();var If,bf;(ff!==qf||tf-gf>=1e3)&&(qf=ff,gf=tf,xf.postMessage({type:"progress",stage:ff,wasmBytes:null!==(If=null===(bf=Wf)||void 0===bf?void 0:bf.buffer.byteLength)&&void 0!==If?If:0}))}const{FileReaderSync:Ff}=self;function Hf(ff){return(new Ff).readAsDataURL(new Blob([ff],{type:"image/png"}))}function ft(ff,tf){xf.postMessage({type:"sheet",sheet:ff,pixels:tf},[tf.buffer])}function tt(ff){let tf;pf(mf);try{tf=Rf(ff.module)}catch(nf){return void xf.postMessage({type:"failed",reason:Gf(nf),moduleLoad:!0})}Wf=tf.memory,pf(hf);const{assets:If,layerCap:bf,warnings:ef,generator:Lf}=function(ff,tf,If,bf,ef,Lf,nf){var Ef;const{wasm:af,memory:df}=ff,{strings:sf,blocks:Df,numbers:zf,index:uf,armour:Xf}=tf,of=new af.If(sf,Df,zf,uf,Xf,If),Cf=bf.sources.map((ff=>(null===Lf||void 0===Lf||Lf(hf),of.At(ff)))),wf=new Uint32Array(2*bf.sourceOfName.length);for(const[Qf,Yf]of bf.sourceOfName.entries())wf[2*Qf]=Qf,wf[2*Qf+1]=Cf[Yf];of.ID(bf.names,wf),null===Lf||void 0===Lf||Lf(vf),of.ac(ef,null!==(Ef=null===nf||void 0===nf?void 0:nf.layers)&&void 0!==Ef?Ef:0),null===Lf||void 0===Lf||Lf(Nf);const Uf={};for(const[Qf,Yf]of Zf(of.As()).entries())null===Lf||void 0===Lf||Lf(Nf),Uf[Yf]=of.cc(Qf);const Jf={},rf=of.qt(),Tf=new Map;for(const[Qf,Yf]of Zf(of.we()).entries()){const ff=rf[Qf];Tf.has(ff)||(null===Lf||void 0===Lf||Lf(Nf),Tf.set(ff,of.cc(ff))),Jf[Yf]=Tf.get(ff)}of.HE();const Of=Array.from(of.In()),kf=[],Kf=[],lf=(ff,tf)=>new Uint8ClampedArray(df.buffer,ff,tf).slice();if(nf){for(let ff=0;ff<Of.length;ff++)null===Lf||void 0===Lf||Lf(Nf),of.BE(ff),of.On(),kf.push(nf.dataUrl(new Uint8Array(df.buffer,of.md(),of.cD()))),nf.onSheet(ff,lf(of.en(),of.dD()));of.td()}const Bf=of.ec();for(let Qf=Bf;Qf<Bf+of.le();Qf++)null===Lf||void 0===Lf||Lf(Nf),kf.push(of.cc(Qf)),Kf.push(lf(of.ns(Qf),of.fs(Qf)));return{assets:{rotatedBlockTextures:Uf,animatedBlockTextures:Jf,blockAtlasArr:kf,blockAtlasPixels:Kf,armourAtlas:of.cc(of.re()),imagesPerAtlas:Of,blockAtlasWidth:of.SL()},layerCap:of.us()?ef:0,warnings:of.warnings(),generator:of}}(tf,ff.inputs,ff.isDefaultPack,{sources:ff.sources,names:ff.names,sourceOfName:ff.sourceOfName},ff.maxLayerWidth,pf,ff.sheetLayers>0?{layers:ff.sheetLayers,onSheet:ft,dataUrl:Hf}:void 0);Mf=Lf,xf.postMessage({type:"required",assets:If,layerCap:bf,warnings:ef},If.blockAtlasPixels.map((ff=>ff.buffer)))}self.onmessageerror=()=>{xf.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=ff=>{let{data:tf}=ff;try{"required"===tf.type?tt(tf):function(){if(!Mf)throw new Error("No required assets to follow");const{colours:ff,warnings:tf}=function(ff){return ff.Za(),{colours:{blocks:ff.me(),counts:ff.ve(),values:ff.We()},warnings:ff.warnings()}}(Mf);xf.postMessage({type:"optional",...ff,warnings:tf},[ff.counts.buffer,ff.values.buffer])}()}catch(If){const ff=Pf(If),tf=If instanceof WebAssembly.RuntimeError?`wasm trapped (${ff})`:ff;xf.postMessage({type:"failed",reason:tf,stack:If instanceof Error?If.stack:void 0})}}})();', "Worker", void 0, If.p + "generation.worker.db52fd6e.worker.js")
    }
    var af = If(3091),
      df = If(39553),
      sf = If(8754);
    let Df = null;

    function zf() {
      return Df ??= (async () => (0, df.e)((() => (0, af.C)(new URL(new URL(new If.U(If(39560)).href, globalThis.location?.href).href), (0, sf.e)("bloxd_wasm_textures", "optional")))))().catch((ff => {
        throw function(ff, tf) {
          return new Error(`${ff}: ${tf instanceof Error?`${tf.name}: ${tf.message}`:String(tf)}`, {
            cause: tf
          })
        }((0, af.G)(ff), ff)
      })), Df
    }
    var uf = If(3087),
      Xf = (If(37167), If(5523), If(5520));
    If(2200), If(39541), If(39544);
    If(987);

    function of() {
      return "undefined" === typeof WebAssembly
    }
    var Cf = If(5534),
      wf = If(5532),
      Uf = If(5506);

    function Jf(ff) {
      return "" === ff ? [] : ff.split("\0")
    }

    function rf(ff) {
      if ("" !== ff)
        for (const tf of ff.split("\n")) console.error(tf)
    }

    function Tf(ff, tf) {
      return async function(ff, tf) {
        const If = Object.keys(ff),
          bf = [],
          ef = new Map,
          Lf = new Uint32Array(If.length);
        for (const [nf, Ef] of If.entries()) {
          const {
            url: tf
          } = ff[Ef];
          ef.has(tf) || (ef.set(tf, bf.length), bf.push(tf)), Lf[nf] = ef.get(tf)
        }
        return {
          sources: await tf(bf),
          names: If.join("\0"),
          sourceOfName: Lf
        }
      }(ff, (async ff => {
        const If = await async function(ff, tf) {
          const If = new AbortController,
            bf = () => {
              If.abort()
            };
          tf.addEventListener("abort", bf);
          try {
            const tf = await Promise.all(ff.map((async ff => {
              try {
                const tf = await fetch(ff, {
                  signal: If.signal
                });
                if (!tf.ok) throw new Error(`HTTP ${tf.status}`);
                return [ff, await tf.blob()]
              } catch (tf) {
                throw If.abort(), new Cf.j(Cf.g.Fetch, `fetching ${ff} failed: ${(0,wf.h)(tf)}`)
              }
            })));
            return new Map(tf)
          } finally {
            tf.removeEventListener("abort", bf)
          }
        }(ff.filter((ff => !ff.startsWith("data:"))), tf);
        return Promise.all(ff.map((ff => {
          var tf;
          return (0, Uf.d)(null !== (tf = If.get(ff)) && void 0 !== tf ? tf : ff)
        })))
      }))
    }

    function Of(ff, tf) {
      const If = Cf.j.from(ff, tf ? Cf.g.Optional : Cf.g.Error);
      return If.code !== Cf.g.Fetch && If.code !== Cf.g.Error && (0, Xf.g)(If.message), If
    }

    function kf(ff) {
      return ff.message ? new Error(`the texture worker failed: ${ff.message}`) : new Cf.j(Cf.g.Load, "the texture worker failed to start")
    }
    class Kf {
      constructor(ff) {
        this.worker = ff, this.failure = void 0, this.abandonStep = null, ff.addEventListener("error", (ff => {
          ff.preventDefault(), this.failure ??= kf(ff)
        }))
      }
      static async generateRequired(ff, tf, If, Lf) {
        let nf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Cf.b,
          af = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const df = function() {
          if (of()) return "this browser has no WebAssembly";
          const ff = (0, uf.n)();
          return "compile" === ff || "instantiate" === ff ? `the core wasm didn't load here (${(0,uf.i)()})` : null
        }();
        if (null !== df) throw Of(new Cf.j(Cf.g.Load, df), !1);
        let sf;
        const Df = new AbortController;
        try {
          sf = new Kf(function() {
            try {
              return new Ef
            } catch (ff) {
              throw new Cf.j(Cf.g.Load, `the texture worker failed to start: ${(0,wf.h)(ff)}`)
            }
          }());
          const df = zf().catch((ff => {
              throw new Cf.j(Cf.g.Load, function(ff) {
                return `the texture module didn't load (${(0,wf.h)(ff)})`
              }(ff))
            })),
            uf = (async () => {
              const Lf = function(ff, tf, If) {
                const bf = [],
                  ef = new Map,
                  Lf = ff => {
                    let tf = ef.get(ff);
                    return void 0 === tf && (tf = bf.length, bf.push(ff), ef.set(ff, tf)), tf
                  },
                  nf = [],
                  Ef = [],
                  af = new Map,
                  df = (ff, tf) => {
                    const If = "object" === typeof ff && null !== ff && "animTextures" in ff ? ff.animTextures : void 0;
                    if (!Array.isArray(If) || !If.every((ff => "string" === typeof ff))) throw new Error(`Block ${tf} has textureInfo the encoding doesn't cover`);
                    nf.push(If.length, ...If.map(Lf))
                  };
                let sf = 0;
                for (const uf in ff) {
                  const tf = ff[uf];
                  nf.push(Lf(uf));
                  const If = (tf.transTex ? 1 : 0) | (tf.sD ? 2 : 0) | (tf.particlesIgnoreBlack ? 4 : 0),
                    bf = "string" === typeof tf.itemTexture ? Lf(tf.itemTexture) : 4294967295,
                    ef = `${If},${bf}`,
                    Df = tf.textureInfo,
                    zf = af.get(Df);
                  if ((null === zf || void 0 === zf ? void 0 : zf.fields) !== ef)
                    if (af.set(Df, {
                        entry: sf++,
                        fields: ef
                      }), nf.push(1, If, bf), "string" === typeof Df) nf.push(1, Lf(Df));
                    else if (Array.isArray(Df)) {
                    nf.push(3, Df.length);
                    for (const ff of Df) "string" === typeof ff ? nf.push(0, Lf(ff)) : "number" === typeof ff ? (nf.push(2, Ef.length), Ef.push(ff)) : (nf.push(1), df(ff, uf))
                  } else Df ? (nf.push(2), df(Df, uf)) : nf.push(0);
                  else nf.push(0, zf.entry), sf++
                }
                const Df = [];
                for (const uf in tf) Df.push(Lf(uf), tf[uf]);
                const zf = new Uint32Array(If.map(Lf));
                return {
                  strings: bf.join("\0"),
                  blocks: new Uint32Array(nf),
                  numbers: new Float64Array(Ef),
                  index: new Uint32Array(Df),
                  armour: zf
                }
              }(ff, tf, bf.e.map(ef.i));
              return {
                inputs: Lf,
                sources: await Tf(If, Df.signal)
              }
            })(),
            [Xf, {
              inputs: of,
              sources: Uf
            }] = await Promise.all([df, uf]),
            Jf = [of.blocks.buffer, of.numbers.buffer, of.index.buffer, of.armour.buffer, Uf.sourceOfName.buffer];
          for (const ff of Uf.sources) Jf.push(ff.buffer);
          const Of = [],
            {
              assets: kf,
              layerCap: lf,
              warnings: Bf
            } = await sf.request({
              type: "required",
              module: Xf,
              inputs: of,
              isDefaultPack: Lf,
              maxLayerWidth: nf,
              sheetLayers: af,
              ...Uf
            }, Jf, ((ff, tf) => {
              Of[ff] = tf
            }));
          return af > 0 && (kf.blockAtlasPixels = function(ff, tf) {
            const If = [];
            for (let bf = 0; bf < tf; bf++) {
              const ef = ff[bf];
              if (void 0 === ef) throw new Error(`the texture worker's sheet ${bf} of ${tf} didn't arrive`);
              If.push(ef)
            }
            return If
          }(Of, kf.imagesPerAtlas.length)), rf(Bf), {
            assets: kf,
            layerCap: lf,
            worker: sf
          }
        } catch (Uf) {
          var Xf;
          throw Df.abort(), null === (Xf = sf) || void 0 === Xf || Xf.terminate(), Of(Uf, !1)
        }
      }
      async generateOptional() {
        let ff;
        try {
          ff = await this.request({
            type: "optional"
          }, [])
        } catch (tf) {
          throw Of(tf, !0)
        } finally {
          this.terminate()
        }
        return rf(ff.warnings),
          function(ff) {
            let {
              blocks: tf,
              counts: If,
              values: bf
            } = ff;
            const ef = {};
            let Lf = 0;
            for (const [nf, Ef] of Jf(tf).entries()) {
              const ff = [];
              for (let tf = 0; tf < If[nf]; tf++, Lf += 3) ff.push([bf[Lf], bf[Lf + 1], bf[Lf + 2]]);
              ef[Ef] = ff
            }
            return ef
          }(ff)
      }
      terminate() {
        var ff;
        this.worker.terminate(), null === (ff = this.abandonStep) || void 0 === ff || ff.call(this)
      }
      request(ff, tf, If) {
        return new Promise(((bf, ef) => {
          if (void 0 !== this.failure) return void ef(this.failure);
          let Lf = Cf.n.None,
            nf = 0,
            Ef = null;
          const af = () => {
            var ff;
            null === (ff = Ef) || void 0 === ff || ff.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            af(), ef(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = tf => {
            let {
              data: df
            } = tf;
            var sf;
            if ("progress" === df.type) return Lf = df.stage, nf = df.wasmBytes, void(null === (sf = Ef) || void 0 === sf || sf.restart(Lf === Cf.n.Generating ? Cf.d : Cf.e));
            "sheet" === df.type && If ? If(df.sheet, df.pixels) : (af(), "failed" === df.type ? ef(df.moduleLoad ? new Cf.j(Cf.g.Load, df.reason) : function(ff, tf) {
              let {
                reason: If,
                stack: bf
              } = ff;
              const ef = new Error(lf(If, tf));
              void 0 !== bf && (ef.stack = bf);
              return ef
            }(df, nf)) : df.type !== ff.type ? ef(new Error(`the texture worker answered ${df.type} to ${ff.type}`)) : bf(df))
          }, this.worker.onerror = ff => {
            af(), ef(kf(ff))
          }, this.worker.onmessageerror = () => {
            af(), ef(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(ff, tf), Ef = (0, Cf.r)((() => {
              af();
              const tf = new Cf.j("required" === ff.type ? `${Cf.g.Stalled}${Lf}` : Cf.g.Optional, lf("the texture worker stopped responding", nf));
              ef(tf)
            }))
          } catch (df) {
            af(), ef(df)
          }
        }))
      }
    }

    function lf(ff, tf) {
      return tf > 0 ? `${ff}, its module's memory ${Math.round(tf/2**20)} MiB` : ff
    }
  },
  39541: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf,
      f: () => ef,
      g: () => Lf
    });
    const bf = 1024,
      ef = 1024 * bf;

    function Lf(ff) {
      return (ff / ef).toFixed(1)
    }
  },
  39544: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      d: () => Lf,
      f: () => df
    });
    var bf = If(6);
    const ef = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Lf(ff) {
      if (ff instanceof WebAssembly.RuntimeError) return !0;
      const tf = ff instanceof Error ? ff.stack : void 0;
      return "string" === typeof tf && ef.test(tf)
    }
    const nf = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Ef(ff) {
      var tf;
      let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ff instanceof Error) || !nf.test(ff.message)) return {};
      if (!("detached" in If)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, bf.W)(null === (tf = (0, bf.N)(If, "detached")) || void 0 === tf ? void 0 : tf.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const af = 500;

    function df(ff) {
      let tf = "[object Object]";
      try {
        tf = String(ff)
      } catch {}
      if ("[object Object]" !== tf) return tf;
      try {
        var If, bf;
        return null !== (If = null === (bf = JSON.stringify(ff)) || void 0 === bf ? void 0 : bf.slice(0, af)) && void 0 !== If ? If : tf
      } catch {
        return tf
      }
    }
  },
  39537: ff => {
    ff.exports = function(ff, tf, If, bf) {
      var ef = self || window;
      try {
        try {
          var Lf;
          try {
            Lf = new ef.Blob([ff])
          } catch (df) {
            (Lf = new(ef.BlobBuilder || ef.WebKitBlobBuilder || ef.MozBlobBuilder || ef.MSBlobBuilder)).append(ff), Lf = Lf.getBlob()
          }
          var nf = ef.URL || ef.webkitURL,
            Ef = nf.createObjectURL(Lf),
            af = new ef[tf](Ef, If);
          return nf.revokeObjectURL(Ef), af
        } catch (df) {
          return new ef[tf]("data:application/javascript,".concat(encodeURIComponent(ff)), If)
        }
      } catch (df) {
        if (!bf) throw Error("Inline worker is not supported");
        return new ef[tf](bf, If)
      }
    }
  },
  39560: (ff, tf, If) => {
    ff.exports = If.p + "static/media/bloxd_wasm_textures_bg.640d4cabd416e88b0102.wasm"
  },
  39553: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      f: () => df,
      j: () => sf,
      k: () => Lf
    });
    var bf = If(3101);
    let ef = null;

    function Lf() {
      if (null === ef) {
        const ff = (0, bf.g)((ff => {
          ff()
        }));
        ef = {
          core: ff,
          optional: ff
        }
      }
    }

    function nf(ff) {
      return (0, bf.g)((tf => {
        const If = () => {
          tf()
        };
        (0, bf.s)(ff, If, If)
      }))
    }

    function Ef(ff, tf) {
      return (0, bf.g)(((If, ef) => {
        const Lf = () => {
          let ff;
          try {
            ff = tf()
          } catch (Lf) {
            return void ef(Lf)
          }(0, bf.s)(ff, If, ef)
        };
        (0, bf.s)(ff, Lf, Lf)
      }))
    }

    function af(ff) {
      if (null === ef) return ff();
      const tf = Ef(ef.core, ff);
      return ef.core = nf(tf), tf
    }

    function df(ff) {
      if (null === ef) return ff();
      const tf = ef.optional,
        If = Ef((0, bf.g)((ff => {
          const If = () => {
              ff()
            },
            Lf = () => {
              (0, bf.s)((0, bf.g)((ff => {
                const tf = () => {
                  const If = ef?.core;
                  if (void 0 === If) return void ff();
                  const Lf = () => {
                    ef?.core === If ? ff() : tf()
                  };
                  (0, bf.s)(If, Lf, Lf)
                };
                tf()
              })), If, If)
            };
          (0, bf.s)(tf, Lf, Lf)
        })), ff);
      return ef.optional = nf(If), If
    }

    function sf() {
      return null !== ef
    }
  },
  8754: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf
    });
    var bf = If(3091);
    const ef = {
      bloxd_wasm: () => "42efe12087543225680282b7381b29361ba139b681d4fbe5ff47d8191db287a3",
      bloxd_wasm_client: () => "49c3ec4dce4952cff658cdc4bf616bd5d3b4f4e713a3667fa598897ed366ebc4",
      bloxd_wasm_workers: () => "eb64b18c163debb3cf64864c45cbb7bc645d5149074702526944a86b2a222a34",
      bloxd_wasm_models: () => "c159119937ad5c92a089ac4aaff49085e17bad73fe563891a87f266f10b9577c",
      bloxd_wasm_webgpu: () => "3de38877f89aaa9c2b623f3d63385f2b5d55eb296183cb3185295cf413330cc6",
      bloxd_wasm_webgl: () => "90386e8b168c15dcd9213cb470f9ea27575e6a662b3b4656cd4cd34bd2664ad4",
      bloxd_wasm_webgl1: () => "65218dad76e6aee51c0163041636b2354646515f06c297192f1474cfd2c4a0c2",
      bloxd_wasm_replay: () => "c32a7f1c92d2ff0dec3132aaaeca6055ec7d70a45ba509d48da6d33a8d79d1f4",
      bloxd_wasm_recorder: () => "b74096220506ae75770573e56410cbff435e71f14e930b185a28a395cae9c68a",
      bloxd_wasm_anim: () => "14d6533a7b5453d9c25ee8ae114b8c0c4eeb30c6c22a6e660af3b595a0e5ee16",
      bloxd_wasm_textures: () => "a696d858432541acb68125e21c4e68826e7d7cc96f271ee7677d0eba33096dae",
      bloxd_wasm_shader_pack: () => "a3e8dcd68d77d94d4753dba7a7145e9c5dc74c54a40986ab068ffd49dc237c51"
    };
    var Lf = If(6818);

    function nf(ff, tf) {
      const If = Object.prototype.hasOwnProperty.call(ef, ff) ? ef[ff]() : void 0;
      if (void 0 !== If) return {
        sha256: If,
        onMismatch: () => {
          (0, Lf.j)(ff, tf)
        },
        onReloaded: () => {
          (0, Lf.j)(ff, "reload")
        }
      };
      throw new bf.k(`${ff} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);