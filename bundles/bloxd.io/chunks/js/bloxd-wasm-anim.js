export const id = 5;
export const ids = [5];
export const modules = {
  46591: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bloxd_wasm_anim_bg.e3c266e11966cb03bc90.wasm"
  },
  46588: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      BloxdAnimWasmError: () => DN,
      compileAnimationPackInWasm: () => SN
    });
    var tN = {};

    function ON(NN, nN, eN, tN, ON, VN) {
      const uN = RN(NN, GN.WbUM),
        KN = sN,
        HN = RN(nN, GN.WbUM),
        FN = sN,
        fN = RN(eN, GN.WbUM),
        rN = sN,
        dN = RN(tN, GN.WbUM),
        BN = sN,
        jN = RN(ON, GN.WbUM),
        TN = sN;
      var XN = hN(VN) ? 0 : function(NN, nN) {
          const eN = nN(1 * NN.length, 1) >>> 0;
          return LN().set(NN, eN / 1), sN = NN.length, eN
        }(VN, GN.WbUM),
        gN = sN;
      const JN = GN.AQkh(uN, KN, HN, FN, fN, rN, dN, BN, jN, TN, XN, gN);
      if (JN[3]) throw YN(JN[2]);
      var iN, wN, ZN = (iN = JN[0], wN = JN[1], iN >>>= 0, LN().subarray(iN / 1, iN / 1 + wN)).slice();
      return GN.AXC8(JN[0], 1 * JN[1], 1), ZN
    }

    function VN(NN, nN) {
      const eN = XN(NN, GN.WbUM, GN.ORZA),
        tN = sN,
        ON = GN.ancs(eN, tN, nN);
      if (ON[1]) throw YN(ON[0])
    }

    function uN() {
      GN.YjRD()
    }

    function KN() {
      return {
        __proto__: null,
        MVoV: {
          __proto__: null,
          Aelc: function(NN, nN) {
            return HN(Error(rN(NN, nN)))
          },
          lKq7: function(NN, nN) {
            const eN = BN(nN),
              tN = "string" === typeof eN ? eN : void 0;
            var ON = hN(tN) ? 0 : XN(tN, GN.WbUM, GN.ORZA),
              VN = sN;
            fN().setInt32(NN + 4, VN, !0), fN().setInt32(NN + 0, ON, !0)
          },
          sZ0T: function(NN, nN) {
            throw new Error(rN(NN, nN))
          },
          saYq: function(NN, nN) {
            console.error(rN(NN, nN))
          },
          P6fn: function(NN) {
            YN(NN)
          }
        }
      }
    }

    function HN(NN) {
      TN === jN.length && jN.push(jN.length + 1);
      const nN = TN;
      return TN = jN[nN], jN[nN] = NN, nN
    }
    eN.r(tN), eN.d(tN, {
      WHN: () => ON,
      MH: () => VN,
      default: () => yN,
      initSync: () => oN,
      OF: () => uN
    });
    let FN = null;

    function fN() {
      return null !== FN && FN.buffer === GN.memory.buffer || (FN = new DataView(GN.memory.buffer)), FN
    }

    function rN(NN, nN) {
      return function(NN, nN) {
        iN += nN, iN >= JN && (gN = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), gN.decode(), iN = nN);
        return gN.decode(LN().subarray(NN, NN + nN))
      }(NN >>> 0, nN)
    }
    let dN = null;

    function LN() {
      return null !== dN && 0 !== dN.byteLength || (dN = new Uint8Array(GN.memory.buffer)), dN
    }

    function BN(NN) {
      return jN[NN]
    }
    let jN = new Array(1024).fill(void 0);
    jN.push(void 0, null, !0, !1);
    let TN = jN.length;

    function hN(NN) {
      return void 0 === NN || null === NN
    }

    function RN(NN, nN) {
      const eN = nN(4 * NN.length, 4) >>> 0,
        tN = fN();
      for (let ON = 0; ON < NN.length; ON++) tN.setUint32(eN + 4 * ON, HN(NN[ON]), !0);
      return sN = NN.length, eN
    }

    function XN(NN, nN, eN) {
      if (void 0 === eN) {
        const eN = wN.encode(NN),
          tN = nN(eN.length, 1) >>> 0;
        return LN().subarray(tN, tN + eN.length).set(eN), sN = eN.length, tN
      }
      let tN = NN.length,
        ON = nN(tN, 1) >>> 0;
      const VN = LN();
      let uN = 0;
      for (; uN < tN; uN++) {
        const nN = NN.charCodeAt(uN);
        if (nN > 127) break;
        VN[ON + uN] = nN
      }
      if (uN !== tN) {
        0 !== uN && (NN = NN.slice(uN)), ON = eN(ON, tN, tN = uN + 3 * NN.length, 1) >>> 0;
        const nN = LN().subarray(ON + uN, ON + tN);
        uN += wN.encodeInto(NN, nN).written, ON = eN(ON, tN, uN, 1) >>> 0
      }
      return sN = uN, ON
    }

    function YN(NN) {
      const nN = BN(NN);
      return function(NN) {
        NN < 1028 || (jN[NN] = TN, TN = NN)
      }(NN), nN
    }
    let gN = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    gN.decode();
    const JN = 2146435072;
    let iN = 0;
    const wN = new TextEncoder;
    "encodeInto" in wN || (wN.encodeInto = function(NN, nN) {
      const eN = wN.encode(NN);
      return nN.set(eN), {
        read: NN.length,
        written: eN.length
      }
    });
    let ZN, bN, GN, sN = 0;

    function cN(NN, nN) {
      return bN = NN, GN = NN.exports, ZN = nN, FN = null, dN = null, GN.cMEl(), GN
    }

    function oN(NN) {
      if (void 0 !== GN) return GN;
      void 0 !== NN && (Object.getPrototypeOf(NN) === Object.prototype ? ({
        module: NN
      } = NN) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const nN = KN();
      NN instanceof WebAssembly.Module || (NN = new WebAssembly.Module(NN));
      return cN(new WebAssembly.Instance(NN, nN), NN)
    }
    async function yN(NN) {
      if (void 0 !== GN) return GN;
      void 0 !== NN && (Object.getPrototypeOf(NN) === Object.prototype ? ({
        module_or_path: NN
      } = NN) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const nN = KN();
      ("string" === typeof NN || "function" === typeof Request && NN instanceof Request || "function" === typeof URL && NN instanceof URL) && (NN = fetch(NN));
      const {
        instance: eN,
        module: tN
      } = await async function(NN, nN) {
        if ("function" === typeof Response && NN instanceof Response) {
          if (!NN.ok) throw new Error(`failed to fetch Wasm: ${NN.status} ${NN.statusText} fetching '${NN.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(NN, nN)
          } catch (eN) {
            if (! function(NN) {
                switch (NN) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(NN.type) || "application/wasm" === NN.headers.get("Content-Type")) throw eN;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", eN)
          }
          const tN = await NN.arrayBuffer();
          return await WebAssembly.instantiate(tN, nN)
        } {
          const eN = await WebAssembly.instantiate(NN, nN);
          return eN instanceof WebAssembly.Instance ? {
            instance: eN,
            module: NN
          } : eN
        }
      }(await NN, nN);
      return cN(eN, tN)
    }
    var CN = eN(3145),
      MN = eN(9102);
    class DN extends Error {
      stage;
      constructor(NN, nN) {
        super((0, CN.H)(NN, nN), {
          cause: nN
        }), this.name = "BloxdAnimWasmError", this.stage = NN
      }
    }
    let pN = null,
      vN = null;

    function IN() {
      if (vN) throw vN
    }
    async function SN(NN, nN, ON) {
      IN();
      const VN = await (pN ??= (async () => {
        let NN;
        try {
          NN = await (0, CN.J)(new eN.U(eN(46591)), (0, MN.c)("bloxd_wasm_anim", "optional"))
        } catch (nN) {
          throw new DN((0, CN.O)(nN), nN)
        }
        try {
          await yN({
            module_or_path: NN
          })
        } catch (nN) {
          throw new DN("instantiate", nN)
        }
        return tN
      })(), pN.catch((() => {
        pN = null
      })), pN);
      IN();
      try {
        return VN.WHN(Object.entries(NN).flat(), [...nN.mobTypes], [...nN.vehicleTypes], [...nN.mobAiStates], [...nN.playerPoses], "builtIns" in ON ? ON.builtIns : void 0)
      } catch (uN) {
        const NN = new DN("call", uN);
        throw uN instanceof WebAssembly.RuntimeError && (vN = NN), NN
      }
    }
  },
  9102: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(3145),
      ON = eN(7037),
      VN = eN(7024);

    function uN(NN, nN) {
      const eN = Object.prototype.hasOwnProperty.call(ON.b, NN) ? ON.b[NN]() : void 0;
      if (void 0 !== eN) return {
        sha256: eN,
        onMismatch: () => {
          (0, VN.z)(NN, nN)
        },
        onReloaded: () => {
          (0, VN.z)(NN, "reload")
        }
      };
      throw new tN.k(`${NN} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);