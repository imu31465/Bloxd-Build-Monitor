export const id = 5;
export const ids = [5];
export const modules = {
  46427: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/bloxd_wasm_anim_bg.e3b1421087d3335643ee.wasm"
  },
  46425: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      BloxdAnimWasmError: () => NO,
      compileAnimationPackInWasm: () => hO
    });
    var TO = {};

    function SO(OO, DO, MO, TO, SO, HO) {
      const IO = pO(OO, jO.mJGt),
        uO = eO,
        kO = pO(DO, jO.mJGt),
        aO = eO,
        QO = pO(MO, jO.mJGt),
        LO = eO,
        gO = pO(TO, jO.mJGt),
        EO = eO,
        PO = pO(SO, jO.mJGt),
        xO = eO;
      var wO = XO(HO) ? 0 : function(OO, DO) {
          const MO = DO(1 * OO.length, 1) >>> 0;
          return zO().set(OO, MO / 1), eO = OO.length, MO
        }(HO, jO.mJGt),
        ZO = eO;
      const KO = jO.U6qv(IO, uO, kO, aO, QO, LO, gO, EO, PO, xO, wO, ZO);
      if (KO[3]) throw CO(KO[2]);
      var UO, sO, AO = (UO = KO[0], sO = KO[1], UO >>>= 0, zO().subarray(UO / 1, UO / 1 + sO)).slice();
      return jO.mzCp(KO[0], 1 * KO[1], 1), AO
    }

    function HO(OO, DO) {
      const MO = wO(OO, jO.mJGt, jO.C7Em),
        TO = eO,
        SO = jO.tlXA(MO, TO, DO);
      if (SO[1]) throw CO(SO[0])
    }

    function IO() {
      jO.F3e5()
    }

    function uO() {
      return {
        __proto__: null,
        Ba2Q: {
          __proto__: null,
          ZfK2: function(OO, DO) {
            return kO(Error(LO(OO, DO)))
          },
          VeDX: function(OO, DO) {
            const MO = EO(DO),
              TO = "string" === typeof MO ? MO : void 0;
            var SO = XO(TO) ? 0 : wO(TO, jO.mJGt, jO.C7Em),
              HO = eO;
            QO().setInt32(OO + 4, HO, !0), QO().setInt32(OO + 0, SO, !0)
          },
          sPoF: function(OO, DO) {
            throw new Error(LO(OO, DO))
          },
          mXXl: function(OO, DO) {
            console.error(LO(OO, DO))
          },
          EMVq: function(OO) {
            CO(OO)
          }
        }
      }
    }

    function kO(OO) {
      xO === PO.length && PO.push(PO.length + 1);
      const DO = xO;
      return xO = PO[DO], PO[DO] = OO, DO
    }
    MO.r(TO), MO.d(TO, {
      wDO: () => SO,
      ID: () => HO,
      default: () => YO,
      initSync: () => iO,
      FD: () => IO
    });
    let aO = null;

    function QO() {
      return null !== aO && aO.buffer === jO.memory.buffer || (aO = new DataView(jO.memory.buffer)), aO
    }

    function LO(OO, DO) {
      return function(OO, DO) {
        UO += DO, UO >= KO && (ZO = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ZO.decode(), UO = DO);
        return ZO.decode(zO().subarray(OO, OO + DO))
      }(OO >>> 0, DO)
    }
    let gO = null;

    function zO() {
      return null !== gO && 0 !== gO.byteLength || (gO = new Uint8Array(jO.memory.buffer)), gO
    }

    function EO(OO) {
      return PO[OO]
    }
    let PO = new Array(1024).fill(void 0);
    PO.push(void 0, null, !0, !1);
    let xO = PO.length;

    function XO(OO) {
      return void 0 === OO || null === OO
    }

    function pO(OO, DO) {
      const MO = DO(4 * OO.length, 4) >>> 0,
        TO = QO();
      for (let SO = 0; SO < OO.length; SO++) TO.setUint32(MO + 4 * SO, kO(OO[SO]), !0);
      return eO = OO.length, MO
    }

    function wO(OO, DO, MO) {
      if (void 0 === MO) {
        const MO = sO.encode(OO),
          TO = DO(MO.length, 1) >>> 0;
        return zO().subarray(TO, TO + MO.length).set(MO), eO = MO.length, TO
      }
      let TO = OO.length,
        SO = DO(TO, 1) >>> 0;
      const HO = zO();
      let IO = 0;
      for (; IO < TO; IO++) {
        const DO = OO.charCodeAt(IO);
        if (DO > 127) break;
        HO[SO + IO] = DO
      }
      if (IO !== TO) {
        0 !== IO && (OO = OO.slice(IO)), SO = MO(SO, TO, TO = IO + 3 * OO.length, 1) >>> 0;
        const DO = zO().subarray(SO + IO, SO + TO);
        IO += sO.encodeInto(OO, DO).written, SO = MO(SO, TO, IO, 1) >>> 0
      }
      return eO = IO, SO
    }

    function CO(OO) {
      const DO = EO(OO);
      return function(OO) {
        OO < 1028 || (PO[OO] = xO, xO = OO)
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
      return RO = OO, jO = OO.exports, AO = DO, aO = null, gO = null, jO.j2GT(), jO
    }

    function iO(OO) {
      if (void 0 !== jO) return jO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module: OO
      } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const DO = uO();
      OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
      return yO(new WebAssembly.Instance(OO, DO), OO)
    }
    async function YO(OO) {
      if (void 0 !== jO) return jO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module_or_path: OO
      } = OO) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const DO = uO();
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
    var WO = MO(3338),
      fO = MO(10066);
    class NO extends Error {
      stage;
      constructor(OO, DO) {
        super((0, WO.B)(OO, DO), {
          cause: DO
        }), this.name = "BloxdAnimWasmError", this.stage = OO
      }
    }
    let lO = null,
      dO = null;

    function qO() {
      if (dO) throw dO
    }
    async function hO(OO, DO, SO) {
      qO();
      const HO = await (lO ??= (async () => {
        let OO;
        try {
          OO = await (0, WO.C)(new MO.U(MO(46427)), (0, fO.d)("bloxd_wasm_anim", "optional"))
        } catch (DO) {
          throw new NO((0, WO.I)(DO), DO)
        }
        try {
          await YO({
            module_or_path: OO
          })
        } catch (DO) {
          throw new NO("instantiate", DO)
        }
        return TO
      })(), lO.catch((() => {
        lO = null
      })), lO);
      qO();
      try {
        return HO.wDO(Object.entries(OO).flat(), [...DO.mobTypes], [...DO.vehicleTypes], [...DO.mobAiStates], [...DO.playerPoses], "builtIns" in SO ? SO.builtIns : void 0)
      } catch (IO) {
        const OO = new NO("call", IO);
        throw IO instanceof WebAssembly.RuntimeError && (dO = OO), OO
      }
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