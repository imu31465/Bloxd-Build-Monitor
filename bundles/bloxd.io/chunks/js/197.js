export const id = 197;
export const ids = [197];
export const modules = {
  10387: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      loadPageShaderPackCompiler: () => Jj
    });
    var nU = {};
    eU.r(nU), eU.d(nU, {
      Tk: () => FU,
      IG: () => OU,
      default: () => kU,
      zk: () => pU,
      Rk: () => KU,
      initSync: () => mU,
      We: () => TU,
      iG: () => wU,
      Nk: () => qU,
      Xk: () => uU,
      qB: () => AU,
      Zk: () => lU,
      QG: () => JU,
      Yk: () => WU
    });
    class FU {
      static __wrap(UU) {
        const jU = Object.create(FU.prototype);
        return jU.__wbg_ptr = UU, zU.register(jU, jU.__wbg_ptr, jU), jU
      }
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        gU.bLAe(UU, 0)
      }
      get Gk() {
        let UU, jU;
        try {
          const eU = gU.HfmC(this.__wbg_ptr);
          return UU = eU[0], jU = eU[1], LU(eU[0], eU[1])
        } finally {
          gU.tGQV(UU, jU, 1)
        }
      }
      get features() {
        const UU = gU.cTrC(this.__wbg_ptr);
        var jU = tU(UU[0], UU[1]);
        return gU.tGQV(UU[0], 4 * UU[1], 4), jU
      }
      get hooks() {
        const UU = gU.RLAQ(this.__wbg_ptr);
        var jU = HU(UU[0], UU[1]).slice();
        return gU.tGQV(UU[0], 1 * UU[1], 1), jU
      }
      mapValidationMessage(UU, jU, eU, nU, FU) {
        let OU, pU;
        try {
          const wU = gU.TqkR(this.__wbg_ptr, UU, jU, eU, fU(nU), fU(FU));
          var KU = wU[0],
            TU = wU[1];
          if (wU[3]) throw KU = 0, TU = 0, YU(wU[2]);
          return OU = KU, pU = TU, LU(KU, TU)
        } finally {
          gU.tGQV(OU, pU, 1)
        }
      }
      get moduleCodes() {
        const UU = gU.umYc(this.__wbg_ptr);
        var jU = tU(UU[0], UU[1]);
        return gU.tGQV(UU[0], 4 * UU[1], 4), jU
      }
      get Vk() {
        let UU, jU;
        try {
          const eU = gU.KLqL(this.__wbg_ptr);
          return UU = eU[0], jU = eU[1], LU(eU[0], eU[1])
        } finally {
          gU.tGQV(UU, jU, 1)
        }
      }
      get reads() {
        const UU = gU.gimk(this.__wbg_ptr);
        var jU = tU(UU[0], UU[1]);
        return gU.tGQV(UU[0], 4 * UU[1], 4), jU
      }
      get validationModuleCodes() {
        const UU = gU.D8Hn(this.__wbg_ptr);
        var jU = tU(UU[0], UU[1]);
        return gU.tGQV(UU[0], 4 * UU[1], 4), jU
      }
      get validationModuleKeys() {
        const UU = gU.aHuK(this.__wbg_ptr);
        var jU = HU(UU[0], UU[1]).slice();
        return gU.tGQV(UU[0], 1 * UU[1], 1), jU
      }
      get variantFlags() {
        const UU = gU.DVRF(this.__wbg_ptr);
        var jU, eU, nU = (jU = UU[0], eU = UU[1], jU >>>= 0, (null !== SU && 0 !== SU.byteLength || (SU = new Uint16Array(gU.memory.buffer)), SU).subarray(jU / 2, jU / 2 + eU)).slice();
        return gU.tGQV(UU[0], 2 * UU[1], 2), nU
      }
      get Qk() {
        let UU, jU;
        try {
          const eU = gU.aGnE(this.__wbg_ptr);
          return UU = eU[0], jU = eU[1], LU(eU[0], eU[1])
        } finally {
          gU.tGQV(UU, jU, 1)
        }
      }
    }

    function OU(UU, jU, eU, nU, OU, pU, KU) {
      const TU = rU(UU, gU.mkwM),
        wU = QU,
        qU = rU(jU, gU.mkwM),
        uU = QU,
        AU = rU(eU, gU.mkwM),
        lU = QU,
        JU = ZU(nU, gU.mkwM),
        WU = QU,
        aU = rU(OU, gU.mkwM),
        zU = QU,
        fU = rU(pU, gU.mkwM),
        tU = QU,
        HU = rU(KU, gU.mkwM),
        DU = QU,
        RU = gU.dCRv(TU, wU, qU, uU, AU, lU, JU, WU, aU, zU, fU, tU, HU, DU);
      if (RU[2]) throw YU(RU[1]);
      return FU.__wrap(RU[0])
    }

    function pU() {
      const UU = gU.BTpy();
      var jU = tU(UU[0], UU[1]);
      return gU.tGQV(UU[0], 4 * UU[1], 4), jU
    }

    function KU() {
      const UU = gU.C9fG();
      var jU = tU(UU[0], UU[1]);
      return gU.tGQV(UU[0], 4 * UU[1], 4), jU
    }

    function TU() {
      gU.E9Px()
    }

    function wU(UU, jU, eU, nU, FU) {
      let OU, pU;
      try {
        const wU = rU(UU, gU.mkwM),
          qU = QU,
          uU = ZU(jU, gU.mkwM),
          AU = QU,
          lU = rU(eU, gU.mkwM),
          JU = QU,
          WU = ZU(nU, gU.mkwM),
          aU = QU,
          zU = function(UU, jU) {
            const eU = jU(1 * UU.length, 1) >>> 0;
            return XU().set(UU, eU / 1), QU = UU.length, eU
          }(FU, gU.mkwM),
          fU = QU,
          tU = gU.spN6(wU, qU, uU, AU, lU, JU, WU, aU, zU, fU);
        var KU = tU[0],
          TU = tU[1];
        if (tU[3]) throw KU = 0, TU = 0, YU(tU[2]);
        return OU = KU, pU = TU, LU(KU, TU)
      } finally {
        gU.tGQV(OU, pU, 1)
      }
    }

    function qU() {
      let UU, jU;
      try {
        const eU = gU.iKvM();
        return UU = eU[0], jU = eU[1], LU(eU[0], eU[1])
      } finally {
        gU.tGQV(UU, jU, 1)
      }
    }

    function uU(UU) {
      let jU, eU;
      try {
        const OU = gU.Xcdr(UU);
        var nU = OU[0],
          FU = OU[1];
        if (OU[3]) throw nU = 0, FU = 0, YU(OU[2]);
        return jU = nU, eU = FU, LU(nU, FU)
      } finally {
        gU.tGQV(jU, eU, 1)
      }
    }

    function AU() {
      return gU.JcsJ() >>> 0
    }

    function lU() {
      let UU, jU;
      try {
        const eU = gU.gCxY();
        return UU = eU[0], jU = eU[1], LU(eU[0], eU[1])
      } finally {
        gU.tGQV(UU, jU, 1)
      }
    }

    function JU(UU, jU) {
      let eU, nU;
      try {
        const pU = rU(UU, gU.mkwM),
          KU = QU,
          TU = ZU(jU, gU.mkwM),
          wU = QU,
          qU = gU.uJr6(pU, KU, TU, wU);
        var FU = qU[0],
          OU = qU[1];
        if (qU[3]) throw FU = 0, OU = 0, YU(qU[2]);
        return eU = FU, nU = OU, LU(FU, OU)
      } finally {
        gU.tGQV(eU, nU, 1)
      }
    }

    function WU(UU) {
      let jU, eU;
      try {
        const OU = gU.L5NR(fU(UU));
        var nU = OU[0],
          FU = OU[1];
        if (OU[3]) throw nU = 0, FU = 0, YU(OU[2]);
        return jU = nU, eU = FU, LU(nU, FU)
      } finally {
        gU.tGQV(jU, eU, 1)
      }
    }

    function aU() {
      return {
        __proto__: null,
        iCWw: {
          __proto__: null,
          XeBu: function(UU, jU) {
            return fU(Error(LU(UU, jU)))
          },
          jEw5: function(UU) {
            return null === oU(UU)
          },
          NisV: function(UU) {
            return "string" === typeof oU(UU)
          },
          tHYP: function(UU, jU) {
            const eU = oU(jU),
              nU = "string" === typeof eU ? eU : void 0;
            var FU, OU = void 0 === (FU = nU) || null === FU ? 0 : function(UU, jU, eU) {
                if (void 0 === eU) {
                  const eU = VU.encode(UU),
                    nU = jU(eU.length, 1) >>> 0;
                  return XU().subarray(nU, nU + eU.length).set(eU), QU = eU.length, nU
                }
                let nU = UU.length,
                  FU = jU(nU, 1) >>> 0;
                const OU = XU();
                let pU = 0;
                for (; pU < nU; pU++) {
                  const jU = UU.charCodeAt(pU);
                  if (jU > 127) break;
                  OU[FU + pU] = jU
                }
                if (pU !== nU) {
                  0 !== pU && (UU = UU.slice(pU)), FU = eU(FU, nU, nU = pU + 3 * UU.length, 1) >>> 0;
                  const jU = XU().subarray(FU + pU, FU + nU);
                  pU += VU.encodeInto(UU, jU).written, FU = eU(FU, nU, pU, 1) >>> 0
                }
                return QU = pU, FU
              }(nU, gU.mkwM, gU.c0vc),
              pU = QU;
            RU().setInt32(UU + 4, pU, !0), RU().setInt32(UU + 0, OU, !0)
          },
          YfD8: function(UU, jU) {
            throw new Error(LU(UU, jU))
          },
          AChX: function(UU, jU) {
            return oU(UU).charCodeAt(jU >>> 0)
          },
          YcG9: function(UU, jU) {
            console.error(LU(UU, jU))
          },
          Lo5r: function(UU) {
            return oU(UU).length
          },
          PgMU: function(UU, jU) {
            return fU(LU(UU, jU))
          },
          YEkK: function(UU) {
            YU(UU)
          }
        }
      }
    }
    Symbol.dispose && (FU.prototype[Symbol.dispose] = FU.prototype.free);
    const zU = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((UU => gU.bLAe(UU, 1)));

    function fU(UU) {
      BU === EU.length && EU.push(EU.length + 1);
      const jU = BU;
      return BU = EU[jU], EU[jU] = UU, jU
    }

    function tU(UU, jU) {
      UU >>>= 0;
      const eU = RU(),
        nU = [];
      for (let FU = UU; FU < UU + 4 * jU; FU += 4) nU.push(YU(eU.getUint32(FU, !0)));
      return nU
    }

    function HU(UU, jU) {
      return UU >>>= 0, XU().subarray(UU / 1, UU / 1 + jU)
    }
    let DU = null;

    function RU() {
      return null !== DU && DU.buffer === gU.memory.buffer || (DU = new DataView(gU.memory.buffer)), DU
    }

    function LU(UU, jU) {
      return function(UU, jU) {
        hU += jU, hU >= GU && (IU = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), IU.decode(), hU = jU);
        return IU.decode(XU().subarray(UU, UU + jU))
      }(UU >>> 0, jU)
    }
    let SU = null;
    let cU = null;
    let NU = null;

    function XU() {
      return null !== NU && 0 !== NU.byteLength || (NU = new Uint8Array(gU.memory.buffer)), NU
    }

    function oU(UU) {
      return EU[UU]
    }
    let EU = new Array(1024).fill(void 0);
    EU.push(void 0, null, !0, !1);
    let BU = EU.length;

    function ZU(UU, jU) {
      const eU = jU(4 * UU.length, 4) >>> 0;
      return (null !== cU && 0 !== cU.byteLength || (cU = new Uint32Array(gU.memory.buffer)), cU).set(UU, eU / 4), QU = UU.length, eU
    }

    function rU(UU, jU) {
      const eU = jU(4 * UU.length, 4) >>> 0,
        nU = RU();
      for (let FU = 0; FU < UU.length; FU++) nU.setUint32(eU + 4 * FU, fU(UU[FU]), !0);
      return QU = UU.length, eU
    }

    function YU(UU) {
      const jU = oU(UU);
      return function(UU) {
        UU < 1028 || (EU[UU] = BU, BU = UU)
      }(UU), jU
    }
    let IU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    IU.decode();
    const GU = 2146435072;
    let hU = 0;
    const VU = new TextEncoder;
    "encodeInto" in VU || (VU.encodeInto = function(UU, jU) {
      const eU = VU.encode(UU);
      return jU.set(eU), {
        read: UU.length,
        written: eU.length
      }
    });
    let yU, iU, gU, QU = 0;

    function CU(UU, jU) {
      return iU = UU, gU = UU.exports, yU = jU, DU = null, SU = null, cU = null, NU = null, gU.yhdf(), gU
    }

    function mU(UU) {
      if (void 0 !== gU) return gU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jU = aU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return CU(new WebAssembly.Instance(UU, jU), UU)
    }
    async function kU(UU) {
      if (void 0 !== gU) return gU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jU = aU();
      ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
      const {
        instance: eU,
        module: nU
      } = await async function(UU, jU) {
        if ("function" === typeof Response && UU instanceof Response) {
          if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(UU, jU)
          } catch (eU) {
            if (! function(UU) {
                switch (UU) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(UU.type) || "application/wasm" === UU.headers.get("Content-Type")) throw eU;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", eU)
          }
          const nU = await UU.arrayBuffer();
          return await WebAssembly.instantiate(nU, jU)
        } {
          const eU = await WebAssembly.instantiate(UU, jU);
          return eU instanceof WebAssembly.Instance ? {
            instance: eU,
            module: UU
          } : eU
        }
      }(await UU, jU);
      return CU(eU, nU)
    }
    var sU = eU(3470),
      bU = eU(10392);
    class MU extends Error {
      stage;
      constructor(UU, jU) {
        super((0, sU.t)(UU, jU), {
          cause: jU
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = UU
      }
    }
    let xU = null,
      vU = null;

    function PU() {
      return xU ? Promise.resolve(xU) : (vU || (vU = async function() {
        let UU;
        try {
          UU = await (0, sU.w)(new eU.U(eU(10400)), (0, bU.e)("bloxd_wasm_shader_pack", "optional"))
        } catch (jU) {
          throw new MU((0, sU.B)(jU), jU)
        }
        try {
          await kU({
            module_or_path: UU
          })
        } catch (jU) {
          throw new MU("instantiate", jU)
        }
        return xU = nU, xU
      }(), vU.then(void 0, (() => {
        vU = null
      }))), vU)
    }
    var dU = eU(10404);

    function Uj(UU) {
      let [jU, eU, nU, FU] = UU;
      const OU = {
        file: jU,
        line: eU,
        message: nU
      };
      return FU && (OU.variants = FU.map(dU.k)), OU
    }

    function jj(UU) {
      return JSON.parse(UU).map(Uj)
    }

    function ej(UU, jU) {
      if (!Number.isInteger(UU) || UU < 0 || UU > 4294967295) throw new Error(`${jU} ${UU} is not a whole number from 0 to 4294967295`);
      return UU
    }

    function nj(UU) {
      return [UU.named.map((UU => UU.name)), Uint32Array.from(UU.named, (UU => ej(UU.id, "Texture ID")))]
    }
    const Fj = new WeakMap;
    const Oj = new WeakMap,
      pj = new WeakSet;

    function Kj(UU, jU) {
      if (pj.has(UU)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return jU()
      } catch (eU) {
        throw eU instanceof WebAssembly.RuntimeError && pj.add(UU), eU
      }
    }

    function Tj(UU) {
      let jU = Oj.get(UU);
      if (!jU) {
        let eU, nU;
        jU = {
          IG: (jU, eU) => Kj(UU, (() => function(UU, jU, eU) {
            const nU = UU.IG(jU.map((UU => UU.path)), jU.map((UU => UU.source)), ...nj(eU), eU.aliases.map((UU => UU.name)), eU.aliases.map((UU => UU.texture)), eU.aliases.map((UU => UU.kind)));
            let FU = !1;
            try {
              const UU = nU.validationModuleCodes,
                jU = Array.from(nU.validationModuleKeys, ((jU, eU) => ({
                  key: (0, dU.k)(jU),
                  code: UU[eU]
                }))),
                eU = {
                  errors: jj(nU.Gk),
                  offInStrict: jj(nU.Vk),
                  warnings: jj(nU.Qk),
                  variants: (0, dU.f)(nU),
                  validationModules: jU,
                  features: nU.features
                };
              return jU.forEach(((UU, jU) => {
                Fj.set(UU, {
                  pack: nU,
                  index: jU
                })
              })), FU = jU.length > 0, eU
            } finally {
              FU || nU.free()
            }
          }(UU, jU, eU))),
          mapValidationMessage: (jU, eU) => {
            const nU = Fj.get(jU);
            if (!nU) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Uj(JSON.parse(Kj(UU, (() => nU.pack.mapValidationMessage(nU.index, eU.lineNum, eU.linePos, eU.message, eU.type)))))
          },
          iG: jU => Kj(UU, (() => function(UU, jU) {
            const eU = new Int32Array(jU.length),
              nU = [];
            return jU.forEach(((UU, jU) => {
              eU[jU] = UU.variants ? UU.variants.length : -1;
              for (const eU of UU.variants ?? []) nU.push((0, dU.g)(eU))
            })), jj(UU.iG(jU.map((UU => UU.file)), Uint32Array.from(jU, (UU => ej(UU.line, "Diagnostic line"))), jU.map((UU => UU.message)), eU, Uint8Array.from(nU)))
          }(UU, jU))),
          QG: jU => Kj(UU, (() => UU.QG(...nj(jU)))),
          get SHADER_PACK_HEADER_VERSION() {
            return eU ??= Kj(UU, (() => UU.Zk())), eU
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return nU ??= Kj(UU, (() => {
              const jU = UU.Rk();
              return UU.zk().map(((UU, eU) => ({
                path: UU,
                source: jU[eU]
              })))
            })), nU
          },
          Yk: jU => Kj(UU, (() => UU.Yk(jU))),
          resolveHeader: jU => Kj(UU, (() => UU.Xk((0, dU.g)(jU)))),
          Nk: () => Kj(UU, (() => UU.Nk()))
        }, Oj.set(UU, jU)
      }
      return jU
    }
    var wj = eU(6354),
      qj = eU(1028),
      uj = eU(5899);
    const Aj = "bloxdShaderPackWasmFailureReported";
    let lj = null;

    function Jj() {
      return lj ??= async function() {
        if ("undefined" === typeof WebAssembly) return Wj("unsupported", "This browser has no WebAssembly"), null;
        const UU = (0, uj.b)().then((() => !0), (UU => (console.error("Could not load the shader pack textures, so shader packs can't run", UU), !1)));
        try {
          await (0, qj.o)();
          const jU = await async function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PU;
            return Tj(await UU())
          }();
          return await UU ? jU : null
        } catch (jU) {
          const UU = jU instanceof Error ? jU.message : String(jU);
          return Wj(wj.d[jU instanceof MU ? jU.stage : "instantiate"], UU), null
        }
      }(), lj
    }

    function Wj(UU, jU) {
      (0, wj.k)(Aj, `Shader pack wasm ${UU}, so shader packs can't run: ${jU}`, jU, `shader_pack_${UU}`)
    }
  },
  10400: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bloxd_wasm_shader_pack_bg.4b66a681b5d94310b8d0.wasm"
  },
  10392: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU
    });
    var nU = eU(3470);
    const FU = {
      bloxd_wasm: () => "04815e65ac6080ff34356203111a85921968b1f1a1f568a227df6fc360fab224",
      bloxd_wasm_client: () => "4869ee95b7788304d5f6a5ccda6be8ee777b47fc0d717b19726c4889cd4241ae",
      bloxd_wasm_workers: () => "d1e7f202f860a029489d21387b6f05f2743d9ca7c16b8d5a29cd9c0b21e8a3de",
      bloxd_wasm_models: () => "2ed043414fcb2711ee39f579e2f517ae97263b93f18c573691a47e983e14da69",
      bloxd_wasm_webgpu: () => "7f80a44f345e5c96bb26a842b81749a7344aec15ab3a6b9c7aa4519f58e1ff23",
      bloxd_wasm_webgl: () => "325e49b05ce886ecde2920fdf1034ca75377125db307e6dc2097caaf10f7a1ea",
      bloxd_wasm_webgl1: () => "ec62be1470314d2b0af726d3a980dbb0a38e472f5f8fab2c077f575e4dee77ab",
      bloxd_wasm_replay: () => "8307f2e3943cdebd9e6d2266bcd78b6dc2b63a7af1709267b3c3a1b7ba06bb76",
      bloxd_wasm_recorder: () => "96a6c24ec5ee5e5efc28d2bdee61a14c0f22c2af9f40d86a404521695d8ede1d",
      bloxd_wasm_anim: () => "23645f9a13f6c2ff1cb908ff842b929fd1286399b585a09b40a5bd076a235c31",
      bloxd_wasm_textures: () => "fcecd693921f6752d030aa3309fd8d31529deb37b368626b68ea7d9ab07c6249",
      bloxd_wasm_shader_pack: () => "cde0e35fc1504959a24d3b287604bba92093fdcc34ae3fc5693465c8a5f6fb39"
    };
    var OU = eU(7771);

    function pU(UU, jU) {
      const eU = Object.prototype.hasOwnProperty.call(FU, UU) ? FU[UU]() : void 0;
      if (void 0 !== eU) return {
        sha256: eU,
        onMismatch: () => {
          (0, OU.r)(UU, jU)
        },
        onReloaded: () => {
          (0, OU.r)(UU, "reload")
        }
      };
      throw new nU.h(`${UU} has no release digest, so this build refuses it`)
    }
  },
  10404: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => XU,
      f: () => oU,
      g: () => SU,
      k: () => LU
    });
    var nU = eU(5848);
    const FU = 8,
      OU = 3,
      pU = 1,
      KU = 2,
      TU = 4,
      wU = 8,
      qU = 16,
      uU = 32,
      AU = 64,
      lU = 128,
      JU = 256,
      WU = 512,
      aU = 1024,
      zU = 2048,
      fU = 16384,
      tU = 32768,
      HU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", nU.l, nU.i];

    function DU(UU) {
      if (!UU) return 0;
      const jU = HU.indexOf(UU);
      if (jU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
      return jU
    }

    function RU(UU) {
      if (0 === UU) return null;
      const jU = HU[UU];
      if (void 0 === jU) throw new Error(`${UU} is not a shader pack hook function id`);
      return jU
    }

    function LU(UU) {
      const jU = nU.c.length;
      return {
        strict: UU >= jU,
        program: nU.c[UU % jU]
      }
    }

    function SU(UU) {
      return Number(UU.strict) * nU.c.length + nU.c.indexOf(UU.program)
    }

    function cU(UU) {
      return "" === UU ? [] : UU.split(" ")
    }

    function NU(UU) {
      if (null === UU) return 0;
      if (UU === nU.l) return JU;
      if (UU === nU.i) return WU;
      throw new Error(`"${UU}" is not what bloxdSky calls`)
    }

    function XU(UU) {
      const jU = {
        variantFlags: new Uint16Array(FU),
        hooks: new Uint8Array(FU * OU),
        moduleCodes: Array(FU).fill(""),
        reads: Array(2 * FU).fill("")
      };
      for (const eU of UU) {
        const UU = SU(eU.key),
          nU = (UU, jU) => null === eU.hooks.surface || eU.reads.fragment.includes(UU) ? 0 : jU;
        jU.variantFlags[UU] = (eU.sceneDepth ? pU : 0) | (eU.movesVertices ? KU : 0) | (eU.sunShadow ? TU : 0) | (eU.airShadow ? wU : 0) | (eU.discards ? qU : 0) | nU("localPosition", uU) | nU("enchantSpeed", AU) | nU("enchantTier", lU) | NU(eU.sky) | (eU.noise ? aU : 0) | (eU.stars ? zU : 0) | (eU.texel ? fU : 0) | (eU.skyCells ? tU : 0), jU.hooks[UU * OU] = DU(eU.hooks.vertex), jU.hooks[UU * OU + 1] = DU(eU.hooks.surface), jU.hooks[UU * OU + 2] = DU(eU.hooks.light), jU.moduleCodes[UU] = eU.moduleCode, jU.reads[2 * UU] = eU.reads.vertex.join(" "), jU.reads[2 * UU + 1] = eU.reads.fragment.join(" ")
      }
      if (UU.some((UU => void 0 !== UU.retryModuleCode))) {
        const eU = Array(FU).fill("");
        for (const jU of UU) eU[SU(jU.key)] = jU.retryModuleCode ?? "";
        jU.moduleCodes.push(...eU)
      }
      return jU
    }

    function oU(UU) {
      const {
        hooks: jU,
        moduleCodes: eU,
        reads: uU
      } = UU;
      return Array.from(UU.variantFlags, ((UU, AU) => {
        const lU = AU * OU,
          HU = eU[FU + AU];
        return {
          key: LU(AU),
          hooks: {
            vertex: RU(jU[lU]),
            surface: RU(jU[lU + 1]),
            light: RU(jU[lU + 2])
          },
          moduleCode: eU[AU],
          sceneDepth: 0 !== (UU & pU),
          sunShadow: 0 !== (UU & TU),
          airShadow: 0 !== (UU & wU),
          movesVertices: 0 !== (UU & KU),
          discards: 0 !== (UU & qU),
          sky: 0 !== (UU & JU) ? nU.l : 0 !== (UU & WU) ? nU.i : null,
          noise: 0 !== (UU & aU),
          stars: 0 !== (UU & zU),
          texel: 0 !== (UU & fU),
          skyCells: 0 !== (UU & tU),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(eU[AU]),
          reads: {
            vertex: cU(uU[2 * AU]),
            fragment: cU(uU[2 * AU + 1])
          },
          ...HU ? {
            retryModuleCode: HU
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);