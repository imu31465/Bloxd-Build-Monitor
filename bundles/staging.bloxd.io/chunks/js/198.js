export const id = 198;
export const ids = [198, 288];
export const modules = {
  38815: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      CAPPED_COUNTS_VISIT_CAP: () => Qk,
      reportCappedWasmFailure: () => ck,
      reportUncappedWasmFailure: () => Tk,
      reportWasmCrash: () => Yk,
      reportWasmFailure: () => wk
    });
    var rk = jk(2421);

    function Yk(kk) {
      (0, rk.reportClientError)("wasm_load", kk.message, kk.code)
    }
    const Qk = rk.MAX_ERRORS_PER_VISIT - 4;

    function wk(kk, Rk, jk, Yk) {
      (0, rk.reportClientError)(kk, Rk, jk, !1, rk.MAX_ERRORS_PER_VISIT, {
        context: Yk
      })
    }

    function Tk(kk, Rk, jk, Yk) {
      (0, rk.reportClientError)(kk, Rk, jk, !1, 1 / 0, {
        context: Yk
      })
    }

    function ck(kk, Rk, jk, Yk) {
      (0, rk.reportClientError)(kk, Rk, jk, !1, Qk, {
        context: Yk
      })
    }
  },
  41340: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      WasmTextureWorker: () => nk
    });
    var rk = jk(768),
      Yk = jk(6207),
      Qk = jk(41346),
      wk = jk.n(Qk);

    function Tk() {
      return wk()('(()=>{var kk={d:(Rk,jk)=>{for(var rk in jk)kk.o(jk,rk)&&!kk.o(Rk,rk)&&Object.defineProperty(Rk,rk,{enumerable:!0,get:jk[rk]})},o:(kk,Rk)=>Object.prototype.hasOwnProperty.call(kk,Rk),r:kk=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(kk,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(kk,"__esModule",{value:!0})}},Rk={};kk.r(Rk),kk.d(Rk,{TR:()=>jk,SR:()=>rk,default:()=>Hk,initSync:()=>Fk,Or:()=>Yk});class jk{__destroy_into_raw(){const kk=this.__wbg_ptr;return this.__wbg_ptr=0,wk.unregister(this),kk}free(){const kk=this.__destroy_into_raw();ak.RH2n(kk,0)}HQ(kk){const Rk=function(kk,Rk){const jk=Rk(1*kk.length,1)>>>0;return Gk().set(kk,jk/1),pk=kk.length,jk}(kk,ak.WEBS),jk=pk;return ak.doEJ(this.__wbg_ptr,Rk,jk)>>>0}XQ(){const kk=ak.NWEP(this.__wbg_ptr);var Rk=Tk(kk[0],kk[1]).slice();return ak.lpIt(kk[0],4*kk[1],4),Rk}PQ(){let kk,Rk;try{const jk=ak.w0pQ(this.__wbg_ptr);return kk=jk[0],Rk=jk[1],Uk(jk[0],jk[1])}finally{ak.lpIt(kk,Rk,1)}}sw(){return ak.uabp(this.__wbg_ptr)>>>0}LT(){return ak.aL8H(this.__wbg_ptr)>>>0}BT(){let kk,Rk;try{const jk=ak.P7Bl(this.__wbg_ptr);return kk=jk[0],Rk=jk[1],Uk(jk[0],jk[1])}finally{ak.lpIt(kk,Rk,1)}}cc(){const kk=ak.DH8L(this.__wbg_ptr);var Rk=Tk(kk[0],kk[1]).slice();return ak.lpIt(kk[0],4*kk[1],4),Rk}ac(){const kk=ak.T6Qa(this.__wbg_ptr);var Rk,jk,rk=(Rk=kk[0],jk=kk[1],Rk>>>=0,yk().subarray(Rk/8,Rk/8+jk)).slice();return ak.lpIt(kk[0],8*kk[1],8),rk}ec(){return ak.BKm7(this.__wbg_ptr)>>>0}hA(kk){const Rk=ak.WXFE(this.__wbg_ptr,kk);if(Rk[1])throw Ik(Rk[0])}gA(){ak.nCaD(this.__wbg_ptr)}WA(){ak.AKXs(this.__wbg_ptr)}mA(){const kk=ak.MkFd(this.__wbg_ptr);if(kk[1])throw Ik(kk[0])}MA(){return ak.Idsl(this.__wbg_ptr)>>>0}eA(){const kk=ak.WBpt(this.__wbg_ptr);if(kk[1])throw Ik(kk[0])}kC(kk,Rk){const jk=ak.m2q6(this.__wbg_ptr,kk,Rk);if(jk[1])throw Ik(jk[0])}RC(kk){let Rk,jk;try{const Qk=ak.tkVP(this.__wbg_ptr,kk);var rk=Qk[0],Yk=Qk[1];if(Qk[3])throw rk=0,Yk=0,Ik(Qk[2]);return Rk=rk,jk=Yk,Uk(rk,Yk)}finally{ak.lpIt(Rk,jk,1)}}jC(kk){return ak.QFsp(this.__wbg_ptr,kk)>>>0}rC(kk){return ak.dJGl(this.__wbg_ptr,kk)>>>0}sy(){const kk=ak.LEIH(this.__wbg_ptr);var Rk=Tk(kk[0],kk[1]).slice();return ak.lpIt(kk[0],4*kk[1],4),Rk}YC(){return 0!==ak.kKLF(this.__wbg_ptr)}constructor(kk,Rk,jk,rk,Yk,Qk){const Tk=Bk(kk,ak.WEBS,ak.U0yH),ck=pk,Uk=bk(Rk,ak.WEBS),Ak=pk,Ck=function(kk,Rk){const jk=Rk(8*kk.length,8)>>>0;return yk().set(kk,jk/8),pk=kk.length,jk}(jk,ak.WEBS),Ek=pk,Gk=bk(rk,ak.WEBS),Lk=pk,Dk=bk(Yk,ak.WEBS),dk=pk,lk=ak.mcLi(Tk,ck,Uk,Ak,Ck,Ek,Gk,Lk,Dk,dk,Qk);if(lk[2])throw Ik(lk[1]);return this.__wbg_ptr=lk[0],wk.register(this,this.__wbg_ptr,this),this}QC(){let kk,Rk;try{const jk=ak.Fv8z(this.__wbg_ptr);return kk=jk[0],Rk=jk[1],Uk(jk[0],jk[1])}finally{ak.lpIt(kk,Rk,1)}}wC(kk,Rk){const jk=Bk(kk,ak.WEBS,ak.U0yH),rk=pk,Yk=bk(Rk,ak.WEBS),Qk=pk,wk=ak.Sy2P(this.__wbg_ptr,jk,rk,Yk,Qk);if(wk[1])throw Ik(wk[0])}TC(){return ak.O0FO(this.__wbg_ptr)>>>0}cC(){return ak.nV1G(this.__wbg_ptr)>>>0}OA(){return ak.SowM(this.__wbg_ptr)>>>0}fA(){return ak.E8Ii(this.__wbg_ptr)>>>0}warnings(){let kk,Rk;try{const jk=ak.FKDC(this.__wbg_ptr);return kk=jk[0],Rk=jk[1],Uk(jk[0],jk[1])}finally{ak.lpIt(kk,Rk,1)}}}function rk(kk,Rk){const jk=Bk(kk,ak.WEBS,ak.U0yH),rk=pk,Yk=ak.EGT8(jk,rk,Rk);if(Yk[1])throw Ik(Yk[0])}function Yk(){ak.e0nV()}function Qk(){return{__proto__:null,IlmZ:{__proto__:null,Mexg:function(kk,Rk){return function(kk){Dk===Lk.length&&Lk.push(Lk.length+1);const Rk=Dk;return Dk=Lk[Rk],Lk[Rk]=kk,Rk}(Error(Uk(kk,Rk)))},ybhg:function(kk,Rk){throw new Error(Uk(kk,Rk))},fQbi:function(kk,Rk){console.error(Uk(kk,Rk))}}}}Symbol.dispose&&(jk.prototype[Symbol.dispose]=jk.prototype.free);const wk="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((kk=>ak.RH2n(kk,1)));function Tk(kk,Rk){return kk>>>=0,Ck().subarray(kk/4,kk/4+Rk)}let ck=null;function yk(){return null!==ck&&0!==ck.byteLength||(ck=new Float64Array(ak.memory.buffer)),ck}function Uk(kk,Rk){return function(kk,Rk){Sk+=Rk,Sk>=lk&&(dk=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),dk.decode(),Sk=Rk);return dk.decode(Gk().subarray(kk,kk+Rk))}(kk>>>0,Rk)}let Ak=null;function Ck(){return null!==Ak&&0!==Ak.byteLength||(Ak=new Uint32Array(ak.memory.buffer)),Ak}let Ek=null;function Gk(){return null!==Ek&&0!==Ek.byteLength||(Ek=new Uint8Array(ak.memory.buffer)),Ek}let Lk=new Array(1024).fill(void 0);Lk.push(void 0,null,!0,!1);let Dk=Lk.length;function bk(kk,Rk){const jk=Rk(4*kk.length,4)>>>0;return Ck().set(kk,jk/4),pk=kk.length,jk}function Bk(kk,Rk,jk){if(void 0===jk){const jk=qk.encode(kk),rk=Rk(jk.length,1)>>>0;return Gk().subarray(rk,rk+jk.length).set(jk),pk=jk.length,rk}let rk=kk.length,Yk=Rk(rk,1)>>>0;const Qk=Gk();let wk=0;for(;wk<rk;wk++){const Rk=kk.charCodeAt(wk);if(Rk>127)break;Qk[Yk+wk]=Rk}if(wk!==rk){0!==wk&&(kk=kk.slice(wk)),Yk=jk(Yk,rk,rk=wk+3*kk.length,1)>>>0;const Rk=Gk().subarray(Yk+wk,Yk+rk);wk+=qk.encodeInto(kk,Rk).written,Yk=jk(Yk,rk,wk,1)>>>0}return pk=wk,Yk}function Ik(kk){const Rk=function(kk){return Lk[kk]}(kk);return function(kk){kk<1028||(Lk[kk]=Dk,Dk=kk)}(kk),Rk}let dk=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});dk.decode();const lk=2146435072;let Sk=0;const qk=new TextEncoder;"encodeInto"in qk||(qk.encodeInto=function(kk,Rk){const jk=qk.encode(kk);return Rk.set(jk),{read:kk.length,written:jk.length}});let nk,Kk,ak,pk=0;function zk(kk,Rk){return Kk=kk,ak=kk.exports,nk=Rk,ck=null,Ak=null,Ek=null,ak.vmhX(),ak}function Fk(kk){if(void 0!==ak)return ak;void 0!==kk&&(Object.getPrototypeOf(kk)===Object.prototype?({module:kk}=kk):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const Rk=Qk();kk instanceof WebAssembly.Module||(kk=new WebAssembly.Module(kk));return zk(new WebAssembly.Instance(kk,Rk),kk)}async function Hk(kk){if(void 0!==ak)return ak;void 0!==kk&&(Object.getPrototypeOf(kk)===Object.prototype?({module_or_path:kk}=kk):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const Rk=Qk();("string"===typeof kk||"function"===typeof Request&&kk instanceof Request||"function"===typeof URL&&kk instanceof URL)&&(kk=fetch(kk));const{instance:jk,module:rk}=await async function(kk,Rk){if("function"===typeof Response&&kk instanceof Response){if(!kk.ok)throw new Error(`failed to fetch Wasm: ${kk.status} ${kk.statusText} fetching \'${kk.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(kk,Rk)}catch(jk){if(!function(kk){switch(kk){case"basic":case"cors":case"default":return!0}return!1}(kk.type)||"application/wasm"===kk.headers.get("Content-Type"))throw jk;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",jk)}const rk=await kk.arrayBuffer();return await WebAssembly.instantiate(rk,Rk)}{const jk=await WebAssembly.instantiate(kk,Rk);return jk instanceof WebAssembly.Instance?{instance:jk,module:kk}:jk}}(await kk,Rk);return zk(jk,rk)}let Zk=null,tk=null;function Xk(kk){if(null!==tk)throw tk;if(null===Zk)try{const{memory:jk}=Fk({module:kk});Zk={wasm:Rk,memory:jk}}catch(jk){throw tk=function(kk,Rk){return new Error(`${kk}: ${Rk instanceof Error?`${Rk.name}: ${Rk.message}`:String(Rk)}`,{cause:Rk})}("instantiate",jk),tk}return Zk}function xk(kk){return kk instanceof Error?kk.message:String(kk)}const Jk=0,Nk=1,vk=2,fk=3,ik=4;Error;function Vk(kk){return`the texture module didn\'t load (${xk(kk)})`}function sk(kk){return""===kk?[]:kk.split("\\0")}const uk=self;let Pk=null,mk=null,hk=Jk,gk=0;function ek(kk){const Rk=performance.now();var jk,rk;(kk!==hk||Rk-gk>=1e3)&&(hk=kk,gk=Rk,uk.postMessage({type:"progress",stage:kk,wasmBytes:null!==(jk=null===(rk=mk)||void 0===rk?void 0:rk.buffer.byteLength)&&void 0!==jk?jk:0}))}const{FileReaderSync:Wk}=self;function Ok(kk){return(new Wk).readAsDataURL(new Blob([kk],{type:"image/png"}))}function Mk(kk,Rk){uk.postMessage({type:"sheet",sheet:kk,pixels:Rk},[Rk.buffer])}function kR(kk){let Rk;ek(Nk);try{Rk=Xk(kk.module)}catch(wk){return void uk.postMessage({type:"failed",reason:Vk(wk),moduleLoad:!0})}mk=Rk.memory,ek(vk);const{assets:jk,layerCap:rk,warnings:Yk,generator:Qk}=function(kk,Rk,jk,rk,Yk,Qk,wk){var Tk;const{wasm:ck,memory:yk}=kk,{strings:Uk,blocks:Ak,numbers:Ck,index:Ek,armour:Gk}=Rk,Lk=new ck.TR(Uk,Ak,Ck,Ek,Gk,jk),Dk=rk.sources.map((kk=>(null===Qk||void 0===Qk||Qk(vk),Lk.HQ(kk)))),bk=new Uint32Array(2*rk.sourceOfName.length);for(const[pk,zk]of rk.sourceOfName.entries())bk[2*pk]=pk,bk[2*pk+1]=Dk[zk];Lk.wC(rk.names,bk),null===Qk||void 0===Qk||Qk(fk),Lk.kC(Yk,null!==(Tk=null===wk||void 0===wk?void 0:wk.layers)&&void 0!==Tk?Tk:0),null===Qk||void 0===Qk||Qk(ik);const Bk={};for(const[pk,zk]of sk(Lk.QC()).entries())null===Qk||void 0===Qk||Qk(ik),Bk[zk]=Lk.RC(pk);const Ik={},dk=Lk.XQ(),lk=new Map;for(const[pk,zk]of sk(Lk.PQ()).entries()){const kk=dk[pk];lk.has(kk)||(null===Qk||void 0===Qk||Qk(ik),lk.set(kk,Lk.RC(kk))),Ik[zk]=lk.get(kk)}Lk.gA();const Sk=Array.from(Lk.sy()),qk=[],nk=[],Kk=(kk,Rk)=>new Uint8ClampedArray(yk.buffer,kk,Rk).slice();if(wk){for(let kk=0;kk<Sk.length;kk++)null===Qk||void 0===Qk||Qk(ik),Lk.hA(kk),Lk.mA(),qk.push(wk.dataUrl(new Uint8Array(yk.buffer,Lk.OA(),Lk.cC()))),wk.onSheet(kk,Kk(Lk.fA(),Lk.TC()));Lk.WA()}const ak=Lk.MA();for(let pk=ak;pk<ak+Lk.LT();pk++)null===Qk||void 0===Qk||Qk(ik),qk.push(Lk.RC(pk)),nk.push(Kk(Lk.rC(pk),Lk.jC(pk)));return{assets:{rotatedBlockTextures:Bk,animatedBlockTextures:Ik,blockAtlasArr:qk,blockAtlasPixels:nk,armourAtlas:Lk.RC(Lk.sw()),imagesPerAtlas:Sk,blockAtlasWidth:Lk.ec()},layerCap:Lk.YC()?Yk:0,warnings:Lk.warnings(),generator:Lk}}(Rk,kk.inputs,kk.isDefaultPack,{sources:kk.sources,names:kk.names,sourceOfName:kk.sourceOfName},kk.maxLayerWidth,ek,kk.sheetLayers>0?{layers:kk.sheetLayers,onSheet:Mk,dataUrl:Ok}:void 0);Pk=Qk,uk.postMessage({type:"required",assets:jk,layerCap:rk,warnings:Yk},jk.blockAtlasPixels.map((kk=>kk.buffer)))}self.onmessageerror=()=>{uk.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=kk=>{let{data:Rk}=kk;try{"required"===Rk.type?kR(Rk):function(){if(!Pk)throw new Error("No required assets to follow");const{colours:kk,warnings:Rk}=function(kk){return kk.eA(),{colours:{blocks:kk.BT(),counts:kk.cc(),values:kk.ac()},warnings:kk.warnings()}}(Pk);uk.postMessage({type:"optional",...kk,warnings:Rk},[kk.counts.buffer,kk.values.buffer])}()}catch(jk){const kk=xk(jk),Rk=jk instanceof WebAssembly.RuntimeError?`wasm trapped (${kk})`:kk;uk.postMessage({type:"failed",reason:Rk,stack:jk instanceof Error?jk.stack:void 0})}}})();', "Worker", void 0, jk.p + "generation.worker.db0cafef.worker.js")
    }
    var ck = jk(3373),
      yk = jk(41356),
      Uk = jk(10114);
    let Ak = null;

    function Ck() {
      return Ak ??= (async () => (0, yk.c)((() => (0, ck.D)(new URL(new URL(new jk.U(jk(41363)).href, globalThis.location?.href).href), (0, Uk.d)("bloxd_wasm_textures", "optional")))))().catch((kk => {
        throw function(kk, Rk) {
          return new Error(`${kk}: ${Rk instanceof Error?`${Rk.name}: ${Rk.message}`:String(Rk)}`, {
            cause: Rk
          })
        }((0, ck.F)(kk), kk)
      })), Ak
    }
    var Ek = jk(3369),
      Gk = (jk(38815), jk(6265), jk(6257));
    jk(2421), jk(41349), jk(41354);
    jk(1026);

    function Lk() {
      return "undefined" === typeof WebAssembly
    }
    var Dk = jk(6277),
      bk = jk(6272),
      Bk = jk(6246);

    function Ik(kk) {
      return "" === kk ? [] : kk.split("\0")
    }

    function dk(kk) {
      if ("" !== kk)
        for (const Rk of kk.split("\n")) console.error(Rk)
    }

    function lk(kk, Rk) {
      return async function(kk, Rk) {
        const jk = Object.keys(kk),
          rk = [],
          Yk = new Map,
          Qk = new Uint32Array(jk.length);
        for (const [wk, Tk] of jk.entries()) {
          const {
            url: Rk
          } = kk[Tk];
          Yk.has(Rk) || (Yk.set(Rk, rk.length), rk.push(Rk)), Qk[wk] = Yk.get(Rk)
        }
        return {
          sources: await Rk(rk),
          names: jk.join("\0"),
          sourceOfName: Qk
        }
      }(kk, (async kk => {
        const jk = await async function(kk, Rk) {
          const jk = new AbortController,
            rk = () => {
              jk.abort()
            };
          Rk.addEventListener("abort", rk);
          try {
            const Rk = await Promise.all(kk.map((async kk => {
              try {
                const Rk = await fetch(kk, {
                  signal: jk.signal
                });
                if (!Rk.ok) throw new Error(`HTTP ${Rk.status}`);
                return [kk, await Rk.blob()]
              } catch (Rk) {
                throw jk.abort(), new Dk.p(Dk.l.Fetch, `fetching ${kk} failed: ${(0,bk.d)(Rk)}`)
              }
            })));
            return new Map(Rk)
          } finally {
            Rk.removeEventListener("abort", rk)
          }
        }(kk.filter((kk => !kk.startsWith("data:"))), Rk);
        return Promise.all(kk.map((kk => {
          var Rk;
          return (0, Bk.d)(null !== (Rk = jk.get(kk)) && void 0 !== Rk ? Rk : kk)
        })))
      }))
    }

    function Sk(kk, Rk) {
      const jk = Dk.p.from(kk, Rk ? Dk.l.Optional : Dk.l.Error);
      return jk.code !== Dk.l.Fetch && jk.code !== Dk.l.Error && (0, Gk.e)(jk.message), jk
    }

    function qk(kk) {
      return kk.message ? new Error(`the texture worker failed: ${kk.message}`) : new Dk.p(Dk.l.Load, "the texture worker failed to start")
    }
    class nk {
      constructor(kk) {
        this.worker = kk, this.failure = void 0, this.abandonStep = null, kk.addEventListener("error", (kk => {
          kk.preventDefault(), this.failure ??= qk(kk)
        }))
      }
      static async generateRequired(kk, Rk, jk, Qk) {
        let wk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Dk.e,
          ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const yk = function() {
          if (Lk()) return "this browser has no WebAssembly";
          const kk = (0, Ek.m)();
          return "compile" === kk || "instantiate" === kk ? `the core wasm didn't load here (${(0,Ek.g)()})` : null
        }();
        if (null !== yk) throw Sk(new Dk.p(Dk.l.Load, yk), !1);
        let Uk;
        const Ak = new AbortController;
        try {
          Uk = new nk(function() {
            try {
              return new Tk
            } catch (kk) {
              throw new Dk.p(Dk.l.Load, `the texture worker failed to start: ${(0,bk.d)(kk)}`)
            }
          }());
          const yk = Ck().catch((kk => {
              throw new Dk.p(Dk.l.Load, function(kk) {
                return `the texture module didn't load (${(0,bk.d)(kk)})`
              }(kk))
            })),
            Ek = (async () => {
              const Qk = function(kk, Rk, jk) {
                const rk = [],
                  Yk = new Map,
                  Qk = kk => {
                    let Rk = Yk.get(kk);
                    return void 0 === Rk && (Rk = rk.length, rk.push(kk), Yk.set(kk, Rk)), Rk
                  },
                  wk = [],
                  Tk = [],
                  ck = new Map,
                  yk = (kk, Rk) => {
                    const jk = "object" === typeof kk && null !== kk && "animTextures" in kk ? kk.animTextures : void 0;
                    if (!Array.isArray(jk) || !jk.every((kk => "string" === typeof kk))) throw new Error(`Block ${Rk} has textureInfo the encoding doesn't cover`);
                    wk.push(jk.length, ...jk.map(Qk))
                  };
                let Uk = 0;
                for (const Ek in kk) {
                  const Rk = kk[Ek];
                  wk.push(Qk(Ek));
                  const jk = (Rk.transTex ? 1 : 0) | (Rk.yC ? 2 : 0) | (Rk.particlesIgnoreBlack ? 4 : 0),
                    rk = "string" === typeof Rk.itemTexture ? Qk(Rk.itemTexture) : 4294967295,
                    Yk = `${jk},${rk}`,
                    Ak = Rk.textureInfo,
                    Ck = ck.get(Ak);
                  if ((null === Ck || void 0 === Ck ? void 0 : Ck.fields) !== Yk)
                    if (ck.set(Ak, {
                        entry: Uk++,
                        fields: Yk
                      }), wk.push(1, jk, rk), "string" === typeof Ak) wk.push(1, Qk(Ak));
                    else if (Array.isArray(Ak)) {
                    wk.push(3, Ak.length);
                    for (const kk of Ak) "string" === typeof kk ? wk.push(0, Qk(kk)) : "number" === typeof kk ? (wk.push(2, Tk.length), Tk.push(kk)) : (wk.push(1), yk(kk, Ek))
                  } else Ak ? (wk.push(2), yk(Ak, Ek)) : wk.push(0);
                  else wk.push(0, Ck.entry), Uk++
                }
                const Ak = [];
                for (const Ek in Rk) Ak.push(Qk(Ek), Rk[Ek]);
                const Ck = new Uint32Array(jk.map(Qk));
                return {
                  strings: rk.join("\0"),
                  blocks: new Uint32Array(wk),
                  numbers: new Float64Array(Tk),
                  index: new Uint32Array(Ak),
                  armour: Ck
                }
              }(kk, Rk, rk.d.map(Yk.h));
              return {
                inputs: Qk,
                sources: await lk(jk, Ak.signal)
              }
            })(),
            [Gk, {
              inputs: Lk,
              sources: Bk
            }] = await Promise.all([yk, Ek]),
            Ik = [Lk.blocks.buffer, Lk.numbers.buffer, Lk.index.buffer, Lk.armour.buffer, Bk.sourceOfName.buffer];
          for (const kk of Bk.sources) Ik.push(kk.buffer);
          const Sk = [],
            {
              assets: qk,
              layerCap: Kk,
              warnings: ak
            } = await Uk.request({
              type: "required",
              module: Gk,
              inputs: Lk,
              isDefaultPack: Qk,
              maxLayerWidth: wk,
              sheetLayers: ck,
              ...Bk
            }, Ik, ((kk, Rk) => {
              Sk[kk] = Rk
            }));
          return ck > 0 && (qk.blockAtlasPixels = function(kk, Rk) {
            const jk = [];
            for (let rk = 0; rk < Rk; rk++) {
              const Yk = kk[rk];
              if (void 0 === Yk) throw new Error(`the texture worker's sheet ${rk} of ${Rk} didn't arrive`);
              jk.push(Yk)
            }
            return jk
          }(Sk, qk.imagesPerAtlas.length)), dk(ak), {
            assets: qk,
            layerCap: Kk,
            worker: Uk
          }
        } catch (Bk) {
          var Gk;
          throw Ak.abort(), null === (Gk = Uk) || void 0 === Gk || Gk.terminate(), Sk(Bk, !1)
        }
      }
      async generateOptional() {
        let kk;
        try {
          kk = await this.request({
            type: "optional"
          }, [])
        } catch (Rk) {
          throw Sk(Rk, !0)
        } finally {
          this.terminate()
        }
        return dk(kk.warnings),
          function(kk) {
            let {
              blocks: Rk,
              counts: jk,
              values: rk
            } = kk;
            const Yk = {};
            let Qk = 0;
            for (const [wk, Tk] of Ik(Rk).entries()) {
              const kk = [];
              for (let Rk = 0; Rk < jk[wk]; Rk++, Qk += 3) kk.push([rk[Qk], rk[Qk + 1], rk[Qk + 2]]);
              Yk[Tk] = kk
            }
            return Yk
          }(kk)
      }
      terminate() {
        var kk;
        this.worker.terminate(), null === (kk = this.abandonStep) || void 0 === kk || kk.call(this)
      }
      request(kk, Rk, jk) {
        return new Promise(((rk, Yk) => {
          if (void 0 !== this.failure) return void Yk(this.failure);
          let Qk = Dk.q.None,
            wk = 0,
            Tk = null;
          const ck = () => {
            var kk;
            null === (kk = Tk) || void 0 === kk || kk.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            ck(), Yk(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = Rk => {
            let {
              data: yk
            } = Rk;
            var Uk;
            if ("progress" === yk.type) return Qk = yk.stage, wk = yk.wasmBytes, void(null === (Uk = Tk) || void 0 === Uk || Uk.restart(Qk === Dk.q.Generating ? Dk.g : Dk.h));
            "sheet" === yk.type && jk ? jk(yk.sheet, yk.pixels) : (ck(), "failed" === yk.type ? Yk(yk.moduleLoad ? new Dk.p(Dk.l.Load, yk.reason) : function(kk, Rk) {
              let {
                reason: jk,
                stack: rk
              } = kk;
              const Yk = new Error(Kk(jk, Rk));
              void 0 !== rk && (Yk.stack = rk);
              return Yk
            }(yk, wk)) : yk.type !== kk.type ? Yk(new Error(`the texture worker answered ${yk.type} to ${kk.type}`)) : rk(yk))
          }, this.worker.onerror = kk => {
            ck(), Yk(qk(kk))
          }, this.worker.onmessageerror = () => {
            ck(), Yk(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(kk, Rk), Tk = (0, Dk.t)((() => {
              ck();
              const Rk = new Dk.p("required" === kk.type ? `${Dk.l.Stalled}${Qk}` : Dk.l.Optional, Kk("the texture worker stopped responding", wk));
              Yk(Rk)
            }))
          } catch (yk) {
            ck(), Yk(yk)
          }
        }))
      }
    }

    function Kk(kk, Rk) {
      return Rk > 0 ? `${kk}, its module's memory ${Math.round(Rk/2**20)} MiB` : kk
    }
  },
  41349: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      d: () => Yk,
      f: () => Qk
    });
    const rk = 1024,
      Yk = 1024 * rk;

    function Qk(kk) {
      return (kk / Yk).toFixed(1)
    }
  },
  41354: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      g: () => Qk,
      k: () => yk
    });
    var rk = jk(12);
    const Yk = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Qk(kk) {
      if (kk instanceof WebAssembly.RuntimeError) return !0;
      const Rk = kk instanceof Error ? kk.stack : void 0;
      return "string" === typeof Rk && Yk.test(Rk)
    }
    const wk = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Tk(kk) {
      var Rk;
      let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(kk instanceof Error) || !wk.test(kk.message)) return {};
      if (!("detached" in jk)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, rk.ab)(null === (Rk = (0, rk.V)(jk, "detached")) || void 0 === Rk ? void 0 : Rk.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ck = 500;

    function yk(kk) {
      let Rk = "[object Object]";
      try {
        Rk = String(kk)
      } catch {}
      if ("[object Object]" !== Rk) return Rk;
      try {
        var jk, rk;
        return null !== (jk = null === (rk = JSON.stringify(kk)) || void 0 === rk ? void 0 : rk.slice(0, ck)) && void 0 !== jk ? jk : Rk
      } catch {
        return Rk
      }
    }
  },
  41346: kk => {
    kk.exports = function(kk, Rk, jk, rk) {
      var Yk = self || window;
      try {
        try {
          var Qk;
          try {
            Qk = new Yk.Blob([kk])
          } catch (yk) {
            (Qk = new(Yk.BlobBuilder || Yk.WebKitBlobBuilder || Yk.MozBlobBuilder || Yk.MSBlobBuilder)).append(kk), Qk = Qk.getBlob()
          }
          var wk = Yk.URL || Yk.webkitURL,
            Tk = wk.createObjectURL(Qk),
            ck = new Yk[Rk](Tk, jk);
          return wk.revokeObjectURL(Tk), ck
        } catch (yk) {
          return new Yk[Rk]("data:application/javascript,".concat(encodeURIComponent(kk)), jk)
        }
      } catch (yk) {
        if (!rk) throw Error("Inline worker is not supported");
        return new Yk[Rk](rk, jk)
      }
    }
  },
  41363: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/bloxd_wasm_textures_bg.e49aa7c0ccee4dcd66e8.wasm"
  },
  41356: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      d: () => yk,
      g: () => Uk,
      j: () => Qk
    });
    var rk = jk(3390);
    let Yk = null;

    function Qk() {
      if (null === Yk) {
        const kk = (0, rk.f)((kk => {
          kk()
        }));
        Yk = {
          core: kk,
          optional: kk
        }
      }
    }

    function wk(kk) {
      return (0, rk.f)((Rk => {
        const jk = () => {
          Rk()
        };
        (0, rk.m)(kk, jk, jk)
      }))
    }

    function Tk(kk, Rk) {
      return (0, rk.f)(((jk, Yk) => {
        const Qk = () => {
          let kk;
          try {
            kk = Rk()
          } catch (Qk) {
            return void Yk(Qk)
          }(0, rk.m)(kk, jk, Yk)
        };
        (0, rk.m)(kk, Qk, Qk)
      }))
    }

    function ck(kk) {
      if (null === Yk) return kk();
      const Rk = Tk(Yk.core, kk);
      return Yk.core = wk(Rk), Rk
    }

    function yk(kk) {
      if (null === Yk) return kk();
      const Rk = Yk.optional,
        jk = Tk((0, rk.f)((kk => {
          const jk = () => {
              kk()
            },
            Qk = () => {
              (0, rk.m)((0, rk.f)((kk => {
                const Rk = () => {
                  const jk = Yk?.core;
                  if (void 0 === jk) return void kk();
                  const Qk = () => {
                    Yk?.core === jk ? kk() : Rk()
                  };
                  (0, rk.m)(jk, Qk, Qk)
                };
                Rk()
              })), jk, jk)
            };
          (0, rk.m)(Rk, Qk, Qk)
        })), kk);
      return Yk.optional = wk(jk), jk
    }

    function Uk() {
      return null !== Yk
    }
  },
  10114: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(3373);
    const Yk = {
      bloxd_wasm: () => "98d28265b77a5057e373a661f7a2caa0678147d4d47e3da4620a942b4ed0429d",
      bloxd_wasm_client: () => "cc40583641b5bee0d03c64c3d1a0ef81fd378238a797cf5d20d5ad6349b535f5",
      bloxd_wasm_workers: () => "14ff90a2cf0672bb8906091e2285e1c13241fb57ce88eb51e2b3d8a1fd3a9272",
      bloxd_wasm_models: () => "6b98ce6a128c9a234fc14273598ec118b7ffbe4a697bd5eb6e4c9825a9af51e1",
      bloxd_wasm_webgpu: () => "da83e0b83a9ca19a4500cdd444647d6bed25eacd5af9927dd35f47e3022aa7af",
      bloxd_wasm_webgl: () => "5cfe6f748879e889d8af50f31ee0da7ac8af4bea5e23baa841718d049a3daad8",
      bloxd_wasm_webgl1: () => "57c35e645e7655ace7a199497f3ec667b9519c2f8e40b437d5f5b147ef39391e",
      bloxd_wasm_replay: () => "3ed44889e63edad7fd7cc3effc96a628c53304f539792417fd701bd63b9b2662",
      bloxd_wasm_recorder: () => "8ba45dde72694ba340c2709962dfb03b33930b0677f76dfa4605ba8466e11f60",
      bloxd_wasm_anim: () => "4c020fadd517db97192de43dc408576a662cd60620f91da78aed06591106e044",
      bloxd_wasm_textures: () => "cb0d618701161dd5ebf7e60d031094649b287fc3147a75f27b6993cdf2df5627",
      bloxd_wasm_shader_pack: () => "afa960d6520746def8bc5c13c32ce0538aed015788e3831f5235bf0fbe83d084"
    };
    var Qk = jk(7623);

    function wk(kk, Rk) {
      const jk = Object.prototype.hasOwnProperty.call(Yk, kk) ? Yk[kk]() : void 0;
      if (void 0 !== jk) return {
        sha256: jk,
        onMismatch: () => {
          (0, Qk.o)(kk, Rk)
        },
        onReloaded: () => {
          (0, Qk.o)(kk, "reload")
        }
      };
      throw new rk.j(`${kk} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);