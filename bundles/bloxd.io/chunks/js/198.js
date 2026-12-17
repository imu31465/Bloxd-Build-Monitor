export const id = 198;
export const ids = [198, 288];
export const modules = {
  38625: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      CAPPED_COUNTS_VISIT_CAP: () => HO,
      reportCappedWasmFailure: () => kO,
      reportUncappedWasmFailure: () => uO,
      reportWasmCrash: () => SO,
      reportWasmFailure: () => IO
    });
    var TO = MO(2386);

    function SO(OO) {
      (0, TO.reportClientError)("wasm_load", OO.message, OO.code)
    }
    const HO = TO.MAX_ERRORS_PER_VISIT - 4;

    function IO(OO, DO, MO, SO) {
      (0, TO.reportClientError)(OO, DO, MO, !1, TO.MAX_ERRORS_PER_VISIT, {
        context: SO
      })
    }

    function uO(OO, DO, MO, SO) {
      (0, TO.reportClientError)(OO, DO, MO, !1, 1 / 0, {
        context: SO
      })
    }

    function kO(OO, DO, MO, SO) {
      (0, TO.reportClientError)(OO, DO, MO, !1, HO, {
        context: SO
      })
    }
  },
  41152: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      WasmTextureWorker: () => sO
    });
    var TO = MO(664),
      SO = MO(6098),
      HO = MO(41154),
      IO = MO.n(HO);

    function uO() {
      return IO()('(()=>{var OO={d:(DO,MO)=>{for(var TO in MO)OO.o(MO,TO)&&!OO.o(DO,TO)&&Object.defineProperty(DO,TO,{enumerable:!0,get:MO[TO]})},o:(OO,DO)=>Object.prototype.hasOwnProperty.call(OO,DO),r:OO=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(OO,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(OO,"__esModule",{value:!0})}},DO={};OO.r(DO),OO.d(DO,{HD:()=>MO,ID:()=>TO,default:()=>iO,initSync:()=>yO,FD:()=>SO});class MO{__destroy_into_raw(){const OO=this.__wbg_ptr;return this.__wbg_ptr=0,IO.unregister(this),OO}free(){const OO=this.__destroy_into_raw();RO.DTCk(OO,0)}LT(OO){const DO=function(OO,DO){const MO=DO(1*OO.length,1)>>>0;return EO().set(OO,MO/1),jO=OO.length,MO}(OO,RO.IcR5),MO=jO;return RO.uqbE(this.__wbg_ptr,DO,MO)>>>0}BT(){const OO=RO.WNQX(this.__wbg_ptr);var DO=uO(OO[0],OO[1]).slice();return RO.YplW(OO[0],4*OO[1],4),DO}TS(){let OO,DO;try{const MO=RO.iSq9(this.__wbg_ptr);return OO=MO[0],DO=MO[1],QO(MO[0],MO[1])}finally{RO.YplW(OO,DO,1)}}IS(){return RO.BUMJ(this.__wbg_ptr)>>>0}ES(){return RO.QbL8(this.__wbg_ptr)>>>0}PS(){let OO,DO;try{const MO=RO.Sd3Z(this.__wbg_ptr);return OO=MO[0],DO=MO[1],QO(MO[0],MO[1])}finally{RO.YplW(OO,DO,1)}}US(){const OO=RO.Ow5a(this.__wbg_ptr);var DO=uO(OO[0],OO[1]).slice();return RO.YplW(OO[0],4*OO[1],4),DO}AS(){const OO=RO.wIBj(this.__wbg_ptr);var DO,MO,TO=(DO=OO[0],MO=OO[1],DO>>>=0,aO().subarray(DO/8,DO/8+MO)).slice();return RO.YplW(OO[0],8*OO[1],8),TO}MH(){return RO.U2LR(this.__wbg_ptr)>>>0}HQ(OO){const DO=RO.W4c9(this.__wbg_ptr,OO);if(DO[1])throw wO(DO[0])}PQ(){RO.O5rX(this.__wbg_ptr)}SL(){RO.YF8d(this.__wbg_ptr)}Za(){const OO=RO.rONo(this.__wbg_ptr);if(OO[1])throw wO(OO[0])}rL(){return RO.jmiH(this.__wbg_ptr)>>>0}XQ(){const OO=RO.N13O(this.__wbg_ptr);if(OO[1])throw wO(OO[0])}cL(OO,DO){const MO=RO.y3Pe(this.__wbg_ptr,OO,DO);if(MO[1])throw wO(MO[0])}JL(OO){let DO,MO;try{const HO=RO.tHTe(this.__wbg_ptr,OO);var TO=HO[0],SO=HO[1];if(HO[3])throw TO=0,SO=0,wO(HO[2]);return DO=TO,MO=SO,QO(TO,SO)}finally{RO.YplW(DO,MO,1)}}BL(OO){return RO.w6Ok(this.__wbg_ptr,OO)>>>0}mL(OO){return RO.GzFP(this.__wbg_ptr,OO)>>>0}LH(){const OO=RO.V0OU(this.__wbg_ptr);var DO=uO(OO[0],OO[1]).slice();return RO.YplW(OO[0],4*OO[1],4),DO}FL(){return 0!==RO.Ol5r(this.__wbg_ptr)}constructor(OO,DO,MO,TO,SO,HO){const uO=pO(OO,RO.IcR5,RO.r4eZ),kO=jO,QO=XO(DO,RO.IcR5),LO=jO,gO=function(OO,DO){const MO=DO(8*OO.length,8)>>>0;return aO().set(OO,MO/8),jO=OO.length,MO}(MO,RO.IcR5),zO=jO,EO=XO(TO,RO.IcR5),PO=jO,xO=XO(SO,RO.IcR5),CO=jO,ZO=RO.JRLy(uO,kO,QO,LO,gO,zO,EO,PO,xO,CO,HO);if(ZO[2])throw wO(ZO[1]);return this.__wbg_ptr=ZO[0],IO.register(this,this.__wbg_ptr,this),this}tL(){let OO,DO;try{const MO=RO.ldxs(this.__wbg_ptr);return OO=MO[0],DO=MO[1],QO(MO[0],MO[1])}finally{RO.YplW(OO,DO,1)}}oL(OO,DO){const MO=pO(OO,RO.IcR5,RO.r4eZ),TO=jO,SO=XO(DO,RO.IcR5),HO=jO,IO=RO.Aod4(this.__wbg_ptr,MO,TO,SO,HO);if(IO[1])throw wO(IO[0])}vL(){return RO.lWbT(this.__wbg_ptr)>>>0}VL(){return RO.k9bR(this.__wbg_ptr)>>>0}hL(){return RO.KD7P(this.__wbg_ptr)>>>0}Nu(){return RO.atV8(this.__wbg_ptr)>>>0}warnings(){let OO,DO;try{const MO=RO.YvGR(this.__wbg_ptr);return OO=MO[0],DO=MO[1],QO(MO[0],MO[1])}finally{RO.YplW(OO,DO,1)}}}function TO(OO,DO){const MO=pO(OO,RO.IcR5,RO.r4eZ),TO=jO,SO=RO.K6lk(MO,TO,DO);if(SO[1])throw wO(SO[0])}function SO(){RO.KJ0a()}function HO(){return{__proto__:null,uW6W:{__proto__:null,Wncm:function(OO,DO){return function(OO){xO===PO.length&&PO.push(PO.length+1);const DO=xO;return xO=PO[DO],PO[DO]=OO,DO}(Error(QO(OO,DO)))},KkNE:function(OO,DO){throw new Error(QO(OO,DO))},pb9g:function(OO,DO){console.error(QO(OO,DO))}}}}Symbol.dispose&&(MO.prototype[Symbol.dispose]=MO.prototype.free);const IO="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((OO=>RO.DTCk(OO,1)));function uO(OO,DO){return OO>>>=0,gO().subarray(OO/4,OO/4+DO)}let kO=null;function aO(){return null!==kO&&0!==kO.byteLength||(kO=new Float64Array(RO.memory.buffer)),kO}function QO(OO,DO){return function(OO,DO){KO+=DO,KO>=ZO&&(CO=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),CO.decode(),KO=DO);return CO.decode(EO().subarray(OO,OO+DO))}(OO>>>0,DO)}let LO=null;function gO(){return null!==LO&&0!==LO.byteLength||(LO=new Uint32Array(RO.memory.buffer)),LO}let zO=null;function EO(){return null!==zO&&0!==zO.byteLength||(zO=new Uint8Array(RO.memory.buffer)),zO}let PO=new Array(1024).fill(void 0);PO.push(void 0,null,!0,!1);let xO=PO.length;function XO(OO,DO){const MO=DO(4*OO.length,4)>>>0;return gO().set(OO,MO/4),jO=OO.length,MO}function pO(OO,DO,MO){if(void 0===MO){const MO=UO.encode(OO),TO=DO(MO.length,1)>>>0;return EO().subarray(TO,TO+MO.length).set(MO),jO=MO.length,TO}let TO=OO.length,SO=DO(TO,1)>>>0;const HO=EO();let IO=0;for(;IO<TO;IO++){const DO=OO.charCodeAt(IO);if(DO>127)break;HO[SO+IO]=DO}if(IO!==TO){0!==IO&&(OO=OO.slice(IO)),SO=MO(SO,TO,TO=IO+3*OO.length,1)>>>0;const DO=EO().subarray(SO+IO,SO+TO);IO+=UO.encodeInto(OO,DO).written,SO=MO(SO,TO,IO,1)>>>0}return jO=IO,SO}function wO(OO){const DO=function(OO){return PO[OO]}(OO);return function(OO){OO<1028||(PO[OO]=xO,xO=OO)}(OO),DO}let CO=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});CO.decode();const ZO=2146435072;let KO=0;const UO=new TextEncoder;"encodeInto"in UO||(UO.encodeInto=function(OO,DO){const MO=UO.encode(OO);return DO.set(MO),{read:OO.length,written:MO.length}});let sO,AO,RO,jO=0;function eO(OO,DO){return AO=OO,RO=OO.exports,sO=DO,kO=null,LO=null,zO=null,RO.Xuj6(),RO}function yO(OO){if(void 0!==RO)return RO;void 0!==OO&&(Object.getPrototypeOf(OO)===Object.prototype?({module:OO}=OO):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const DO=HO();OO instanceof WebAssembly.Module||(OO=new WebAssembly.Module(OO));return eO(new WebAssembly.Instance(OO,DO),OO)}async function iO(OO){if(void 0!==RO)return RO;void 0!==OO&&(Object.getPrototypeOf(OO)===Object.prototype?({module_or_path:OO}=OO):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const DO=HO();("string"===typeof OO||"function"===typeof Request&&OO instanceof Request||"function"===typeof URL&&OO instanceof URL)&&(OO=fetch(OO));const{instance:MO,module:TO}=await async function(OO,DO){if("function"===typeof Response&&OO instanceof Response){if(!OO.ok)throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching \'${OO.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(OO,DO)}catch(MO){if(!function(OO){switch(OO){case"basic":case"cors":case"default":return!0}return!1}(OO.type)||"application/wasm"===OO.headers.get("Content-Type"))throw MO;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",MO)}const TO=await OO.arrayBuffer();return await WebAssembly.instantiate(TO,DO)}{const MO=await WebAssembly.instantiate(OO,DO);return MO instanceof WebAssembly.Instance?{instance:MO,module:OO}:MO}}(await OO,DO);return eO(MO,TO)}let YO=null,WO=null;function fO(OO){if(null!==WO)throw WO;if(null===YO)try{const{memory:MO}=yO({module:OO});YO={wasm:DO,memory:MO}}catch(MO){throw WO=function(OO,DO){return new Error(`${OO}: ${DO instanceof Error?`${DO.name}: ${DO.message}`:String(DO)}`,{cause:DO})}("instantiate",MO),WO}return YO}function NO(OO){return OO instanceof Error?OO.message:String(OO)}const lO=0,dO=1,qO=2,hO=3,rO=4;Error;function cO(OO){return`the texture module didn\'t load (${NO(OO)})`}function JO(OO){return""===OO?[]:OO.split("\\0")}const BO=self;let mO=null,FO=null,tO=lO,oO=0;function vO(OO){const DO=performance.now();var MO,TO;(OO!==tO||DO-oO>=1e3)&&(tO=OO,oO=DO,BO.postMessage({type:"progress",stage:OO,wasmBytes:null!==(MO=null===(TO=FO)||void 0===TO?void 0:TO.buffer.byteLength)&&void 0!==MO?MO:0}))}const{FileReaderSync:VO}=self;function bO(OO){return(new VO).readAsDataURL(new Blob([OO],{type:"image/png"}))}function GO(OO,DO){BO.postMessage({type:"sheet",sheet:OO,pixels:DO},[DO.buffer])}function nO(OO){let DO;vO(dO);try{DO=fO(OO.module)}catch(IO){return void BO.postMessage({type:"failed",reason:cO(IO),moduleLoad:!0})}FO=DO.memory,vO(qO);const{assets:MO,layerCap:TO,warnings:SO,generator:HO}=function(OO,DO,MO,TO,SO,HO,IO){var uO;const{wasm:kO,memory:aO}=OO,{strings:QO,blocks:LO,numbers:gO,index:zO,armour:EO}=DO,PO=new kO.HD(QO,LO,gO,zO,EO,MO),xO=TO.sources.map((OO=>(null===HO||void 0===HO||HO(qO),PO.LT(OO)))),XO=new Uint32Array(2*TO.sourceOfName.length);for(const[jO,eO]of TO.sourceOfName.entries())XO[2*jO]=jO,XO[2*jO+1]=xO[eO];PO.oL(TO.names,XO),null===HO||void 0===HO||HO(hO),PO.cL(SO,null!==(uO=null===IO||void 0===IO?void 0:IO.layers)&&void 0!==uO?uO:0),null===HO||void 0===HO||HO(rO);const pO={};for(const[jO,eO]of JO(PO.tL()).entries())null===HO||void 0===HO||HO(rO),pO[eO]=PO.JL(jO);const wO={},CO=PO.BT(),ZO=new Map;for(const[jO,eO]of JO(PO.TS()).entries()){const OO=CO[jO];ZO.has(OO)||(null===HO||void 0===HO||HO(rO),ZO.set(OO,PO.JL(OO))),wO[eO]=ZO.get(OO)}PO.PQ();const KO=Array.from(PO.LH()),UO=[],sO=[],AO=(OO,DO)=>new Uint8ClampedArray(aO.buffer,OO,DO).slice();if(IO){for(let OO=0;OO<KO.length;OO++)null===HO||void 0===HO||HO(rO),PO.HQ(OO),PO.Za(),UO.push(IO.dataUrl(new Uint8Array(aO.buffer,PO.hL(),PO.VL()))),IO.onSheet(OO,AO(PO.Nu(),PO.vL()));PO.SL()}const RO=PO.rL();for(let jO=RO;jO<RO+PO.ES();jO++)null===HO||void 0===HO||HO(rO),UO.push(PO.JL(jO)),sO.push(AO(PO.mL(jO),PO.BL(jO)));return{assets:{rotatedBlockTextures:pO,animatedBlockTextures:wO,blockAtlasArr:UO,blockAtlasPixels:sO,armourAtlas:PO.JL(PO.IS()),imagesPerAtlas:KO,blockAtlasWidth:PO.MH()},layerCap:PO.FL()?SO:0,warnings:PO.warnings(),generator:PO}}(DO,OO.inputs,OO.isDefaultPack,{sources:OO.sources,names:OO.names,sourceOfName:OO.sourceOfName},OO.maxLayerWidth,vO,OO.sheetLayers>0?{layers:OO.sheetLayers,onSheet:GO,dataUrl:bO}:void 0);mO=HO,BO.postMessage({type:"required",assets:MO,layerCap:TO,warnings:SO},MO.blockAtlasPixels.map((OO=>OO.buffer)))}self.onmessageerror=()=>{BO.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=OO=>{let{data:DO}=OO;try{"required"===DO.type?nO(DO):function(){if(!mO)throw new Error("No required assets to follow");const{colours:OO,warnings:DO}=function(OO){return OO.XQ(),{colours:{blocks:OO.PS(),counts:OO.US(),values:OO.AS()},warnings:OO.warnings()}}(mO);BO.postMessage({type:"optional",...OO,warnings:DO},[OO.counts.buffer,OO.values.buffer])}()}catch(MO){const OO=NO(MO),DO=MO instanceof WebAssembly.RuntimeError?`wasm trapped (${OO})`:OO;BO.postMessage({type:"failed",reason:DO,stack:MO instanceof Error?MO.stack:void 0})}}})();', "Worker", void 0, MO.p + "generation.worker.fb76d0ce.worker.js")
    }
    var kO = MO(3338),
      aO = MO(41168),
      QO = MO(10066);
    let LO = null;

    function gO() {
      return LO ??= (async () => (0, aO.d)((() => (0, kO.C)(new URL(new URL(new MO.U(MO(41177)).href, globalThis.location?.href).href), (0, QO.d)("bloxd_wasm_textures", "optional")))))().catch((OO => {
        throw function(OO, DO) {
          return new Error(`${OO}: ${DO instanceof Error?`${DO.name}: ${DO.message}`:String(DO)}`, {
            cause: DO
          })
        }((0, kO.I)(OO), OO)
      })), LO
    }
    var zO = MO(3330),
      EO = (MO(38625), MO(6152), MO(6150));
    MO(2386), MO(41160), MO(41164);
    MO(957);

    function PO() {
      return "undefined" === typeof WebAssembly
    }
    var xO = MO(6162),
      XO = MO(6154),
      pO = MO(6131);

    function wO(OO) {
      return "" === OO ? [] : OO.split("\0")
    }

    function CO(OO) {
      if ("" !== OO)
        for (const DO of OO.split("\n")) console.error(DO)
    }

    function ZO(OO, DO) {
      return async function(OO, DO) {
        const MO = Object.keys(OO),
          TO = [],
          SO = new Map,
          HO = new Uint32Array(MO.length);
        for (const [IO, uO] of MO.entries()) {
          const {
            url: DO
          } = OO[uO];
          SO.has(DO) || (SO.set(DO, TO.length), TO.push(DO)), HO[IO] = SO.get(DO)
        }
        return {
          sources: await DO(TO),
          names: MO.join("\0"),
          sourceOfName: HO
        }
      }(OO, (async OO => {
        const MO = await async function(OO, DO) {
          const MO = new AbortController,
            TO = () => {
              MO.abort()
            };
          DO.addEventListener("abort", TO);
          try {
            const DO = await Promise.all(OO.map((async OO => {
              try {
                const DO = await fetch(OO, {
                  signal: MO.signal
                });
                if (!DO.ok) throw new Error(`HTTP ${DO.status}`);
                return [OO, await DO.blob()]
              } catch (DO) {
                throw MO.abort(), new xO.n(xO.k.Fetch, `fetching ${OO} failed: ${(0,XO.e)(DO)}`)
              }
            })));
            return new Map(DO)
          } finally {
            DO.removeEventListener("abort", TO)
          }
        }(OO.filter((OO => !OO.startsWith("data:"))), DO);
        return Promise.all(OO.map((OO => {
          var DO;
          return (0, pO.h)(null !== (DO = MO.get(OO)) && void 0 !== DO ? DO : OO)
        })))
      }))
    }

    function KO(OO, DO) {
      const MO = xO.n.from(OO, DO ? xO.k.Optional : xO.k.Error);
      return MO.code !== xO.k.Fetch && MO.code !== xO.k.Error && (0, EO.c)(MO.message), MO
    }

    function UO(OO) {
      return OO.message ? new Error(`the texture worker failed: ${OO.message}`) : new xO.n(xO.k.Load, "the texture worker failed to start")
    }
    class sO {
      constructor(OO) {
        this.worker = OO, this.failure = void 0, this.abandonStep = null, OO.addEventListener("error", (OO => {
          OO.preventDefault(), this.failure ??= UO(OO)
        }))
      }
      static async generateRequired(OO, DO, MO, HO) {
        let IO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xO.c,
          kO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const aO = function() {
          if (PO()) return "this browser has no WebAssembly";
          const OO = (0, zO.q)();
          return "compile" === OO || "instantiate" === OO ? `the core wasm didn't load here (${(0,zO.i)()})` : null
        }();
        if (null !== aO) throw KO(new xO.n(xO.k.Load, aO), !1);
        let QO;
        const LO = new AbortController;
        try {
          QO = new sO(function() {
            try {
              return new uO
            } catch (OO) {
              throw new xO.n(xO.k.Load, `the texture worker failed to start: ${(0,XO.e)(OO)}`)
            }
          }());
          const aO = gO().catch((OO => {
              throw new xO.n(xO.k.Load, function(OO) {
                return `the texture module didn't load (${(0,XO.e)(OO)})`
              }(OO))
            })),
            zO = (async () => {
              const HO = function(OO, DO, MO) {
                const TO = [],
                  SO = new Map,
                  HO = OO => {
                    let DO = SO.get(OO);
                    return void 0 === DO && (DO = TO.length, TO.push(OO), SO.set(OO, DO)), DO
                  },
                  IO = [],
                  uO = [],
                  kO = new Map,
                  aO = (OO, DO) => {
                    const MO = "object" === typeof OO && null !== OO && "animTextures" in OO ? OO.animTextures : void 0;
                    if (!Array.isArray(MO) || !MO.every((OO => "string" === typeof OO))) throw new Error(`Block ${DO} has textureInfo the encoding doesn't cover`);
                    IO.push(MO.length, ...MO.map(HO))
                  };
                let QO = 0;
                for (const zO in OO) {
                  const DO = OO[zO];
                  IO.push(HO(zO));
                  const MO = (DO.transTex ? 1 : 0) | (DO.bL ? 2 : 0) | (DO.particlesIgnoreBlack ? 4 : 0),
                    TO = "string" === typeof DO.itemTexture ? HO(DO.itemTexture) : 4294967295,
                    SO = `${MO},${TO}`,
                    LO = DO.textureInfo,
                    gO = kO.get(LO);
                  if ((null === gO || void 0 === gO ? void 0 : gO.fields) !== SO)
                    if (kO.set(LO, {
                        entry: QO++,
                        fields: SO
                      }), IO.push(1, MO, TO), "string" === typeof LO) IO.push(1, HO(LO));
                    else if (Array.isArray(LO)) {
                    IO.push(3, LO.length);
                    for (const OO of LO) "string" === typeof OO ? IO.push(0, HO(OO)) : "number" === typeof OO ? (IO.push(2, uO.length), uO.push(OO)) : (IO.push(1), aO(OO, zO))
                  } else LO ? (IO.push(2), aO(LO, zO)) : IO.push(0);
                  else IO.push(0, gO.entry), QO++
                }
                const LO = [];
                for (const zO in DO) LO.push(HO(zO), DO[zO]);
                const gO = new Uint32Array(MO.map(HO));
                return {
                  strings: TO.join("\0"),
                  blocks: new Uint32Array(IO),
                  numbers: new Float64Array(uO),
                  index: new Uint32Array(LO),
                  armour: gO
                }
              }(OO, DO, TO.h.map(SO.f));
              return {
                inputs: HO,
                sources: await ZO(MO, LO.signal)
              }
            })(),
            [EO, {
              inputs: PO,
              sources: pO
            }] = await Promise.all([aO, zO]),
            wO = [PO.blocks.buffer, PO.numbers.buffer, PO.index.buffer, PO.armour.buffer, pO.sourceOfName.buffer];
          for (const OO of pO.sources) wO.push(OO.buffer);
          const KO = [],
            {
              assets: UO,
              layerCap: AO,
              warnings: RO
            } = await QO.request({
              type: "required",
              module: EO,
              inputs: PO,
              isDefaultPack: HO,
              maxLayerWidth: IO,
              sheetLayers: kO,
              ...pO
            }, wO, ((OO, DO) => {
              KO[OO] = DO
            }));
          return kO > 0 && (UO.blockAtlasPixels = function(OO, DO) {
            const MO = [];
            for (let TO = 0; TO < DO; TO++) {
              const SO = OO[TO];
              if (void 0 === SO) throw new Error(`the texture worker's sheet ${TO} of ${DO} didn't arrive`);
              MO.push(SO)
            }
            return MO
          }(KO, UO.imagesPerAtlas.length)), CO(RO), {
            assets: UO,
            layerCap: AO,
            worker: QO
          }
        } catch (pO) {
          var EO;
          throw LO.abort(), null === (EO = QO) || void 0 === EO || EO.terminate(), KO(pO, !1)
        }
      }
      async generateOptional() {
        let OO;
        try {
          OO = await this.request({
            type: "optional"
          }, [])
        } catch (DO) {
          throw KO(DO, !0)
        } finally {
          this.terminate()
        }
        return CO(OO.warnings),
          function(OO) {
            let {
              blocks: DO,
              counts: MO,
              values: TO
            } = OO;
            const SO = {};
            let HO = 0;
            for (const [IO, uO] of wO(DO).entries()) {
              const OO = [];
              for (let DO = 0; DO < MO[IO]; DO++, HO += 3) OO.push([TO[HO], TO[HO + 1], TO[HO + 2]]);
              SO[uO] = OO
            }
            return SO
          }(OO)
      }
      terminate() {
        var OO;
        this.worker.terminate(), null === (OO = this.abandonStep) || void 0 === OO || OO.call(this)
      }
      request(OO, DO, MO) {
        return new Promise(((TO, SO) => {
          if (void 0 !== this.failure) return void SO(this.failure);
          let HO = xO.p.None,
            IO = 0,
            uO = null;
          const kO = () => {
            var OO;
            null === (OO = uO) || void 0 === OO || OO.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            kO(), SO(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = DO => {
            let {
              data: aO
            } = DO;
            var QO;
            if ("progress" === aO.type) return HO = aO.stage, IO = aO.wasmBytes, void(null === (QO = uO) || void 0 === QO || QO.restart(HO === xO.p.Generating ? xO.e : xO.i));
            "sheet" === aO.type && MO ? MO(aO.sheet, aO.pixels) : (kO(), "failed" === aO.type ? SO(aO.moduleLoad ? new xO.n(xO.k.Load, aO.reason) : function(OO, DO) {
              let {
                reason: MO,
                stack: TO
              } = OO;
              const SO = new Error(AO(MO, DO));
              void 0 !== TO && (SO.stack = TO);
              return SO
            }(aO, IO)) : aO.type !== OO.type ? SO(new Error(`the texture worker answered ${aO.type} to ${OO.type}`)) : TO(aO))
          }, this.worker.onerror = OO => {
            kO(), SO(UO(OO))
          }, this.worker.onmessageerror = () => {
            kO(), SO(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(OO, DO), uO = (0, xO.q)((() => {
              kO();
              const DO = new xO.n("required" === OO.type ? `${xO.k.Stalled}${HO}` : xO.k.Optional, AO("the texture worker stopped responding", IO));
              SO(DO)
            }))
          } catch (aO) {
            kO(), SO(aO)
          }
        }))
      }
    }

    function AO(OO, DO) {
      return DO > 0 ? `${OO}, its module's memory ${Math.round(DO/2**20)} MiB` : OO
    }
  },
  41160: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => SO,
      f: () => HO
    });
    const TO = 1024,
      SO = 1024 * TO;

    function HO(OO) {
      return (OO / SO).toFixed(1)
    }
  },
  41164: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      h: () => HO,
      l: () => aO
    });
    var TO = MO(6);
    const SO = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function HO(OO) {
      if (OO instanceof WebAssembly.RuntimeError) return !0;
      const DO = OO instanceof Error ? OO.stack : void 0;
      return "string" === typeof DO && SO.test(DO)
    }
    const IO = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function uO(OO) {
      var DO;
      let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(OO instanceof Error) || !IO.test(OO.message)) return {};
      if (!("detached" in MO)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, TO.T)(null === (DO = (0, TO.K)(MO, "detached")) || void 0 === DO ? void 0 : DO.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const kO = 500;

    function aO(OO) {
      let DO = "[object Object]";
      try {
        DO = String(OO)
      } catch {}
      if ("[object Object]" !== DO) return DO;
      try {
        var MO, TO;
        return null !== (MO = null === (TO = JSON.stringify(OO)) || void 0 === TO ? void 0 : TO.slice(0, kO)) && void 0 !== MO ? MO : DO
      } catch {
        return DO
      }
    }
  },
  41154: OO => {
    OO.exports = function(OO, DO, MO, TO) {
      var SO = self || window;
      try {
        try {
          var HO;
          try {
            HO = new SO.Blob([OO])
          } catch (aO) {
            (HO = new(SO.BlobBuilder || SO.WebKitBlobBuilder || SO.MozBlobBuilder || SO.MSBlobBuilder)).append(OO), HO = HO.getBlob()
          }
          var IO = SO.URL || SO.webkitURL,
            uO = IO.createObjectURL(HO),
            kO = new SO[DO](uO, MO);
          return IO.revokeObjectURL(uO), kO
        } catch (aO) {
          return new SO[DO]("data:application/javascript,".concat(encodeURIComponent(OO)), MO)
        }
      } catch (aO) {
        if (!TO) throw Error("Inline worker is not supported");
        return new SO[DO](TO, MO)
      }
    }
  },
  41177: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/bloxd_wasm_textures_bg.a38c6234242a0bd94687.wasm"
  },
  41168: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      g: () => aO,
      h: () => QO,
      j: () => HO
    });
    var TO = MO(3353);
    let SO = null;

    function HO() {
      if (null === SO) {
        const OO = (0, TO.h)((OO => {
          OO()
        }));
        SO = {
          core: OO,
          optional: OO
        }
      }
    }

    function IO(OO) {
      return (0, TO.h)((DO => {
        const MO = () => {
          DO()
        };
        (0, TO.r)(OO, MO, MO)
      }))
    }

    function uO(OO, DO) {
      return (0, TO.h)(((MO, SO) => {
        const HO = () => {
          let OO;
          try {
            OO = DO()
          } catch (HO) {
            return void SO(HO)
          }(0, TO.r)(OO, MO, SO)
        };
        (0, TO.r)(OO, HO, HO)
      }))
    }

    function kO(OO) {
      if (null === SO) return OO();
      const DO = uO(SO.core, OO);
      return SO.core = IO(DO), DO
    }

    function aO(OO) {
      if (null === SO) return OO();
      const DO = SO.optional,
        MO = uO((0, TO.h)((OO => {
          const MO = () => {
              OO()
            },
            HO = () => {
              (0, TO.r)((0, TO.h)((OO => {
                const DO = () => {
                  const MO = SO?.core;
                  if (void 0 === MO) return void OO();
                  const HO = () => {
                    SO?.core === MO ? OO() : DO()
                  };
                  (0, TO.r)(MO, HO, HO)
                };
                DO()
              })), MO, MO)
            };
          (0, TO.r)(DO, HO, HO)
        })), OO);
      return SO.optional = IO(MO), MO
    }

    function QO() {
      return null !== SO
    }
  },
  10066: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO
    });
    var TO = MO(3338);
    const SO = {
      bloxd_wasm: () => "ac1745b812854f0245e4dcaecd6c4517fd34a0e5cbeae62ae3e5cec2370aef3a",
      bloxd_wasm_client: () => "b1c62058b6a79b6b6644665e1932d10904aa00b788782516418e1ff72c8403bc",
      bloxd_wasm_workers: () => "9853c6fa86f7854c166d9d9e5a39c811b2f80ab8466d7158e2fad80ea8bbe1e8",
      bloxd_wasm_models: () => "0d3fbdd92dc27435d571b4b74c5849530612d424ea837582d540e6c81e273d56",
      bloxd_wasm_webgpu: () => "67f3d75cfd8aaea5f644c931408cf25c9f5881d164f4b76ffc151d3c0f37b330",
      bloxd_wasm_webgl: () => "ff98888c91b51657836efeeb58e2e156a8f03b1c854ae285d72b6e318b3f271b",
      bloxd_wasm_webgl1: () => "fd9a6fc279e51830e6dcfff114425a93a87333cce9e041a85543f48c69f21bea",
      bloxd_wasm_replay: () => "9b458f53173693283834334c54eec1452c8b1ab08b5037ab7e0bb63432e448dd",
      bloxd_wasm_recorder: () => "ed4d8434053a4a196614a191a1205d787e6fbd104524fa8ea6471a7ef73a27b8",
      bloxd_wasm_anim: () => "09f46ac75827827d12893959684881e172a509d0a94435ed90fe37d6b26d4e79",
      bloxd_wasm_textures: () => "d8e9d184ecdfe946d645e3db58b025e2ec122932639ce3af04d7ffab2d4b6052",
      bloxd_wasm_shader_pack: () => "ebe393651b15beec8c3cf5761f276cfafe08920002ee98b58dda610998232c77"
    };
    var HO = MO(7561);

    function IO(OO, DO) {
      const MO = Object.prototype.hasOwnProperty.call(SO, OO) ? SO[OO]() : void 0;
      if (void 0 !== MO) return {
        sha256: MO,
        onMismatch: () => {
          (0, HO.l)(OO, DO)
        },
        onReloaded: () => {
          (0, HO.l)(OO, "reload")
        }
      };
      throw new TO.k(`${OO} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);