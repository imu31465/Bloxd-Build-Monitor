export const id = 5;
export const ids = [5];
export const modules = {
  46507: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/bloxd_wasm_anim_bg.7a5dbcd29fce741b1d0e.wasm"
  },
  46499: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      BloxdAnimWasmError: () => ED,
      compileAnimationPackInWasm: () => aD
    });
    var kD = {};

    function sD(DD, JD, FD, kD, sD, UD) {
      const xD = BD(DD, ZD.pNq9),
        dD = VD,
        uD = BD(JD, ZD.pNq9),
        pD = VD,
        zD = BD(FD, ZD.pNq9),
        jD = VD,
        tD = BD(kD, ZD.pNq9),
        yD = VD,
        hD = BD(sD, ZD.pNq9),
        rD = VD;
      var LD = GD(UD) ? 0 : function(DD, JD) {
          const FD = JD(1 * DD.length, 1) >>> 0;
          return eD().set(DD, FD / 1), VD = DD.length, FD
        }(UD, ZD.pNq9),
        fD = VD;
      const nD = ZD.WIEd(xD, dD, uD, pD, zD, jD, tD, yD, hD, rD, LD, fD);
      if (nD[3]) throw SD(nD[2]);
      var qD, ID, cD = (qD = nD[0], ID = nD[1], qD >>>= 0, eD().subarray(qD / 1, qD / 1 + ID)).slice();
      return ZD.oskf(nD[0], 1 * nD[1], 1), cD
    }

    function UD(DD, JD) {
      const FD = LD(DD, ZD.pNq9, ZD.dt68),
        kD = VD,
        sD = ZD.cSr6(FD, kD, JD);
      if (sD[1]) throw SD(sD[0])
    }

    function xD() {
      ZD.TVlL()
    }

    function dD() {
      return {
        __proto__: null,
        vdGi: {
          __proto__: null,
          udHe: function(DD, JD) {
            return uD(Error(jD(DD, JD)))
          },
          GGZV: function(DD, JD) {
            const FD = yD(JD),
              kD = "string" === typeof FD ? FD : void 0;
            var sD = GD(kD) ? 0 : LD(kD, ZD.pNq9, ZD.dt68),
              UD = VD;
            zD().setInt32(DD + 4, UD, !0), zD().setInt32(DD + 0, sD, !0)
          },
          Oklq: function(DD, JD) {
            throw new Error(jD(DD, JD))
          },
          m1Nw: function(DD, JD) {
            console.error(jD(DD, JD))
          },
          cLsF: function(DD) {
            SD(DD)
          }
        }
      }
    }

    function uD(DD) {
      rD === hD.length && hD.push(hD.length + 1);
      const JD = rD;
      return rD = hD[JD], hD[JD] = DD, JD
    }
    FD.r(kD), FD.d(kD, {
      cJD: () => sD,
      ID: () => UD,
      default: () => iD,
      initSync: () => TD,
      HD: () => xD
    });
    let pD = null;

    function zD() {
      return null !== pD && pD.buffer === ZD.memory.buffer || (pD = new DataView(ZD.memory.buffer)), pD
    }

    function jD(DD, JD) {
      return function(DD, JD) {
        qD += JD, qD >= nD && (fD = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), fD.decode(), qD = JD);
        return fD.decode(eD().subarray(DD, DD + JD))
      }(DD >>> 0, JD)
    }
    let tD = null;

    function eD() {
      return null !== tD && 0 !== tD.byteLength || (tD = new Uint8Array(ZD.memory.buffer)), tD
    }

    function yD(DD) {
      return hD[DD]
    }
    let hD = new Array(1024).fill(void 0);
    hD.push(void 0, null, !0, !1);
    let rD = hD.length;

    function GD(DD) {
      return void 0 === DD || null === DD
    }

    function BD(DD, JD) {
      const FD = JD(4 * DD.length, 4) >>> 0,
        kD = zD();
      for (let sD = 0; sD < DD.length; sD++) kD.setUint32(FD + 4 * sD, uD(DD[sD]), !0);
      return VD = DD.length, FD
    }

    function LD(DD, JD, FD) {
      if (void 0 === FD) {
        const FD = ID.encode(DD),
          kD = JD(FD.length, 1) >>> 0;
        return eD().subarray(kD, kD + FD.length).set(FD), VD = FD.length, kD
      }
      let kD = DD.length,
        sD = JD(kD, 1) >>> 0;
      const UD = eD();
      let xD = 0;
      for (; xD < kD; xD++) {
        const JD = DD.charCodeAt(xD);
        if (JD > 127) break;
        UD[sD + xD] = JD
      }
      if (xD !== kD) {
        0 !== xD && (DD = DD.slice(xD)), sD = FD(sD, kD, kD = xD + 3 * DD.length, 1) >>> 0;
        const JD = eD().subarray(sD + xD, sD + kD);
        xD += ID.encodeInto(DD, JD).written, sD = FD(sD, kD, xD, 1) >>> 0
      }
      return VD = xD, sD
    }

    function SD(DD) {
      const JD = yD(DD);
      return function(DD) {
        DD < 1028 || (hD[DD] = rD, rD = DD)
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
      return CD = DD, ZD = DD.exports, cD = JD, pD = null, tD = null, ZD.on0y(), ZD
    }

    function TD(DD) {
      if (void 0 !== ZD) return ZD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JD = dD();
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return bD(new WebAssembly.Instance(DD, JD), DD)
    }
    async function iD(DD) {
      if (void 0 !== ZD) return ZD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module_or_path: DD
      } = DD) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const JD = dD();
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
    var mD = FD(3297),
      KD = FD(9484);
    class ED extends Error {
      stage;
      constructor(DD, JD) {
        super((0, mD.t)(DD, JD), {
          cause: JD
        }), this.name = "BloxdAnimWasmError", this.stage = DD
      }
    }
    let YD = null,
      MD = null;

    function ND() {
      if (MD) throw MD
    }
    async function aD(DD, JD, sD) {
      ND();
      const UD = await (YD ??= (async () => {
        let DD;
        try {
          DD = await (0, mD.v)(new FD.U(FD(46507)), (0, KD.c)("bloxd_wasm_anim", "optional"))
        } catch (JD) {
          throw new ED((0, mD.C)(JD), JD)
        }
        try {
          await iD({
            module_or_path: DD
          })
        } catch (JD) {
          throw new ED("instantiate", JD)
        }
        return kD
      })(), YD.catch((() => {
        YD = null
      })), YD);
      ND();
      try {
        return UD.cJD(Object.entries(DD).flat(), [...JD.mobTypes], [...JD.vehicleTypes], [...JD.mobAiStates], [...JD.playerPoses], "builtIns" in sD ? sD.builtIns : void 0)
      } catch (xD) {
        const DD = new ED("call", xD);
        throw xD instanceof WebAssembly.RuntimeError && (MD = DD), DD
      }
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