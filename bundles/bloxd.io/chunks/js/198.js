export const id = 198;
export const ids = [198, 288];
export const modules = {
  39064: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      CAPPED_COUNTS_VISIT_CAP: () => OU,
      reportCappedWasmFailure: () => TU,
      reportUncappedWasmFailure: () => KU,
      reportWasmCrash: () => FU,
      reportWasmFailure: () => pU
    });
    var nU = eU(2471);

    function FU(UU) {
      (0, nU.reportClientError)("wasm_load", UU.message, UU.code)
    }
    const OU = nU.MAX_ERRORS_PER_VISIT - 4;

    function pU(UU, jU, eU, FU) {
      (0, nU.reportClientError)(UU, jU, eU, !1, nU.MAX_ERRORS_PER_VISIT, {
        context: FU
      })
    }

    function KU(UU, jU, eU, FU) {
      (0, nU.reportClientError)(UU, jU, eU, !1, 1 / 0, {
        context: FU
      })
    }

    function TU(UU, jU, eU, FU) {
      (0, nU.reportClientError)(UU, jU, eU, !1, OU, {
        context: FU
      })
    }
  },
  41581: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      WasmTextureWorker: () => SU
    });
    var nU = eU(773),
      FU = eU(6291),
      OU = eU(41584),
      pU = eU.n(OU);

    function KU() {
      return pU()('(()=>{var UU={d:(jU,eU)=>{for(var nU in eU)UU.o(eU,nU)&&!UU.o(jU,nU)&&Object.defineProperty(jU,nU,{enumerable:!0,get:eU[nU]})},o:(UU,jU)=>Object.prototype.hasOwnProperty.call(UU,jU),r:UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(UU,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(UU,"__esModule",{value:!0})}},jU={};UU.r(jU),UU.d(jU,{we:()=>eU,le:()=>nU,default:()=>BU,initSync:()=>EU,We:()=>FU});class eU{__destroy_into_raw(){const UU=this.__wbg_ptr;return this.__wbg_ptr=0,pU.unregister(this),UU}free(){const UU=this.__destroy_into_raw();NU.iaZk(UU,0)}re(UU){const jU=function(UU,jU){const eU=jU(1*UU.length,1)>>>0;return JU().set(UU,eU/1),XU=UU.length,eU}(UU,NU.Quvc),eU=XU;return NU.g6BW(this.__wbg_ptr,jU,eU)>>>0}me(){const UU=NU.oVQ1(this.__wbg_ptr);var jU=KU(UU[0],UU[1]).slice();return NU.ASUI(UU[0],4*UU[1],4),jU}ve(){let UU,jU;try{const eU=NU.yjZc(this.__wbg_ptr);return UU=eU[0],jU=eU[1],qU(eU[0],eU[1])}finally{NU.ASUI(UU,jU,1)}}en(){return NU.uzx4(this.__wbg_ptr)>>>0}On(){return NU.iLte(this.__wbg_ptr)>>>0}In(){let UU,jU;try{const eU=NU.VnTf(this.__wbg_ptr);return UU=eU[0],jU=eU[1],qU(eU[0],eU[1])}finally{NU.ASUI(UU,jU,1)}}NO(){const UU=NU.h9r0(this.__wbg_ptr);var jU=KU(UU[0],UU[1]).slice();return NU.ASUI(UU[0],4*UU[1],4),jU}op(){const UU=NU.LU1i(this.__wbg_ptr);var jU,eU,nU=(jU=UU[0],eU=UU[1],jU>>>=0,wU().subarray(jU/8,jU/8+eU)).slice();return NU.ASUI(UU[0],8*UU[1],8),nU}ip(){return NU.ECOV(this.__wbg_ptr)>>>0}pq(UU){const jU=NU.DfKo(this.__wbg_ptr,UU);if(jU[1])throw tU(jU[0])}Nu(){NU.jNfw(this.__wbg_ptr)}ku(){NU.TGG6(this.__wbg_ptr)}sw(){const UU=NU.YrfS(this.__wbg_ptr);if(UU[1])throw tU(UU[0])}bu(){return NU.sfnD(this.__wbg_ptr)>>>0}mu(){const UU=NU.ZtKk(this.__wbg_ptr);if(UU[1])throw tU(UU[0])}Mu(UU,jU){const eU=NU.pyEc(this.__wbg_ptr,UU,jU);if(eU[1])throw tU(eU[0])}xu(UU){let jU,eU;try{const OU=NU.JzX0(this.__wbg_ptr,UU);var nU=OU[0],FU=OU[1];if(OU[3])throw nU=0,FU=0,tU(OU[2]);return jU=nU,eU=FU,qU(nU,FU)}finally{NU.ASUI(jU,eU,1)}}vu(UU){return NU.X7Ql(this.__wbg_ptr,UU)>>>0}Pu(UU){return NU.CYa7(this.__wbg_ptr,UU)>>>0}LT(){const UU=NU.Wxwi(this.__wbg_ptr);var jU=KU(UU[0],UU[1]).slice();return NU.ASUI(UU[0],4*UU[1],4),jU}du(){return 0!==NU.dxly(this.__wbg_ptr)}constructor(UU,jU,eU,nU,FU,OU){const KU=fU(UU,NU.Quvc,NU.QiBF),TU=XU,qU=zU(jU,NU.Quvc),uU=XU,AU=function(UU,jU){const eU=jU(8*UU.length,8)>>>0;return wU().set(UU,eU/8),XU=UU.length,eU}(eU,NU.Quvc),lU=XU,JU=zU(nU,NU.Quvc),WU=XU,aU=zU(FU,NU.Quvc),HU=XU,DU=NU.Ch5f(KU,TU,qU,uU,AU,lU,JU,WU,aU,HU,OU);if(DU[2])throw tU(DU[1]);return this.__wbg_ptr=DU[0],pU.register(this,this.__wbg_ptr,this),this}UA(){let UU,jU;try{const eU=NU.PZ8E(this.__wbg_ptr);return UU=eU[0],jU=eU[1],qU(eU[0],eU[1])}finally{NU.ASUI(UU,jU,1)}}jA(UU,jU){const eU=fU(UU,NU.Quvc,NU.QiBF),nU=XU,FU=zU(jU,NU.Quvc),OU=XU,pU=NU.RKRv(this.__wbg_ptr,eU,nU,FU,OU);if(pU[1])throw tU(pU[0])}eA(){return NU.NrAf(this.__wbg_ptr)>>>0}nA(){return NU.dpIN(this.__wbg_ptr)>>>0}su(){return NU.w5DP(this.__wbg_ptr)>>>0}BT(){return NU.TZG8(this.__wbg_ptr)>>>0}warnings(){let UU,jU;try{const eU=NU.J1qm(this.__wbg_ptr);return UU=eU[0],jU=eU[1],qU(eU[0],eU[1])}finally{NU.ASUI(UU,jU,1)}}}function nU(UU,jU){const eU=fU(UU,NU.Quvc,NU.QiBF),nU=XU,FU=NU.Sjap(eU,nU,jU);if(FU[1])throw tU(FU[0])}function FU(){NU.izrM()}function OU(){return{__proto__:null,DMqw:{__proto__:null,xRod:function(UU,jU){return function(UU){aU===WU.length&&WU.push(WU.length+1);const jU=aU;return aU=WU[jU],WU[jU]=UU,jU}(Error(qU(UU,jU)))},np55:function(UU,jU){throw new Error(qU(UU,jU))},YgKv:function(UU,jU){console.error(qU(UU,jU))}}}}Symbol.dispose&&(eU.prototype[Symbol.dispose]=eU.prototype.free);const pU="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((UU=>NU.iaZk(UU,1)));function KU(UU,jU){return UU>>>=0,AU().subarray(UU/4,UU/4+jU)}let TU=null;function wU(){return null!==TU&&0!==TU.byteLength||(TU=new Float64Array(NU.memory.buffer)),TU}function qU(UU,jU){return function(UU,jU){RU+=jU,RU>=DU&&(HU=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),HU.decode(),RU=jU);return HU.decode(JU().subarray(UU,UU+jU))}(UU>>>0,jU)}let uU=null;function AU(){return null!==uU&&0!==uU.byteLength||(uU=new Uint32Array(NU.memory.buffer)),uU}let lU=null;function JU(){return null!==lU&&0!==lU.byteLength||(lU=new Uint8Array(NU.memory.buffer)),lU}let WU=new Array(1024).fill(void 0);WU.push(void 0,null,!0,!1);let aU=WU.length;function zU(UU,jU){const eU=jU(4*UU.length,4)>>>0;return AU().set(UU,eU/4),XU=UU.length,eU}function fU(UU,jU,eU){if(void 0===eU){const eU=LU.encode(UU),nU=jU(eU.length,1)>>>0;return JU().subarray(nU,nU+eU.length).set(eU),XU=eU.length,nU}let nU=UU.length,FU=jU(nU,1)>>>0;const OU=JU();let pU=0;for(;pU<nU;pU++){const jU=UU.charCodeAt(pU);if(jU>127)break;OU[FU+pU]=jU}if(pU!==nU){0!==pU&&(UU=UU.slice(pU)),FU=eU(FU,nU,nU=pU+3*UU.length,1)>>>0;const jU=JU().subarray(FU+pU,FU+nU);pU+=LU.encodeInto(UU,jU).written,FU=eU(FU,nU,pU,1)>>>0}return XU=pU,FU}function tU(UU){const jU=function(UU){return WU[UU]}(UU);return function(UU){UU<1028||(WU[UU]=aU,aU=UU)}(UU),jU}let HU=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});HU.decode();const DU=2146435072;let RU=0;const LU=new TextEncoder;"encodeInto"in LU||(LU.encodeInto=function(UU,jU){const eU=LU.encode(UU);return jU.set(eU),{read:UU.length,written:eU.length}});let SU,cU,NU,XU=0;function oU(UU,jU){return cU=UU,NU=UU.exports,SU=jU,TU=null,uU=null,lU=null,NU.F3Ws(),NU}function EU(UU){if(void 0!==NU)return NU;void 0!==UU&&(Object.getPrototypeOf(UU)===Object.prototype?({module:UU}=UU):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const jU=OU();UU instanceof WebAssembly.Module||(UU=new WebAssembly.Module(UU));return oU(new WebAssembly.Instance(UU,jU),UU)}async function BU(UU){if(void 0!==NU)return NU;void 0!==UU&&(Object.getPrototypeOf(UU)===Object.prototype?({module_or_path:UU}=UU):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const jU=OU();("string"===typeof UU||"function"===typeof Request&&UU instanceof Request||"function"===typeof URL&&UU instanceof URL)&&(UU=fetch(UU));const{instance:eU,module:nU}=await async function(UU,jU){if("function"===typeof Response&&UU instanceof Response){if(!UU.ok)throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching \'${UU.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(UU,jU)}catch(eU){if(!function(UU){switch(UU){case"basic":case"cors":case"default":return!0}return!1}(UU.type)||"application/wasm"===UU.headers.get("Content-Type"))throw eU;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",eU)}const nU=await UU.arrayBuffer();return await WebAssembly.instantiate(nU,jU)}{const eU=await WebAssembly.instantiate(UU,jU);return eU instanceof WebAssembly.Instance?{instance:eU,module:UU}:eU}}(await UU,jU);return oU(eU,nU)}let ZU=null,rU=null;function YU(UU){if(null!==rU)throw rU;if(null===ZU)try{const{memory:eU}=EU({module:UU});ZU={wasm:jU,memory:eU}}catch(eU){throw rU=function(UU,jU){return new Error(`${UU}: ${jU instanceof Error?`${jU.name}: ${jU.message}`:String(jU)}`,{cause:jU})}("instantiate",eU),rU}return ZU}function IU(UU){return UU instanceof Error?UU.message:String(UU)}const GU=0,hU=1,VU=2,yU=3,iU=4;Error;function gU(UU){return`the texture module didn\'t load (${IU(UU)})`}function QU(UU){return""===UU?[]:UU.split("\\0")}const CU=self;let mU=null,kU=null,sU=GU,bU=0;function MU(UU){const jU=performance.now();var eU,nU;(UU!==sU||jU-bU>=1e3)&&(sU=UU,bU=jU,CU.postMessage({type:"progress",stage:UU,wasmBytes:null!==(eU=null===(nU=kU)||void 0===nU?void 0:nU.buffer.byteLength)&&void 0!==eU?eU:0}))}const{FileReaderSync:xU}=self;function vU(UU){return(new xU).readAsDataURL(new Blob([UU],{type:"image/png"}))}function PU(UU,jU){CU.postMessage({type:"sheet",sheet:UU,pixels:jU},[jU.buffer])}function dU(UU){let jU;MU(hU);try{jU=YU(UU.module)}catch(pU){return void CU.postMessage({type:"failed",reason:gU(pU),moduleLoad:!0})}kU=jU.memory,MU(VU);const{assets:eU,layerCap:nU,warnings:FU,generator:OU}=function(UU,jU,eU,nU,FU,OU,pU){var KU;const{wasm:TU,memory:wU}=UU,{strings:qU,blocks:uU,numbers:AU,index:lU,armour:JU}=jU,WU=new TU.we(qU,uU,AU,lU,JU,eU),aU=nU.sources.map((UU=>(null===OU||void 0===OU||OU(VU),WU.re(UU)))),zU=new Uint32Array(2*nU.sourceOfName.length);for(const[XU,oU]of nU.sourceOfName.entries())zU[2*XU]=XU,zU[2*XU+1]=aU[oU];WU.jA(nU.names,zU),null===OU||void 0===OU||OU(yU),WU.Mu(FU,null!==(KU=null===pU||void 0===pU?void 0:pU.layers)&&void 0!==KU?KU:0),null===OU||void 0===OU||OU(iU);const fU={};for(const[XU,oU]of QU(WU.UA()).entries())null===OU||void 0===OU||OU(iU),fU[oU]=WU.xu(XU);const tU={},HU=WU.me(),DU=new Map;for(const[XU,oU]of QU(WU.ve()).entries()){const UU=HU[XU];DU.has(UU)||(null===OU||void 0===OU||OU(iU),DU.set(UU,WU.xu(UU))),tU[oU]=DU.get(UU)}WU.Nu();const RU=Array.from(WU.LT()),LU=[],SU=[],cU=(UU,jU)=>new Uint8ClampedArray(wU.buffer,UU,jU).slice();if(pU){for(let UU=0;UU<RU.length;UU++)null===OU||void 0===OU||OU(iU),WU.pq(UU),WU.sw(),LU.push(pU.dataUrl(new Uint8Array(wU.buffer,WU.su(),WU.nA()))),pU.onSheet(UU,cU(WU.BT(),WU.eA()));WU.ku()}const NU=WU.bu();for(let XU=NU;XU<NU+WU.On();XU++)null===OU||void 0===OU||OU(iU),LU.push(WU.xu(XU)),SU.push(cU(WU.Pu(XU),WU.vu(XU)));return{assets:{rotatedBlockTextures:fU,animatedBlockTextures:tU,blockAtlasArr:LU,blockAtlasPixels:SU,armourAtlas:WU.xu(WU.en()),imagesPerAtlas:RU,blockAtlasWidth:WU.ip()},layerCap:WU.du()?FU:0,warnings:WU.warnings(),generator:WU}}(jU,UU.inputs,UU.isDefaultPack,{sources:UU.sources,names:UU.names,sourceOfName:UU.sourceOfName},UU.maxLayerWidth,MU,UU.sheetLayers>0?{layers:UU.sheetLayers,onSheet:PU,dataUrl:vU}:void 0);mU=OU,CU.postMessage({type:"required",assets:eU,layerCap:nU,warnings:FU},eU.blockAtlasPixels.map((UU=>UU.buffer)))}self.onmessageerror=()=>{CU.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=UU=>{let{data:jU}=UU;try{"required"===jU.type?dU(jU):function(){if(!mU)throw new Error("No required assets to follow");const{colours:UU,warnings:jU}=function(UU){return UU.mu(),{colours:{blocks:UU.In(),counts:UU.NO(),values:UU.op()},warnings:UU.warnings()}}(mU);CU.postMessage({type:"optional",...UU,warnings:jU},[UU.counts.buffer,UU.values.buffer])}()}catch(eU){const UU=IU(eU),jU=eU instanceof WebAssembly.RuntimeError?`wasm trapped (${UU})`:UU;CU.postMessage({type:"failed",reason:jU,stack:eU instanceof Error?eU.stack:void 0})}}})();', "Worker", void 0, eU.p + "generation.worker.8bfb14e5.worker.js")
    }
    var TU = eU(3470),
      wU = eU(41601),
      qU = eU(10392);
    let uU = null;

    function AU() {
      return uU ??= (async () => (0, wU.d)((() => (0, TU.w)(new URL(new URL(new eU.U(eU(41606)).href, globalThis.location?.href).href), (0, qU.e)("bloxd_wasm_textures", "optional")))))().catch((UU => {
        throw function(UU, jU) {
          return new Error(`${UU}: ${jU instanceof Error?`${jU.name}: ${jU.message}`:String(jU)}`, {
            cause: jU
          })
        }((0, TU.B)(UU), UU)
      })), uU
    }
    var lU = eU(3467),
      JU = (eU(39064), eU(6356), eU(6354));
    eU(2471), eU(41587), eU(41593);
    eU(1028);

    function WU() {
      return "undefined" === typeof WebAssembly
    }
    var aU = eU(6368),
      zU = eU(6361),
      fU = eU(6331);

    function tU(UU) {
      return "" === UU ? [] : UU.split("\0")
    }

    function HU(UU) {
      if ("" !== UU)
        for (const jU of UU.split("\n")) console.error(jU)
    }

    function DU(UU, jU) {
      return async function(UU, jU) {
        const eU = Object.keys(UU),
          nU = [],
          FU = new Map,
          OU = new Uint32Array(eU.length);
        for (const [pU, KU] of eU.entries()) {
          const {
            url: jU
          } = UU[KU];
          FU.has(jU) || (FU.set(jU, nU.length), nU.push(jU)), OU[pU] = FU.get(jU)
        }
        return {
          sources: await jU(nU),
          names: eU.join("\0"),
          sourceOfName: OU
        }
      }(UU, (async UU => {
        const eU = await async function(UU, jU) {
          const eU = new AbortController,
            nU = () => {
              eU.abort()
            };
          jU.addEventListener("abort", nU);
          try {
            const jU = await Promise.all(UU.map((async UU => {
              try {
                const jU = await fetch(UU, {
                  signal: eU.signal
                });
                if (!jU.ok) throw new Error(`HTTP ${jU.status}`);
                return [UU, await jU.blob()]
              } catch (jU) {
                throw eU.abort(), new aU.p(aU.l.Fetch, `fetching ${UU} failed: ${(0,zU.e)(jU)}`)
              }
            })));
            return new Map(jU)
          } finally {
            jU.removeEventListener("abort", nU)
          }
        }(UU.filter((UU => !UU.startsWith("data:"))), jU);
        return Promise.all(UU.map((UU => {
          var jU;
          return (0, fU.g)(null !== (jU = eU.get(UU)) && void 0 !== jU ? jU : UU)
        })))
      }))
    }

    function RU(UU, jU) {
      const eU = aU.p.from(UU, jU ? aU.l.Optional : aU.l.Error);
      return eU.code !== aU.l.Fetch && eU.code !== aU.l.Error && (0, JU.h)(eU.message), eU
    }

    function LU(UU) {
      return UU.message ? new Error(`the texture worker failed: ${UU.message}`) : new aU.p(aU.l.Load, "the texture worker failed to start")
    }
    class SU {
      constructor(UU) {
        this.worker = UU, this.failure = void 0, this.abandonStep = null, UU.addEventListener("error", (UU => {
          UU.preventDefault(), this.failure ??= LU(UU)
        }))
      }
      static async generateRequired(UU, jU, eU, OU) {
        let pU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aU.c,
          TU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const wU = function() {
          if (WU()) return "this browser has no WebAssembly";
          const UU = (0, lU.t)();
          return "compile" === UU || "instantiate" === UU ? `the core wasm didn't load here (${(0,lU.k)()})` : null
        }();
        if (null !== wU) throw RU(new aU.p(aU.l.Load, wU), !1);
        let qU;
        const uU = new AbortController;
        try {
          qU = new SU(function() {
            try {
              return new KU
            } catch (UU) {
              throw new aU.p(aU.l.Load, `the texture worker failed to start: ${(0,zU.e)(UU)}`)
            }
          }());
          const wU = AU().catch((UU => {
              throw new aU.p(aU.l.Load, function(UU) {
                return `the texture module didn't load (${(0,zU.e)(UU)})`
              }(UU))
            })),
            lU = (async () => {
              const OU = function(UU, jU, eU) {
                const nU = [],
                  FU = new Map,
                  OU = UU => {
                    let jU = FU.get(UU);
                    return void 0 === jU && (jU = nU.length, nU.push(UU), FU.set(UU, jU)), jU
                  },
                  pU = [],
                  KU = [],
                  TU = new Map,
                  wU = (UU, jU) => {
                    const eU = "object" === typeof UU && null !== UU && "animTextures" in UU ? UU.animTextures : void 0;
                    if (!Array.isArray(eU) || !eU.every((UU => "string" === typeof UU))) throw new Error(`Block ${jU} has textureInfo the encoding doesn't cover`);
                    pU.push(eU.length, ...eU.map(OU))
                  };
                let qU = 0;
                for (const lU in UU) {
                  const jU = UU[lU];
                  pU.push(OU(lU));
                  const eU = (jU.transTex ? 1 : 0) | (jU.FA ? 2 : 0) | (jU.particlesIgnoreBlack ? 4 : 0),
                    nU = "string" === typeof jU.itemTexture ? OU(jU.itemTexture) : 4294967295,
                    FU = `${eU},${nU}`,
                    uU = jU.textureInfo,
                    AU = TU.get(uU);
                  if ((null === AU || void 0 === AU ? void 0 : AU.fields) !== FU)
                    if (TU.set(uU, {
                        entry: qU++,
                        fields: FU
                      }), pU.push(1, eU, nU), "string" === typeof uU) pU.push(1, OU(uU));
                    else if (Array.isArray(uU)) {
                    pU.push(3, uU.length);
                    for (const UU of uU) "string" === typeof UU ? pU.push(0, OU(UU)) : "number" === typeof UU ? (pU.push(2, KU.length), KU.push(UU)) : (pU.push(1), wU(UU, lU))
                  } else uU ? (pU.push(2), wU(uU, lU)) : pU.push(0);
                  else pU.push(0, AU.entry), qU++
                }
                const uU = [];
                for (const lU in jU) uU.push(OU(lU), jU[lU]);
                const AU = new Uint32Array(eU.map(OU));
                return {
                  strings: nU.join("\0"),
                  blocks: new Uint32Array(pU),
                  numbers: new Float64Array(KU),
                  index: new Uint32Array(uU),
                  armour: AU
                }
              }(UU, jU, nU.g.map(FU.f));
              return {
                inputs: OU,
                sources: await DU(eU, uU.signal)
              }
            })(),
            [JU, {
              inputs: WU,
              sources: fU
            }] = await Promise.all([wU, lU]),
            tU = [WU.blocks.buffer, WU.numbers.buffer, WU.index.buffer, WU.armour.buffer, fU.sourceOfName.buffer];
          for (const UU of fU.sources) tU.push(UU.buffer);
          const RU = [],
            {
              assets: LU,
              layerCap: cU,
              warnings: NU
            } = await qU.request({
              type: "required",
              module: JU,
              inputs: WU,
              isDefaultPack: OU,
              maxLayerWidth: pU,
              sheetLayers: TU,
              ...fU
            }, tU, ((UU, jU) => {
              RU[UU] = jU
            }));
          return TU > 0 && (LU.blockAtlasPixels = function(UU, jU) {
            const eU = [];
            for (let nU = 0; nU < jU; nU++) {
              const FU = UU[nU];
              if (void 0 === FU) throw new Error(`the texture worker's sheet ${nU} of ${jU} didn't arrive`);
              eU.push(FU)
            }
            return eU
          }(RU, LU.imagesPerAtlas.length)), HU(NU), {
            assets: LU,
            layerCap: cU,
            worker: qU
          }
        } catch (fU) {
          var JU;
          throw uU.abort(), null === (JU = qU) || void 0 === JU || JU.terminate(), RU(fU, !1)
        }
      }
      async generateOptional() {
        let UU;
        try {
          UU = await this.request({
            type: "optional"
          }, [])
        } catch (jU) {
          throw RU(jU, !0)
        } finally {
          this.terminate()
        }
        return HU(UU.warnings),
          function(UU) {
            let {
              blocks: jU,
              counts: eU,
              values: nU
            } = UU;
            const FU = {};
            let OU = 0;
            for (const [pU, KU] of tU(jU).entries()) {
              const UU = [];
              for (let jU = 0; jU < eU[pU]; jU++, OU += 3) UU.push([nU[OU], nU[OU + 1], nU[OU + 2]]);
              FU[KU] = UU
            }
            return FU
          }(UU)
      }
      terminate() {
        var UU;
        this.worker.terminate(), null === (UU = this.abandonStep) || void 0 === UU || UU.call(this)
      }
      request(UU, jU, eU) {
        return new Promise(((nU, FU) => {
          if (void 0 !== this.failure) return void FU(this.failure);
          let OU = aU.t.None,
            pU = 0,
            KU = null;
          const TU = () => {
            var UU;
            null === (UU = KU) || void 0 === UU || UU.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            TU(), FU(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = jU => {
            let {
              data: wU
            } = jU;
            var qU;
            if ("progress" === wU.type) return OU = wU.stage, pU = wU.wasmBytes, void(null === (qU = KU) || void 0 === qU || qU.restart(OU === aU.t.Generating ? aU.g : aU.k));
            "sheet" === wU.type && eU ? eU(wU.sheet, wU.pixels) : (TU(), "failed" === wU.type ? FU(wU.moduleLoad ? new aU.p(aU.l.Load, wU.reason) : function(UU, jU) {
              let {
                reason: eU,
                stack: nU
              } = UU;
              const FU = new Error(cU(eU, jU));
              void 0 !== nU && (FU.stack = nU);
              return FU
            }(wU, pU)) : wU.type !== UU.type ? FU(new Error(`the texture worker answered ${wU.type} to ${UU.type}`)) : nU(wU))
          }, this.worker.onerror = UU => {
            TU(), FU(LU(UU))
          }, this.worker.onmessageerror = () => {
            TU(), FU(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(UU, jU), KU = (0, aU.u)((() => {
              TU();
              const jU = new aU.p("required" === UU.type ? `${aU.l.Stalled}${OU}` : aU.l.Optional, cU("the texture worker stopped responding", pU));
              FU(jU)
            }))
          } catch (wU) {
            TU(), FU(wU)
          }
        }))
      }
    }

    function cU(UU, jU) {
      return jU > 0 ? `${UU}, its module's memory ${Math.round(jU/2**20)} MiB` : UU
    }
  },
  41587: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      g: () => FU,
      i: () => OU
    });
    const nU = 1024,
      FU = 1024 * nU;

    function OU(UU) {
      return (UU / FU).toFixed(1)
    }
  },
  41593: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      e: () => OU,
      i: () => wU
    });
    var nU = eU(8);
    const FU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function OU(UU) {
      if (UU instanceof WebAssembly.RuntimeError) return !0;
      const jU = UU instanceof Error ? UU.stack : void 0;
      return "string" === typeof jU && FU.test(jU)
    }
    const pU = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function KU(UU) {
      var jU;
      let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(UU instanceof Error) || !pU.test(UU.message)) return {};
      if (!("detached" in eU)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, nU.N)(null === (jU = (0, nU.G)(eU, "detached")) || void 0 === jU ? void 0 : jU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const TU = 500;

    function wU(UU) {
      let jU = "[object Object]";
      try {
        jU = String(UU)
      } catch {}
      if ("[object Object]" !== jU) return jU;
      try {
        var eU, nU;
        return null !== (eU = null === (nU = JSON.stringify(UU)) || void 0 === nU ? void 0 : nU.slice(0, TU)) && void 0 !== eU ? eU : jU
      } catch {
        return jU
      }
    }
  },
  41584: UU => {
    UU.exports = function(UU, jU, eU, nU) {
      var FU = self || window;
      try {
        try {
          var OU;
          try {
            OU = new FU.Blob([UU])
          } catch (wU) {
            (OU = new(FU.BlobBuilder || FU.WebKitBlobBuilder || FU.MozBlobBuilder || FU.MSBlobBuilder)).append(UU), OU = OU.getBlob()
          }
          var pU = FU.URL || FU.webkitURL,
            KU = pU.createObjectURL(OU),
            TU = new FU[jU](KU, eU);
          return pU.revokeObjectURL(KU), TU
        } catch (wU) {
          return new FU[jU]("data:application/javascript,".concat(encodeURIComponent(UU)), eU)
        }
      } catch (wU) {
        if (!nU) throw Error("Inline worker is not supported");
        return new FU[jU](nU, eU)
      }
    }
  },
  41606: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bloxd_wasm_textures_bg.0a22b2fea9fa9ad6270f.wasm"
  },
  41601: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      e: () => wU,
      f: () => qU,
      i: () => OU
    });
    var nU = eU(3481);
    let FU = null;

    function OU() {
      if (null === FU) {
        const UU = (0, nU.l)((UU => {
          UU()
        }));
        FU = {
          core: UU,
          optional: UU
        }
      }
    }

    function pU(UU) {
      return (0, nU.l)((jU => {
        const eU = () => {
          jU()
        };
        (0, nU.r)(UU, eU, eU)
      }))
    }

    function KU(UU, jU) {
      return (0, nU.l)(((eU, FU) => {
        const OU = () => {
          let UU;
          try {
            UU = jU()
          } catch (OU) {
            return void FU(OU)
          }(0, nU.r)(UU, eU, FU)
        };
        (0, nU.r)(UU, OU, OU)
      }))
    }

    function TU(UU) {
      if (null === FU) return UU();
      const jU = KU(FU.core, UU);
      return FU.core = pU(jU), jU
    }

    function wU(UU) {
      if (null === FU) return UU();
      const jU = FU.optional,
        eU = KU((0, nU.l)((UU => {
          const eU = () => {
              UU()
            },
            OU = () => {
              (0, nU.r)((0, nU.l)((UU => {
                const jU = () => {
                  const eU = FU?.core;
                  if (void 0 === eU) return void UU();
                  const OU = () => {
                    FU?.core === eU ? UU() : jU()
                  };
                  (0, nU.r)(eU, OU, OU)
                };
                jU()
              })), eU, eU)
            };
          (0, nU.r)(jU, OU, OU)
        })), UU);
      return FU.optional = pU(eU), eU
    }

    function qU() {
      return null !== FU
    }
  },
  10392: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU
    });
    var nU = eU(3470);
    const FU = {
      bloxd_wasm: () => "04815e65ac6080ff34356203111a85921968b1f1a1f568a227df6fc360fab224",
      bloxd_wasm_client: () => "4869ee95b7788304d5f6a5ccda6be8ee777b47fc0d717b19726c4889cd4241ae",
      bloxd_wasm_workers: () => "d1e7f202f860a029489d21387b6f05f2743d9ca7c16b8d5a29cd9c0b21e8a3de",
      bloxd_wasm_models: () => "2ed043414fcb2711ee39f579e2f517ae97263b93f18c573691a47e983e14da69",
      bloxd_wasm_webgpu: () => "7f80a44f345e5c96bb26a842b81749a7344aec15ab3a6b9c7aa4519f58e1ff23",
      bloxd_wasm_webgl: () => "325e49b05ce886ecde2920fdf1034ca75377125db307e6dc2097caaf10f7a1ea",
      bloxd_wasm_webgl1: () => "ec62be1470314d2b0af726d3a980dbb0a38e472f5f8fab2c077f575e4dee77ab",
      bloxd_wasm_replay: () => "8307f2e3943cdebd9e6d2266bcd78b6dc2b63a7af1709267b3c3a1b7ba06bb76",
      bloxd_wasm_recorder: () => "96a6c24ec5ee5e5efc28d2bdee61a14c0f22c2af9f40d86a404521695d8ede1d",
      bloxd_wasm_anim: () => "23645f9a13f6c2ff1cb908ff842b929fd1286399b585a09b40a5bd076a235c31",
      bloxd_wasm_textures: () => "fcecd693921f6752d030aa3309fd8d31529deb37b368626b68ea7d9ab07c6249",
      bloxd_wasm_shader_pack: () => "cde0e35fc1504959a24d3b287604bba92093fdcc34ae3fc5693465c8a5f6fb39"
    };
    var OU = eU(7771);

    function pU(UU, jU) {
      const eU = Object.prototype.hasOwnProperty.call(FU, UU) ? FU[UU]() : void 0;
      if (void 0 !== eU) return {
        sha256: eU,
        onMismatch: () => {
          (0, OU.r)(UU, jU)
        },
        onReloaded: () => {
          (0, OU.r)(UU, "reload")
        }
      };
      throw new nU.h(`${UU} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);