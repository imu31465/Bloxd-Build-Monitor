export const id = 92;
export const ids = [92];
export const modules = {
  66294: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/bloxd_wasm_recorder_bg.29985b301a7f293c59e2.wasm"
  },
  66288: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      BloxdRecorderWasmError: () => MD,
      RECORDER_MODULE_ID: () => YD,
      loadRecorderModule: () => RD,
      markRecorderTrapped: () => oD,
      prefetchRecorderModule: () => HD,
      recorderMemoryBytes: () => vD,
      unloadRecorderModule: () => gD
    });
    var kD = {};
    FD.r(kD), FD.d(kD, {
      OJD: () => sD,
      Zt: () => mD,
      ID: () => UD,
      default: () => iD,
      initSync: () => TD,
      HD: () => xD,
      ZDD: () => dD,
      oJD: () => uD
    });
    class sD {
      __destroy_into_raw() {
        this.__wbg_generation !== zD && tD("OJD");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, eD.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== zD) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        ZD.oB7N(DD, 0)
      }
      busy() {
        this.__wbg_generation !== zD && tD("OJD");
        return 0 !== ZD.xIft(this.__wbg_ptr)
      }
      command(DD, JD) {
        this.__wbg_generation !== zD && tD("OJD");
        return 0 !== ZD.EsPN(this.__wbg_ptr, DD, JD)
      }
      gJD(DD) {
        this.__wbg_generation !== zD && tD("OJD");
        return ZD.Ys53(this.__wbg_ptr, DD) >>> 0
      }
      HJD() {
        this.__wbg_generation !== zD && tD("OJD"), ZD.OhvF(this.__wbg_ptr)
      }
      RJD() {
        this.__wbg_generation !== zD && tD("OJD");
        return ZD.fwej(this.__wbg_ptr) >>> 0
      }
      aJD() {
        this.__wbg_generation !== zD && tD("OJD");
        return ZD.owJc(this.__wbg_ptr)
      }
      PJD() {
        this.__wbg_generation !== zD && tD("OJD");
        return ZD.JzZY(this.__wbg_ptr) >>> 0
      }
      lJD() {
        this.__wbg_generation !== zD && tD("OJD");
        return ZD.noF8(this.__wbg_ptr) >>> 0
      }
      feed(DD) {
        this.__wbg_generation !== zD && tD("OJD");
        return ZD.hqjd(this.__wbg_ptr, DD) >>> 0
      }
      constructor() {
        const DD = ZD.G0a5();
        return this.__wbg_ptr = DD, this.__wbg_generation = zD, eD.register(this, this.__wbg_ptr, this), this
      }
      vJD() {
        this.__wbg_generation !== zD && tD("OJD");
        return ZD.TrBr(this.__wbg_ptr) >>> 0
      }
      ikD() {
        this.__wbg_generation !== zD && tD("OJD");
        return ZD.aWyY(this.__wbg_ptr) >>> 0
      }
      NJD(DD, JD, FD) {
        this.__wbg_generation !== zD && tD("OJD");
        return 0 !== ZD.vCk6(this.__wbg_ptr, DD, JD, FD)
      }
      stage(DD) {
        this.__wbg_generation !== zD && tD("OJD");
        return ZD.o6L6(this.__wbg_ptr, DD) >>> 0
      }
      step() {
        this.__wbg_generation !== zD && tD("OJD");
        return ZD.p9NU(this.__wbg_ptr) >>> 0
      }
    }

    function UD(DD, JD) {
      const FD = function(DD, JD, FD) {
          if (void 0 === FD) {
            const FD = ID.encode(DD),
              kD = JD(FD.length, 1) >>> 0;
            return GD().subarray(kD, kD + FD.length).set(FD), VD = FD.length, kD
          }
          let kD = DD.length,
            sD = JD(kD, 1) >>> 0;
          const UD = GD();
          let xD = 0;
          for (; xD < kD; xD++) {
            const JD = DD.charCodeAt(xD);
            if (JD > 127) break;
            UD[sD + xD] = JD
          }
          if (xD !== kD) {
            0 !== xD && (DD = DD.slice(xD)), sD = FD(sD, kD, kD = xD + 3 * DD.length, 1) >>> 0;
            const JD = GD().subarray(sD + xD, sD + kD);
            xD += ID.encodeInto(DD, JD).written, sD = FD(sD, kD, xD, 1) >>> 0
          }
          return VD = xD, sD
        }(DD, ZD.FRFG, ZD.WcBr),
        kD = VD,
        sD = ZD.BBFs(FD, kD, JD);
      if (sD[1]) throw SD(sD[0])
    }

    function xD() {
      ZD.QyT6()
    }

    function dD() {
      return ZD.xrgO() >>> 0
    }

    function uD() {
      return SD(ZD.QDBO())
    }

    function pD() {
      return {
        __proto__: null,
        jx9M: {
          __proto__: null,
          FM4c: function(DD, JD) {
            return yD(Error(hD(DD, JD)))
          },
          j32G: function() {
            return yD(ZD.memory)
          },
          BkcI: function(DD, JD) {
            throw new Error(hD(DD, JD))
          },
          XdTz: function(DD, JD) {
            console.error(hD(DD, JD))
          },
          yfCS: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (sD.prototype[Symbol.dispose] = sD.prototype.free);
    let zD = 0;

    function jD(DD) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const JD = zD;
      return new FinalizationRegistry((FD => {
        JD === zD && void 0 !== ZD && DD(FD)
      }))
    }

    function tD(DD) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${DD} was used after its instance was recycled (__wbg_reset)`)
    }
    let eD = jD((DD => ZD.oB7N(DD, 1)));

    function yD(DD) {
      LD === BD.length && BD.push(BD.length + 1);
      const JD = LD;
      return LD = BD[JD], BD[JD] = DD, JD
    }

    function hD(DD, JD) {
      return function(DD, JD) {
        qD += JD, qD >= nD && (fD = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), fD.decode(), qD = JD);
        return fD.decode(GD().subarray(DD, DD + JD))
      }(DD >>> 0, JD)
    }
    let rD = null;

    function GD() {
      return null !== rD && 0 !== rD.byteLength || (rD = new Uint8Array(ZD.memory.buffer)), rD
    }
    let BD = new Array(1024).fill(void 0);
    BD.push(void 0, null, !0, !1);
    let LD = BD.length;

    function SD(DD) {
      const JD = function(DD) {
        return BD[DD]
      }(DD);
      return function(DD) {
        DD < 1028 || (BD[DD] = LD, LD = DD)
      }(DD), JD
    }
    let fD = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    fD.decode();
    const nD = 2146435072;
    let qD = 0;
    const ID = new TextEncoder;
    "encodeInto" in ID || (ID.encodeInto = function(DD, JD) {
      const FD = ID.encode(DD);
      return JD.set(FD), {
        read: DD.length,
        written: FD.length
      }
    });
    let cD, CD, ZD, VD = 0;

    function bD(DD, JD) {
      return CD = DD, ZD = DD.exports, cD = JD, rD = null, ZD.WlLx(), ZD
    }

    function TD(DD) {
      if (void 0 !== ZD) return ZD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JD = pD();
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return bD(new WebAssembly.Instance(DD, JD), DD)
    }
    async function iD(DD) {
      if (void 0 !== ZD) return ZD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module_or_path: DD
      } = DD) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const JD = pD();
      ("string" === typeof DD || "function" === typeof Request && DD instanceof Request || "function" === typeof URL && DD instanceof URL) && (DD = fetch(DD));
      const {
        instance: FD,
        module: kD
      } = await async function(DD, JD) {
        if ("function" === typeof Response && DD instanceof Response) {
          if (!DD.ok) throw new Error(`failed to fetch Wasm: ${DD.status} ${DD.statusText} fetching '${DD.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(DD, JD)
          } catch (FD) {
            if (! function(DD) {
                switch (DD) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(DD.type) || "application/wasm" === DD.headers.get("Content-Type")) throw FD;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", FD)
          }
          const kD = await DD.arrayBuffer();
          return await WebAssembly.instantiate(kD, JD)
        } {
          const FD = await WebAssembly.instantiate(DD, JD);
          return FD instanceof WebAssembly.Instance ? {
            instance: FD,
            module: DD
          } : FD
        }
      }(await DD, JD);
      return bD(FD, kD)
    }

    function mD() {
      ZD = void 0, CD = void 0, rD = null, BD = new Array(1024).fill(void 0), BD.push(void 0, null, !0, !1), LD = BD.length, zD++, eD = jD((DD => ZD.oB7N(DD, 1)))
    }
    var KD = FD(3297),
      ED = FD(9484);
    const YD = 2;
    class MD extends Error {
      stage;
      constructor(DD, JD) {
        super((0, KD.t)(DD, JD), {
          cause: JD
        }), this.name = "BloxdRecorderWasmError", this.stage = DD
      }
    }
    let ND = null;
    const aD = function(DD) {
      let JD = null,
        FD = null,
        kD = null,
        sD = null;
      const UD = async () => {
        let FD = null;
        try {
          return FD = JD ??= (0, KD.v)(DD.url(), (0, ED.c)(DD.name, "optional")), await FD
        } catch (kD) {
          throw JD === FD && (JD = null), DD.error((0, KD.C)(kD), kD)
        }
      };
      return {
        load: () => {
          if (sD) return Promise.reject(sD);
          if (FD) return FD;
          const JD = (async () => {
            const JD = await UD();
            try {
              await DD.init(JD)
            } catch (FD) {
              throw DD.error("instantiate", FD)
            }
            return DD.bindings
          })();
          FD = JD, kD = JD;
          const xD = () => {
            kD === JD && (kD = null)
          };
          return JD.then(xD, (() => {
            xD(), FD === JD && (FD = null)
          })), JD
        },
        prefetch: async () => {
          sD || FD || await UD()
        },
        markTrapped: JD => (sD ??= DD.error("call", JD), sD),
        unload: () => {
          sD || !DD.reset || kD || (DD.reset(), FD = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new FD.U(FD(66294)),
      init: async DD => {
        await iD({
          module_or_path: DD
        }), ND = uD()
      },
      bindings: kD,
      error: (DD, JD) => new MD(DD, JD),
      reset: () => {
        mD(), ND = null
      }
    });

    function RD() {
      return aD.load()
    }

    function HD() {
      return aD.prefetch()
    }

    function oD(DD) {
      return aD.markTrapped(DD)
    }

    function gD() {
      aD.unload()
    }

    function vD() {
      return ND?.buffer.byteLength ?? 0
    }
  },
  9484: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(3297);
    const sD = {
      bloxd_wasm: () => "6256d55c279961d58dba74f0b325e636d586c3325f23eb6077bc32b8fbdb25db",
      bloxd_wasm_client: () => "1ce5822f2aca3f25f57df9456f15527596774ef786b0dca6143f840ab4557002",
      bloxd_wasm_workers: () => "59f4f914ac9b81934e8e472cbc20a57457ee12ec8104aaff53855b8bc9a96df2",
      bloxd_wasm_models: () => "59746aa40359cea33783217b83cd7bc25d9217a0935b9e417be037dda947196e",
      bloxd_wasm_webgpu: () => "60768b75b0fcfc3ec806c2983080f70e5abed296c6dede7ec4ba69285552eb97",
      bloxd_wasm_webgl: () => "c3a6f0b9a1f5820a70998d050bac7baa00ed60e223cd881e044868a6f2346803",
      bloxd_wasm_webgl1: () => "45b7c654747c6d4b336c54bafc422efaddcf32ca40599b9aeb6cf3178516aa28",
      bloxd_wasm_replay: () => "a40837462e34d08a9f0d144f78d34a769d8c47ee8d238f96bcbda74e9e92652e",
      bloxd_wasm_recorder: () => "a1d1ccf0f229ba28dd99873d60757c722cdeecd393d7e270ac46257def05a048",
      bloxd_wasm_anim: () => "667cc7d43000d99190898a3040d777e92126e26f0772a962997dac8357e8ba33",
      bloxd_wasm_textures: () => "7e79a38e1c1e0b747c6d30a15252988c6304c95caae6323d9e905694e7610123",
      bloxd_wasm_shader_pack: () => "761f0c090609ced0ea44a7b149bae02e943c4cfab2caf5d6522b26299eca5472"
    };
    var UD = FD(7353);

    function xD(DD, JD) {
      const FD = Object.prototype.hasOwnProperty.call(sD, DD) ? sD[DD]() : void 0;
      if (void 0 !== FD) return {
        sha256: FD,
        onMismatch: () => {
          (0, UD.n)(DD, JD)
        },
        onReloaded: () => {
          (0, UD.n)(DD, "reload")
        }
      };
      throw new kD.f(`${DD} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);