export const id = 176;
export const ids = [176, 259];
export const modules = {
  37134: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      CAPPED_COUNTS_VISIT_CAP: () => rT,
      reportCappedWasmFailure: () => GT,
      reportUncappedWasmFailure: () => YT,
      reportWasmCrash: () => yT,
      reportWasmFailure: () => xT
    });
    var dT = NT(2279);

    function yT(TT) {
      (0, dT.reportClientError)("wasm_load", TT.message, TT.code)
    }
    const rT = dT.MAX_ERRORS_PER_VISIT - 4;

    function xT(TT, wT, NT, yT) {
      (0, dT.reportClientError)(TT, wT, NT, !1, dT.MAX_ERRORS_PER_VISIT, {
        context: yT
      })
    }

    function YT(TT, wT, NT, yT) {
      (0, dT.reportClientError)(TT, wT, NT, !1, 1 / 0, {
        context: yT
      })
    }

    function GT(TT, wT, NT, yT) {
      (0, dT.reportClientError)(TT, wT, NT, !1, rT, {
        context: yT
      })
    }
  },
  39529: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      WasmTextureWorker: () => XT
    });
    var dT = NT(716),
      yT = NT(5738),
      rT = NT(39531),
      xT = NT.n(rT);

    function YT() {
      return xT()('(()=>{var TT={d:(wT,NT)=>{for(var dT in NT)TT.o(NT,dT)&&!TT.o(wT,dT)&&Object.defineProperty(wT,dT,{enumerable:!0,get:NT[dT]})},o:(TT,wT)=>Object.prototype.hasOwnProperty.call(TT,wT),r:TT=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(TT,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(TT,"__esModule",{value:!0})}},wT={};TT.r(wT),TT.d(wT,{BT:()=>NT,LT:()=>dT,default:()=>LT,initSync:()=>eT,sw:()=>yT});class NT{__destroy_into_raw(){const TT=this.__wbg_ptr;return this.__wbg_ptr=0,xT.unregister(this),TT}free(){const TT=this.__destroy_into_raw();lT.IoJY(TT,0)}md(TT){const wT=function(TT,wT){const NT=wT(1*TT.length,1)>>>0;return BT().set(TT,NT/1),bT=TT.length,NT}(TT,lT.q85u),NT=bT;return lT.jomM(this.__wbg_ptr,wT,NT)>>>0}td(){const TT=lT.nUfP(this.__wbg_ptr);var wT=YT(TT[0],TT[1]).slice();return lT.NTA6(TT[0],4*TT[1],4),wT}sy(){let TT,wT;try{const NT=lT.tjkF(this.__wbg_ptr);return TT=NT[0],wT=NT[1],VT(NT[0],NT[1])}finally{lT.NTA6(TT,wT,1)}}Or(){return lT.HtnH(this.__wbg_ptr)>>>0}xx(){return lT.Pwxu(this.__wbg_ptr)>>>0}sx(){let TT,wT;try{const NT=lT.ukMm(this.__wbg_ptr);return TT=NT[0],wT=NT[1],VT(NT[0],NT[1])}finally{lT.NTA6(TT,wT,1)}}tx(){const TT=lT.QbsK(this.__wbg_ptr);var wT=YT(TT[0],TT[1]).slice();return lT.NTA6(TT[0],4*TT[1],4),wT}BG(){const TT=lT.URk2(this.__wbg_ptr);var wT,NT,dT=(wT=TT[0],NT=TT[1],wT>>>=0,oT().subarray(wT/8,wT/8+NT)).slice();return lT.NTA6(TT[0],8*TT[1],8),dT}EG(){return lT.SEmk(this.__wbg_ptr)>>>0}Do(TT){const wT=lT.hNkV(this.__wbg_ptr,TT);if(wT[1])throw DT(wT[0])}Lo(){lT.K29l(this.__wbg_ptr)}UV(){lT.vIYF(this.__wbg_ptr)}So(){const TT=lT.Giij(this.__wbg_ptr);if(TT[1])throw DT(TT[0])}th(){return lT.zTyP(this.__wbg_ptr)>>>0}io(){const TT=lT.U0K0(this.__wbg_ptr);if(TT[1])throw DT(TT[0])}xm(TT,wT){const NT=lT.fdkP(this.__wbg_ptr,TT,wT);if(NT[1])throw DT(NT[0])}Ym(TT){let wT,NT;try{const rT=lT.aHRy(this.__wbg_ptr,TT);var dT=rT[0],yT=rT[1];if(rT[3])throw dT=0,yT=0,DT(rT[2]);return wT=dT,NT=yT,VT(dT,yT)}finally{lT.NTA6(wT,NT,1)}}Gm(TT){return lT.wDLu(this.__wbg_ptr,TT)>>>0}om(TT){return lT.gCB2(this.__wbg_ptr,TT)>>>0}To(){const TT=lT.ATEQ(this.__wbg_ptr);var wT=YT(TT[0],TT[1]).slice();return lT.NTA6(TT[0],4*TT[1],4),wT}Vm(){return 0!==lT.wJmN(this.__wbg_ptr)}constructor(TT,wT,NT,dT,yT,rT){const YT=AT(TT,lT.q85u,lT.FbEq),GT=bT,VT=ST(wT,lT.q85u),hT=bT,mT=function(TT,wT){const NT=wT(8*TT.length,8)>>>0;return oT().set(TT,NT/8),bT=TT.length,NT}(NT,lT.q85u),WT=bT,BT=ST(dT,lT.q85u),FT=bT,RT=ST(yT,lT.q85u),MT=bT,uT=lT.wy8m(YT,GT,VT,hT,mT,WT,BT,FT,RT,MT,rT);if(uT[2])throw DT(uT[1]);return this.__wbg_ptr=uT[0],xT.register(this,this.__wbg_ptr,this),this}hm(){let TT,wT;try{const NT=lT.Y9zd(this.__wbg_ptr);return TT=NT[0],wT=NT[1],VT(NT[0],NT[1])}finally{lT.NTA6(TT,wT,1)}}Wm(TT,wT){const NT=AT(TT,lT.q85u,lT.FbEq),dT=bT,yT=ST(wT,lT.q85u),rT=bT,xT=lT.GTdD(this.__wbg_ptr,NT,dT,yT,rT);if(xT[1])throw DT(xT[0])}Bm(){return lT.PA0L(this.__wbg_ptr)>>>0}Fm(){return lT.LID0(this.__wbg_ptr)>>>0}oh(){return lT.xHiu(this.__wbg_ptr)>>>0}do(){return lT.N2ks(this.__wbg_ptr)>>>0}warnings(){let TT,wT;try{const NT=lT.jFgC(this.__wbg_ptr);return TT=NT[0],wT=NT[1],VT(NT[0],NT[1])}finally{lT.NTA6(TT,wT,1)}}}function dT(TT,wT){const NT=AT(TT,lT.q85u,lT.FbEq),dT=bT,yT=lT.YtQP(NT,dT,wT);if(yT[1])throw DT(yT[0])}function yT(){lT.N7qB()}function rT(){return{__proto__:null,OAQE:{__proto__:null,GeBW:function(TT,wT){return function(TT){RT===FT.length&&FT.push(FT.length+1);const wT=RT;return RT=FT[wT],FT[wT]=TT,wT}(Error(VT(TT,wT)))},IYh6:function(TT,wT){throw new Error(VT(TT,wT))},Qvm9:function(TT,wT){console.error(VT(TT,wT))}}}}Symbol.dispose&&(NT.prototype[Symbol.dispose]=NT.prototype.free);const xT="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((TT=>lT.IoJY(TT,1)));function YT(TT,wT){return TT>>>=0,mT().subarray(TT/4,TT/4+wT)}let GT=null;function oT(){return null!==GT&&0!==GT.byteLength||(GT=new Float64Array(lT.memory.buffer)),GT}function VT(TT,wT){return function(TT,wT){fT+=wT,fT>=uT&&(MT=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),MT.decode(),fT=wT);return MT.decode(BT().subarray(TT,TT+wT))}(TT>>>0,wT)}let hT=null;function mT(){return null!==hT&&0!==hT.byteLength||(hT=new Uint32Array(lT.memory.buffer)),hT}let WT=null;function BT(){return null!==WT&&0!==WT.byteLength||(WT=new Uint8Array(lT.memory.buffer)),WT}let FT=new Array(1024).fill(void 0);FT.push(void 0,null,!0,!1);let RT=FT.length;function ST(TT,wT){const NT=wT(4*TT.length,4)>>>0;return mT().set(TT,NT/4),bT=TT.length,NT}function AT(TT,wT,NT){if(void 0===NT){const NT=kT.encode(TT),dT=wT(NT.length,1)>>>0;return BT().subarray(dT,dT+NT.length).set(NT),bT=NT.length,dT}let dT=TT.length,yT=wT(dT,1)>>>0;const rT=BT();let xT=0;for(;xT<dT;xT++){const wT=TT.charCodeAt(xT);if(wT>127)break;rT[yT+xT]=wT}if(xT!==dT){0!==xT&&(TT=TT.slice(xT)),yT=NT(yT,dT,dT=xT+3*TT.length,1)>>>0;const wT=BT().subarray(yT+xT,yT+dT);xT+=kT.encodeInto(TT,wT).written,yT=NT(yT,dT,xT,1)>>>0}return bT=xT,yT}function DT(TT){const wT=function(TT){return FT[TT]}(TT);return function(TT){TT<1028||(FT[TT]=RT,RT=TT)}(TT),wT}let MT=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});MT.decode();const uT=2146435072;let fT=0;const kT=new TextEncoder;"encodeInto"in kT||(kT.encodeInto=function(TT,wT){const NT=kT.encode(TT);return wT.set(NT),{read:TT.length,written:NT.length}});let XT,UT,lT,bT=0;function gT(TT,wT){return UT=TT,lT=TT.exports,XT=wT,GT=null,hT=null,WT=null,lT.QPpW(),lT}function eT(TT){if(void 0!==lT)return lT;void 0!==TT&&(Object.getPrototypeOf(TT)===Object.prototype?({module:TT}=TT):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const wT=rT();TT instanceof WebAssembly.Module||(TT=new WebAssembly.Module(TT));return gT(new WebAssembly.Instance(TT,wT),TT)}async function LT(TT){if(void 0!==lT)return lT;void 0!==TT&&(Object.getPrototypeOf(TT)===Object.prototype?({module_or_path:TT}=TT):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const wT=rT();("string"===typeof TT||"function"===typeof Request&&TT instanceof Request||"function"===typeof URL&&TT instanceof URL)&&(TT=fetch(TT));const{instance:NT,module:dT}=await async function(TT,wT){if("function"===typeof Response&&TT instanceof Response){if(!TT.ok)throw new Error(`failed to fetch Wasm: ${TT.status} ${TT.statusText} fetching \'${TT.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(TT,wT)}catch(NT){if(!function(TT){switch(TT){case"basic":case"cors":case"default":return!0}return!1}(TT.type)||"application/wasm"===TT.headers.get("Content-Type"))throw NT;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",NT)}const dT=await TT.arrayBuffer();return await WebAssembly.instantiate(dT,wT)}{const NT=await WebAssembly.instantiate(TT,wT);return NT instanceof WebAssembly.Instance?{instance:NT,module:TT}:NT}}(await TT,wT);return gT(NT,dT)}let ET=null,iT=null;function cT(TT){if(null!==iT)throw iT;if(null===ET)try{const{memory:NT}=eT({module:TT});ET={wasm:wT,memory:NT}}catch(NT){throw iT=function(TT,wT){return new Error(`${TT}: ${wT instanceof Error?`${wT.name}: ${wT.message}`:String(wT)}`,{cause:wT})}("instantiate",NT),iT}return ET}function KT(TT){return TT instanceof Error?TT.message:String(TT)}const jT=0,PT=1,qT=2,zT=3,sT=4;Error;function aT(TT){return`the texture module didn\'t load (${KT(TT)})`}function pT(TT){return""===TT?[]:TT.split("\\0")}const nT=self;let vT=null,JT=null,OT=jT,CT=0;function ZT(TT){const wT=performance.now();var NT,dT;(TT!==OT||wT-CT>=1e3)&&(OT=TT,CT=wT,nT.postMessage({type:"progress",stage:TT,wasmBytes:null!==(NT=null===(dT=JT)||void 0===dT?void 0:dT.buffer.byteLength)&&void 0!==NT?NT:0}))}const{FileReaderSync:IT}=self;function tT(TT){return(new IT).readAsDataURL(new Blob([TT],{type:"image/png"}))}function QT(TT,wT){nT.postMessage({type:"sheet",sheet:TT,pixels:wT},[wT.buffer])}function HT(TT){let wT;ZT(PT);try{wT=cT(TT.module)}catch(xT){return void nT.postMessage({type:"failed",reason:aT(xT),moduleLoad:!0})}JT=wT.memory,ZT(qT);const{assets:NT,layerCap:dT,warnings:yT,generator:rT}=function(TT,wT,NT,dT,yT,rT,xT){var YT;const{wasm:GT,memory:oT}=TT,{strings:VT,blocks:hT,numbers:mT,index:WT,armour:BT}=wT,FT=new GT.BT(VT,hT,mT,WT,BT,NT),RT=dT.sources.map((TT=>(null===rT||void 0===rT||rT(qT),FT.md(TT)))),ST=new Uint32Array(2*dT.sourceOfName.length);for(const[bT,gT]of dT.sourceOfName.entries())ST[2*bT]=bT,ST[2*bT+1]=RT[gT];FT.Wm(dT.names,ST),null===rT||void 0===rT||rT(zT),FT.xm(yT,null!==(YT=null===xT||void 0===xT?void 0:xT.layers)&&void 0!==YT?YT:0),null===rT||void 0===rT||rT(sT);const AT={};for(const[bT,gT]of pT(FT.hm()).entries())null===rT||void 0===rT||rT(sT),AT[gT]=FT.Ym(bT);const DT={},MT=FT.td(),uT=new Map;for(const[bT,gT]of pT(FT.sy()).entries()){const TT=MT[bT];uT.has(TT)||(null===rT||void 0===rT||rT(sT),uT.set(TT,FT.Ym(TT))),DT[gT]=uT.get(TT)}FT.Lo();const fT=Array.from(FT.To()),kT=[],XT=[],UT=(TT,wT)=>new Uint8ClampedArray(oT.buffer,TT,wT).slice();if(xT){for(let TT=0;TT<fT.length;TT++)null===rT||void 0===rT||rT(sT),FT.Do(TT),FT.So(),kT.push(xT.dataUrl(new Uint8Array(oT.buffer,FT.oh(),FT.Fm()))),xT.onSheet(TT,UT(FT.do(),FT.Bm()));FT.UV()}const lT=FT.th();for(let bT=lT;bT<lT+FT.xx();bT++)null===rT||void 0===rT||rT(sT),kT.push(FT.Ym(bT)),XT.push(UT(FT.om(bT),FT.Gm(bT)));return{assets:{rotatedBlockTextures:AT,animatedBlockTextures:DT,blockAtlasArr:kT,blockAtlasPixels:XT,armourAtlas:FT.Ym(FT.Or()),imagesPerAtlas:fT,blockAtlasWidth:FT.EG()},layerCap:FT.Vm()?yT:0,warnings:FT.warnings(),generator:FT}}(wT,TT.inputs,TT.isDefaultPack,{sources:TT.sources,names:TT.names,sourceOfName:TT.sourceOfName},TT.maxLayerWidth,ZT,TT.sheetLayers>0?{layers:TT.sheetLayers,onSheet:QT,dataUrl:tT}:void 0);vT=rT,nT.postMessage({type:"required",assets:NT,layerCap:dT,warnings:yT},NT.blockAtlasPixels.map((TT=>TT.buffer)))}self.onmessageerror=()=>{nT.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=TT=>{let{data:wT}=TT;try{"required"===wT.type?HT(wT):function(){if(!vT)throw new Error("No required assets to follow");const{colours:TT,warnings:wT}=function(TT){return TT.io(),{colours:{blocks:TT.sx(),counts:TT.tx(),values:TT.BG()},warnings:TT.warnings()}}(vT);nT.postMessage({type:"optional",...TT,warnings:wT},[TT.counts.buffer,TT.values.buffer])}()}catch(NT){const TT=KT(NT),wT=NT instanceof WebAssembly.RuntimeError?`wasm trapped (${TT})`:TT;nT.postMessage({type:"failed",reason:wT,stack:NT instanceof Error?NT.stack:void 0})}}})();', "Worker", void 0, NT.p + "generation.worker.d960c746.worker.js")
    }
    var GT = NT(3213),
      oT = NT(39557),
      VT = NT(9040);
    let hT = null;

    function mT() {
      return hT ??= (async () => (0, oT.d)((() => (0, GT.I)(new URL(new URL(new NT.U(NT(39563)).href, globalThis.location?.href).href), (0, VT.b)("bloxd_wasm_textures", "optional")))))().catch((TT => {
        throw function(TT, wT) {
          return new Error(`${TT}: ${wT instanceof Error?`${wT.name}: ${wT.message}`:String(wT)}`, {
            cause: wT
          })
        }((0, GT.O)(TT), TT)
      })), hT
    }
    var WT = NT(3207),
      BT = (NT(37134), NT(5776), NT(5774));
    NT(2279), NT(39539), NT(39548);
    NT(991);

    function FT() {
      return "undefined" === typeof WebAssembly
    }
    var RT = NT(5785),
      ST = NT(5783),
      AT = NT(5746);

    function DT(TT) {
      return "" === TT ? [] : TT.split("\0")
    }

    function MT(TT) {
      if ("" !== TT)
        for (const wT of TT.split("\n")) console.error(wT)
    }

    function uT(TT, wT) {
      return async function(TT, wT) {
        const NT = Object.keys(TT),
          dT = [],
          yT = new Map,
          rT = new Uint32Array(NT.length);
        for (const [xT, YT] of NT.entries()) {
          const {
            url: wT
          } = TT[YT];
          yT.has(wT) || (yT.set(wT, dT.length), dT.push(wT)), rT[xT] = yT.get(wT)
        }
        return {
          sources: await wT(dT),
          names: NT.join("\0"),
          sourceOfName: rT
        }
      }(TT, (async TT => {
        const NT = await async function(TT, wT) {
          const NT = new AbortController,
            dT = () => {
              NT.abort()
            };
          wT.addEventListener("abort", dT);
          try {
            const wT = await Promise.all(TT.map((async TT => {
              try {
                const wT = await fetch(TT, {
                  signal: NT.signal
                });
                if (!wT.ok) throw new Error(`HTTP ${wT.status}`);
                return [TT, await wT.blob()]
              } catch (wT) {
                throw NT.abort(), new RT.u(RT.q.Fetch, `fetching ${TT} failed: ${(0,ST.e)(wT)}`)
              }
            })));
            return new Map(wT)
          } finally {
            wT.removeEventListener("abort", dT)
          }
        }(TT.filter((TT => !TT.startsWith("data:"))), wT);
        return Promise.all(TT.map((TT => {
          var wT;
          return (0, AT.g)(null !== (wT = NT.get(TT)) && void 0 !== wT ? wT : TT)
        })))
      }))
    }

    function fT(TT, wT) {
      const NT = RT.u.from(TT, wT ? RT.q.Optional : RT.q.Error);
      return NT.code !== RT.q.Fetch && NT.code !== RT.q.Error && (0, BT.i)(NT.message), NT
    }

    function kT(TT) {
      return TT.message ? new Error(`the texture worker failed: ${TT.message}`) : new RT.u(RT.q.Load, "the texture worker failed to start")
    }
    class XT {
      constructor(TT) {
        this.worker = TT, this.failure = void 0, this.abandonStep = null, TT.addEventListener("error", (TT => {
          TT.preventDefault(), this.failure ??= kT(TT)
        }))
      }
      static async generateRequired(TT, wT, NT, rT) {
        let xT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RT.e,
          GT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const oT = function() {
          if (FT()) return "this browser has no WebAssembly";
          const TT = (0, WT.s)();
          return "compile" === TT || "instantiate" === TT ? `the core wasm didn't load here (${(0,WT.h)()})` : null
        }();
        if (null !== oT) throw fT(new RT.u(RT.q.Load, oT), !1);
        let VT;
        const hT = new AbortController;
        try {
          VT = new XT(function() {
            try {
              return new YT
            } catch (TT) {
              throw new RT.u(RT.q.Load, `the texture worker failed to start: ${(0,ST.e)(TT)}`)
            }
          }());
          const oT = mT().catch((TT => {
              throw new RT.u(RT.q.Load, function(TT) {
                return `the texture module didn't load (${(0,ST.e)(TT)})`
              }(TT))
            })),
            WT = (async () => {
              const rT = function(TT, wT, NT) {
                const dT = [],
                  yT = new Map,
                  rT = TT => {
                    let wT = yT.get(TT);
                    return void 0 === wT && (wT = dT.length, dT.push(TT), yT.set(TT, wT)), wT
                  },
                  xT = [],
                  YT = [],
                  GT = new Map,
                  oT = (TT, wT) => {
                    const NT = "object" === typeof TT && null !== TT && "animTextures" in TT ? TT.animTextures : void 0;
                    if (!Array.isArray(NT) || !NT.every((TT => "string" === typeof TT))) throw new Error(`Block ${wT} has textureInfo the encoding doesn't cover`);
                    xT.push(NT.length, ...NT.map(rT))
                  };
                let VT = 0;
                for (const WT in TT) {
                  const wT = TT[WT];
                  xT.push(rT(WT));
                  const NT = (wT.transTex ? 1 : 0) | (wT.Rm ? 2 : 0) | (wT.particlesIgnoreBlack ? 4 : 0),
                    dT = "string" === typeof wT.itemTexture ? rT(wT.itemTexture) : 4294967295,
                    yT = `${NT},${dT}`,
                    hT = wT.textureInfo,
                    mT = GT.get(hT);
                  if ((null === mT || void 0 === mT ? void 0 : mT.fields) !== yT)
                    if (GT.set(hT, {
                        entry: VT++,
                        fields: yT
                      }), xT.push(1, NT, dT), "string" === typeof hT) xT.push(1, rT(hT));
                    else if (Array.isArray(hT)) {
                    xT.push(3, hT.length);
                    for (const TT of hT) "string" === typeof TT ? xT.push(0, rT(TT)) : "number" === typeof TT ? (xT.push(2, YT.length), YT.push(TT)) : (xT.push(1), oT(TT, WT))
                  } else hT ? (xT.push(2), oT(hT, WT)) : xT.push(0);
                  else xT.push(0, mT.entry), VT++
                }
                const hT = [];
                for (const WT in wT) hT.push(rT(WT), wT[WT]);
                const mT = new Uint32Array(NT.map(rT));
                return {
                  strings: dT.join("\0"),
                  blocks: new Uint32Array(xT),
                  numbers: new Float64Array(YT),
                  index: new Uint32Array(hT),
                  armour: mT
                }
              }(TT, wT, dT.e.map(yT.f));
              return {
                inputs: rT,
                sources: await uT(NT, hT.signal)
              }
            })(),
            [BT, {
              inputs: FT,
              sources: AT
            }] = await Promise.all([oT, WT]),
            DT = [FT.blocks.buffer, FT.numbers.buffer, FT.index.buffer, FT.armour.buffer, AT.sourceOfName.buffer];
          for (const TT of AT.sources) DT.push(TT.buffer);
          const fT = [],
            {
              assets: kT,
              layerCap: UT,
              warnings: lT
            } = await VT.request({
              type: "required",
              module: BT,
              inputs: FT,
              isDefaultPack: rT,
              maxLayerWidth: xT,
              sheetLayers: GT,
              ...AT
            }, DT, ((TT, wT) => {
              fT[TT] = wT
            }));
          return GT > 0 && (kT.blockAtlasPixels = function(TT, wT) {
            const NT = [];
            for (let dT = 0; dT < wT; dT++) {
              const yT = TT[dT];
              if (void 0 === yT) throw new Error(`the texture worker's sheet ${dT} of ${wT} didn't arrive`);
              NT.push(yT)
            }
            return NT
          }(fT, kT.imagesPerAtlas.length)), MT(lT), {
            assets: kT,
            layerCap: UT,
            worker: VT
          }
        } catch (AT) {
          var BT;
          throw hT.abort(), null === (BT = VT) || void 0 === BT || BT.terminate(), fT(AT, !1)
        }
      }
      async generateOptional() {
        let TT;
        try {
          TT = await this.request({
            type: "optional"
          }, [])
        } catch (wT) {
          throw fT(wT, !0)
        } finally {
          this.terminate()
        }
        return MT(TT.warnings),
          function(TT) {
            let {
              blocks: wT,
              counts: NT,
              values: dT
            } = TT;
            const yT = {};
            let rT = 0;
            for (const [xT, YT] of DT(wT).entries()) {
              const TT = [];
              for (let wT = 0; wT < NT[xT]; wT++, rT += 3) TT.push([dT[rT], dT[rT + 1], dT[rT + 2]]);
              yT[YT] = TT
            }
            return yT
          }(TT)
      }
      terminate() {
        var TT;
        this.worker.terminate(), null === (TT = this.abandonStep) || void 0 === TT || TT.call(this)
      }
      request(TT, wT, NT) {
        return new Promise(((dT, yT) => {
          if (void 0 !== this.failure) return void yT(this.failure);
          let rT = RT.y.None,
            xT = 0,
            YT = null;
          const GT = () => {
            var TT;
            null === (TT = YT) || void 0 === TT || TT.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            GT(), yT(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = wT => {
            let {
              data: oT
            } = wT;
            var VT;
            if ("progress" === oT.type) return rT = oT.stage, xT = oT.wasmBytes, void(null === (VT = YT) || void 0 === VT || VT.restart(rT === RT.y.Generating ? RT.i : RT.m));
            "sheet" === oT.type && NT ? NT(oT.sheet, oT.pixels) : (GT(), "failed" === oT.type ? yT(oT.moduleLoad ? new RT.u(RT.q.Load, oT.reason) : function(TT, wT) {
              let {
                reason: NT,
                stack: dT
              } = TT;
              const yT = new Error(UT(NT, wT));
              void 0 !== dT && (yT.stack = dT);
              return yT
            }(oT, xT)) : oT.type !== TT.type ? yT(new Error(`the texture worker answered ${oT.type} to ${TT.type}`)) : dT(oT))
          }, this.worker.onerror = TT => {
            GT(), yT(kT(TT))
          }, this.worker.onmessageerror = () => {
            GT(), yT(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(TT, wT), YT = (0, RT.C)((() => {
              GT();
              const wT = new RT.u("required" === TT.type ? `${RT.q.Stalled}${rT}` : RT.q.Optional, UT("the texture worker stopped responding", xT));
              yT(wT)
            }))
          } catch (oT) {
            GT(), yT(oT)
          }
        }))
      }
    }

    function UT(TT, wT) {
      return wT > 0 ? `${TT}, its module's memory ${Math.round(wT/2**20)} MiB` : TT
    }
  },
  39539: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT,
      h: () => yT,
      i: () => rT
    });
    const dT = 1024,
      yT = 1024 * dT;

    function rT(TT) {
      return (TT / yT).toFixed(1)
    }
  },
  39548: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      c: () => rT,
      f: () => oT
    });
    var dT = NT(13);
    const yT = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function rT(TT) {
      if (TT instanceof WebAssembly.RuntimeError) return !0;
      const wT = TT instanceof Error ? TT.stack : void 0;
      return "string" === typeof wT && yT.test(wT)
    }
    const xT = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function YT(TT) {
      var wT;
      let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(TT instanceof Error) || !xT.test(TT.message)) return {};
      if (!("detached" in NT)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, dT.S)(null === (wT = (0, dT.I)(NT, "detached")) || void 0 === wT ? void 0 : wT.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const GT = 500;

    function oT(TT) {
      let wT = "[object Object]";
      try {
        wT = String(TT)
      } catch {}
      if ("[object Object]" !== wT) return wT;
      try {
        var NT, dT;
        return null !== (NT = null === (dT = JSON.stringify(TT)) || void 0 === dT ? void 0 : dT.slice(0, GT)) && void 0 !== NT ? NT : wT
      } catch {
        return wT
      }
    }
  },
  39531: TT => {
    TT.exports = function(TT, wT, NT, dT) {
      var yT = self || window;
      try {
        try {
          var rT;
          try {
            rT = new yT.Blob([TT])
          } catch (oT) {
            (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
          }
          var xT = yT.URL || yT.webkitURL,
            YT = xT.createObjectURL(rT),
            GT = new yT[wT](YT, NT);
          return xT.revokeObjectURL(YT), GT
        } catch (oT) {
          return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
        }
      } catch (oT) {
        if (!dT) throw Error("Inline worker is not supported");
        return new yT[wT](dT, NT)
      }
    }
  },
  39563: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bloxd_wasm_textures_bg.110d5606734d8261f6d4.wasm"
  },
  39557: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT,
      g: () => oT,
      i: () => VT,
      k: () => rT
    });
    var dT = NT(3226);
    let yT = null;

    function rT() {
      if (null === yT) {
        const TT = (0, dT.f)((TT => {
          TT()
        }));
        yT = {
          core: TT,
          optional: TT
        }
      }
    }

    function xT(TT) {
      return (0, dT.f)((wT => {
        const NT = () => {
          wT()
        };
        (0, dT.n)(TT, NT, NT)
      }))
    }

    function YT(TT, wT) {
      return (0, dT.f)(((NT, yT) => {
        const rT = () => {
          let TT;
          try {
            TT = wT()
          } catch (rT) {
            return void yT(rT)
          }(0, dT.n)(TT, NT, yT)
        };
        (0, dT.n)(TT, rT, rT)
      }))
    }

    function GT(TT) {
      if (null === yT) return TT();
      const wT = YT(yT.core, TT);
      return yT.core = xT(wT), wT
    }

    function oT(TT) {
      if (null === yT) return TT();
      const wT = yT.optional,
        NT = YT((0, dT.f)((TT => {
          const NT = () => {
              TT()
            },
            rT = () => {
              (0, dT.n)((0, dT.f)((TT => {
                const wT = () => {
                  const NT = yT?.core;
                  if (void 0 === NT) return void TT();
                  const rT = () => {
                    yT?.core === NT ? TT() : wT()
                  };
                  (0, dT.n)(NT, rT, rT)
                };
                wT()
              })), NT, NT)
            };
          (0, dT.n)(wT, rT, rT)
        })), TT);
      return yT.optional = xT(NT), NT
    }

    function VT() {
      return null !== yT
    }
  },
  9040: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(3213);
    const yT = {
      bloxd_wasm: () => "e1e324b0046174d92ac81eadc3f7fa21084e8f605feb846766350a1147ae6991",
      bloxd_wasm_client: () => "c3adba44815cd7375b3e8c1b769a15c8ff5187029a3359562847051dfcfda816",
      bloxd_wasm_workers: () => "f349a19b92be1b5ce527a6ad526b98345db6c3dea6e28bddc9f4d64bf69634dd",
      bloxd_wasm_models: () => "31b6a4e0e5290d7371be3e546dcb2d6dd7cbe34da8a39a1a5ba1003345c501c0",
      bloxd_wasm_webgpu: () => "052bced11ac425cf5e49c8c46dbd2a75b00c9244c4f572cc66fd3bc73f15b8bf",
      bloxd_wasm_webgl: () => "0b5d18fd4315d10391e2aa95caf0d74d70cb518b4a1131df9c4895bc60dc97f8",
      bloxd_wasm_webgl1: () => "c9adb5b218e9303fa71328f7ad1466c671871b4481c6ec715cd727aa721bba62",
      bloxd_wasm_replay: () => "5d744fd7043464cfcd7cb0ae3e964464094c1bd22c632b2bccf0498cc8824260",
      bloxd_wasm_recorder: () => "72a9f9814f04a9814720d3bead967caaffc607b7a903af3542c44adad31364db",
      bloxd_wasm_anim: () => "a76decae7c233ff3952c7722a3bc144b05e4b93cf2ab77ddf55c181ae4290ef0",
      bloxd_wasm_textures: () => "feba85286ed92c1779d1cceceaa0f20b75597ce60f2dcee86bb2935552f83da8",
      bloxd_wasm_shader_pack: () => "dac1759497902cec2aace25a4586adf134bf81e5f53481ff83055923c64b7d9f"
    };
    var rT = NT(7086);

    function xT(TT, wT) {
      const NT = Object.prototype.hasOwnProperty.call(yT, TT) ? yT[TT]() : void 0;
      if (void 0 !== NT) return {
        sha256: NT,
        onMismatch: () => {
          (0, rT.p)(TT, wT)
        },
        onReloaded: () => {
          (0, rT.p)(TT, "reload")
        }
      };
      throw new dT.k(`${TT} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);