export const id = 163;
export const ids = [163];
export const modules = {
  9100: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      loadPageShaderPackCompiler: () => Bn
    });
    var tN = {};
    eN.r(tN), eN.d(tN, {
      MuN: () => ON,
      Tm: () => VN,
      default: () => aN,
      DuN: () => uN,
      puN: () => KN,
      initSync: () => xN,
      OF: () => HN,
      vuN: () => FN,
      IuN: () => fN,
      SuN: () => rN,
      Uy: () => dN,
      kuN: () => LN,
      Jm: () => BN,
      UuN: () => jN
    });
    class ON {
      static __wrap(NN) {
        const nN = Object.create(ON.prototype);
        return nN.__wbg_ptr = NN, hN.register(nN, nN.__wbg_ptr, nN), nN
      }
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, hN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        UN.YrxW(NN, 0)
      }
      get QuN() {
        let NN, nN;
        try {
          const eN = UN.T4p5(this.__wbg_ptr);
          return NN = eN[0], nN = eN[1], iN(eN[0], eN[1])
        } finally {
          UN.oyI3(NN, nN, 1)
        }
      }
      get features() {
        const NN = UN.jA9K(this.__wbg_ptr);
        var nN = XN(NN[0], NN[1]);
        return UN.oyI3(NN[0], 4 * NN[1], 4), nN
      }
      get hooks() {
        const NN = UN.c33G(this.__wbg_ptr);
        var nN = YN(NN[0], NN[1]).slice();
        return UN.oyI3(NN[0], 1 * NN[1], 1), nN
      }
      mapValidationMessage(NN, nN, eN, tN, ON) {
        let VN, uN;
        try {
          const FN = UN.yxjy(this.__wbg_ptr, NN, nN, eN, RN(tN), RN(ON));
          var KN = FN[0],
            HN = FN[1];
          if (FN[3]) throw KN = 0, HN = 0, MN(FN[2]);
          return VN = KN, uN = HN, iN(KN, HN)
        } finally {
          UN.oyI3(VN, uN, 1)
        }
      }
      get moduleCodes() {
        const NN = UN.ggi5(this.__wbg_ptr);
        var nN = XN(NN[0], NN[1]);
        return UN.oyI3(NN[0], 4 * NN[1], 4), nN
      }
      get luN() {
        let NN, nN;
        try {
          const eN = UN.uTg6(this.__wbg_ptr);
          return NN = eN[0], nN = eN[1], iN(eN[0], eN[1])
        } finally {
          UN.oyI3(NN, nN, 1)
        }
      }
      get reads() {
        const NN = UN.qqYc(this.__wbg_ptr);
        var nN = XN(NN[0], NN[1]);
        return UN.oyI3(NN[0], 4 * NN[1], 4), nN
      }
      get validationModuleCodes() {
        const NN = UN.SvTC(this.__wbg_ptr);
        var nN = XN(NN[0], NN[1]);
        return UN.oyI3(NN[0], 4 * NN[1], 4), nN
      }
      get validationModuleKeys() {
        const NN = UN.upNQ(this.__wbg_ptr);
        var nN = YN(NN[0], NN[1]).slice();
        return UN.oyI3(NN[0], 1 * NN[1], 1), nN
      }
      get variantFlags() {
        const NN = UN.eFyX(this.__wbg_ptr);
        var nN, eN, tN = (nN = NN[0], eN = NN[1], nN >>>= 0, (null !== wN && 0 !== wN.byteLength || (wN = new Uint16Array(UN.memory.buffer)), wN).subarray(nN / 2, nN / 2 + eN)).slice();
        return UN.oyI3(NN[0], 2 * NN[1], 2), tN
      }
      get xuN() {
        let NN, nN;
        try {
          const eN = UN.MHFR(this.__wbg_ptr);
          return NN = eN[0], nN = eN[1], iN(eN[0], eN[1])
        } finally {
          UN.oyI3(NN, nN, 1)
        }
      }
    }

    function VN(NN, nN, eN, tN, VN, uN, KN) {
      const HN = CN(NN, UN.FsDc),
        FN = QN,
        fN = CN(nN, UN.FsDc),
        rN = QN,
        dN = CN(eN, UN.FsDc),
        LN = QN,
        BN = yN(tN, UN.FsDc),
        jN = QN,
        TN = CN(VN, UN.FsDc),
        hN = QN,
        RN = CN(uN, UN.FsDc),
        XN = QN,
        YN = CN(KN, UN.FsDc),
        gN = QN,
        JN = UN.KiE5(HN, FN, fN, rN, dN, LN, BN, jN, TN, hN, RN, XN, YN, gN);
      if (JN[2]) throw MN(JN[1]);
      return ON.__wrap(JN[0])
    }

    function uN() {
      const NN = UN.x44h();
      var nN = XN(NN[0], NN[1]);
      return UN.oyI3(NN[0], 4 * NN[1], 4), nN
    }

    function KN() {
      const NN = UN.SFaL();
      var nN = XN(NN[0], NN[1]);
      return UN.oyI3(NN[0], 4 * NN[1], 4), nN
    }

    function HN() {
      UN.bYFj()
    }

    function FN(NN, nN, eN, tN, ON) {
      let VN, uN;
      try {
        const FN = CN(NN, UN.FsDc),
          fN = QN,
          rN = yN(nN, UN.FsDc),
          dN = QN,
          LN = CN(eN, UN.FsDc),
          BN = QN,
          jN = yN(tN, UN.FsDc),
          TN = QN,
          hN = function(NN, nN) {
            const eN = nN(1 * NN.length, 1) >>> 0;
            return GN().set(NN, eN / 1), QN = NN.length, eN
          }(ON, UN.FsDc),
          RN = QN,
          XN = UN.mWMB(FN, fN, rN, dN, LN, BN, jN, TN, hN, RN);
        var KN = XN[0],
          HN = XN[1];
        if (XN[3]) throw KN = 0, HN = 0, MN(XN[2]);
        return VN = KN, uN = HN, iN(KN, HN)
      } finally {
        UN.oyI3(VN, uN, 1)
      }
    }

    function fN() {
      let NN, nN;
      try {
        const eN = UN.gDtf();
        return NN = eN[0], nN = eN[1], iN(eN[0], eN[1])
      } finally {
        UN.oyI3(NN, nN, 1)
      }
    }

    function rN(NN) {
      let nN, eN;
      try {
        const VN = UN.Zups(NN);
        var tN = VN[0],
          ON = VN[1];
        if (VN[3]) throw tN = 0, ON = 0, MN(VN[2]);
        return nN = tN, eN = ON, iN(tN, ON)
      } finally {
        UN.oyI3(nN, eN, 1)
      }
    }

    function dN() {
      return UN.d2KK() >>> 0
    }

    function LN() {
      let NN, nN;
      try {
        const eN = UN.V2Qo();
        return NN = eN[0], nN = eN[1], iN(eN[0], eN[1])
      } finally {
        UN.oyI3(NN, nN, 1)
      }
    }

    function BN(NN, nN) {
      let eN, tN;
      try {
        const uN = CN(NN, UN.FsDc),
          KN = QN,
          HN = yN(nN, UN.FsDc),
          FN = QN,
          fN = UN.FQ97(uN, KN, HN, FN);
        var ON = fN[0],
          VN = fN[1];
        if (fN[3]) throw ON = 0, VN = 0, MN(fN[2]);
        return eN = ON, tN = VN, iN(ON, VN)
      } finally {
        UN.oyI3(eN, tN, 1)
      }
    }

    function jN(NN) {
      let nN, eN;
      try {
        const VN = UN.iI2Z(RN(NN));
        var tN = VN[0],
          ON = VN[1];
        if (VN[3]) throw tN = 0, ON = 0, MN(VN[2]);
        return nN = tN, eN = ON, iN(tN, ON)
      } finally {
        UN.oyI3(nN, eN, 1)
      }
    }

    function TN() {
      return {
        __proto__: null,
        cxn6: {
          __proto__: null,
          j75y: function(NN, nN) {
            return RN(Error(iN(NN, nN)))
          },
          AvE7: function(NN) {
            return null === sN(NN)
          },
          L1HV: function(NN) {
            return "string" === typeof sN(NN)
          },
          LDJ2: function(NN, nN) {
            const eN = sN(nN),
              tN = "string" === typeof eN ? eN : void 0;
            var ON, VN = void 0 === (ON = tN) || null === ON ? 0 : function(NN, nN, eN) {
                if (void 0 === eN) {
                  const eN = IN.encode(NN),
                    tN = nN(eN.length, 1) >>> 0;
                  return GN().subarray(tN, tN + eN.length).set(eN), QN = eN.length, tN
                }
                let tN = NN.length,
                  ON = nN(tN, 1) >>> 0;
                const VN = GN();
                let uN = 0;
                for (; uN < tN; uN++) {
                  const nN = NN.charCodeAt(uN);
                  if (nN > 127) break;
                  VN[ON + uN] = nN
                }
                if (uN !== tN) {
                  0 !== uN && (NN = NN.slice(uN)), ON = eN(ON, tN, tN = uN + 3 * NN.length, 1) >>> 0;
                  const nN = GN().subarray(ON + uN, ON + tN);
                  uN += IN.encodeInto(NN, nN).written, ON = eN(ON, tN, uN, 1) >>> 0
                }
                return QN = uN, ON
              }(tN, UN.FsDc, UN.wO6e),
              uN = QN;
            JN().setInt32(NN + 4, uN, !0), JN().setInt32(NN + 0, VN, !0)
          },
          S6pj: function(NN, nN) {
            throw new Error(iN(NN, nN))
          },
          XQNQ: function(NN, nN) {
            return sN(NN).charCodeAt(nN >>> 0)
          },
          BMXl: function(NN, nN) {
            console.error(iN(NN, nN))
          },
          XL44: function(NN) {
            return sN(NN).length
          },
          gNnc: function(NN, nN) {
            return RN(iN(NN, nN))
          },
          AMAe: function(NN) {
            MN(NN)
          }
        }
      }
    }
    Symbol.dispose && (ON.prototype[Symbol.dispose] = ON.prototype.free);
    const hN = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((NN => UN.YrxW(NN, 1)));

    function RN(NN) {
      oN === cN.length && cN.push(cN.length + 1);
      const nN = oN;
      return oN = cN[nN], cN[nN] = NN, nN
    }

    function XN(NN, nN) {
      NN >>>= 0;
      const eN = JN(),
        tN = [];
      for (let ON = NN; ON < NN + 4 * nN; ON += 4) tN.push(MN(eN.getUint32(ON, !0)));
      return tN
    }

    function YN(NN, nN) {
      return NN >>>= 0, GN().subarray(NN / 1, NN / 1 + nN)
    }
    let gN = null;

    function JN() {
      return null !== gN && gN.buffer === UN.memory.buffer || (gN = new DataView(UN.memory.buffer)), gN
    }

    function iN(NN, nN) {
      return function(NN, nN) {
        vN += nN, vN >= pN && (DN = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), DN.decode(), vN = nN);
        return DN.decode(GN().subarray(NN, NN + nN))
      }(NN >>> 0, nN)
    }
    let wN = null;
    let ZN = null;
    let bN = null;

    function GN() {
      return null !== bN && 0 !== bN.byteLength || (bN = new Uint8Array(UN.memory.buffer)), bN
    }

    function sN(NN) {
      return cN[NN]
    }
    let cN = new Array(1024).fill(void 0);
    cN.push(void 0, null, !0, !1);
    let oN = cN.length;

    function yN(NN, nN) {
      const eN = nN(4 * NN.length, 4) >>> 0;
      return (null !== ZN && 0 !== ZN.byteLength || (ZN = new Uint32Array(UN.memory.buffer)), ZN).set(NN, eN / 4), QN = NN.length, eN
    }

    function CN(NN, nN) {
      const eN = nN(4 * NN.length, 4) >>> 0,
        tN = JN();
      for (let ON = 0; ON < NN.length; ON++) tN.setUint32(eN + 4 * ON, RN(NN[ON]), !0);
      return QN = NN.length, eN
    }

    function MN(NN) {
      const nN = sN(NN);
      return function(NN) {
        NN < 1028 || (cN[NN] = oN, oN = NN)
      }(NN), nN
    }
    let DN = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    DN.decode();
    const pN = 2146435072;
    let vN = 0;
    const IN = new TextEncoder;
    "encodeInto" in IN || (IN.encodeInto = function(NN, nN) {
      const eN = IN.encode(NN);
      return nN.set(eN), {
        read: NN.length,
        written: eN.length
      }
    });
    let SN, kN, UN, QN = 0;

    function lN(NN, nN) {
      return kN = NN, UN = NN.exports, SN = nN, gN = null, wN = null, ZN = null, bN = null, UN.LMp7(), UN
    }

    function xN(NN) {
      if (void 0 !== UN) return UN;
      void 0 !== NN && (Object.getPrototypeOf(NN) === Object.prototype ? ({
        module: NN
      } = NN) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const nN = TN();
      NN instanceof WebAssembly.Module || (NN = new WebAssembly.Module(NN));
      return lN(new WebAssembly.Instance(NN, nN), NN)
    }
    async function aN(NN) {
      if (void 0 !== UN) return UN;
      void 0 !== NN && (Object.getPrototypeOf(NN) === Object.prototype ? ({
        module_or_path: NN
      } = NN) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const nN = TN();
      ("string" === typeof NN || "function" === typeof Request && NN instanceof Request || "function" === typeof URL && NN instanceof URL) && (NN = fetch(NN));
      const {
        instance: eN,
        module: tN
      } = await async function(NN, nN) {
        if ("function" === typeof Response && NN instanceof Response) {
          if (!NN.ok) throw new Error(`failed to fetch Wasm: ${NN.status} ${NN.statusText} fetching '${NN.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(NN, nN)
          } catch (eN) {
            if (! function(NN) {
                switch (NN) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(NN.type) || "application/wasm" === NN.headers.get("Content-Type")) throw eN;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", eN)
          }
          const tN = await NN.arrayBuffer();
          return await WebAssembly.instantiate(tN, nN)
        } {
          const eN = await WebAssembly.instantiate(NN, nN);
          return eN instanceof WebAssembly.Instance ? {
            instance: eN,
            module: NN
          } : eN
        }
      }(await NN, nN);
      return lN(eN, tN)
    }
    var PN = eN(3145),
      EN = eN(9102);
    class mN extends Error {
      stage;
      constructor(NN, nN) {
        super((0, PN.H)(NN, nN), {
          cause: nN
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = NN
      }
    }
    let WN = null,
      zN = null;

    function qN() {
      return WN ? Promise.resolve(WN) : (zN || (zN = async function() {
        let NN;
        try {
          NN = await (0, PN.J)(new eN.U(eN(9110)), (0, EN.c)("bloxd_wasm_shader_pack", "optional"))
        } catch (nN) {
          throw new mN((0, PN.O)(nN), nN)
        }
        try {
          await aN({
            module_or_path: NN
          })
        } catch (nN) {
          throw new mN("instantiate", nN)
        }
        return WN = tN, WN
      }(), zN.then(void 0, (() => {
        zN = null
      }))), zN)
    }
    var AN = eN(9117);

    function Nn(NN) {
      let [nN, eN, tN, ON] = NN;
      const VN = {
        file: nN,
        line: eN,
        message: tN
      };
      return ON && (VN.variants = ON.map(AN.i)), VN
    }

    function nn(NN) {
      return JSON.parse(NN).map(Nn)
    }

    function en(NN, nN) {
      if (!Number.isInteger(NN) || NN < 0 || NN > 4294967295) throw new Error(`${nN} ${NN} is not a whole number from 0 to 4294967295`);
      return NN
    }

    function tn(NN) {
      return [NN.named.map((NN => NN.name)), Uint32Array.from(NN.named, (NN => en(NN.id, "Texture ID")))]
    }
    const On = new WeakMap;
    const Vn = new WeakMap,
      un = new WeakSet;

    function Kn(NN, nN) {
      if (un.has(NN)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return nN()
      } catch (eN) {
        throw eN instanceof WebAssembly.RuntimeError && un.add(NN), eN
      }
    }

    function Hn(NN) {
      let nN = Vn.get(NN);
      if (!nN) {
        let eN, tN;
        nN = {
          Tm: (nN, eN) => Kn(NN, (() => function(NN, nN, eN) {
            const tN = NN.Tm(nN.map((NN => NN.path)), nN.map((NN => NN.source)), ...tn(eN), eN.aliases.map((NN => NN.name)), eN.aliases.map((NN => NN.texture)), eN.aliases.map((NN => NN.kind)));
            let ON = !1;
            try {
              const NN = tN.validationModuleCodes,
                nN = Array.from(tN.validationModuleKeys, ((nN, eN) => ({
                  key: (0, AN.i)(nN),
                  code: NN[eN]
                }))),
                eN = {
                  errors: nn(tN.QuN),
                  offInStrict: nn(tN.luN),
                  warnings: nn(tN.xuN),
                  variants: (0, AN.g)(tN),
                  validationModules: nN,
                  features: tN.features
                };
              return nN.forEach(((NN, nN) => {
                On.set(NN, {
                  pack: tN,
                  index: nN
                })
              })), ON = nN.length > 0, eN
            } finally {
              ON || tN.free()
            }
          }(NN, nN, eN))),
          mapValidationMessage: (nN, eN) => {
            const tN = On.get(nN);
            if (!tN) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Nn(JSON.parse(Kn(NN, (() => tN.pack.mapValidationMessage(tN.index, eN.lineNum, eN.linePos, eN.message, eN.type)))))
          },
          vuN: nN => Kn(NN, (() => function(NN, nN) {
            const eN = new Int32Array(nN.length),
              tN = [];
            return nN.forEach(((NN, nN) => {
              eN[nN] = NN.variants ? NN.variants.length : -1;
              for (const eN of NN.variants ?? []) tN.push((0, AN.h)(eN))
            })), nn(NN.vuN(nN.map((NN => NN.file)), Uint32Array.from(nN, (NN => en(NN.line, "Diagnostic line"))), nN.map((NN => NN.message)), eN, Uint8Array.from(tN)))
          }(NN, nN))),
          Jm: nN => Kn(NN, (() => NN.Jm(...tn(nN)))),
          get SHADER_PACK_HEADER_VERSION() {
            return eN ??= Kn(NN, (() => NN.kuN())), eN
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return tN ??= Kn(NN, (() => {
              const nN = NN.puN();
              return NN.DuN().map(((NN, eN) => ({
                path: NN,
                source: nN[eN]
              })))
            })), tN
          },
          UuN: nN => Kn(NN, (() => NN.UuN(nN))),
          resolveHeader: nN => Kn(NN, (() => NN.SuN((0, AN.h)(nN)))),
          IuN: () => Kn(NN, (() => NN.IuN()))
        }, Vn.set(NN, nN)
      }
      return nN
    }
    var Fn = eN(5695),
      fn = eN(997),
      rn = eN(5307);
    const dn = "bloxdShaderPackWasmFailureReported";
    let Ln = null;

    function Bn() {
      return Ln ??= async function() {
        if ("undefined" === typeof WebAssembly) return jn("unsupported", "This browser has no WebAssembly"), null;
        const NN = (0, rn.loadShaderPackTextures)().then((() => !0), (NN => (console.error("Could not load the shader pack textures, so shader packs can't run", NN), !1)));
        try {
          await (0, fn.o)();
          const nN = await async function() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qN;
            return Hn(await NN())
          }();
          return await NN ? nN : null
        } catch (nN) {
          const NN = nN instanceof Error ? nN.message : String(nN);
          return jn(Fn.e[nN instanceof mN ? nN.stage : "instantiate"], NN), null
        }
      }(), Ln
    }

    function jn(NN, nN) {
      (0, Fn.k)(dn, `Shader pack wasm ${NN}, so shader packs can't run: ${nN}`, nN, `shader_pack_${NN}`)
    }
  },
  9110: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bloxd_wasm_shader_pack_bg.0b869682dc368eb86dfe.wasm"
  },
  9102: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(3145),
      ON = eN(7037),
      VN = eN(7024);

    function uN(NN, nN) {
      const eN = Object.prototype.hasOwnProperty.call(ON.b, NN) ? ON.b[NN]() : void 0;
      if (void 0 !== eN) return {
        sha256: eN,
        onMismatch: () => {
          (0, VN.z)(NN, nN)
        },
        onReloaded: () => {
          (0, VN.z)(NN, "reload")
        }
      };
      throw new tN.k(`${NN} has no release digest, so this build refuses it`)
    }
  },
  9117: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => GN,
      g: () => sN,
      h: () => wN,
      i: () => iN
    });
    var tN = eN(9126);
    const ON = 8,
      VN = 3,
      uN = 1,
      KN = 2,
      HN = 4,
      FN = 8,
      fN = 16,
      rN = 32,
      dN = 64,
      LN = 128,
      BN = 256,
      jN = 512,
      TN = 1024,
      hN = 2048,
      RN = 16384,
      XN = 32768,
      YN = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", tN.m, tN.j];

    function gN(NN) {
      if (!NN) return 0;
      const nN = YN.indexOf(NN);
      if (nN <= 0) throw new Error(`"${NN}" is not a shader pack hook function`);
      return nN
    }

    function JN(NN) {
      if (0 === NN) return null;
      const nN = YN[NN];
      if (void 0 === nN) throw new Error(`${NN} is not a shader pack hook function id`);
      return nN
    }

    function iN(NN) {
      const nN = tN.c.length;
      return {
        strict: NN >= nN,
        program: tN.c[NN % nN]
      }
    }

    function wN(NN) {
      return Number(NN.strict) * tN.c.length + tN.c.indexOf(NN.program)
    }

    function ZN(NN) {
      return "" === NN ? [] : NN.split(" ")
    }

    function bN(NN) {
      if (null === NN) return 0;
      if (NN === tN.m) return BN;
      if (NN === tN.j) return jN;
      throw new Error(`"${NN}" is not what bloxdSky calls`)
    }

    function GN(NN) {
      const nN = {
        variantFlags: new Uint16Array(ON),
        hooks: new Uint8Array(ON * VN),
        moduleCodes: Array(ON).fill(""),
        reads: Array(2 * ON).fill("")
      };
      for (const eN of NN) {
        const NN = wN(eN.key),
          tN = (NN, nN) => null === eN.hooks.surface || eN.reads.fragment.includes(NN) ? 0 : nN;
        nN.variantFlags[NN] = (eN.sceneDepth ? uN : 0) | (eN.movesVertices ? KN : 0) | (eN.sunShadow ? HN : 0) | (eN.airShadow ? FN : 0) | (eN.discards ? fN : 0) | tN("localPosition", rN) | tN("enchantSpeed", dN) | tN("enchantTier", LN) | bN(eN.sky) | (eN.noise ? TN : 0) | (eN.stars ? hN : 0) | (eN.texel ? RN : 0) | (eN.skyCells ? XN : 0), nN.hooks[NN * VN] = gN(eN.hooks.vertex), nN.hooks[NN * VN + 1] = gN(eN.hooks.surface), nN.hooks[NN * VN + 2] = gN(eN.hooks.light), nN.moduleCodes[NN] = eN.moduleCode, nN.reads[2 * NN] = eN.reads.vertex.join(" "), nN.reads[2 * NN + 1] = eN.reads.fragment.join(" ")
      }
      if (NN.some((NN => void 0 !== NN.retryModuleCode))) {
        const eN = Array(ON).fill("");
        for (const nN of NN) eN[wN(nN.key)] = nN.retryModuleCode ?? "";
        nN.moduleCodes.push(...eN)
      }
      return nN
    }

    function sN(NN) {
      const {
        hooks: nN,
        moduleCodes: eN,
        reads: rN
      } = NN;
      return Array.from(NN.variantFlags, ((NN, dN) => {
        const LN = dN * VN,
          YN = eN[ON + dN];
        return {
          key: iN(dN),
          hooks: {
            vertex: JN(nN[LN]),
            surface: JN(nN[LN + 1]),
            light: JN(nN[LN + 2])
          },
          moduleCode: eN[dN],
          sceneDepth: 0 !== (NN & uN),
          sunShadow: 0 !== (NN & HN),
          airShadow: 0 !== (NN & FN),
          movesVertices: 0 !== (NN & KN),
          discards: 0 !== (NN & fN),
          sky: 0 !== (NN & BN) ? tN.m : 0 !== (NN & jN) ? tN.j : null,
          noise: 0 !== (NN & TN),
          stars: 0 !== (NN & hN),
          texel: 0 !== (NN & RN),
          skyCells: 0 !== (NN & XN),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(eN[dN]),
          reads: {
            vertex: ZN(rN[2 * dN]),
            fragment: ZN(rN[2 * dN + 1])
          },
          ...YN ? {
            retryModuleCode: YN
          } : {}
        }
      }))
    }
  },
  9126: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      g: () => VN,
      j: () => uN,
      m: () => ON,
      n: () => FN,
      p: () => fN,
      s: () => KN,
      v: () => HN
    });
    const tN = ["terrain", "liquid", "model", "sky"],
      ON = "bloxdSkyLight",
      VN = "bloxdSky",
      uN = "bloxdDefaultSkyLight";

    function KN() {
      const NN = [];
      for (const nN of [!1, !0])
        for (const eN of tN) NN.push({
          strict: nN,
          program: eN
        });
      return NN
    }

    function HN(NN) {
      return `${NN.strict?"strict":"allow"}.${NN.program}`
    }

    function FN(NN) {
      return !NN.hooks.vertex && !NN.hooks.surface && !NN.hooks.light
    }

    function fN(NN, nN) {
      return "off" !== nN && (null === NN || NN.some((NN => NN.key.strict === ("strict" === nN) && !FN(NN))))
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);