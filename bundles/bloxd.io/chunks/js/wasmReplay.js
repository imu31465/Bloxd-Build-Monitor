export const id = 79;
export const ids = [79];
export const modules = {
  65085: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bloxd_wasm_replay_bg.998c7a7698d02369886f.wasm"
  },
  7854: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(2571);
    const aC = {
      bloxd_wasm: () => "57affc645eb6053e64287e9ca4266565d4c6cab41eda46e2c12704568e4f925f",
      bloxd_wasm_client: () => "63e687a46fcfbebea5ec1a240956dc4beff5b2fa2856b469e8e5f379fd59b927",
      bloxd_wasm_workers: () => "2c28f77a3735be9879fc0b8828b642440da2cfb598522a965aae7537d6592810",
      bloxd_wasm_models: () => "7c5724e7c948fa73d91ccfe6cf1dbbe2febe5c9a9e2975221303ac6ced98f0d2",
      bloxd_wasm_webgpu: () => "9434e63f3e1e1f4481f43f8b131d78a077f9112aa318e0bb8ca2f3fc3559af61",
      bloxd_wasm_webgl: () => "654a653724856e91e1772969e53cf3b9a127767659ed83aaac450586d1e51c8d",
      bloxd_wasm_webgl1: () => "8c67b3cbf53c57cccde40b3879d6ef8661126fb21ad96204ecd6da977263e398",
      bloxd_wasm_replay: () => "fb259fcfcf4d82a96a1f9ae5ed875131c0db07a21a2658895890b1dc84daab3c",
      bloxd_wasm_recorder: () => "3d7629f83c1aee3287684263fcabea5cfff9ee892d97e0fce8d13617935f2b8b",
      bloxd_wasm_anim: () => "18e11094c7065d580b3ba6ef75f50eedad610a419fb1120745625381f2b611c7",
      bloxd_wasm_textures: () => "3aaefb0d8067bbd6895e0bf4a615f554ec8f1484641edc1e013ec6c29b274c75",
      bloxd_wasm_shader_pack: () => "973e5c3dc18716af02b1836f182449240b2dc944b40fa73549b69662760c196e"
    };
    var PC = lC(5801);

    function AC(CC) {
      const DC = Object.prototype.hasOwnProperty.call(aC, CC) ? aC[CC]() : void 0;
      if (void 0 !== DC) return {
        sha256: DC,
        onMismatch: PC.z
      };
      throw new oC.j(`${CC} has no release digest, so this build refuses it`)
    }
  },
  65082: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      BloxdReplayWasmError: () => MC,
      loadReplayModule: () => OC,
      markReplayTrapped: () => WC,
      replayMemoryBytes: () => HC,
      unloadReplayModule: () => VC
    });
    var oC = {};
    lC.r(oC), lC.d(oC, {
      yKC: () => aC,
      eLC: () => UC,
      SL: () => PC,
      default: () => ZC,
      initSync: () => sC,
      ac: () => AC,
      DAC: () => KC,
      iKC: () => LC
    });
    class aC {
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, bC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        jC.QMJY(CC, 0)
      }
      RKC(CC, DC, lC, oC, aC, PC) {
        jC.qpi9(this.__wbg_ptr, CC, DC, lC, oC, aC, PC)
      }
      close() {
        jC.UEJE(this.__wbg_ptr)
      }
      crop(CC, DC) {
        jC.cCMT(this.__wbg_ptr, CC, DC)
      }
      nKC(CC, DC) {
        jC.jJQB(this.__wbg_ptr, CC, DC)
      }
      uKC() {
        return jC.gOva(this.__wbg_ptr) >>> 0
      }
      wKC() {
        return jC.UrGE(this.__wbg_ptr) >>> 0
      }
      jKC() {
        return jC.ooIM(this.__wbg_ptr) >>> 0
      }
      SKC() {
        return jC.SCS9(this.__wbg_ptr) >>> 0
      }
      xKC(CC, DC) {
        jC.xeM6(this.__wbg_ptr, CC, DC)
      }
      constructor() {
        const CC = jC.X5qa();
        return this.__wbg_ptr = CC, bC.register(this, this.__wbg_ptr, this), this
      }
      open() {
        jC.Abo1(this.__wbg_ptr)
      }
      hKC() {
        return jC.XddF(this.__wbg_ptr) >>> 0
      }
      pause() {
        jC.JhiA(this.__wbg_ptr)
      }
      play() {
        jC.VGvl(this.__wbg_ptr)
      }
      save() {
        return jC.OitH(this.__wbg_ptr) >>> 0
      }
      BKC() {
        jC.KOS8(this.__wbg_ptr)
      }
      seek(CC, DC) {
        jC.jnKt(this.__wbg_ptr, CC, DC)
      }
      ZKC(CC) {
        jC.B6YE(this.__wbg_ptr, CC)
      }
      EKC(CC, DC) {
        const lC = function(CC, DC) {
            const lC = DC(8 * CC.length, 8) >>> 0;
            return function() {
              null !== hC && 0 !== hC.byteLength || (hC = new Float64Array(jC.memory.buffer));
              return hC
            }().set(CC, lC / 8), SC = CC.length, lC
          }(DC, jC.pKUP),
          oC = SC;
        jC.n6vC(this.__wbg_ptr, CC, lC, oC)
      }
      XKC(CC, DC) {
        jC.ZL3T(this.__wbg_ptr, CC, DC)
      }
      sKC(CC) {
        jC.R3j9(this.__wbg_ptr, CC)
      }
      stage(CC) {
        return jC.RlQP(this.__wbg_ptr, CC) >>> 0
      }
      step(CC, DC) {
        return jC.qqzu(this.__wbg_ptr, CC, DC) >>> 0
      }
    }

    function PC(CC, DC) {
      const lC = function(CC, DC, lC) {
          if (void 0 === lC) {
            const lC = nC.encode(CC),
              oC = DC(lC.length, 1) >>> 0;
            return rC().subarray(oC, oC + lC.length).set(lC), SC = lC.length, oC
          }
          let oC = CC.length,
            aC = DC(oC, 1) >>> 0;
          const PC = rC();
          let AC = 0;
          for (; AC < oC; AC++) {
            const DC = CC.charCodeAt(AC);
            if (DC > 127) break;
            PC[aC + AC] = DC
          }
          if (AC !== oC) {
            0 !== AC && (CC = CC.slice(AC)), aC = lC(aC, oC, oC = AC + 3 * CC.length, 1) >>> 0;
            const DC = rC().subarray(aC + AC, aC + oC);
            AC += nC.encodeInto(CC, DC).written, aC = lC(aC, oC, AC, 1) >>> 0
          }
          return SC = AC, aC
        }(CC, jC.pKUP, jC.kbWa),
        oC = SC,
        aC = jC.DFLE(lC, oC, DC);
      if (aC[1]) throw XC(aC[0])
    }

    function AC() {
      jC.mOwk()
    }

    function KC() {
      return jC.sfFr() >>> 0
    }

    function LC() {
      return XC(jC.bHOb())
    }

    function vC() {
      return {
        __proto__: null,
        kQgT: {
          __proto__: null,
          StGz: function(CC, DC) {
            return cC(Error(kC(CC, DC)))
          },
          t5mH: function() {
            return cC(jC.memory)
          },
          owvL: function(CC, DC) {
            throw new Error(kC(CC, DC))
          },
          iAH6: function(CC, DC) {
            console.error(kC(CC, DC))
          },
          Fe9I: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (aC.prototype[Symbol.dispose] = aC.prototype.free);
    const bC = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((CC => jC?.__wbg_replaymodule_free(CC, 1)));

    function cC(CC) {
      iC === yC.length && yC.push(yC.length + 1);
      const DC = iC;
      return iC = yC[DC], yC[DC] = CC, DC
    }
    let hC = null;

    function kC(CC, DC) {
      return function(CC, DC) {
        xC += DC, xC >= EC && (RC = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), RC.decode(), xC = DC);
        return RC.decode(rC().subarray(CC, CC + DC))
      }(CC >>> 0, DC)
    }
    let QC = null;

    function rC() {
      return null !== QC && 0 !== QC.byteLength || (QC = new Uint8Array(jC.memory.buffer)), QC
    }
    let yC = new Array(1024).fill(void 0);
    yC.push(void 0, null, !0, !1);
    let iC = yC.length;

    function XC(CC) {
      const DC = function(CC) {
        return yC[CC]
      }(CC);
      return function(CC) {
        CC < 1028 || (yC[CC] = iC, iC = CC)
      }(CC), DC
    }
    let RC = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    RC.decode();
    const EC = 2146435072;
    let xC = 0;
    const nC = new TextEncoder;
    "encodeInto" in nC || (nC.encodeInto = function(CC, DC) {
      const lC = nC.encode(CC);
      return DC.set(lC), {
        read: CC.length,
        written: lC.length
      }
    });
    let wC, uC, jC, SC = 0;

    function BC(CC, DC) {
      return uC = CC, jC = CC.exports, wC = DC, hC = null, QC = null, jC.cmXs(), jC
    }

    function sC(CC) {
      if (void 0 !== jC) return jC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module: CC
      } = CC) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const DC = vC();
      CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
      return BC(new WebAssembly.Instance(CC, DC), CC)
    }
    async function ZC(CC) {
      if (void 0 !== jC) return jC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module_or_path: CC
      } = CC) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const DC = vC();
      ("string" === typeof CC || "function" === typeof Request && CC instanceof Request || "function" === typeof URL && CC instanceof URL) && (CC = fetch(CC));
      const {
        instance: lC,
        module: oC
      } = await async function(CC, DC) {
        if ("function" === typeof Response && CC instanceof Response) {
          if (!CC.ok) throw new Error(`failed to fetch Wasm: ${CC.status} ${CC.statusText} fetching '${CC.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(CC, DC)
          } catch (lC) {
            if (! function(CC) {
                switch (CC) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(CC.type) || "application/wasm" === CC.headers.get("Content-Type")) throw lC;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", lC)
          }
          const oC = await CC.arrayBuffer();
          return await WebAssembly.instantiate(oC, DC)
        } {
          const lC = await WebAssembly.instantiate(CC, DC);
          return lC instanceof WebAssembly.Instance ? {
            instance: lC,
            module: CC
          } : lC
        }
      }(await CC, DC);
      return BC(lC, oC)
    }

    function UC() {
      jC = void 0, uC = void 0, hC = null, QC = null, yC = new Array(1024).fill(void 0), yC.push(void 0, null, !0, !1), iC = yC.length
    }
    var TC = lC(2571),
      dC = lC(7854);
    class MC extends Error {
      stage;
      constructor(CC, DC) {
        super((0, TC.K)(CC, DC), {
          cause: DC
        }), this.name = "BloxdReplayWasmError", this.stage = CC
      }
    }
    let IC = null,
      eC = null,
      qC = Promise.resolve(),
      tC = 0,
      FC = null,
      JC = null;

    function OC() {
      if (JC) return Promise.reject(JC);
      if (eC) return eC;
      const CC = tC,
        DC = qC,
        aC = (async () => {
          let aC;
          await DC, IC ??= (0, TC.O)(new lC.U(lC(65085)), (0, dC.c)("bloxd_wasm_replay"));
          try {
            aC = await IC
          } catch (PC) {
            throw IC = null, new MC((0, TC.U)(PC), PC)
          }
          if (CC !== tC) throw new MC("instantiate", new Error("unloaded while loading"));
          try {
            await ZC({
              module_or_path: aC
            })
          } catch (PC) {
            throw UC(), new MC("instantiate", PC)
          }
          if (CC !== tC) throw UC(), new MC("instantiate", new Error("unloaded while loading"));
          return FC = LC(), oC
        })();
      return eC = aC, qC = aC.catch((() => {})), aC.catch((() => {
        eC === aC && (eC = null)
      })), aC
    }

    function VC() {
      JC || mC()
    }

    function HC() {
      return FC?.buffer.byteLength ?? 0
    }

    function WC(CC) {
      return JC || (JC = new MC("call", CC), mC()), JC
    }

    function mC() {
      tC++, UC(), eC = null, FC = null
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);