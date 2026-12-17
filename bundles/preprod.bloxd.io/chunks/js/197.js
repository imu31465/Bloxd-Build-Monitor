export const id = 197;
export const ids = [197];
export const modules = {
  10060: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      loadPageShaderPackCompiler: () => ED
    });
    var TO = {};
    MO.r(TO), MO.d(TO, {
      zB: () => SO,
      UW: () => HO,
      default: () => FO,
      pB: () => IO,
      jB: () => uO,
      initSync: () => mO,
      FD: () => kO,
      jW: () => aO,
      lB: () => QO,
      qB: () => LO,
      fR: () => gO,
      nB: () => zO,
      eW: () => EO,
      Tm: () => PO
    });
    class SO {
      static __wrap(OO) {
        const DO = Object.create(SO.prototype);
        return DO.__wbg_ptr = OO, XO.register(DO, DO.__wbg_ptr, DO), DO
      }
      __destroy_into_raw() {
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, XO.unregister(this), OO
      }
      free() {
        const OO = this.__destroy_into_raw();
        cO.w7im(OO, 0)
      }
      get Rm() {
        let OO, DO;
        try {
          const MO = cO.jsTl(this.__wbg_ptr);
          return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
        } finally {
          cO.qWBt(OO, DO, 1)
        }
      }
      get features() {
        const OO = cO.RTTA(this.__wbg_ptr);
        var DO = wO(OO[0], OO[1]);
        return cO.qWBt(OO[0], 4 * OO[1], 4), DO
      }
      get hooks() {
        const OO = cO.MfVJ(this.__wbg_ptr);
        var DO = CO(OO[0], OO[1]).slice();
        return cO.qWBt(OO[0], 1 * OO[1], 1), DO
      }
      mapValidationMessage(OO, DO, MO, TO, SO) {
        let HO, IO;
        try {
          const aO = cO.tfVf(this.__wbg_ptr, OO, DO, MO, pO(TO), pO(SO));
          var uO = aO[0],
            kO = aO[1];
          if (aO[3]) throw uO = 0, kO = 0, fO(aO[2]);
          return HO = uO, IO = kO, UO(uO, kO)
        } finally {
          cO.qWBt(HO, IO, 1)
        }
      }
      get moduleCodes() {
        const OO = cO.iyKA(this.__wbg_ptr);
        var DO = wO(OO[0], OO[1]);
        return cO.qWBt(OO[0], 4 * OO[1], 4), DO
      }
      get Wm() {
        let OO, DO;
        try {
          const MO = cO.QQWl(this.__wbg_ptr);
          return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
        } finally {
          cO.qWBt(OO, DO, 1)
        }
      }
      get reads() {
        const OO = cO.IZcN(this.__wbg_ptr);
        var DO = wO(OO[0], OO[1]);
        return cO.qWBt(OO[0], 4 * OO[1], 4), DO
      }
      get validationModuleCodes() {
        const OO = cO.CXYk(this.__wbg_ptr);
        var DO = wO(OO[0], OO[1]);
        return cO.qWBt(OO[0], 4 * OO[1], 4), DO
      }
      get validationModuleKeys() {
        const OO = cO.Rk4f(this.__wbg_ptr);
        var DO = CO(OO[0], OO[1]).slice();
        return cO.qWBt(OO[0], 1 * OO[1], 1), DO
      }
      get variantFlags() {
        const OO = cO.r36m(this.__wbg_ptr);
        var DO, MO, TO = (DO = OO[0], MO = OO[1], DO >>>= 0, (null !== sO && 0 !== sO.byteLength || (sO = new Uint16Array(cO.memory.buffer)), sO).subarray(DO / 2, DO / 2 + MO)).slice();
        return cO.qWBt(OO[0], 2 * OO[1], 2), TO
      }
      get qm() {
        let OO, DO;
        try {
          const MO = cO.t5gP(this.__wbg_ptr);
          return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
        } finally {
          cO.qWBt(OO, DO, 1)
        }
      }
    }

    function HO(OO, DO, MO, TO, HO, IO, uO) {
      const kO = WO(OO, cO.jF4z),
        aO = JO,
        QO = WO(DO, cO.jF4z),
        LO = JO,
        gO = WO(MO, cO.jF4z),
        zO = JO,
        EO = YO(TO, cO.jF4z),
        PO = JO,
        xO = WO(HO, cO.jF4z),
        XO = JO,
        pO = WO(IO, cO.jF4z),
        wO = JO,
        CO = WO(uO, cO.jF4z),
        ZO = JO,
        KO = cO.z4i6(kO, aO, QO, LO, gO, zO, EO, PO, xO, XO, pO, wO, CO, ZO);
      if (KO[2]) throw fO(KO[1]);
      return SO.__wrap(KO[0])
    }

    function IO() {
      const OO = cO.Wxwf();
      var DO = wO(OO[0], OO[1]);
      return cO.qWBt(OO[0], 4 * OO[1], 4), DO
    }

    function uO() {
      const OO = cO.yU97();
      var DO = wO(OO[0], OO[1]);
      return cO.qWBt(OO[0], 4 * OO[1], 4), DO
    }

    function kO() {
      cO.mCiO()
    }

    function aO(OO, DO, MO, TO, SO) {
      let HO, IO;
      try {
        const aO = WO(OO, cO.jF4z),
          QO = JO,
          LO = YO(DO, cO.jF4z),
          gO = JO,
          zO = WO(MO, cO.jF4z),
          EO = JO,
          PO = YO(TO, cO.jF4z),
          xO = JO,
          XO = function(OO, DO) {
            const MO = DO(1 * OO.length, 1) >>> 0;
            return jO().set(OO, MO / 1), JO = OO.length, MO
          }(SO, cO.jF4z),
          pO = JO,
          wO = cO.NlbQ(aO, QO, LO, gO, zO, EO, PO, xO, XO, pO);
        var uO = wO[0],
          kO = wO[1];
        if (wO[3]) throw uO = 0, kO = 0, fO(wO[2]);
        return HO = uO, IO = kO, UO(uO, kO)
      } finally {
        cO.qWBt(HO, IO, 1)
      }
    }

    function QO() {
      let OO, DO;
      try {
        const MO = cO.RznY();
        return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
      } finally {
        cO.qWBt(OO, DO, 1)
      }
    }

    function LO(OO) {
      let DO, MO;
      try {
        const HO = cO.Ae04(OO);
        var TO = HO[0],
          SO = HO[1];
        if (HO[3]) throw TO = 0, SO = 0, fO(HO[2]);
        return DO = TO, MO = SO, UO(TO, SO)
      } finally {
        cO.qWBt(DO, MO, 1)
      }
    }

    function gO() {
      return cO.a1b1() >>> 0
    }

    function zO() {
      let OO, DO;
      try {
        const MO = cO.SWcP();
        return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
      } finally {
        cO.qWBt(OO, DO, 1)
      }
    }

    function EO(OO, DO) {
      let MO, TO;
      try {
        const IO = WO(OO, cO.jF4z),
          uO = JO,
          kO = YO(DO, cO.jF4z),
          aO = JO,
          QO = cO.ntpZ(IO, uO, kO, aO);
        var SO = QO[0],
          HO = QO[1];
        if (QO[3]) throw SO = 0, HO = 0, fO(QO[2]);
        return MO = SO, TO = HO, UO(SO, HO)
      } finally {
        cO.qWBt(MO, TO, 1)
      }
    }

    function PO(OO) {
      let DO, MO;
      try {
        const HO = cO.oKvC(pO(OO));
        var TO = HO[0],
          SO = HO[1];
        if (HO[3]) throw TO = 0, SO = 0, fO(HO[2]);
        return DO = TO, MO = SO, UO(TO, SO)
      } finally {
        cO.qWBt(DO, MO, 1)
      }
    }

    function xO() {
      return {
        __proto__: null,
        g2CP: {
          __proto__: null,
          InOx: function(OO, DO) {
            return pO(Error(UO(OO, DO)))
          },
          HjEF: function(OO) {
            return null === eO(OO)
          },
          N132: function(OO) {
            return "string" === typeof eO(OO)
          },
          pFiG: function(OO, DO) {
            const MO = eO(DO),
              TO = "string" === typeof MO ? MO : void 0;
            var SO, HO = void 0 === (SO = TO) || null === SO ? 0 : function(OO, DO, MO) {
                if (void 0 === MO) {
                  const MO = qO.encode(OO),
                    TO = DO(MO.length, 1) >>> 0;
                  return jO().subarray(TO, TO + MO.length).set(MO), JO = MO.length, TO
                }
                let TO = OO.length,
                  SO = DO(TO, 1) >>> 0;
                const HO = jO();
                let IO = 0;
                for (; IO < TO; IO++) {
                  const DO = OO.charCodeAt(IO);
                  if (DO > 127) break;
                  HO[SO + IO] = DO
                }
                if (IO !== TO) {
                  0 !== IO && (OO = OO.slice(IO)), SO = MO(SO, TO, TO = IO + 3 * OO.length, 1) >>> 0;
                  const DO = jO().subarray(SO + IO, SO + TO);
                  IO += qO.encodeInto(OO, DO).written, SO = MO(SO, TO, IO, 1) >>> 0
                }
                return JO = IO, SO
              }(TO, cO.jF4z, cO.nckz),
              IO = JO;
            KO().setInt32(OO + 4, IO, !0), KO().setInt32(OO + 0, HO, !0)
          },
          aK6L: function(OO, DO) {
            throw new Error(UO(OO, DO))
          },
          lNqf: function(OO, DO) {
            return eO(OO).charCodeAt(DO >>> 0)
          },
          Hhsb: function(OO, DO) {
            console.error(UO(OO, DO))
          },
          DFKh: function(OO) {
            return eO(OO).length
          },
          iC8a: function(OO, DO) {
            return pO(UO(OO, DO))
          },
          NMxY: function(OO) {
            fO(OO)
          }
        }
      }
    }
    Symbol.dispose && (SO.prototype[Symbol.dispose] = SO.prototype.free);
    const XO = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((OO => cO.w7im(OO, 1)));

    function pO(OO) {
      iO === yO.length && yO.push(yO.length + 1);
      const DO = iO;
      return iO = yO[DO], yO[DO] = OO, DO
    }

    function wO(OO, DO) {
      OO >>>= 0;
      const MO = KO(),
        TO = [];
      for (let SO = OO; SO < OO + 4 * DO; SO += 4) TO.push(fO(MO.getUint32(SO, !0)));
      return TO
    }

    function CO(OO, DO) {
      return OO >>>= 0, jO().subarray(OO / 1, OO / 1 + DO)
    }
    let ZO = null;

    function KO() {
      return null !== ZO && ZO.buffer === cO.memory.buffer || (ZO = new DataView(cO.memory.buffer)), ZO
    }

    function UO(OO, DO) {
      return function(OO, DO) {
        dO += DO, dO >= lO && (NO = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), NO.decode(), dO = DO);
        return NO.decode(jO().subarray(OO, OO + DO))
      }(OO >>> 0, DO)
    }
    let sO = null;
    let AO = null;
    let RO = null;

    function jO() {
      return null !== RO && 0 !== RO.byteLength || (RO = new Uint8Array(cO.memory.buffer)), RO
    }

    function eO(OO) {
      return yO[OO]
    }
    let yO = new Array(1024).fill(void 0);
    yO.push(void 0, null, !0, !1);
    let iO = yO.length;

    function YO(OO, DO) {
      const MO = DO(4 * OO.length, 4) >>> 0;
      return (null !== AO && 0 !== AO.byteLength || (AO = new Uint32Array(cO.memory.buffer)), AO).set(OO, MO / 4), JO = OO.length, MO
    }

    function WO(OO, DO) {
      const MO = DO(4 * OO.length, 4) >>> 0,
        TO = KO();
      for (let SO = 0; SO < OO.length; SO++) TO.setUint32(MO + 4 * SO, pO(OO[SO]), !0);
      return JO = OO.length, MO
    }

    function fO(OO) {
      const DO = eO(OO);
      return function(OO) {
        OO < 1028 || (yO[OO] = iO, iO = OO)
      }(OO), DO
    }
    let NO = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    NO.decode();
    const lO = 2146435072;
    let dO = 0;
    const qO = new TextEncoder;
    "encodeInto" in qO || (qO.encodeInto = function(OO, DO) {
      const MO = qO.encode(OO);
      return DO.set(MO), {
        read: OO.length,
        written: MO.length
      }
    });
    let hO, rO, cO, JO = 0;

    function BO(OO, DO) {
      return rO = OO, cO = OO.exports, hO = DO, ZO = null, sO = null, AO = null, RO = null, cO.glZj(), cO
    }

    function mO(OO) {
      if (void 0 !== cO) return cO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module: OO
      } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const DO = xO();
      OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
      return BO(new WebAssembly.Instance(OO, DO), OO)
    }
    async function FO(OO) {
      if (void 0 !== cO) return cO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module_or_path: OO
      } = OO) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const DO = xO();
      ("string" === typeof OO || "function" === typeof Request && OO instanceof Request || "function" === typeof URL && OO instanceof URL) && (OO = fetch(OO));
      const {
        instance: MO,
        module: TO
      } = await async function(OO, DO) {
        if ("function" === typeof Response && OO instanceof Response) {
          if (!OO.ok) throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching '${OO.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(OO, DO)
          } catch (MO) {
            if (! function(OO) {
                switch (OO) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(OO.type) || "application/wasm" === OO.headers.get("Content-Type")) throw MO;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", MO)
          }
          const TO = await OO.arrayBuffer();
          return await WebAssembly.instantiate(TO, DO)
        } {
          const MO = await WebAssembly.instantiate(OO, DO);
          return MO instanceof WebAssembly.Instance ? {
            instance: MO,
            module: OO
          } : MO
        }
      }(await OO, DO);
      return BO(MO, TO)
    }
    var tO = MO(3338),
      oO = MO(10066);
    class vO extends Error {
      stage;
      constructor(OO, DO) {
        super((0, tO.B)(OO, DO), {
          cause: DO
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = OO
      }
    }
    let VO = null,
      bO = null;

    function GO() {
      return VO ? Promise.resolve(VO) : (bO || (bO = async function() {
        let OO;
        try {
          OO = await (0, tO.C)(new MO.U(MO(10073)), (0, oO.d)("bloxd_wasm_shader_pack", "optional"))
        } catch (DO) {
          throw new vO((0, tO.I)(DO), DO)
        }
        try {
          await FO({
            module_or_path: OO
          })
        } catch (DO) {
          throw new vO("instantiate", DO)
        }
        return VO = TO, VO
      }(), bO.then(void 0, (() => {
        bO = null
      }))), bO)
    }
    var nO = MO(10077);

    function OD(OO) {
      let [DO, MO, TO, SO] = OO;
      const HO = {
        file: DO,
        line: MO,
        message: TO
      };
      return SO && (HO.variants = SO.map(nO.k)), HO
    }

    function DD(OO) {
      return JSON.parse(OO).map(OD)
    }

    function MD(OO, DO) {
      if (!Number.isInteger(OO) || OO < 0 || OO > 4294967295) throw new Error(`${DO} ${OO} is not a whole number from 0 to 4294967295`);
      return OO
    }

    function TD(OO) {
      return [OO.named.map((OO => OO.name)), Uint32Array.from(OO.named, (OO => MD(OO.id, "Texture ID")))]
    }
    const SD = new WeakMap;
    const HD = new WeakMap,
      ID = new WeakSet;

    function uD(OO, DO) {
      if (ID.has(OO)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return DO()
      } catch (MO) {
        throw MO instanceof WebAssembly.RuntimeError && ID.add(OO), MO
      }
    }

    function kD(OO) {
      let DO = HD.get(OO);
      if (!DO) {
        let MO, TO;
        DO = {
          UW: (DO, MO) => uD(OO, (() => function(OO, DO, MO) {
            const TO = OO.UW(DO.map((OO => OO.path)), DO.map((OO => OO.source)), ...TD(MO), MO.aliases.map((OO => OO.name)), MO.aliases.map((OO => OO.texture)), MO.aliases.map((OO => OO.kind)));
            let SO = !1;
            try {
              const OO = TO.validationModuleCodes,
                DO = Array.from(TO.validationModuleKeys, ((DO, MO) => ({
                  key: (0, nO.k)(DO),
                  code: OO[MO]
                }))),
                MO = {
                  errors: DD(TO.Rm),
                  offInStrict: DD(TO.Wm),
                  warnings: DD(TO.qm),
                  variants: (0, nO.g)(TO),
                  validationModules: DO,
                  features: TO.features
                };
              return DO.forEach(((OO, DO) => {
                SD.set(OO, {
                  pack: TO,
                  index: DO
                })
              })), SO = DO.length > 0, MO
            } finally {
              SO || TO.free()
            }
          }(OO, DO, MO))),
          mapValidationMessage: (DO, MO) => {
            const TO = SD.get(DO);
            if (!TO) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return OD(JSON.parse(uD(OO, (() => TO.pack.mapValidationMessage(TO.index, MO.lineNum, MO.linePos, MO.message, MO.type)))))
          },
          jW: DO => uD(OO, (() => function(OO, DO) {
            const MO = new Int32Array(DO.length),
              TO = [];
            return DO.forEach(((OO, DO) => {
              MO[DO] = OO.variants ? OO.variants.length : -1;
              for (const MO of OO.variants ?? []) TO.push((0, nO.j)(MO))
            })), DD(OO.jW(DO.map((OO => OO.file)), Uint32Array.from(DO, (OO => MD(OO.line, "Diagnostic line"))), DO.map((OO => OO.message)), MO, Uint8Array.from(TO)))
          }(OO, DO))),
          eW: DO => uD(OO, (() => OO.eW(...TD(DO)))),
          get SHADER_PACK_HEADER_VERSION() {
            return MO ??= uD(OO, (() => OO.nB())), MO
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return TO ??= uD(OO, (() => {
              const DO = OO.jB();
              return OO.pB().map(((OO, MO) => ({
                path: OO,
                source: DO[MO]
              })))
            })), TO
          },
          Tm: DO => uD(OO, (() => OO.Tm(DO))),
          resolveHeader: DO => uD(OO, (() => OO.qB((0, nO.j)(DO)))),
          lB: () => uD(OO, (() => OO.lB()))
        }, HD.set(OO, DO)
      }
      return DO
    }
    var aD = MO(6150),
      QD = MO(957),
      LD = MO(5714);
    const gD = "bloxdShaderPackWasmFailureReported";
    let zD = null;

    function ED() {
      return zD ??= async function() {
        if ("undefined" === typeof WebAssembly) return PD("unsupported", "This browser has no WebAssembly"), null;
        const OO = (0, LD.c)().then((() => !0), (OO => (console.error("Could not load the shader pack textures, so shader packs can't run", OO), !1)));
        try {
          await (0, QD.j)();
          const DO = await async function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GO;
            return kD(await OO())
          }();
          return await OO ? DO : null
        } catch (DO) {
          const OO = DO instanceof Error ? DO.message : String(DO);
          return PD(aD.b[DO instanceof vO ? DO.stage : "instantiate"], OO), null
        }
      }(), zD
    }

    function PD(OO, DO) {
      (0, aD.f)(gD, `Shader pack wasm ${OO}, so shader packs can't run: ${DO}`, DO, `shader_pack_${OO}`)
    }
  },
  10073: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/bloxd_wasm_shader_pack_bg.6888b7a88e8ba1caac60.wasm"
  },
  10066: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO
    });
    var TO = MO(3338);
    const SO = {
      bloxd_wasm: () => "ac1745b812854f0245e4dcaecd6c4517fd34a0e5cbeae62ae3e5cec2370aef3a",
      bloxd_wasm_client: () => "b1c62058b6a79b6b6644665e1932d10904aa00b788782516418e1ff72c8403bc",
      bloxd_wasm_workers: () => "9853c6fa86f7854c166d9d9e5a39c811b2f80ab8466d7158e2fad80ea8bbe1e8",
      bloxd_wasm_models: () => "0d3fbdd92dc27435d571b4b74c5849530612d424ea837582d540e6c81e273d56",
      bloxd_wasm_webgpu: () => "67f3d75cfd8aaea5f644c931408cf25c9f5881d164f4b76ffc151d3c0f37b330",
      bloxd_wasm_webgl: () => "ff98888c91b51657836efeeb58e2e156a8f03b1c854ae285d72b6e318b3f271b",
      bloxd_wasm_webgl1: () => "fd9a6fc279e51830e6dcfff114425a93a87333cce9e041a85543f48c69f21bea",
      bloxd_wasm_replay: () => "9b458f53173693283834334c54eec1452c8b1ab08b5037ab7e0bb63432e448dd",
      bloxd_wasm_recorder: () => "ed4d8434053a4a196614a191a1205d787e6fbd104524fa8ea6471a7ef73a27b8",
      bloxd_wasm_anim: () => "09f46ac75827827d12893959684881e172a509d0a94435ed90fe37d6b26d4e79",
      bloxd_wasm_textures: () => "d8e9d184ecdfe946d645e3db58b025e2ec122932639ce3af04d7ffab2d4b6052",
      bloxd_wasm_shader_pack: () => "ebe393651b15beec8c3cf5761f276cfafe08920002ee98b58dda610998232c77"
    };
    var HO = MO(7561);

    function IO(OO, DO) {
      const MO = Object.prototype.hasOwnProperty.call(SO, OO) ? SO[OO]() : void 0;
      if (void 0 !== MO) return {
        sha256: MO,
        onMismatch: () => {
          (0, HO.l)(OO, DO)
        },
        onReloaded: () => {
          (0, HO.l)(OO, "reload")
        }
      };
      throw new TO.k(`${OO} has no release digest, so this build refuses it`)
    }
  },
  10077: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => jO,
      g: () => eO,
      j: () => sO,
      k: () => UO
    });
    var TO = MO(5660);
    const SO = 8,
      HO = 3,
      IO = 1,
      uO = 2,
      kO = 4,
      aO = 8,
      QO = 16,
      LO = 32,
      gO = 64,
      zO = 128,
      EO = 256,
      PO = 512,
      xO = 1024,
      XO = 2048,
      pO = 16384,
      wO = 32768,
      CO = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", TO.k, TO.h];

    function ZO(OO) {
      if (!OO) return 0;
      const DO = CO.indexOf(OO);
      if (DO <= 0) throw new Error(`"${OO}" is not a shader pack hook function`);
      return DO
    }

    function KO(OO) {
      if (0 === OO) return null;
      const DO = CO[OO];
      if (void 0 === DO) throw new Error(`${OO} is not a shader pack hook function id`);
      return DO
    }

    function UO(OO) {
      const DO = TO.c.length;
      return {
        strict: OO >= DO,
        program: TO.c[OO % DO]
      }
    }

    function sO(OO) {
      return Number(OO.strict) * TO.c.length + TO.c.indexOf(OO.program)
    }

    function AO(OO) {
      return "" === OO ? [] : OO.split(" ")
    }

    function RO(OO) {
      if (null === OO) return 0;
      if (OO === TO.k) return EO;
      if (OO === TO.h) return PO;
      throw new Error(`"${OO}" is not what bloxdSky calls`)
    }

    function jO(OO) {
      const DO = {
        variantFlags: new Uint16Array(SO),
        hooks: new Uint8Array(SO * HO),
        moduleCodes: Array(SO).fill(""),
        reads: Array(2 * SO).fill("")
      };
      for (const MO of OO) {
        const OO = sO(MO.key),
          TO = (OO, DO) => null === MO.hooks.surface || MO.reads.fragment.includes(OO) ? 0 : DO;
        DO.variantFlags[OO] = (MO.sceneDepth ? IO : 0) | (MO.movesVertices ? uO : 0) | (MO.sunShadow ? kO : 0) | (MO.airShadow ? aO : 0) | (MO.discards ? QO : 0) | TO("localPosition", LO) | TO("enchantSpeed", gO) | TO("enchantTier", zO) | RO(MO.sky) | (MO.noise ? xO : 0) | (MO.stars ? XO : 0) | (MO.texel ? pO : 0) | (MO.skyCells ? wO : 0), DO.hooks[OO * HO] = ZO(MO.hooks.vertex), DO.hooks[OO * HO + 1] = ZO(MO.hooks.surface), DO.hooks[OO * HO + 2] = ZO(MO.hooks.light), DO.moduleCodes[OO] = MO.moduleCode, DO.reads[2 * OO] = MO.reads.vertex.join(" "), DO.reads[2 * OO + 1] = MO.reads.fragment.join(" ")
      }
      if (OO.some((OO => void 0 !== OO.retryModuleCode))) {
        const MO = Array(SO).fill("");
        for (const DO of OO) MO[sO(DO.key)] = DO.retryModuleCode ?? "";
        DO.moduleCodes.push(...MO)
      }
      return DO
    }

    function eO(OO) {
      const {
        hooks: DO,
        moduleCodes: MO,
        reads: LO
      } = OO;
      return Array.from(OO.variantFlags, ((OO, gO) => {
        const zO = gO * HO,
          CO = MO[SO + gO];
        return {
          key: UO(gO),
          hooks: {
            vertex: KO(DO[zO]),
            surface: KO(DO[zO + 1]),
            light: KO(DO[zO + 2])
          },
          moduleCode: MO[gO],
          sceneDepth: 0 !== (OO & IO),
          sunShadow: 0 !== (OO & kO),
          airShadow: 0 !== (OO & aO),
          movesVertices: 0 !== (OO & uO),
          discards: 0 !== (OO & QO),
          sky: 0 !== (OO & EO) ? TO.k : 0 !== (OO & PO) ? TO.h : null,
          noise: 0 !== (OO & xO),
          stars: 0 !== (OO & XO),
          texel: 0 !== (OO & pO),
          skyCells: 0 !== (OO & wO),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(MO[gO]),
          reads: {
            vertex: AO(LO[2 * gO]),
            fragment: AO(LO[2 * gO + 1])
          },
          ...CO ? {
            retryModuleCode: CO
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);