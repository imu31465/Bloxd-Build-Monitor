export const id = 81;
export const ids = [81];
export const modules = {
  66030: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bloxd_wasm_recorder_bg.6b54e12b4c8d2db21ce7.wasm"
  },
  66027: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      BloxdRecorderWasmError: () => le,
      RECORDER_MODULE_ID: () => Xe,
      loadRecorderModule: () => ye,
      markRecorderTrapped: () => Ce,
      prefetchRecorderModule: () => Le,
      recorderMemoryBytes: () => Ye,
      unloadRecorderModule: () => We
    });
    var Be = {};
    Pe.r(Be), Pe.d(Be, {
      eFe: () => fe,
      gge: () => oe,
      OF: () => Ee,
      default: () => ae,
      initSync: () => Ae,
      eg: () => Ne,
      xNe: () => Qe,
      cQe: () => Fe
    });
    class fe {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ue.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        be.XwBy(ee, 0)
      }
      busy() {
        return 0 !== be.GU23(this.__wbg_ptr)
      }
      command(ee, Me) {
        return 0 !== be.eEok(this.__wbg_ptr, ee, Me)
      }
      jQe(ee) {
        return be.Ou4j(this.__wbg_ptr, ee) >>> 0
      }
      pQe() {
        be.IWYQ(this.__wbg_ptr)
      }
      zQe() {
        return be.IVJ6(this.__wbg_ptr) >>> 0
      }
      qQe() {
        return be.dwtX(this.__wbg_ptr)
      }
      hQe() {
        return be.ZmPE(this.__wbg_ptr) >>> 0
      }
      tQe() {
        return be.HVl5(this.__wbg_ptr) >>> 0
      }
      feed(ee) {
        return be.zgvS(this.__wbg_ptr, ee) >>> 0
      }
      constructor() {
        const ee = be.S6Ay();
        return this.__wbg_ptr = ee, Ue.register(this, this.__wbg_ptr, this), this
      }
      sQe() {
        return be.SBSi(this.__wbg_ptr) >>> 0
      }
      Uge() {
        return be.y4Un(this.__wbg_ptr) >>> 0
      }
      HQe(ee, Me, Pe) {
        return 0 !== be.zQTz(this.__wbg_ptr, ee, Me, Pe)
      }
      stage(ee) {
        return be.J9c3(this.__wbg_ptr, ee) >>> 0
      }
      step() {
        return be.hm3f(this.__wbg_ptr) >>> 0
      }
    }

    function Ee(ee, Me) {
      const Pe = function(ee, Me, Pe) {
          if (void 0 === Pe) {
            const Pe = re.encode(ee),
              Be = Me(Pe.length, 1) >>> 0;
            return de().subarray(Be, Be + Pe.length).set(Pe), ve = Pe.length, Be
          }
          let Be = ee.length,
            fe = Me(Be, 1) >>> 0;
          const Ee = de();
          let Ne = 0;
          for (; Ne < Be; Ne++) {
            const Me = ee.charCodeAt(Ne);
            if (Me > 127) break;
            Ee[fe + Ne] = Me
          }
          if (Ne !== Be) {
            0 !== Ne && (ee = ee.slice(Ne)), fe = Pe(fe, Be, Be = Ne + 3 * ee.length, 1) >>> 0;
            const Me = de().subarray(fe + Ne, fe + Be);
            Ne += re.encodeInto(ee, Me).written, fe = Pe(fe, Be, Ne, 1) >>> 0
          }
          return ve = Ne, fe
        }(ee, be.T2ge, be.bvcF),
        Be = ve,
        fe = be.uMRF(Pe, Be, Me);
      if (fe[1]) throw Re(fe[0])
    }

    function Ne() {
      be.LORG()
    }

    function Qe() {
      return be.c5vM() >>> 0
    }

    function Fe() {
      return Re(be.mVdI())
    }

    function ge() {
      return {
        __proto__: null,
        kOl8: {
          __proto__: null,
          gJPK: function(ee, Me) {
            return Ke(Error(ke(ee, Me)))
          },
          NlQF: function() {
            return Ke(be.memory)
          },
          xfL0: function(ee, Me) {
            throw new Error(ke(ee, Me))
          },
          GVuO: function(ee, Me) {
            console.error(ke(ee, Me))
          },
          Chje: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (fe.prototype[Symbol.dispose] = fe.prototype.free);
    const Ue = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ee => be?.__wbg_recordermodule_free(ee, 1)));

    function Ke(ee) {
      Oe === me.length && me.push(me.length + 1);
      const Me = Oe;
      return Oe = me[Me], me[Me] = ee, Me
    }

    function ke(ee, Me) {
      return function(ee, Me) {
        Se += Me, Se >= Ze && (ue = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ue.decode(), Se = Me);
        return ue.decode(de().subarray(ee, ee + Me))
      }(ee >>> 0, Me)
    }
    let ie = null;

    function de() {
      return null !== ie && 0 !== ie.byteLength || (ie = new Uint8Array(be.memory.buffer)), ie
    }
    let me = new Array(1024).fill(void 0);
    me.push(void 0, null, !0, !1);
    let Oe = me.length;

    function Re(ee) {
      const Me = function(ee) {
        return me[ee]
      }(ee);
      return function(ee) {
        ee < 1028 || (me[ee] = Oe, Oe = ee)
      }(ee), Me
    }
    let ue = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ue.decode();
    const Ze = 2146435072;
    let Se = 0;
    const re = new TextEncoder;
    "encodeInto" in re || (re.encodeInto = function(ee, Me) {
      const Pe = re.encode(ee);
      return Me.set(Pe), {
        read: ee.length,
        written: Pe.length
      }
    });
    let Ie, De, be, ve = 0;

    function ne(ee, Me) {
      return De = ee, be = ee.exports, Ie = Me, ie = null, be.XW6X(), be
    }

    function Ae(ee) {
      if (void 0 !== be) return be;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Me = ge();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return ne(new WebAssembly.Instance(ee, Me), ee)
    }
    async function ae(ee) {
      if (void 0 !== be) return be;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Me = ge();
      ("string" === typeof ee || "function" === typeof Request && ee instanceof Request || "function" === typeof URL && ee instanceof URL) && (ee = fetch(ee));
      const {
        instance: Pe,
        module: Be
      } = await async function(ee, Me) {
        if ("function" === typeof Response && ee instanceof Response) {
          if (!ee.ok) throw new Error(`failed to fetch Wasm: ${ee.status} ${ee.statusText} fetching '${ee.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ee, Me)
          } catch (Pe) {
            if (! function(ee) {
                switch (ee) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ee.type) || "application/wasm" === ee.headers.get("Content-Type")) throw Pe;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Pe)
          }
          const Be = await ee.arrayBuffer();
          return await WebAssembly.instantiate(Be, Me)
        } {
          const Pe = await WebAssembly.instantiate(ee, Me);
          return Pe instanceof WebAssembly.Instance ? {
            instance: Pe,
            module: ee
          } : Pe
        }
      }(await ee, Me);
      return ne(Pe, Be)
    }

    function oe() {
      be = void 0, De = void 0, ie = null, me = new Array(1024).fill(void 0), me.push(void 0, null, !0, !1), Oe = me.length
    }
    var we = Pe(2614),
      Je = Pe(7834);
    const Xe = 2;
    class le extends Error {
      stage;
      constructor(ee, Me) {
        super((0, we.A)(ee, Me), {
          cause: Me
        }), this.name = "BloxdRecorderWasmError", this.stage = ee
      }
    }
    let Ge = null;
    const Ve = function(ee) {
      let Me = null,
        Pe = null,
        Be = null,
        fe = null;
      const Ee = async () => {
        let Pe = null;
        try {
          return Pe = Me ??= (0, we.B)(ee.url(), (0, Je.d)(ee.name)), await Pe
        } catch (Be) {
          throw Me === Pe && (Me = null), ee.error((0, we.F)(Be), Be)
        }
      };
      return {
        load: () => {
          if (fe) return Promise.reject(fe);
          if (Pe) return Pe;
          const Me = (async () => {
            const Me = await Ee();
            try {
              await ee.init(Me)
            } catch (Pe) {
              throw ee.error("instantiate", Pe)
            }
            return ee.bindings
          })();
          Pe = Me, Be = Me;
          const Ne = () => {
            Be === Me && (Be = null)
          };
          return Me.then(Ne, (() => {
            Ne(), Pe === Me && (Pe = null)
          })), Me
        },
        prefetch: async () => {
          fe || Pe || await Ee()
        },
        markTrapped: Me => (fe ??= ee.error("call", Me), fe),
        unload: () => {
          fe || !ee.reset || Be || (ee.reset(), Pe = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Pe.U(Pe(66030)),
      init: async ee => {
        await ae({
          module_or_path: ee
        }), Ge = Fe()
      },
      bindings: Be,
      error: (ee, Me) => new le(ee, Me),
      reset: () => {
        oe(), Ge = null
      }
    });

    function ye() {
      return Ve.load()
    }

    function Le() {
      return Ve.prefetch()
    }

    function Ce(ee) {
      return Ve.markTrapped(ee)
    }

    function We() {
      Ve.unload()
    }

    function Ye() {
      return Ge?.buffer.byteLength ?? 0
    }
  },
  7834: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(2614);
    const fe = {
      bloxd_wasm: () => "e36da4f347a4cdf15e1c486f9ab0b0ebadf2927405c9dded92b4907ccba3e6a6",
      bloxd_wasm_client: () => "38434259442abca1856e54e5ba703850af961fcbea79500ff1d27fdf980e0733",
      bloxd_wasm_workers: () => "de385409e7598c5b6e2b039afbd364b7f8e2a149b61c141d11e276e239f85976",
      bloxd_wasm_models: () => "d7a51568624918c7303e2cef9c6734251ab4d31a7b3255c2b2fb8dbfa0d2bb03",
      bloxd_wasm_webgpu: () => "297feab5cf8db4f469011614aa036d4d5a7823158900c7b990164a05aa253612",
      bloxd_wasm_webgl: () => "52c5ed60f69b07db1c62ee7762d9ac14af44ab14e0d32e4a9460a0b16fe442ef",
      bloxd_wasm_webgl1: () => "468befb9d242d35a15925884691028de10a920425dad4afdacc73bcb07360d51",
      bloxd_wasm_replay: () => "a9110246bbf3dae3f8a806ddb80a9b9844f794ffcb077f909dee7505c31638d6",
      bloxd_wasm_recorder: () => "43be0e1863799411ced9ca50fb70bdfa3f7583fd2e4700f1efb62ff9c30eb0a5",
      bloxd_wasm_anim: () => "5ec6de570a98327b0f188a447024a3157e6e530bfc1c5f37edc9ccd653162340",
      bloxd_wasm_textures: () => "65080962da6fb7f0d06b27831cebab72658ef72ef25ad40a603eac704691dd6b",
      bloxd_wasm_shader_pack: () => "4ef604d31c8c09b5410d3a27413b8987dd99bf5901b02333ecd90b6120e49adb"
    };
    var Ee = Pe(5785);

    function Ne(ee) {
      const Me = Object.prototype.hasOwnProperty.call(fe, ee) ? fe[ee]() : void 0;
      if (void 0 !== Me) return {
        sha256: Me,
        onMismatch: Ee.A
      };
      throw new Be.h(`${ee} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);