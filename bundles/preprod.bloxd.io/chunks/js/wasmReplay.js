export const id = 95;
export const ids = [95];
export const modules = {
  66459: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/bloxd_wasm_replay_bg.03ff6c6737166903da62.wasm"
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
  66457: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      BloxdReplayWasmError: () => qO,
      loadReplayModule: () => FO,
      markReplayTrapped: () => vO,
      replayMemoryBytes: () => oO,
      unloadReplayModule: () => tO
    });
    var TO = {};
    MO.r(TO), MO.d(TO, {
      JDO: () => SO,
      pg: () => NO,
      ID: () => HO,
      default: () => fO,
      initSync: () => WO,
      FD: () => IO,
      xOO: () => uO,
      BDO: () => kO
    });
    class SO {
      __destroy_into_raw() {
        this.__wbg_generation !== QO && gO("JDO");
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zO.unregister(this), OO
      }
      free() {
        if (this.__wbg_generation !== QO) return void(this.__wbg_ptr = 0);
        const OO = this.__destroy_into_raw();
        yO.htYO(OO, 0)
      }
      tDO(OO, DO, MO, TO, SO, HO) {
        this.__wbg_generation !== QO && gO("JDO"), yO.MzPk(this.__wbg_ptr, OO, DO, MO, TO, SO, HO)
      }
      close() {
        this.__wbg_generation !== QO && gO("JDO"), yO.TmM8(this.__wbg_ptr)
      }
      crop(OO, DO) {
        this.__wbg_generation !== QO && gO("JDO"), yO.KsLJ(this.__wbg_ptr, OO, DO)
      }
      VDO(OO, DO) {
        this.__wbg_generation !== QO && gO("JDO"), yO.Dm8v(this.__wbg_ptr, OO, DO)
      }
      GDO() {
        this.__wbg_generation !== QO && gO("JDO");
        return yO.CopD(this.__wbg_ptr) >>> 0
      }
      bDO() {
        this.__wbg_generation !== QO && gO("JDO");
        return yO.ljGE(this.__wbg_ptr) >>> 0
      }
      nDO() {
        this.__wbg_generation !== QO && gO("JDO");
        return yO.oYYf(this.__wbg_ptr) >>> 0
      }
      OMO() {
        this.__wbg_generation !== QO && gO("JDO");
        return yO.PFYD(this.__wbg_ptr) >>> 0
      }
      vDO(OO, DO) {
        this.__wbg_generation !== QO && gO("JDO"), yO.Xrf5(this.__wbg_ptr, OO, DO)
      }
      constructor() {
        const OO = yO.FRjb();
        return this.__wbg_ptr = OO, this.__wbg_generation = QO, zO.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== QO && gO("JDO"), yO.HU2r(this.__wbg_ptr)
      }
      qDO() {
        this.__wbg_generation !== QO && gO("JDO");
        return yO.UlhG(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== QO && gO("JDO"), yO.MY00(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== QO && gO("JDO"), yO.OioO(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== QO && gO("JDO");
        return yO.sfVc(this.__wbg_ptr) >>> 0
      }
      DMO() {
        this.__wbg_generation !== QO && gO("JDO"), yO.VDP6(this.__wbg_ptr)
      }
      seek(OO, DO) {
        this.__wbg_generation !== QO && gO("JDO"), yO.Q1b1(this.__wbg_ptr, OO, DO)
      }
      TMO(OO) {
        this.__wbg_generation !== QO && gO("JDO"), yO.n59P(this.__wbg_ptr, OO)
      }
      mDO(OO) {
        this.__wbg_generation !== QO && gO("JDO");
        const DO = ZO(OO, yO.rF4S, yO.qdsf),
          MO = iO;
        yO.B8yp(this.__wbg_ptr, DO, MO)
      }
      oDO(OO, DO) {
        this.__wbg_generation !== QO && gO("JDO");
        const MO = function(OO, DO) {
            const MO = DO(8 * OO.length, 8) >>> 0;
            return function() {
              null !== PO && 0 !== PO.byteLength || (PO = new Float64Array(yO.memory.buffer));
              return PO
            }().set(OO, MO / 8), iO = OO.length, MO
          }(DO, yO.rF4S),
          TO = iO;
        yO.iaMe(this.__wbg_ptr, OO, MO, TO)
      }
      FDO(OO, DO) {
        this.__wbg_generation !== QO && gO("JDO"), yO.JF6N(this.__wbg_ptr, OO, DO)
      }
      MMO(OO) {
        this.__wbg_generation !== QO && gO("JDO"), yO.yh7b(this.__wbg_ptr, OO)
      }
      stage(OO) {
        this.__wbg_generation !== QO && gO("JDO");
        return yO.ADhd(this.__wbg_ptr, OO) >>> 0
      }
      step(OO, DO) {
        this.__wbg_generation !== QO && gO("JDO");
        return yO.HXUY(this.__wbg_ptr, OO, DO) >>> 0
      }
    }

    function HO(OO, DO) {
      const MO = ZO(OO, yO.rF4S, yO.qdsf),
        TO = iO,
        SO = yO.XgZn(MO, TO, DO);
      if (SO[1]) throw KO(SO[0])
    }

    function IO() {
      yO.v71M()
    }

    function uO() {
      return yO.dBPI() >>> 0
    }

    function kO() {
      return KO(yO.o34g())
    }

    function aO() {
      return {
        __proto__: null,
        E84I: {
          __proto__: null,
          yNet: function(OO, DO) {
            return EO(Error(xO(OO, DO)))
          },
          mxwn: function() {
            return EO(yO.memory)
          },
          nwea: function(OO, DO) {
            throw new Error(xO(OO, DO))
          },
          fITE: function(OO, DO) {
            console.error(xO(OO, DO))
          },
          Hw24: function() {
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
        DO === QO && void 0 !== yO && OO(MO)
      }))
    }

    function gO(OO) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${OO} was used after its instance was recycled (__wbg_reset)`)
    }
    let zO = LO((OO => yO.htYO(OO, 1)));

    function EO(OO) {
      CO === wO.length && wO.push(wO.length + 1);
      const DO = CO;
      return CO = wO[DO], wO[DO] = OO, DO
    }
    let PO = null;

    function xO(OO, DO) {
      return function(OO, DO) {
        AO += DO, AO >= sO && (UO = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), UO.decode(), AO = DO);
        return UO.decode(pO().subarray(OO, OO + DO))
      }(OO >>> 0, DO)
    }
    let XO = null;

    function pO() {
      return null !== XO && 0 !== XO.byteLength || (XO = new Uint8Array(yO.memory.buffer)), XO
    }
    let wO = new Array(1024).fill(void 0);
    wO.push(void 0, null, !0, !1);
    let CO = wO.length;

    function ZO(OO, DO, MO) {
      if (void 0 === MO) {
        const MO = RO.encode(OO),
          TO = DO(MO.length, 1) >>> 0;
        return pO().subarray(TO, TO + MO.length).set(MO), iO = MO.length, TO
      }
      let TO = OO.length,
        SO = DO(TO, 1) >>> 0;
      const HO = pO();
      let IO = 0;
      for (; IO < TO; IO++) {
        const DO = OO.charCodeAt(IO);
        if (DO > 127) break;
        HO[SO + IO] = DO
      }
      if (IO !== TO) {
        0 !== IO && (OO = OO.slice(IO)), SO = MO(SO, TO, TO = IO + 3 * OO.length, 1) >>> 0;
        const DO = pO().subarray(SO + IO, SO + TO);
        IO += RO.encodeInto(OO, DO).written, SO = MO(SO, TO, IO, 1) >>> 0
      }
      return iO = IO, SO
    }

    function KO(OO) {
      const DO = function(OO) {
        return wO[OO]
      }(OO);
      return function(OO) {
        OO < 1028 || (wO[OO] = CO, CO = OO)
      }(OO), DO
    }
    let UO = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    UO.decode();
    const sO = 2146435072;
    let AO = 0;
    const RO = new TextEncoder;
    "encodeInto" in RO || (RO.encodeInto = function(OO, DO) {
      const MO = RO.encode(OO);
      return DO.set(MO), {
        read: OO.length,
        written: MO.length
      }
    });
    let jO, eO, yO, iO = 0;

    function YO(OO, DO) {
      return eO = OO, yO = OO.exports, jO = DO, PO = null, XO = null, yO.a1jR(), yO
    }

    function WO(OO) {
      if (void 0 !== yO) return yO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module: OO
      } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const DO = aO();
      OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
      return YO(new WebAssembly.Instance(OO, DO), OO)
    }
    async function fO(OO) {
      if (void 0 !== yO) return yO;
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
      return YO(MO, TO)
    }

    function NO() {
      yO = void 0, eO = void 0, PO = null, XO = null, wO = new Array(1024).fill(void 0), wO.push(void 0, null, !0, !1), CO = wO.length, QO++, zO = LO((OO => yO.htYO(OO, 1)))
    }
    var lO = MO(3338),
      dO = MO(10066);
    class qO extends Error {
      stage;
      constructor(OO, DO) {
        super((0, lO.B)(OO, DO), {
          cause: DO
        }), this.name = "BloxdReplayWasmError", this.stage = OO
      }
    }
    let hO = null,
      rO = null,
      cO = Promise.resolve(),
      JO = 0,
      BO = null,
      mO = null;

    function FO() {
      if (mO) return Promise.reject(mO);
      if (rO) return rO;
      const OO = JO,
        DO = cO,
        SO = (async () => {
          let SO;
          await DO, hO ??= (0, lO.C)(new MO.U(MO(66459)), (0, dO.d)("bloxd_wasm_replay", "optional"));
          try {
            SO = await hO
          } catch (HO) {
            throw hO = null, new qO((0, lO.I)(HO), HO)
          }
          if (OO !== JO) throw new qO("instantiate", new Error("unloaded while loading"));
          try {
            await fO({
              module_or_path: SO
            })
          } catch (HO) {
            throw NO(), new qO("instantiate", HO)
          }
          if (OO !== JO) throw NO(), new qO("instantiate", new Error("unloaded while loading"));
          return BO = kO(), TO
        })();
      return rO = SO, cO = SO.catch((() => {})), SO.catch((() => {
        rO === SO && (rO = null)
      })), SO
    }

    function tO() {
      mO || VO()
    }

    function oO() {
      return BO?.buffer.byteLength ?? 0
    }

    function vO(OO) {
      return mO || (mO = new qO("call", OO), VO()), mO
    }

    function VO() {
      JO++, NO(), rO = null, BO = null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);