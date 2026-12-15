export const id = 176;
export const ids = [176];
export const modules = {
  9164: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      loadPageShaderPackCompiler: () => gy
    });
    var kO = {};
    EO.r(kO), EO.d(kO, {
      x_: () => LO,
      Cx: () => zO,
      default: () => CO,
      N_: () => nO,
      P_: () => dO,
      initSync: () => aO,
      HE: () => BO,
      kN: () => HO,
      r_: () => QO,
      A_: () => hO,
      RJ: () => VO,
      e_: () => tO,
      zN: () => gO,
      S_: () => wO
    });
    class LO {
      static __wrap(OO) {
        const yO = Object.create(LO.prototype);
        return yO.__wbg_ptr = OO, DO.register(yO, yO.__wbg_ptr, yO), yO
      }
      __destroy_into_raw() {
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, DO.unregister(this), OO
      }
      free() {
        const OO = this.__destroy_into_raw();
        IO.smEi(OO, 0)
      }
      get M_() {
        let OO, yO;
        try {
          const EO = IO.zkT7(this.__wbg_ptr);
          return OO = EO[0], yO = EO[1], fO(EO[0], EO[1])
        } finally {
          IO.qGdx(OO, yO, 1)
        }
      }
      get features() {
        const OO = IO.gRhq(this.__wbg_ptr);
        var yO = RO(OO[0], OO[1]);
        return IO.qGdx(OO[0], 4 * OO[1], 4), yO
      }
      get hooks() {
        const OO = IO.zxQv(this.__wbg_ptr);
        var yO = KO(OO[0], OO[1]).slice();
        return IO.qGdx(OO[0], 1 * OO[1], 1), yO
      }
      mapValidationMessage(OO, yO, EO, kO, LO) {
        let zO, nO;
        try {
          const HO = IO.JZTE(this.__wbg_ptr, OO, yO, EO, UO(kO), UO(LO));
          var dO = HO[0],
            BO = HO[1];
          if (HO[3]) throw dO = 0, BO = 0, iO(HO[2]);
          return zO = dO, nO = BO, fO(dO, BO)
        } finally {
          IO.qGdx(zO, nO, 1)
        }
      }
      get moduleCodes() {
        const OO = IO.sG42(this.__wbg_ptr);
        var yO = RO(OO[0], OO[1]);
        return IO.qGdx(OO[0], 4 * OO[1], 4), yO
      }
      get B5() {
        let OO, yO;
        try {
          const EO = IO.uB2u(this.__wbg_ptr);
          return OO = EO[0], yO = EO[1], fO(EO[0], EO[1])
        } finally {
          IO.qGdx(OO, yO, 1)
        }
      }
      get reads() {
        const OO = IO.FTHv(this.__wbg_ptr);
        var yO = RO(OO[0], OO[1]);
        return IO.qGdx(OO[0], 4 * OO[1], 4), yO
      }
      get validationModuleCodes() {
        const OO = IO.eJZG(this.__wbg_ptr);
        var yO = RO(OO[0], OO[1]);
        return IO.qGdx(OO[0], 4 * OO[1], 4), yO
      }
      get validationModuleKeys() {
        const OO = IO.VhPw(this.__wbg_ptr);
        var yO = KO(OO[0], OO[1]).slice();
        return IO.qGdx(OO[0], 1 * OO[1], 1), yO
      }
      get variantFlags() {
        const OO = IO.GA25(this.__wbg_ptr);
        var yO, EO, kO = (yO = OO[0], EO = OO[1], yO >>>= 0, (null !== GO && 0 !== GO.byteLength || (GO = new Uint16Array(IO.memory.buffer)), GO).subarray(yO / 2, yO / 2 + EO)).slice();
        return IO.qGdx(OO[0], 2 * OO[1], 2), kO
      }
      get I5() {
        let OO, yO;
        try {
          const EO = IO.UHP2(this.__wbg_ptr);
          return OO = EO[0], yO = EO[1], fO(EO[0], EO[1])
        } finally {
          IO.qGdx(OO, yO, 1)
        }
      }
    }

    function zO(OO, yO, EO, kO, zO, nO, dO) {
      const BO = oO(OO, IO.ttZC),
        HO = YO,
        QO = oO(yO, IO.ttZC),
        hO = YO,
        VO = oO(EO, IO.ttZC),
        tO = YO,
        gO = sO(kO, IO.ttZC),
        wO = YO,
        bO = oO(zO, IO.ttZC),
        DO = YO,
        UO = oO(nO, IO.ttZC),
        RO = YO,
        KO = oO(dO, IO.ttZC),
        cO = YO,
        FO = IO.WpIg(BO, HO, QO, hO, VO, tO, gO, wO, bO, DO, UO, RO, KO, cO);
      if (FO[2]) throw iO(FO[1]);
      return LO.__wrap(FO[0])
    }

    function nO() {
      const OO = IO.XS1G();
      var yO = RO(OO[0], OO[1]);
      return IO.qGdx(OO[0], 4 * OO[1], 4), yO
    }

    function dO() {
      const OO = IO.JZWx();
      var yO = RO(OO[0], OO[1]);
      return IO.qGdx(OO[0], 4 * OO[1], 4), yO
    }

    function BO() {
      IO.QKkV()
    }

    function HO(OO, yO, EO, kO, LO) {
      let zO, nO;
      try {
        const HO = oO(OO, IO.ttZC),
          QO = YO,
          hO = sO(yO, IO.ttZC),
          VO = YO,
          tO = oO(EO, IO.ttZC),
          gO = YO,
          wO = sO(kO, IO.ttZC),
          bO = YO,
          DO = function(OO, yO) {
            const EO = yO(1 * OO.length, 1) >>> 0;
            return JO().set(OO, EO / 1), YO = OO.length, EO
          }(LO, IO.ttZC),
          UO = YO,
          RO = IO.AvTQ(HO, QO, hO, VO, tO, gO, wO, bO, DO, UO);
        var dO = RO[0],
          BO = RO[1];
        if (RO[3]) throw dO = 0, BO = 0, iO(RO[2]);
        return zO = dO, nO = BO, fO(dO, BO)
      } finally {
        IO.qGdx(zO, nO, 1)
      }
    }

    function QO() {
      let OO, yO;
      try {
        const EO = IO.v4kh();
        return OO = EO[0], yO = EO[1], fO(EO[0], EO[1])
      } finally {
        IO.qGdx(OO, yO, 1)
      }
    }

    function hO(OO) {
      let yO, EO;
      try {
        const zO = IO.fCfT(OO);
        var kO = zO[0],
          LO = zO[1];
        if (zO[3]) throw kO = 0, LO = 0, iO(zO[2]);
        return yO = kO, EO = LO, fO(kO, LO)
      } finally {
        IO.qGdx(yO, EO, 1)
      }
    }

    function VO() {
      return IO.Bp2V() >>> 0
    }

    function tO() {
      let OO, yO;
      try {
        const EO = IO.EWNv();
        return OO = EO[0], yO = EO[1], fO(EO[0], EO[1])
      } finally {
        IO.qGdx(OO, yO, 1)
      }
    }

    function gO(OO, yO) {
      let EO, kO;
      try {
        const nO = oO(OO, IO.ttZC),
          dO = YO,
          BO = sO(yO, IO.ttZC),
          HO = YO,
          QO = IO.rSt2(nO, dO, BO, HO);
        var LO = QO[0],
          zO = QO[1];
        if (QO[3]) throw LO = 0, zO = 0, iO(QO[2]);
        return EO = LO, kO = zO, fO(LO, zO)
      } finally {
        IO.qGdx(EO, kO, 1)
      }
    }

    function wO(OO) {
      let yO, EO;
      try {
        const zO = IO.Udpt(UO(OO));
        var kO = zO[0],
          LO = zO[1];
        if (zO[3]) throw kO = 0, LO = 0, iO(zO[2]);
        return yO = kO, EO = LO, fO(kO, LO)
      } finally {
        IO.qGdx(yO, EO, 1)
      }
    }

    function bO() {
      return {
        __proto__: null,
        lvOF: {
          __proto__: null,
          pC5c: function(OO, yO) {
            return UO(Error(fO(OO, yO)))
          },
          UqVx: function(OO) {
            return null === pO(OO)
          },
          yAKA: function(OO) {
            return "string" === typeof pO(OO)
          },
          RSF9: function(OO, yO) {
            const EO = pO(yO),
              kO = "string" === typeof EO ? EO : void 0;
            var LO, zO = void 0 === (LO = kO) || null === LO ? 0 : function(OO, yO, EO) {
                if (void 0 === EO) {
                  const EO = qO.encode(OO),
                    kO = yO(EO.length, 1) >>> 0;
                  return JO().subarray(kO, kO + EO.length).set(EO), YO = EO.length, kO
                }
                let kO = OO.length,
                  LO = yO(kO, 1) >>> 0;
                const zO = JO();
                let nO = 0;
                for (; nO < kO; nO++) {
                  const yO = OO.charCodeAt(nO);
                  if (yO > 127) break;
                  zO[LO + nO] = yO
                }
                if (nO !== kO) {
                  0 !== nO && (OO = OO.slice(nO)), LO = EO(LO, kO, kO = nO + 3 * OO.length, 1) >>> 0;
                  const yO = JO().subarray(LO + nO, LO + kO);
                  nO += qO.encodeInto(OO, yO).written, LO = EO(LO, kO, nO, 1) >>> 0
                }
                return YO = nO, LO
              }(kO, IO.ttZC, IO.ykL4),
              nO = YO;
            FO().setInt32(OO + 4, nO, !0), FO().setInt32(OO + 0, zO, !0)
          },
          zDFQ: function(OO, yO) {
            throw new Error(fO(OO, yO))
          },
          E3YU: function(OO, yO) {
            return pO(OO).charCodeAt(yO >>> 0)
          },
          r9LC: function(OO, yO) {
            console.error(fO(OO, yO))
          },
          xepw: function(OO) {
            return pO(OO).length
          },
          Qx58: function(OO, yO) {
            return UO(fO(OO, yO))
          },
          mG14: function(OO) {
            iO(OO)
          }
        }
      }
    }
    Symbol.dispose && (LO.prototype[Symbol.dispose] = LO.prototype.free);
    const DO = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((OO => IO.smEi(OO, 1)));

    function UO(OO) {
      jO === mO.length && mO.push(mO.length + 1);
      const yO = jO;
      return jO = mO[yO], mO[yO] = OO, yO
    }

    function RO(OO, yO) {
      OO >>>= 0;
      const EO = FO(),
        kO = [];
      for (let LO = OO; LO < OO + 4 * yO; LO += 4) kO.push(iO(EO.getUint32(LO, !0)));
      return kO
    }

    function KO(OO, yO) {
      return OO >>>= 0, JO().subarray(OO / 1, OO / 1 + yO)
    }
    let cO = null;

    function FO() {
      return null !== cO && cO.buffer === IO.memory.buffer || (cO = new DataView(IO.memory.buffer)), cO
    }

    function fO(OO, yO) {
      return function(OO, yO) {
        uO += yO, uO >= TO && (lO = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), lO.decode(), uO = yO);
        return lO.decode(JO().subarray(OO, OO + yO))
      }(OO >>> 0, yO)
    }
    let GO = null;
    let ZO = null;
    let vO = null;

    function JO() {
      return null !== vO && 0 !== vO.byteLength || (vO = new Uint8Array(IO.memory.buffer)), vO
    }

    function pO(OO) {
      return mO[OO]
    }
    let mO = new Array(1024).fill(void 0);
    mO.push(void 0, null, !0, !1);
    let jO = mO.length;

    function sO(OO, yO) {
      const EO = yO(4 * OO.length, 4) >>> 0;
      return (null !== ZO && 0 !== ZO.byteLength || (ZO = new Uint32Array(IO.memory.buffer)), ZO).set(OO, EO / 4), YO = OO.length, EO
    }

    function oO(OO, yO) {
      const EO = yO(4 * OO.length, 4) >>> 0,
        kO = FO();
      for (let LO = 0; LO < OO.length; LO++) kO.setUint32(EO + 4 * LO, UO(OO[LO]), !0);
      return YO = OO.length, EO
    }

    function iO(OO) {
      const yO = pO(OO);
      return function(OO) {
        OO < 1028 || (mO[OO] = jO, jO = OO)
      }(OO), yO
    }
    let lO = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    lO.decode();
    const TO = 2146435072;
    let uO = 0;
    const qO = new TextEncoder;
    "encodeInto" in qO || (qO.encodeInto = function(OO, yO) {
      const EO = qO.encode(OO);
      return yO.set(EO), {
        read: OO.length,
        written: EO.length
      }
    });
    let xO, NO, IO, YO = 0;

    function XO(OO, yO) {
      return NO = OO, IO = OO.exports, xO = yO, cO = null, GO = null, ZO = null, vO = null, IO.Z8eC(), IO
    }

    function aO(OO) {
      if (void 0 !== IO) return IO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module: OO
      } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const yO = bO();
      OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
      return XO(new WebAssembly.Instance(OO, yO), OO)
    }
    async function CO(OO) {
      if (void 0 !== IO) return IO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module_or_path: OO
      } = OO) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const yO = bO();
      ("string" === typeof OO || "function" === typeof Request && OO instanceof Request || "function" === typeof URL && OO instanceof URL) && (OO = fetch(OO));
      const {
        instance: EO,
        module: kO
      } = await async function(OO, yO) {
        if ("function" === typeof Response && OO instanceof Response) {
          if (!OO.ok) throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching '${OO.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(OO, yO)
          } catch (EO) {
            if (! function(OO) {
                switch (OO) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(OO.type) || "application/wasm" === OO.headers.get("Content-Type")) throw EO;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", EO)
          }
          const kO = await OO.arrayBuffer();
          return await WebAssembly.instantiate(kO, yO)
        } {
          const EO = await WebAssembly.instantiate(OO, yO);
          return EO instanceof WebAssembly.Instance ? {
            instance: EO,
            module: OO
          } : EO
        }
      }(await OO, yO);
      return XO(EO, kO)
    }
    var PO = EO(3174),
      rO = EO(9171);
    class WO extends Error {
      stage;
      constructor(OO, yO) {
        super((0, PO.w)(OO, yO), {
          cause: yO
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = OO
      }
    }
    let AO = null,
      eO = null;

    function SO() {
      return AO ? Promise.resolve(AO) : (eO || (eO = async function() {
        let OO;
        try {
          OO = await (0, PO.x)(new EO.U(EO(9173)), (0, rO.e)("bloxd_wasm_shader_pack", "optional"))
        } catch (yO) {
          throw new WO((0, PO.B)(yO), yO)
        }
        try {
          await CO({
            module_or_path: OO
          })
        } catch (yO) {
          throw new WO("instantiate", yO)
        }
        return AO = kO, AO
      }(), eO.then(void 0, (() => {
        eO = null
      }))), eO)
    }
    var MO = EO(9182);

    function Oy(OO) {
      let [yO, EO, kO, LO] = OO;
      const zO = {
        file: yO,
        line: EO,
        message: kO
      };
      return LO && (zO.variants = LO.map(MO.k)), zO
    }

    function yy(OO) {
      return JSON.parse(OO).map(Oy)
    }

    function Ey(OO, yO) {
      if (!Number.isInteger(OO) || OO < 0 || OO > 4294967295) throw new Error(`${yO} ${OO} is not a whole number from 0 to 4294967295`);
      return OO
    }

    function ky(OO) {
      return [OO.named.map((OO => OO.name)), Uint32Array.from(OO.named, (OO => Ey(OO.id, "Texture ID")))]
    }
    const Ly = new WeakMap;
    const zy = new WeakMap,
      ny = new WeakSet;

    function dy(OO, yO) {
      if (ny.has(OO)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return yO()
      } catch (EO) {
        throw EO instanceof WebAssembly.RuntimeError && ny.add(OO), EO
      }
    }

    function By(OO) {
      let yO = zy.get(OO);
      if (!yO) {
        let EO, kO;
        yO = {
          Cx: (yO, EO) => dy(OO, (() => function(OO, yO, EO) {
            const kO = OO.Cx(yO.map((OO => OO.path)), yO.map((OO => OO.source)), ...ky(EO), EO.aliases.map((OO => OO.name)), EO.aliases.map((OO => OO.texture)), EO.aliases.map((OO => OO.kind)));
            let LO = !1;
            try {
              const OO = kO.validationModuleCodes,
                yO = Array.from(kO.validationModuleKeys, ((yO, EO) => ({
                  key: (0, MO.k)(yO),
                  code: OO[EO]
                }))),
                EO = {
                  errors: yy(kO.M_),
                  offInStrict: yy(kO.B5),
                  warnings: yy(kO.I5),
                  variants: (0, MO.i)(kO),
                  validationModules: yO,
                  features: kO.features
                };
              return yO.forEach(((OO, yO) => {
                Ly.set(OO, {
                  pack: kO,
                  index: yO
                })
              })), LO = yO.length > 0, EO
            } finally {
              LO || kO.free()
            }
          }(OO, yO, EO))),
          mapValidationMessage: (yO, EO) => {
            const kO = Ly.get(yO);
            if (!kO) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Oy(JSON.parse(dy(OO, (() => kO.pack.mapValidationMessage(kO.index, EO.lineNum, EO.linePos, EO.message, EO.type)))))
          },
          kN: yO => dy(OO, (() => function(OO, yO) {
            const EO = new Int32Array(yO.length),
              kO = [];
            return yO.forEach(((OO, yO) => {
              EO[yO] = OO.variants ? OO.variants.length : -1;
              for (const EO of OO.variants ?? []) kO.push((0, MO.j)(EO))
            })), yy(OO.kN(yO.map((OO => OO.file)), Uint32Array.from(yO, (OO => Ey(OO.line, "Diagnostic line"))), yO.map((OO => OO.message)), EO, Uint8Array.from(kO)))
          }(OO, yO))),
          zN: yO => dy(OO, (() => OO.zN(...ky(yO)))),
          get SHADER_PACK_HEADER_VERSION() {
            return EO ??= dy(OO, (() => OO.e_())), EO
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return kO ??= dy(OO, (() => {
              const yO = OO.P_();
              return OO.N_().map(((OO, EO) => ({
                path: OO,
                source: yO[EO]
              })))
            })), kO
          },
          S_: yO => dy(OO, (() => OO.S_(yO))),
          resolveHeader: yO => dy(OO, (() => OO.A_((0, MO.j)(yO)))),
          r_: () => dy(OO, (() => OO.r_()))
        }, zy.set(OO, yO)
      }
      return yO
    }
    var Hy = EO(5755),
      Qy = EO(910),
      hy = EO(5425);
    const Vy = "bloxdShaderPackWasmFailureReported";
    let ty = null;

    function gy() {
      return ty ??= async function() {
        if ("undefined" === typeof WebAssembly) return wy("unsupported", "This browser has no WebAssembly"), null;
        const OO = (0, hy.c)().then((() => !0), (OO => (console.error("Could not load the shader pack textures, so shader packs can't run", OO), !1)));
        try {
          await (0, Qy.l)();
          const yO = await async function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SO;
            return By(await OO())
          }();
          return await OO ? yO : null
        } catch (yO) {
          const OO = yO instanceof Error ? yO.message : String(yO);
          return wy(Hy.d[yO instanceof WO ? yO.stage : "instantiate"], OO), null
        }
      }(), ty
    }

    function wy(OO, yO) {
      (0, Hy.j)(Vy, `Shader pack wasm ${OO}, so shader packs can't run: ${yO}`, yO, `shader_pack_${OO}`)
    }
  },
  9173: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/bloxd_wasm_shader_pack_bg.9231dd58bff3fb72adb4.wasm"
  },
  9171: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(3174);
    const LO = {
      bloxd_wasm: () => "0becbf2fcab4ae63aa95d6d1122e0ddde2d2ba09f9cb84769171a6ef53ebdb5c",
      bloxd_wasm_client: () => "afbca679ee0214b0077dbcc6278411a149f6b40ee1b08dee53938468278cec54",
      bloxd_wasm_workers: () => "78e1798ff8cad3c813c01d2e763ae3692b37819667193fb6e257a27f1089b18c",
      bloxd_wasm_models: () => "670b7b6356431cb55a7a2899bff1dd38d2bf2fd1528b40a6fc115b547c907756",
      bloxd_wasm_webgpu: () => "d9b6d09288632d08d3b9a56c6f72ab04f17a564ae7b5729b39d5e6c57f0f59e3",
      bloxd_wasm_webgl: () => "ffc161399f28fdafd5943f28d1ee9a378a96906ec3db9b2b4fcff1401e7e3aae",
      bloxd_wasm_webgl1: () => "82a12ac5223486bc910e2764ade1716a96fc6a7e420df92058afd5346c2fcadf",
      bloxd_wasm_replay: () => "ec8463b448f1dfc6d202335a885c8a49858a1e449d28f65607741b5027920591",
      bloxd_wasm_recorder: () => "cc263febe8934e870025af424f4636ca3b97b51a78e5ff0a4d722aaf7db3efeb",
      bloxd_wasm_anim: () => "effcbe7a2d441157c9ad69a25bda4362ce049c6058e53a88af1406e1ec266d2e",
      bloxd_wasm_textures: () => "88cf31f4fa68d99e014fa5879a4910116feb71b2cac9ecce4a7249a1205a613a",
      bloxd_wasm_shader_pack: () => "893ed599ab4147cad29fbee47cf87a35de0b80b85876ee423d110f6fbdefc785"
    };
    var zO = EO(7087);

    function nO(OO, yO) {
      const EO = Object.prototype.hasOwnProperty.call(LO, OO) ? LO[OO]() : void 0;
      if (void 0 !== EO) return {
        sha256: EO,
        onMismatch: () => {
          (0, zO.n)(OO, yO)
        },
        onReloaded: () => {
          (0, zO.n)(OO, "reload")
        }
      };
      throw new kO.k(`${OO} has no release digest, so this build refuses it`)
    }
  },
  9182: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => JO,
      i: () => pO,
      j: () => GO,
      k: () => fO
    });
    var kO = EO(5377);
    const LO = 8,
      zO = 3,
      nO = 1,
      dO = 2,
      BO = 4,
      HO = 8,
      QO = 16,
      hO = 32,
      VO = 64,
      tO = 128,
      gO = 256,
      wO = 512,
      bO = 1024,
      DO = 2048,
      UO = 16384,
      RO = 32768,
      KO = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kO.f, kO.e];

    function cO(OO) {
      if (!OO) return 0;
      const yO = KO.indexOf(OO);
      if (yO <= 0) throw new Error(`"${OO}" is not a shader pack hook function`);
      return yO
    }

    function FO(OO) {
      if (0 === OO) return null;
      const yO = KO[OO];
      if (void 0 === yO) throw new Error(`${OO} is not a shader pack hook function id`);
      return yO
    }

    function fO(OO) {
      const yO = kO.b.length;
      return {
        strict: OO >= yO,
        program: kO.b[OO % yO]
      }
    }

    function GO(OO) {
      return Number(OO.strict) * kO.b.length + kO.b.indexOf(OO.program)
    }

    function ZO(OO) {
      return "" === OO ? [] : OO.split(" ")
    }

    function vO(OO) {
      if (null === OO) return 0;
      if (OO === kO.f) return gO;
      if (OO === kO.e) return wO;
      throw new Error(`"${OO}" is not what bloxdSky calls`)
    }

    function JO(OO) {
      const yO = {
        variantFlags: new Uint16Array(LO),
        hooks: new Uint8Array(LO * zO),
        moduleCodes: Array(LO).fill(""),
        reads: Array(2 * LO).fill("")
      };
      for (const EO of OO) {
        const OO = GO(EO.key),
          kO = (OO, yO) => null === EO.hooks.surface || EO.reads.fragment.includes(OO) ? 0 : yO;
        yO.variantFlags[OO] = (EO.sceneDepth ? nO : 0) | (EO.movesVertices ? dO : 0) | (EO.sunShadow ? BO : 0) | (EO.airShadow ? HO : 0) | (EO.discards ? QO : 0) | kO("localPosition", hO) | kO("enchantSpeed", VO) | kO("enchantTier", tO) | vO(EO.sky) | (EO.noise ? bO : 0) | (EO.stars ? DO : 0) | (EO.texel ? UO : 0) | (EO.skyCells ? RO : 0), yO.hooks[OO * zO] = cO(EO.hooks.vertex), yO.hooks[OO * zO + 1] = cO(EO.hooks.surface), yO.hooks[OO * zO + 2] = cO(EO.hooks.light), yO.moduleCodes[OO] = EO.moduleCode, yO.reads[2 * OO] = EO.reads.vertex.join(" "), yO.reads[2 * OO + 1] = EO.reads.fragment.join(" ")
      }
      if (OO.some((OO => void 0 !== OO.retryModuleCode))) {
        const EO = Array(LO).fill("");
        for (const yO of OO) EO[GO(yO.key)] = yO.retryModuleCode ?? "";
        yO.moduleCodes.push(...EO)
      }
      return yO
    }

    function pO(OO) {
      const {
        hooks: yO,
        moduleCodes: EO,
        reads: hO
      } = OO;
      return Array.from(OO.variantFlags, ((OO, VO) => {
        const tO = VO * zO,
          KO = EO[LO + VO];
        return {
          key: fO(VO),
          hooks: {
            vertex: FO(yO[tO]),
            surface: FO(yO[tO + 1]),
            light: FO(yO[tO + 2])
          },
          moduleCode: EO[VO],
          sceneDepth: 0 !== (OO & nO),
          sunShadow: 0 !== (OO & BO),
          airShadow: 0 !== (OO & HO),
          movesVertices: 0 !== (OO & dO),
          discards: 0 !== (OO & QO),
          sky: 0 !== (OO & gO) ? kO.f : 0 !== (OO & wO) ? kO.e : null,
          noise: 0 !== (OO & bO),
          stars: 0 !== (OO & DO),
          texel: 0 !== (OO & UO),
          skyCells: 0 !== (OO & RO),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(EO[VO]),
          reads: {
            vertex: ZO(hO[2 * VO]),
            fragment: ZO(hO[2 * VO + 1])
          },
          ...KO ? {
            retryModuleCode: KO
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);