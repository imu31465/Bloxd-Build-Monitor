export const id = 198;
export const ids = [198, 288];
export const modules = {
  38589: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      CAPPED_COUNTS_VISIT_CAP: () => ye,
      reportCappedWasmFailure: () => le,
      reportUncappedWasmFailure: () => te,
      reportWasmCrash: () => qe,
      reportWasmFailure: () => Ye
    });
    var Me = Ne(2429);

    function qe(ee) {
      (0, Me.reportClientError)("wasm_load", ee.message, ee.code)
    }
    const ye = Me.MAX_ERRORS_PER_VISIT - 4;

    function Ye(ee, Pe, Ne, qe) {
      (0, Me.reportClientError)(ee, Pe, Ne, !1, Me.MAX_ERRORS_PER_VISIT, {
        context: qe
      })
    }

    function te(ee, Pe, Ne, qe) {
      (0, Me.reportClientError)(ee, Pe, Ne, !1, 1 / 0, {
        context: qe
      })
    }

    function le(ee, Pe, Ne, qe) {
      (0, Me.reportClientError)(ee, Pe, Ne, !1, ye, {
        context: qe
      })
    }
  },
  41090: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      WasmTextureWorker: () => je
    });
    var Me = Ne(746),
      qe = Ne(6232),
      ye = Ne(41092),
      Ye = Ne.n(ye);

    function te() {
      return Ye()('(()=>{var ee={d:(Pe,Ne)=>{for(var Me in Ne)ee.o(Ne,Me)&&!ee.o(Pe,Me)&&Object.defineProperty(Pe,Me,{enumerable:!0,get:Ne[Me]})},o:(ee,Pe)=>Object.prototype.hasOwnProperty.call(ee,Pe),r:ee=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ee,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ee,"__esModule",{value:!0})}},Pe={};ee.r(Pe),ee.d(Pe,{le:()=>Ne,me:()=>Me,default:()=>Je,initSync:()=>De,We:()=>qe});class Ne{__destroy_into_raw(){const ee=this.__wbg_ptr;return this.__wbg_ptr=0,Ye.unregister(this),ee}free(){const ee=this.__destroy_into_raw();ze.vIih(ee,0)}ve(ee){const Pe=function(ee,Pe){const Ne=Pe(1*ee.length,1)>>>0;return me().set(ee,Ne/1),We=ee.length,Ne}(ee,ze.i5LH),Ne=We;return ze.ysgc(this.__wbg_ptr,Pe,Ne)>>>0}we(){const ee=ze.besI(this.__wbg_ptr);var Pe=te(ee[0],ee[1]).slice();return ze.HVa2(ee[0],4*ee[1],4),Pe}re(){let ee,Pe;try{const Ne=ze.WMBk(this.__wbg_ptr);return ee=Ne[0],Pe=Ne[1],Qe(Ne[0],Ne[1])}finally{ze.HVa2(ee,Pe,1)}}VP(){return ze.WFzA(this.__wbg_ptr)>>>0}pq(){return ze.ZkGc(this.__wbg_ptr)>>>0}sy(){let ee,Pe;try{const Ne=ze.ML95(this.__wbg_ptr);return ee=Ne[0],Pe=Ne[1],Qe(Ne[0],Ne[1])}finally{ze.HVa2(ee,Pe,1)}}qt(){const ee=ze.cQVx(this.__wbg_ptr);var Pe=te(ee[0],ee[1]).slice();return ze.HVa2(ee[0],4*ee[1],4),Pe}At(){const ee=ze.gEaX(this.__wbg_ptr);var Pe,Ne,Me=(Pe=ee[0],Ne=ee[1],Pe>>>=0,se().subarray(Pe/8,Pe/8+Ne)).slice();return ze.HVa2(ee[0],8*ee[1],8),Me}It(){return ze.Mw7Z(this.__wbg_ptr)>>>0}ns(ee){const Pe=ze.AzqV(this.__wbg_ptr,ee);if(Pe[1])throw de(Pe[0])}fs(){ze.czU5(this.__wbg_ptr)}HQ(){ze.U44r(this.__wbg_ptr)}As(){const ee=ze.ipoH(this.__wbg_ptr);if(ee[1])throw de(ee[0])}tx(){return ze.t8ZA(this.__wbg_ptr)>>>0}PQ(){const ee=ze.luaX(this.__wbg_ptr);if(ee[1])throw de(ee[0])}sx(ee,Pe){const Ne=ze.SQZN(this.__wbg_ptr,ee,Pe);if(Ne[1])throw de(Ne[0])}xx(ee){let Pe,Ne;try{const ye=ze.TIaN(this.__wbg_ptr,ee);var Me=ye[0],qe=ye[1];if(ye[3])throw Me=0,qe=0,de(ye[2]);return Pe=Me,Ne=qe,Qe(Me,qe)}finally{ze.HVa2(Pe,Ne,1)}}RR(ee){return ze.XQoG(this.__wbg_ptr,ee)>>>0}LR(ee){return ze.kXIi(this.__wbg_ptr,ee)>>>0}ll(){const ee=ze.CjDW(this.__wbg_ptr);var Pe=te(ee[0],ee[1]).slice();return ze.HVa2(ee[0],4*ee[1],4),Pe}mR(){return 0!==ze.B4mZ(this.__wbg_ptr)}constructor(ee,Pe,Ne,Me,qe,ye){const te=Xe(ee,ze.i5LH,ze.uYWE),le=We,Qe=He(Pe,ze.i5LH),xe=We,Re=function(ee,Pe){const Ne=Pe(8*ee.length,8)>>>0;return se().set(ee,Ne/8),We=ee.length,Ne}(Ne,ze.i5LH),Le=We,me=He(Me,ze.i5LH),he=We,ue=He(qe,ze.i5LH),Ve=We,Fe=ze.jcNf(te,le,Qe,xe,Re,Le,me,he,ue,Ve,ye);if(Fe[2])throw de(Fe[1]);return this.__wbg_ptr=Fe[0],Ye.register(this,this.__wbg_ptr,this),this}hR(){let ee,Pe;try{const Ne=ze.Awjh(this.__wbg_ptr);return ee=Ne[0],Pe=Ne[1],Qe(Ne[0],Ne[1])}finally{ze.HVa2(ee,Pe,1)}}uR(ee,Pe){const Ne=Xe(ee,ze.i5LH,ze.uYWE),Me=We,qe=He(Pe,ze.i5LH),ye=We,Ye=ze.OmGW(this.__wbg_ptr,Ne,Me,qe,ye);if(Ye[1])throw de(Ye[0])}HR(){return ze.hSlN(this.__wbg_ptr)>>>0}XR(){return ze.F5Qt(this.__wbg_ptr)>>>0}XQ(){return ze.Hcht(this.__wbg_ptr)>>>0}us(){return ze.jf7G(this.__wbg_ptr)>>>0}warnings(){let ee,Pe;try{const Ne=ze.y5bc(this.__wbg_ptr);return ee=Ne[0],Pe=Ne[1],Qe(Ne[0],Ne[1])}finally{ze.HVa2(ee,Pe,1)}}}function Me(ee,Pe){const Ne=Xe(ee,ze.i5LH,ze.uYWE),Me=We,qe=ze.iJIN(Ne,Me,Pe);if(qe[1])throw de(qe[0])}function qe(){ze.EqUz()}function ye(){return{__proto__:null,Epm5:{__proto__:null,xUdy:function(ee,Pe){return function(ee){ue===he.length&&he.push(he.length+1);const Pe=ue;return ue=he[Pe],he[Pe]=ee,Pe}(Error(Qe(ee,Pe)))},ImdT:function(ee,Pe){throw new Error(Qe(ee,Pe))},AEID:function(ee,Pe){console.error(Qe(ee,Pe))}}}}Symbol.dispose&&(Ne.prototype[Symbol.dispose]=Ne.prototype.free);const Ye="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((ee=>ze.vIih(ee,1)));function te(ee,Pe){return ee>>>=0,Re().subarray(ee/4,ee/4+Pe)}let le=null;function se(){return null!==le&&0!==le.byteLength||(le=new Float64Array(ze.memory.buffer)),le}function Qe(ee,Pe){return function(ee,Pe){Se+=Pe,Se>=Fe&&(Ve=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Ve.decode(),Se=Pe);return Ve.decode(me().subarray(ee,ee+Pe))}(ee>>>0,Pe)}let xe=null;function Re(){return null!==xe&&0!==xe.byteLength||(xe=new Uint32Array(ze.memory.buffer)),xe}let Le=null;function me(){return null!==Le&&0!==Le.byteLength||(Le=new Uint8Array(ze.memory.buffer)),Le}let he=new Array(1024).fill(void 0);he.push(void 0,null,!0,!1);let ue=he.length;function He(ee,Pe){const Ne=Pe(4*ee.length,4)>>>0;return Re().set(ee,Ne/4),We=ee.length,Ne}function Xe(ee,Pe,Ne){if(void 0===Ne){const Ne=Ze.encode(ee),Me=Pe(Ne.length,1)>>>0;return me().subarray(Me,Me+Ne.length).set(Ne),We=Ne.length,Me}let Me=ee.length,qe=Pe(Me,1)>>>0;const ye=me();let Ye=0;for(;Ye<Me;Ye++){const Pe=ee.charCodeAt(Ye);if(Pe>127)break;ye[qe+Ye]=Pe}if(Ye!==Me){0!==Ye&&(ee=ee.slice(Ye)),qe=Ne(qe,Me,Me=Ye+3*ee.length,1)>>>0;const Pe=me().subarray(qe+Ye,qe+Me);Ye+=Ze.encodeInto(ee,Pe).written,qe=Ne(qe,Me,Ye,1)>>>0}return We=Ye,qe}function de(ee){const Pe=function(ee){return he[ee]}(ee);return function(ee){ee<1028||(he[ee]=ue,ue=ee)}(ee),Pe}let Ve=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Ve.decode();const Fe=2146435072;let Se=0;const Ze=new TextEncoder;"encodeInto"in Ze||(Ze.encodeInto=function(ee,Pe){const Ne=Ze.encode(ee);return Pe.set(Ne),{read:ee.length,written:Ne.length}});let je,Ke,ze,We=0;function ke(ee,Pe){return Ke=ee,ze=ee.exports,je=Pe,le=null,xe=null,Le=null,ze.lqTu(),ze}function De(ee){if(void 0!==ze)return ze;void 0!==ee&&(Object.getPrototypeOf(ee)===Object.prototype?({module:ee}=ee):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const Pe=ye();ee instanceof WebAssembly.Module||(ee=new WebAssembly.Module(ee));return ke(new WebAssembly.Instance(ee,Pe),ee)}async function Je(ee){if(void 0!==ze)return ze;void 0!==ee&&(Object.getPrototypeOf(ee)===Object.prototype?({module_or_path:ee}=ee):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const Pe=ye();("string"===typeof ee||"function"===typeof Request&&ee instanceof Request||"function"===typeof URL&&ee instanceof URL)&&(ee=fetch(ee));const{instance:Ne,module:Me}=await async function(ee,Pe){if("function"===typeof Response&&ee instanceof Response){if(!ee.ok)throw new Error(`failed to fetch Wasm: ${ee.status} ${ee.statusText} fetching \'${ee.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(ee,Pe)}catch(Ne){if(!function(ee){switch(ee){case"basic":case"cors":case"default":return!0}return!1}(ee.type)||"application/wasm"===ee.headers.get("Content-Type"))throw Ne;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",Ne)}const Me=await ee.arrayBuffer();return await WebAssembly.instantiate(Me,Pe)}{const Ne=await WebAssembly.instantiate(ee,Pe);return Ne instanceof WebAssembly.Instance?{instance:Ne,module:ee}:Ne}}(await ee,Pe);return ke(Ne,Me)}let ve=null,pe=null;function Ae(ee){if(null!==pe)throw pe;if(null===ve)try{const{memory:Ne}=De({module:ee});ve={wasm:Pe,memory:Ne}}catch(Ne){throw pe=function(ee,Pe){return new Error(`${ee}: ${Pe instanceof Error?`${Pe.name}: ${Pe.message}`:String(Pe)}`,{cause:Pe})}("instantiate",Ne),pe}return ve}function ne(ee){return ee instanceof Error?ee.message:String(ee)}const Ue=0,we=1,Ee=2,Te=3,oe=4;Error;function ge(ee){return`the texture module didn\'t load (${ne(ee)})`}function Ge(ee){return""===ee?[]:ee.split("\\0")}const re=self;let Be=null,Ce=null,fe=Ue,Ie=0;function ie(ee){const Pe=performance.now();var Ne,Me;(ee!==fe||Pe-Ie>=1e3)&&(fe=ee,Ie=Pe,re.postMessage({type:"progress",stage:ee,wasmBytes:null!==(Ne=null===(Me=Ce)||void 0===Me?void 0:Me.buffer.byteLength)&&void 0!==Ne?Ne:0}))}const{FileReaderSync:Oe}=self;function ce(ee){return(new Oe).readAsDataURL(new Blob([ee],{type:"image/png"}))}function ae(ee,Pe){re.postMessage({type:"sheet",sheet:ee,pixels:Pe},[Pe.buffer])}function be(ee){let Pe;ie(we);try{Pe=Ae(ee.module)}catch(Ye){return void re.postMessage({type:"failed",reason:ge(Ye),moduleLoad:!0})}Ce=Pe.memory,ie(Ee);const{assets:Ne,layerCap:Me,warnings:qe,generator:ye}=function(ee,Pe,Ne,Me,qe,ye,Ye){var te;const{wasm:le,memory:se}=ee,{strings:Qe,blocks:xe,numbers:Re,index:Le,armour:me}=Pe,he=new le.le(Qe,xe,Re,Le,me,Ne),ue=Me.sources.map((ee=>(null===ye||void 0===ye||ye(Ee),he.ve(ee)))),He=new Uint32Array(2*Me.sourceOfName.length);for(const[We,ke]of Me.sourceOfName.entries())He[2*We]=We,He[2*We+1]=ue[ke];he.uR(Me.names,He),null===ye||void 0===ye||ye(Te),he.sx(qe,null!==(te=null===Ye||void 0===Ye?void 0:Ye.layers)&&void 0!==te?te:0),null===ye||void 0===ye||ye(oe);const Xe={};for(const[We,ke]of Ge(he.hR()).entries())null===ye||void 0===ye||ye(oe),Xe[ke]=he.xx(We);const de={},Ve=he.we(),Fe=new Map;for(const[We,ke]of Ge(he.re()).entries()){const ee=Ve[We];Fe.has(ee)||(null===ye||void 0===ye||ye(oe),Fe.set(ee,he.xx(ee))),de[ke]=Fe.get(ee)}he.fs();const Se=Array.from(he.ll()),Ze=[],je=[],Ke=(ee,Pe)=>new Uint8ClampedArray(se.buffer,ee,Pe).slice();if(Ye){for(let ee=0;ee<Se.length;ee++)null===ye||void 0===ye||ye(oe),he.ns(ee),he.As(),Ze.push(Ye.dataUrl(new Uint8Array(se.buffer,he.XQ(),he.XR()))),Ye.onSheet(ee,Ke(he.us(),he.HR()));he.HQ()}const ze=he.tx();for(let We=ze;We<ze+he.pq();We++)null===ye||void 0===ye||ye(oe),Ze.push(he.xx(We)),je.push(Ke(he.LR(We),he.RR(We)));return{assets:{rotatedBlockTextures:Xe,animatedBlockTextures:de,blockAtlasArr:Ze,blockAtlasPixels:je,armourAtlas:he.xx(he.VP()),imagesPerAtlas:Se,blockAtlasWidth:he.It()},layerCap:he.mR()?qe:0,warnings:he.warnings(),generator:he}}(Pe,ee.inputs,ee.isDefaultPack,{sources:ee.sources,names:ee.names,sourceOfName:ee.sourceOfName},ee.maxLayerWidth,ie,ee.sheetLayers>0?{layers:ee.sheetLayers,onSheet:ae,dataUrl:ce}:void 0);Be=ye,re.postMessage({type:"required",assets:Ne,layerCap:Me,warnings:qe},Ne.blockAtlasPixels.map((ee=>ee.buffer)))}self.onmessageerror=()=>{re.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=ee=>{let{data:Pe}=ee;try{"required"===Pe.type?be(Pe):function(){if(!Be)throw new Error("No required assets to follow");const{colours:ee,warnings:Pe}=function(ee){return ee.PQ(),{colours:{blocks:ee.sy(),counts:ee.qt(),values:ee.At()},warnings:ee.warnings()}}(Be);re.postMessage({type:"optional",...ee,warnings:Pe},[ee.counts.buffer,ee.values.buffer])}()}catch(Ne){const ee=ne(Ne),Pe=Ne instanceof WebAssembly.RuntimeError?`wasm trapped (${ee})`:ee;re.postMessage({type:"failed",reason:Pe,stack:Ne instanceof Error?Ne.stack:void 0})}}})();', "Worker", void 0, Ne.p + "generation.worker.f005e2c5.worker.js")
    }
    var le = Ne(3402),
      se = Ne(41106),
      Qe = Ne(10224);
    let xe = null;

    function Re() {
      return xe ??= (async () => (0, se.e)((() => (0, le.v)(new URL(new URL(new Ne.U(Ne(41111)).href, globalThis.location?.href).href), (0, Qe.e)("bloxd_wasm_textures", "optional")))))().catch((ee => {
        throw function(ee, Pe) {
          return new Error(`${ee}: ${Pe instanceof Error?`${Pe.name}: ${Pe.message}`:String(Pe)}`, {
            cause: Pe
          })
        }((0, le.A)(ee), ee)
      })), xe
    }
    var Le = Ne(3393),
      me = (Ne(38589), Ne(6280), Ne(6278));
    Ne(2429), Ne(41098), Ne(41100);
    Ne(1014);

    function he() {
      return "undefined" === typeof WebAssembly
    }
    var ue = Ne(6287),
      He = Ne(6283),
      Xe = Ne(6266);

    function de(ee) {
      return "" === ee ? [] : ee.split("\0")
    }

    function Ve(ee) {
      if ("" !== ee)
        for (const Pe of ee.split("\n")) console.error(Pe)
    }

    function Fe(ee, Pe) {
      return async function(ee, Pe) {
        const Ne = Object.keys(ee),
          Me = [],
          qe = new Map,
          ye = new Uint32Array(Ne.length);
        for (const [Ye, te] of Ne.entries()) {
          const {
            url: Pe
          } = ee[te];
          qe.has(Pe) || (qe.set(Pe, Me.length), Me.push(Pe)), ye[Ye] = qe.get(Pe)
        }
        return {
          sources: await Pe(Me),
          names: Ne.join("\0"),
          sourceOfName: ye
        }
      }(ee, (async ee => {
        const Ne = await async function(ee, Pe) {
          const Ne = new AbortController,
            Me = () => {
              Ne.abort()
            };
          Pe.addEventListener("abort", Me);
          try {
            const Pe = await Promise.all(ee.map((async ee => {
              try {
                const Pe = await fetch(ee, {
                  signal: Ne.signal
                });
                if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
                return [ee, await Pe.blob()]
              } catch (Pe) {
                throw Ne.abort(), new ue.i(ue.h.Fetch, `fetching ${ee} failed: ${(0,He.e)(Pe)}`)
              }
            })));
            return new Map(Pe)
          } finally {
            Pe.removeEventListener("abort", Me)
          }
        }(ee.filter((ee => !ee.startsWith("data:"))), Pe);
        return Promise.all(ee.map((ee => {
          var Pe;
          return (0, Xe.f)(null !== (Pe = Ne.get(ee)) && void 0 !== Pe ? Pe : ee)
        })))
      }))
    }

    function Se(ee, Pe) {
      const Ne = ue.i.from(ee, Pe ? ue.h.Optional : ue.h.Error);
      return Ne.code !== ue.h.Fetch && Ne.code !== ue.h.Error && (0, me.g)(Ne.message), Ne
    }

    function Ze(ee) {
      return ee.message ? new Error(`the texture worker failed: ${ee.message}`) : new ue.i(ue.h.Load, "the texture worker failed to start")
    }
    class je {
      constructor(ee) {
        this.worker = ee, this.failure = void 0, this.abandonStep = null, ee.addEventListener("error", (ee => {
          ee.preventDefault(), this.failure ??= Ze(ee)
        }))
      }
      static async generateRequired(ee, Pe, Ne, ye) {
        let Ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ue.b,
          le = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const se = function() {
          if (he()) return "this browser has no WebAssembly";
          const ee = (0, Le.p)();
          return "compile" === ee || "instantiate" === ee ? `the core wasm didn't load here (${(0,Le.i)()})` : null
        }();
        if (null !== se) throw Se(new ue.i(ue.h.Load, se), !1);
        let Qe;
        const xe = new AbortController;
        try {
          Qe = new je(function() {
            try {
              return new te
            } catch (ee) {
              throw new ue.i(ue.h.Load, `the texture worker failed to start: ${(0,He.e)(ee)}`)
            }
          }());
          const se = Re().catch((ee => {
              throw new ue.i(ue.h.Load, function(ee) {
                return `the texture module didn't load (${(0,He.e)(ee)})`
              }(ee))
            })),
            Le = (async () => {
              const ye = function(ee, Pe, Ne) {
                const Me = [],
                  qe = new Map,
                  ye = ee => {
                    let Pe = qe.get(ee);
                    return void 0 === Pe && (Pe = Me.length, Me.push(ee), qe.set(ee, Pe)), Pe
                  },
                  Ye = [],
                  te = [],
                  le = new Map,
                  se = (ee, Pe) => {
                    const Ne = "object" === typeof ee && null !== ee && "animTextures" in ee ? ee.animTextures : void 0;
                    if (!Array.isArray(Ne) || !Ne.every((ee => "string" === typeof ee))) throw new Error(`Block ${Pe} has textureInfo the encoding doesn't cover`);
                    Ye.push(Ne.length, ...Ne.map(ye))
                  };
                let Qe = 0;
                for (const Le in ee) {
                  const Pe = ee[Le];
                  Ye.push(ye(Le));
                  const Ne = (Pe.transTex ? 1 : 0) | (Pe.dR ? 2 : 0) | (Pe.particlesIgnoreBlack ? 4 : 0),
                    Me = "string" === typeof Pe.itemTexture ? ye(Pe.itemTexture) : 4294967295,
                    qe = `${Ne},${Me}`,
                    xe = Pe.textureInfo,
                    Re = le.get(xe);
                  if ((null === Re || void 0 === Re ? void 0 : Re.fields) !== qe)
                    if (le.set(xe, {
                        entry: Qe++,
                        fields: qe
                      }), Ye.push(1, Ne, Me), "string" === typeof xe) Ye.push(1, ye(xe));
                    else if (Array.isArray(xe)) {
                    Ye.push(3, xe.length);
                    for (const ee of xe) "string" === typeof ee ? Ye.push(0, ye(ee)) : "number" === typeof ee ? (Ye.push(2, te.length), te.push(ee)) : (Ye.push(1), se(ee, Le))
                  } else xe ? (Ye.push(2), se(xe, Le)) : Ye.push(0);
                  else Ye.push(0, Re.entry), Qe++
                }
                const xe = [];
                for (const Le in Pe) xe.push(ye(Le), Pe[Le]);
                const Re = new Uint32Array(Ne.map(ye));
                return {
                  strings: Me.join("\0"),
                  blocks: new Uint32Array(Ye),
                  numbers: new Float64Array(te),
                  index: new Uint32Array(xe),
                  armour: Re
                }
              }(ee, Pe, Me.d.map(qe.e));
              return {
                inputs: ye,
                sources: await Fe(Ne, xe.signal)
              }
            })(),
            [me, {
              inputs: he,
              sources: Xe
            }] = await Promise.all([se, Le]),
            de = [he.blocks.buffer, he.numbers.buffer, he.index.buffer, he.armour.buffer, Xe.sourceOfName.buffer];
          for (const ee of Xe.sources) de.push(ee.buffer);
          const Se = [],
            {
              assets: Ze,
              layerCap: Ke,
              warnings: ze
            } = await Qe.request({
              type: "required",
              module: me,
              inputs: he,
              isDefaultPack: ye,
              maxLayerWidth: Ye,
              sheetLayers: le,
              ...Xe
            }, de, ((ee, Pe) => {
              Se[ee] = Pe
            }));
          return le > 0 && (Ze.blockAtlasPixels = function(ee, Pe) {
            const Ne = [];
            for (let Me = 0; Me < Pe; Me++) {
              const qe = ee[Me];
              if (void 0 === qe) throw new Error(`the texture worker's sheet ${Me} of ${Pe} didn't arrive`);
              Ne.push(qe)
            }
            return Ne
          }(Se, Ze.imagesPerAtlas.length)), Ve(ze), {
            assets: Ze,
            layerCap: Ke,
            worker: Qe
          }
        } catch (Xe) {
          var me;
          throw xe.abort(), null === (me = Qe) || void 0 === me || me.terminate(), Se(Xe, !1)
        }
      }
      async generateOptional() {
        let ee;
        try {
          ee = await this.request({
            type: "optional"
          }, [])
        } catch (Pe) {
          throw Se(Pe, !0)
        } finally {
          this.terminate()
        }
        return Ve(ee.warnings),
          function(ee) {
            let {
              blocks: Pe,
              counts: Ne,
              values: Me
            } = ee;
            const qe = {};
            let ye = 0;
            for (const [Ye, te] of de(Pe).entries()) {
              const ee = [];
              for (let Pe = 0; Pe < Ne[Ye]; Pe++, ye += 3) ee.push([Me[ye], Me[ye + 1], Me[ye + 2]]);
              qe[te] = ee
            }
            return qe
          }(ee)
      }
      terminate() {
        var ee;
        this.worker.terminate(), null === (ee = this.abandonStep) || void 0 === ee || ee.call(this)
      }
      request(ee, Pe, Ne) {
        return new Promise(((Me, qe) => {
          if (void 0 !== this.failure) return void qe(this.failure);
          let ye = ue.l.None,
            Ye = 0,
            te = null;
          const le = () => {
            var ee;
            null === (ee = te) || void 0 === ee || ee.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            le(), qe(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = Pe => {
            let {
              data: se
            } = Pe;
            var Qe;
            if ("progress" === se.type) return ye = se.stage, Ye = se.wasmBytes, void(null === (Qe = te) || void 0 === Qe || Qe.restart(ye === ue.l.Generating ? ue.d : ue.f));
            "sheet" === se.type && Ne ? Ne(se.sheet, se.pixels) : (le(), "failed" === se.type ? qe(se.moduleLoad ? new ue.i(ue.h.Load, se.reason) : function(ee, Pe) {
              let {
                reason: Ne,
                stack: Me
              } = ee;
              const qe = new Error(Ke(Ne, Pe));
              void 0 !== Me && (qe.stack = Me);
              return qe
            }(se, Ye)) : se.type !== ee.type ? qe(new Error(`the texture worker answered ${se.type} to ${ee.type}`)) : Me(se))
          }, this.worker.onerror = ee => {
            le(), qe(Ze(ee))
          }, this.worker.onmessageerror = () => {
            le(), qe(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(ee, Pe), te = (0, ue.p)((() => {
              le();
              const Pe = new ue.i("required" === ee.type ? `${ue.h.Stalled}${ye}` : ue.h.Optional, Ke("the texture worker stopped responding", Ye));
              qe(Pe)
            }))
          } catch (se) {
            le(), qe(se)
          }
        }))
      }
    }

    function Ke(ee, Pe) {
      return Pe > 0 ? `${ee}, its module's memory ${Math.round(Pe/2**20)} MiB` : ee
    }
  },
  41098: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      d: () => qe,
      f: () => ye
    });
    const Me = 1024,
      qe = 1024 * Me;

    function ye(ee) {
      return (ee / qe).toFixed(1)
    }
  },
  41100: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      i: () => ye,
      l: () => se
    });
    var Me = Ne(6);
    const qe = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function ye(ee) {
      if (ee instanceof WebAssembly.RuntimeError) return !0;
      const Pe = ee instanceof Error ? ee.stack : void 0;
      return "string" === typeof Pe && qe.test(Pe)
    }
    const Ye = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function te(ee) {
      var Pe;
      let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ee instanceof Error) || !Ye.test(ee.message)) return {};
      if (!("detached" in Ne)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Me.$)(null === (Pe = (0, Me.Q)(Ne, "detached")) || void 0 === Pe ? void 0 : Pe.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const le = 500;

    function se(ee) {
      let Pe = "[object Object]";
      try {
        Pe = String(ee)
      } catch {}
      if ("[object Object]" !== Pe) return Pe;
      try {
        var Ne, Me;
        return null !== (Ne = null === (Me = JSON.stringify(ee)) || void 0 === Me ? void 0 : Me.slice(0, le)) && void 0 !== Ne ? Ne : Pe
      } catch {
        return Pe
      }
    }
  },
  41092: ee => {
    ee.exports = function(ee, Pe, Ne, Me) {
      var qe = self || window;
      try {
        try {
          var ye;
          try {
            ye = new qe.Blob([ee])
          } catch (se) {
            (ye = new(qe.BlobBuilder || qe.WebKitBlobBuilder || qe.MozBlobBuilder || qe.MSBlobBuilder)).append(ee), ye = ye.getBlob()
          }
          var Ye = qe.URL || qe.webkitURL,
            te = Ye.createObjectURL(ye),
            le = new qe[Pe](te, Ne);
          return Ye.revokeObjectURL(te), le
        } catch (se) {
          return new qe[Pe]("data:application/javascript,".concat(encodeURIComponent(ee)), Ne)
        }
      } catch (se) {
        if (!Me) throw Error("Inline worker is not supported");
        return new qe[Pe](Me, Ne)
      }
    }
  },
  41111: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/bloxd_wasm_textures_bg.1bfee4e8eb1599aac01a.wasm"
  },
  41106: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      i: () => se,
      l: () => Qe,
      p: () => ye
    });
    var Me = Ne(3412);
    let qe = null;

    function ye() {
      if (null === qe) {
        const ee = (0, Me.i)((ee => {
          ee()
        }));
        qe = {
          core: ee,
          optional: ee
        }
      }
    }

    function Ye(ee) {
      return (0, Me.i)((Pe => {
        const Ne = () => {
          Pe()
        };
        (0, Me.t)(ee, Ne, Ne)
      }))
    }

    function te(ee, Pe) {
      return (0, Me.i)(((Ne, qe) => {
        const ye = () => {
          let ee;
          try {
            ee = Pe()
          } catch (ye) {
            return void qe(ye)
          }(0, Me.t)(ee, Ne, qe)
        };
        (0, Me.t)(ee, ye, ye)
      }))
    }

    function le(ee) {
      if (null === qe) return ee();
      const Pe = te(qe.core, ee);
      return qe.core = Ye(Pe), Pe
    }

    function se(ee) {
      if (null === qe) return ee();
      const Pe = qe.optional,
        Ne = te((0, Me.i)((ee => {
          const Ne = () => {
              ee()
            },
            ye = () => {
              (0, Me.t)((0, Me.i)((ee => {
                const Pe = () => {
                  const Ne = qe?.core;
                  if (void 0 === Ne) return void ee();
                  const ye = () => {
                    qe?.core === Ne ? ee() : Pe()
                  };
                  (0, Me.t)(Ne, ye, ye)
                };
                Pe()
              })), Ne, Ne)
            };
          (0, Me.t)(Pe, ye, ye)
        })), ee);
      return qe.optional = Ye(Ne), Ne
    }

    function Qe() {
      return null !== qe
    }
  },
  10224: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(3402);
    const qe = {
      bloxd_wasm: () => "c29cda870fbf8c68c4256b5ea72c13b2b67e5c4b2c167cb6036a7d371e065595",
      bloxd_wasm_client: () => "e316433488805d2c497b619a72c7156abb244aa0cbda935575250f61e6eaa7a0",
      bloxd_wasm_workers: () => "75ca46cf634e7522200aaee11e0b239c751595852561419e0b5d56ef324ede15",
      bloxd_wasm_models: () => "582077d26572e56e7d3c9e2508b97855fc7be2d66b4c521816999b25488b41f6",
      bloxd_wasm_webgpu: () => "57b2d91ff87d1aff48dc696717bdcd8d7b7ccb35eb8152b2dde6821631eb8485",
      bloxd_wasm_webgl: () => "8fe1c74ae90d84f7e5375da766bd11e224e46319ae201902e24cfd85479b9654",
      bloxd_wasm_webgl1: () => "912866e0401b143afb6a5802dd7ca9929468b4b5719dc50ee5dfea682124d788",
      bloxd_wasm_replay: () => "55ea8e13478fe8dc94e9e6b85ec53a948345dbe69be24487aad2d226e2922c34",
      bloxd_wasm_recorder: () => "cdc35545851eb7158cd0db0608dd14827d974fac57bfd0ad96ea36b6da1285d3",
      bloxd_wasm_anim: () => "28862d2ce78c0e16fd17d8ffad415700c021be7f74cdf5781334f547f3d9dd28",
      bloxd_wasm_textures: () => "d457f62bb4b60a6db8d02b7fe0bdfaf67d1383190520ce5b200519f9c93caec7",
      bloxd_wasm_shader_pack: () => "2a1dce98d16f0b33e67c473e7d2d51459807c035552048d268c09d8e34da63b2"
    };
    var ye = Ne(7653);

    function Ye(ee, Pe) {
      const Ne = Object.prototype.hasOwnProperty.call(qe, ee) ? qe[ee]() : void 0;
      if (void 0 !== Ne) return {
        sha256: Ne,
        onMismatch: () => {
          (0, ye.n)(ee, Pe)
        },
        onReloaded: () => {
          (0, ye.n)(ee, "reload")
        }
      };
      throw new Me.e(`${ee} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);