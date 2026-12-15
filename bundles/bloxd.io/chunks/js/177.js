export const id = 177;
export const ids = [177, 265];
export const modules = {
  37625: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      CAPPED_COUNTS_VISIT_CAP: () => zO,
      reportCappedWasmFailure: () => BO,
      reportUncappedWasmFailure: () => dO,
      reportWasmCrash: () => LO,
      reportWasmFailure: () => nO
    });
    var kO = EO(2195);

    function LO(OO) {
      (0, kO.reportClientError)("wasm_load", OO.message, OO.code)
    }
    const zO = kO.MAX_ERRORS_PER_VISIT - 4;

    function nO(OO, yO, EO, LO) {
      (0, kO.reportClientError)(OO, yO, EO, !1, kO.MAX_ERRORS_PER_VISIT, {
        context: LO
      })
    }

    function dO(OO, yO, EO, LO) {
      (0, kO.reportClientError)(OO, yO, EO, !1, 1 / 0, {
        context: LO
      })
    }

    function BO(OO, yO, EO, LO) {
      (0, kO.reportClientError)(OO, yO, EO, !1, zO, {
        context: LO
      })
    }
  },
  40424: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      WasmTextureWorker: () => GO
    });
    var kO = EO(687),
      LO = EO(5733),
      zO = EO(40432),
      nO = EO.n(zO);

    function dO() {
      return nO()('(()=>{var OO={d:(yO,EO)=>{for(var kO in EO)OO.o(EO,kO)&&!OO.o(yO,kO)&&Object.defineProperty(yO,kO,{enumerable:!0,get:EO[kO]})},o:(OO,yO)=>Object.prototype.hasOwnProperty.call(OO,yO),r:OO=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(OO,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(OO,"__esModule",{value:!0})}},yO={};OO.r(yO),OO.d(yO,{sy:()=>EO,BE:()=>kO,default:()=>jO,initSync:()=>mO,HE:()=>LO});class EO{__destroy_into_raw(){const OO=this.__wbg_ptr;return this.__wbg_ptr=0,nO.unregister(this),OO}free(){const OO=this.__destroy_into_raw();vO.kvD6(OO,0)}SL(OO){const yO=function(OO,yO){const EO=yO(1*OO.length,1)>>>0;return gO().set(OO,EO/1),JO=OO.length,EO}(OO,vO.GPbx),EO=JO;return vO.ldXT(this.__wbg_ptr,yO,EO)>>>0}On(){const OO=vO.XCee(this.__wbg_ptr);var yO=dO(OO[0],OO[1]).slice();return vO.bqGd(OO[0],4*OO[1],4),yO}In(){let OO,yO;try{const EO=vO.sOZs(this.__wbg_ptr);return OO=EO[0],yO=EO[1],QO(EO[0],EO[1])}finally{vO.bqGd(OO,yO,1)}}en(){return vO.FUSi(this.__wbg_ptr)>>>0}td(){return vO.I5Cu(this.__wbg_ptr)>>>0}md(){let OO,yO;try{const EO=vO.lPAn(this.__wbg_ptr);return OO=EO[0],yO=EO[1],QO(EO[0],EO[1])}finally{vO.bqGd(OO,yO,1)}}KB(){const OO=vO.HkZD(this.__wbg_ptr);var yO=dO(OO[0],OO[1]).slice();return vO.bqGd(OO[0],4*OO[1],4),yO}MB(){const OO=vO.D2s3(this.__wbg_ptr);var yO,EO,kO=(yO=OO[0],EO=OO[1],yO>>>=0,HO().subarray(yO/8,yO/8+EO)).slice();return vO.bqGd(OO[0],8*OO[1],8),kO}LH(){return vO.Wjm5(this.__wbg_ptr)>>>0}PQ(OO){const yO=vO.LJSz(this.__wbg_ptr,OO);if(yO[1])throw RO(yO[0])}th(){vO.p2jG(this.__wbg_ptr)}ah(){vO.k1Z7(this.__wbg_ptr)}XQ(){const OO=vO.kZlL(this.__wbg_ptr);if(OO[1])throw RO(OO[0])}Ph(){return vO.RhfC(this.__wbg_ptr)>>>0}oh(){const OO=vO.yPN6(this.__wbg_ptr);if(OO[1])throw RO(OO[0])}rh(OO,yO){const EO=vO.yj2l(this.__wbg_ptr,OO,yO);if(EO[1])throw RO(EO[0])}Wh(OO){let yO,EO;try{const zO=vO.xwwg(this.__wbg_ptr,OO);var kO=zO[0],LO=zO[1];if(zO[3])throw kO=0,LO=0,RO(zO[2]);return yO=kO,EO=LO,QO(kO,LO)}finally{vO.bqGd(yO,EO,1)}}Ah(OO){return vO.DEvc(this.__wbg_ptr,OO)>>>0}eh(OO){return vO.bb7R(this.__wbg_ptr,OO)>>>0}MH(){const OO=vO.x9q4(this.__wbg_ptr);var yO=dO(OO[0],OO[1]).slice();return vO.bqGd(OO[0],4*OO[1],4),yO}Sh(){return 0!==vO.UbQn(this.__wbg_ptr)}constructor(OO,yO,EO,kO,LO,zO){const dO=UO(OO,vO.GPbx,vO.uaSC),BO=JO,QO=DO(yO,vO.GPbx),hO=JO,VO=function(OO,yO){const EO=yO(8*OO.length,8)>>>0;return HO().set(OO,EO/8),JO=OO.length,EO}(EO,vO.GPbx),tO=JO,gO=DO(kO,vO.GPbx),wO=JO,bO=DO(LO,vO.GPbx),KO=JO,cO=vO.govD(dO,BO,QO,hO,VO,tO,gO,wO,bO,KO,zO);if(cO[2])throw RO(cO[1]);return this.__wbg_ptr=cO[0],nO.register(this,this.__wbg_ptr,this),this}Mh(){let OO,yO;try{const EO=vO.yG4k(this.__wbg_ptr);return OO=EO[0],yO=EO[1],QO(EO[0],EO[1])}finally{vO.bqGd(OO,yO,1)}}OV(OO,yO){const EO=UO(OO,vO.GPbx,vO.uaSC),kO=JO,LO=DO(yO,vO.GPbx),zO=JO,nO=vO.ralp(this.__wbg_ptr,EO,kO,LO,zO);if(nO[1])throw RO(nO[0])}yV(){return vO.Rsks(this.__wbg_ptr)>>>0}EV(){return vO.exu2(this.__wbg_ptr)>>>0}Ch(){return vO.zP34(this.__wbg_ptr)>>>0}HQ(){return vO.mjir(this.__wbg_ptr)>>>0}warnings(){let OO,yO;try{const EO=vO.kNCq(this.__wbg_ptr);return OO=EO[0],yO=EO[1],QO(EO[0],EO[1])}finally{vO.bqGd(OO,yO,1)}}}function kO(OO,yO){const EO=UO(OO,vO.GPbx,vO.uaSC),kO=JO,LO=vO.y0lQ(EO,kO,yO);if(LO[1])throw RO(LO[0])}function LO(){vO.TzUe()}function zO(){return{__proto__:null,n65k:{__proto__:null,Gh1i:function(OO,yO){return function(OO){bO===wO.length&&wO.push(wO.length+1);const yO=bO;return bO=wO[yO],wO[yO]=OO,yO}(Error(QO(OO,yO)))},Qc8D:function(OO,yO){throw new Error(QO(OO,yO))},hAyF:function(OO,yO){console.error(QO(OO,yO))}}}}Symbol.dispose&&(EO.prototype[Symbol.dispose]=EO.prototype.free);const nO="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((OO=>vO.kvD6(OO,1)));function dO(OO,yO){return OO>>>=0,VO().subarray(OO/4,OO/4+yO)}let BO=null;function HO(){return null!==BO&&0!==BO.byteLength||(BO=new Float64Array(vO.memory.buffer)),BO}function QO(OO,yO){return function(OO,yO){FO+=yO,FO>=cO&&(KO=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),KO.decode(),FO=yO);return KO.decode(gO().subarray(OO,OO+yO))}(OO>>>0,yO)}let hO=null;function VO(){return null!==hO&&0!==hO.byteLength||(hO=new Uint32Array(vO.memory.buffer)),hO}let tO=null;function gO(){return null!==tO&&0!==tO.byteLength||(tO=new Uint8Array(vO.memory.buffer)),tO}let wO=new Array(1024).fill(void 0);wO.push(void 0,null,!0,!1);let bO=wO.length;function DO(OO,yO){const EO=yO(4*OO.length,4)>>>0;return VO().set(OO,EO/4),JO=OO.length,EO}function UO(OO,yO,EO){if(void 0===EO){const EO=fO.encode(OO),kO=yO(EO.length,1)>>>0;return gO().subarray(kO,kO+EO.length).set(EO),JO=EO.length,kO}let kO=OO.length,LO=yO(kO,1)>>>0;const zO=gO();let nO=0;for(;nO<kO;nO++){const yO=OO.charCodeAt(nO);if(yO>127)break;zO[LO+nO]=yO}if(nO!==kO){0!==nO&&(OO=OO.slice(nO)),LO=EO(LO,kO,kO=nO+3*OO.length,1)>>>0;const yO=gO().subarray(LO+nO,LO+kO);nO+=fO.encodeInto(OO,yO).written,LO=EO(LO,kO,nO,1)>>>0}return JO=nO,LO}function RO(OO){const yO=function(OO){return wO[OO]}(OO);return function(OO){OO<1028||(wO[OO]=bO,bO=OO)}(OO),yO}let KO=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});KO.decode();const cO=2146435072;let FO=0;const fO=new TextEncoder;"encodeInto"in fO||(fO.encodeInto=function(OO,yO){const EO=fO.encode(OO);return yO.set(EO),{read:OO.length,written:EO.length}});let GO,ZO,vO,JO=0;function pO(OO,yO){return ZO=OO,vO=OO.exports,GO=yO,BO=null,hO=null,tO=null,vO.bHOn(),vO}function mO(OO){if(void 0!==vO)return vO;void 0!==OO&&(Object.getPrototypeOf(OO)===Object.prototype?({module:OO}=OO):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const yO=zO();OO instanceof WebAssembly.Module||(OO=new WebAssembly.Module(OO));return pO(new WebAssembly.Instance(OO,yO),OO)}async function jO(OO){if(void 0!==vO)return vO;void 0!==OO&&(Object.getPrototypeOf(OO)===Object.prototype?({module_or_path:OO}=OO):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const yO=zO();("string"===typeof OO||"function"===typeof Request&&OO instanceof Request||"function"===typeof URL&&OO instanceof URL)&&(OO=fetch(OO));const{instance:EO,module:kO}=await async function(OO,yO){if("function"===typeof Response&&OO instanceof Response){if(!OO.ok)throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching \'${OO.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(OO,yO)}catch(EO){if(!function(OO){switch(OO){case"basic":case"cors":case"default":return!0}return!1}(OO.type)||"application/wasm"===OO.headers.get("Content-Type"))throw EO;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",EO)}const kO=await OO.arrayBuffer();return await WebAssembly.instantiate(kO,yO)}{const EO=await WebAssembly.instantiate(OO,yO);return EO instanceof WebAssembly.Instance?{instance:EO,module:OO}:EO}}(await OO,yO);return pO(EO,kO)}let sO=null,oO=null;function iO(OO){if(null!==oO)throw oO;if(null===sO)try{const{memory:EO}=mO({module:OO});sO={wasm:yO,memory:EO}}catch(EO){throw oO=function(OO,yO){return new Error(`${OO}: ${yO instanceof Error?`${yO.name}: ${yO.message}`:String(yO)}`,{cause:yO})}("instantiate",EO),oO}return sO}function lO(OO){return OO instanceof Error?OO.message:String(OO)}const TO=0,uO=1,qO=2,xO=3,NO=4;Error;function IO(OO){return`the texture module didn\'t load (${lO(OO)})`}function YO(OO){return""===OO?[]:OO.split("\\0")}const XO=self;let aO=null,CO=null,PO=TO,rO=0;function WO(OO){const yO=performance.now();var EO,kO;(OO!==PO||yO-rO>=1e3)&&(PO=OO,rO=yO,XO.postMessage({type:"progress",stage:OO,wasmBytes:null!==(EO=null===(kO=CO)||void 0===kO?void 0:kO.buffer.byteLength)&&void 0!==EO?EO:0}))}const{FileReaderSync:AO}=self;function eO(OO){return(new AO).readAsDataURL(new Blob([OO],{type:"image/png"}))}function SO(OO,yO){XO.postMessage({type:"sheet",sheet:OO,pixels:yO},[yO.buffer])}function MO(OO){let yO;WO(uO);try{yO=iO(OO.module)}catch(nO){return void XO.postMessage({type:"failed",reason:IO(nO),moduleLoad:!0})}CO=yO.memory,WO(qO);const{assets:EO,layerCap:kO,warnings:LO,generator:zO}=function(OO,yO,EO,kO,LO,zO,nO){var dO;const{wasm:BO,memory:HO}=OO,{strings:QO,blocks:hO,numbers:VO,index:tO,armour:gO}=yO,wO=new BO.sy(QO,hO,VO,tO,gO,EO),bO=kO.sources.map((OO=>(null===zO||void 0===zO||zO(qO),wO.SL(OO)))),DO=new Uint32Array(2*kO.sourceOfName.length);for(const[JO,pO]of kO.sourceOfName.entries())DO[2*JO]=JO,DO[2*JO+1]=bO[pO];wO.OV(kO.names,DO),null===zO||void 0===zO||zO(xO),wO.rh(LO,null!==(dO=null===nO||void 0===nO?void 0:nO.layers)&&void 0!==dO?dO:0),null===zO||void 0===zO||zO(NO);const UO={};for(const[JO,pO]of YO(wO.Mh()).entries())null===zO||void 0===zO||zO(NO),UO[pO]=wO.Wh(JO);const RO={},KO=wO.On(),cO=new Map;for(const[JO,pO]of YO(wO.In()).entries()){const OO=KO[JO];cO.has(OO)||(null===zO||void 0===zO||zO(NO),cO.set(OO,wO.Wh(OO))),RO[pO]=cO.get(OO)}wO.th();const FO=Array.from(wO.MH()),fO=[],GO=[],ZO=(OO,yO)=>new Uint8ClampedArray(HO.buffer,OO,yO).slice();if(nO){for(let OO=0;OO<FO.length;OO++)null===zO||void 0===zO||zO(NO),wO.PQ(OO),wO.XQ(),fO.push(nO.dataUrl(new Uint8Array(HO.buffer,wO.Ch(),wO.EV()))),nO.onSheet(OO,ZO(wO.HQ(),wO.yV()));wO.ah()}const vO=wO.Ph();for(let JO=vO;JO<vO+wO.td();JO++)null===zO||void 0===zO||zO(NO),fO.push(wO.Wh(JO)),GO.push(ZO(wO.eh(JO),wO.Ah(JO)));return{assets:{rotatedBlockTextures:UO,animatedBlockTextures:RO,blockAtlasArr:fO,blockAtlasPixels:GO,armourAtlas:wO.Wh(wO.en()),imagesPerAtlas:FO,blockAtlasWidth:wO.LH()},layerCap:wO.Sh()?LO:0,warnings:wO.warnings(),generator:wO}}(yO,OO.inputs,OO.isDefaultPack,{sources:OO.sources,names:OO.names,sourceOfName:OO.sourceOfName},OO.maxLayerWidth,WO,OO.sheetLayers>0?{layers:OO.sheetLayers,onSheet:SO,dataUrl:eO}:void 0);aO=zO,XO.postMessage({type:"required",assets:EO,layerCap:kO,warnings:LO},EO.blockAtlasPixels.map((OO=>OO.buffer)))}self.onmessageerror=()=>{XO.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=OO=>{let{data:yO}=OO;try{"required"===yO.type?MO(yO):function(){if(!aO)throw new Error("No required assets to follow");const{colours:OO,warnings:yO}=function(OO){return OO.oh(),{colours:{blocks:OO.md(),counts:OO.KB(),values:OO.MB()},warnings:OO.warnings()}}(aO);XO.postMessage({type:"optional",...OO,warnings:yO},[OO.counts.buffer,OO.values.buffer])}()}catch(EO){const OO=lO(EO),yO=EO instanceof WebAssembly.RuntimeError?`wasm trapped (${OO})`:OO;XO.postMessage({type:"failed",reason:yO,stack:EO instanceof Error?EO.stack:void 0})}}})();', "Worker", void 0, EO.p + "generation.worker.8298efd4.worker.js")
    }
    var BO = EO(3174),
      HO = EO(40452),
      QO = EO(9171);
    let hO = null;

    function VO() {
      return hO ??= (async () => (0, HO.c)((() => (0, BO.x)(new URL(new URL(new EO.U(EO(40457)).href, globalThis.location?.href).href), (0, QO.e)("bloxd_wasm_textures", "optional")))))().catch((OO => {
        throw function(OO, yO) {
          return new Error(`${OO}: ${yO instanceof Error?`${yO.name}: ${yO.message}`:String(yO)}`, {
            cause: yO
          })
        }((0, BO.B)(OO), OO)
      })), hO
    }
    var tO = EO(3171),
      gO = (EO(37625), EO(5764), EO(5755));
    EO(2195), EO(40436), EO(40445);
    EO(910);

    function wO() {
      return "undefined" === typeof WebAssembly
    }
    var bO = EO(5777),
      DO = EO(5772),
      UO = EO(5739);

    function RO(OO) {
      return "" === OO ? [] : OO.split("\0")
    }

    function KO(OO) {
      if ("" !== OO)
        for (const yO of OO.split("\n")) console.error(yO)
    }

    function cO(OO, yO) {
      return async function(OO, yO) {
        const EO = Object.keys(OO),
          kO = [],
          LO = new Map,
          zO = new Uint32Array(EO.length);
        for (const [nO, dO] of EO.entries()) {
          const {
            url: yO
          } = OO[dO];
          LO.has(yO) || (LO.set(yO, kO.length), kO.push(yO)), zO[nO] = LO.get(yO)
        }
        return {
          sources: await yO(kO),
          names: EO.join("\0"),
          sourceOfName: zO
        }
      }(OO, (async OO => {
        const EO = await async function(OO, yO) {
          const EO = new AbortController,
            kO = () => {
              EO.abort()
            };
          yO.addEventListener("abort", kO);
          try {
            const yO = await Promise.all(OO.map((async OO => {
              try {
                const yO = await fetch(OO, {
                  signal: EO.signal
                });
                if (!yO.ok) throw new Error(`HTTP ${yO.status}`);
                return [OO, await yO.blob()]
              } catch (yO) {
                throw EO.abort(), new bO.h(bO.g.Fetch, `fetching ${OO} failed: ${(0,DO.e)(yO)}`)
              }
            })));
            return new Map(yO)
          } finally {
            yO.removeEventListener("abort", kO)
          }
        }(OO.filter((OO => !OO.startsWith("data:"))), yO);
        return Promise.all(OO.map((OO => {
          var yO;
          return (0, UO.f)(null !== (yO = EO.get(OO)) && void 0 !== yO ? yO : OO)
        })))
      }))
    }

    function FO(OO, yO) {
      const EO = bO.h.from(OO, yO ? bO.g.Optional : bO.g.Error);
      return EO.code !== bO.g.Fetch && EO.code !== bO.g.Error && (0, gO.h)(EO.message), EO
    }

    function fO(OO) {
      return OO.message ? new Error(`the texture worker failed: ${OO.message}`) : new bO.h(bO.g.Load, "the texture worker failed to start")
    }
    class GO {
      constructor(OO) {
        this.worker = OO, this.failure = void 0, this.abandonStep = null, OO.addEventListener("error", (OO => {
          OO.preventDefault(), this.failure ??= fO(OO)
        }))
      }
      static async generateRequired(OO, yO, EO, zO) {
        let nO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bO.c,
          BO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const HO = function() {
          if (wO()) return "this browser has no WebAssembly";
          const OO = (0, tO.s)();
          return "compile" === OO || "instantiate" === OO ? `the core wasm didn't load here (${(0,tO.i)()})` : null
        }();
        if (null !== HO) throw FO(new bO.h(bO.g.Load, HO), !1);
        let QO;
        const hO = new AbortController;
        try {
          QO = new GO(function() {
            try {
              return new dO
            } catch (OO) {
              throw new bO.h(bO.g.Load, `the texture worker failed to start: ${(0,DO.e)(OO)}`)
            }
          }());
          const HO = VO().catch((OO => {
              throw new bO.h(bO.g.Load, function(OO) {
                return `the texture module didn't load (${(0,DO.e)(OO)})`
              }(OO))
            })),
            tO = (async () => {
              const zO = function(OO, yO, EO) {
                const kO = [],
                  LO = new Map,
                  zO = OO => {
                    let yO = LO.get(OO);
                    return void 0 === yO && (yO = kO.length, kO.push(OO), LO.set(OO, yO)), yO
                  },
                  nO = [],
                  dO = [],
                  BO = new Map,
                  HO = (OO, yO) => {
                    const EO = "object" === typeof OO && null !== OO && "animTextures" in OO ? OO.animTextures : void 0;
                    if (!Array.isArray(EO) || !EO.every((OO => "string" === typeof OO))) throw new Error(`Block ${yO} has textureInfo the encoding doesn't cover`);
                    nO.push(EO.length, ...EO.map(zO))
                  };
                let QO = 0;
                for (const tO in OO) {
                  const yO = OO[tO];
                  nO.push(zO(tO));
                  const EO = (yO.transTex ? 1 : 0) | (yO.kV ? 2 : 0) | (yO.particlesIgnoreBlack ? 4 : 0),
                    kO = "string" === typeof yO.itemTexture ? zO(yO.itemTexture) : 4294967295,
                    LO = `${EO},${kO}`,
                    hO = yO.textureInfo,
                    VO = BO.get(hO);
                  if ((null === VO || void 0 === VO ? void 0 : VO.fields) !== LO)
                    if (BO.set(hO, {
                        entry: QO++,
                        fields: LO
                      }), nO.push(1, EO, kO), "string" === typeof hO) nO.push(1, zO(hO));
                    else if (Array.isArray(hO)) {
                    nO.push(3, hO.length);
                    for (const OO of hO) "string" === typeof OO ? nO.push(0, zO(OO)) : "number" === typeof OO ? (nO.push(2, dO.length), dO.push(OO)) : (nO.push(1), HO(OO, tO))
                  } else hO ? (nO.push(2), HO(hO, tO)) : nO.push(0);
                  else nO.push(0, VO.entry), QO++
                }
                const hO = [];
                for (const tO in yO) hO.push(zO(tO), yO[tO]);
                const VO = new Uint32Array(EO.map(zO));
                return {
                  strings: kO.join("\0"),
                  blocks: new Uint32Array(nO),
                  numbers: new Float64Array(dO),
                  index: new Uint32Array(hO),
                  armour: VO
                }
              }(OO, yO, kO.g.map(LO.g));
              return {
                inputs: zO,
                sources: await cO(EO, hO.signal)
              }
            })(),
            [gO, {
              inputs: wO,
              sources: UO
            }] = await Promise.all([HO, tO]),
            RO = [wO.blocks.buffer, wO.numbers.buffer, wO.index.buffer, wO.armour.buffer, UO.sourceOfName.buffer];
          for (const OO of UO.sources) RO.push(OO.buffer);
          const FO = [],
            {
              assets: fO,
              layerCap: ZO,
              warnings: vO
            } = await QO.request({
              type: "required",
              module: gO,
              inputs: wO,
              isDefaultPack: zO,
              maxLayerWidth: nO,
              sheetLayers: BO,
              ...UO
            }, RO, ((OO, yO) => {
              FO[OO] = yO
            }));
          return BO > 0 && (fO.blockAtlasPixels = function(OO, yO) {
            const EO = [];
            for (let kO = 0; kO < yO; kO++) {
              const LO = OO[kO];
              if (void 0 === LO) throw new Error(`the texture worker's sheet ${kO} of ${yO} didn't arrive`);
              EO.push(LO)
            }
            return EO
          }(FO, fO.imagesPerAtlas.length)), KO(vO), {
            assets: fO,
            layerCap: ZO,
            worker: QO
          }
        } catch (UO) {
          var gO;
          throw hO.abort(), null === (gO = QO) || void 0 === gO || gO.terminate(), FO(UO, !1)
        }
      }
      async generateOptional() {
        let OO;
        try {
          OO = await this.request({
            type: "optional"
          }, [])
        } catch (yO) {
          throw FO(yO, !0)
        } finally {
          this.terminate()
        }
        return KO(OO.warnings),
          function(OO) {
            let {
              blocks: yO,
              counts: EO,
              values: kO
            } = OO;
            const LO = {};
            let zO = 0;
            for (const [nO, dO] of RO(yO).entries()) {
              const OO = [];
              for (let yO = 0; yO < EO[nO]; yO++, zO += 3) OO.push([kO[zO], kO[zO + 1], kO[zO + 2]]);
              LO[dO] = OO
            }
            return LO
          }(OO)
      }
      terminate() {
        var OO;
        this.worker.terminate(), null === (OO = this.abandonStep) || void 0 === OO || OO.call(this)
      }
      request(OO, yO, EO) {
        return new Promise(((kO, LO) => {
          if (void 0 !== this.failure) return void LO(this.failure);
          let zO = bO.j.None,
            nO = 0,
            dO = null;
          const BO = () => {
            var OO;
            null === (OO = dO) || void 0 === OO || OO.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            BO(), LO(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = yO => {
            let {
              data: HO
            } = yO;
            var QO;
            if ("progress" === HO.type) return zO = HO.stage, nO = HO.wasmBytes, void(null === (QO = dO) || void 0 === QO || QO.restart(zO === bO.j.Generating ? bO.d : bO.f));
            "sheet" === HO.type && EO ? EO(HO.sheet, HO.pixels) : (BO(), "failed" === HO.type ? LO(HO.moduleLoad ? new bO.h(bO.g.Load, HO.reason) : function(OO, yO) {
              let {
                reason: EO,
                stack: kO
              } = OO;
              const LO = new Error(ZO(EO, yO));
              void 0 !== kO && (LO.stack = kO);
              return LO
            }(HO, nO)) : HO.type !== OO.type ? LO(new Error(`the texture worker answered ${HO.type} to ${OO.type}`)) : kO(HO))
          }, this.worker.onerror = OO => {
            BO(), LO(fO(OO))
          }, this.worker.onmessageerror = () => {
            BO(), LO(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(OO, yO), dO = (0, bO.n)((() => {
              BO();
              const yO = new bO.h("required" === OO.type ? `${bO.g.Stalled}${zO}` : bO.g.Optional, ZO("the texture worker stopped responding", nO));
              LO(yO)
            }))
          } catch (HO) {
            BO(), LO(HO)
          }
        }))
      }
    }

    function ZO(OO, yO) {
      return yO > 0 ? `${OO}, its module's memory ${Math.round(yO/2**20)} MiB` : OO
    }
  },
  40436: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO,
      i: () => LO,
      m: () => zO
    });
    const kO = 1024,
      LO = 1024 * kO;

    function zO(OO) {
      return (OO / LO).toFixed(1)
    }
  },
  40445: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      e: () => zO,
      f: () => HO
    });
    var kO = EO(8);
    const LO = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function zO(OO) {
      if (OO instanceof WebAssembly.RuntimeError) return !0;
      const yO = OO instanceof Error ? OO.stack : void 0;
      return "string" === typeof yO && LO.test(yO)
    }
    const nO = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function dO(OO) {
      var yO;
      let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(OO instanceof Error) || !nO.test(OO.message)) return {};
      if (!("detached" in EO)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, kO.Y)(null === (yO = (0, kO.P)(EO, "detached")) || void 0 === yO ? void 0 : yO.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const BO = 500;

    function HO(OO) {
      let yO = "[object Object]";
      try {
        yO = String(OO)
      } catch {}
      if ("[object Object]" !== yO) return yO;
      try {
        var EO, kO;
        return null !== (EO = null === (kO = JSON.stringify(OO)) || void 0 === kO ? void 0 : kO.slice(0, BO)) && void 0 !== EO ? EO : yO
      } catch {
        return yO
      }
    }
  },
  40432: OO => {
    OO.exports = function(OO, yO, EO, kO) {
      var LO = self || window;
      try {
        try {
          var zO;
          try {
            zO = new LO.Blob([OO])
          } catch (HO) {
            (zO = new(LO.BlobBuilder || LO.WebKitBlobBuilder || LO.MozBlobBuilder || LO.MSBlobBuilder)).append(OO), zO = zO.getBlob()
          }
          var nO = LO.URL || LO.webkitURL,
            dO = nO.createObjectURL(zO),
            BO = new LO[yO](dO, EO);
          return nO.revokeObjectURL(dO), BO
        } catch (HO) {
          return new LO[yO]("data:application/javascript,".concat(encodeURIComponent(OO)), EO)
        }
      } catch (HO) {
        if (!kO) throw Error("Inline worker is not supported");
        return new LO[yO](kO, EO)
      }
    }
  },
  40457: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/bloxd_wasm_textures_bg.0bffbab01d84b792e26d.wasm"
  },
  40452: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      f: () => HO,
      i: () => QO,
      j: () => zO
    });
    var kO = EO(3185);
    let LO = null;

    function zO() {
      if (null === LO) {
        const OO = (0, kO.m)((OO => {
          OO()
        }));
        LO = {
          core: OO,
          optional: OO
        }
      }
    }

    function nO(OO) {
      return (0, kO.m)((yO => {
        const EO = () => {
          yO()
        };
        (0, kO.s)(OO, EO, EO)
      }))
    }

    function dO(OO, yO) {
      return (0, kO.m)(((EO, LO) => {
        const zO = () => {
          let OO;
          try {
            OO = yO()
          } catch (zO) {
            return void LO(zO)
          }(0, kO.s)(OO, EO, LO)
        };
        (0, kO.s)(OO, zO, zO)
      }))
    }

    function BO(OO) {
      if (null === LO) return OO();
      const yO = dO(LO.core, OO);
      return LO.core = nO(yO), yO
    }

    function HO(OO) {
      if (null === LO) return OO();
      const yO = LO.optional,
        EO = dO((0, kO.m)((OO => {
          const EO = () => {
              OO()
            },
            zO = () => {
              (0, kO.s)((0, kO.m)((OO => {
                const yO = () => {
                  const EO = LO?.core;
                  if (void 0 === EO) return void OO();
                  const zO = () => {
                    LO?.core === EO ? OO() : yO()
                  };
                  (0, kO.s)(EO, zO, zO)
                };
                yO()
              })), EO, EO)
            };
          (0, kO.s)(yO, zO, zO)
        })), OO);
      return LO.optional = nO(EO), EO
    }

    function QO() {
      return null !== LO
    }
  },
  9171: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(3174);
    const LO = {
      bloxd_wasm: () => "0becbf2fcab4ae63aa95d6d1122e0ddde2d2ba09f9cb84769171a6ef53ebdb5c",
      bloxd_wasm_client: () => "afbca679ee0214b0077dbcc6278411a149f6b40ee1b08dee53938468278cec54",
      bloxd_wasm_workers: () => "78e1798ff8cad3c813c01d2e763ae3692b37819667193fb6e257a27f1089b18c",
      bloxd_wasm_models: () => "670b7b6356431cb55a7a2899bff1dd38d2bf2fd1528b40a6fc115b547c907756",
      bloxd_wasm_webgpu: () => "d9b6d09288632d08d3b9a56c6f72ab04f17a564ae7b5729b39d5e6c57f0f59e3",
      bloxd_wasm_webgl: () => "ffc161399f28fdafd5943f28d1ee9a378a96906ec3db9b2b4fcff1401e7e3aae",
      bloxd_wasm_webgl1: () => "82a12ac5223486bc910e2764ade1716a96fc6a7e420df92058afd5346c2fcadf",
      bloxd_wasm_replay: () => "ec8463b448f1dfc6d202335a885c8a49858a1e449d28f65607741b5027920591",
      bloxd_wasm_recorder: () => "cc263febe8934e870025af424f4636ca3b97b51a78e5ff0a4d722aaf7db3efeb",
      bloxd_wasm_anim: () => "effcbe7a2d441157c9ad69a25bda4362ce049c6058e53a88af1406e1ec266d2e",
      bloxd_wasm_textures: () => "88cf31f4fa68d99e014fa5879a4910116feb71b2cac9ecce4a7249a1205a613a",
      bloxd_wasm_shader_pack: () => "893ed599ab4147cad29fbee47cf87a35de0b80b85876ee423d110f6fbdefc785"
    };
    var zO = EO(7087);

    function nO(OO, yO) {
      const EO = Object.prototype.hasOwnProperty.call(LO, OO) ? LO[OO]() : void 0;
      if (void 0 !== EO) return {
        sha256: EO,
        onMismatch: () => {
          (0, zO.n)(OO, yO)
        },
        onReloaded: () => {
          (0, zO.n)(OO, "reload")
        }
      };
      throw new kO.k(`${OO} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);