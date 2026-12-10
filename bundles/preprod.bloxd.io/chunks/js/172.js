export const id = 172;
export const ids = [172, 247];
export const modules = {
  37161: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      CAPPED_COUNTS_VISIT_CAP: () => Vr,
      reportCappedWasmFailure: () => Rr,
      reportUncappedWasmFailure: () => dr,
      reportWasmCrash: () => xr,
      reportWasmFailure: () => Zr
    });
    var mr = or(2136);

    function xr(rr) {
      (0, mr.reportClientError)("wasm_load", rr.message, rr.code)
    }
    const Vr = mr.MAX_ERRORS_PER_VISIT - 4;

    function Zr(rr, Wr, or, xr) {
      (0, mr.reportClientError)(rr, Wr, or, !1, mr.MAX_ERRORS_PER_VISIT, {
        context: xr
      })
    }

    function dr(rr, Wr, or, xr) {
      (0, mr.reportClientError)(rr, Wr, or, !1, 1 / 0, {
        context: xr
      })
    }

    function Rr(rr, Wr, or, xr) {
      (0, mr.reportClientError)(rr, Wr, or, !1, Vr, {
        context: xr
      })
    }
  },
  39516: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      WasmTextureWorker: () => Fr
    });
    var mr = or(691),
      xr = or(5546),
      Vr = or(39525),
      Zr = or.n(Vr);

    function dr() {
      return Zr()('(()=>{var rr={d:(Wr,or)=>{for(var mr in or)rr.o(or,mr)&&!rr.o(Wr,mr)&&Object.defineProperty(Wr,mr,{enumerable:!0,get:or[mr]})},o:(rr,Wr)=>Object.prototype.hasOwnProperty.call(rr,Wr),r:rr=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(rr,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(rr,"__esModule",{value:!0})}},Wr={};rr.r(Wr),rr.d(Wr,{Or:()=>or,do:()=>mr,default:()=>Or,initSync:()=>wr,So:()=>xr});class or{__destroy_into_raw(){const rr=this.__wbg_ptr;return this.__wbg_ptr=0,Zr.unregister(this),rr}free(){const rr=this.__destroy_into_raw();Cr.A5IR(rr,0)}Do(rr){const Wr=function(rr,Wr){const or=Wr(1*rr.length,1)>>>0;return Br().set(rr,or/1),Ar=rr.length,or}(rr,Cr.iWti),or=Ar;return Cr.ThUo(this.__wbg_ptr,Wr,or)>>>0}Lo(){const rr=Cr.mMe6(this.__wbg_ptr);var Wr=dr(rr[0],rr[1]).slice();return Cr.uYCD(rr[0],4*rr[1],4),Wr}To(){let rr,Wr;try{const or=Cr.NbjB(this.__wbg_ptr);return rr=or[0],Wr=or[1],Xr(or[0],or[1])}finally{Cr.uYCD(rr,Wr,1)}}io(){return Cr.xHAp(this.__wbg_ptr)>>>0}tx(){return Cr.HFZB(this.__wbg_ptr)>>>0}sx(){let rr,Wr;try{const or=Cr.GXN9(this.__wbg_ptr);return rr=or[0],Wr=or[1],Xr(or[0],or[1])}finally{Cr.uYCD(rr,Wr,1)}}UV(){const rr=Cr.xq1S(this.__wbg_ptr);var Wr=dr(rr[0],rr[1]).slice();return Cr.uYCD(rr[0],4*rr[1],4),Wr}md(){const rr=Cr.qcdz(this.__wbg_ptr);var Wr,or,mr=(Wr=rr[0],or=rr[1],Wr>>>=0,gr().subarray(Wr/8,Wr/8+or)).slice();return Cr.uYCD(rr[0],8*rr[1],8),mr}td(){return Cr.SMJk(this.__wbg_ptr)>>>0}eg(rr){const Wr=Cr.ff5O(this.__wbg_ptr,rr);if(Wr[1])throw pr(Wr[0])}On(){Cr.xuK7(this.__wbg_ptr)}In(){Cr.jA3t(this.__wbg_ptr)}wg(){const rr=Cr.rBGq(this.__wbg_ptr);if(rr[1])throw pr(rr[0])}mS(){return Cr.cgJW(this.__wbg_ptr)>>>0}en(){const rr=Cr.gyuz(this.__wbg_ptr);if(rr[1])throw pr(rr[0])}xS(rr,Wr){const or=Cr.TUiP(this.__wbg_ptr,rr,Wr);if(or[1])throw pr(or[0])}VS(rr){let Wr,or;try{const Vr=Cr.Vg7e(this.__wbg_ptr,rr);var mr=Vr[0],xr=Vr[1];if(Vr[3])throw mr=0,xr=0,pr(Vr[2]);return Wr=mr,or=xr,Xr(mr,xr)}finally{Cr.uYCD(Wr,or,1)}}ZS(rr){return Cr.HLFJ(this.__wbg_ptr,rr)>>>0}dS(rr){return Cr.ZuYy(this.__wbg_ptr,rr)>>>0}SR(){const rr=Cr.rsup(this.__wbg_ptr);var Wr=dr(rr[0],rr[1]).slice();return Cr.uYCD(rr[0],4*rr[1],4),Wr}RS(){return 0!==Cr.rsbD(this.__wbg_ptr)}constructor(rr,Wr,or,mr,xr,Vr){const dr=Dr(rr,Cr.iWti,Cr.hgcI),Rr=Ar,Xr=zr(Wr,Cr.iWti),nr=Ar,Sr=function(rr,Wr){const or=Wr(8*rr.length,8)>>>0;return gr().set(rr,or/8),Ar=rr.length,or}(or,Cr.iWti),Er=Ar,Br=zr(mr,Cr.iWti),Nr=Ar,Ur=zr(xr,Cr.iWti),Kr=Ar,Lr=Cr.MJjL(dr,Rr,Xr,nr,Sr,Er,Br,Nr,Ur,Kr,Vr);if(Lr[2])throw pr(Lr[1]);return this.__wbg_ptr=Lr[0],Zr.register(this,this.__wbg_ptr,this),this}gS(){let rr,Wr;try{const or=Cr.jHY4(this.__wbg_ptr);return rr=or[0],Wr=or[1],Xr(or[0],or[1])}finally{Cr.uYCD(rr,Wr,1)}}XS(rr,Wr){const or=Dr(rr,Cr.iWti,Cr.hgcI),mr=Ar,xr=zr(Wr,Cr.iWti),Vr=Ar,Zr=Cr.XACH(this.__wbg_ptr,or,mr,xr,Vr);if(Zr[1])throw pr(Zr[0])}nS(){return Cr.Bsho(this.__wbg_ptr)>>>0}SS(){return Cr.tf0X(this.__wbg_ptr)>>>0}oS(){return Cr.jfKP(this.__wbg_ptr)>>>0}TR(){return Cr.Wzl2(this.__wbg_ptr)>>>0}warnings(){let rr,Wr;try{const or=Cr.vYwA(this.__wbg_ptr);return rr=or[0],Wr=or[1],Xr(or[0],or[1])}finally{Cr.uYCD(rr,Wr,1)}}}function mr(rr,Wr){const or=Dr(rr,Cr.iWti,Cr.hgcI),mr=Ar,xr=Cr.FrNo(or,mr,Wr);if(xr[1])throw pr(xr[0])}function xr(){Cr.CDQu()}function Vr(){return{__proto__:null,RO6b:{__proto__:null,vab3:function(rr,Wr){return function(rr){Ur===Nr.length&&Nr.push(Nr.length+1);const Wr=Ur;return Ur=Nr[Wr],Nr[Wr]=rr,Wr}(Error(Xr(rr,Wr)))},uGiI:function(rr,Wr){throw new Error(Xr(rr,Wr))},TjXW:function(rr,Wr){console.error(Xr(rr,Wr))}}}}Symbol.dispose&&(or.prototype[Symbol.dispose]=or.prototype.free);const Zr="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((rr=>Cr.A5IR(rr,1)));function dr(rr,Wr){return rr>>>=0,Sr().subarray(rr/4,rr/4+Wr)}let Rr=null;function gr(){return null!==Rr&&0!==Rr.byteLength||(Rr=new Float64Array(Cr.memory.buffer)),Rr}function Xr(rr,Wr){return function(rr,Wr){lr+=Wr,lr>=Lr&&(Kr=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Kr.decode(),lr=Wr);return Kr.decode(Br().subarray(rr,rr+Wr))}(rr>>>0,Wr)}let nr=null;function Sr(){return null!==nr&&0!==nr.byteLength||(nr=new Uint32Array(Cr.memory.buffer)),nr}let Er=null;function Br(){return null!==Er&&0!==Er.byteLength||(Er=new Uint8Array(Cr.memory.buffer)),Er}let Nr=new Array(1024).fill(void 0);Nr.push(void 0,null,!0,!1);let Ur=Nr.length;function zr(rr,Wr){const or=Wr(4*rr.length,4)>>>0;return Sr().set(rr,or/4),Ar=rr.length,or}function Dr(rr,Wr,or){if(void 0===or){const or=Qr.encode(rr),mr=Wr(or.length,1)>>>0;return Br().subarray(mr,mr+or.length).set(or),Ar=or.length,mr}let mr=rr.length,xr=Wr(mr,1)>>>0;const Vr=Br();let Zr=0;for(;Zr<mr;Zr++){const Wr=rr.charCodeAt(Zr);if(Wr>127)break;Vr[xr+Zr]=Wr}if(Zr!==mr){0!==Zr&&(rr=rr.slice(Zr)),xr=or(xr,mr,mr=Zr+3*rr.length,1)>>>0;const Wr=Br().subarray(xr+Zr,xr+mr);Zr+=Qr.encodeInto(rr,Wr).written,xr=or(xr,mr,Zr,1)>>>0}return Ar=Zr,xr}function pr(rr){const Wr=function(rr){return Nr[rr]}(rr);return function(rr){rr<1028||(Nr[rr]=Ur,Ur=rr)}(rr),Wr}let Kr=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Kr.decode();const Lr=2146435072;let lr=0;const Qr=new TextEncoder;"encodeInto"in Qr||(Qr.encodeInto=function(rr,Wr){const or=Qr.encode(rr);return Wr.set(or),{read:rr.length,written:or.length}});let Fr,ar,Cr,Ar=0;function fr(rr,Wr){return ar=rr,Cr=rr.exports,Fr=Wr,Rr=null,nr=null,Er=null,Cr.e7dU(),Cr}function wr(rr){if(void 0!==Cr)return Cr;void 0!==rr&&(Object.getPrototypeOf(rr)===Object.prototype?({module:rr}=rr):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const Wr=Vr();rr instanceof WebAssembly.Module||(rr=new WebAssembly.Module(rr));return fr(new WebAssembly.Instance(rr,Wr),rr)}async function Or(rr){if(void 0!==Cr)return Cr;void 0!==rr&&(Object.getPrototypeOf(rr)===Object.prototype?({module_or_path:rr}=rr):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const Wr=Vr();("string"===typeof rr||"function"===typeof Request&&rr instanceof Request||"function"===typeof URL&&rr instanceof URL)&&(rr=fetch(rr));const{instance:or,module:mr}=await async function(rr,Wr){if("function"===typeof Response&&rr instanceof Response){if(!rr.ok)throw new Error(`failed to fetch Wasm: ${rr.status} ${rr.statusText} fetching \'${rr.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(rr,Wr)}catch(or){if(!function(rr){switch(rr){case"basic":case"cors":case"default":return!0}return!1}(rr.type)||"application/wasm"===rr.headers.get("Content-Type"))throw or;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",or)}const mr=await rr.arrayBuffer();return await WebAssembly.instantiate(mr,Wr)}{const or=await WebAssembly.instantiate(rr,Wr);return or instanceof WebAssembly.Instance?{instance:or,module:rr}:or}}(await rr,Wr);return fr(or,mr)}let kr=null,hr=null;function cr(rr){if(null!==hr)throw hr;if(null===kr)try{const{memory:or}=wr({module:rr});kr={wasm:Wr,memory:or}}catch(or){throw hr=function(rr,Wr){return new Error(`${rr}: ${Wr instanceof Error?`${Wr.name}: ${Wr.message}`:String(Wr)}`,{cause:Wr})}("instantiate",or),hr}return kr}function br(rr){return rr instanceof Error?rr.message:String(rr)}const Gr=0,tr=1,er=2,Ir=3,vr=4;Error;function Mr(rr){return`the texture module didn\'t load (${br(rr)})`}function Jr(rr){return""===rr?[]:rr.split("\\0")}const qr=self;let Hr=null,ur=null,Tr=Gr,Yr=0;function sr(rr){const Wr=performance.now();var or,mr;(rr!==Tr||Wr-Yr>=1e3)&&(Tr=rr,Yr=Wr,qr.postMessage({type:"progress",stage:rr,wasmBytes:null!==(or=null===(mr=ur)||void 0===mr?void 0:mr.buffer.byteLength)&&void 0!==or?or:0}))}const{FileReaderSync:yr}=self;function ir(rr){return(new yr).readAsDataURL(new Blob([rr],{type:"image/png"}))}function Pr(rr,Wr){qr.postMessage({type:"sheet",sheet:rr,pixels:Wr},[Wr.buffer])}function jr(rr){let Wr;sr(tr);try{Wr=cr(rr.module)}catch(Zr){return void qr.postMessage({type:"failed",reason:Mr(Zr),moduleLoad:!0})}ur=Wr.memory,sr(er);const{assets:or,layerCap:mr,warnings:xr,generator:Vr}=function(rr,Wr,or,mr,xr,Vr,Zr){var dr;const{wasm:Rr,memory:gr}=rr,{strings:Xr,blocks:nr,numbers:Sr,index:Er,armour:Br}=Wr,Nr=new Rr.Or(Xr,nr,Sr,Er,Br,or),Ur=mr.sources.map((rr=>(null===Vr||void 0===Vr||Vr(er),Nr.Do(rr)))),zr=new Uint32Array(2*mr.sourceOfName.length);for(const[Ar,fr]of mr.sourceOfName.entries())zr[2*Ar]=Ar,zr[2*Ar+1]=Ur[fr];Nr.XS(mr.names,zr),null===Vr||void 0===Vr||Vr(Ir),Nr.xS(xr,null!==(dr=null===Zr||void 0===Zr?void 0:Zr.layers)&&void 0!==dr?dr:0),null===Vr||void 0===Vr||Vr(vr);const Dr={};for(const[Ar,fr]of Jr(Nr.gS()).entries())null===Vr||void 0===Vr||Vr(vr),Dr[fr]=Nr.VS(Ar);const pr={},Kr=Nr.Lo(),Lr=new Map;for(const[Ar,fr]of Jr(Nr.To()).entries()){const rr=Kr[Ar];Lr.has(rr)||(null===Vr||void 0===Vr||Vr(vr),Lr.set(rr,Nr.VS(rr))),pr[fr]=Lr.get(rr)}Nr.On();const lr=Array.from(Nr.SR()),Qr=[],Fr=[],ar=(rr,Wr)=>new Uint8ClampedArray(gr.buffer,rr,Wr).slice();if(Zr){for(let rr=0;rr<lr.length;rr++)null===Vr||void 0===Vr||Vr(vr),Nr.eg(rr),Nr.wg(),Qr.push(Zr.dataUrl(new Uint8Array(gr.buffer,Nr.oS(),Nr.SS()))),Zr.onSheet(rr,ar(Nr.TR(),Nr.nS()));Nr.In()}const Cr=Nr.mS();for(let Ar=Cr;Ar<Cr+Nr.tx();Ar++)null===Vr||void 0===Vr||Vr(vr),Qr.push(Nr.VS(Ar)),Fr.push(ar(Nr.dS(Ar),Nr.ZS(Ar)));return{assets:{rotatedBlockTextures:Dr,animatedBlockTextures:pr,blockAtlasArr:Qr,blockAtlasPixels:Fr,armourAtlas:Nr.VS(Nr.io()),imagesPerAtlas:lr,blockAtlasWidth:Nr.td()},layerCap:Nr.RS()?xr:0,warnings:Nr.warnings(),generator:Nr}}(Wr,rr.inputs,rr.isDefaultPack,{sources:rr.sources,names:rr.names,sourceOfName:rr.sourceOfName},rr.maxLayerWidth,sr,rr.sheetLayers>0?{layers:rr.sheetLayers,onSheet:Pr,dataUrl:ir}:void 0);Hr=Vr,qr.postMessage({type:"required",assets:or,layerCap:mr,warnings:xr},or.blockAtlasPixels.map((rr=>rr.buffer)))}self.onmessageerror=()=>{qr.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=rr=>{let{data:Wr}=rr;try{"required"===Wr.type?jr(Wr):function(){if(!Hr)throw new Error("No required assets to follow");const{colours:rr,warnings:Wr}=function(rr){return rr.en(),{colours:{blocks:rr.sx(),counts:rr.UV(),values:rr.md()},warnings:rr.warnings()}}(Hr);qr.postMessage({type:"optional",...rr,warnings:Wr},[rr.counts.buffer,rr.values.buffer])}()}catch(or){const rr=br(or),Wr=or instanceof WebAssembly.RuntimeError?`wasm trapped (${rr})`:rr;qr.postMessage({type:"failed",reason:Wr,stack:or instanceof Error?or.stack:void 0})}}})();', "Worker", void 0, or.p + "generation.worker.2dc749cb.worker.js")
    }
    var Rr = or(3050),
      gr = or(39543),
      Xr = or(8829);
    let nr = null;

    function Sr() {
      return nr ??= (async () => (0, gr.b)((() => (0, Rr.F)(new URL(new URL(new or.U(or(39547)).href, globalThis.location?.href).href), (0, Xr.b)("bloxd_wasm_textures", "optional")))))().catch((rr => {
        throw function(rr, Wr) {
          return new Error(`${rr}: ${Wr instanceof Error?`${Wr.name}: ${Wr.message}`:String(Wr)}`, {
            cause: Wr
          })
        }((0, Rr.K)(rr), rr)
      })), nr
    }
    var Er = or(3042),
      Br = (or(37161), or(5578), or(5576));
    or(2136), or(39532), or(39539);
    or(949);

    function Nr() {
      return "undefined" === typeof WebAssembly
    }
    var Ur = or(5593),
      zr = or(5585),
      Dr = or(5550);

    function pr(rr) {
      return "" === rr ? [] : rr.split("\0")
    }

    function Kr(rr) {
      if ("" !== rr)
        for (const Wr of rr.split("\n")) console.error(Wr)
    }

    function Lr(rr, Wr) {
      return async function(rr, Wr) {
        const or = Object.keys(rr),
          mr = [],
          xr = new Map,
          Vr = new Uint32Array(or.length);
        for (const [Zr, dr] of or.entries()) {
          const {
            url: Wr
          } = rr[dr];
          xr.has(Wr) || (xr.set(Wr, mr.length), mr.push(Wr)), Vr[Zr] = xr.get(Wr)
        }
        return {
          sources: await Wr(mr),
          names: or.join("\0"),
          sourceOfName: Vr
        }
      }(rr, (async rr => {
        const or = await async function(rr, Wr) {
          const or = new AbortController,
            mr = () => {
              or.abort()
            };
          Wr.addEventListener("abort", mr);
          try {
            const Wr = await Promise.all(rr.map((async rr => {
              try {
                const Wr = await fetch(rr, {
                  signal: or.signal
                });
                if (!Wr.ok) throw new Error(`HTTP ${Wr.status}`);
                return [rr, await Wr.blob()]
              } catch (Wr) {
                throw or.abort(), new Ur.o(Ur.k.Fetch, `fetching ${rr} failed: ${(0,zr.e)(Wr)}`)
              }
            })));
            return new Map(Wr)
          } finally {
            Wr.removeEventListener("abort", mr)
          }
        }(rr.filter((rr => !rr.startsWith("data:"))), Wr);
        return Promise.all(rr.map((rr => {
          var Wr;
          return (0, Dr.g)(null !== (Wr = or.get(rr)) && void 0 !== Wr ? Wr : rr)
        })))
      }))
    }

    function lr(rr, Wr) {
      const or = Ur.o.from(rr, Wr ? Ur.k.Optional : Ur.k.Error);
      return or.code !== Ur.k.Fetch && or.code !== Ur.k.Error && (0, Br.f)(or.message), or
    }

    function Qr(rr) {
      return rr.message ? new Error(`the texture worker failed: ${rr.message}`) : new Ur.o(Ur.k.Load, "the texture worker failed to start")
    }
    class Fr {
      constructor(rr) {
        this.worker = rr, this.failure = void 0, this.abandonStep = null, rr.addEventListener("error", (rr => {
          rr.preventDefault(), this.failure ??= Qr(rr)
        }))
      }
      static async generateRequired(rr, Wr, or, Vr) {
        let Zr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ur.c,
          Rr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const gr = function() {
          if (Nr()) return "this browser has no WebAssembly";
          const rr = (0, Er.r)();
          return "compile" === rr || "instantiate" === rr ? `the core wasm didn't load here (${(0,Er.k)()})` : null
        }();
        if (null !== gr) throw lr(new Ur.o(Ur.k.Load, gr), !1);
        let Xr;
        const nr = new AbortController;
        try {
          Xr = new Fr(function() {
            try {
              return new dr
            } catch (rr) {
              throw new Ur.o(Ur.k.Load, `the texture worker failed to start: ${(0,zr.e)(rr)}`)
            }
          }());
          const gr = Sr().catch((rr => {
              throw new Ur.o(Ur.k.Load, function(rr) {
                return `the texture module didn't load (${(0,zr.e)(rr)})`
              }(rr))
            })),
            Er = (async () => {
              const Vr = function(rr, Wr, or) {
                const mr = [],
                  xr = new Map,
                  Vr = rr => {
                    let Wr = xr.get(rr);
                    return void 0 === Wr && (Wr = mr.length, mr.push(rr), xr.set(rr, Wr)), Wr
                  },
                  Zr = [],
                  dr = [],
                  Rr = new Map,
                  gr = (rr, Wr) => {
                    const or = "object" === typeof rr && null !== rr && "animTextures" in rr ? rr.animTextures : void 0;
                    if (!Array.isArray(or) || !or.every((rr => "string" === typeof rr))) throw new Error(`Block ${Wr} has textureInfo the encoding doesn't cover`);
                    Zr.push(or.length, ...or.map(Vr))
                  };
                let Xr = 0;
                for (const Er in rr) {
                  const Wr = rr[Er];
                  Zr.push(Vr(Er));
                  const or = (Wr.transTex ? 1 : 0) | (Wr.ES ? 2 : 0) | (Wr.particlesIgnoreBlack ? 4 : 0),
                    mr = "string" === typeof Wr.itemTexture ? Vr(Wr.itemTexture) : 4294967295,
                    xr = `${or},${mr}`,
                    nr = Wr.textureInfo,
                    Sr = Rr.get(nr);
                  if ((null === Sr || void 0 === Sr ? void 0 : Sr.fields) !== xr)
                    if (Rr.set(nr, {
                        entry: Xr++,
                        fields: xr
                      }), Zr.push(1, or, mr), "string" === typeof nr) Zr.push(1, Vr(nr));
                    else if (Array.isArray(nr)) {
                    Zr.push(3, nr.length);
                    for (const rr of nr) "string" === typeof rr ? Zr.push(0, Vr(rr)) : "number" === typeof rr ? (Zr.push(2, dr.length), dr.push(rr)) : (Zr.push(1), gr(rr, Er))
                  } else nr ? (Zr.push(2), gr(nr, Er)) : Zr.push(0);
                  else Zr.push(0, Sr.entry), Xr++
                }
                const nr = [];
                for (const Er in Wr) nr.push(Vr(Er), Wr[Er]);
                const Sr = new Uint32Array(or.map(Vr));
                return {
                  strings: mr.join("\0"),
                  blocks: new Uint32Array(Zr),
                  numbers: new Float64Array(dr),
                  index: new Uint32Array(nr),
                  armour: Sr
                }
              }(rr, Wr, mr.d.map(xr.i));
              return {
                inputs: Vr,
                sources: await Lr(or, nr.signal)
              }
            })(),
            [Br, {
              inputs: Nr,
              sources: Dr
            }] = await Promise.all([gr, Er]),
            pr = [Nr.blocks.buffer, Nr.numbers.buffer, Nr.index.buffer, Nr.armour.buffer, Dr.sourceOfName.buffer];
          for (const rr of Dr.sources) pr.push(rr.buffer);
          const lr = [],
            {
              assets: Qr,
              layerCap: ar,
              warnings: Cr
            } = await Xr.request({
              type: "required",
              module: Br,
              inputs: Nr,
              isDefaultPack: Vr,
              maxLayerWidth: Zr,
              sheetLayers: Rr,
              ...Dr
            }, pr, ((rr, Wr) => {
              lr[rr] = Wr
            }));
          return Rr > 0 && (Qr.blockAtlasPixels = function(rr, Wr) {
            const or = [];
            for (let mr = 0; mr < Wr; mr++) {
              const xr = rr[mr];
              if (void 0 === xr) throw new Error(`the texture worker's sheet ${mr} of ${Wr} didn't arrive`);
              or.push(xr)
            }
            return or
          }(lr, Qr.imagesPerAtlas.length)), Kr(Cr), {
            assets: Qr,
            layerCap: ar,
            worker: Xr
          }
        } catch (Dr) {
          var Br;
          throw nr.abort(), null === (Br = Xr) || void 0 === Br || Br.terminate(), lr(Dr, !1)
        }
      }
      async generateOptional() {
        let rr;
        try {
          rr = await this.request({
            type: "optional"
          }, [])
        } catch (Wr) {
          throw lr(Wr, !0)
        } finally {
          this.terminate()
        }
        return Kr(rr.warnings),
          function(rr) {
            let {
              blocks: Wr,
              counts: or,
              values: mr
            } = rr;
            const xr = {};
            let Vr = 0;
            for (const [Zr, dr] of pr(Wr).entries()) {
              const rr = [];
              for (let Wr = 0; Wr < or[Zr]; Wr++, Vr += 3) rr.push([mr[Vr], mr[Vr + 1], mr[Vr + 2]]);
              xr[dr] = rr
            }
            return xr
          }(rr)
      }
      terminate() {
        var rr;
        this.worker.terminate(), null === (rr = this.abandonStep) || void 0 === rr || rr.call(this)
      }
      request(rr, Wr, or) {
        return new Promise(((mr, xr) => {
          if (void 0 !== this.failure) return void xr(this.failure);
          let Vr = Ur.r.None,
            Zr = 0,
            dr = null;
          const Rr = () => {
            var rr;
            null === (rr = dr) || void 0 === rr || rr.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            Rr(), xr(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = Wr => {
            let {
              data: gr
            } = Wr;
            var Xr;
            if ("progress" === gr.type) return Vr = gr.stage, Zr = gr.wasmBytes, void(null === (Xr = dr) || void 0 === Xr || Xr.restart(Vr === Ur.r.Generating ? Ur.g : Ur.j));
            "sheet" === gr.type && or ? or(gr.sheet, gr.pixels) : (Rr(), "failed" === gr.type ? xr(gr.moduleLoad ? new Ur.o(Ur.k.Load, gr.reason) : function(rr, Wr) {
              let {
                reason: or,
                stack: mr
              } = rr;
              const xr = new Error(ar(or, Wr));
              void 0 !== mr && (xr.stack = mr);
              return xr
            }(gr, Zr)) : gr.type !== rr.type ? xr(new Error(`the texture worker answered ${gr.type} to ${rr.type}`)) : mr(gr))
          }, this.worker.onerror = rr => {
            Rr(), xr(Qr(rr))
          }, this.worker.onmessageerror = () => {
            Rr(), xr(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(rr, Wr), dr = (0, Ur.u)((() => {
              Rr();
              const Wr = new Ur.o("required" === rr.type ? `${Ur.k.Stalled}${Vr}` : Ur.k.Optional, ar("the texture worker stopped responding", Zr));
              xr(Wr)
            }))
          } catch (gr) {
            Rr(), xr(gr)
          }
        }))
      }
    }

    function ar(rr, Wr) {
      return Wr > 0 ? `${rr}, its module's memory ${Math.round(Wr/2**20)} MiB` : rr
    }
  },
  39532: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      c: () => xr,
      e: () => Vr
    });
    const mr = 1024,
      xr = 1024 * mr;

    function Vr(rr) {
      return (rr / xr).toFixed(1)
    }
  },
  39539: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Vr,
      j: () => gr
    });
    var mr = or(8);
    const xr = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Vr(rr) {
      if (rr instanceof WebAssembly.RuntimeError) return !0;
      const Wr = rr instanceof Error ? rr.stack : void 0;
      return "string" === typeof Wr && xr.test(Wr)
    }
    const Zr = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function dr(rr) {
      var Wr;
      let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(rr instanceof Error) || !Zr.test(rr.message)) return {};
      if (!("detached" in or)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, mr.T)(null === (Wr = (0, mr.O)(or, "detached")) || void 0 === Wr ? void 0 : Wr.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Rr = 500;

    function gr(rr) {
      let Wr = "[object Object]";
      try {
        Wr = String(rr)
      } catch {}
      if ("[object Object]" !== Wr) return Wr;
      try {
        var or, mr;
        return null !== (or = null === (mr = JSON.stringify(rr)) || void 0 === mr ? void 0 : mr.slice(0, Rr)) && void 0 !== or ? or : Wr
      } catch {
        return Wr
      }
    }
  },
  39525: rr => {
    rr.exports = function(rr, Wr, or, mr) {
      var xr = self || window;
      try {
        try {
          var Vr;
          try {
            Vr = new xr.Blob([rr])
          } catch (gr) {
            (Vr = new(xr.BlobBuilder || xr.WebKitBlobBuilder || xr.MozBlobBuilder || xr.MSBlobBuilder)).append(rr), Vr = Vr.getBlob()
          }
          var Zr = xr.URL || xr.webkitURL,
            dr = Zr.createObjectURL(Vr),
            Rr = new xr[Wr](dr, or);
          return Zr.revokeObjectURL(dr), Rr
        } catch (gr) {
          return new xr[Wr]("data:application/javascript,".concat(encodeURIComponent(rr)), or)
        }
      } catch (gr) {
        if (!mr) throw Error("Inline worker is not supported");
        return new xr[Wr](mr, or)
      }
    }
  },
  39547: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/bloxd_wasm_textures_bg.921868d24dfcfd1b3e6e.wasm"
  },
  39543: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      d: () => gr,
      f: () => Xr,
      j: () => Vr
    });
    var mr = or(3063);
    let xr = null;

    function Vr() {
      if (null === xr) {
        const rr = (0, mr.k)((rr => {
          rr()
        }));
        xr = {
          core: rr,
          optional: rr
        }
      }
    }

    function Zr(rr) {
      return (0, mr.k)((Wr => {
        const or = () => {
          Wr()
        };
        (0, mr.s)(rr, or, or)
      }))
    }

    function dr(rr, Wr) {
      return (0, mr.k)(((or, xr) => {
        const Vr = () => {
          let rr;
          try {
            rr = Wr()
          } catch (Vr) {
            return void xr(Vr)
          }(0, mr.s)(rr, or, xr)
        };
        (0, mr.s)(rr, Vr, Vr)
      }))
    }

    function Rr(rr) {
      if (null === xr) return rr();
      const Wr = dr(xr.core, rr);
      return xr.core = Zr(Wr), Wr
    }

    function gr(rr) {
      if (null === xr) return rr();
      const Wr = xr.optional,
        or = dr((0, mr.k)((rr => {
          const or = () => {
              rr()
            },
            Vr = () => {
              (0, mr.s)((0, mr.k)((rr => {
                const Wr = () => {
                  const or = xr?.core;
                  if (void 0 === or) return void rr();
                  const Vr = () => {
                    xr?.core === or ? rr() : Wr()
                  };
                  (0, mr.s)(or, Vr, Vr)
                };
                Wr()
              })), or, or)
            };
          (0, mr.s)(Wr, Vr, Vr)
        })), rr);
      return xr.optional = Zr(or), or
    }

    function Xr() {
      return null !== xr
    }
  },
  8829: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(3050);
    const xr = {
      bloxd_wasm: () => "a4c8704d29adfe0267e0d96530255885e198ec98940fa77e2aada430fbeacac3",
      bloxd_wasm_client: () => "f830db2978ff6e58442eac4451b738b397013b41d2ea31cf3e49b66e2805757c",
      bloxd_wasm_workers: () => "d1c52f34cc3f61aa7fae0ff5a866b0c43048422278f6387b9b910ac365b42b1f",
      bloxd_wasm_models: () => "cc7a643c5649f6b29d2909e5d466e4576ce85365d3a693d25aa54e80e84a7952",
      bloxd_wasm_webgpu: () => "a9b512bc8af0c995dd60b7c6475234bc72ddbdb19cc863e7885f074154aa799a",
      bloxd_wasm_webgl: () => "aab589f7da56b5d09194fde2394bf9858eba8dac450560cf446b6d334cb0810e",
      bloxd_wasm_webgl1: () => "f7df82f92f47441651e1e9df846117eeaa872aff64e72190b8506ebc7607de77",
      bloxd_wasm_replay: () => "028e21db483a3e4bfa47cb07774b46a3d09b4b99f6c9e1b29031c305fa11559f",
      bloxd_wasm_recorder: () => "0654b66492573bbd40e15fa85c311ff64969f0a131b872f1cc27e83d5230e88a",
      bloxd_wasm_anim: () => "80ed336a09d71f06d680fd19a0c6f42a14c9ed7b4654129372c3ceaebe1db57f",
      bloxd_wasm_textures: () => "e9d2e6ace2397773fbc010d29109d3ca1412086e83e6ce04ae5995578b106c18",
      bloxd_wasm_shader_pack: () => "7257f78d4d2bf723e254e12433c400b4416fc4b2570ce0ed7847c6a27629180c"
    };
    var Vr = or(6820);

    function Zr(rr, Wr) {
      const or = Object.prototype.hasOwnProperty.call(xr, rr) ? xr[rr]() : void 0;
      if (void 0 !== or) return {
        sha256: or,
        onMismatch: () => {
          (0, Vr.n)(rr, Wr)
        },
        onReloaded: () => {
          (0, Vr.n)(rr, "reload")
        }
      };
      throw new mr.i(`${rr} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);