export const id = 157;
export const ids = [157];
export const modules = {
  7683: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      loadPageShaderPackCompiler: () => RZ
    });
    var eJ = {};
    cJ.r(eJ), cJ.d(eJ, {
      hnJ: () => sJ,
      KJJ: () => nJ,
      default: () => DJ,
      SnJ: () => WJ,
      RnJ: () => PJ,
      initSync: () => yJ,
      Th: () => xJ,
      HeJ: () => FJ,
      CnJ: () => iJ,
      tnJ: () => hJ,
      Hk: () => SJ,
      gnJ: () => RJ,
      Lk: () => CJ,
      pnJ: () => tJ
    });
    class sJ {
      static __wrap(JJ) {
        const ZJ = Object.create(sJ.prototype);
        return ZJ.__wbg_ptr = JJ, pJ.register(ZJ, ZJ.__wbg_ptr, ZJ), ZJ
      }
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, pJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        KJ.zFZS(JJ, 0)
      }
      get qnJ() {
        let JJ, ZJ;
        try {
          const cJ = KJ.aKDw(this.__wbg_ptr);
          return JJ = cJ[0], ZJ = cJ[1], AJ(cJ[0], cJ[1])
        } finally {
          KJ.DpvH(JJ, ZJ, 1)
        }
      }
      get features() {
        const JJ = KJ.cSL7(this.__wbg_ptr);
        var ZJ = jJ(JJ[0], JJ[1]);
        return KJ.DpvH(JJ[0], 4 * JJ[1], 4), ZJ
      }
      get hooks() {
        const JJ = KJ.zCGx(this.__wbg_ptr);
        var ZJ = IJ(JJ[0], JJ[1]).slice();
        return KJ.DpvH(JJ[0], 1 * JJ[1], 1), ZJ
      }
      mapValidationMessage(JJ, ZJ, cJ, eJ, sJ) {
        let nJ, WJ;
        try {
          const FJ = KJ.niYZ(this.__wbg_ptr, JJ, ZJ, cJ, qJ(eJ), qJ(sJ));
          var PJ = FJ[0],
            xJ = FJ[1];
          if (FJ[3]) throw PJ = 0, xJ = 0, GJ(FJ[2]);
          return nJ = PJ, WJ = xJ, AJ(PJ, xJ)
        } finally {
          KJ.DpvH(nJ, WJ, 1)
        }
      }
      get moduleCodes() {
        const JJ = KJ.fdZ4(this.__wbg_ptr);
        var ZJ = jJ(JJ[0], JJ[1]);
        return KJ.DpvH(JJ[0], 4 * JJ[1], 4), ZJ
      }
      get jnJ() {
        let JJ, ZJ;
        try {
          const cJ = KJ.MapY(this.__wbg_ptr);
          return JJ = cJ[0], ZJ = cJ[1], AJ(cJ[0], cJ[1])
        } finally {
          KJ.DpvH(JJ, ZJ, 1)
        }
      }
      get reads() {
        const JJ = KJ.BHhs(this.__wbg_ptr);
        var ZJ = jJ(JJ[0], JJ[1]);
        return KJ.DpvH(JJ[0], 4 * JJ[1], 4), ZJ
      }
      get validationModuleCodes() {
        const JJ = KJ.TDvv(this.__wbg_ptr);
        var ZJ = jJ(JJ[0], JJ[1]);
        return KJ.DpvH(JJ[0], 4 * JJ[1], 4), ZJ
      }
      get validationModuleKeys() {
        const JJ = KJ.ljdX(this.__wbg_ptr);
        var ZJ = IJ(JJ[0], JJ[1]).slice();
        return KJ.DpvH(JJ[0], 1 * JJ[1], 1), ZJ
      }
      get variantFlags() {
        const JJ = KJ.S2Io(this.__wbg_ptr);
        var ZJ = IJ(JJ[0], JJ[1]).slice();
        return KJ.DpvH(JJ[0], 1 * JJ[1], 1), ZJ
      }
    }

    function nJ(JJ, ZJ, cJ, eJ, nJ, WJ, PJ) {
      const xJ = VJ(JJ, KJ.e7ga),
        FJ = lJ,
        iJ = VJ(ZJ, KJ.e7ga),
        hJ = lJ,
        SJ = VJ(cJ, KJ.e7ga),
        RJ = lJ,
        CJ = QJ(eJ, KJ.e7ga),
        tJ = lJ,
        gJ = VJ(nJ, KJ.e7ga),
        pJ = lJ,
        qJ = VJ(WJ, KJ.e7ga),
        jJ = lJ,
        IJ = VJ(PJ, KJ.e7ga),
        wJ = lJ,
        LJ = KJ.uHdZ(xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ, wJ);
      if (LJ[2]) throw GJ(LJ[1]);
      return sJ.__wrap(LJ[0])
    }

    function WJ() {
      const JJ = KJ.GaDB();
      var ZJ = jJ(JJ[0], JJ[1]);
      return KJ.DpvH(JJ[0], 4 * JJ[1], 4), ZJ
    }

    function PJ() {
      const JJ = KJ.JciU();
      var ZJ = jJ(JJ[0], JJ[1]);
      return KJ.DpvH(JJ[0], 4 * JJ[1], 4), ZJ
    }

    function xJ() {
      KJ.jVu2()
    }

    function FJ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ, WJ;
      try {
        const FJ = VJ(JJ, KJ.e7ga),
          iJ = lJ,
          hJ = QJ(ZJ, KJ.e7ga),
          SJ = lJ,
          RJ = VJ(cJ, KJ.e7ga),
          CJ = lJ,
          tJ = QJ(eJ, KJ.e7ga),
          gJ = lJ,
          pJ = function(JJ, ZJ) {
            const cJ = ZJ(1 * JJ.length, 1) >>> 0;
            return HJ().set(JJ, cJ / 1), lJ = JJ.length, cJ
          }(sJ, KJ.e7ga),
          qJ = lJ,
          jJ = KJ.QfFx(FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ);
        var PJ = jJ[0],
          xJ = jJ[1];
        if (jJ[3]) throw PJ = 0, xJ = 0, GJ(jJ[2]);
        return nJ = PJ, WJ = xJ, AJ(PJ, xJ)
      } finally {
        KJ.DpvH(nJ, WJ, 1)
      }
    }

    function iJ() {
      let JJ, ZJ;
      try {
        const cJ = KJ.Wrb3();
        return JJ = cJ[0], ZJ = cJ[1], AJ(cJ[0], cJ[1])
      } finally {
        KJ.DpvH(JJ, ZJ, 1)
      }
    }

    function hJ(JJ) {
      let ZJ, cJ;
      try {
        const nJ = KJ.sdSD(JJ);
        var eJ = nJ[0],
          sJ = nJ[1];
        if (nJ[3]) throw eJ = 0, sJ = 0, GJ(nJ[2]);
        return ZJ = eJ, cJ = sJ, AJ(eJ, sJ)
      } finally {
        KJ.DpvH(ZJ, cJ, 1)
      }
    }

    function SJ() {
      return KJ.KwTh() >>> 0
    }

    function RJ() {
      let JJ, ZJ;
      try {
        const cJ = KJ.e5FB();
        return JJ = cJ[0], ZJ = cJ[1], AJ(cJ[0], cJ[1])
      } finally {
        KJ.DpvH(JJ, ZJ, 1)
      }
    }

    function CJ(JJ, ZJ) {
      let cJ, eJ;
      try {
        const WJ = VJ(JJ, KJ.e7ga),
          PJ = lJ,
          xJ = QJ(ZJ, KJ.e7ga),
          FJ = lJ,
          iJ = KJ.wBW3(WJ, PJ, xJ, FJ);
        var sJ = iJ[0],
          nJ = iJ[1];
        if (iJ[3]) throw sJ = 0, nJ = 0, GJ(iJ[2]);
        return cJ = sJ, eJ = nJ, AJ(sJ, nJ)
      } finally {
        KJ.DpvH(cJ, eJ, 1)
      }
    }

    function tJ(JJ) {
      let ZJ, cJ;
      try {
        const nJ = KJ.Yueg(qJ(JJ));
        var eJ = nJ[0],
          sJ = nJ[1];
        if (nJ[3]) throw eJ = 0, sJ = 0, GJ(nJ[2]);
        return ZJ = eJ, cJ = sJ, AJ(eJ, sJ)
      } finally {
        KJ.DpvH(ZJ, cJ, 1)
      }
    }

    function gJ() {
      return {
        __proto__: null,
        YsxH: {
          __proto__: null,
          FzQS: function(JJ, ZJ) {
            return qJ(Error(AJ(JJ, ZJ)))
          },
          rtjl: function(JJ) {
            return null === aJ(JJ)
          },
          cgyV: function(JJ) {
            return "string" === typeof aJ(JJ)
          },
          TmQx: function(JJ, ZJ) {
            const cJ = aJ(ZJ),
              eJ = "string" === typeof cJ ? cJ : void 0;
            var sJ, nJ = void 0 === (sJ = eJ) || null === sJ ? 0 : function(JJ, ZJ, cJ) {
                if (void 0 === cJ) {
                  const cJ = YJ.encode(JJ),
                    eJ = ZJ(cJ.length, 1) >>> 0;
                  return HJ().subarray(eJ, eJ + cJ.length).set(cJ), lJ = cJ.length, eJ
                }
                let eJ = JJ.length,
                  sJ = ZJ(eJ, 1) >>> 0;
                const nJ = HJ();
                let WJ = 0;
                for (; WJ < eJ; WJ++) {
                  const ZJ = JJ.charCodeAt(WJ);
                  if (ZJ > 127) break;
                  nJ[sJ + WJ] = ZJ
                }
                if (WJ !== eJ) {
                  0 !== WJ && (JJ = JJ.slice(WJ)), sJ = cJ(sJ, eJ, eJ = WJ + 3 * JJ.length, 1) >>> 0;
                  const ZJ = HJ().subarray(sJ + WJ, sJ + eJ);
                  WJ += YJ.encodeInto(JJ, ZJ).written, sJ = cJ(sJ, eJ, WJ, 1) >>> 0
                }
                return lJ = WJ, sJ
              }(eJ, KJ.e7ga, KJ.k0tR),
              WJ = lJ;
            LJ().setInt32(JJ + 4, WJ, !0), LJ().setInt32(JJ + 0, nJ, !0)
          },
          yvn3: function(JJ, ZJ) {
            throw new Error(AJ(JJ, ZJ))
          },
          BorQ: function(JJ, ZJ) {
            return aJ(JJ).charCodeAt(ZJ >>> 0)
          },
          w4di: function(JJ, ZJ) {
            console.error(AJ(JJ, ZJ))
          },
          e8Wg: function(JJ) {
            return aJ(JJ).length
          },
          EvrV: function(JJ, ZJ) {
            return qJ(AJ(JJ, ZJ))
          },
          Or8o: function(JJ) {
            GJ(JJ)
          }
        }
      }
    }
    Symbol.dispose && (sJ.prototype[Symbol.dispose] = sJ.prototype.free);
    const pJ = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((JJ => KJ.zFZS(JJ, 1)));

    function qJ(JJ) {
      zJ === vJ.length && vJ.push(vJ.length + 1);
      const ZJ = zJ;
      return zJ = vJ[ZJ], vJ[ZJ] = JJ, ZJ
    }

    function jJ(JJ, ZJ) {
      JJ >>>= 0;
      const cJ = LJ(),
        eJ = [];
      for (let sJ = JJ; sJ < JJ + 4 * ZJ; sJ += 4) eJ.push(GJ(cJ.getUint32(sJ, !0)));
      return eJ
    }

    function IJ(JJ, ZJ) {
      return JJ >>>= 0, HJ().subarray(JJ / 1, JJ / 1 + ZJ)
    }
    let wJ = null;

    function LJ() {
      return null !== wJ && wJ.buffer === KJ.memory.buffer || (wJ = new DataView(KJ.memory.buffer)), wJ
    }

    function AJ(JJ, ZJ) {
      return function(JJ, ZJ) {
        MJ += ZJ, MJ >= dJ && (kJ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), kJ.decode(), MJ = ZJ);
        return kJ.decode(HJ().subarray(JJ, JJ + ZJ))
      }(JJ >>> 0, ZJ)
    }
    let bJ = null;
    let EJ = null;

    function HJ() {
      return null !== EJ && 0 !== EJ.byteLength || (EJ = new Uint8Array(KJ.memory.buffer)), EJ
    }

    function aJ(JJ) {
      return vJ[JJ]
    }
    let vJ = new Array(1024).fill(void 0);
    vJ.push(void 0, null, !0, !1);
    let zJ = vJ.length;

    function QJ(JJ, ZJ) {
      const cJ = ZJ(4 * JJ.length, 4) >>> 0;
      return (null !== bJ && 0 !== bJ.byteLength || (bJ = new Uint32Array(KJ.memory.buffer)), bJ).set(JJ, cJ / 4), lJ = JJ.length, cJ
    }

    function VJ(JJ, ZJ) {
      const cJ = ZJ(4 * JJ.length, 4) >>> 0,
        eJ = LJ();
      for (let sJ = 0; sJ < JJ.length; sJ++) eJ.setUint32(cJ + 4 * sJ, qJ(JJ[sJ]), !0);
      return lJ = JJ.length, cJ
    }

    function GJ(JJ) {
      const ZJ = aJ(JJ);
      return function(JJ) {
        JJ < 1028 || (vJ[JJ] = zJ, zJ = JJ)
      }(JJ), ZJ
    }
    let kJ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    kJ.decode();
    const dJ = 2146435072;
    let MJ = 0;
    const YJ = new TextEncoder;
    "encodeInto" in YJ || (YJ.encodeInto = function(JJ, ZJ) {
      const cJ = YJ.encode(JJ);
      return ZJ.set(cJ), {
        read: JJ.length,
        written: cJ.length
      }
    });
    let uJ, OJ, KJ, lJ = 0;

    function NJ(JJ, ZJ) {
      return OJ = JJ, KJ = JJ.exports, uJ = ZJ, wJ = null, bJ = null, EJ = null, KJ.odjI(), KJ
    }

    function yJ(JJ) {
      if (void 0 !== KJ) return KJ;
      void 0 !== JJ && (Object.getPrototypeOf(JJ) === Object.prototype ? ({
        module: JJ
      } = JJ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ZJ = gJ();
      JJ instanceof WebAssembly.Module || (JJ = new WebAssembly.Module(JJ));
      return NJ(new WebAssembly.Instance(JJ, ZJ), JJ)
    }
    async function DJ(JJ) {
      if (void 0 !== KJ) return KJ;
      void 0 !== JJ && (Object.getPrototypeOf(JJ) === Object.prototype ? ({
        module_or_path: JJ
      } = JJ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ZJ = gJ();
      ("string" === typeof JJ || "function" === typeof Request && JJ instanceof Request || "function" === typeof URL && JJ instanceof URL) && (JJ = fetch(JJ));
      const {
        instance: cJ,
        module: eJ
      } = await async function(JJ, ZJ) {
        if ("function" === typeof Response && JJ instanceof Response) {
          if (!JJ.ok) throw new Error(`failed to fetch Wasm: ${JJ.status} ${JJ.statusText} fetching '${JJ.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(JJ, ZJ)
          } catch (cJ) {
            if (! function(JJ) {
                switch (JJ) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(JJ.type) || "application/wasm" === JJ.headers.get("Content-Type")) throw cJ;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", cJ)
          }
          const eJ = await JJ.arrayBuffer();
          return await WebAssembly.instantiate(eJ, ZJ)
        } {
          const cJ = await WebAssembly.instantiate(JJ, ZJ);
          return cJ instanceof WebAssembly.Instance ? {
            instance: cJ,
            module: JJ
          } : cJ
        }
      }(await JJ, ZJ);
      return NJ(cJ, eJ)
    }
    var BJ = cJ(2414),
      rJ = cJ(7686);
    class mJ extends Error {
      stage;
      constructor(JJ, ZJ) {
        super((0, BJ.C)(JJ, ZJ), {
          cause: ZJ
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = JJ
      }
    }
    let fJ = null,
      XJ = null;

    function UJ() {
      return fJ ? Promise.resolve(fJ) : (XJ || (XJ = async function() {
        let JJ;
        try {
          JJ = await (0, BJ.E)(new cJ.U(cJ(7695)), (0, rJ.c)("bloxd_wasm_shader_pack"))
        } catch (ZJ) {
          throw new mJ((0, BJ.J)(ZJ), ZJ)
        }
        try {
          await DJ({
            module_or_path: JJ
          })
        } catch (ZJ) {
          throw new mJ("instantiate", ZJ)
        }
        return fJ = eJ, fJ
      }(), XJ.then(void 0, (() => {
        XJ = null
      }))), XJ)
    }
    var TJ = cJ(7704);

    function oJ(JJ) {
      let [ZJ, cJ, eJ, sJ] = JJ;
      const nJ = {
        file: ZJ,
        line: cJ,
        message: eJ
      };
      return sJ && (nJ.variants = sJ.map(TJ.j)), nJ
    }

    function JZ(JJ) {
      return JSON.parse(JJ).map(oJ)
    }

    function ZZ(JJ, ZJ) {
      if (!Number.isInteger(JJ) || JJ < 0 || JJ > 4294967295) throw new Error(`${ZJ} ${JJ} is not a whole number from 0 to 4294967295`);
      return JJ
    }

    function cZ(JJ) {
      return [JJ.named.map((JJ => JJ.name)), Uint32Array.from(JJ.named, (JJ => ZZ(JJ.id, "Texture ID")))]
    }
    const eZ = new WeakMap;
    const sZ = new WeakMap,
      nZ = new WeakSet;

    function WZ(JJ, ZJ) {
      if (nZ.has(JJ)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return ZJ()
      } catch (cJ) {
        throw cJ instanceof WebAssembly.RuntimeError && nZ.add(JJ), cJ
      }
    }

    function PZ(JJ) {
      let ZJ = sZ.get(JJ);
      if (!ZJ) {
        let cJ, eJ;
        ZJ = {
          KJJ: (ZJ, cJ) => WZ(JJ, (() => function(JJ, ZJ, cJ) {
            const eJ = JJ.KJJ(ZJ.map((JJ => JJ.path)), ZJ.map((JJ => JJ.source)), ...cZ(cJ), cJ.aliases.map((JJ => JJ.name)), cJ.aliases.map((JJ => JJ.texture)), cJ.aliases.map((JJ => JJ.kind)));
            let sJ = !1;
            try {
              const JJ = eJ.validationModuleCodes,
                ZJ = Array.from(eJ.validationModuleKeys, ((ZJ, cJ) => ({
                  key: (0, TJ.j)(ZJ),
                  code: JJ[cJ]
                }))),
                cJ = {
                  errors: JZ(eJ.qnJ),
                  offInStrict: JZ(eJ.jnJ),
                  variants: (0, TJ.f)(eJ),
                  validationModules: ZJ,
                  features: eJ.features
                };
              return ZJ.forEach(((JJ, ZJ) => {
                eZ.set(JJ, {
                  pack: eJ,
                  index: ZJ
                })
              })), sJ = ZJ.length > 0, cJ
            } finally {
              sJ || eJ.free()
            }
          }(JJ, ZJ, cJ))),
          mapValidationMessage: (ZJ, cJ) => {
            const eJ = eZ.get(ZJ);
            if (!eJ) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return oJ(JSON.parse(WZ(JJ, (() => eJ.pack.mapValidationMessage(eJ.index, cJ.lineNum, cJ.linePos, cJ.message, cJ.type)))))
          },
          HeJ: ZJ => WZ(JJ, (() => function(JJ, ZJ) {
            const cJ = new Int32Array(ZJ.length),
              eJ = [];
            return ZJ.forEach(((JJ, ZJ) => {
              cJ[ZJ] = JJ.variants ? JJ.variants.length : -1;
              for (const cJ of JJ.variants ?? []) eJ.push((0, TJ.h)(cJ))
            })), JZ(JJ.HeJ(ZJ.map((JJ => JJ.file)), Uint32Array.from(ZJ, (JJ => ZZ(JJ.line, "Diagnostic line"))), ZJ.map((JJ => JJ.message)), cJ, Uint8Array.from(eJ)))
          }(JJ, ZJ))),
          Lk: ZJ => WZ(JJ, (() => JJ.Lk(...cZ(ZJ)))),
          get SHADER_PACK_HEADER_VERSION() {
            return cJ ??= WZ(JJ, (() => JJ.gnJ())), cJ
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return eJ ??= WZ(JJ, (() => {
              const ZJ = JJ.RnJ();
              return JJ.SnJ().map(((JJ, cJ) => ({
                path: JJ,
                source: ZJ[cJ]
              })))
            })), eJ
          },
          pnJ: ZJ => WZ(JJ, (() => JJ.pnJ(ZJ))),
          resolveHeader: ZJ => WZ(JJ, (() => JJ.tnJ((0, TJ.h)(ZJ)))),
          CnJ: () => WZ(JJ, (() => JJ.CnJ()))
        }, sZ.set(JJ, ZJ)
      }
      return ZJ
    }
    var xZ = cJ(4528),
      FZ = cJ(336),
      iZ = cJ(7701);
    const hZ = "bloxdShaderPackWasmFailureReported";
    let SZ = null;

    function RZ() {
      return SZ ??= async function() {
        if ("undefined" === typeof WebAssembly) return CZ("unsupported", "This browser has no WebAssembly"), null;
        const JJ = (0, iZ.loadShaderPackTextures)().then((() => !0), (JJ => (console.error("Could not load the shader pack textures, so shader packs can't run", JJ), !1)));
        try {
          await (0, FZ.p)();
          const ZJ = await async function() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UJ;
            return PZ(await JJ())
          }();
          return await JJ ? ZJ : null
        } catch (ZJ) {
          const JJ = ZJ instanceof Error ? ZJ.message : String(ZJ);
          return CZ(xZ.c[ZJ instanceof mJ ? ZJ.stage : "instantiate"], JJ), null
        }
      }(), SZ
    }

    function CZ(JJ, ZJ) {
      (0, xZ.g)(hZ, `Shader pack wasm ${JJ}, so shader packs can't run: ${ZJ}`, ZJ, `shader_pack_${JJ}`)
    }
  },
  7695: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/bloxd_wasm_shader_pack_bg.1d276045c226a13f4328.wasm"
  },
  7686: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ = cJ(2414);
    const sJ = {
      bloxd_wasm: () => "a499e41c9676e9d6b0e4422d296bc0358d2b111321431982cf1934c8099886e4",
      bloxd_wasm_client: () => "9f341263d117b87c69c1ca107aabd92ecf783158ca3adf5e74452552d41e1e96",
      bloxd_wasm_workers: () => "d82cd23baf4e9cdf4290bb45c3fe98b92363d942bfb190043bf7602511bd3f0a",
      bloxd_wasm_models: () => "d87490f85a2b862abfa33e25beb678b104a4e4b8e8bd0ff792b1fa4e195e86ea",
      bloxd_wasm_webgpu: () => "6f2ba89d3255e52645ff096dae8039ebd40e2fafa2ba7799cb475e68e71556fc",
      bloxd_wasm_webgl: () => "707049ef4ab26f93d07a955e8e6bbfbc494cab725a732e5ecc12b419680a6f0f",
      bloxd_wasm_webgl1: () => "85ce287f7746e5ff85b5be8c45dd4de99e3b625365562018c384ed357a2bbef3",
      bloxd_wasm_replay: () => "9ba5a83a1072e5351cfd3f63a13e60dab8c7fca7256e25d73d7b72bd3f644937",
      bloxd_wasm_recorder: () => "c7d49e11d8ba9f031b9e3c5b89257dbea1f7af37d3c1486ff90a5e78c8112ed3",
      bloxd_wasm_anim: () => "da8814428fd3d23df076d3695c0316f379e39ccd76cbc27e57118021c8739884",
      bloxd_wasm_textures: () => "d679437066e0e5026b13b017ea28accb7b62e3ad8e87266464ef1eccd0dd461e",
      bloxd_wasm_shader_pack: () => "0931fb821684e5dea694b7a7cacd8aeefec5f06507b49316b9243a2d8d6714a9"
    };
    var nJ = cJ(5560);

    function WJ(JJ) {
      const ZJ = Object.prototype.hasOwnProperty.call(sJ, JJ) ? sJ[JJ]() : void 0;
      if (void 0 !== ZJ) return {
        sha256: ZJ,
        onMismatch: nJ.v
      };
      throw new eJ.g(`${JJ} has no release digest, so this build refuses it`)
    }
  },
  7704: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => IJ,
      f: () => wJ,
      h: () => qJ,
      j: () => pJ
    });
    var eJ = cJ(7710);
    const sJ = 6,
      nJ = 3,
      WJ = 1,
      PJ = 2,
      xJ = 4,
      FJ = 8,
      iJ = 16,
      hJ = 32,
      SJ = 64,
      RJ = 128,
      CJ = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function tJ(JJ) {
      if (!JJ) return 0;
      const ZJ = CJ.indexOf(JJ);
      if (ZJ <= 0) throw new Error(`"${JJ}" is not a shader pack hook function`);
      return ZJ
    }

    function gJ(JJ) {
      if (0 === JJ) return null;
      const ZJ = CJ[JJ];
      if (void 0 === ZJ) throw new Error(`${JJ} is not a shader pack hook function id`);
      return ZJ
    }

    function pJ(JJ) {
      const ZJ = eJ.b.length;
      return {
        strict: JJ >= ZJ,
        program: eJ.b[JJ % ZJ]
      }
    }

    function qJ(JJ) {
      return Number(JJ.strict) * eJ.b.length + eJ.b.indexOf(JJ.program)
    }

    function jJ(JJ) {
      return "" === JJ ? [] : JJ.split(" ")
    }

    function IJ(JJ) {
      const ZJ = {
        variantFlags: new Uint8Array(sJ),
        hooks: new Uint8Array(sJ * nJ),
        moduleCodes: Array(sJ).fill(""),
        reads: Array(2 * sJ).fill("")
      };
      for (const cJ of JJ) {
        const JJ = qJ(cJ.key),
          eJ = (JJ, ZJ) => null === cJ.hooks.surface || cJ.reads.fragment.includes(JJ) ? 0 : ZJ;
        ZJ.variantFlags[JJ] = (cJ.sceneDepth ? WJ : 0) | (cJ.movesVertices ? PJ : 0) | (cJ.sunShadow ? xJ : 0) | (cJ.airShadow ? FJ : 0) | (cJ.discards ? iJ : 0) | eJ("localPosition", hJ) | eJ("enchantSpeed", SJ) | eJ("enchantTier", RJ), ZJ.hooks[JJ * nJ] = tJ(cJ.hooks.vertex), ZJ.hooks[JJ * nJ + 1] = tJ(cJ.hooks.surface), ZJ.hooks[JJ * nJ + 2] = tJ(cJ.hooks.light), ZJ.moduleCodes[JJ] = cJ.moduleCode, ZJ.reads[2 * JJ] = cJ.reads.vertex.join(" "), ZJ.reads[2 * JJ + 1] = cJ.reads.fragment.join(" ")
      }
      return ZJ
    }

    function wJ(JJ) {
      const {
        hooks: ZJ,
        moduleCodes: cJ,
        reads: eJ
      } = JJ;
      return Array.from(JJ.variantFlags, ((JJ, sJ) => {
        const hJ = sJ * nJ;
        return {
          key: pJ(sJ),
          hooks: {
            vertex: gJ(ZJ[hJ]),
            surface: gJ(ZJ[hJ + 1]),
            light: gJ(ZJ[hJ + 2])
          },
          moduleCode: cJ[sJ],
          sceneDepth: 0 !== (JJ & WJ),
          sunShadow: 0 !== (JJ & xJ),
          airShadow: 0 !== (JJ & FJ),
          movesVertices: 0 !== (JJ & PJ),
          discards: 0 !== (JJ & iJ),
          reads: {
            vertex: jJ(eJ[2 * sJ]),
            fragment: jJ(eJ[2 * sJ + 1])
          }
        }
      }))
    }
  },
  7710: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      c: () => WJ,
      d: () => PJ,
      e: () => sJ,
      h: () => nJ
    });
    const eJ = ["terrain", "liquid", "model"];

    function sJ() {
      const JJ = [];
      for (const ZJ of [!1, !0])
        for (const cJ of eJ) JJ.push({
          strict: ZJ,
          program: cJ
        });
      return JJ
    }

    function nJ(JJ) {
      return `${JJ.strict?"strict":"allow"}.${JJ.program}`
    }

    function WJ(JJ) {
      return !JJ.hooks.vertex && !JJ.hooks.surface && !JJ.hooks.light
    }

    function PJ(JJ, ZJ) {
      return "off" !== ZJ && (null === JJ || JJ.some((JJ => JJ.key.strict === ("strict" === ZJ) && !WJ(JJ))))
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);