export const id = 187;
export const ids = [187];
export const modules = {
  9864: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      loadPageShaderPackCompiler: () => PJ
    });
    var pI = {};
    iI.r(pI), iI.d(pI, {
      N_: () => rI,
      mG: () => mI,
      default: () => YI,
      b_: () => EI,
      j_: () => gI,
      initSync: () => OI,
      Or: () => wI,
      wG: () => MI,
      f_: () => uI,
      S_: () => xI,
      JN: () => kI,
      T_: () => eI,
      uG: () => PI,
      Y_: () => DI
    });
    class rI {
      static __wrap(II) {
        const JI = Object.create(rI.prototype);
        return JI.__wbg_ptr = II, XI.register(JI, JI.__wbg_ptr, JI), JI
      }
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, XI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        TI.Cbjn(II, 0)
      }
      get R_() {
        let II, JI;
        try {
          const iI = TI.nUQQ(this.__wbg_ptr);
          return II = iI[0], JI = iI[1], yI(iI[0], iI[1])
        } finally {
          TI.zKAN(II, JI, 1)
        }
      }
      get features() {
        const II = TI.zFZc(this.__wbg_ptr);
        var JI = qI(II[0], II[1]);
        return TI.zKAN(II[0], 4 * II[1], 4), JI
      }
      get hooks() {
        const II = TI.lYgW(this.__wbg_ptr);
        var JI = hI(II[0], II[1]).slice();
        return TI.zKAN(II[0], 1 * II[1], 1), JI
      }
      mapValidationMessage(II, JI, iI, pI, rI) {
        let mI, EI;
        try {
          const MI = TI.MrB6(this.__wbg_ptr, II, JI, iI, HI(pI), HI(rI));
          var gI = MI[0],
            wI = MI[1];
          if (MI[3]) throw gI = 0, wI = 0, GI(MI[2]);
          return mI = gI, EI = wI, yI(gI, wI)
        } finally {
          TI.zKAN(mI, EI, 1)
        }
      }
      get moduleCodes() {
        const II = TI.m7FA(this.__wbg_ptr);
        var JI = qI(II[0], II[1]);
        return TI.zKAN(II[0], 4 * II[1], 4), JI
      }
      get Q_() {
        let II, JI;
        try {
          const iI = TI.Nz8j(this.__wbg_ptr);
          return II = iI[0], JI = iI[1], yI(iI[0], iI[1])
        } finally {
          TI.zKAN(II, JI, 1)
        }
      }
      get reads() {
        const II = TI.uUgy(this.__wbg_ptr);
        var JI = qI(II[0], II[1]);
        return TI.zKAN(II[0], 4 * II[1], 4), JI
      }
      get validationModuleCodes() {
        const II = TI.v6iM(this.__wbg_ptr);
        var JI = qI(II[0], II[1]);
        return TI.zKAN(II[0], 4 * II[1], 4), JI
      }
      get validationModuleKeys() {
        const II = TI.jqPR(this.__wbg_ptr);
        var JI = hI(II[0], II[1]).slice();
        return TI.zKAN(II[0], 1 * II[1], 1), JI
      }
      get variantFlags() {
        const II = TI.VMu8(this.__wbg_ptr);
        var JI, iI, pI = (JI = II[0], iI = II[1], JI >>>= 0, (null !== cI && 0 !== cI.byteLength || (cI = new Uint16Array(TI.memory.buffer)), cI).subarray(JI / 2, JI / 2 + iI)).slice();
        return TI.zKAN(II[0], 2 * II[1], 2), pI
      }
      get U_() {
        let II, JI;
        try {
          const iI = TI.WeSc(this.__wbg_ptr);
          return II = iI[0], JI = iI[1], yI(iI[0], iI[1])
        } finally {
          TI.zKAN(II, JI, 1)
        }
      }
    }

    function mI(II, JI, iI, pI, mI, EI, gI) {
      const wI = WI(II, TI.rmq8),
        MI = dI,
        uI = WI(JI, TI.rmq8),
        xI = dI,
        kI = WI(iI, TI.rmq8),
        eI = dI,
        PI = bI(pI, TI.rmq8),
        DI = dI,
        LI = WI(mI, TI.rmq8),
        XI = dI,
        HI = WI(EI, TI.rmq8),
        qI = dI,
        hI = WI(gI, TI.rmq8),
        ZI = dI,
        KI = TI.rs1O(wI, MI, uI, xI, kI, eI, PI, DI, LI, XI, HI, qI, hI, ZI);
      if (KI[2]) throw GI(KI[1]);
      return rI.__wrap(KI[0])
    }

    function EI() {
      const II = TI.HU0H();
      var JI = qI(II[0], II[1]);
      return TI.zKAN(II[0], 4 * II[1], 4), JI
    }

    function gI() {
      const II = TI.v5q2();
      var JI = qI(II[0], II[1]);
      return TI.zKAN(II[0], 4 * II[1], 4), JI
    }

    function wI() {
      TI.qXVR()
    }

    function MI(II, JI, iI, pI, rI) {
      let mI, EI;
      try {
        const MI = WI(II, TI.rmq8),
          uI = dI,
          xI = bI(JI, TI.rmq8),
          kI = dI,
          eI = WI(iI, TI.rmq8),
          PI = dI,
          DI = bI(pI, TI.rmq8),
          LI = dI,
          XI = function(II, JI) {
            const iI = JI(1 * II.length, 1) >>> 0;
            return FI().set(II, iI / 1), dI = II.length, iI
          }(rI, TI.rmq8),
          HI = dI,
          qI = TI.mkPP(MI, uI, xI, kI, eI, PI, DI, LI, XI, HI);
        var gI = qI[0],
          wI = qI[1];
        if (qI[3]) throw gI = 0, wI = 0, GI(qI[2]);
        return mI = gI, EI = wI, yI(gI, wI)
      } finally {
        TI.zKAN(mI, EI, 1)
      }
    }

    function uI() {
      let II, JI;
      try {
        const iI = TI.iOYz();
        return II = iI[0], JI = iI[1], yI(iI[0], iI[1])
      } finally {
        TI.zKAN(II, JI, 1)
      }
    }

    function xI(II) {
      let JI, iI;
      try {
        const mI = TI.xoW1(II);
        var pI = mI[0],
          rI = mI[1];
        if (mI[3]) throw pI = 0, rI = 0, GI(mI[2]);
        return JI = pI, iI = rI, yI(pI, rI)
      } finally {
        TI.zKAN(JI, iI, 1)
      }
    }

    function kI() {
      return TI.IFCZ() >>> 0
    }

    function eI() {
      let II, JI;
      try {
        const iI = TI.n2a2();
        return II = iI[0], JI = iI[1], yI(iI[0], iI[1])
      } finally {
        TI.zKAN(II, JI, 1)
      }
    }

    function PI(II, JI) {
      let iI, pI;
      try {
        const EI = WI(II, TI.rmq8),
          gI = dI,
          wI = bI(JI, TI.rmq8),
          MI = dI,
          uI = TI.W13N(EI, gI, wI, MI);
        var rI = uI[0],
          mI = uI[1];
        if (uI[3]) throw rI = 0, mI = 0, GI(uI[2]);
        return iI = rI, pI = mI, yI(rI, mI)
      } finally {
        TI.zKAN(iI, pI, 1)
      }
    }

    function DI(II) {
      let JI, iI;
      try {
        const mI = TI.kOwV(HI(II));
        var pI = mI[0],
          rI = mI[1];
        if (mI[3]) throw pI = 0, rI = 0, GI(mI[2]);
        return JI = pI, iI = rI, yI(pI, rI)
      } finally {
        TI.zKAN(JI, iI, 1)
      }
    }

    function LI() {
      return {
        __proto__: null,
        Y5jO: {
          __proto__: null,
          LbjR: function(II, JI) {
            return HI(Error(yI(II, JI)))
          },
          S3l0: function(II) {
            return null === NI(II)
          },
          TQAJ: function(II) {
            return "string" === typeof NI(II)
          },
          lI7X: function(II, JI) {
            const iI = NI(JI),
              pI = "string" === typeof iI ? iI : void 0;
            var rI, mI = void 0 === (rI = pI) || null === rI ? 0 : function(II, JI, iI) {
                if (void 0 === iI) {
                  const iI = sI.encode(II),
                    pI = JI(iI.length, 1) >>> 0;
                  return FI().subarray(pI, pI + iI.length).set(iI), dI = iI.length, pI
                }
                let pI = II.length,
                  rI = JI(pI, 1) >>> 0;
                const mI = FI();
                let EI = 0;
                for (; EI < pI; EI++) {
                  const JI = II.charCodeAt(EI);
                  if (JI > 127) break;
                  mI[rI + EI] = JI
                }
                if (EI !== pI) {
                  0 !== EI && (II = II.slice(EI)), rI = iI(rI, pI, pI = EI + 3 * II.length, 1) >>> 0;
                  const JI = FI().subarray(rI + EI, rI + pI);
                  EI += sI.encodeInto(II, JI).written, rI = iI(rI, pI, EI, 1) >>> 0
                }
                return dI = EI, rI
              }(pI, TI.rmq8, TI.RPFx),
              EI = dI;
            KI().setInt32(II + 4, EI, !0), KI().setInt32(II + 0, mI, !0)
          },
          knZj: function(II, JI) {
            throw new Error(yI(II, JI))
          },
          wL87: function(II, JI) {
            return NI(II).charCodeAt(JI >>> 0)
          },
          hS8P: function(II, JI) {
            console.error(yI(II, JI))
          },
          k2AI: function(II) {
            return NI(II).length
          },
          lpuK: function(II, JI) {
            return HI(yI(II, JI))
          },
          CwUo: function(II) {
            GI(II)
          }
        }
      }
    }
    Symbol.dispose && (rI.prototype[Symbol.dispose] = rI.prototype.free);
    const XI = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((II => TI.Cbjn(II, 1)));

    function HI(II) {
      VI === AI.length && AI.push(AI.length + 1);
      const JI = VI;
      return VI = AI[JI], AI[JI] = II, JI
    }

    function qI(II, JI) {
      II >>>= 0;
      const iI = KI(),
        pI = [];
      for (let rI = II; rI < II + 4 * JI; rI += 4) pI.push(GI(iI.getUint32(rI, !0)));
      return pI
    }

    function hI(II, JI) {
      return II >>>= 0, FI().subarray(II / 1, II / 1 + JI)
    }
    let ZI = null;

    function KI() {
      return null !== ZI && ZI.buffer === TI.memory.buffer || (ZI = new DataView(TI.memory.buffer)), ZI
    }

    function yI(II, JI) {
      return function(II, JI) {
        fI += JI, fI >= oI && (jI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), jI.decode(), fI = JI);
        return jI.decode(FI().subarray(II, II + JI))
      }(II >>> 0, JI)
    }
    let cI = null;
    let nI = null;
    let CI = null;

    function FI() {
      return null !== CI && 0 !== CI.byteLength || (CI = new Uint8Array(TI.memory.buffer)), CI
    }

    function NI(II) {
      return AI[II]
    }
    let AI = new Array(1024).fill(void 0);
    AI.push(void 0, null, !0, !1);
    let VI = AI.length;

    function bI(II, JI) {
      const iI = JI(4 * II.length, 4) >>> 0;
      return (null !== nI && 0 !== nI.byteLength || (nI = new Uint32Array(TI.memory.buffer)), nI).set(II, iI / 4), dI = II.length, iI
    }

    function WI(II, JI) {
      const iI = JI(4 * II.length, 4) >>> 0,
        pI = KI();
      for (let rI = 0; rI < II.length; rI++) pI.setUint32(iI + 4 * rI, HI(II[rI]), !0);
      return dI = II.length, iI
    }

    function GI(II) {
      const JI = NI(II);
      return function(II) {
        II < 1028 || (AI[II] = VI, VI = II)
      }(II), JI
    }
    let jI = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    jI.decode();
    const oI = 2146435072;
    let fI = 0;
    const sI = new TextEncoder;
    "encodeInto" in sI || (sI.encodeInto = function(II, JI) {
      const iI = sI.encode(II);
      return JI.set(iI), {
        read: II.length,
        written: iI.length
      }
    });
    let tI, SI, TI, dI = 0;

    function aI(II, JI) {
      return SI = II, TI = II.exports, tI = JI, ZI = null, cI = null, nI = null, CI = null, TI.hH1G(), TI
    }

    function OI(II) {
      if (void 0 !== TI) return TI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JI = LI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return aI(new WebAssembly.Instance(II, JI), II)
    }
    async function YI(II) {
      if (void 0 !== TI) return TI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const JI = LI();
      ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
      const {
        instance: iI,
        module: pI
      } = await async function(II, JI) {
        if ("function" === typeof Response && II instanceof Response) {
          if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(II, JI)
          } catch (iI) {
            if (! function(II) {
                switch (II) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(II.type) || "application/wasm" === II.headers.get("Content-Type")) throw iI;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", iI)
          }
          const pI = await II.arrayBuffer();
          return await WebAssembly.instantiate(pI, JI)
        } {
          const iI = await WebAssembly.instantiate(II, JI);
          return iI instanceof WebAssembly.Instance ? {
            instance: iI,
            module: II
          } : iI
        }
      }(await II, JI);
      return aI(iI, pI)
    }
    var RI = iI(3461),
      QI = iI(9872);
    class UI extends Error {
      stage;
      constructor(II, JI) {
        super((0, RI.u)(II, JI), {
          cause: JI
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = II
      }
    }
    let lI = null,
      vI = null;

    function zI() {
      return lI ? Promise.resolve(lI) : (vI || (vI = async function() {
        let II;
        try {
          II = await (0, RI.y)(new iI.U(iI(9875)), (0, QI.c)("bloxd_wasm_shader_pack", "optional"))
        } catch (JI) {
          throw new UI((0, RI.D)(JI), JI)
        }
        try {
          await YI({
            module_or_path: II
          })
        } catch (JI) {
          throw new UI("instantiate", JI)
        }
        return lI = pI, lI
      }(), vI.then(void 0, (() => {
        vI = null
      }))), vI)
    }
    var BI = iI(9882);

    function IJ(II) {
      let [JI, iI, pI, rI] = II;
      const mI = {
        file: JI,
        line: iI,
        message: pI
      };
      return rI && (mI.variants = rI.map(BI.k)), mI
    }

    function JJ(II) {
      return JSON.parse(II).map(IJ)
    }

    function iJ(II, JI) {
      if (!Number.isInteger(II) || II < 0 || II > 4294967295) throw new Error(`${JI} ${II} is not a whole number from 0 to 4294967295`);
      return II
    }

    function pJ(II) {
      return [II.named.map((II => II.name)), Uint32Array.from(II.named, (II => iJ(II.id, "Texture ID")))]
    }
    const rJ = new WeakMap;
    const mJ = new WeakMap,
      EJ = new WeakSet;

    function gJ(II, JI) {
      if (EJ.has(II)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return JI()
      } catch (iI) {
        throw iI instanceof WebAssembly.RuntimeError && EJ.add(II), iI
      }
    }

    function wJ(II) {
      let JI = mJ.get(II);
      if (!JI) {
        let iI, pI;
        JI = {
          mG: (JI, iI) => gJ(II, (() => function(II, JI, iI) {
            const pI = II.mG(JI.map((II => II.path)), JI.map((II => II.source)), ...pJ(iI), iI.aliases.map((II => II.name)), iI.aliases.map((II => II.texture)), iI.aliases.map((II => II.kind)));
            let rI = !1;
            try {
              const II = pI.validationModuleCodes,
                JI = Array.from(pI.validationModuleKeys, ((JI, iI) => ({
                  key: (0, BI.k)(JI),
                  code: II[iI]
                }))),
                iI = {
                  errors: JJ(pI.R_),
                  offInStrict: JJ(pI.Q_),
                  warnings: JJ(pI.U_),
                  variants: (0, BI.f)(pI),
                  validationModules: JI,
                  features: pI.features
                };
              return JI.forEach(((II, JI) => {
                rJ.set(II, {
                  pack: pI,
                  index: JI
                })
              })), rI = JI.length > 0, iI
            } finally {
              rI || pI.free()
            }
          }(II, JI, iI))),
          mapValidationMessage: (JI, iI) => {
            const pI = rJ.get(JI);
            if (!pI) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return IJ(JSON.parse(gJ(II, (() => pI.pack.mapValidationMessage(pI.index, iI.lineNum, iI.linePos, iI.message, iI.type)))))
          },
          wG: JI => gJ(II, (() => function(II, JI) {
            const iI = new Int32Array(JI.length),
              pI = [];
            return JI.forEach(((II, JI) => {
              iI[JI] = II.variants ? II.variants.length : -1;
              for (const iI of II.variants ?? []) pI.push((0, BI.h)(iI))
            })), JJ(II.wG(JI.map((II => II.file)), Uint32Array.from(JI, (II => iJ(II.line, "Diagnostic line"))), JI.map((II => II.message)), iI, Uint8Array.from(pI)))
          }(II, JI))),
          uG: JI => gJ(II, (() => II.uG(...pJ(JI)))),
          get SHADER_PACK_HEADER_VERSION() {
            return iI ??= gJ(II, (() => II.T_())), iI
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return pI ??= gJ(II, (() => {
              const JI = II.j_();
              return II.b_().map(((II, iI) => ({
                path: II,
                source: JI[iI]
              })))
            })), pI
          },
          Y_: JI => gJ(II, (() => II.Y_(JI))),
          resolveHeader: JI => gJ(II, (() => II.S_((0, BI.h)(JI)))),
          f_: () => gJ(II, (() => II.f_()))
        }, mJ.set(II, JI)
      }
      return JI
    }
    var MJ = iI(6280),
      uJ = iI(1029),
      xJ = iI(5858);
    const kJ = "bloxdShaderPackWasmFailureReported";
    let eJ = null;

    function PJ() {
      return eJ ??= async function() {
        if ("undefined" === typeof WebAssembly) return DJ("unsupported", "This browser has no WebAssembly"), null;
        const II = (0, xJ.d)().then((() => !0), (II => (console.error("Could not load the shader pack textures, so shader packs can't run", II), !1)));
        try {
          await (0, uJ.i)();
          const JI = await async function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zI;
            return wJ(await II())
          }();
          return await II ? JI : null
        } catch (JI) {
          const II = JI instanceof Error ? JI.message : String(JI);
          return DJ(MJ.b[JI instanceof UI ? JI.stage : "instantiate"], II), null
        }
      }(), eJ
    }

    function DJ(II, JI) {
      (0, MJ.f)(kJ, `Shader pack wasm ${II}, so shader packs can't run: ${JI}`, JI, `shader_pack_${II}`)
    }
  },
  9875: (II, JI, iI) => {
    II.exports = iI.p + "static/media/bloxd_wasm_shader_pack_bg.4bf9ffbfb66a01e70160.wasm"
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
  },
  9882: (II, JI, iI) => {
    iI.d(JI, {
      e: () => FI,
      f: () => NI,
      h: () => cI,
      k: () => yI
    });
    var pI = iI(5819);
    const rI = 8,
      mI = 3,
      EI = 1,
      gI = 2,
      wI = 4,
      MI = 8,
      uI = 16,
      xI = 32,
      kI = 64,
      eI = 128,
      PI = 256,
      DI = 512,
      LI = 1024,
      XI = 2048,
      HI = 16384,
      qI = 32768,
      hI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", pI.m, pI.k];

    function ZI(II) {
      if (!II) return 0;
      const JI = hI.indexOf(II);
      if (JI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
      return JI
    }

    function KI(II) {
      if (0 === II) return null;
      const JI = hI[II];
      if (void 0 === JI) throw new Error(`${II} is not a shader pack hook function id`);
      return JI
    }

    function yI(II) {
      const JI = pI.d.length;
      return {
        strict: II >= JI,
        program: pI.d[II % JI]
      }
    }

    function cI(II) {
      return Number(II.strict) * pI.d.length + pI.d.indexOf(II.program)
    }

    function nI(II) {
      return "" === II ? [] : II.split(" ")
    }

    function CI(II) {
      if (null === II) return 0;
      if (II === pI.m) return PI;
      if (II === pI.k) return DI;
      throw new Error(`"${II}" is not what bloxdSky calls`)
    }

    function FI(II) {
      const JI = {
        variantFlags: new Uint16Array(rI),
        hooks: new Uint8Array(rI * mI),
        moduleCodes: Array(rI).fill(""),
        reads: Array(2 * rI).fill("")
      };
      for (const iI of II) {
        const II = cI(iI.key),
          pI = (II, JI) => null === iI.hooks.surface || iI.reads.fragment.includes(II) ? 0 : JI;
        JI.variantFlags[II] = (iI.sceneDepth ? EI : 0) | (iI.movesVertices ? gI : 0) | (iI.sunShadow ? wI : 0) | (iI.airShadow ? MI : 0) | (iI.discards ? uI : 0) | pI("localPosition", xI) | pI("enchantSpeed", kI) | pI("enchantTier", eI) | CI(iI.sky) | (iI.noise ? LI : 0) | (iI.stars ? XI : 0) | (iI.texel ? HI : 0) | (iI.skyCells ? qI : 0), JI.hooks[II * mI] = ZI(iI.hooks.vertex), JI.hooks[II * mI + 1] = ZI(iI.hooks.surface), JI.hooks[II * mI + 2] = ZI(iI.hooks.light), JI.moduleCodes[II] = iI.moduleCode, JI.reads[2 * II] = iI.reads.vertex.join(" "), JI.reads[2 * II + 1] = iI.reads.fragment.join(" ")
      }
      if (II.some((II => void 0 !== II.retryModuleCode))) {
        const iI = Array(rI).fill("");
        for (const JI of II) iI[cI(JI.key)] = JI.retryModuleCode ?? "";
        JI.moduleCodes.push(...iI)
      }
      return JI
    }

    function NI(II) {
      const {
        hooks: JI,
        moduleCodes: iI,
        reads: xI
      } = II;
      return Array.from(II.variantFlags, ((II, kI) => {
        const eI = kI * mI,
          hI = iI[rI + kI];
        return {
          key: yI(kI),
          hooks: {
            vertex: KI(JI[eI]),
            surface: KI(JI[eI + 1]),
            light: KI(JI[eI + 2])
          },
          moduleCode: iI[kI],
          sceneDepth: 0 !== (II & EI),
          sunShadow: 0 !== (II & wI),
          airShadow: 0 !== (II & MI),
          movesVertices: 0 !== (II & gI),
          discards: 0 !== (II & uI),
          sky: 0 !== (II & PI) ? pI.m : 0 !== (II & DI) ? pI.k : null,
          noise: 0 !== (II & LI),
          stars: 0 !== (II & XI),
          texel: 0 !== (II & HI),
          skyCells: 0 !== (II & qI),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(iI[kI]),
          reads: {
            vertex: nI(xI[2 * kI]),
            fragment: nI(xI[2 * kI + 1])
          },
          ...hI ? {
            retryModuleCode: hI
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);