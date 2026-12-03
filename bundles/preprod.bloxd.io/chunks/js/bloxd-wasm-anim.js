export const id = 5;
export const ids = [5];
export const modules = {
  45497: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bloxd_wasm_anim_bg.47385d790ab0e05089a6.wasm"
  },
  45488: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      BloxdAnimWasmError: () => FI,
      compileAnimationPackInWasm: () => DI
    });
    var WI = {};

    function QI(II, RI, sI, WI, QI, TI) {
      const eI = EI(II, rI.yPdE),
        gI = dI,
        MI = EI(RI, rI.yPdE),
        OI = dI,
        lI = EI(sI, rI.yPdE),
        AI = dI,
        cI = EI(WI, rI.yPdE),
        JI = dI,
        qI = EI(QI, rI.yPdE),
        XI = dI;
      var kI = wI(TI) ? 0 : function(II, RI) {
          const sI = RI(1 * II.length, 1) >>> 0;
          return zI().set(II, sI / 1), dI = II.length, sI
        }(TI, rI.yPdE),
        xI = dI;
      const SI = rI.WiMU(eI, gI, MI, OI, lI, AI, cI, JI, qI, XI, kI, xI);
      if (SI[3]) throw bI(SI[2]);
      var HI, pI, vI = (HI = SI[0], pI = SI[1], HI >>>= 0, zI().subarray(HI / 1, HI / 1 + pI)).slice();
      return rI.QZM6(SI[0], 1 * SI[1], 1), vI
    }

    function TI(II, RI) {
      const sI = kI(II, rI.yPdE, rI.IRwL),
        WI = dI,
        QI = rI.teR6(sI, WI, RI);
      if (QI[1]) throw bI(QI[0])
    }

    function eI() {
      rI.xj3D()
    }

    function gI() {
      return {
        __proto__: null,
        yB9n: {
          __proto__: null,
          JSsW: function(II, RI) {
            return MI(Error(AI(II, RI)))
          },
          v4e8: function(II, RI) {
            const sI = JI(RI),
              WI = "string" === typeof sI ? sI : void 0;
            var QI = wI(WI) ? 0 : kI(WI, rI.yPdE, rI.IRwL),
              TI = dI;
            lI().setInt32(II + 4, TI, !0), lI().setInt32(II + 0, QI, !0)
          },
          hsgP: function(II, RI) {
            throw new Error(AI(II, RI))
          },
          voEW: function(II, RI) {
            console.error(AI(II, RI))
          },
          wEwM: function(II) {
            bI(II)
          }
        }
      }
    }

    function MI(II) {
      XI === qI.length && qI.push(qI.length + 1);
      const RI = XI;
      return XI = qI[RI], qI[RI] = II, RI
    }
    sI.r(WI), sI.d(WI, {
      XMI: () => QI,
      eg: () => TI,
      default: () => ZI,
      initSync: () => nI,
      wg: () => eI
    });
    let OI = null;

    function lI() {
      return null !== OI && OI.buffer === rI.memory.buffer || (OI = new DataView(rI.memory.buffer)), OI
    }

    function AI(II, RI) {
      return function(II, RI) {
        HI += RI, HI >= SI && (xI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), xI.decode(), HI = RI);
        return xI.decode(zI().subarray(II, II + RI))
      }(II >>> 0, RI)
    }
    let cI = null;

    function zI() {
      return null !== cI && 0 !== cI.byteLength || (cI = new Uint8Array(rI.memory.buffer)), cI
    }

    function JI(II) {
      return qI[II]
    }
    let qI = new Array(1024).fill(void 0);
    qI.push(void 0, null, !0, !1);
    let XI = qI.length;

    function wI(II) {
      return void 0 === II || null === II
    }

    function EI(II, RI) {
      const sI = RI(4 * II.length, 4) >>> 0,
        WI = lI();
      for (let QI = 0; QI < II.length; QI++) WI.setUint32(sI + 4 * QI, MI(II[QI]), !0);
      return dI = II.length, sI
    }

    function kI(II, RI, sI) {
      if (void 0 === sI) {
        const sI = pI.encode(II),
          WI = RI(sI.length, 1) >>> 0;
        return zI().subarray(WI, WI + sI.length).set(sI), dI = sI.length, WI
      }
      let WI = II.length,
        QI = RI(WI, 1) >>> 0;
      const TI = zI();
      let eI = 0;
      for (; eI < WI; eI++) {
        const RI = II.charCodeAt(eI);
        if (RI > 127) break;
        TI[QI + eI] = RI
      }
      if (eI !== WI) {
        0 !== eI && (II = II.slice(eI)), QI = sI(QI, WI, WI = eI + 3 * II.length, 1) >>> 0;
        const RI = zI().subarray(QI + eI, QI + WI);
        eI += pI.encodeInto(II, RI).written, QI = sI(QI, WI, eI, 1) >>> 0
      }
      return dI = eI, QI
    }

    function bI(II) {
      const RI = JI(II);
      return function(II) {
        II < 1028 || (qI[II] = XI, XI = II)
      }(II), RI
    }
    let xI = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    xI.decode();
    const SI = 2146435072;
    let HI = 0;
    const pI = new TextEncoder;
    "encodeInto" in pI || (pI.encodeInto = function(II, RI) {
      const sI = pI.encode(II);
      return RI.set(sI), {
        read: II.length,
        written: sI.length
      }
    });
    let vI, KI, rI, dI = 0;

    function jI(II, RI) {
      return KI = II, rI = II.exports, vI = RI, OI = null, cI = null, rI.CLmh(), rI
    }

    function nI(II) {
      if (void 0 !== rI) return rI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const RI = gI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return jI(new WebAssembly.Instance(II, RI), II)
    }
    async function ZI(II) {
      if (void 0 !== rI) return rI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const RI = gI();
      ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
      const {
        instance: sI,
        module: WI
      } = await async function(II, RI) {
        if ("function" === typeof Response && II instanceof Response) {
          if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(II, RI)
          } catch (sI) {
            if (! function(II) {
                switch (II) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(II.type) || "application/wasm" === II.headers.get("Content-Type")) throw sI;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", sI)
          }
          const WI = await II.arrayBuffer();
          return await WebAssembly.instantiate(WI, RI)
        } {
          const sI = await WebAssembly.instantiate(II, RI);
          return sI instanceof WebAssembly.Instance ? {
            instance: sI,
            module: II
          } : sI
        }
      }(await II, RI);
      return jI(sI, WI)
    }
    var LI = sI(2872),
      CI = sI(8390);
    class FI extends Error {
      stage;
      constructor(II, RI) {
        super((0, LI.J)(II, RI), {
          cause: RI
        }), this.name = "BloxdAnimWasmError", this.stage = II
      }
    }
    let iI = null,
      mI = null;

    function VI() {
      if (mI) throw mI
    }
    async function DI(II, RI, QI) {
      VI();
      const TI = await (iI ??= (async () => {
        let II;
        try {
          II = await (0, LI.K)(new sI.U(sI(45497)), (0, CI.e)("bloxd_wasm_anim"))
        } catch (RI) {
          throw new FI((0, LI.P)(RI), RI)
        }
        try {
          await ZI({
            module_or_path: II
          })
        } catch (RI) {
          throw new FI("instantiate", RI)
        }
        return WI
      })(), iI.catch((() => {
        iI = null
      })), iI);
      VI();
      try {
        return TI.XMI(Object.entries(II).flat(), [...RI.mobTypes], [...RI.vehicleTypes], [...RI.mobAiStates], [...RI.playerPoses], "builtIns" in QI ? QI.builtIns : void 0)
      } catch (eI) {
        const II = new FI("call", eI);
        throw eI instanceof WebAssembly.RuntimeError && (mI = II), II
      }
    }
  },
  8390: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(2872);
    const QI = {
      bloxd_wasm: () => "53ff6ddf8d4f1fd885ed231809c65d5162c5e65baef43db083ddd73b4cb1e6c7",
      bloxd_wasm_client: () => "3a30e1a8a74f02add670c17b2225d30218b8e0eb07d63186a8cdc51366f709f0",
      bloxd_wasm_workers: () => "deb9dbbec0647ff45ff5d681a5cecd498943090159658c45b066b9a859b48b26",
      bloxd_wasm_models: () => "e4f9b24e702d7c2c34730afc0deb051b8fe99d83a66e686ef3b0c898c490c3b7",
      bloxd_wasm_webgpu: () => "4c291dfcf5eee5cbcd24ea5132c8387fc45d7154bda1cd84ba129f19a98c600f",
      bloxd_wasm_webgl: () => "8984e01d8a3fa8f845f3dc484e4c7d0a1f77a590970c2ffeb424e28421936b67",
      bloxd_wasm_webgl1: () => "cf751e7df0afb454dd452af5cf357b40ea0319d24e8d4706ecc1b70a02a610d2",
      bloxd_wasm_replay: () => "11795ecc0d397ca689d1854e3c42fb84a78099507d61ae976c69479701f2926c",
      bloxd_wasm_recorder: () => "40275a59022d91c83122c1f33d89090bd4da857f9b1153b27c90386efdf8ff4b",
      bloxd_wasm_anim: () => "363ceafa7edcd2bfdc750699ff9611fcf707369f84f4b44418e29168ce2b668f",
      bloxd_wasm_textures: () => "d9f68c0b2cb74b80e7cdbb522aaf8d6da7866c003666476585d3aa12edbcfe3a",
      bloxd_wasm_shader_pack: () => "9218cc971f7f3d3bce761bdd01ddf825dbf87c1e7ebe383b6d9ceaa99c40d668"
    };
    var TI = sI(6280);

    function eI(II) {
      const RI = Object.prototype.hasOwnProperty.call(QI, II) ? QI[II]() : void 0;
      if (void 0 !== RI) return {
        sha256: RI,
        onMismatch: TI.B
      };
      throw new WI.m(`${II} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);