export const id = 188;
export const ids = [188, 284];
export const modules = {
  38184: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      CAPPED_COUNTS_VISIT_CAP: () => uw,
      reportCappedWasmFailure: () => ow,
      reportUncappedWasmFailure: () => pw,
      reportWasmCrash: () => Dw,
      reportWasmFailure: () => jw
    });
    var Fw = Uw(2414);

    function Dw(ww) {
      (0, Fw.reportClientError)("wasm_load", ww.message, ww.code)
    }
    const uw = Fw.MAX_ERRORS_PER_VISIT - 4;

    function jw(ww, Pw, Uw, Dw) {
      (0, Fw.reportClientError)(ww, Pw, Uw, !1, Fw.MAX_ERRORS_PER_VISIT, {
        context: Dw
      })
    }

    function pw(ww, Pw, Uw, Dw) {
      (0, Fw.reportClientError)(ww, Pw, Uw, !1, 1 / 0, {
        context: Dw
      })
    }

    function ow(ww, Pw, Uw, Dw) {
      (0, Fw.reportClientError)(ww, Pw, Uw, !1, uw, {
        context: Dw
      })
    }
  },
  41107: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      WasmTextureWorker: () => dw
    });
    var Fw = Uw(785),
      Dw = Uw(6087),
      uw = Uw(41109),
      jw = Uw.n(uw);

    function pw() {
      return jw()('(()=>{var ww={d:(Pw,Uw)=>{for(var Fw in Uw)ww.o(Uw,Fw)&&!ww.o(Pw,Fw)&&Object.defineProperty(Pw,Fw,{enumerable:!0,get:Uw[Fw]})},o:(ww,Pw)=>Object.prototype.hasOwnProperty.call(ww,Pw),r:ww=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ww,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ww,"__esModule",{value:!0})}},Pw={};ww.r(Pw),ww.d(Pw,{sw:()=>Uw,VP:()=>Fw,default:()=>Bw,initSync:()=>fw,FD:()=>Dw});class Uw{__destroy_into_raw(){const ww=this.__wbg_ptr;return this.__wbg_ptr=0,jw.unregister(this),ww}free(){const ww=this.__destroy_into_raw();qw.slZp(ww,0)}HD(ww){const Pw=function(ww,Pw){const Uw=Pw(1*ww.length,1)>>>0;return hw().set(ww,Uw/1),Mw=ww.length,Uw}(ww,qw.Ggxu),Uw=Mw;return qw.fn0Q(this.__wbg_ptr,Pw,Uw)>>>0}ID(){const ww=qw.gYXf(this.__wbg_ptr);var Pw=pw(ww[0],ww[1]).slice();return qw.QLPI(ww[0],4*ww[1],4),Pw}Nu(){let ww,Pw;try{const Uw=qw.Qqiy(this.__wbg_ptr);return ww=Uw[0],Pw=Uw[1],Kw(Uw[0],Uw[1])}finally{qw.QLPI(ww,Pw,1)}}op(){return qw.XV0r(this.__wbg_ptr)>>>0}Do(){return qw.Ji87(this.__wbg_ptr)>>>0}Lo(){let ww,Pw;try{const Uw=qw.TzOX(this.__wbg_ptr);return ww=Uw[0],Pw=Uw[1],Kw(Uw[0],Uw[1])}finally{qw.QLPI(ww,Pw,1)}}do(){const ww=qw.hKex(this.__wbg_ptr);var Pw=pw(ww[0],ww[1]).slice();return qw.QLPI(ww[0],4*ww[1],4),Pw}So(){const ww=qw.WgUS(this.__wbg_ptr);var Pw,Uw,Fw=(Pw=ww[0],Uw=ww[1],Pw>>>=0,Lw().subarray(Pw/8,Pw/8+Uw)).slice();return qw.QLPI(ww[0],8*ww[1],8),Fw}io(){return qw.zByn(this.__wbg_ptr)>>>0}qt(ww){const Pw=qw.jQRK(this.__wbg_ptr,ww);if(Pw[1])throw nw(Pw[0])}Jt(){qw.E09p(this.__wbg_ptr)}rt(){qw.Wakw(this.__wbg_ptr)}At(){const ww=qw.gOKa(this.__wbg_ptr);if(ww[1])throw nw(ww[0])}Xt(){return qw.SN5L(this.__wbg_ptr)>>>0}Vt(){const ww=qw.bGYm(this.__wbg_ptr);if(ww[1])throw nw(ww[0])}Nt(ww,Pw){const Uw=qw.D9o8(this.__wbg_ptr,ww,Pw);if(Uw[1])throw nw(Uw[0])}bt(ww){let Pw,Uw;try{const uw=qw.HDdR(this.__wbg_ptr,ww);var Fw=uw[0],Dw=uw[1];if(uw[3])throw Fw=0,Dw=0,nw(uw[2]);return Pw=Fw,Uw=Dw,Kw(Fw,Dw)}finally{qw.QLPI(Pw,Uw,1)}}we(ww){return qw.Dh6N(this.__wbg_ptr,ww)>>>0}Pe(ww){return qw.v2rN(this.__wbg_ptr,ww)>>>0}To(){const ww=qw.M0Cd(this.__wbg_ptr);var Pw=pw(ww[0],ww[1]).slice();return qw.QLPI(ww[0],4*ww[1],4),Pw}Ue(){return 0!==qw.YMLb(this.__wbg_ptr)}constructor(ww,Pw,Uw,Fw,Dw,uw){const pw=Ww(ww,qw.Ggxu,qw.FbOg),ow=Mw,Kw=gw(Pw,qw.Ggxu),tw=Mw,ew=function(ww,Pw){const Uw=Pw(8*ww.length,8)>>>0;return Lw().set(ww,Uw/8),Mw=ww.length,Uw}(Uw,qw.Ggxu),Qw=Mw,hw=gw(Fw,qw.Ggxu),Ew=Mw,Zw=gw(Dw,qw.Ggxu),sw=Mw,aw=qw.cF6R(pw,ow,Kw,tw,ew,Qw,hw,Ew,Zw,sw,uw);if(aw[2])throw nw(aw[1]);return this.__wbg_ptr=aw[0],jw.register(this,this.__wbg_ptr,this),this}Fe(){let ww,Pw;try{const Uw=qw.swwT(this.__wbg_ptr);return ww=Uw[0],Pw=Uw[1],Kw(Uw[0],Uw[1])}finally{qw.QLPI(ww,Pw,1)}}De(ww,Pw){const Uw=Ww(ww,qw.Ggxu,qw.FbOg),Fw=Mw,Dw=gw(Pw,qw.Ggxu),uw=Mw,jw=qw.urdl(this.__wbg_ptr,Uw,Fw,Dw,uw);if(jw[1])throw nw(jw[0])}ue(){return qw.IHSr(this.__wbg_ptr)>>>0}je(){return qw.VbrK(this.__wbg_ptr)>>>0}It(){return qw.LF8o(this.__wbg_ptr)>>>0}SL(){return qw.mU1X(this.__wbg_ptr)>>>0}warnings(){let ww,Pw;try{const Uw=qw.DZgp(this.__wbg_ptr);return ww=Uw[0],Pw=Uw[1],Kw(Uw[0],Uw[1])}finally{qw.QLPI(ww,Pw,1)}}}function Fw(ww,Pw){const Uw=Ww(ww,qw.Ggxu,qw.FbOg),Fw=Mw,Dw=qw.zaXf(Uw,Fw,Pw);if(Dw[1])throw nw(Dw[0])}function Dw(){qw.sf1f()}function uw(){return{__proto__:null,IXeW:{__proto__:null,pC0g:function(ww,Pw){return function(ww){Zw===Ew.length&&Ew.push(Ew.length+1);const Pw=Zw;return Zw=Ew[Pw],Ew[Pw]=ww,Pw}(Error(Kw(ww,Pw)))},THzm:function(ww,Pw){throw new Error(Kw(ww,Pw))},TLve:function(ww,Pw){console.error(Kw(ww,Pw))}}}}Symbol.dispose&&(Uw.prototype[Symbol.dispose]=Uw.prototype.free);const jw="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((ww=>qw.slZp(ww,1)));function pw(ww,Pw){return ww>>>=0,ew().subarray(ww/4,ww/4+Pw)}let ow=null;function Lw(){return null!==ow&&0!==ow.byteLength||(ow=new Float64Array(qw.memory.buffer)),ow}function Kw(ww,Pw){return function(ww,Pw){Aw+=Pw,Aw>=aw&&(sw=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),sw.decode(),Aw=Pw);return sw.decode(hw().subarray(ww,ww+Pw))}(ww>>>0,Pw)}let tw=null;function ew(){return null!==tw&&0!==tw.byteLength||(tw=new Uint32Array(qw.memory.buffer)),tw}let Qw=null;function hw(){return null!==Qw&&0!==Qw.byteLength||(Qw=new Uint8Array(qw.memory.buffer)),Qw}let Ew=new Array(1024).fill(void 0);Ew.push(void 0,null,!0,!1);let Zw=Ew.length;function gw(ww,Pw){const Uw=Pw(4*ww.length,4)>>>0;return ew().set(ww,Uw/4),Mw=ww.length,Uw}function Ww(ww,Pw,Uw){if(void 0===Uw){const Uw=lw.encode(ww),Fw=Pw(Uw.length,1)>>>0;return hw().subarray(Fw,Fw+Uw.length).set(Uw),Mw=Uw.length,Fw}let Fw=ww.length,Dw=Pw(Fw,1)>>>0;const uw=hw();let jw=0;for(;jw<Fw;jw++){const Pw=ww.charCodeAt(jw);if(Pw>127)break;uw[Dw+jw]=Pw}if(jw!==Fw){0!==jw&&(ww=ww.slice(jw)),Dw=Uw(Dw,Fw,Fw=jw+3*ww.length,1)>>>0;const Pw=hw().subarray(Dw+jw,Dw+Fw);jw+=lw.encodeInto(ww,Pw).written,Dw=Uw(Dw,Fw,jw,1)>>>0}return Mw=jw,Dw}function nw(ww){const Pw=function(ww){return Ew[ww]}(ww);return function(ww){ww<1028||(Ew[ww]=Zw,Zw=ww)}(ww),Pw}let sw=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});sw.decode();const aw=2146435072;let Aw=0;const lw=new TextEncoder;"encodeInto"in lw||(lw.encodeInto=function(ww,Pw){const Uw=lw.encode(ww);return Pw.set(Uw),{read:ww.length,written:Uw.length}});let dw,Hw,qw,Mw=0;function mw(ww,Pw){return Hw=ww,qw=ww.exports,dw=Pw,ow=null,tw=null,Qw=null,qw.g592(),qw}function fw(ww){if(void 0!==qw)return qw;void 0!==ww&&(Object.getPrototypeOf(ww)===Object.prototype?({module:ww}=ww):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const Pw=uw();ww instanceof WebAssembly.Module||(ww=new WebAssembly.Module(ww));return mw(new WebAssembly.Instance(ww,Pw),ww)}async function Bw(ww){if(void 0!==qw)return qw;void 0!==ww&&(Object.getPrototypeOf(ww)===Object.prototype?({module_or_path:ww}=ww):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const Pw=uw();("string"===typeof ww||"function"===typeof Request&&ww instanceof Request||"function"===typeof URL&&ww instanceof URL)&&(ww=fetch(ww));const{instance:Uw,module:Fw}=await async function(ww,Pw){if("function"===typeof Response&&ww instanceof Response){if(!ww.ok)throw new Error(`failed to fetch Wasm: ${ww.status} ${ww.statusText} fetching \'${ww.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(ww,Pw)}catch(Uw){if(!function(ww){switch(ww){case"basic":case"cors":case"default":return!0}return!1}(ww.type)||"application/wasm"===ww.headers.get("Content-Type"))throw Uw;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",Uw)}const Fw=await ww.arrayBuffer();return await WebAssembly.instantiate(Fw,Pw)}{const Uw=await WebAssembly.instantiate(ww,Pw);return Uw instanceof WebAssembly.Instance?{instance:Uw,module:ww}:Uw}}(await ww,Pw);return mw(Uw,Fw)}let zw=null,Yw=null;function Sw(ww){if(null!==Yw)throw Yw;if(null===zw)try{const{memory:Uw}=fw({module:ww});zw={wasm:Pw,memory:Uw}}catch(Uw){throw Yw=function(ww,Pw){return new Error(`${ww}: ${Pw instanceof Error?`${Pw.name}: ${Pw.message}`:String(Pw)}`,{cause:Pw})}("instantiate",Uw),Yw}return zw}function iw(ww){return ww instanceof Error?ww.message:String(ww)}const kw=0,xw=1,Gw=2,vw=3,Cw=4;Error;function yw(ww){return`the texture module didn\'t load (${iw(ww)})`}function Rw(ww){return""===ww?[]:ww.split("\\0")}const Ow=self;let Tw=null,Jw=null,Vw=kw,rw=0;function Iw(ww){const Pw=performance.now();var Uw,Fw;(ww!==Vw||Pw-rw>=1e3)&&(Vw=ww,rw=Pw,Ow.postMessage({type:"progress",stage:ww,wasmBytes:null!==(Uw=null===(Fw=Jw)||void 0===Fw?void 0:Fw.buffer.byteLength)&&void 0!==Uw?Uw:0}))}const{FileReaderSync:Xw}=self;function Nw(ww){return(new Xw).readAsDataURL(new Blob([ww],{type:"image/png"}))}function bw(ww,Pw){Ow.postMessage({type:"sheet",sheet:ww,pixels:Pw},[Pw.buffer])}function wP(ww){let Pw;Iw(xw);try{Pw=Sw(ww.module)}catch(jw){return void Ow.postMessage({type:"failed",reason:yw(jw),moduleLoad:!0})}Jw=Pw.memory,Iw(Gw);const{assets:Uw,layerCap:Fw,warnings:Dw,generator:uw}=function(ww,Pw,Uw,Fw,Dw,uw,jw){var pw;const{wasm:ow,memory:Lw}=ww,{strings:Kw,blocks:tw,numbers:ew,index:Qw,armour:hw}=Pw,Ew=new ow.sw(Kw,tw,ew,Qw,hw,Uw),Zw=Fw.sources.map((ww=>(null===uw||void 0===uw||uw(Gw),Ew.HD(ww)))),gw=new Uint32Array(2*Fw.sourceOfName.length);for(const[Mw,mw]of Fw.sourceOfName.entries())gw[2*Mw]=Mw,gw[2*Mw+1]=Zw[mw];Ew.De(Fw.names,gw),null===uw||void 0===uw||uw(vw),Ew.Nt(Dw,null!==(pw=null===jw||void 0===jw?void 0:jw.layers)&&void 0!==pw?pw:0),null===uw||void 0===uw||uw(Cw);const Ww={};for(const[Mw,mw]of Rw(Ew.Fe()).entries())null===uw||void 0===uw||uw(Cw),Ww[mw]=Ew.bt(Mw);const nw={},sw=Ew.ID(),aw=new Map;for(const[Mw,mw]of Rw(Ew.Nu()).entries()){const ww=sw[Mw];aw.has(ww)||(null===uw||void 0===uw||uw(Cw),aw.set(ww,Ew.bt(ww))),nw[mw]=aw.get(ww)}Ew.Jt();const Aw=Array.from(Ew.To()),lw=[],dw=[],Hw=(ww,Pw)=>new Uint8ClampedArray(Lw.buffer,ww,Pw).slice();if(jw){for(let ww=0;ww<Aw.length;ww++)null===uw||void 0===uw||uw(Cw),Ew.qt(ww),Ew.At(),lw.push(jw.dataUrl(new Uint8Array(Lw.buffer,Ew.It(),Ew.je()))),jw.onSheet(ww,Hw(Ew.SL(),Ew.ue()));Ew.rt()}const qw=Ew.Xt();for(let Mw=qw;Mw<qw+Ew.Do();Mw++)null===uw||void 0===uw||uw(Cw),lw.push(Ew.bt(Mw)),dw.push(Hw(Ew.Pe(Mw),Ew.we(Mw)));return{assets:{rotatedBlockTextures:Ww,animatedBlockTextures:nw,blockAtlasArr:lw,blockAtlasPixels:dw,armourAtlas:Ew.bt(Ew.op()),imagesPerAtlas:Aw,blockAtlasWidth:Ew.io()},layerCap:Ew.Ue()?Dw:0,warnings:Ew.warnings(),generator:Ew}}(Pw,ww.inputs,ww.isDefaultPack,{sources:ww.sources,names:ww.names,sourceOfName:ww.sourceOfName},ww.maxLayerWidth,Iw,ww.sheetLayers>0?{layers:ww.sheetLayers,onSheet:bw,dataUrl:Nw}:void 0);Tw=uw,Ow.postMessage({type:"required",assets:Uw,layerCap:Fw,warnings:Dw},Uw.blockAtlasPixels.map((ww=>ww.buffer)))}self.onmessageerror=()=>{Ow.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=ww=>{let{data:Pw}=ww;try{"required"===Pw.type?wP(Pw):function(){if(!Tw)throw new Error("No required assets to follow");const{colours:ww,warnings:Pw}=function(ww){return ww.Vt(),{colours:{blocks:ww.Lo(),counts:ww.do(),values:ww.So()},warnings:ww.warnings()}}(Tw);Ow.postMessage({type:"optional",...ww,warnings:Pw},[ww.counts.buffer,ww.values.buffer])}()}catch(Uw){const ww=iw(Uw),Pw=Uw instanceof WebAssembly.RuntimeError?`wasm trapped (${ww})`:ww;Ow.postMessage({type:"failed",reason:Pw,stack:Uw instanceof Error?Uw.stack:void 0})}}})();', "Worker", void 0, Uw.p + "generation.worker.1d95dd78.worker.js")
    }
    var ow = Uw(3395),
      Lw = Uw(41122),
      Kw = Uw(9644);
    let tw = null;

    function ew() {
      return tw ??= (async () => (0, Lw.c)((() => (0, ow.v)(new URL(new URL(new Uw.U(Uw(41124)).href, globalThis.location?.href).href), (0, Kw.b)("bloxd_wasm_textures", "optional")))))().catch((ww => {
        throw function(ww, Pw) {
          return new Error(`${ww}: ${Pw instanceof Error?`${Pw.name}: ${Pw.message}`:String(Pw)}`, {
            cause: Pw
          })
        }((0, ow.A)(ww), ww)
      })), tw
    }
    var Qw = Uw(3392),
      hw = (Uw(38184), Uw(6149), Uw(6140));
    Uw(2414), Uw(41112), Uw(41119);
    Uw(1037);

    function Ew() {
      return "undefined" === typeof WebAssembly
    }
    var Zw = Uw(6153),
      gw = Uw(6151),
      Ww = Uw(6123);

    function nw(ww) {
      return "" === ww ? [] : ww.split("\0")
    }

    function sw(ww) {
      if ("" !== ww)
        for (const Pw of ww.split("\n")) console.error(Pw)
    }

    function aw(ww, Pw) {
      return async function(ww, Pw) {
        const Uw = Object.keys(ww),
          Fw = [],
          Dw = new Map,
          uw = new Uint32Array(Uw.length);
        for (const [jw, pw] of Uw.entries()) {
          const {
            url: Pw
          } = ww[pw];
          Dw.has(Pw) || (Dw.set(Pw, Fw.length), Fw.push(Pw)), uw[jw] = Dw.get(Pw)
        }
        return {
          sources: await Pw(Fw),
          names: Uw.join("\0"),
          sourceOfName: uw
        }
      }(ww, (async ww => {
        const Uw = await async function(ww, Pw) {
          const Uw = new AbortController,
            Fw = () => {
              Uw.abort()
            };
          Pw.addEventListener("abort", Fw);
          try {
            const Pw = await Promise.all(ww.map((async ww => {
              try {
                const Pw = await fetch(ww, {
                  signal: Uw.signal
                });
                if (!Pw.ok) throw new Error(`HTTP ${Pw.status}`);
                return [ww, await Pw.blob()]
              } catch (Pw) {
                throw Uw.abort(), new Zw.m(Zw.l.Fetch, `fetching ${ww} failed: ${(0,gw.e)(Pw)}`)
              }
            })));
            return new Map(Pw)
          } finally {
            Pw.removeEventListener("abort", Fw)
          }
        }(ww.filter((ww => !ww.startsWith("data:"))), Pw);
        return Promise.all(ww.map((ww => {
          var Pw;
          return (0, Ww.f)(null !== (Pw = Uw.get(ww)) && void 0 !== Pw ? Pw : ww)
        })))
      }))
    }

    function Aw(ww, Pw) {
      const Uw = Zw.m.from(ww, Pw ? Zw.l.Optional : Zw.l.Error);
      return Uw.code !== Zw.l.Fetch && Uw.code !== Zw.l.Error && (0, hw.h)(Uw.message), Uw
    }

    function lw(ww) {
      return ww.message ? new Error(`the texture worker failed: ${ww.message}`) : new Zw.m(Zw.l.Load, "the texture worker failed to start")
    }
    class dw {
      constructor(ww) {
        this.worker = ww, this.failure = void 0, this.abandonStep = null, ww.addEventListener("error", (ww => {
          ww.preventDefault(), this.failure ??= lw(ww)
        }))
      }
      static async generateRequired(ww, Pw, Uw, uw) {
        let jw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zw.c,
          ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Lw = function() {
          if (Ew()) return "this browser has no WebAssembly";
          const ww = (0, Qw.p)();
          return "compile" === ww || "instantiate" === ww ? `the core wasm didn't load here (${(0,Qw.j)()})` : null
        }();
        if (null !== Lw) throw Aw(new Zw.m(Zw.l.Load, Lw), !1);
        let Kw;
        const tw = new AbortController;
        try {
          Kw = new dw(function() {
            try {
              return new pw
            } catch (ww) {
              throw new Zw.m(Zw.l.Load, `the texture worker failed to start: ${(0,gw.e)(ww)}`)
            }
          }());
          const Lw = ew().catch((ww => {
              throw new Zw.m(Zw.l.Load, function(ww) {
                return `the texture module didn't load (${(0,gw.e)(ww)})`
              }(ww))
            })),
            Qw = (async () => {
              const uw = function(ww, Pw, Uw) {
                const Fw = [],
                  Dw = new Map,
                  uw = ww => {
                    let Pw = Dw.get(ww);
                    return void 0 === Pw && (Pw = Fw.length, Fw.push(ww), Dw.set(ww, Pw)), Pw
                  },
                  jw = [],
                  pw = [],
                  ow = new Map,
                  Lw = (ww, Pw) => {
                    const Uw = "object" === typeof ww && null !== ww && "animTextures" in ww ? ww.animTextures : void 0;
                    if (!Array.isArray(Uw) || !Uw.every((ww => "string" === typeof ww))) throw new Error(`Block ${Pw} has textureInfo the encoding doesn't cover`);
                    jw.push(Uw.length, ...Uw.map(uw))
                  };
                let Kw = 0;
                for (const Qw in ww) {
                  const Pw = ww[Qw];
                  jw.push(uw(Qw));
                  const Uw = (Pw.transTex ? 1 : 0) | (Pw.pe ? 2 : 0) | (Pw.particlesIgnoreBlack ? 4 : 0),
                    Fw = "string" === typeof Pw.itemTexture ? uw(Pw.itemTexture) : 4294967295,
                    Dw = `${Uw},${Fw}`,
                    tw = Pw.textureInfo,
                    ew = ow.get(tw);
                  if ((null === ew || void 0 === ew ? void 0 : ew.fields) !== Dw)
                    if (ow.set(tw, {
                        entry: Kw++,
                        fields: Dw
                      }), jw.push(1, Uw, Fw), "string" === typeof tw) jw.push(1, uw(tw));
                    else if (Array.isArray(tw)) {
                    jw.push(3, tw.length);
                    for (const ww of tw) "string" === typeof ww ? jw.push(0, uw(ww)) : "number" === typeof ww ? (jw.push(2, pw.length), pw.push(ww)) : (jw.push(1), Lw(ww, Qw))
                  } else tw ? (jw.push(2), Lw(tw, Qw)) : jw.push(0);
                  else jw.push(0, ew.entry), Kw++
                }
                const tw = [];
                for (const Qw in Pw) tw.push(uw(Qw), Pw[Qw]);
                const ew = new Uint32Array(Uw.map(uw));
                return {
                  strings: Fw.join("\0"),
                  blocks: new Uint32Array(jw),
                  numbers: new Float64Array(pw),
                  index: new Uint32Array(tw),
                  armour: ew
                }
              }(ww, Pw, Fw.c.map(Dw.g));
              return {
                inputs: uw,
                sources: await aw(Uw, tw.signal)
              }
            })(),
            [hw, {
              inputs: Ew,
              sources: Ww
            }] = await Promise.all([Lw, Qw]),
            nw = [Ew.blocks.buffer, Ew.numbers.buffer, Ew.index.buffer, Ew.armour.buffer, Ww.sourceOfName.buffer];
          for (const ww of Ww.sources) nw.push(ww.buffer);
          const Aw = [],
            {
              assets: lw,
              layerCap: Hw,
              warnings: qw
            } = await Kw.request({
              type: "required",
              module: hw,
              inputs: Ew,
              isDefaultPack: uw,
              maxLayerWidth: jw,
              sheetLayers: ow,
              ...Ww
            }, nw, ((ww, Pw) => {
              Aw[ww] = Pw
            }));
          return ow > 0 && (lw.blockAtlasPixels = function(ww, Pw) {
            const Uw = [];
            for (let Fw = 0; Fw < Pw; Fw++) {
              const Dw = ww[Fw];
              if (void 0 === Dw) throw new Error(`the texture worker's sheet ${Fw} of ${Pw} didn't arrive`);
              Uw.push(Dw)
            }
            return Uw
          }(Aw, lw.imagesPerAtlas.length)), sw(qw), {
            assets: lw,
            layerCap: Hw,
            worker: Kw
          }
        } catch (Ww) {
          var hw;
          throw tw.abort(), null === (hw = Kw) || void 0 === hw || hw.terminate(), Aw(Ww, !1)
        }
      }
      async generateOptional() {
        let ww;
        try {
          ww = await this.request({
            type: "optional"
          }, [])
        } catch (Pw) {
          throw Aw(Pw, !0)
        } finally {
          this.terminate()
        }
        return sw(ww.warnings),
          function(ww) {
            let {
              blocks: Pw,
              counts: Uw,
              values: Fw
            } = ww;
            const Dw = {};
            let uw = 0;
            for (const [jw, pw] of nw(Pw).entries()) {
              const ww = [];
              for (let Pw = 0; Pw < Uw[jw]; Pw++, uw += 3) ww.push([Fw[uw], Fw[uw + 1], Fw[uw + 2]]);
              Dw[pw] = ww
            }
            return Dw
          }(ww)
      }
      terminate() {
        var ww;
        this.worker.terminate(), null === (ww = this.abandonStep) || void 0 === ww || ww.call(this)
      }
      request(ww, Pw, Uw) {
        return new Promise(((Fw, Dw) => {
          if (void 0 !== this.failure) return void Dw(this.failure);
          let uw = Zw.o.None,
            jw = 0,
            pw = null;
          const ow = () => {
            var ww;
            null === (ww = pw) || void 0 === ww || ww.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            ow(), Dw(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = Pw => {
            let {
              data: Lw
            } = Pw;
            var Kw;
            if ("progress" === Lw.type) return uw = Lw.stage, jw = Lw.wasmBytes, void(null === (Kw = pw) || void 0 === Kw || Kw.restart(uw === Zw.o.Generating ? Zw.g : Zw.i));
            "sheet" === Lw.type && Uw ? Uw(Lw.sheet, Lw.pixels) : (ow(), "failed" === Lw.type ? Dw(Lw.moduleLoad ? new Zw.m(Zw.l.Load, Lw.reason) : function(ww, Pw) {
              let {
                reason: Uw,
                stack: Fw
              } = ww;
              const Dw = new Error(Hw(Uw, Pw));
              void 0 !== Fw && (Dw.stack = Fw);
              return Dw
            }(Lw, jw)) : Lw.type !== ww.type ? Dw(new Error(`the texture worker answered ${Lw.type} to ${ww.type}`)) : Fw(Lw))
          }, this.worker.onerror = ww => {
            ow(), Dw(lw(ww))
          }, this.worker.onmessageerror = () => {
            ow(), Dw(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(ww, Pw), pw = (0, Zw.r)((() => {
              ow();
              const Pw = new Zw.m("required" === ww.type ? `${Zw.l.Stalled}${uw}` : Zw.l.Optional, Hw("the texture worker stopped responding", jw));
              Dw(Pw)
            }))
          } catch (Lw) {
            ow(), Dw(Lw)
          }
        }))
      }
    }

    function Hw(ww, Pw) {
      return Pw > 0 ? `${ww}, its module's memory ${Math.round(Pw/2**20)} MiB` : ww
    }
  },
  41112: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      f: () => Dw,
      g: () => uw
    });
    const Fw = 1024,
      Dw = 1024 * Fw;

    function uw(ww) {
      return (ww / Dw).toFixed(1)
    }
  },
  41119: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      i: () => uw,
      j: () => Lw
    });
    var Fw = Uw(3);
    const Dw = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function uw(ww) {
      if (ww instanceof WebAssembly.RuntimeError) return !0;
      const Pw = ww instanceof Error ? ww.stack : void 0;
      return "string" === typeof Pw && Dw.test(Pw)
    }
    const jw = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function pw(ww) {
      var Pw;
      let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ww instanceof Error) || !jw.test(ww.message)) return {};
      if (!("detached" in Uw)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Fw.P)(null === (Pw = (0, Fw.I)(Uw, "detached")) || void 0 === Pw ? void 0 : Pw.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ow = 500;

    function Lw(ww) {
      let Pw = "[object Object]";
      try {
        Pw = String(ww)
      } catch {}
      if ("[object Object]" !== Pw) return Pw;
      try {
        var Uw, Fw;
        return null !== (Uw = null === (Fw = JSON.stringify(ww)) || void 0 === Fw ? void 0 : Fw.slice(0, ow)) && void 0 !== Uw ? Uw : Pw
      } catch {
        return Pw
      }
    }
  },
  41109: ww => {
    ww.exports = function(ww, Pw, Uw, Fw) {
      var Dw = self || window;
      try {
        try {
          var uw;
          try {
            uw = new Dw.Blob([ww])
          } catch (Lw) {
            (uw = new(Dw.BlobBuilder || Dw.WebKitBlobBuilder || Dw.MozBlobBuilder || Dw.MSBlobBuilder)).append(ww), uw = uw.getBlob()
          }
          var jw = Dw.URL || Dw.webkitURL,
            pw = jw.createObjectURL(uw),
            ow = new Dw[Pw](pw, Uw);
          return jw.revokeObjectURL(pw), ow
        } catch (Lw) {
          return new Dw[Pw]("data:application/javascript,".concat(encodeURIComponent(ww)), Uw)
        }
      } catch (Lw) {
        if (!Fw) throw Error("Inline worker is not supported");
        return new Dw[Pw](Fw, Uw)
      }
    }
  },
  41124: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/bloxd_wasm_textures_bg.b6ba713ae319a4de2ecc.wasm"
  },
  41122: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      g: () => Lw,
      j: () => Kw,
      k: () => uw
    });
    var Fw = Uw(3406);
    let Dw = null;

    function uw() {
      if (null === Dw) {
        const ww = (0, Fw.f)((ww => {
          ww()
        }));
        Dw = {
          core: ww,
          optional: ww
        }
      }
    }

    function jw(ww) {
      return (0, Fw.f)((Pw => {
        const Uw = () => {
          Pw()
        };
        (0, Fw.p)(ww, Uw, Uw)
      }))
    }

    function pw(ww, Pw) {
      return (0, Fw.f)(((Uw, Dw) => {
        const uw = () => {
          let ww;
          try {
            ww = Pw()
          } catch (uw) {
            return void Dw(uw)
          }(0, Fw.p)(ww, Uw, Dw)
        };
        (0, Fw.p)(ww, uw, uw)
      }))
    }

    function ow(ww) {
      if (null === Dw) return ww();
      const Pw = pw(Dw.core, ww);
      return Dw.core = jw(Pw), Pw
    }

    function Lw(ww) {
      if (null === Dw) return ww();
      const Pw = Dw.optional,
        Uw = pw((0, Fw.f)((ww => {
          const Uw = () => {
              ww()
            },
            uw = () => {
              (0, Fw.p)((0, Fw.f)((ww => {
                const Pw = () => {
                  const Uw = Dw?.core;
                  if (void 0 === Uw) return void ww();
                  const uw = () => {
                    Dw?.core === Uw ? ww() : Pw()
                  };
                  (0, Fw.p)(Uw, uw, uw)
                };
                Pw()
              })), Uw, Uw)
            };
          (0, Fw.p)(Pw, uw, uw)
        })), ww);
      return Dw.optional = jw(Uw), Uw
    }

    function Kw() {
      return null !== Dw
    }
  },
  9644: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(3395);
    const Dw = {
      bloxd_wasm: () => "7074ae63d6c9ec38ee872b10dd79eb9120b2be7e35aa48d5bbe7b12df58bc635",
      bloxd_wasm_client: () => "bfb99498daddad2e13a03c72019a68bcf1c537ed164549832020ef1048b52ec4",
      bloxd_wasm_workers: () => "07bc295ec6f91079f166b04f7835867c3c5c7f5dc0b5133c259b3079debe9bfb",
      bloxd_wasm_models: () => "0a1c68bc6e3d4bdd8eacb695d19cd4d627b24bff11386a971bf0ab82d037cce7",
      bloxd_wasm_webgpu: () => "0741be0c4d90c45bc2fb09b211141fc13fee5fac60dd80be010e83b182dca05c",
      bloxd_wasm_webgl: () => "b3c71fe291f2170e46dd2ea2091a92482aac007d97edd1d6313c2ee1917f46bd",
      bloxd_wasm_webgl1: () => "5f86128f25138d73277e87d69c0095e73d70f0077e2e8cc43f9294b9b0b686cd",
      bloxd_wasm_replay: () => "32c02a4cc56270f5f270b9d764f52b02bbd4d32ec3038bd98e3bc18188dfb656",
      bloxd_wasm_recorder: () => "393ff6a5a7953d49769fe3674d2a00cea10062f0ae465a59ea57136e71e3aab6",
      bloxd_wasm_anim: () => "f344121c33e513bb01818419f3ae5b080ee28cb66292efc2f35e9c8cbb5ed90a",
      bloxd_wasm_textures: () => "238f357e47c91b6ba8456fb5eac6db4223ad3dc7f6f3bc37f456235119420355",
      bloxd_wasm_shader_pack: () => "366f5ec761f0433a3fda722e0d74c7c5423a191e030109632149abd49ccfb6b2"
    };
    var uw = Uw(7592);

    function jw(ww, Pw) {
      const Uw = Object.prototype.hasOwnProperty.call(Dw, ww) ? Dw[ww]() : void 0;
      if (void 0 !== Uw) return {
        sha256: Uw,
        onMismatch: () => {
          (0, uw.m)(ww, Pw)
        },
        onReloaded: () => {
          (0, uw.m)(ww, "reload")
        }
      };
      throw new Fw.i(`${ww} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);