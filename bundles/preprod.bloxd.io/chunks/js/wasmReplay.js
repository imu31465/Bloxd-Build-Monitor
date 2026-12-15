export const id = 93;
export const ids = [93];
export const modules = {
  66300: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/bloxd_wasm_replay_bg.758a01c79fd90fe55309.wasm"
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
  },
  66296: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      BloxdReplayWasmError: () => ND,
      loadReplayModule: () => PD,
      markReplayTrapped: () => QD,
      replayMemoryBytes: () => OD,
      unloadReplayModule: () => lD
    });
    var kD = {};
    FD.r(kD), FD.d(kD, {
      QJD: () => sD,
      Zt: () => ED,
      ID: () => UD,
      default: () => KD,
      initSync: () => mD,
      HD: () => xD,
      ZDD: () => dD,
      XJD: () => uD
    });
    class sD {
      __destroy_into_raw() {
        this.__wbg_generation !== zD && tD("QJD");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, eD.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== zD) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        bD.DPv5(DD, 0)
      }
      AJD(DD, JD, FD, kD, sD, UD) {
        this.__wbg_generation !== zD && tD("QJD"), bD.A3kl(this.__wbg_ptr, DD, JD, FD, kD, sD, UD)
      }
      close() {
        this.__wbg_generation !== zD && tD("QJD"), bD.MFKj(this.__wbg_ptr)
      }
      crop(DD, JD) {
        this.__wbg_generation !== zD && tD("QJD"), bD.DSjT(this.__wbg_ptr, DD, JD)
      }
      kFD(DD, JD) {
        this.__wbg_generation !== zD && tD("QJD"), bD.Wf9H(this.__wbg_ptr, DD, JD)
      }
      xFD() {
        this.__wbg_generation !== zD && tD("QJD");
        return bD.NVPR(this.__wbg_ptr) >>> 0
      }
      sFD() {
        this.__wbg_generation !== zD && tD("QJD");
        return bD.gb5O(this.__wbg_ptr) >>> 0
      }
      dFD() {
        this.__wbg_generation !== zD && tD("QJD");
        return bD.fAPn(this.__wbg_ptr) >>> 0
      }
      uFD() {
        this.__wbg_generation !== zD && tD("QJD");
        return bD.aiJa(this.__wbg_ptr) >>> 0
      }
      JFD(DD, JD) {
        this.__wbg_generation !== zD && tD("QJD"), bD.g9Nc(this.__wbg_ptr, DD, JD)
      }
      constructor() {
        const DD = bD.NjaN();
        return this.__wbg_ptr = DD, this.__wbg_generation = zD, eD.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== zD && tD("QJD"), bD.G66e(this.__wbg_ptr)
      }
      vJD() {
        this.__wbg_generation !== zD && tD("QJD");
        return bD.n022(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== zD && tD("QJD"), bD.fzrA(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== zD && tD("QJD"), bD.q4by(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== zD && tD("QJD");
        return bD.RLgT(this.__wbg_ptr) >>> 0
      }
      pFD() {
        this.__wbg_generation !== zD && tD("QJD"), bD.n2XP(this.__wbg_ptr)
      }
      seek(DD, JD) {
        this.__wbg_generation !== zD && tD("QJD"), bD.udqA(this.__wbg_ptr, DD, JD)
      }
      jFD(DD) {
        this.__wbg_generation !== zD && tD("QJD"), bD.kDIq(this.__wbg_ptr, DD)
      }
      wJD(DD) {
        this.__wbg_generation !== zD && tD("QJD");
        const JD = fD(DD, bD.XX9A, bD.V2wu),
          FD = TD;
        bD.F52B(this.__wbg_ptr, JD, FD)
      }
      DFD(DD, JD) {
        this.__wbg_generation !== zD && tD("QJD");
        const FD = function(DD, JD) {
            const FD = JD(8 * DD.length, 8) >>> 0;
            return function() {
              null !== hD && 0 !== hD.byteLength || (hD = new Float64Array(bD.memory.buffer));
              return hD
            }().set(DD, FD / 8), TD = DD.length, FD
          }(JD, bD.XX9A),
          kD = TD;
        bD.HWDb(this.__wbg_ptr, DD, FD, kD)
      }
      WJD(DD, JD) {
        this.__wbg_generation !== zD && tD("QJD"), bD.TK7P(this.__wbg_ptr, DD, JD)
      }
      zFD(DD) {
        this.__wbg_generation !== zD && tD("QJD"), bD.xn2g(this.__wbg_ptr, DD)
      }
      stage(DD) {
        this.__wbg_generation !== zD && tD("QJD");
        return bD.clD0(this.__wbg_ptr, DD) >>> 0
      }
      step(DD, JD) {
        this.__wbg_generation !== zD && tD("QJD");
        return bD.WMX6(this.__wbg_ptr, DD, JD) >>> 0
      }
    }

    function UD(DD, JD) {
      const FD = fD(DD, bD.XX9A, bD.V2wu),
        kD = TD,
        sD = bD.TJ1W(FD, kD, JD);
      if (sD[1]) throw nD(sD[0])
    }

    function xD() {
      bD.AXJg()
    }

    function dD() {
      return bD.r436() >>> 0
    }

    function uD() {
      return nD(bD.bDbO())
    }

    function pD() {
      return {
        __proto__: null,
        emf0: {
          __proto__: null,
          SnWH: function(DD, JD) {
            return yD(Error(rD(DD, JD)))
          },
          dqYd: function() {
            return yD(bD.memory)
          },
          ghu6: function(DD, JD) {
            throw new Error(rD(DD, JD))
          },
          OIN9: function(DD, JD) {
            console.error(rD(DD, JD))
          },
          kpVn: function() {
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
        JD === zD && void 0 !== bD && DD(FD)
      }))
    }

    function tD(DD) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${DD} was used after its instance was recycled (__wbg_reset)`)
    }
    let eD = jD((DD => bD.DPv5(DD, 1)));

    function yD(DD) {
      SD === LD.length && LD.push(LD.length + 1);
      const JD = SD;
      return SD = LD[JD], LD[JD] = DD, JD
    }
    let hD = null;

    function rD(DD, JD) {
      return function(DD, JD) {
        cD += JD, cD >= ID && (qD = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qD.decode(), cD = JD);
        return qD.decode(BD().subarray(DD, DD + JD))
      }(DD >>> 0, JD)
    }
    let GD = null;

    function BD() {
      return null !== GD && 0 !== GD.byteLength || (GD = new Uint8Array(bD.memory.buffer)), GD
    }
    let LD = new Array(1024).fill(void 0);
    LD.push(void 0, null, !0, !1);
    let SD = LD.length;

    function fD(DD, JD, FD) {
      if (void 0 === FD) {
        const FD = CD.encode(DD),
          kD = JD(FD.length, 1) >>> 0;
        return BD().subarray(kD, kD + FD.length).set(FD), TD = FD.length, kD
      }
      let kD = DD.length,
        sD = JD(kD, 1) >>> 0;
      const UD = BD();
      let xD = 0;
      for (; xD < kD; xD++) {
        const JD = DD.charCodeAt(xD);
        if (JD > 127) break;
        UD[sD + xD] = JD
      }
      if (xD !== kD) {
        0 !== xD && (DD = DD.slice(xD)), sD = FD(sD, kD, kD = xD + 3 * DD.length, 1) >>> 0;
        const JD = BD().subarray(sD + xD, sD + kD);
        xD += CD.encodeInto(DD, JD).written, sD = FD(sD, kD, xD, 1) >>> 0
      }
      return TD = xD, sD
    }

    function nD(DD) {
      const JD = function(DD) {
        return LD[DD]
      }(DD);
      return function(DD) {
        DD < 1028 || (LD[DD] = SD, SD = DD)
      }(DD), JD
    }
    let qD = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qD.decode();
    const ID = 2146435072;
    let cD = 0;
    const CD = new TextEncoder;
    "encodeInto" in CD || (CD.encodeInto = function(DD, JD) {
      const FD = CD.encode(DD);
      return JD.set(FD), {
        read: DD.length,
        written: FD.length
      }
    });
    let ZD, VD, bD, TD = 0;

    function iD(DD, JD) {
      return VD = DD, bD = DD.exports, ZD = JD, hD = null, GD = null, bD.bF3r(), bD
    }

    function mD(DD) {
      if (void 0 !== bD) return bD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JD = pD();
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return iD(new WebAssembly.Instance(DD, JD), DD)
    }
    async function KD(DD) {
      if (void 0 !== bD) return bD;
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
      return iD(FD, kD)
    }

    function ED() {
      bD = void 0, VD = void 0, hD = null, GD = null, LD = new Array(1024).fill(void 0), LD.push(void 0, null, !0, !1), SD = LD.length, zD++, eD = jD((DD => bD.DPv5(DD, 1)))
    }
    var YD = FD(3297),
      MD = FD(9484);
    class ND extends Error {
      stage;
      constructor(DD, JD) {
        super((0, YD.t)(DD, JD), {
          cause: JD
        }), this.name = "BloxdReplayWasmError", this.stage = DD
      }
    }
    let aD = null,
      RD = null,
      HD = Promise.resolve(),
      oD = 0,
      gD = null,
      vD = null;

    function PD() {
      if (vD) return Promise.reject(vD);
      if (RD) return RD;
      const DD = oD,
        JD = HD,
        sD = (async () => {
          let sD;
          await JD, aD ??= (0, YD.v)(new FD.U(FD(66300)), (0, MD.c)("bloxd_wasm_replay", "optional"));
          try {
            sD = await aD
          } catch (UD) {
            throw aD = null, new ND((0, YD.C)(UD), UD)
          }
          if (DD !== oD) throw new ND("instantiate", new Error("unloaded while loading"));
          try {
            await KD({
              module_or_path: sD
            })
          } catch (UD) {
            throw ED(), new ND("instantiate", UD)
          }
          if (DD !== oD) throw ED(), new ND("instantiate", new Error("unloaded while loading"));
          return gD = uD(), kD
        })();
      return RD = sD, HD = sD.catch((() => {})), sD.catch((() => {
        RD === sD && (RD = null)
      })), sD
    }

    function lD() {
      vD || XD()
    }

    function OD() {
      return gD?.buffer.byteLength ?? 0
    }

    function QD(DD) {
      return vD || (vD = new ND("call", DD), XD()), vD
    }

    function XD() {
      oD++, ED(), RD = null, gD = null
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);