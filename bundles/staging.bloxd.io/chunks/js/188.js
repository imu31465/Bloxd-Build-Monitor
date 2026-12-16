export const id = 188;
export const ids = [188, 284];
export const modules = {
  38524: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      CAPPED_COUNTS_VISIT_CAP: () => mI,
      reportCappedWasmFailure: () => wI,
      reportUncappedWasmFailure: () => gI,
      reportWasmCrash: () => rI,
      reportWasmFailure: () => EI
    });
    var pI = iI(2462);

    function rI(II) {
      (0, pI.reportClientError)("wasm_load", II.message, II.code)
    }
    const mI = pI.MAX_ERRORS_PER_VISIT - 4;

    function EI(II, JI, iI, rI) {
      (0, pI.reportClientError)(II, JI, iI, !1, pI.MAX_ERRORS_PER_VISIT, {
        context: rI
      })
    }

    function gI(II, JI, iI, rI) {
      (0, pI.reportClientError)(II, JI, iI, !1, 1 / 0, {
        context: rI
      })
    }

    function wI(II, JI, iI, rI) {
      (0, pI.reportClientError)(II, JI, iI, !1, mI, {
        context: rI
      })
    }
  },
  41559: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      WasmTextureWorker: () => cI
    });
    var pI = iI(773),
      rI = iI(6216),
      mI = iI(41562),
      EI = iI.n(mI);

    function gI() {
      return EI()('(()=>{var II={d:(JI,iI)=>{for(var pI in iI)II.o(iI,pI)&&!II.o(JI,pI)&&Object.defineProperty(JI,pI,{enumerable:!0,get:iI[pI]})},o:(II,JI)=>Object.prototype.hasOwnProperty.call(II,JI),r:II=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(II,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(II,"__esModule",{value:!0})}},JI={};II.r(JI),II.d(JI,{fi:()=>iI,op:()=>pI,default:()=>VI,initSync:()=>AI,Or:()=>rI});class iI{__destroy_into_raw(){const II=this.__wbg_ptr;return this.__wbg_ptr=0,EI.unregister(this),II}free(){const II=this.__destroy_into_raw();CI.cSVA(II,0)}HE(II){const JI=function(II,JI){const iI=JI(1*II.length,1)>>>0;return PI().set(II,iI/1),FI=II.length,iI}(II,CI.iQs0),iI=FI;return CI.rsh4(this.__wbg_ptr,JI,iI)>>>0}BE(){const II=CI.o1JG(this.__wbg_ptr);var JI=gI(II[0],II[1]).slice();return CI.lD4P(II[0],4*II[1],4),JI}wg(){let II,JI;try{const iI=CI.Jiz2(this.__wbg_ptr);return II=iI[0],JI=iI[1],uI(iI[0],iI[1])}finally{CI.lD4P(II,JI,1)}}eg(){return CI.jhdD(this.__wbg_ptr)>>>0}sw(){return CI.SIf5(this.__wbg_ptr)>>>0}Nu(){let II,JI;try{const iI=CI.GBXa(this.__wbg_ptr);return II=iI[0],JI=iI[1],uI(iI[0],iI[1])}finally{CI.lD4P(II,JI,1)}}sx(){const II=CI.tWwp(this.__wbg_ptr);var JI=gI(II[0],II[1]).slice();return CI.lD4P(II[0],4*II[1],4),JI}tx(){const II=CI.hrzK(this.__wbg_ptr);var JI,iI,pI=(JI=II[0],iI=II[1],JI>>>=0,MI().subarray(JI/8,JI/8+iI)).slice();return CI.lD4P(II[0],8*II[1],8),pI}Ux(){return CI.QELh(this.__wbg_ptr)>>>0}Bx(II){const JI=CI.FJZi(this.__wbg_ptr,II);if(JI[1])throw qI(JI[0])}Ik(){CI.ny7C(this.__wbg_ptr)}ik(){CI.djal(this.__wbg_ptr)}zx(){const II=CI.pkNp(this.__wbg_ptr);if(II[1])throw qI(II[0])}rk(){return CI.T1yy(this.__wbg_ptr)>>>0}Jk(){const II=CI.fRMp(this.__wbg_ptr);if(II[1])throw qI(II[0])}mk(II,JI){const iI=CI.AIHb(this.__wbg_ptr,II,JI);if(iI[1])throw qI(iI[0])}Ek(II){let JI,iI;try{const mI=CI.zOm6(this.__wbg_ptr,II);var pI=mI[0],rI=mI[1];if(mI[3])throw pI=0,rI=0,qI(mI[2]);return JI=pI,iI=rI,uI(pI,rI)}finally{CI.lD4P(JI,iI,1)}}gk(II){return CI.Zcft(this.__wbg_ptr,II)>>>0}wk(II){return CI.VWO3(this.__wbg_ptr,II)>>>0}lx(){const II=CI.w0zL(this.__wbg_ptr);var JI=gI(II[0],II[1]).slice();return CI.lD4P(II[0],4*II[1],4),JI}Mk(){return 0!==CI.L1Ec(this.__wbg_ptr)}constructor(II,JI,iI,pI,rI,mI){const gI=HI(II,CI.iQs0,CI.yelL),wI=FI,uI=XI(JI,CI.iQs0),xI=FI,kI=function(II,JI){const iI=JI(8*II.length,8)>>>0;return MI().set(II,iI/8),FI=II.length,iI}(iI,CI.iQs0),eI=FI,PI=XI(pI,CI.iQs0),DI=FI,LI=XI(rI,CI.iQs0),hI=FI,ZI=CI.voz8(gI,wI,uI,xI,kI,eI,PI,DI,LI,hI,mI);if(ZI[2])throw qI(ZI[1]);return this.__wbg_ptr=ZI[0],EI.register(this,this.__wbg_ptr,this),this}uk(){let II,JI;try{const iI=CI.ZkSV(this.__wbg_ptr);return II=iI[0],JI=iI[1],uI(iI[0],iI[1])}finally{CI.lD4P(II,JI,1)}}xk(II,JI){const iI=HI(II,CI.iQs0,CI.yelL),pI=FI,rI=XI(JI,CI.iQs0),mI=FI,EI=CI.Y6C7(this.__wbg_ptr,iI,pI,rI,mI);if(EI[1])throw qI(EI[0])}kk(){return CI.MwiR(this.__wbg_ptr)>>>0}ek(){return CI.JmQD(this.__wbg_ptr)>>>0}pk(){return CI.GRh4(this.__wbg_ptr)>>>0}vx(){return CI.YdL0(this.__wbg_ptr)>>>0}warnings(){let II,JI;try{const iI=CI.UhmW(this.__wbg_ptr);return II=iI[0],JI=iI[1],uI(iI[0],iI[1])}finally{CI.lD4P(II,JI,1)}}}function pI(II,JI){const iI=HI(II,CI.iQs0,CI.yelL),pI=FI,rI=CI.S1Dv(iI,pI,JI);if(rI[1])throw qI(rI[0])}function rI(){CI.l8AE()}function mI(){return{__proto__:null,N7Ph:{__proto__:null,lNF6:function(II,JI){return function(II){LI===DI.length&&DI.push(DI.length+1);const JI=LI;return LI=DI[JI],DI[JI]=II,JI}(Error(uI(II,JI)))},blxz:function(II,JI){throw new Error(uI(II,JI))},Igxt:function(II,JI){console.error(uI(II,JI))}}}}Symbol.dispose&&(iI.prototype[Symbol.dispose]=iI.prototype.free);const EI="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((II=>CI.cSVA(II,1)));function gI(II,JI){return II>>>=0,kI().subarray(II/4,II/4+JI)}let wI=null;function MI(){return null!==wI&&0!==wI.byteLength||(wI=new Float64Array(CI.memory.buffer)),wI}function uI(II,JI){return function(II,JI){KI+=JI,KI>=ZI&&(hI=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),hI.decode(),KI=JI);return hI.decode(PI().subarray(II,II+JI))}(II>>>0,JI)}let xI=null;function kI(){return null!==xI&&0!==xI.byteLength||(xI=new Uint32Array(CI.memory.buffer)),xI}let eI=null;function PI(){return null!==eI&&0!==eI.byteLength||(eI=new Uint8Array(CI.memory.buffer)),eI}let DI=new Array(1024).fill(void 0);DI.push(void 0,null,!0,!1);let LI=DI.length;function XI(II,JI){const iI=JI(4*II.length,4)>>>0;return kI().set(II,iI/4),FI=II.length,iI}function HI(II,JI,iI){if(void 0===iI){const iI=yI.encode(II),pI=JI(iI.length,1)>>>0;return PI().subarray(pI,pI+iI.length).set(iI),FI=iI.length,pI}let pI=II.length,rI=JI(pI,1)>>>0;const mI=PI();let EI=0;for(;EI<pI;EI++){const JI=II.charCodeAt(EI);if(JI>127)break;mI[rI+EI]=JI}if(EI!==pI){0!==EI&&(II=II.slice(EI)),rI=iI(rI,pI,pI=EI+3*II.length,1)>>>0;const JI=PI().subarray(rI+EI,rI+pI);EI+=yI.encodeInto(II,JI).written,rI=iI(rI,pI,EI,1)>>>0}return FI=EI,rI}function qI(II){const JI=function(II){return DI[II]}(II);return function(II){II<1028||(DI[II]=LI,LI=II)}(II),JI}let hI=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});hI.decode();const ZI=2146435072;let KI=0;const yI=new TextEncoder;"encodeInto"in yI||(yI.encodeInto=function(II,JI){const iI=yI.encode(II);return JI.set(iI),{read:II.length,written:iI.length}});let cI,nI,CI,FI=0;function NI(II,JI){return nI=II,CI=II.exports,cI=JI,wI=null,xI=null,eI=null,CI.LmHX(),CI}function AI(II){if(void 0!==CI)return CI;void 0!==II&&(Object.getPrototypeOf(II)===Object.prototype?({module:II}=II):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const JI=mI();II instanceof WebAssembly.Module||(II=new WebAssembly.Module(II));return NI(new WebAssembly.Instance(II,JI),II)}async function VI(II){if(void 0!==CI)return CI;void 0!==II&&(Object.getPrototypeOf(II)===Object.prototype?({module_or_path:II}=II):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const JI=mI();("string"===typeof II||"function"===typeof Request&&II instanceof Request||"function"===typeof URL&&II instanceof URL)&&(II=fetch(II));const{instance:iI,module:pI}=await async function(II,JI){if("function"===typeof Response&&II instanceof Response){if(!II.ok)throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching \'${II.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(II,JI)}catch(iI){if(!function(II){switch(II){case"basic":case"cors":case"default":return!0}return!1}(II.type)||"application/wasm"===II.headers.get("Content-Type"))throw iI;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",iI)}const pI=await II.arrayBuffer();return await WebAssembly.instantiate(pI,JI)}{const iI=await WebAssembly.instantiate(II,JI);return iI instanceof WebAssembly.Instance?{instance:iI,module:II}:iI}}(await II,JI);return NI(iI,pI)}let bI=null,WI=null;function GI(II){if(null!==WI)throw WI;if(null===bI)try{const{memory:iI}=AI({module:II});bI={wasm:JI,memory:iI}}catch(iI){throw WI=function(II,JI){return new Error(`${II}: ${JI instanceof Error?`${JI.name}: ${JI.message}`:String(JI)}`,{cause:JI})}("instantiate",iI),WI}return bI}function jI(II){return II instanceof Error?II.message:String(II)}const oI=0,fI=1,sI=2,tI=3,SI=4;Error;function TI(II){return`the texture module didn\'t load (${jI(II)})`}function dI(II){return""===II?[]:II.split("\\0")}const aI=self;let OI=null,YI=null,RI=oI,QI=0;function UI(II){const JI=performance.now();var iI,pI;(II!==RI||JI-QI>=1e3)&&(RI=II,QI=JI,aI.postMessage({type:"progress",stage:II,wasmBytes:null!==(iI=null===(pI=YI)||void 0===pI?void 0:pI.buffer.byteLength)&&void 0!==iI?iI:0}))}const{FileReaderSync:lI}=self;function vI(II){return(new lI).readAsDataURL(new Blob([II],{type:"image/png"}))}function zI(II,JI){aI.postMessage({type:"sheet",sheet:II,pixels:JI},[JI.buffer])}function BI(II){let JI;UI(fI);try{JI=GI(II.module)}catch(EI){return void aI.postMessage({type:"failed",reason:TI(EI),moduleLoad:!0})}YI=JI.memory,UI(sI);const{assets:iI,layerCap:pI,warnings:rI,generator:mI}=function(II,JI,iI,pI,rI,mI,EI){var gI;const{wasm:wI,memory:MI}=II,{strings:uI,blocks:xI,numbers:kI,index:eI,armour:PI}=JI,DI=new wI.fi(uI,xI,kI,eI,PI,iI),LI=pI.sources.map((II=>(null===mI||void 0===mI||mI(sI),DI.HE(II)))),XI=new Uint32Array(2*pI.sourceOfName.length);for(const[FI,NI]of pI.sourceOfName.entries())XI[2*FI]=FI,XI[2*FI+1]=LI[NI];DI.xk(pI.names,XI),null===mI||void 0===mI||mI(tI),DI.mk(rI,null!==(gI=null===EI||void 0===EI?void 0:EI.layers)&&void 0!==gI?gI:0),null===mI||void 0===mI||mI(SI);const HI={};for(const[FI,NI]of dI(DI.uk()).entries())null===mI||void 0===mI||mI(SI),HI[NI]=DI.Ek(FI);const qI={},hI=DI.BE(),ZI=new Map;for(const[FI,NI]of dI(DI.wg()).entries()){const II=hI[FI];ZI.has(II)||(null===mI||void 0===mI||mI(SI),ZI.set(II,DI.Ek(II))),qI[NI]=ZI.get(II)}DI.Ik();const KI=Array.from(DI.lx()),yI=[],cI=[],nI=(II,JI)=>new Uint8ClampedArray(MI.buffer,II,JI).slice();if(EI){for(let II=0;II<KI.length;II++)null===mI||void 0===mI||mI(SI),DI.Bx(II),DI.zx(),yI.push(EI.dataUrl(new Uint8Array(MI.buffer,DI.pk(),DI.ek()))),EI.onSheet(II,nI(DI.vx(),DI.kk()));DI.ik()}const CI=DI.rk();for(let FI=CI;FI<CI+DI.sw();FI++)null===mI||void 0===mI||mI(SI),yI.push(DI.Ek(FI)),cI.push(nI(DI.wk(FI),DI.gk(FI)));return{assets:{rotatedBlockTextures:HI,animatedBlockTextures:qI,blockAtlasArr:yI,blockAtlasPixels:cI,armourAtlas:DI.Ek(DI.eg()),imagesPerAtlas:KI,blockAtlasWidth:DI.Ux()},layerCap:DI.Mk()?rI:0,warnings:DI.warnings(),generator:DI}}(JI,II.inputs,II.isDefaultPack,{sources:II.sources,names:II.names,sourceOfName:II.sourceOfName},II.maxLayerWidth,UI,II.sheetLayers>0?{layers:II.sheetLayers,onSheet:zI,dataUrl:vI}:void 0);OI=mI,aI.postMessage({type:"required",assets:iI,layerCap:pI,warnings:rI},iI.blockAtlasPixels.map((II=>II.buffer)))}self.onmessageerror=()=>{aI.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=II=>{let{data:JI}=II;try{"required"===JI.type?BI(JI):function(){if(!OI)throw new Error("No required assets to follow");const{colours:II,warnings:JI}=function(II){return II.Jk(),{colours:{blocks:II.Nu(),counts:II.sx(),values:II.tx()},warnings:II.warnings()}}(OI);aI.postMessage({type:"optional",...II,warnings:JI},[II.counts.buffer,II.values.buffer])}()}catch(iI){const II=jI(iI),JI=iI instanceof WebAssembly.RuntimeError?`wasm trapped (${II})`:II;aI.postMessage({type:"failed",reason:JI,stack:iI instanceof Error?iI.stack:void 0})}}})();', "Worker", void 0, iI.p + "generation.worker.de3795c2.worker.js")
    }
    var wI = iI(3461),
      MI = iI(41579),
      uI = iI(9872);
    let xI = null;

    function kI() {
      return xI ??= (async () => (0, MI.d)((() => (0, wI.y)(new URL(new URL(new iI.U(iI(41587)).href, globalThis.location?.href).href), (0, uI.c)("bloxd_wasm_textures", "optional")))))().catch((II => {
        throw function(II, JI) {
          return new Error(`${II}: ${JI instanceof Error?`${JI.name}: ${JI.message}`:String(JI)}`, {
            cause: JI
          })
        }((0, wI.D)(II), II)
      })), xI
    }
    var eI = iI(3453),
      PI = (iI(38524), iI(6282), iI(6280));
    iI(2462), iI(41565), iI(41570);
    iI(1029);

    function DI() {
      return "undefined" === typeof WebAssembly
    }
    var LI = iI(6287),
      XI = iI(6284),
      HI = iI(6263);

    function qI(II) {
      return "" === II ? [] : II.split("\0")
    }

    function hI(II) {
      if ("" !== II)
        for (const JI of II.split("\n")) console.error(JI)
    }

    function ZI(II, JI) {
      return async function(II, JI) {
        const iI = Object.keys(II),
          pI = [],
          rI = new Map,
          mI = new Uint32Array(iI.length);
        for (const [EI, gI] of iI.entries()) {
          const {
            url: JI
          } = II[gI];
          rI.has(JI) || (rI.set(JI, pI.length), pI.push(JI)), mI[EI] = rI.get(JI)
        }
        return {
          sources: await JI(pI),
          names: iI.join("\0"),
          sourceOfName: mI
        }
      }(II, (async II => {
        const iI = await async function(II, JI) {
          const iI = new AbortController,
            pI = () => {
              iI.abort()
            };
          JI.addEventListener("abort", pI);
          try {
            const JI = await Promise.all(II.map((async II => {
              try {
                const JI = await fetch(II, {
                  signal: iI.signal
                });
                if (!JI.ok) throw new Error(`HTTP ${JI.status}`);
                return [II, await JI.blob()]
              } catch (JI) {
                throw iI.abort(), new LI.m(LI.i.Fetch, `fetching ${II} failed: ${(0,XI.g)(JI)}`)
              }
            })));
            return new Map(JI)
          } finally {
            JI.removeEventListener("abort", pI)
          }
        }(II.filter((II => !II.startsWith("data:"))), JI);
        return Promise.all(II.map((II => {
          var JI;
          return (0, HI.h)(null !== (JI = iI.get(II)) && void 0 !== JI ? JI : II)
        })))
      }))
    }

    function KI(II, JI) {
      const iI = LI.m.from(II, JI ? LI.i.Optional : LI.i.Error);
      return iI.code !== LI.i.Fetch && iI.code !== LI.i.Error && (0, PI.c)(iI.message), iI
    }

    function yI(II) {
      return II.message ? new Error(`the texture worker failed: ${II.message}`) : new LI.m(LI.i.Load, "the texture worker failed to start")
    }
    class cI {
      constructor(II) {
        this.worker = II, this.failure = void 0, this.abandonStep = null, II.addEventListener("error", (II => {
          II.preventDefault(), this.failure ??= yI(II)
        }))
      }
      static async generateRequired(II, JI, iI, mI) {
        let EI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LI.d,
          wI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const MI = function() {
          if (DI()) return "this browser has no WebAssembly";
          const II = (0, eI.q)();
          return "compile" === II || "instantiate" === II ? `the core wasm didn't load here (${(0,eI.m)()})` : null
        }();
        if (null !== MI) throw KI(new LI.m(LI.i.Load, MI), !1);
        let uI;
        const xI = new AbortController;
        try {
          uI = new cI(function() {
            try {
              return new gI
            } catch (II) {
              throw new LI.m(LI.i.Load, `the texture worker failed to start: ${(0,XI.g)(II)}`)
            }
          }());
          const MI = kI().catch((II => {
              throw new LI.m(LI.i.Load, function(II) {
                return `the texture module didn't load (${(0,XI.g)(II)})`
              }(II))
            })),
            eI = (async () => {
              const mI = function(II, JI, iI) {
                const pI = [],
                  rI = new Map,
                  mI = II => {
                    let JI = rI.get(II);
                    return void 0 === JI && (JI = pI.length, pI.push(II), rI.set(II, JI)), JI
                  },
                  EI = [],
                  gI = [],
                  wI = new Map,
                  MI = (II, JI) => {
                    const iI = "object" === typeof II && null !== II && "animTextures" in II ? II.animTextures : void 0;
                    if (!Array.isArray(iI) || !iI.every((II => "string" === typeof II))) throw new Error(`Block ${JI} has textureInfo the encoding doesn't cover`);
                    EI.push(iI.length, ...iI.map(mI))
                  };
                let uI = 0;
                for (const eI in II) {
                  const JI = II[eI];
                  EI.push(mI(eI));
                  const iI = (JI.transTex ? 1 : 0) | (JI.Pk ? 2 : 0) | (JI.particlesIgnoreBlack ? 4 : 0),
                    pI = "string" === typeof JI.itemTexture ? mI(JI.itemTexture) : 4294967295,
                    rI = `${iI},${pI}`,
                    xI = JI.textureInfo,
                    kI = wI.get(xI);
                  if ((null === kI || void 0 === kI ? void 0 : kI.fields) !== rI)
                    if (wI.set(xI, {
                        entry: uI++,
                        fields: rI
                      }), EI.push(1, iI, pI), "string" === typeof xI) EI.push(1, mI(xI));
                    else if (Array.isArray(xI)) {
                    EI.push(3, xI.length);
                    for (const II of xI) "string" === typeof II ? EI.push(0, mI(II)) : "number" === typeof II ? (EI.push(2, gI.length), gI.push(II)) : (EI.push(1), MI(II, eI))
                  } else xI ? (EI.push(2), MI(xI, eI)) : EI.push(0);
                  else EI.push(0, kI.entry), uI++
                }
                const xI = [];
                for (const eI in JI) xI.push(mI(eI), JI[eI]);
                const kI = new Uint32Array(iI.map(mI));
                return {
                  strings: pI.join("\0"),
                  blocks: new Uint32Array(EI),
                  numbers: new Float64Array(gI),
                  index: new Uint32Array(xI),
                  armour: kI
                }
              }(II, JI, pI.f.map(rI.g));
              return {
                inputs: mI,
                sources: await ZI(iI, xI.signal)
              }
            })(),
            [PI, {
              inputs: DI,
              sources: HI
            }] = await Promise.all([MI, eI]),
            qI = [DI.blocks.buffer, DI.numbers.buffer, DI.index.buffer, DI.armour.buffer, HI.sourceOfName.buffer];
          for (const II of HI.sources) qI.push(II.buffer);
          const KI = [],
            {
              assets: yI,
              layerCap: nI,
              warnings: CI
            } = await uI.request({
              type: "required",
              module: PI,
              inputs: DI,
              isDefaultPack: mI,
              maxLayerWidth: EI,
              sheetLayers: wI,
              ...HI
            }, qI, ((II, JI) => {
              KI[II] = JI
            }));
          return wI > 0 && (yI.blockAtlasPixels = function(II, JI) {
            const iI = [];
            for (let pI = 0; pI < JI; pI++) {
              const rI = II[pI];
              if (void 0 === rI) throw new Error(`the texture worker's sheet ${pI} of ${JI} didn't arrive`);
              iI.push(rI)
            }
            return iI
          }(KI, yI.imagesPerAtlas.length)), hI(CI), {
            assets: yI,
            layerCap: nI,
            worker: uI
          }
        } catch (HI) {
          var PI;
          throw xI.abort(), null === (PI = uI) || void 0 === PI || PI.terminate(), KI(HI, !1)
        }
      }
      async generateOptional() {
        let II;
        try {
          II = await this.request({
            type: "optional"
          }, [])
        } catch (JI) {
          throw KI(JI, !0)
        } finally {
          this.terminate()
        }
        return hI(II.warnings),
          function(II) {
            let {
              blocks: JI,
              counts: iI,
              values: pI
            } = II;
            const rI = {};
            let mI = 0;
            for (const [EI, gI] of qI(JI).entries()) {
              const II = [];
              for (let JI = 0; JI < iI[EI]; JI++, mI += 3) II.push([pI[mI], pI[mI + 1], pI[mI + 2]]);
              rI[gI] = II
            }
            return rI
          }(II)
      }
      terminate() {
        var II;
        this.worker.terminate(), null === (II = this.abandonStep) || void 0 === II || II.call(this)
      }
      request(II, JI, iI) {
        return new Promise(((pI, rI) => {
          if (void 0 !== this.failure) return void rI(this.failure);
          let mI = LI.p.None,
            EI = 0,
            gI = null;
          const wI = () => {
            var II;
            null === (II = gI) || void 0 === II || II.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            wI(), rI(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = JI => {
            let {
              data: MI
            } = JI;
            var uI;
            if ("progress" === MI.type) return mI = MI.stage, EI = MI.wasmBytes, void(null === (uI = gI) || void 0 === uI || uI.restart(mI === LI.p.Generating ? LI.f : LI.g));
            "sheet" === MI.type && iI ? iI(MI.sheet, MI.pixels) : (wI(), "failed" === MI.type ? rI(MI.moduleLoad ? new LI.m(LI.i.Load, MI.reason) : function(II, JI) {
              let {
                reason: iI,
                stack: pI
              } = II;
              const rI = new Error(nI(iI, JI));
              void 0 !== pI && (rI.stack = pI);
              return rI
            }(MI, EI)) : MI.type !== II.type ? rI(new Error(`the texture worker answered ${MI.type} to ${II.type}`)) : pI(MI))
          }, this.worker.onerror = II => {
            wI(), rI(yI(II))
          }, this.worker.onmessageerror = () => {
            wI(), rI(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(II, JI), gI = (0, LI.r)((() => {
              wI();
              const JI = new LI.m("required" === II.type ? `${LI.i.Stalled}${mI}` : LI.i.Optional, nI("the texture worker stopped responding", EI));
              rI(JI)
            }))
          } catch (MI) {
            wI(), rI(MI)
          }
        }))
      }
    }

    function nI(II, JI) {
      return JI > 0 ? `${II}, its module's memory ${Math.round(JI/2**20)} MiB` : II
    }
  },
  41565: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      f: () => rI,
      j: () => mI
    });
    const pI = 1024,
      rI = 1024 * pI;

    function mI(II) {
      return (II / rI).toFixed(1)
    }
  },
  41570: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      h: () => mI,
      j: () => MI
    });
    var pI = iI(4);
    const rI = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function mI(II) {
      if (II instanceof WebAssembly.RuntimeError) return !0;
      const JI = II instanceof Error ? II.stack : void 0;
      return "string" === typeof JI && rI.test(JI)
    }
    const EI = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function gI(II) {
      var JI;
      let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(II instanceof Error) || !EI.test(II.message)) return {};
      if (!("detached" in iI)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, pI.X)(null === (JI = (0, pI.P)(iI, "detached")) || void 0 === JI ? void 0 : JI.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const wI = 500;

    function MI(II) {
      let JI = "[object Object]";
      try {
        JI = String(II)
      } catch {}
      if ("[object Object]" !== JI) return JI;
      try {
        var iI, pI;
        return null !== (iI = null === (pI = JSON.stringify(II)) || void 0 === pI ? void 0 : pI.slice(0, wI)) && void 0 !== iI ? iI : JI
      } catch {
        return JI
      }
    }
  },
  41562: II => {
    II.exports = function(II, JI, iI, pI) {
      var rI = self || window;
      try {
        try {
          var mI;
          try {
            mI = new rI.Blob([II])
          } catch (MI) {
            (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
          }
          var EI = rI.URL || rI.webkitURL,
            gI = EI.createObjectURL(mI),
            wI = new rI[JI](gI, iI);
          return EI.revokeObjectURL(gI), wI
        } catch (MI) {
          return new rI[JI]("data:application/javascript,".concat(encodeURIComponent(II)), iI)
        }
      } catch (MI) {
        if (!pI) throw Error("Inline worker is not supported");
        return new rI[JI](pI, iI)
      }
    }
  },
  41587: (II, JI, iI) => {
    II.exports = iI.p + "static/media/bloxd_wasm_textures_bg.b465cc59e12fd64c2070.wasm"
  },
  41579: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI,
      h: () => MI,
      j: () => uI,
      l: () => mI
    });
    var pI = iI(3472);
    let rI = null;

    function mI() {
      if (null === rI) {
        const II = (0, pI.j)((II => {
          II()
        }));
        rI = {
          core: II,
          optional: II
        }
      }
    }

    function EI(II) {
      return (0, pI.j)((JI => {
        const iI = () => {
          JI()
        };
        (0, pI.r)(II, iI, iI)
      }))
    }

    function gI(II, JI) {
      return (0, pI.j)(((iI, rI) => {
        const mI = () => {
          let II;
          try {
            II = JI()
          } catch (mI) {
            return void rI(mI)
          }(0, pI.r)(II, iI, rI)
        };
        (0, pI.r)(II, mI, mI)
      }))
    }

    function wI(II) {
      if (null === rI) return II();
      const JI = gI(rI.core, II);
      return rI.core = EI(JI), JI
    }

    function MI(II) {
      if (null === rI) return II();
      const JI = rI.optional,
        iI = gI((0, pI.j)((II => {
          const iI = () => {
              II()
            },
            mI = () => {
              (0, pI.r)((0, pI.j)((II => {
                const JI = () => {
                  const iI = rI?.core;
                  if (void 0 === iI) return void II();
                  const mI = () => {
                    rI?.core === iI ? II() : JI()
                  };
                  (0, pI.r)(iI, mI, mI)
                };
                JI()
              })), iI, iI)
            };
          (0, pI.r)(JI, mI, mI)
        })), II);
      return rI.optional = EI(iI), iI
    }

    function uI() {
      return null !== rI
    }
  },
  9872: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(3461);
    const rI = {
      bloxd_wasm: () => "b4013d4bf75336784d915a2aadb950b0a7ac6f36b5b3968404f7ed2aae285b07",
      bloxd_wasm_client: () => "78937f8c6261989d34197d2ebbbbddfae54ebe6b9ebb979d85b6362e6fe03840",
      bloxd_wasm_workers: () => "c85ddd234c15dc636f94043e53f5b4f6bea714f801bd2a28ac1ba8b7e44c36f9",
      bloxd_wasm_models: () => "40ef60f0a0a722cf3ee8e2b65e825ccb2355bf0632f01e6c7936eac42ef378b9",
      bloxd_wasm_webgpu: () => "08b1569c9705be99db3591f11c727f474eff283d803b859d86aac9c0b3a5960c",
      bloxd_wasm_webgl: () => "ed364299d45d7fd0e874aebc1d356ff01567163f79eac70f72d7dc15ae046c3e",
      bloxd_wasm_webgl1: () => "a5297695083b7b8b7eb80831a0e8d33d8364a96e0d8859efba42a77bfde3846f",
      bloxd_wasm_replay: () => "29063f5b95683f7ab9a165125d699b55a59cf151ca16969a7587cc1574e912e2",
      bloxd_wasm_recorder: () => "9222d010eb215de8552ea999223975676da43d2009681fd9b352bcd2fedcb61b",
      bloxd_wasm_anim: () => "0896f576eea209daf799ba315f58937fc0ce55697d1eaffc12cb7ad4ac2e3397",
      bloxd_wasm_textures: () => "1286441b5eddd05373fd1bf085f3511580f54a100c4d44ea26f29944a1a4cfc9",
      bloxd_wasm_shader_pack: () => "c7413f9f51c50016def2537bac6f88f7764984fe0057f8ab5643dbb1be3a9b24"
    };
    var mI = iI(7672);

    function EI(II, JI) {
      const iI = Object.prototype.hasOwnProperty.call(rI, II) ? rI[II]() : void 0;
      if (void 0 !== iI) return {
        sha256: iI,
        onMismatch: () => {
          (0, mI.o)(II, JI)
        },
        onReloaded: () => {
          (0, mI.o)(II, "reload")
        }
      };
      throw new pI.i(`${II} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);