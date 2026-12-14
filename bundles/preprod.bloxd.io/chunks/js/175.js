export const id = 175;
export const ids = [175];
export const modules = {
  9037: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      loadPageShaderPackCompiler: () => Bw
    });
    var dT = {};
    NT.r(dT), NT.d(dT, {
      f_: () => yT,
      VZ: () => rT,
      default: () => JT,
      k_: () => xT,
      U_: () => YT,
      initSync: () => vT,
      sw: () => GT,
      uZ: () => oT,
      l_: () => VT,
      b_: () => hT,
      Fq: () => mT,
      L_: () => WT,
      eZ: () => BT,
      E_: () => FT
    });
    class yT {
      static __wrap(TT) {
        const wT = Object.create(yT.prototype);
        return wT.__wbg_ptr = TT, ST.register(wT, wT.__wbg_ptr, wT), wT
      }
      __destroy_into_raw() {
        const TT = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ST.unregister(this), TT
      }
      free() {
        const TT = this.__destroy_into_raw();
        aT.AOsu(TT, 0)
      }
      get i_() {
        let TT, wT;
        try {
          const NT = aT.LlQK(this.__wbg_ptr);
          return TT = NT[0], wT = NT[1], kT(NT[0], NT[1])
        } finally {
          aT.mwki(TT, wT, 1)
        }
      }
      get features() {
        const TT = aT.gztH(this.__wbg_ptr);
        var wT = DT(TT[0], TT[1]);
        return aT.mwki(TT[0], 4 * TT[1], 4), wT
      }
      get hooks() {
        const TT = aT.Vcvz(this.__wbg_ptr);
        var wT = MT(TT[0], TT[1]).slice();
        return aT.mwki(TT[0], 1 * TT[1], 1), wT
      }
      mapValidationMessage(TT, wT, NT, dT, yT) {
        let rT, xT;
        try {
          const oT = aT.hrP6(this.__wbg_ptr, TT, wT, NT, AT(dT), AT(yT));
          var YT = oT[0],
            GT = oT[1];
          if (oT[3]) throw YT = 0, GT = 0, cT(oT[2]);
          return rT = YT, xT = GT, kT(YT, GT)
        } finally {
          aT.mwki(rT, xT, 1)
        }
      }
      get moduleCodes() {
        const TT = aT.Ija0(this.__wbg_ptr);
        var wT = DT(TT[0], TT[1]);
        return aT.mwki(TT[0], 4 * TT[1], 4), wT
      }
      get j_() {
        let TT, wT;
        try {
          const NT = aT.Feyj(this.__wbg_ptr);
          return TT = NT[0], wT = NT[1], kT(NT[0], NT[1])
        } finally {
          aT.mwki(TT, wT, 1)
        }
      }
      get reads() {
        const TT = aT.VBAh(this.__wbg_ptr);
        var wT = DT(TT[0], TT[1]);
        return aT.mwki(TT[0], 4 * TT[1], 4), wT
      }
      get validationModuleCodes() {
        const TT = aT.ey7u(this.__wbg_ptr);
        var wT = DT(TT[0], TT[1]);
        return aT.mwki(TT[0], 4 * TT[1], 4), wT
      }
      get validationModuleKeys() {
        const TT = aT.KJh1(this.__wbg_ptr);
        var wT = MT(TT[0], TT[1]).slice();
        return aT.mwki(TT[0], 1 * TT[1], 1), wT
      }
      get variantFlags() {
        const TT = aT.zKDk(this.__wbg_ptr);
        var wT, NT, dT = (wT = TT[0], NT = TT[1], wT >>>= 0, (null !== XT && 0 !== XT.byteLength || (XT = new Uint16Array(aT.memory.buffer)), XT).subarray(wT / 2, wT / 2 + NT)).slice();
        return aT.mwki(TT[0], 2 * TT[1], 2), dT
      }
      get P_() {
        let TT, wT;
        try {
          const NT = aT.G48H(this.__wbg_ptr);
          return TT = NT[0], wT = NT[1], kT(NT[0], NT[1])
        } finally {
          aT.mwki(TT, wT, 1)
        }
      }
    }

    function rT(TT, wT, NT, dT, rT, xT, YT) {
      const GT = iT(TT, aT.knaG),
        oT = pT,
        VT = iT(wT, aT.knaG),
        hT = pT,
        mT = iT(NT, aT.knaG),
        WT = pT,
        BT = ET(dT, aT.knaG),
        FT = pT,
        RT = iT(rT, aT.knaG),
        ST = pT,
        AT = iT(xT, aT.knaG),
        DT = pT,
        MT = iT(YT, aT.knaG),
        uT = pT,
        fT = aT.gZ2D(GT, oT, VT, hT, mT, WT, BT, FT, RT, ST, AT, DT, MT, uT);
      if (fT[2]) throw cT(fT[1]);
      return yT.__wrap(fT[0])
    }

    function xT() {
      const TT = aT.CheP();
      var wT = DT(TT[0], TT[1]);
      return aT.mwki(TT[0], 4 * TT[1], 4), wT
    }

    function YT() {
      const TT = aT.Zq3V();
      var wT = DT(TT[0], TT[1]);
      return aT.mwki(TT[0], 4 * TT[1], 4), wT
    }

    function GT() {
      aT.FxcC()
    }

    function oT(TT, wT, NT, dT, yT) {
      let rT, xT;
      try {
        const oT = iT(TT, aT.knaG),
          VT = pT,
          hT = ET(wT, aT.knaG),
          mT = pT,
          WT = iT(NT, aT.knaG),
          BT = pT,
          FT = ET(dT, aT.knaG),
          RT = pT,
          ST = function(TT, wT) {
            const NT = wT(1 * TT.length, 1) >>> 0;
            return bT().set(TT, NT / 1), pT = TT.length, NT
          }(yT, aT.knaG),
          AT = pT,
          DT = aT.jhTr(oT, VT, hT, mT, WT, BT, FT, RT, ST, AT);
        var YT = DT[0],
          GT = DT[1];
        if (DT[3]) throw YT = 0, GT = 0, cT(DT[2]);
        return rT = YT, xT = GT, kT(YT, GT)
      } finally {
        aT.mwki(rT, xT, 1)
      }
    }

    function VT() {
      let TT, wT;
      try {
        const NT = aT.Onkd();
        return TT = NT[0], wT = NT[1], kT(NT[0], NT[1])
      } finally {
        aT.mwki(TT, wT, 1)
      }
    }

    function hT(TT) {
      let wT, NT;
      try {
        const rT = aT.lBjT(TT);
        var dT = rT[0],
          yT = rT[1];
        if (rT[3]) throw dT = 0, yT = 0, cT(rT[2]);
        return wT = dT, NT = yT, kT(dT, yT)
      } finally {
        aT.mwki(wT, NT, 1)
      }
    }

    function mT() {
      return aT.Wgkg() >>> 0
    }

    function WT() {
      let TT, wT;
      try {
        const NT = aT.cxhT();
        return TT = NT[0], wT = NT[1], kT(NT[0], NT[1])
      } finally {
        aT.mwki(TT, wT, 1)
      }
    }

    function BT(TT, wT) {
      let NT, dT;
      try {
        const xT = iT(TT, aT.knaG),
          YT = pT,
          GT = ET(wT, aT.knaG),
          oT = pT,
          VT = aT.wenI(xT, YT, GT, oT);
        var yT = VT[0],
          rT = VT[1];
        if (VT[3]) throw yT = 0, rT = 0, cT(VT[2]);
        return NT = yT, dT = rT, kT(yT, rT)
      } finally {
        aT.mwki(NT, dT, 1)
      }
    }

    function FT(TT) {
      let wT, NT;
      try {
        const rT = aT.pK6i(AT(TT));
        var dT = rT[0],
          yT = rT[1];
        if (rT[3]) throw dT = 0, yT = 0, cT(rT[2]);
        return wT = dT, NT = yT, kT(dT, yT)
      } finally {
        aT.mwki(wT, NT, 1)
      }
    }

    function RT() {
      return {
        __proto__: null,
        jC3l: {
          __proto__: null,
          yGLo: function(TT, wT) {
            return AT(Error(kT(TT, wT)))
          },
          r5OC: function(TT) {
            return null === gT(TT)
          },
          audY: function(TT) {
            return "string" === typeof gT(TT)
          },
          jl40: function(TT, wT) {
            const NT = gT(wT),
              dT = "string" === typeof NT ? NT : void 0;
            var yT, rT = void 0 === (yT = dT) || null === yT ? 0 : function(TT, wT, NT) {
                if (void 0 === NT) {
                  const NT = qT.encode(TT),
                    dT = wT(NT.length, 1) >>> 0;
                  return bT().subarray(dT, dT + NT.length).set(NT), pT = NT.length, dT
                }
                let dT = TT.length,
                  yT = wT(dT, 1) >>> 0;
                const rT = bT();
                let xT = 0;
                for (; xT < dT; xT++) {
                  const wT = TT.charCodeAt(xT);
                  if (wT > 127) break;
                  rT[yT + xT] = wT
                }
                if (xT !== dT) {
                  0 !== xT && (TT = TT.slice(xT)), yT = NT(yT, dT, dT = xT + 3 * TT.length, 1) >>> 0;
                  const wT = bT().subarray(yT + xT, yT + dT);
                  xT += qT.encodeInto(TT, wT).written, yT = NT(yT, dT, xT, 1) >>> 0
                }
                return pT = xT, yT
              }(dT, aT.knaG, aT.FK7B),
              xT = pT;
            fT().setInt32(TT + 4, xT, !0), fT().setInt32(TT + 0, rT, !0)
          },
          rIQi: function(TT, wT) {
            throw new Error(kT(TT, wT))
          },
          tKQk: function(TT, wT) {
            return gT(TT).charCodeAt(wT >>> 0)
          },
          RWhB: function(TT, wT) {
            console.error(kT(TT, wT))
          },
          JDqT: function(TT) {
            return gT(TT).length
          },
          ozyi: function(TT, wT) {
            return AT(kT(TT, wT))
          },
          QXwX: function(TT) {
            cT(TT)
          }
        }
      }
    }
    Symbol.dispose && (yT.prototype[Symbol.dispose] = yT.prototype.free);
    const ST = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((TT => aT.AOsu(TT, 1)));

    function AT(TT) {
      LT === eT.length && eT.push(eT.length + 1);
      const wT = LT;
      return LT = eT[wT], eT[wT] = TT, wT
    }

    function DT(TT, wT) {
      TT >>>= 0;
      const NT = fT(),
        dT = [];
      for (let yT = TT; yT < TT + 4 * wT; yT += 4) dT.push(cT(NT.getUint32(yT, !0)));
      return dT
    }

    function MT(TT, wT) {
      return TT >>>= 0, bT().subarray(TT / 1, TT / 1 + wT)
    }
    let uT = null;

    function fT() {
      return null !== uT && uT.buffer === aT.memory.buffer || (uT = new DataView(aT.memory.buffer)), uT
    }

    function kT(TT, wT) {
      return function(TT, wT) {
        PT += wT, PT >= jT && (KT = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), KT.decode(), PT = wT);
        return KT.decode(bT().subarray(TT, TT + wT))
      }(TT >>> 0, wT)
    }
    let XT = null;
    let UT = null;
    let lT = null;

    function bT() {
      return null !== lT && 0 !== lT.byteLength || (lT = new Uint8Array(aT.memory.buffer)), lT
    }

    function gT(TT) {
      return eT[TT]
    }
    let eT = new Array(1024).fill(void 0);
    eT.push(void 0, null, !0, !1);
    let LT = eT.length;

    function ET(TT, wT) {
      const NT = wT(4 * TT.length, 4) >>> 0;
      return (null !== UT && 0 !== UT.byteLength || (UT = new Uint32Array(aT.memory.buffer)), UT).set(TT, NT / 4), pT = TT.length, NT
    }

    function iT(TT, wT) {
      const NT = wT(4 * TT.length, 4) >>> 0,
        dT = fT();
      for (let yT = 0; yT < TT.length; yT++) dT.setUint32(NT + 4 * yT, AT(TT[yT]), !0);
      return pT = TT.length, NT
    }

    function cT(TT) {
      const wT = gT(TT);
      return function(TT) {
        TT < 1028 || (eT[TT] = LT, LT = TT)
      }(TT), wT
    }
    let KT = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    KT.decode();
    const jT = 2146435072;
    let PT = 0;
    const qT = new TextEncoder;
    "encodeInto" in qT || (qT.encodeInto = function(TT, wT) {
      const NT = qT.encode(TT);
      return wT.set(NT), {
        read: TT.length,
        written: NT.length
      }
    });
    let zT, sT, aT, pT = 0;

    function nT(TT, wT) {
      return sT = TT, aT = TT.exports, zT = wT, uT = null, XT = null, UT = null, lT = null, aT.AwRk(), aT
    }

    function vT(TT) {
      if (void 0 !== aT) return aT;
      void 0 !== TT && (Object.getPrototypeOf(TT) === Object.prototype ? ({
        module: TT
      } = TT) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const wT = RT();
      TT instanceof WebAssembly.Module || (TT = new WebAssembly.Module(TT));
      return nT(new WebAssembly.Instance(TT, wT), TT)
    }
    async function JT(TT) {
      if (void 0 !== aT) return aT;
      void 0 !== TT && (Object.getPrototypeOf(TT) === Object.prototype ? ({
        module_or_path: TT
      } = TT) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const wT = RT();
      ("string" === typeof TT || "function" === typeof Request && TT instanceof Request || "function" === typeof URL && TT instanceof URL) && (TT = fetch(TT));
      const {
        instance: NT,
        module: dT
      } = await async function(TT, wT) {
        if ("function" === typeof Response && TT instanceof Response) {
          if (!TT.ok) throw new Error(`failed to fetch Wasm: ${TT.status} ${TT.statusText} fetching '${TT.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(TT, wT)
          } catch (NT) {
            if (! function(TT) {
                switch (TT) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(TT.type) || "application/wasm" === TT.headers.get("Content-Type")) throw NT;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", NT)
          }
          const dT = await TT.arrayBuffer();
          return await WebAssembly.instantiate(dT, wT)
        } {
          const NT = await WebAssembly.instantiate(TT, wT);
          return NT instanceof WebAssembly.Instance ? {
            instance: NT,
            module: TT
          } : NT
        }
      }(await TT, wT);
      return nT(NT, dT)
    }
    var OT = NT(3213),
      CT = NT(9040);
    class ZT extends Error {
      stage;
      constructor(TT, wT) {
        super((0, OT.E)(TT, wT), {
          cause: wT
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = TT
      }
    }
    let IT = null,
      tT = null;

    function QT() {
      return IT ? Promise.resolve(IT) : (tT || (tT = async function() {
        let TT;
        try {
          TT = await (0, OT.I)(new NT.U(NT(9048)), (0, CT.b)("bloxd_wasm_shader_pack", "optional"))
        } catch (wT) {
          throw new ZT((0, OT.O)(wT), wT)
        }
        try {
          await JT({
            module_or_path: TT
          })
        } catch (wT) {
          throw new ZT("instantiate", wT)
        }
        return IT = dT, IT
      }(), tT.then(void 0, (() => {
        tT = null
      }))), tT)
    }
    var HT = NT(9050);

    function Tw(TT) {
      let [wT, NT, dT, yT] = TT;
      const rT = {
        file: wT,
        line: NT,
        message: dT
      };
      return yT && (rT.variants = yT.map(HT.j)), rT
    }

    function ww(TT) {
      return JSON.parse(TT).map(Tw)
    }

    function Nw(TT, wT) {
      if (!Number.isInteger(TT) || TT < 0 || TT > 4294967295) throw new Error(`${wT} ${TT} is not a whole number from 0 to 4294967295`);
      return TT
    }

    function dw(TT) {
      return [TT.named.map((TT => TT.name)), Uint32Array.from(TT.named, (TT => Nw(TT.id, "Texture ID")))]
    }
    const yw = new WeakMap;
    const rw = new WeakMap,
      xw = new WeakSet;

    function Yw(TT, wT) {
      if (xw.has(TT)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return wT()
      } catch (NT) {
        throw NT instanceof WebAssembly.RuntimeError && xw.add(TT), NT
      }
    }

    function Gw(TT) {
      let wT = rw.get(TT);
      if (!wT) {
        let NT, dT;
        wT = {
          VZ: (wT, NT) => Yw(TT, (() => function(TT, wT, NT) {
            const dT = TT.VZ(wT.map((TT => TT.path)), wT.map((TT => TT.source)), ...dw(NT), NT.aliases.map((TT => TT.name)), NT.aliases.map((TT => TT.texture)), NT.aliases.map((TT => TT.kind)));
            let yT = !1;
            try {
              const TT = dT.validationModuleCodes,
                wT = Array.from(dT.validationModuleKeys, ((wT, NT) => ({
                  key: (0, HT.j)(wT),
                  code: TT[NT]
                }))),
                NT = {
                  errors: ww(dT.i_),
                  offInStrict: ww(dT.j_),
                  warnings: ww(dT.P_),
                  variants: (0, HT.h)(dT),
                  validationModules: wT,
                  features: dT.features
                };
              return wT.forEach(((TT, wT) => {
                yw.set(TT, {
                  pack: dT,
                  index: wT
                })
              })), yT = wT.length > 0, NT
            } finally {
              yT || dT.free()
            }
          }(TT, wT, NT))),
          mapValidationMessage: (wT, NT) => {
            const dT = yw.get(wT);
            if (!dT) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Tw(JSON.parse(Yw(TT, (() => dT.pack.mapValidationMessage(dT.index, NT.lineNum, NT.linePos, NT.message, NT.type)))))
          },
          uZ: wT => Yw(TT, (() => function(TT, wT) {
            const NT = new Int32Array(wT.length),
              dT = [];
            return wT.forEach(((TT, wT) => {
              NT[wT] = TT.variants ? TT.variants.length : -1;
              for (const NT of TT.variants ?? []) dT.push((0, HT.i)(NT))
            })), ww(TT.uZ(wT.map((TT => TT.file)), Uint32Array.from(wT, (TT => Nw(TT.line, "Diagnostic line"))), wT.map((TT => TT.message)), NT, Uint8Array.from(dT)))
          }(TT, wT))),
          eZ: wT => Yw(TT, (() => TT.eZ(...dw(wT)))),
          get SHADER_PACK_HEADER_VERSION() {
            return NT ??= Yw(TT, (() => TT.L_())), NT
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return dT ??= Yw(TT, (() => {
              const wT = TT.U_();
              return TT.k_().map(((TT, NT) => ({
                path: TT,
                source: wT[NT]
              })))
            })), dT
          },
          E_: wT => Yw(TT, (() => TT.E_(wT))),
          resolveHeader: wT => Yw(TT, (() => TT.b_((0, HT.i)(wT)))),
          l_: () => Yw(TT, (() => TT.l_()))
        }, rw.set(TT, wT)
      }
      return wT
    }
    var ow = NT(5774),
      Vw = NT(991),
      hw = NT(5436);
    const mw = "bloxdShaderPackWasmFailureReported";
    let Ww = null;

    function Bw() {
      return Ww ??= async function() {
        if ("undefined" === typeof WebAssembly) return Fw("unsupported", "This browser has no WebAssembly"), null;
        const TT = (0, hw.b)().then((() => !0), (TT => (console.error("Could not load the shader pack textures, so shader packs can't run", TT), !1)));
        try {
          await (0, Vw.f)();
          const wT = await async function() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QT;
            return Gw(await TT())
          }();
          return await TT ? wT : null
        } catch (wT) {
          const TT = wT instanceof Error ? wT.message : String(wT);
          return Fw(ow.e[wT instanceof ZT ? wT.stage : "instantiate"], TT), null
        }
      }(), Ww
    }

    function Fw(TT, wT) {
      (0, ow.j)(mw, `Shader pack wasm ${TT}, so shader packs can't run: ${wT}`, wT, `shader_pack_${TT}`)
    }
  },
  9048: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bloxd_wasm_shader_pack_bg.000222f8f28b0226e3e2.wasm"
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
  },
  9050: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => bT,
      h: () => gT,
      i: () => XT,
      j: () => kT
    });
    var dT = NT(5391);
    const yT = 8,
      rT = 3,
      xT = 1,
      YT = 2,
      GT = 4,
      oT = 8,
      VT = 16,
      hT = 32,
      mT = 64,
      WT = 128,
      BT = 256,
      FT = 512,
      RT = 1024,
      ST = 2048,
      AT = 16384,
      DT = 32768,
      MT = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", dT.i, dT.g];

    function uT(TT) {
      if (!TT) return 0;
      const wT = MT.indexOf(TT);
      if (wT <= 0) throw new Error(`"${TT}" is not a shader pack hook function`);
      return wT
    }

    function fT(TT) {
      if (0 === TT) return null;
      const wT = MT[TT];
      if (void 0 === wT) throw new Error(`${TT} is not a shader pack hook function id`);
      return wT
    }

    function kT(TT) {
      const wT = dT.d.length;
      return {
        strict: TT >= wT,
        program: dT.d[TT % wT]
      }
    }

    function XT(TT) {
      return Number(TT.strict) * dT.d.length + dT.d.indexOf(TT.program)
    }

    function UT(TT) {
      return "" === TT ? [] : TT.split(" ")
    }

    function lT(TT) {
      if (null === TT) return 0;
      if (TT === dT.i) return BT;
      if (TT === dT.g) return FT;
      throw new Error(`"${TT}" is not what bloxdSky calls`)
    }

    function bT(TT) {
      const wT = {
        variantFlags: new Uint16Array(yT),
        hooks: new Uint8Array(yT * rT),
        moduleCodes: Array(yT).fill(""),
        reads: Array(2 * yT).fill("")
      };
      for (const NT of TT) {
        const TT = XT(NT.key),
          dT = (TT, wT) => null === NT.hooks.surface || NT.reads.fragment.includes(TT) ? 0 : wT;
        wT.variantFlags[TT] = (NT.sceneDepth ? xT : 0) | (NT.movesVertices ? YT : 0) | (NT.sunShadow ? GT : 0) | (NT.airShadow ? oT : 0) | (NT.discards ? VT : 0) | dT("localPosition", hT) | dT("enchantSpeed", mT) | dT("enchantTier", WT) | lT(NT.sky) | (NT.noise ? RT : 0) | (NT.stars ? ST : 0) | (NT.texel ? AT : 0) | (NT.skyCells ? DT : 0), wT.hooks[TT * rT] = uT(NT.hooks.vertex), wT.hooks[TT * rT + 1] = uT(NT.hooks.surface), wT.hooks[TT * rT + 2] = uT(NT.hooks.light), wT.moduleCodes[TT] = NT.moduleCode, wT.reads[2 * TT] = NT.reads.vertex.join(" "), wT.reads[2 * TT + 1] = NT.reads.fragment.join(" ")
      }
      if (TT.some((TT => void 0 !== TT.retryModuleCode))) {
        const NT = Array(yT).fill("");
        for (const wT of TT) NT[XT(wT.key)] = wT.retryModuleCode ?? "";
        wT.moduleCodes.push(...NT)
      }
      return wT
    }

    function gT(TT) {
      const {
        hooks: wT,
        moduleCodes: NT,
        reads: hT
      } = TT;
      return Array.from(TT.variantFlags, ((TT, mT) => {
        const WT = mT * rT,
          MT = NT[yT + mT];
        return {
          key: kT(mT),
          hooks: {
            vertex: fT(wT[WT]),
            surface: fT(wT[WT + 1]),
            light: fT(wT[WT + 2])
          },
          moduleCode: NT[mT],
          sceneDepth: 0 !== (TT & xT),
          sunShadow: 0 !== (TT & GT),
          airShadow: 0 !== (TT & oT),
          movesVertices: 0 !== (TT & YT),
          discards: 0 !== (TT & VT),
          sky: 0 !== (TT & BT) ? dT.i : 0 !== (TT & FT) ? dT.g : null,
          noise: 0 !== (TT & RT),
          stars: 0 !== (TT & ST),
          texel: 0 !== (TT & AT),
          skyCells: 0 !== (TT & DT),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(NT[mT]),
          reads: {
            vertex: UT(hT[2 * mT]),
            fragment: UT(hT[2 * mT + 1])
          },
          ...MT ? {
            retryModuleCode: MT
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);