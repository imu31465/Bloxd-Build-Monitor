export const id = 158;
export const ids = [158];
export const modules = {
  8287: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      loadPageShaderPackCompiler: () => xu
    });
    var tU = {};
    FU.r(tU), FU.d(tU, {
      YgU: () => aU,
      Jm: () => gU,
      default: () => OU,
      VgU: () => pU,
      DgU: () => nU,
      initSync: () => lU,
      Lo: () => NU,
      UpU: () => dU,
      upU: () => AU,
      FpU: () => oU,
      qJ: () => WU,
      tpU: () => KU,
      Rm: () => xU,
      apU: () => LU
    });
    class aU {
      static __wrap(UU) {
        const uU = Object.create(aU.prototype);
        return uU.__wbg_ptr = UU, bU.register(uU, uU.__wbg_ptr, uU), uU
      }
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, bU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        XU.FDGy(UU, 0)
      }
      get gpU() {
        let UU, uU;
        try {
          const FU = XU.XOvV(this.__wbg_ptr);
          return UU = FU[0], uU = FU[1], GU(FU[0], FU[1])
        } finally {
          XU.dVN9(UU, uU, 1)
        }
      }
      get features() {
        const UU = XU.htdA(this.__wbg_ptr);
        var uU = CU(UU[0], UU[1]);
        return XU.dVN9(UU[0], 4 * UU[1], 4), uU
      }
      get hooks() {
        const UU = XU.gqp5(this.__wbg_ptr);
        var uU = vU(UU[0], UU[1]).slice();
        return XU.dVN9(UU[0], 1 * UU[1], 1), uU
      }
      mapValidationMessage(UU, uU, FU, tU, aU) {
        let gU, pU;
        try {
          const dU = XU.MQdf(this.__wbg_ptr, UU, uU, FU, qU(tU), qU(aU));
          var nU = dU[0],
            NU = dU[1];
          if (dU[3]) throw nU = 0, NU = 0, jU(dU[2]);
          return gU = nU, pU = NU, GU(nU, NU)
        } finally {
          XU.dVN9(gU, pU, 1)
        }
      }
      get moduleCodes() {
        const UU = XU.WF1T(this.__wbg_ptr);
        var uU = CU(UU[0], UU[1]);
        return XU.dVN9(UU[0], 4 * UU[1], 4), uU
      }
      get ppU() {
        let UU, uU;
        try {
          const FU = XU.AYPa(this.__wbg_ptr);
          return UU = FU[0], uU = FU[1], GU(FU[0], FU[1])
        } finally {
          XU.dVN9(UU, uU, 1)
        }
      }
      get reads() {
        const UU = XU.cSXH(this.__wbg_ptr);
        var uU = CU(UU[0], UU[1]);
        return XU.dVN9(UU[0], 4 * UU[1], 4), uU
      }
      get validationModuleCodes() {
        const UU = XU.QMQK(this.__wbg_ptr);
        var uU = CU(UU[0], UU[1]);
        return XU.dVN9(UU[0], 4 * UU[1], 4), uU
      }
      get validationModuleKeys() {
        const UU = XU.dPZU(this.__wbg_ptr);
        var uU = vU(UU[0], UU[1]).slice();
        return XU.dVN9(UU[0], 1 * UU[1], 1), uU
      }
      get variantFlags() {
        const UU = XU.inIk(this.__wbg_ptr);
        var uU, FU, tU = (uU = UU[0], FU = UU[1], uU >>>= 0, (null !== PU && 0 !== PU.byteLength || (PU = new Uint16Array(XU.memory.buffer)), PU).subarray(uU / 2, uU / 2 + FU)).slice();
        return XU.dVN9(UU[0], 2 * UU[1], 2), tU
      }
    }

    function gU(UU, uU, FU, tU, gU, pU, nU) {
      const NU = ZU(UU, XU.hOFs),
        dU = RU,
        AU = ZU(uU, XU.hOFs),
        oU = RU,
        WU = ZU(FU, XU.hOFs),
        KU = RU,
        xU = SU(tU, XU.hOFs),
        LU = RU,
        eU = ZU(gU, XU.hOFs),
        bU = RU,
        qU = ZU(pU, XU.hOFs),
        CU = RU,
        vU = ZU(nU, XU.hOFs),
        iU = RU,
        sU = XU.vFSp(NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU);
      if (sU[2]) throw jU(sU[1]);
      return aU.__wrap(sU[0])
    }

    function pU() {
      const UU = XU.zdUk();
      var uU = CU(UU[0], UU[1]);
      return XU.dVN9(UU[0], 4 * UU[1], 4), uU
    }

    function nU() {
      const UU = XU.gIel();
      var uU = CU(UU[0], UU[1]);
      return XU.dVN9(UU[0], 4 * UU[1], 4), uU
    }

    function NU() {
      XU.exSp()
    }

    function dU(UU, uU, FU, tU, aU) {
      let gU, pU;
      try {
        const dU = ZU(UU, XU.hOFs),
          AU = RU,
          oU = SU(uU, XU.hOFs),
          WU = RU,
          KU = ZU(FU, XU.hOFs),
          xU = RU,
          LU = SU(tU, XU.hOFs),
          eU = RU,
          bU = function(UU, uU) {
            const FU = uU(1 * UU.length, 1) >>> 0;
            return yU().set(UU, FU / 1), RU = UU.length, FU
          }(aU, XU.hOFs),
          qU = RU,
          CU = XU.nJkp(dU, AU, oU, WU, KU, xU, LU, eU, bU, qU);
        var nU = CU[0],
          NU = CU[1];
        if (CU[3]) throw nU = 0, NU = 0, jU(CU[2]);
        return gU = nU, pU = NU, GU(nU, NU)
      } finally {
        XU.dVN9(gU, pU, 1)
      }
    }

    function AU() {
      let UU, uU;
      try {
        const FU = XU.ZUqM();
        return UU = FU[0], uU = FU[1], GU(FU[0], FU[1])
      } finally {
        XU.dVN9(UU, uU, 1)
      }
    }

    function oU(UU) {
      let uU, FU;
      try {
        const gU = XU.RXyO(UU);
        var tU = gU[0],
          aU = gU[1];
        if (gU[3]) throw tU = 0, aU = 0, jU(gU[2]);
        return uU = tU, FU = aU, GU(tU, aU)
      } finally {
        XU.dVN9(uU, FU, 1)
      }
    }

    function WU() {
      return XU.O3nK() >>> 0
    }

    function KU() {
      let UU, uU;
      try {
        const FU = XU.QCyo();
        return UU = FU[0], uU = FU[1], GU(FU[0], FU[1])
      } finally {
        XU.dVN9(UU, uU, 1)
      }
    }

    function xU(UU, uU) {
      let FU, tU;
      try {
        const pU = ZU(UU, XU.hOFs),
          nU = RU,
          NU = SU(uU, XU.hOFs),
          dU = RU,
          AU = XU.srTi(pU, nU, NU, dU);
        var aU = AU[0],
          gU = AU[1];
        if (AU[3]) throw aU = 0, gU = 0, jU(AU[2]);
        return FU = aU, tU = gU, GU(aU, gU)
      } finally {
        XU.dVN9(FU, tU, 1)
      }
    }

    function LU(UU) {
      let uU, FU;
      try {
        const gU = XU.Lpie(qU(UU));
        var tU = gU[0],
          aU = gU[1];
        if (gU[3]) throw tU = 0, aU = 0, jU(gU[2]);
        return uU = tU, FU = aU, GU(tU, aU)
      } finally {
        XU.dVN9(uU, FU, 1)
      }
    }

    function eU() {
      return {
        __proto__: null,
        pN20: {
          __proto__: null,
          Swkh: function(UU, uU) {
            return qU(Error(GU(UU, uU)))
          },
          amYk: function(UU) {
            return null === cU(UU)
          },
          N0fw: function(UU) {
            return "string" === typeof cU(UU)
          },
          jfTH: function(UU, uU) {
            const FU = cU(uU),
              tU = "string" === typeof FU ? FU : void 0;
            var aU, gU = void 0 === (aU = tU) || null === aU ? 0 : function(UU, uU, FU) {
                if (void 0 === FU) {
                  const FU = kU.encode(UU),
                    tU = uU(FU.length, 1) >>> 0;
                  return yU().subarray(tU, tU + FU.length).set(FU), RU = FU.length, tU
                }
                let tU = UU.length,
                  aU = uU(tU, 1) >>> 0;
                const gU = yU();
                let pU = 0;
                for (; pU < tU; pU++) {
                  const uU = UU.charCodeAt(pU);
                  if (uU > 127) break;
                  gU[aU + pU] = uU
                }
                if (pU !== tU) {
                  0 !== pU && (UU = UU.slice(pU)), aU = FU(aU, tU, tU = pU + 3 * UU.length, 1) >>> 0;
                  const uU = yU().subarray(aU + pU, aU + tU);
                  pU += kU.encodeInto(UU, uU).written, aU = FU(aU, tU, pU, 1) >>> 0
                }
                return RU = pU, aU
              }(tU, XU.hOFs, XU.khGc),
              pU = RU;
            sU().setInt32(UU + 4, pU, !0), sU().setInt32(UU + 0, gU, !0)
          },
          NaO6: function(UU, uU) {
            throw new Error(GU(UU, uU))
          },
          sL62: function(UU, uU) {
            return cU(UU).charCodeAt(uU >>> 0)
          },
          SrlU: function(UU, uU) {
            console.error(GU(UU, uU))
          },
          GOGt: function(UU) {
            return cU(UU).length
          },
          Ob5g: function(UU, uU) {
            return qU(GU(UU, uU))
          },
          d4Mj: function(UU) {
            jU(UU)
          }
        }
      }
    }
    Symbol.dispose && (aU.prototype[Symbol.dispose] = aU.prototype.free);
    const bU = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((UU => XU.FDGy(UU, 1)));

    function qU(UU) {
      JU === zU.length && zU.push(zU.length + 1);
      const uU = JU;
      return JU = zU[uU], zU[uU] = UU, uU
    }

    function CU(UU, uU) {
      UU >>>= 0;
      const FU = sU(),
        tU = [];
      for (let aU = UU; aU < UU + 4 * uU; aU += 4) tU.push(jU(FU.getUint32(aU, !0)));
      return tU
    }

    function vU(UU, uU) {
      return UU >>>= 0, yU().subarray(UU / 1, UU / 1 + uU)
    }
    let iU = null;

    function sU() {
      return null !== iU && iU.buffer === XU.memory.buffer || (iU = new DataView(XU.memory.buffer)), iU
    }

    function GU(UU, uU) {
      return function(UU, uU) {
        IU += uU, IU >= rU && (QU = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), QU.decode(), IU = uU);
        return QU.decode(yU().subarray(UU, UU + uU))
      }(UU >>> 0, uU)
    }
    let PU = null;
    let hU = null;
    let EU = null;

    function yU() {
      return null !== EU && 0 !== EU.byteLength || (EU = new Uint8Array(XU.memory.buffer)), EU
    }

    function cU(UU) {
      return zU[UU]
    }
    let zU = new Array(1024).fill(void 0);
    zU.push(void 0, null, !0, !1);
    let JU = zU.length;

    function SU(UU, uU) {
      const FU = uU(4 * UU.length, 4) >>> 0;
      return (null !== hU && 0 !== hU.byteLength || (hU = new Uint32Array(XU.memory.buffer)), hU).set(UU, FU / 4), RU = UU.length, FU
    }

    function ZU(UU, uU) {
      const FU = uU(4 * UU.length, 4) >>> 0,
        tU = sU();
      for (let aU = 0; aU < UU.length; aU++) tU.setUint32(FU + 4 * aU, qU(UU[aU]), !0);
      return RU = UU.length, FU
    }

    function jU(UU) {
      const uU = cU(UU);
      return function(UU) {
        UU < 1028 || (zU[UU] = JU, JU = UU)
      }(UU), uU
    }
    let QU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    QU.decode();
    const rU = 2146435072;
    let IU = 0;
    const kU = new TextEncoder;
    "encodeInto" in kU || (kU.encodeInto = function(UU, uU) {
      const FU = kU.encode(UU);
      return uU.set(FU), {
        read: UU.length,
        written: FU.length
      }
    });
    let BU, MU, XU, RU = 0;

    function fU(UU, uU) {
      return MU = UU, XU = UU.exports, BU = uU, iU = null, PU = null, hU = null, EU = null, XU.YXCt(), XU
    }

    function lU(UU) {
      if (void 0 !== XU) return XU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const uU = eU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return fU(new WebAssembly.Instance(UU, uU), UU)
    }
    async function OU(UU) {
      if (void 0 !== XU) return XU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const uU = eU();
      ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
      const {
        instance: FU,
        module: tU
      } = await async function(UU, uU) {
        if ("function" === typeof Response && UU instanceof Response) {
          if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(UU, uU)
          } catch (FU) {
            if (! function(UU) {
                switch (UU) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(UU.type) || "application/wasm" === UU.headers.get("Content-Type")) throw FU;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", FU)
          }
          const tU = await UU.arrayBuffer();
          return await WebAssembly.instantiate(tU, uU)
        } {
          const FU = await WebAssembly.instantiate(UU, uU);
          return FU instanceof WebAssembly.Instance ? {
            instance: FU,
            module: UU
          } : FU
        }
      }(await UU, uU);
      return fU(FU, tU)
    }
    var TU = FU(2869),
      HU = FU(8294);
    class mU extends Error {
      stage;
      constructor(UU, uU) {
        super((0, TU.E)(UU, uU), {
          cause: uU
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = UU
      }
    }
    let wU = null,
      YU = null;

    function VU() {
      return wU ? Promise.resolve(wU) : (YU || (YU = async function() {
        let UU;
        try {
          UU = await (0, TU.H)(new FU.U(FU(8299)), (0, HU.d)("bloxd_wasm_shader_pack"))
        } catch (uU) {
          throw new mU((0, TU.L)(uU), uU)
        }
        try {
          await OU({
            module_or_path: UU
          })
        } catch (uU) {
          throw new mU("instantiate", uU)
        }
        return wU = tU, wU
      }(), YU.then(void 0, (() => {
        YU = null
      }))), YU)
    }
    var DU = FU(8308);

    function Uu(UU) {
      let [uU, FU, tU, aU] = UU;
      const gU = {
        file: uU,
        line: FU,
        message: tU
      };
      return aU && (gU.variants = aU.map(DU.m)), gU
    }

    function uu(UU) {
      return JSON.parse(UU).map(Uu)
    }

    function Fu(UU, uU) {
      if (!Number.isInteger(UU) || UU < 0 || UU > 4294967295) throw new Error(`${uU} ${UU} is not a whole number from 0 to 4294967295`);
      return UU
    }

    function tu(UU) {
      return [UU.named.map((UU => UU.name)), Uint32Array.from(UU.named, (UU => Fu(UU.id, "Texture ID")))]
    }
    const au = new WeakMap;
    const gu = new WeakMap,
      pu = new WeakSet;

    function nu(UU, uU) {
      if (pu.has(UU)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return uU()
      } catch (FU) {
        throw FU instanceof WebAssembly.RuntimeError && pu.add(UU), FU
      }
    }

    function Nu(UU) {
      let uU = gu.get(UU);
      if (!uU) {
        let FU, tU;
        uU = {
          Jm: (uU, FU) => nu(UU, (() => function(UU, uU, FU) {
            const tU = UU.Jm(uU.map((UU => UU.path)), uU.map((UU => UU.source)), ...tu(FU), FU.aliases.map((UU => UU.name)), FU.aliases.map((UU => UU.texture)), FU.aliases.map((UU => UU.kind)));
            let aU = !1;
            try {
              const UU = tU.validationModuleCodes,
                uU = Array.from(tU.validationModuleKeys, ((uU, FU) => ({
                  key: (0, DU.m)(uU),
                  code: UU[FU]
                }))),
                FU = {
                  errors: uu(tU.gpU),
                  offInStrict: uu(tU.ppU),
                  variants: (0, DU.g)(tU),
                  validationModules: uU,
                  features: tU.features
                };
              return uU.forEach(((UU, uU) => {
                au.set(UU, {
                  pack: tU,
                  index: uU
                })
              })), aU = uU.length > 0, FU
            } finally {
              aU || tU.free()
            }
          }(UU, uU, FU))),
          mapValidationMessage: (uU, FU) => {
            const tU = au.get(uU);
            if (!tU) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Uu(JSON.parse(nu(UU, (() => tU.pack.mapValidationMessage(tU.index, FU.lineNum, FU.linePos, FU.message, FU.type)))))
          },
          UpU: uU => nu(UU, (() => function(UU, uU) {
            const FU = new Int32Array(uU.length),
              tU = [];
            return uU.forEach(((UU, uU) => {
              FU[uU] = UU.variants ? UU.variants.length : -1;
              for (const FU of UU.variants ?? []) tU.push((0, DU.j)(FU))
            })), uu(UU.UpU(uU.map((UU => UU.file)), Uint32Array.from(uU, (UU => Fu(UU.line, "Diagnostic line"))), uU.map((UU => UU.message)), FU, Uint8Array.from(tU)))
          }(UU, uU))),
          Rm: uU => nu(UU, (() => UU.Rm(...tu(uU)))),
          get SHADER_PACK_HEADER_VERSION() {
            return FU ??= nu(UU, (() => UU.tpU())), FU
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return tU ??= nu(UU, (() => {
              const uU = UU.DgU();
              return UU.VgU().map(((UU, FU) => ({
                path: UU,
                source: uU[FU]
              })))
            })), tU
          },
          apU: uU => nu(UU, (() => UU.apU(uU))),
          resolveHeader: uU => nu(UU, (() => UU.FpU((0, DU.j)(uU)))),
          upU: () => nu(UU, (() => UU.upU()))
        }, gu.set(UU, uU)
      }
      return uU
    }
    var du = FU(5218),
      Au = FU(349),
      ou = FU(4628);
    const Wu = "bloxdShaderPackWasmFailureReported";
    let Ku = null;

    function xu() {
      return Ku ??= async function() {
        if ("undefined" === typeof WebAssembly) return Lu("unsupported", "This browser has no WebAssembly"), null;
        const UU = (0, ou.loadShaderPackTextures)().then((() => !0), (UU => (console.error("Could not load the shader pack textures, so shader packs can't run", UU), !1)));
        try {
          await (0, Au.n)();
          const uU = await async function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU;
            return Nu(await UU())
          }();
          return await UU ? uU : null
        } catch (uU) {
          const UU = uU instanceof Error ? uU.message : String(uU);
          return Lu(du.e[uU instanceof mU ? uU.stage : "instantiate"], UU), null
        }
      }(), Ku
    }

    function Lu(UU, uU) {
      (0, du.g)(Wu, `Shader pack wasm ${UU}, so shader packs can't run: ${uU}`, uU, `shader_pack_${UU}`)
    }
  },
  8299: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/bloxd_wasm_shader_pack_bg.1553bef81efe83a71888.wasm"
  },
  8294: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(2869);
    const aU = {
      bloxd_wasm: () => "9fecae377af2c2b8633e8da43c7cf23864faf9144a29442a83a71435f38b5ec7",
      bloxd_wasm_client: () => "d499112d90ed84fe9ca31558fd368ab0c7a6db0a50b2ec8c42ebc0b47fc2b512",
      bloxd_wasm_workers: () => "72570fd2798d13a91095acfb4709f2f2c6f799d9022c03bed64568f6b3fc790e",
      bloxd_wasm_models: () => "c2f082b9c25f05b4eba8e92cb8f88b6c859167c98417fc24f960af4e259ed462",
      bloxd_wasm_webgpu: () => "874e60c70299c4fd0f19ab3440b75ef1e80fd97bbaa15c05d17051c6bde8a31e",
      bloxd_wasm_webgl: () => "d59b89598f16915d694e78b995bb039434eefaa93893a69e363370bd33d30209",
      bloxd_wasm_webgl1: () => "1cc4d61233b0407afbaaba33b754233f1f62aaaac3e6731798585c8b0f79e5e8",
      bloxd_wasm_replay: () => "9e780261a5bfd1cf5128ba1bcb96a72ba0b49dc0b5baaa0a54a67a79ac12a3a0",
      bloxd_wasm_recorder: () => "03517a2cad7d090f8fa8a968f9d5a3bce84d4d6496c0f3dc2eee842a06edb6f2",
      bloxd_wasm_anim: () => "741ebf25a7744fc5790c868eb1d1dca22619b6e52457524b5a4c91f02ed8d5e2",
      bloxd_wasm_textures: () => "cf48663e5ea58ccd58550c5e0c7264358b59c2a1c7adfdde29a871a1d902b12b",
      bloxd_wasm_shader_pack: () => "f80dfa56e18e6ed99dc2f27c8718ca4ad66cae91745b97f195c20311b5df41f9"
    };
    var gU = FU(6279);

    function pU(UU) {
      const uU = Object.prototype.hasOwnProperty.call(aU, UU) ? aU[UU]() : void 0;
      if (void 0 !== uU) return {
        sha256: uU,
        onMismatch: gU.x
      };
      throw new tU.i(`${UU} has no release digest, so this build refuses it`)
    }
  },
  8308: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => yU,
      g: () => cU,
      j: () => PU,
      m: () => GU
    });
    var tU = FU(8310);
    const aU = 8,
      gU = 3,
      pU = 1,
      nU = 2,
      NU = 4,
      dU = 8,
      AU = 16,
      oU = 32,
      WU = 64,
      KU = 128,
      xU = 256,
      LU = 512,
      eU = 1024,
      bU = 2048,
      qU = 16384,
      CU = 32768,
      vU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", tU.j, tU.i];

    function iU(UU) {
      if (!UU) return 0;
      const uU = vU.indexOf(UU);
      if (uU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
      return uU
    }

    function sU(UU) {
      if (0 === UU) return null;
      const uU = vU[UU];
      if (void 0 === uU) throw new Error(`${UU} is not a shader pack hook function id`);
      return uU
    }

    function GU(UU) {
      const uU = tU.e.length;
      return {
        strict: UU >= uU,
        program: tU.e[UU % uU]
      }
    }

    function PU(UU) {
      return Number(UU.strict) * tU.e.length + tU.e.indexOf(UU.program)
    }

    function hU(UU) {
      return "" === UU ? [] : UU.split(" ")
    }

    function EU(UU) {
      if (null === UU) return 0;
      if (UU === tU.j) return xU;
      if (UU === tU.i) return LU;
      throw new Error(`"${UU}" is not what bloxdSky calls`)
    }

    function yU(UU) {
      const uU = {
        variantFlags: new Uint16Array(aU),
        hooks: new Uint8Array(aU * gU),
        moduleCodes: Array(aU).fill(""),
        reads: Array(2 * aU).fill("")
      };
      for (const FU of UU) {
        const UU = PU(FU.key),
          tU = (UU, uU) => null === FU.hooks.surface || FU.reads.fragment.includes(UU) ? 0 : uU;
        uU.variantFlags[UU] = (FU.sceneDepth ? pU : 0) | (FU.movesVertices ? nU : 0) | (FU.sunShadow ? NU : 0) | (FU.airShadow ? dU : 0) | (FU.discards ? AU : 0) | tU("localPosition", oU) | tU("enchantSpeed", WU) | tU("enchantTier", KU) | EU(FU.sky) | (FU.noise ? eU : 0) | (FU.stars ? bU : 0) | (FU.texel ? qU : 0) | (FU.skyCells ? CU : 0), uU.hooks[UU * gU] = iU(FU.hooks.vertex), uU.hooks[UU * gU + 1] = iU(FU.hooks.surface), uU.hooks[UU * gU + 2] = iU(FU.hooks.light), uU.moduleCodes[UU] = FU.moduleCode, uU.reads[2 * UU] = FU.reads.vertex.join(" "), uU.reads[2 * UU + 1] = FU.reads.fragment.join(" ")
      }
      return uU
    }

    function cU(UU) {
      const {
        hooks: uU,
        moduleCodes: FU,
        reads: aU
      } = UU;
      return Array.from(UU.variantFlags, ((UU, oU) => {
        const WU = oU * gU;
        return {
          key: GU(oU),
          hooks: {
            vertex: sU(uU[WU]),
            surface: sU(uU[WU + 1]),
            light: sU(uU[WU + 2])
          },
          moduleCode: FU[oU],
          sceneDepth: 0 !== (UU & pU),
          sunShadow: 0 !== (UU & NU),
          airShadow: 0 !== (UU & dU),
          movesVertices: 0 !== (UU & nU),
          discards: 0 !== (UU & AU),
          sky: 0 !== (UU & xU) ? tU.j : 0 !== (UU & LU) ? tU.i : null,
          noise: 0 !== (UU & eU),
          stars: 0 !== (UU & bU),
          texel: 0 !== (UU & qU),
          skyCells: 0 !== (UU & CU),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FU[oU]),
          reads: {
            vertex: hU(aU[2 * oU]),
            fragment: hU(aU[2 * oU + 1])
          }
        }
      }))
    }
  },
  8310: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => gU,
      i: () => pU,
      j: () => aU,
      n: () => dU,
      q: () => AU,
      t: () => nU,
      w: () => NU
    });
    const tU = ["terrain", "liquid", "model", "sky"],
      aU = "bloxdSkyLight",
      gU = "bloxdSky",
      pU = "bloxdDefaultSkyLight";

    function nU() {
      const UU = [];
      for (const uU of [!1, !0])
        for (const FU of tU) UU.push({
          strict: uU,
          program: FU
        });
      return UU
    }

    function NU(UU) {
      return `${UU.strict?"strict":"allow"}.${UU.program}`
    }

    function dU(UU) {
      return !UU.hooks.vertex && !UU.hooks.surface && !UU.hooks.light
    }

    function AU(UU, uU) {
      return "off" !== uU && (null === UU || UU.some((UU => UU.key.strict === ("strict" === uU) && !dU(UU))))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);