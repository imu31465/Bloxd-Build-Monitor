export const id = 78;
export const ids = [78];
export const modules = {
  65080: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bloxd_wasm_recorder_bg.bc619bd238d1d6cd39a9.wasm"
  },
  65071: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      BloxdRecorderWasmError: () => MC,
      RECORDER_MODULE_ID: () => dC,
      loadRecorderModule: () => qC,
      markRecorderTrapped: () => FC,
      prefetchRecorderModule: () => tC,
      recorderMemoryBytes: () => OC,
      unloadRecorderModule: () => JC
    });
    var oC = {};
    lC.r(oC), lC.d(oC, {
      rKC: () => aC,
      eLC: () => ZC,
      SL: () => PC,
      default: () => sC,
      initSync: () => BC,
      ac: () => AC,
      DAC: () => KC,
      bKC: () => LC
    });
    class aC {
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, bC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        uC.Fyfx(CC, 0)
      }
      busy() {
        return 0 !== uC.cPAh(this.__wbg_ptr)
      }
      command(CC, DC) {
        return 0 !== uC.ALFa(this.__wbg_ptr, CC, DC)
      }
      cKC(CC) {
        return uC.css0(this.__wbg_ptr, CC) >>> 0
      }
      vKC() {
        uC.F8ue(this.__wbg_ptr)
      }
      LKC() {
        return uC.KpgI(this.__wbg_ptr) >>> 0
      }
      KKC() {
        return uC.HJld(this.__wbg_ptr)
      }
      kKC() {
        return uC.oqcg(this.__wbg_ptr) >>> 0
      }
      QKC() {
        return uC.i22z(this.__wbg_ptr) >>> 0
      }
      feed(CC) {
        return uC.GbaQ(this.__wbg_ptr, CC) >>> 0
      }
      constructor() {
        const CC = uC.yiaL();
        return this.__wbg_ptr = CC, bC.register(this, this.__wbg_ptr, this), this
      }
      hKC() {
        return uC.ixFs(this.__wbg_ptr) >>> 0
      }
      qLC() {
        return uC.wl3L(this.__wbg_ptr) >>> 0
      }
      PKC(CC, DC, lC) {
        return 0 !== uC.ANkQ(this.__wbg_ptr, CC, DC, lC)
      }
      stage(CC) {
        return uC.wOWj(this.__wbg_ptr, CC) >>> 0
      }
      step() {
        return uC.YfQf(this.__wbg_ptr) >>> 0
      }
    }

    function PC(CC, DC) {
      const lC = function(CC, DC, lC) {
          if (void 0 === lC) {
            const lC = xC.encode(CC),
              oC = DC(lC.length, 1) >>> 0;
            return QC().subarray(oC, oC + lC.length).set(lC), jC = lC.length, oC
          }
          let oC = CC.length,
            aC = DC(oC, 1) >>> 0;
          const PC = QC();
          let AC = 0;
          for (; AC < oC; AC++) {
            const DC = CC.charCodeAt(AC);
            if (DC > 127) break;
            PC[aC + AC] = DC
          }
          if (AC !== oC) {
            0 !== AC && (CC = CC.slice(AC)), aC = lC(aC, oC, oC = AC + 3 * CC.length, 1) >>> 0;
            const DC = QC().subarray(aC + AC, aC + oC);
            AC += xC.encodeInto(CC, DC).written, aC = lC(aC, oC, AC, 1) >>> 0
          }
          return jC = AC, aC
        }(CC, uC.sAAr, uC.n90t),
        oC = jC,
        aC = uC.vDiW(lC, oC, DC);
      if (aC[1]) throw iC(aC[0])
    }

    function AC() {
      uC.prVH()
    }

    function KC() {
      return uC.gHd1() >>> 0
    }

    function LC() {
      return iC(uC.N9UT())
    }

    function vC() {
      return {
        __proto__: null,
        T886: {
          __proto__: null,
          QwFX: function(CC, DC) {
            return cC(Error(hC(CC, DC)))
          },
          ZB3t: function() {
            return cC(uC.memory)
          },
          xVoV: function(CC, DC) {
            throw new Error(hC(CC, DC))
          },
          uX3F: function(CC, DC) {
            console.error(hC(CC, DC))
          },
          wpZ0: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (aC.prototype[Symbol.dispose] = aC.prototype.free);
    const bC = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((CC => uC?.__wbg_recordermodule_free(CC, 1)));

    function cC(CC) {
      yC === rC.length && rC.push(rC.length + 1);
      const DC = yC;
      return yC = rC[DC], rC[DC] = CC, DC
    }

    function hC(CC, DC) {
      return function(CC, DC) {
        EC += DC, EC >= RC && (XC = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), XC.decode(), EC = DC);
        return XC.decode(QC().subarray(CC, CC + DC))
      }(CC >>> 0, DC)
    }
    let kC = null;

    function QC() {
      return null !== kC && 0 !== kC.byteLength || (kC = new Uint8Array(uC.memory.buffer)), kC
    }
    let rC = new Array(1024).fill(void 0);
    rC.push(void 0, null, !0, !1);
    let yC = rC.length;

    function iC(CC) {
      const DC = function(CC) {
        return rC[CC]
      }(CC);
      return function(CC) {
        CC < 1028 || (rC[CC] = yC, yC = CC)
      }(CC), DC
    }
    let XC = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    XC.decode();
    const RC = 2146435072;
    let EC = 0;
    const xC = new TextEncoder;
    "encodeInto" in xC || (xC.encodeInto = function(CC, DC) {
      const lC = xC.encode(CC);
      return DC.set(lC), {
        read: CC.length,
        written: lC.length
      }
    });
    let nC, wC, uC, jC = 0;

    function SC(CC, DC) {
      return wC = CC, uC = CC.exports, nC = DC, kC = null, uC.okDF(), uC
    }

    function BC(CC) {
      if (void 0 !== uC) return uC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module: CC
      } = CC) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const DC = vC();
      CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
      return SC(new WebAssembly.Instance(CC, DC), CC)
    }
    async function sC(CC) {
      if (void 0 !== uC) return uC;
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
      return SC(lC, oC)
    }

    function ZC() {
      uC = void 0, wC = void 0, kC = null, rC = new Array(1024).fill(void 0), rC.push(void 0, null, !0, !1), yC = rC.length
    }
    var UC = lC(2571),
      TC = lC(7854);
    const dC = 2;
    class MC extends Error {
      stage;
      constructor(CC, DC) {
        super((0, UC.K)(CC, DC), {
          cause: DC
        }), this.name = "BloxdRecorderWasmError", this.stage = CC
      }
    }
    let IC = null;
    const eC = function(CC) {
      let DC = null,
        lC = null,
        oC = null,
        aC = null;
      const PC = async () => {
        let lC = null;
        try {
          return lC = DC ??= (0, UC.O)(CC.url(), (0, TC.c)(CC.name)), await lC
        } catch (oC) {
          throw DC === lC && (DC = null), CC.error((0, UC.U)(oC), oC)
        }
      };
      return {
        load: () => {
          if (aC) return Promise.reject(aC);
          if (lC) return lC;
          const DC = (async () => {
            const DC = await PC();
            try {
              await CC.init(DC)
            } catch (lC) {
              throw CC.error("instantiate", lC)
            }
            return CC.bindings
          })();
          lC = DC, oC = DC;
          const AC = () => {
            oC === DC && (oC = null)
          };
          return DC.then(AC, (() => {
            AC(), lC === DC && (lC = null)
          })), DC
        },
        prefetch: async () => {
          aC || lC || await PC()
        },
        markTrapped: DC => (aC ??= CC.error("call", DC), aC),
        unload: () => {
          aC || !CC.reset || oC || (CC.reset(), lC = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new lC.U(lC(65080)),
      init: async CC => {
        await sC({
          module_or_path: CC
        }), IC = LC()
      },
      bindings: oC,
      error: (CC, DC) => new MC(CC, DC),
      reset: () => {
        ZC(), IC = null
      }
    });

    function qC() {
      return eC.load()
    }

    function tC() {
      return eC.prefetch()
    }

    function FC(CC) {
      return eC.markTrapped(CC)
    }

    function JC() {
      eC.unload()
    }

    function OC() {
      return IC?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);