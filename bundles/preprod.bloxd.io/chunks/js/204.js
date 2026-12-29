export const id = 204;
export const ids = [204, 304];
export const modules = {
  42247: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      CAPPED_COUNTS_VISIT_CAP: () => Tk,
      reportCappedWasmFailure: () => Gk,
      reportUncappedWasmFailure: () => ik,
      reportWasmCrash: () => Sk,
      reportWasmFailure: () => wk
    });
    var Xk = Ck(2534);

    function Sk(kk) {
      (0, Xk.reportClientError)("wasm_load", kk.message, kk.code)
    }
    const Tk = Xk.MAX_ERRORS_PER_VISIT - 4;

    function wk(kk, ek, Ck, Sk) {
      (0, Xk.reportClientError)(kk, ek, Ck, !1, Xk.MAX_ERRORS_PER_VISIT, {
        context: Sk
      })
    }

    function ik(kk, ek, Ck, Sk) {
      (0, Xk.reportClientError)(kk, ek, Ck, !1, 1 / 0, {
        context: Sk
      })
    }

    function Gk(kk, ek, Ck, Sk) {
      (0, Xk.reportClientError)(kk, ek, Ck, !1, Tk, {
        context: Sk
      })
    }
  },
  42237: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      WasmTextureWorker: () => pk
    });
    var Xk = Ck(422),
      Sk = Ck(6810),
      Tk = Ck(42245),
      wk = Ck.n(Tk);

    function ik() {
      return wk()('(()=>{var kk={d:(ek,Ck)=>{for(var Xk in Ck)kk.o(Ck,Xk)&&!kk.o(ek,Xk)&&Object.defineProperty(ek,Xk,{enumerable:!0,get:Ck[Xk]})},o:(kk,ek)=>Object.prototype.hasOwnProperty.call(kk,ek),r:kk=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(kk,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(kk,"__esModule",{value:!0})}},ek={};kk.r(ek),kk.d(ek,{we:()=>Ck,le:()=>Xk,default:()=>bk,initSync:()=>qk,re:()=>Sk});class Ck{__destroy_into_raw(){const kk=this.__wbg_ptr;return this.__wbg_ptr=0,wk.unregister(this),kk}free(){const kk=this.__destroy_into_raw();fk.GSxA(kk,0)}We(kk){const ek=function(kk,ek){const Ck=ek(1*kk.length,1)>>>0;return Qk().set(kk,Ck/1),Zk=kk.length,Ck}(kk,fk.JVky),Ck=Zk;return fk.twMI(this.__wbg_ptr,ek,Ck)>>>0}ve(){const kk=fk.CENU(this.__wbg_ptr);var ek=ik(kk[0],kk[1]).slice();return fk.AnQh(kk[0],4*kk[1],4),ek}me(){let kk,ek;try{const Ck=fk.c2Bv(this.__wbg_ptr);return kk=Ck[0],ek=Ck[1],Yk(Ck[0],Ck[1])}finally{fk.AnQh(kk,ek,1)}}GC(){return fk.LaNG(this.__wbg_ptr)>>>0}AC(){return fk.dsss(this.__wbg_ptr)>>>0}LC(){let kk,ek;try{const Ck=fk.dQr5(this.__wbg_ptr);return kk=Ck[0],ek=Ck[1],Yk(Ck[0],Ck[1])}finally{fk.AnQh(kk,ek,1)}}EC(){const kk=fk.O2Ho(this.__wbg_ptr);var ek=ik(kk[0],kk[1]).slice();return fk.AnQh(kk[0],4*kk[1],4),ek}TS(){const kk=fk.wSxk(this.__wbg_ptr);var ek,Ck,Xk=(ek=kk[0],Ck=kk[1],ek>>>=0,Vk().subarray(ek/8,ek/8+Ck)).slice();return fk.AnQh(kk[0],8*kk[1],8),Xk}PS(){return fk.nRgS(this.__wbg_ptr)>>>0}To(kk){const ek=fk.UvVO(this.__wbg_ptr,kk);if(ek[1])throw Ak(ek[0])}io(){fk.ksTT(this.__wbg_ptr)}Lo(){fk.Atyc(this.__wbg_ptr)}So(){const kk=fk.AwGz(this.__wbg_ptr);if(kk[1])throw Ak(kk[0])}LT(){return fk.ykw4(this.__wbg_ptr)>>>0}do(){const kk=fk.ssqf(this.__wbg_ptr);if(kk[1])throw Ak(kk[0])}BT(kk,ek){const Ck=fk.HQLe(this.__wbg_ptr,kk,ek);if(Ck[1])throw Ak(Ck[0])}sw(kk){let ek,Ck;try{const Tk=fk.GhFn(this.__wbg_ptr,kk);var Xk=Tk[0],Sk=Tk[1];if(Tk[3])throw Xk=0,Sk=0,Ak(Tk[2]);return ek=Xk,Ck=Sk,Yk(Xk,Sk)}finally{fk.AnQh(ek,Ck,1)}}fi(kk){return fk.dqHP(this.__wbg_ptr,kk)>>>0}EG(kk){return fk.cdgE(this.__wbg_ptr,kk)>>>0}US(){const kk=fk.y01v(this.__wbg_ptr);var ek=ik(kk[0],kk[1]).slice();return fk.AnQh(kk[0],4*kk[1],4),ek}BG(){return 0!==fk.pJDM(this.__wbg_ptr)}constructor(kk,ek,Ck,Xk,Sk,Tk){const ik=ck(kk,fk.JVky,fk.eopG),Gk=Zk,Yk=xk(ek,fk.JVky),dk=Zk,uk=function(kk,ek){const Ck=ek(8*kk.length,8)>>>0;return Vk().set(kk,Ck/8),Zk=kk.length,Ck}(Ck,fk.JVky),Kk=Zk,Qk=xk(Xk,fk.JVky),Jk=Zk,Pk=xk(Sk,fk.JVky),yk=Zk,Uk=fk.xRpR(ik,Gk,Yk,dk,uk,Kk,Qk,Jk,Pk,yk,Tk);if(Uk[2])throw Ak(Uk[1]);return this.__wbg_ptr=Uk[0],wk.register(this,this.__wbg_ptr,this),this}UV(){let kk,ek;try{const Ck=fk.peqE(this.__wbg_ptr);return kk=Ck[0],ek=Ck[1],Yk(Ck[0],Ck[1])}finally{fk.AnQh(kk,ek,1)}}qd(kk,ek){const Ck=ck(kk,fk.JVky,fk.eopG),Xk=Zk,Sk=xk(ek,fk.JVky),Tk=Zk,wk=fk.WcQp(this.__wbg_ptr,Ck,Xk,Sk,Tk);if(wk[1])throw Ak(wk[0])}bd(){return fk.msTp(this.__wbg_ptr)>>>0}rd(){return fk.mBOy(this.__wbg_ptr)>>>0}Do(){return fk.nXcM(this.__wbg_ptr)>>>0}ES(){return fk.IxMM(this.__wbg_ptr)>>>0}warnings(){let kk,ek;try{const Ck=fk.M9l0(this.__wbg_ptr);return kk=Ck[0],ek=Ck[1],Yk(Ck[0],Ck[1])}finally{fk.AnQh(kk,ek,1)}}}function Xk(kk,ek){const Ck=ck(kk,fk.JVky,fk.eopG),Xk=Zk,Sk=fk.pAF2(Ck,Xk,ek);if(Sk[1])throw Ak(Sk[0])}function Sk(){fk.JnU2()}function Tk(){return{__proto__:null,Xxwb:{__proto__:null,uWbZ:function(kk,ek){return function(kk){Pk===Jk.length&&Jk.push(Jk.length+1);const ek=Pk;return Pk=Jk[ek],Jk[ek]=kk,ek}(Error(Yk(kk,ek)))},detD:function(kk,ek){throw new Error(Yk(kk,ek))},eYQ6:function(kk,ek){console.error(Yk(kk,ek))}}}}Symbol.dispose&&(Ck.prototype[Symbol.dispose]=Ck.prototype.free);const wk="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((kk=>fk.GSxA(kk,1)));function ik(kk,ek){return kk>>>=0,uk().subarray(kk/4,kk/4+ek)}let Gk=null;function Vk(){return null!==Gk&&0!==Gk.byteLength||(Gk=new Float64Array(fk.memory.buffer)),Gk}function Yk(kk,ek){return function(kk,ek){Rk+=ek,Rk>=Uk&&(yk=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),yk.decode(),Rk=ek);return yk.decode(Qk().subarray(kk,kk+ek))}(kk>>>0,ek)}let dk=null;function uk(){return null!==dk&&0!==dk.byteLength||(dk=new Uint32Array(fk.memory.buffer)),dk}let Kk=null;function Qk(){return null!==Kk&&0!==Kk.byteLength||(Kk=new Uint8Array(fk.memory.buffer)),Kk}let Jk=new Array(1024).fill(void 0);Jk.push(void 0,null,!0,!1);let Pk=Jk.length;function xk(kk,ek){const Ck=ek(4*kk.length,4)>>>0;return uk().set(kk,Ck/4),Zk=kk.length,Ck}function ck(kk,ek,Ck){if(void 0===Ck){const Ck=lk.encode(kk),Xk=ek(Ck.length,1)>>>0;return Qk().subarray(Xk,Xk+Ck.length).set(Ck),Zk=Ck.length,Xk}let Xk=kk.length,Sk=ek(Xk,1)>>>0;const Tk=Qk();let wk=0;for(;wk<Xk;wk++){const ek=kk.charCodeAt(wk);if(ek>127)break;Tk[Sk+wk]=ek}if(wk!==Xk){0!==wk&&(kk=kk.slice(wk)),Sk=Ck(Sk,Xk,Xk=wk+3*kk.length,1)>>>0;const ek=Qk().subarray(Sk+wk,Sk+Xk);wk+=lk.encodeInto(kk,ek).written,Sk=Ck(Sk,Xk,wk,1)>>>0}return Zk=wk,Sk}function Ak(kk){const ek=function(kk){return Jk[kk]}(kk);return function(kk){kk<1028||(Jk[kk]=Pk,Pk=kk)}(kk),ek}let yk=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});yk.decode();const Uk=2146435072;let Rk=0;const lk=new TextEncoder;"encodeInto"in lk||(lk.encodeInto=function(kk,ek){const Ck=lk.encode(kk);return ek.set(Ck),{read:kk.length,written:Ck.length}});let pk,nk,fk,Zk=0;function ak(kk,ek){return nk=kk,fk=kk.exports,pk=ek,Gk=null,dk=null,Kk=null,fk.n5hE(),fk}function qk(kk){if(void 0!==fk)return fk;void 0!==kk&&(Object.getPrototypeOf(kk)===Object.prototype?({module:kk}=kk):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const ek=Tk();kk instanceof WebAssembly.Module||(kk=new WebAssembly.Module(kk));return ak(new WebAssembly.Instance(kk,ek),kk)}async function bk(kk){if(void 0!==fk)return fk;void 0!==kk&&(Object.getPrototypeOf(kk)===Object.prototype?({module_or_path:kk}=kk):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const ek=Tk();("string"===typeof kk||"function"===typeof Request&&kk instanceof Request||"function"===typeof URL&&kk instanceof URL)&&(kk=fetch(kk));const{instance:Ck,module:Xk}=await async function(kk,ek){if("function"===typeof Response&&kk instanceof Response){if(!kk.ok)throw new Error(`failed to fetch Wasm: ${kk.status} ${kk.statusText} fetching \'${kk.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(kk,ek)}catch(Ck){if(!function(kk){switch(kk){case"basic":case"cors":case"default":return!0}return!1}(kk.type)||"application/wasm"===kk.headers.get("Content-Type"))throw Ck;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",Ck)}const Xk=await kk.arrayBuffer();return await WebAssembly.instantiate(Xk,ek)}{const Ck=await WebAssembly.instantiate(kk,ek);return Ck instanceof WebAssembly.Instance?{instance:Ck,module:kk}:Ck}}(await kk,ek);return ak(Ck,Xk)}let rk=null,Mk=null;function jk(kk){if(null!==Mk)throw Mk;if(null===rk)try{const{memory:Ck}=qk({module:kk});rk={wasm:ek,memory:Ck}}catch(Ck){throw Mk=function(kk,ek){return new Error(`${kk}: ${ek instanceof Error?`${ek.name}: ${ek.message}`:String(ek)}`,{cause:ek})}("instantiate",Ck),Mk}return rk}function Lk(kk){return kk instanceof Error?kk.message:String(kk)}const zk=0,hk=1,Dk=2,Ek=3,sk=4;Error;function Ik(kk){return`the texture module didn\'t load (${Lk(kk)})`}function tk(kk){return""===kk?[]:kk.split("\\0")}const Wk=self;let Hk=null,vk=null,mk=zk,Ok=0;function gk(kk){const ek=performance.now();var Ck,Xk;(kk!==mk||ek-Ok>=1e3)&&(mk=kk,Ok=ek,Wk.postMessage({type:"progress",stage:kk,wasmBytes:null!==(Ck=null===(Xk=vk)||void 0===Xk?void 0:Xk.buffer.byteLength)&&void 0!==Ck?Ck:0}))}const{FileReaderSync:Nk}=self;function Bk(kk){return(new Nk).readAsDataURL(new Blob([kk],{type:"image/png"}))}function Fk(kk,ek){Wk.postMessage({type:"sheet",sheet:kk,pixels:ek},[ek.buffer])}function ke(kk){let ek;gk(hk);try{ek=jk(kk.module)}catch(wk){return void Wk.postMessage({type:"failed",reason:Ik(wk),moduleLoad:!0})}vk=ek.memory,gk(Dk);const{assets:Ck,layerCap:Xk,warnings:Sk,generator:Tk}=function(kk,ek,Ck,Xk,Sk,Tk,wk){var ik;const{wasm:Gk,memory:Vk}=kk,{strings:Yk,blocks:dk,numbers:uk,index:Kk,armour:Qk}=ek,Jk=new Gk.we(Yk,dk,uk,Kk,Qk,Ck),Pk=Xk.sources.map((kk=>(null===Tk||void 0===Tk||Tk(Dk),Jk.We(kk)))),xk=new Uint32Array(2*Xk.sourceOfName.length);for(const[Zk,ak]of Xk.sourceOfName.entries())xk[2*Zk]=Zk,xk[2*Zk+1]=Pk[ak];Jk.qd(Xk.names,xk),null===Tk||void 0===Tk||Tk(Ek),Jk.BT(Sk,null!==(ik=null===wk||void 0===wk?void 0:wk.layers)&&void 0!==ik?ik:0),null===Tk||void 0===Tk||Tk(sk);const ck={};for(const[Zk,ak]of tk(Jk.UV()).entries())null===Tk||void 0===Tk||Tk(sk),ck[ak]=Jk.sw(Zk);const Ak={},yk=Jk.ve(),Uk=new Map;for(const[Zk,ak]of tk(Jk.me()).entries()){const kk=yk[Zk];Uk.has(kk)||(null===Tk||void 0===Tk||Tk(sk),Uk.set(kk,Jk.sw(kk))),Ak[ak]=Uk.get(kk)}Jk.io();const Rk=Array.from(Jk.US()),lk=[],pk=[],nk=(kk,ek)=>new Uint8ClampedArray(Vk.buffer,kk,ek).slice();if(wk){for(let kk=0;kk<Rk.length;kk++)null===Tk||void 0===Tk||Tk(sk),Jk.To(kk),Jk.So(),lk.push(wk.dataUrl(new Uint8Array(Vk.buffer,Jk.Do(),Jk.rd()))),wk.onSheet(kk,nk(Jk.ES(),Jk.bd()));Jk.Lo()}const fk=Jk.LT();for(let Zk=fk;Zk<fk+Jk.AC();Zk++)null===Tk||void 0===Tk||Tk(sk),lk.push(Jk.sw(Zk)),pk.push(nk(Jk.EG(Zk),Jk.fi(Zk)));return{assets:{rotatedBlockTextures:ck,animatedBlockTextures:Ak,blockAtlasArr:lk,blockAtlasPixels:pk,armourAtlas:Jk.sw(Jk.GC()),imagesPerAtlas:Rk,blockAtlasWidth:Jk.PS()},layerCap:Jk.BG()?Sk:0,warnings:Jk.warnings(),generator:Jk}}(ek,kk.inputs,kk.isDefaultPack,{sources:kk.sources,names:kk.names,sourceOfName:kk.sourceOfName},kk.maxLayerWidth,gk,kk.sheetLayers>0?{layers:kk.sheetLayers,onSheet:Fk,dataUrl:Bk}:void 0);Hk=Tk,Wk.postMessage({type:"required",assets:Ck,layerCap:Xk,warnings:Sk},Ck.blockAtlasPixels.map((kk=>kk.buffer)))}self.onmessageerror=()=>{Wk.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=kk=>{let{data:ek}=kk;try{"required"===ek.type?ke(ek):function(){if(!Hk)throw new Error("No required assets to follow");const{colours:kk,warnings:ek}=function(kk){return kk.do(),{colours:{blocks:kk.LC(),counts:kk.EC(),values:kk.TS()},warnings:kk.warnings()}}(Hk);Wk.postMessage({type:"optional",...kk,warnings:ek},[kk.counts.buffer,kk.values.buffer])}()}catch(Ck){const kk=Lk(Ck),ek=Ck instanceof WebAssembly.RuntimeError?`wasm trapped (${kk})`:kk;Wk.postMessage({type:"failed",reason:ek,stack:Ck instanceof Error?Ck.stack:void 0})}}})();', "Worker", void 0, Ck.p + "generation.worker.ff152980.worker.js")
    }
    var Gk = Ck(3577),
      Vk = Ck(42263),
      Yk = Ck(11170);
    let dk = null;

    function uk() {
      return dk ??= (async () => (0, Vk.b)((() => (0, Gk.A)(new URL(new URL(new Ck.U(Ck(42266)).href, globalThis.location?.href).href), (0, Yk.e)("bloxd_wasm_textures", "optional")))))().catch((kk => {
        throw function(kk, ek) {
          return new Error(`${kk}: ${ek instanceof Error?`${ek.name}: ${ek.message}`:String(ek)}`, {
            cause: ek
          })
        }((0, Gk.I)(kk), kk)
      })), dk
    }
    var Kk = Ck(3568),
      Qk = (Ck(42247), Ck(6867), Ck(6865));
    Ck(2534), Ck(42255), Ck(42258);
    Ck(990);

    function Jk() {
      return "undefined" === typeof WebAssembly
    }
    var Pk = Ck(6871),
      xk = Ck(6869),
      ck = Ck(6846);

    function Ak(kk) {
      return "" === kk ? [] : kk.split("\0")
    }

    function yk(kk) {
      if ("" !== kk)
        for (const ek of kk.split("\n")) console.error(ek)
    }

    function Uk(kk, ek) {
      return async function(kk, ek) {
        const Ck = Object.keys(kk),
          Xk = [],
          Sk = new Map,
          Tk = new Uint32Array(Ck.length);
        for (const [wk, ik] of Ck.entries()) {
          const {
            url: ek
          } = kk[ik];
          Sk.has(ek) || (Sk.set(ek, Xk.length), Xk.push(ek)), Tk[wk] = Sk.get(ek)
        }
        return {
          sources: await ek(Xk),
          names: Ck.join("\0"),
          sourceOfName: Tk
        }
      }(kk, (async kk => {
        const Ck = await async function(kk, ek) {
          const Ck = new AbortController,
            Xk = () => {
              Ck.abort()
            };
          ek.addEventListener("abort", Xk);
          try {
            const ek = await Promise.all(kk.map((async kk => {
              try {
                const ek = await fetch(kk, {
                  signal: Ck.signal
                });
                if (!ek.ok) throw new Error(`HTTP ${ek.status}`);
                return [kk, await ek.blob()]
              } catch (ek) {
                throw Ck.abort(), new Pk.j(Pk.i.Fetch, `fetching ${kk} failed: ${(0,xk.i)(ek)}`)
              }
            })));
            return new Map(ek)
          } finally {
            ek.removeEventListener("abort", Xk)
          }
        }(kk.filter((kk => !kk.startsWith("data:"))), ek);
        return Promise.all(kk.map((kk => {
          var ek;
          return (0, ck.f)(null !== (ek = Ck.get(kk)) && void 0 !== ek ? ek : kk)
        })))
      }))
    }

    function Rk(kk, ek) {
      const Ck = Pk.j.from(kk, ek ? Pk.i.Optional : Pk.i.Error);
      return Ck.code !== Pk.i.Fetch && Ck.code !== Pk.i.Error && (0, Qk.i)(Ck.message), Ck
    }

    function lk(kk) {
      return kk.message ? new Error(`the texture worker failed: ${kk.message}`) : new Pk.j(Pk.i.Load, "the texture worker failed to start")
    }
    class pk {
      constructor(kk) {
        this.worker = kk, this.failure = void 0, this.abandonStep = null, kk.addEventListener("error", (kk => {
          kk.preventDefault(), this.failure ??= lk(kk)
        }))
      }
      static async generateRequired(kk, ek, Ck, Tk) {
        let wk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Pk.c,
          Gk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Vk = function() {
          if (Jk()) return "this browser has no WebAssembly";
          const kk = (0, Kk.l)();
          return "compile" === kk || "instantiate" === kk ? `the core wasm didn't load here (${(0,Kk.e)()})` : null
        }();
        if (null !== Vk) throw Rk(new Pk.j(Pk.i.Load, Vk), !1);
        let Yk;
        const dk = new AbortController;
        try {
          Yk = new pk(function() {
            try {
              return new ik
            } catch (kk) {
              throw new Pk.j(Pk.i.Load, `the texture worker failed to start: ${(0,xk.i)(kk)}`)
            }
          }());
          const Vk = uk().catch((kk => {
              throw new Pk.j(Pk.i.Load, function(kk) {
                return `the texture module didn't load (${(0,xk.i)(kk)})`
              }(kk))
            })),
            Kk = (async () => {
              const Tk = function(kk, ek, Ck) {
                const Xk = [],
                  Sk = new Map,
                  Tk = kk => {
                    let ek = Sk.get(kk);
                    return void 0 === ek && (ek = Xk.length, Xk.push(kk), Sk.set(kk, ek)), ek
                  },
                  wk = [],
                  ik = [],
                  Gk = new Map,
                  Vk = (kk, ek) => {
                    const Ck = "object" === typeof kk && null !== kk && "animTextures" in kk ? kk.animTextures : void 0;
                    if (!Array.isArray(Ck) || !Ck.every((kk => "string" === typeof kk))) throw new Error(`Block ${ek} has textureInfo the encoding doesn't cover`);
                    wk.push(Ck.length, ...Ck.map(Tk))
                  };
                let Yk = 0;
                for (const Kk in kk) {
                  const ek = kk[Kk];
                  wk.push(Tk(Kk));
                  const Ck = (ek.transTex ? 1 : 0) | (ek.Md ? 2 : 0) | (ek.particlesIgnoreBlack ? 4 : 0),
                    Xk = "string" === typeof ek.itemTexture ? Tk(ek.itemTexture) : 4294967295,
                    Sk = `${Ck},${Xk}`,
                    dk = ek.textureInfo,
                    uk = Gk.get(dk);
                  if ((null === uk || void 0 === uk ? void 0 : uk.fields) !== Sk)
                    if (Gk.set(dk, {
                        entry: Yk++,
                        fields: Sk
                      }), wk.push(1, Ck, Xk), "string" === typeof dk) wk.push(1, Tk(dk));
                    else if (Array.isArray(dk)) {
                    wk.push(3, dk.length);
                    for (const kk of dk) "string" === typeof kk ? wk.push(0, Tk(kk)) : "number" === typeof kk ? (wk.push(2, ik.length), ik.push(kk)) : (wk.push(1), Vk(kk, Kk))
                  } else dk ? (wk.push(2), Vk(dk, Kk)) : wk.push(0);
                  else wk.push(0, uk.entry), Yk++
                }
                const dk = [];
                for (const Kk in ek) dk.push(Tk(Kk), ek[Kk]);
                const uk = new Uint32Array(Ck.map(Tk));
                return {
                  strings: Xk.join("\0"),
                  blocks: new Uint32Array(wk),
                  numbers: new Float64Array(ik),
                  index: new Uint32Array(dk),
                  armour: uk
                }
              }(kk, ek, Xk.g.map(Sk.d));
              return {
                inputs: Tk,
                sources: await Uk(Ck, dk.signal)
              }
            })(),
            [Qk, {
              inputs: Jk,
              sources: ck
            }] = await Promise.all([Vk, Kk]),
            Ak = [Jk.blocks.buffer, Jk.numbers.buffer, Jk.index.buffer, Jk.armour.buffer, ck.sourceOfName.buffer];
          for (const kk of ck.sources) Ak.push(kk.buffer);
          const Rk = [],
            {
              assets: lk,
              layerCap: nk,
              warnings: fk
            } = await Yk.request({
              type: "required",
              module: Qk,
              inputs: Jk,
              isDefaultPack: Tk,
              maxLayerWidth: wk,
              sheetLayers: Gk,
              ...ck
            }, Ak, ((kk, ek) => {
              Rk[kk] = ek
            }));
          return Gk > 0 && (lk.blockAtlasPixels = function(kk, ek) {
            const Ck = [];
            for (let Xk = 0; Xk < ek; Xk++) {
              const Sk = kk[Xk];
              if (void 0 === Sk) throw new Error(`the texture worker's sheet ${Xk} of ${ek} didn't arrive`);
              Ck.push(Sk)
            }
            return Ck
          }(Rk, lk.imagesPerAtlas.length)), yk(fk), {
            assets: lk,
            layerCap: nk,
            worker: Yk
          }
        } catch (ck) {
          var Qk;
          throw dk.abort(), null === (Qk = Yk) || void 0 === Qk || Qk.terminate(), Rk(ck, !1)
        }
      }
      async generateOptional() {
        let kk;
        try {
          kk = await this.request({
            type: "optional"
          }, [])
        } catch (ek) {
          throw Rk(ek, !0)
        } finally {
          this.terminate()
        }
        return yk(kk.warnings),
          function(kk) {
            let {
              blocks: ek,
              counts: Ck,
              values: Xk
            } = kk;
            const Sk = {};
            let Tk = 0;
            for (const [wk, ik] of Ak(ek).entries()) {
              const kk = [];
              for (let ek = 0; ek < Ck[wk]; ek++, Tk += 3) kk.push([Xk[Tk], Xk[Tk + 1], Xk[Tk + 2]]);
              Sk[ik] = kk
            }
            return Sk
          }(kk)
      }
      terminate() {
        var kk;
        this.worker.terminate(), null === (kk = this.abandonStep) || void 0 === kk || kk.call(this)
      }
      request(kk, ek, Ck) {
        return new Promise(((Xk, Sk) => {
          if (void 0 !== this.failure) return void Sk(this.failure);
          let Tk = Pk.m.None,
            wk = 0,
            ik = null;
          const Gk = () => {
            var kk;
            null === (kk = ik) || void 0 === kk || kk.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            Gk(), Sk(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = ek => {
            let {
              data: Vk
            } = ek;
            var Yk;
            if ("progress" === Vk.type) return Tk = Vk.stage, wk = Vk.wasmBytes, void(null === (Yk = ik) || void 0 === Yk || Yk.restart(Tk === Pk.m.Generating ? Pk.d : Pk.e));
            "sheet" === Vk.type && Ck ? Ck(Vk.sheet, Vk.pixels) : (Gk(), "failed" === Vk.type ? Sk(Vk.moduleLoad ? new Pk.j(Pk.i.Load, Vk.reason) : function(kk, ek) {
              let {
                reason: Ck,
                stack: Xk
              } = kk;
              const Sk = new Error(nk(Ck, ek));
              void 0 !== Xk && (Sk.stack = Xk);
              return Sk
            }(Vk, wk)) : Vk.type !== kk.type ? Sk(new Error(`the texture worker answered ${Vk.type} to ${kk.type}`)) : Xk(Vk))
          }, this.worker.onerror = kk => {
            Gk(), Sk(lk(kk))
          }, this.worker.onmessageerror = () => {
            Gk(), Sk(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(kk, ek), ik = (0, Pk.n)((() => {
              Gk();
              const ek = new Pk.j("required" === kk.type ? `${Pk.i.Stalled}${Tk}` : Pk.i.Optional, nk("the texture worker stopped responding", wk));
              Sk(ek)
            }))
          } catch (Vk) {
            Gk(), Sk(Vk)
          }
        }))
      }
    }

    function nk(kk, ek) {
      return ek > 0 ? `${kk}, its module's memory ${Math.round(ek/2**20)} MiB` : kk
    }
  },
  42255: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Sk,
      j: () => Tk
    });
    const Xk = 1024,
      Sk = 1024 * Xk;

    function Tk(kk) {
      return (kk / Sk).toFixed(1)
    }
  },
  42258: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      f: () => Tk,
      h: () => Vk
    });
    var Xk = Ck(6);
    const Sk = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Tk(kk) {
      if (kk instanceof WebAssembly.RuntimeError) return !0;
      const ek = kk instanceof Error ? kk.stack : void 0;
      return "string" === typeof ek && Sk.test(ek)
    }
    const wk = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function ik(kk) {
      var ek;
      let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(kk instanceof Error) || !wk.test(kk.message)) return {};
      if (!("detached" in Ck)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Xk._)(null === (ek = (0, Xk.O)(Ck, "detached")) || void 0 === ek ? void 0 : ek.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Gk = 500;

    function Vk(kk) {
      let ek = "[object Object]";
      try {
        ek = String(kk)
      } catch {}
      if ("[object Object]" !== ek) return ek;
      try {
        var Ck, Xk;
        return null !== (Ck = null === (Xk = JSON.stringify(kk)) || void 0 === Xk ? void 0 : Xk.slice(0, Gk)) && void 0 !== Ck ? Ck : ek
      } catch {
        return ek
      }
    }
  },
  42245: kk => {
    kk.exports = function(kk, ek, Ck, Xk) {
      var Sk = self || window;
      try {
        try {
          var Tk;
          try {
            Tk = new Sk.Blob([kk])
          } catch (Vk) {
            (Tk = new(Sk.BlobBuilder || Sk.WebKitBlobBuilder || Sk.MozBlobBuilder || Sk.MSBlobBuilder)).append(kk), Tk = Tk.getBlob()
          }
          var wk = Sk.URL || Sk.webkitURL,
            ik = wk.createObjectURL(Tk),
            Gk = new Sk[ek](ik, Ck);
          return wk.revokeObjectURL(ik), Gk
        } catch (Vk) {
          return new Sk[ek]("data:application/javascript,".concat(encodeURIComponent(kk)), Ck)
        }
      } catch (Vk) {
        if (!Xk) throw Error("Inline worker is not supported");
        return new Sk[ek](Xk, Ck)
      }
    }
  },
  42266: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/bloxd_wasm_textures_bg.37613a546c59fdcb572a.wasm"
  },
  42263: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk,
      f: () => Vk,
      g: () => Yk,
      i: () => Tk
    });
    var Xk = Ck(3589);
    let Sk = null;

    function Tk() {
      if (null === Sk) {
        const kk = (0, Xk.j)((kk => {
          kk()
        }));
        Sk = {
          core: kk,
          optional: kk
        }
      }
    }

    function wk(kk) {
      return (0, Xk.j)((ek => {
        const Ck = () => {
          ek()
        };
        (0, Xk.w)(kk, Ck, Ck)
      }))
    }

    function ik(kk, ek) {
      return (0, Xk.j)(((Ck, Sk) => {
        const Tk = () => {
          let kk;
          try {
            kk = ek()
          } catch (Tk) {
            return void Sk(Tk)
          }(0, Xk.w)(kk, Ck, Sk)
        };
        (0, Xk.w)(kk, Tk, Tk)
      }))
    }

    function Gk(kk) {
      if (null === Sk) return kk();
      const ek = ik(Sk.core, kk);
      return Sk.core = wk(ek), ek
    }

    function Vk(kk) {
      if (null === Sk) return kk();
      const ek = Sk.optional,
        Ck = ik((0, Xk.j)((kk => {
          const Ck = () => {
              kk()
            },
            Tk = () => {
              (0, Xk.w)((0, Xk.j)((kk => {
                const ek = () => {
                  const Ck = Sk?.core;
                  if (void 0 === Ck) return void kk();
                  const Tk = () => {
                    Sk?.core === Ck ? kk() : ek()
                  };
                  (0, Xk.w)(Ck, Tk, Tk)
                };
                ek()
              })), Ck, Ck)
            };
          (0, Xk.w)(ek, Tk, Tk)
        })), kk);
      return Sk.optional = wk(Ck), Ck
    }

    function Yk() {
      return null !== Sk
    }
  },
  11170: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(3577);
    const Sk = {
      bloxd_wasm: () => "cd6b65ef8eb1bb525436170e82a613fdef2fff4e1605b43996409ba184d6341f",
      bloxd_wasm_client: () => "e8e8a939e9f021a7f5cb93f2705dc54df721e1ba0bfdf1e28b443f60d88d1ee1",
      bloxd_wasm_workers: () => "7a5fba7941cde981cad57abd31125168ce979e34181722c87450787f51820cda",
      bloxd_wasm_models: () => "09c721fc042ff4097c6a5bc0760d74e2cb7cc16a6d8f5606feb26e2cc79c67ea",
      bloxd_wasm_webgpu: () => "b4d4a9337baeb03c413a5f17b4d005ab0db51da7fad5406f5c777764ab9af8d7",
      bloxd_wasm_webgl: () => "e02289e51d56dc99bea9bb587ab7582d2634f1f415c2dc4689cb681fa39bb5e7",
      bloxd_wasm_webgl1: () => "5bbaccf108313fa647c671324e5e13aececfb33a2e0d9e8615bcc12e618ee86c",
      bloxd_wasm_replay: () => "07fef42ee00d9658f761eb51f4011369097de41bdc50d761ab5b169a8574d958",
      bloxd_wasm_recorder: () => "696de35c07f370411cdc9f148fdd0e34b294f5f92401a492c759f6973ba0ff83",
      bloxd_wasm_anim: () => "c2847c50c0e045f375a2bb175de4b996f82cd196b8fc5112878584a23c4de6ba",
      bloxd_wasm_textures: () => "cb9a89af62fa37a3f763251f9980fc1ad48591d82455f98f3a6960d3a8763cc3",
      bloxd_wasm_shader_pack: () => "741492660518dcdeea4eacabb78f0ddc435b5ec69cd94689c639dfd11667ea40"
    };
    var Tk = Ck(8340);

    function wk(kk, ek) {
      const Ck = Object.prototype.hasOwnProperty.call(Sk, kk) ? Sk[kk]() : void 0;
      if (void 0 !== Ck) return {
        sha256: Ck,
        onMismatch: () => {
          (0, Tk.k)(kk, ek)
        },
        onReloaded: () => {
          (0, Tk.k)(kk, "reload")
        }
      };
      throw new Xk.h(`${kk} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);