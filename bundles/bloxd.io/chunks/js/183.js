export const id = 183;
export const ids = [183, 278];
export const modules = {
  38157: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      CAPPED_COUNTS_VISIT_CAP: () => UD,
      reportCappedWasmFailure: () => uD,
      reportUncappedWasmFailure: () => dD,
      reportWasmCrash: () => sD,
      reportWasmFailure: () => xD
    });
    var kD = FD(2522);

    function sD(DD) {
      (0, kD.reportClientError)("wasm_load", DD.message, DD.code)
    }
    const UD = kD.MAX_ERRORS_PER_VISIT - 4;

    function xD(DD, JD, FD, sD) {
      (0, kD.reportClientError)(DD, JD, FD, !1, kD.MAX_ERRORS_PER_VISIT, {
        context: sD
      })
    }

    function dD(DD, JD, FD, sD) {
      (0, kD.reportClientError)(DD, JD, FD, !1, 1 / 0, {
        context: sD
      })
    }

    function uD(DD, JD, FD, sD) {
      (0, kD.reportClientError)(DD, JD, FD, !1, UD, {
        context: sD
      })
    }
  },
  41140: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      WasmTextureWorker: () => ID
    });
    var kD = FD(715),
      sD = FD(5952),
      UD = FD(41146),
      xD = FD.n(UD);

    function dD() {
      return xD()('(()=>{var DD={d:(JD,FD)=>{for(var kD in FD)DD.o(FD,kD)&&!DD.o(JD,kD)&&Object.defineProperty(JD,kD,{enumerable:!0,get:FD[kD]})},o:(DD,JD)=>Object.prototype.hasOwnProperty.call(DD,JD),r:DD=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(DD,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(DD,"__esModule",{value:!0})}},JD={};DD.r(JD),DD.d(JD,{FD:()=>FD,ID:()=>kD,default:()=>TD,initSync:()=>bD,HD:()=>sD});class FD{__destroy_into_raw(){const DD=this.__wbg_ptr;return this.__wbg_ptr=0,xD.unregister(this),DD}free(){const DD=this.__destroy_into_raw();CD.hgDv(DD,0)}us(DD){const JD=function(DD,JD){const FD=JD(1*DD.length,1)>>>0;return yD().set(DD,FD/1),ZD=DD.length,FD}(DD,CD.Z5um),FD=ZD;return CD.TzD1(this.__wbg_ptr,JD,FD)>>>0}fs(){const DD=CD.qyVg(this.__wbg_ptr);var JD=dD(DD[0],DD[1]).slice();return CD.kCM3(DD[0],4*DD[1],4),JD}ns(){let DD,JD;try{const FD=CD.TRGm(this.__wbg_ptr);return DD=FD[0],JD=FD[1],zD(FD[0],FD[1])}finally{CD.kCM3(DD,JD,1)}}As(){return CD.DOGv(this.__wbg_ptr)>>>0}sx(){return CD.idWE(this.__wbg_ptr)>>>0}tx(){let DD,JD;try{const FD=CD.ndIW(this.__wbg_ptr);return DD=FD[0],JD=FD[1],zD(FD[0],FD[1])}finally{CD.kCM3(DD,JD,1)}}td(){const DD=CD.HRGv(this.__wbg_ptr);var JD=dD(DD[0],DD[1]).slice();return CD.kCM3(DD[0],4*DD[1],4),JD}md(){const DD=CD.nCUA(this.__wbg_ptr);var JD,FD,kD=(JD=DD[0],FD=DD[1],JD>>>=0,pD().subarray(JD/8,JD/8+FD)).slice();return CD.kCM3(DD[0],8*DD[1],8),kD}Nu(){return CD.aCSR(this.__wbg_ptr)>>>0}oj(DD){const JD=CD.EwSv(this.__wbg_ptr,DD);if(JD[1])throw LD(JD[0])}gj(){CD.Hux2(this.__wbg_ptr)}Pj(){CD.u1LQ(this.__wbg_ptr)}Hj(){const DD=CD.hLnZ(this.__wbg_ptr);if(DD[1])throw LD(DD[0])}Oj(){return CD.rN4A(this.__wbg_ptr)>>>0}vj(){const DD=CD.GAeI(this.__wbg_ptr);if(DD[1])throw LD(DD[0])}Qj(DD,JD){const FD=CD.QlK5(this.__wbg_ptr,DD,JD);if(FD[1])throw LD(FD[0])}Xj(DD){let JD,FD;try{const UD=CD.hoEj(this.__wbg_ptr,DD);var kD=UD[0],sD=UD[1];if(UD[3])throw kD=0,sD=0,LD(UD[2]);return JD=kD,FD=sD,zD(kD,sD)}finally{CD.kCM3(JD,FD,1)}}wj(DD){return CD.touH(this.__wbg_ptr,DD)>>>0}Wj(DD){return CD.dC2k(this.__wbg_ptr,DD)>>>0}ip(){const DD=CD.fQbt(this.__wbg_ptr);var JD=dD(DD[0],DD[1]).slice();return CD.kCM3(DD[0],4*DD[1],4),JD}Aj(){return 0!==CD.XD3g(this.__wbg_ptr)}constructor(DD,JD,FD,kD,sD,UD){const dD=BD(DD,CD.Z5um,CD.zGzL),uD=ZD,zD=GD(JD,CD.Z5um),jD=ZD,tD=function(DD,JD){const FD=JD(8*DD.length,8)>>>0;return pD().set(DD,FD/8),ZD=DD.length,FD}(FD,CD.Z5um),eD=ZD,yD=GD(kD,CD.Z5um),hD=ZD,rD=GD(sD,CD.Z5um),SD=ZD,fD=CD.saew(dD,uD,zD,jD,tD,eD,yD,hD,rD,SD,UD);if(fD[2])throw LD(fD[1]);return this.__wbg_ptr=fD[0],xD.register(this,this.__wbg_ptr,this),this}Dt(){let DD,JD;try{const FD=CD.TeQX(this.__wbg_ptr);return DD=FD[0],JD=FD[1],zD(FD[0],FD[1])}finally{CD.kCM3(DD,JD,1)}}Jt(DD,JD){const FD=BD(DD,CD.Z5um,CD.zGzL),kD=ZD,sD=GD(JD,CD.Z5um),UD=ZD,xD=CD.MviC(this.__wbg_ptr,FD,kD,sD,UD);if(xD[1])throw LD(xD[0])}Ft(){return CD.PVpm(this.__wbg_ptr)>>>0}kt(){return CD.lptb(this.__wbg_ptr)>>>0}lj(){return CD.F8C6(this.__wbg_ptr)>>>0}op(){return CD.b1A8(this.__wbg_ptr)>>>0}warnings(){let DD,JD;try{const FD=CD.hh4s(this.__wbg_ptr);return DD=FD[0],JD=FD[1],zD(FD[0],FD[1])}finally{CD.kCM3(DD,JD,1)}}}function kD(DD,JD){const FD=BD(DD,CD.Z5um,CD.zGzL),kD=ZD,sD=CD.GOH4(FD,kD,JD);if(sD[1])throw LD(sD[0])}function sD(){CD.ZfJg()}function UD(){return{__proto__:null,WZRa:{__proto__:null,pIKA:function(DD,JD){return function(DD){rD===hD.length&&hD.push(hD.length+1);const JD=rD;return rD=hD[JD],hD[JD]=DD,JD}(Error(zD(DD,JD)))},S6Q9:function(DD,JD){throw new Error(zD(DD,JD))},QzDL:function(DD,JD){console.error(zD(DD,JD))}}}}Symbol.dispose&&(FD.prototype[Symbol.dispose]=FD.prototype.free);const xD="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((DD=>CD.hgDv(DD,1)));function dD(DD,JD){return DD>>>=0,tD().subarray(DD/4,DD/4+JD)}let uD=null;function pD(){return null!==uD&&0!==uD.byteLength||(uD=new Float64Array(CD.memory.buffer)),uD}function zD(DD,JD){return function(DD,JD){nD+=JD,nD>=fD&&(SD=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),SD.decode(),nD=JD);return SD.decode(yD().subarray(DD,DD+JD))}(DD>>>0,JD)}let jD=null;function tD(){return null!==jD&&0!==jD.byteLength||(jD=new Uint32Array(CD.memory.buffer)),jD}let eD=null;function yD(){return null!==eD&&0!==eD.byteLength||(eD=new Uint8Array(CD.memory.buffer)),eD}let hD=new Array(1024).fill(void 0);hD.push(void 0,null,!0,!1);let rD=hD.length;function GD(DD,JD){const FD=JD(4*DD.length,4)>>>0;return tD().set(DD,FD/4),ZD=DD.length,FD}function BD(DD,JD,FD){if(void 0===FD){const FD=qD.encode(DD),kD=JD(FD.length,1)>>>0;return yD().subarray(kD,kD+FD.length).set(FD),ZD=FD.length,kD}let kD=DD.length,sD=JD(kD,1)>>>0;const UD=yD();let xD=0;for(;xD<kD;xD++){const JD=DD.charCodeAt(xD);if(JD>127)break;UD[sD+xD]=JD}if(xD!==kD){0!==xD&&(DD=DD.slice(xD)),sD=FD(sD,kD,kD=xD+3*DD.length,1)>>>0;const JD=yD().subarray(sD+xD,sD+kD);xD+=qD.encodeInto(DD,JD).written,sD=FD(sD,kD,xD,1)>>>0}return ZD=xD,sD}function LD(DD){const JD=function(DD){return hD[DD]}(DD);return function(DD){DD<1028||(hD[DD]=rD,rD=DD)}(DD),JD}let SD=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});SD.decode();const fD=2146435072;let nD=0;const qD=new TextEncoder;"encodeInto"in qD||(qD.encodeInto=function(DD,JD){const FD=qD.encode(DD);return JD.set(FD),{read:DD.length,written:FD.length}});let ID,cD,CD,ZD=0;function VD(DD,JD){return cD=DD,CD=DD.exports,ID=JD,uD=null,jD=null,eD=null,CD.ltjX(),CD}function bD(DD){if(void 0!==CD)return CD;void 0!==DD&&(Object.getPrototypeOf(DD)===Object.prototype?({module:DD}=DD):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const JD=UD();DD instanceof WebAssembly.Module||(DD=new WebAssembly.Module(DD));return VD(new WebAssembly.Instance(DD,JD),DD)}async function TD(DD){if(void 0!==CD)return CD;void 0!==DD&&(Object.getPrototypeOf(DD)===Object.prototype?({module_or_path:DD}=DD):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const JD=UD();("string"===typeof DD||"function"===typeof Request&&DD instanceof Request||"function"===typeof URL&&DD instanceof URL)&&(DD=fetch(DD));const{instance:FD,module:kD}=await async function(DD,JD){if("function"===typeof Response&&DD instanceof Response){if(!DD.ok)throw new Error(`failed to fetch Wasm: ${DD.status} ${DD.statusText} fetching \'${DD.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(DD,JD)}catch(FD){if(!function(DD){switch(DD){case"basic":case"cors":case"default":return!0}return!1}(DD.type)||"application/wasm"===DD.headers.get("Content-Type"))throw FD;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",FD)}const kD=await DD.arrayBuffer();return await WebAssembly.instantiate(kD,JD)}{const FD=await WebAssembly.instantiate(DD,JD);return FD instanceof WebAssembly.Instance?{instance:FD,module:DD}:FD}}(await DD,JD);return VD(FD,kD)}let iD=null,mD=null;function KD(DD){if(null!==mD)throw mD;if(null===iD)try{const{memory:FD}=bD({module:DD});iD={wasm:JD,memory:FD}}catch(FD){throw mD=function(DD,JD){return new Error(`${DD}: ${JD instanceof Error?`${JD.name}: ${JD.message}`:String(JD)}`,{cause:JD})}("instantiate",FD),mD}return iD}function ED(DD){return DD instanceof Error?DD.message:String(DD)}const YD=0,MD=1,ND=2,aD=3,RD=4;Error;function HD(DD){return`the texture module didn\'t load (${ED(DD)})`}function oD(DD){return""===DD?[]:DD.split("\\0")}const gD=self;let vD=null,PD=null,lD=YD,OD=0;function QD(DD){const JD=performance.now();var FD,kD;(DD!==lD||JD-OD>=1e3)&&(lD=DD,OD=JD,gD.postMessage({type:"progress",stage:DD,wasmBytes:null!==(FD=null===(kD=PD)||void 0===kD?void 0:kD.buffer.byteLength)&&void 0!==FD?FD:0}))}const{FileReaderSync:XD}=self;function wD(DD){return(new XD).readAsDataURL(new Blob([DD],{type:"image/png"}))}function WD(DD,JD){gD.postMessage({type:"sheet",sheet:DD,pixels:JD},[JD.buffer])}function AD(DD){let JD;QD(MD);try{JD=KD(DD.module)}catch(xD){return void gD.postMessage({type:"failed",reason:HD(xD),moduleLoad:!0})}PD=JD.memory,QD(ND);const{assets:FD,layerCap:kD,warnings:sD,generator:UD}=function(DD,JD,FD,kD,sD,UD,xD){var dD;const{wasm:uD,memory:pD}=DD,{strings:zD,blocks:jD,numbers:tD,index:eD,armour:yD}=JD,hD=new uD.FD(zD,jD,tD,eD,yD,FD),rD=kD.sources.map((DD=>(null===UD||void 0===UD||UD(ND),hD.us(DD)))),GD=new Uint32Array(2*kD.sourceOfName.length);for(const[ZD,VD]of kD.sourceOfName.entries())GD[2*ZD]=ZD,GD[2*ZD+1]=rD[VD];hD.Jt(kD.names,GD),null===UD||void 0===UD||UD(aD),hD.Qj(sD,null!==(dD=null===xD||void 0===xD?void 0:xD.layers)&&void 0!==dD?dD:0),null===UD||void 0===UD||UD(RD);const BD={};for(const[ZD,VD]of oD(hD.Dt()).entries())null===UD||void 0===UD||UD(RD),BD[VD]=hD.Xj(ZD);const LD={},SD=hD.fs(),fD=new Map;for(const[ZD,VD]of oD(hD.ns()).entries()){const DD=SD[ZD];fD.has(DD)||(null===UD||void 0===UD||UD(RD),fD.set(DD,hD.Xj(DD))),LD[VD]=fD.get(DD)}hD.gj();const nD=Array.from(hD.ip()),qD=[],ID=[],cD=(DD,JD)=>new Uint8ClampedArray(pD.buffer,DD,JD).slice();if(xD){for(let DD=0;DD<nD.length;DD++)null===UD||void 0===UD||UD(RD),hD.oj(DD),hD.Hj(),qD.push(xD.dataUrl(new Uint8Array(pD.buffer,hD.lj(),hD.kt()))),xD.onSheet(DD,cD(hD.op(),hD.Ft()));hD.Pj()}const CD=hD.Oj();for(let ZD=CD;ZD<CD+hD.sx();ZD++)null===UD||void 0===UD||UD(RD),qD.push(hD.Xj(ZD)),ID.push(cD(hD.Wj(ZD),hD.wj(ZD)));return{assets:{rotatedBlockTextures:BD,animatedBlockTextures:LD,blockAtlasArr:qD,blockAtlasPixels:ID,armourAtlas:hD.Xj(hD.As()),imagesPerAtlas:nD,blockAtlasWidth:hD.Nu()},layerCap:hD.Aj()?sD:0,warnings:hD.warnings(),generator:hD}}(JD,DD.inputs,DD.isDefaultPack,{sources:DD.sources,names:DD.names,sourceOfName:DD.sourceOfName},DD.maxLayerWidth,QD,DD.sheetLayers>0?{layers:DD.sheetLayers,onSheet:WD,dataUrl:wD}:void 0);vD=UD,gD.postMessage({type:"required",assets:FD,layerCap:kD,warnings:sD},FD.blockAtlasPixels.map((DD=>DD.buffer)))}self.onmessageerror=()=>{gD.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=DD=>{let{data:JD}=DD;try{"required"===JD.type?AD(JD):function(){if(!vD)throw new Error("No required assets to follow");const{colours:DD,warnings:JD}=function(DD){return DD.vj(),{colours:{blocks:DD.tx(),counts:DD.td(),values:DD.md()},warnings:DD.warnings()}}(vD);gD.postMessage({type:"optional",...DD,warnings:JD},[DD.counts.buffer,DD.values.buffer])}()}catch(FD){const DD=ED(FD),JD=FD instanceof WebAssembly.RuntimeError?`wasm trapped (${DD})`:DD;gD.postMessage({type:"failed",reason:JD,stack:FD instanceof Error?FD.stack:void 0})}}})();', "Worker", void 0, FD.p + "generation.worker.7142a2e6.worker.js")
    }
    var uD = FD(3297),
      pD = FD(41165),
      zD = FD(9484);
    let jD = null;

    function tD() {
      return jD ??= (async () => (0, pD.d)((() => (0, uD.v)(new URL(new URL(new FD.U(FD(41174)).href, globalThis.location?.href).href), (0, zD.c)("bloxd_wasm_textures", "optional")))))().catch((DD => {
        throw function(DD, JD) {
          return new Error(`${DD}: ${JD instanceof Error?`${JD.name}: ${JD.message}`:String(JD)}`, {
            cause: JD
          })
        }((0, uD.C)(DD), DD)
      })), jD
    }
    var eD = FD(3289),
      yD = (FD(38157), FD(5986), FD(5982));
    FD(2522), FD(41153), FD(41158);
    FD(977);

    function hD() {
      return "undefined" === typeof WebAssembly
    }
    var rD = FD(5997),
      GD = FD(5989),
      BD = FD(5957);

    function LD(DD) {
      return "" === DD ? [] : DD.split("\0")
    }

    function SD(DD) {
      if ("" !== DD)
        for (const JD of DD.split("\n")) console.error(JD)
    }

    function fD(DD, JD) {
      return async function(DD, JD) {
        const FD = Object.keys(DD),
          kD = [],
          sD = new Map,
          UD = new Uint32Array(FD.length);
        for (const [xD, dD] of FD.entries()) {
          const {
            url: JD
          } = DD[dD];
          sD.has(JD) || (sD.set(JD, kD.length), kD.push(JD)), UD[xD] = sD.get(JD)
        }
        return {
          sources: await JD(kD),
          names: FD.join("\0"),
          sourceOfName: UD
        }
      }(DD, (async DD => {
        const FD = await async function(DD, JD) {
          const FD = new AbortController,
            kD = () => {
              FD.abort()
            };
          JD.addEventListener("abort", kD);
          try {
            const JD = await Promise.all(DD.map((async DD => {
              try {
                const JD = await fetch(DD, {
                  signal: FD.signal
                });
                if (!JD.ok) throw new Error(`HTTP ${JD.status}`);
                return [DD, await JD.blob()]
              } catch (JD) {
                throw FD.abort(), new rD.n(rD.l.Fetch, `fetching ${DD} failed: ${(0,GD.d)(JD)}`)
              }
            })));
            return new Map(JD)
          } finally {
            JD.removeEventListener("abort", kD)
          }
        }(DD.filter((DD => !DD.startsWith("data:"))), JD);
        return Promise.all(DD.map((DD => {
          var JD;
          return (0, BD.c)(null !== (JD = FD.get(DD)) && void 0 !== JD ? JD : DD)
        })))
      }))
    }

    function nD(DD, JD) {
      const FD = rD.n.from(DD, JD ? rD.l.Optional : rD.l.Error);
      return FD.code !== rD.l.Fetch && FD.code !== rD.l.Error && (0, yD.h)(FD.message), FD
    }

    function qD(DD) {
      return DD.message ? new Error(`the texture worker failed: ${DD.message}`) : new rD.n(rD.l.Load, "the texture worker failed to start")
    }
    class ID {
      constructor(DD) {
        this.worker = DD, this.failure = void 0, this.abandonStep = null, DD.addEventListener("error", (DD => {
          DD.preventDefault(), this.failure ??= qD(DD)
        }))
      }
      static async generateRequired(DD, JD, FD, UD) {
        let xD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rD.e,
          uD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const pD = function() {
          if (hD()) return "this browser has no WebAssembly";
          const DD = (0, eD.q)();
          return "compile" === DD || "instantiate" === DD ? `the core wasm didn't load here (${(0,eD.i)()})` : null
        }();
        if (null !== pD) throw nD(new rD.n(rD.l.Load, pD), !1);
        let zD;
        const jD = new AbortController;
        try {
          zD = new ID(function() {
            try {
              return new dD
            } catch (DD) {
              throw new rD.n(rD.l.Load, `the texture worker failed to start: ${(0,GD.d)(DD)}`)
            }
          }());
          const pD = tD().catch((DD => {
              throw new rD.n(rD.l.Load, function(DD) {
                return `the texture module didn't load (${(0,GD.d)(DD)})`
              }(DD))
            })),
            eD = (async () => {
              const UD = function(DD, JD, FD) {
                const kD = [],
                  sD = new Map,
                  UD = DD => {
                    let JD = sD.get(DD);
                    return void 0 === JD && (JD = kD.length, kD.push(DD), sD.set(DD, JD)), JD
                  },
                  xD = [],
                  dD = [],
                  uD = new Map,
                  pD = (DD, JD) => {
                    const FD = "object" === typeof DD && null !== DD && "animTextures" in DD ? DD.animTextures : void 0;
                    if (!Array.isArray(FD) || !FD.every((DD => "string" === typeof DD))) throw new Error(`Block ${JD} has textureInfo the encoding doesn't cover`);
                    xD.push(FD.length, ...FD.map(UD))
                  };
                let zD = 0;
                for (const eD in DD) {
                  const JD = DD[eD];
                  xD.push(UD(eD));
                  const FD = (JD.transTex ? 1 : 0) | (JD.st ? 2 : 0) | (JD.particlesIgnoreBlack ? 4 : 0),
                    kD = "string" === typeof JD.itemTexture ? UD(JD.itemTexture) : 4294967295,
                    sD = `${FD},${kD}`,
                    jD = JD.textureInfo,
                    tD = uD.get(jD);
                  if ((null === tD || void 0 === tD ? void 0 : tD.fields) !== sD)
                    if (uD.set(jD, {
                        entry: zD++,
                        fields: sD
                      }), xD.push(1, FD, kD), "string" === typeof jD) xD.push(1, UD(jD));
                    else if (Array.isArray(jD)) {
                    xD.push(3, jD.length);
                    for (const DD of jD) "string" === typeof DD ? xD.push(0, UD(DD)) : "number" === typeof DD ? (xD.push(2, dD.length), dD.push(DD)) : (xD.push(1), pD(DD, eD))
                  } else jD ? (xD.push(2), pD(jD, eD)) : xD.push(0);
                  else xD.push(0, tD.entry), zD++
                }
                const jD = [];
                for (const eD in JD) jD.push(UD(eD), JD[eD]);
                const tD = new Uint32Array(FD.map(UD));
                return {
                  strings: kD.join("\0"),
                  blocks: new Uint32Array(xD),
                  numbers: new Float64Array(dD),
                  index: new Uint32Array(jD),
                  armour: tD
                }
              }(DD, JD, kD.d.map(sD.h));
              return {
                inputs: UD,
                sources: await fD(FD, jD.signal)
              }
            })(),
            [yD, {
              inputs: hD,
              sources: BD
            }] = await Promise.all([pD, eD]),
            LD = [hD.blocks.buffer, hD.numbers.buffer, hD.index.buffer, hD.armour.buffer, BD.sourceOfName.buffer];
          for (const DD of BD.sources) LD.push(DD.buffer);
          const nD = [],
            {
              assets: qD,
              layerCap: cD,
              warnings: CD
            } = await zD.request({
              type: "required",
              module: yD,
              inputs: hD,
              isDefaultPack: UD,
              maxLayerWidth: xD,
              sheetLayers: uD,
              ...BD
            }, LD, ((DD, JD) => {
              nD[DD] = JD
            }));
          return uD > 0 && (qD.blockAtlasPixels = function(DD, JD) {
            const FD = [];
            for (let kD = 0; kD < JD; kD++) {
              const sD = DD[kD];
              if (void 0 === sD) throw new Error(`the texture worker's sheet ${kD} of ${JD} didn't arrive`);
              FD.push(sD)
            }
            return FD
          }(nD, qD.imagesPerAtlas.length)), SD(CD), {
            assets: qD,
            layerCap: cD,
            worker: zD
          }
        } catch (BD) {
          var yD;
          throw jD.abort(), null === (yD = zD) || void 0 === yD || yD.terminate(), nD(BD, !1)
        }
      }
      async generateOptional() {
        let DD;
        try {
          DD = await this.request({
            type: "optional"
          }, [])
        } catch (JD) {
          throw nD(JD, !0)
        } finally {
          this.terminate()
        }
        return SD(DD.warnings),
          function(DD) {
            let {
              blocks: JD,
              counts: FD,
              values: kD
            } = DD;
            const sD = {};
            let UD = 0;
            for (const [xD, dD] of LD(JD).entries()) {
              const DD = [];
              for (let JD = 0; JD < FD[xD]; JD++, UD += 3) DD.push([kD[UD], kD[UD + 1], kD[UD + 2]]);
              sD[dD] = DD
            }
            return sD
          }(DD)
      }
      terminate() {
        var DD;
        this.worker.terminate(), null === (DD = this.abandonStep) || void 0 === DD || DD.call(this)
      }
      request(DD, JD, FD) {
        return new Promise(((kD, sD) => {
          if (void 0 !== this.failure) return void sD(this.failure);
          let UD = rD.o.None,
            xD = 0,
            dD = null;
          const uD = () => {
            var DD;
            null === (DD = dD) || void 0 === DD || DD.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            uD(), sD(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = JD => {
            let {
              data: pD
            } = JD;
            var zD;
            if ("progress" === pD.type) return UD = pD.stage, xD = pD.wasmBytes, void(null === (zD = dD) || void 0 === zD || zD.restart(UD === rD.o.Generating ? rD.h : rD.k));
            "sheet" === pD.type && FD ? FD(pD.sheet, pD.pixels) : (uD(), "failed" === pD.type ? sD(pD.moduleLoad ? new rD.n(rD.l.Load, pD.reason) : function(DD, JD) {
              let {
                reason: FD,
                stack: kD
              } = DD;
              const sD = new Error(cD(FD, JD));
              void 0 !== kD && (sD.stack = kD);
              return sD
            }(pD, xD)) : pD.type !== DD.type ? sD(new Error(`the texture worker answered ${pD.type} to ${DD.type}`)) : kD(pD))
          }, this.worker.onerror = DD => {
            uD(), sD(qD(DD))
          }, this.worker.onmessageerror = () => {
            uD(), sD(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(DD, JD), dD = (0, rD.p)((() => {
              uD();
              const JD = new rD.n("required" === DD.type ? `${rD.l.Stalled}${UD}` : rD.l.Optional, cD("the texture worker stopped responding", xD));
              sD(JD)
            }))
          } catch (pD) {
            uD(), sD(pD)
          }
        }))
      }
    }

    function cD(DD, JD) {
      return JD > 0 ? `${DD}, its module's memory ${Math.round(JD/2**20)} MiB` : DD
    }
  },
  41153: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      f: () => sD,
      i: () => UD
    });
    const kD = 1024,
      sD = 1024 * kD;

    function UD(DD) {
      return (DD / sD).toFixed(1)
    }
  },
  41158: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      e: () => UD,
      i: () => pD
    });
    var kD = FD(10);
    const sD = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function UD(DD) {
      if (DD instanceof WebAssembly.RuntimeError) return !0;
      const JD = DD instanceof Error ? DD.stack : void 0;
      return "string" === typeof JD && sD.test(JD)
    }
    const xD = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function dD(DD) {
      var JD;
      let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(DD instanceof Error) || !xD.test(DD.message)) return {};
      if (!("detached" in FD)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, kD.T)(null === (JD = (0, kD.M)(FD, "detached")) || void 0 === JD ? void 0 : JD.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const uD = 500;

    function pD(DD) {
      let JD = "[object Object]";
      try {
        JD = String(DD)
      } catch {}
      if ("[object Object]" !== JD) return JD;
      try {
        var FD, kD;
        return null !== (FD = null === (kD = JSON.stringify(DD)) || void 0 === kD ? void 0 : kD.slice(0, uD)) && void 0 !== FD ? FD : JD
      } catch {
        return JD
      }
    }
  },
  41146: DD => {
    DD.exports = function(DD, JD, FD, kD) {
      var sD = self || window;
      try {
        try {
          var UD;
          try {
            UD = new sD.Blob([DD])
          } catch (pD) {
            (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
          }
          var xD = sD.URL || sD.webkitURL,
            dD = xD.createObjectURL(UD),
            uD = new sD[JD](dD, FD);
          return xD.revokeObjectURL(dD), uD
        } catch (pD) {
          return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
        }
      } catch (pD) {
        if (!kD) throw Error("Inline worker is not supported");
        return new sD[JD](kD, FD)
      }
    }
  },
  41174: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/bloxd_wasm_textures_bg.5968b33e679882542058.wasm"
  },
  41165: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      h: () => pD,
      k: () => zD,
      o: () => UD
    });
    var kD = FD(3313);
    let sD = null;

    function UD() {
      if (null === sD) {
        const DD = (0, kD.i)((DD => {
          DD()
        }));
        sD = {
          core: DD,
          optional: DD
        }
      }
    }

    function xD(DD) {
      return (0, kD.i)((JD => {
        const FD = () => {
          JD()
        };
        (0, kD.w)(DD, FD, FD)
      }))
    }

    function dD(DD, JD) {
      return (0, kD.i)(((FD, sD) => {
        const UD = () => {
          let DD;
          try {
            DD = JD()
          } catch (UD) {
            return void sD(UD)
          }(0, kD.w)(DD, FD, sD)
        };
        (0, kD.w)(DD, UD, UD)
      }))
    }

    function uD(DD) {
      if (null === sD) return DD();
      const JD = dD(sD.core, DD);
      return sD.core = xD(JD), JD
    }

    function pD(DD) {
      if (null === sD) return DD();
      const JD = sD.optional,
        FD = dD((0, kD.i)((DD => {
          const FD = () => {
              DD()
            },
            UD = () => {
              (0, kD.w)((0, kD.i)((DD => {
                const JD = () => {
                  const FD = sD?.core;
                  if (void 0 === FD) return void DD();
                  const UD = () => {
                    sD?.core === FD ? DD() : JD()
                  };
                  (0, kD.w)(FD, UD, UD)
                };
                JD()
              })), FD, FD)
            };
          (0, kD.w)(JD, UD, UD)
        })), DD);
      return sD.optional = xD(FD), FD
    }

    function zD() {
      return null !== sD
    }
  },
  9484: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(3297);
    const sD = {
      bloxd_wasm: () => "6256d55c279961d58dba74f0b325e636d586c3325f23eb6077bc32b8fbdb25db",
      bloxd_wasm_client: () => "1ce5822f2aca3f25f57df9456f15527596774ef786b0dca6143f840ab4557002",
      bloxd_wasm_workers: () => "59f4f914ac9b81934e8e472cbc20a57457ee12ec8104aaff53855b8bc9a96df2",
      bloxd_wasm_models: () => "59746aa40359cea33783217b83cd7bc25d9217a0935b9e417be037dda947196e",
      bloxd_wasm_webgpu: () => "60768b75b0fcfc3ec806c2983080f70e5abed296c6dede7ec4ba69285552eb97",
      bloxd_wasm_webgl: () => "c3a6f0b9a1f5820a70998d050bac7baa00ed60e223cd881e044868a6f2346803",
      bloxd_wasm_webgl1: () => "45b7c654747c6d4b336c54bafc422efaddcf32ca40599b9aeb6cf3178516aa28",
      bloxd_wasm_replay: () => "a40837462e34d08a9f0d144f78d34a769d8c47ee8d238f96bcbda74e9e92652e",
      bloxd_wasm_recorder: () => "a1d1ccf0f229ba28dd99873d60757c722cdeecd393d7e270ac46257def05a048",
      bloxd_wasm_anim: () => "667cc7d43000d99190898a3040d777e92126e26f0772a962997dac8357e8ba33",
      bloxd_wasm_textures: () => "7e79a38e1c1e0b747c6d30a15252988c6304c95caae6323d9e905694e7610123",
      bloxd_wasm_shader_pack: () => "761f0c090609ced0ea44a7b149bae02e943c4cfab2caf5d6522b26299eca5472"
    };
    var UD = FD(7353);

    function xD(DD, JD) {
      const FD = Object.prototype.hasOwnProperty.call(sD, DD) ? sD[DD]() : void 0;
      if (void 0 !== FD) return {
        sha256: FD,
        onMismatch: () => {
          (0, UD.n)(DD, JD)
        },
        onReloaded: () => {
          (0, UD.n)(DD, "reload")
        }
      };
      throw new kD.f(`${DD} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);