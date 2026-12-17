export const id = 94;
export const ids = [94];
export const modules = {
  66452: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/bloxd_wasm_recorder_bg.9a28d6e2ad3be7a59ec1.wasm"
  },
  66449: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      BloxdRecorderWasmError: () => dO,
      RECORDER_MODULE_ID: () => lO,
      loadRecorderModule: () => rO,
      markRecorderTrapped: () => JO,
      prefetchRecorderModule: () => cO,
      recorderMemoryBytes: () => mO,
      unloadRecorderModule: () => BO
    });
    var TO = {};
    MO.r(TO), MO.d(TO, {
      cDO: () => SO,
      pg: () => WO,
      ID: () => HO,
      default: () => YO,
      initSync: () => iO,
      FD: () => IO,
      xOO: () => uO,
      lDO: () => kO
    });
    class SO {
      __destroy_into_raw() {
        this.__wbg_generation !== QO && gO("cDO");
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zO.unregister(this), OO
      }
      free() {
        if (this.__wbg_generation !== QO) return void(this.__wbg_ptr = 0);
        const OO = this.__destroy_into_raw();
        jO.Sex6(OO, 0)
      }
      busy() {
        this.__wbg_generation !== QO && gO("cDO");
        return 0 !== jO.NegP(this.__wbg_ptr)
      }
      command(OO, DO) {
        this.__wbg_generation !== QO && gO("cDO");
        return 0 !== jO.zJTq(this.__wbg_ptr, OO, DO)
      }
      dDO(OO) {
        this.__wbg_generation !== QO && gO("cDO");
        return jO.KDQU(this.__wbg_ptr, OO) >>> 0
      }
      NDO() {
        this.__wbg_generation !== QO && gO("cDO"), jO.LEIO(this.__wbg_ptr)
      }
      fDO() {
        this.__wbg_generation !== QO && gO("cDO");
        return jO.M0V8(this.__wbg_ptr) >>> 0
      }
      WDO() {
        this.__wbg_generation !== QO && gO("cDO");
        return jO.kMFT(this.__wbg_ptr)
      }
      hDO() {
        this.__wbg_generation !== QO && gO("cDO");
        return jO.xBcX(this.__wbg_ptr) >>> 0
      }
      rDO() {
        this.__wbg_generation !== QO && gO("cDO");
        return jO.pEL0(this.__wbg_ptr) >>> 0
      }
      feed(OO) {
        this.__wbg_generation !== QO && gO("cDO");
        return jO.IOA6(this.__wbg_ptr, OO) >>> 0
      }
      constructor() {
        const OO = jO.rp09();
        return this.__wbg_ptr = OO, this.__wbg_generation = QO, zO.register(this, this.__wbg_ptr, this), this
      }
      qDO() {
        this.__wbg_generation !== QO && gO("cDO");
        return jO.PqK7(this.__wbg_ptr) >>> 0
      }
      sTO() {
        this.__wbg_generation !== QO && gO("cDO");
        return jO.A0RZ(this.__wbg_ptr) >>> 0
      }
      YDO(OO, DO, MO) {
        this.__wbg_generation !== QO && gO("cDO");
        return 0 !== jO.cQ0G(this.__wbg_ptr, OO, DO, MO)
      }
      stage(OO) {
        this.__wbg_generation !== QO && gO("cDO");
        return jO.OQT1(this.__wbg_ptr, OO) >>> 0
      }
      step() {
        this.__wbg_generation !== QO && gO("cDO");
        return jO.nSQa(this.__wbg_ptr) >>> 0
      }
    }

    function HO(OO, DO) {
      const MO = function(OO, DO, MO) {
          if (void 0 === MO) {
            const MO = sO.encode(OO),
              TO = DO(MO.length, 1) >>> 0;
            return XO().subarray(TO, TO + MO.length).set(MO), eO = MO.length, TO
          }
          let TO = OO.length,
            SO = DO(TO, 1) >>> 0;
          const HO = XO();
          let IO = 0;
          for (; IO < TO; IO++) {
            const DO = OO.charCodeAt(IO);
            if (DO > 127) break;
            HO[SO + IO] = DO
          }
          if (IO !== TO) {
            0 !== IO && (OO = OO.slice(IO)), SO = MO(SO, TO, TO = IO + 3 * OO.length, 1) >>> 0;
            const DO = XO().subarray(SO + IO, SO + TO);
            IO += sO.encodeInto(OO, DO).written, SO = MO(SO, TO, IO, 1) >>> 0
          }
          return eO = IO, SO
        }(OO, jO.MkD3, jO.tf9A),
        TO = eO,
        SO = jO.eKUC(MO, TO, DO);
      if (SO[1]) throw CO(SO[0])
    }

    function IO() {
      jO.fO3l()
    }

    function uO() {
      return jO.fLKe() >>> 0
    }

    function kO() {
      return CO(jO.F3y1())
    }

    function aO() {
      return {
        __proto__: null,
        WdNJ: {
          __proto__: null,
          nFDl: function(OO, DO) {
            return EO(Error(PO(OO, DO)))
          },
          o43o: function() {
            return EO(jO.memory)
          },
          wt6h: function(OO, DO) {
            throw new Error(PO(OO, DO))
          },
          Yvsy: function(OO, DO) {
            console.error(PO(OO, DO))
          },
          GDaV: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (SO.prototype[Symbol.dispose] = SO.prototype.free);
    let QO = 0;

    function LO(OO) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const DO = QO;
      return new FinalizationRegistry((MO => {
        DO === QO && void 0 !== jO && OO(MO)
      }))
    }

    function gO(OO) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${OO} was used after its instance was recycled (__wbg_reset)`)
    }
    let zO = LO((OO => jO.Sex6(OO, 1)));

    function EO(OO) {
      wO === pO.length && pO.push(pO.length + 1);
      const DO = wO;
      return wO = pO[DO], pO[DO] = OO, DO
    }

    function PO(OO, DO) {
      return function(OO, DO) {
        UO += DO, UO >= KO && (ZO = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ZO.decode(), UO = DO);
        return ZO.decode(XO().subarray(OO, OO + DO))
      }(OO >>> 0, DO)
    }
    let xO = null;

    function XO() {
      return null !== xO && 0 !== xO.byteLength || (xO = new Uint8Array(jO.memory.buffer)), xO
    }
    let pO = new Array(1024).fill(void 0);
    pO.push(void 0, null, !0, !1);
    let wO = pO.length;

    function CO(OO) {
      const DO = function(OO) {
        return pO[OO]
      }(OO);
      return function(OO) {
        OO < 1028 || (pO[OO] = wO, wO = OO)
      }(OO), DO
    }
    let ZO = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ZO.decode();
    const KO = 2146435072;
    let UO = 0;
    const sO = new TextEncoder;
    "encodeInto" in sO || (sO.encodeInto = function(OO, DO) {
      const MO = sO.encode(OO);
      return DO.set(MO), {
        read: OO.length,
        written: MO.length
      }
    });
    let AO, RO, jO, eO = 0;

    function yO(OO, DO) {
      return RO = OO, jO = OO.exports, AO = DO, xO = null, jO.znfn(), jO
    }

    function iO(OO) {
      if (void 0 !== jO) return jO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module: OO
      } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const DO = aO();
      OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
      return yO(new WebAssembly.Instance(OO, DO), OO)
    }
    async function YO(OO) {
      if (void 0 !== jO) return jO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module_or_path: OO
      } = OO) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const DO = aO();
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
      return yO(MO, TO)
    }

    function WO() {
      jO = void 0, RO = void 0, xO = null, pO = new Array(1024).fill(void 0), pO.push(void 0, null, !0, !1), wO = pO.length, QO++, zO = LO((OO => jO.Sex6(OO, 1)))
    }
    var fO = MO(3338),
      NO = MO(10066);
    const lO = 2;
    class dO extends Error {
      stage;
      constructor(OO, DO) {
        super((0, fO.B)(OO, DO), {
          cause: DO
        }), this.name = "BloxdRecorderWasmError", this.stage = OO
      }
    }
    let qO = null;
    const hO = function(OO) {
      let DO = null,
        MO = null,
        TO = null,
        SO = null;
      const HO = async () => {
        let MO = null;
        try {
          return MO = DO ??= (0, fO.C)(OO.url(), (0, NO.d)(OO.name, "optional")), await MO
        } catch (TO) {
          throw DO === MO && (DO = null), OO.error((0, fO.I)(TO), TO)
        }
      };
      return {
        load: () => {
          if (SO) return Promise.reject(SO);
          if (MO) return MO;
          const DO = (async () => {
            const DO = await HO();
            try {
              await OO.init(DO)
            } catch (MO) {
              throw OO.error("instantiate", MO)
            }
            return OO.bindings
          })();
          MO = DO, TO = DO;
          const IO = () => {
            TO === DO && (TO = null)
          };
          return DO.then(IO, (() => {
            IO(), MO === DO && (MO = null)
          })), DO
        },
        prefetch: async () => {
          SO || MO || await HO()
        },
        markTrapped: DO => (SO ??= OO.error("call", DO), SO),
        unload: () => {
          SO || !OO.reset || TO || (OO.reset(), MO = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new MO.U(MO(66452)),
      init: async OO => {
        await YO({
          module_or_path: OO
        }), qO = kO()
      },
      bindings: TO,
      error: (OO, DO) => new dO(OO, DO),
      reset: () => {
        WO(), qO = null
      }
    });

    function rO() {
      return hO.load()
    }

    function cO() {
      return hO.prefetch()
    }

    function JO(OO) {
      return hO.markTrapped(OO)
    }

    function BO() {
      hO.unload()
    }

    function mO() {
      return qO?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);