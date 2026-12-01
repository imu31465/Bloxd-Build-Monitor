export const id = 82;
export const ids = [82];
export const modules = {
  66039: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bloxd_wasm_replay_bg.5d99712f19ccddda4d5d.wasm"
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
  },
  66032: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      BloxdReplayWasmError: () => le,
      loadReplayModule: () => Ye,
      markReplayTrapped: () => He,
      replayMemoryBytes: () => xe,
      unloadReplayModule: () => Te
    });
    var Be = {};
    Pe.r(Be), Pe.d(Be, {
      MFe: () => fe,
      gge: () => we,
      OF: () => Ee,
      default: () => oe,
      initSync: () => ae,
      eg: () => Ne,
      xNe: () => Qe,
      PFe: () => Fe
    });
    class fe {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ue.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        ve.kNCz(ee, 0)
      }
      fFe(ee, Me, Pe, Be, fe, Ee) {
        ve.GrkK(this.__wbg_ptr, ee, Me, Pe, Be, fe, Ee)
      }
      close() {
        ve.SCv3(this.__wbg_ptr)
      }
      crop(ee, Me) {
        ve.CE19(this.__wbg_ptr, ee, Me)
      }
      QFe(ee, Me) {
        ve.l0pF(this.__wbg_ptr, ee, Me)
      }
      gFe() {
        return ve.oh0F(this.__wbg_ptr) >>> 0
      }
      FFe() {
        return ve.hWVq(this.__wbg_ptr) >>> 0
      }
      UFe() {
        return ve.q7NG(this.__wbg_ptr) >>> 0
      }
      KFe() {
        return ve.RcDM(this.__wbg_ptr) >>> 0
      }
      NFe(ee, Me) {
        ve.VTBk(this.__wbg_ptr, ee, Me)
      }
      constructor() {
        const ee = ve.KL8o();
        return this.__wbg_ptr = ee, Ue.register(this, this.__wbg_ptr, this), this
      }
      open() {
        ve.IpUN(this.__wbg_ptr)
      }
      sQe() {
        return ve.AF2d(this.__wbg_ptr) >>> 0
      }
      pause() {
        ve.W7C5(this.__wbg_ptr)
      }
      play() {
        ve.kHYa(this.__wbg_ptr)
      }
      save() {
        return ve.hYt4(this.__wbg_ptr) >>> 0
      }
      kFe() {
        ve.TLD1(this.__wbg_ptr)
      }
      seek(ee, Me) {
        ve.jXiD(this.__wbg_ptr, ee, Me)
      }
      dFe(ee) {
        ve.PXiE(this.__wbg_ptr, ee)
      }
      EFe(ee, Me) {
        const Pe = function(ee, Me) {
            const Pe = Me(8 * ee.length, 8) >>> 0;
            return function() {
              null !== ke && 0 !== ke.byteLength || (ke = new Float64Array(ve.memory.buffer));
              return ke
            }().set(ee, Pe / 8), ne = ee.length, Pe
          }(Me, ve.KG5M),
          Be = ne;
        ve.mMqb(this.__wbg_ptr, ee, Pe, Be)
      }
      BFe(ee, Me) {
        ve.ty5u(this.__wbg_ptr, ee, Me)
      }
      iFe(ee) {
        ve.XxD1(this.__wbg_ptr, ee)
      }
      stage(ee) {
        return ve.Ntfw(this.__wbg_ptr, ee) >>> 0
      }
      step(ee, Me) {
        return ve.OGH9(this.__wbg_ptr, ee, Me) >>> 0
      }
    }

    function Ee(ee, Me) {
      const Pe = function(ee, Me, Pe) {
          if (void 0 === Pe) {
            const Pe = Ie.encode(ee),
              Be = Me(Pe.length, 1) >>> 0;
            return me().subarray(Be, Be + Pe.length).set(Pe), ne = Pe.length, Be
          }
          let Be = ee.length,
            fe = Me(Be, 1) >>> 0;
          const Ee = me();
          let Ne = 0;
          for (; Ne < Be; Ne++) {
            const Me = ee.charCodeAt(Ne);
            if (Me > 127) break;
            Ee[fe + Ne] = Me
          }
          if (Ne !== Be) {
            0 !== Ne && (ee = ee.slice(Ne)), fe = Pe(fe, Be, Be = Ne + 3 * ee.length, 1) >>> 0;
            const Me = me().subarray(fe + Ne, fe + Be);
            Ne += Ie.encodeInto(ee, Me).written, fe = Pe(fe, Be, Ne, 1) >>> 0
          }
          return ne = Ne, fe
        }(ee, ve.KG5M, ve.diTR),
        Be = ne,
        fe = ve.RwaV(Pe, Be, Me);
      if (fe[1]) throw ue(fe[0])
    }

    function Ne() {
      ve.RcpS()
    }

    function Qe() {
      return ve.KG0c() >>> 0
    }

    function Fe() {
      return ue(ve.xihK())
    }

    function ge() {
      return {
        __proto__: null,
        eBC5: {
          __proto__: null,
          xYmC: function(ee, Me) {
            return Ke(Error(ie(ee, Me)))
          },
          y7xk: function() {
            return Ke(ve.memory)
          },
          HSnY: function(ee, Me) {
            throw new Error(ie(ee, Me))
          },
          tqHJ: function(ee, Me) {
            console.error(ie(ee, Me))
          },
          PHMj: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (fe.prototype[Symbol.dispose] = fe.prototype.free);
    const Ue = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ee => ve?.__wbg_replaymodule_free(ee, 1)));

    function Ke(ee) {
      Re === Oe.length && Oe.push(Oe.length + 1);
      const Me = Re;
      return Re = Oe[Me], Oe[Me] = ee, Me
    }
    let ke = null;

    function ie(ee, Me) {
      return function(ee, Me) {
        re += Me, re >= Se && (Ze = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ze.decode(), re = Me);
        return Ze.decode(me().subarray(ee, ee + Me))
      }(ee >>> 0, Me)
    }
    let de = null;

    function me() {
      return null !== de && 0 !== de.byteLength || (de = new Uint8Array(ve.memory.buffer)), de
    }
    let Oe = new Array(1024).fill(void 0);
    Oe.push(void 0, null, !0, !1);
    let Re = Oe.length;

    function ue(ee) {
      const Me = function(ee) {
        return Oe[ee]
      }(ee);
      return function(ee) {
        ee < 1028 || (Oe[ee] = Re, Re = ee)
      }(ee), Me
    }
    let Ze = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ze.decode();
    const Se = 2146435072;
    let re = 0;
    const Ie = new TextEncoder;
    "encodeInto" in Ie || (Ie.encodeInto = function(ee, Me) {
      const Pe = Ie.encode(ee);
      return Me.set(Pe), {
        read: ee.length,
        written: Pe.length
      }
    });
    let De, be, ve, ne = 0;

    function Ae(ee, Me) {
      return be = ee, ve = ee.exports, De = Me, ke = null, de = null, ve.NKTE(), ve
    }

    function ae(ee) {
      if (void 0 !== ve) return ve;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Me = ge();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return Ae(new WebAssembly.Instance(ee, Me), ee)
    }
    async function oe(ee) {
      if (void 0 !== ve) return ve;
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
      return Ae(Pe, Be)
    }

    function we() {
      ve = void 0, be = void 0, ke = null, de = null, Oe = new Array(1024).fill(void 0), Oe.push(void 0, null, !0, !1), Re = Oe.length
    }
    var Je = Pe(2614),
      Xe = Pe(7834);
    class le extends Error {
      stage;
      constructor(ee, Me) {
        super((0, Je.A)(ee, Me), {
          cause: Me
        }), this.name = "BloxdReplayWasmError", this.stage = ee
      }
    }
    let Ge = null,
      Ve = null,
      ye = Promise.resolve(),
      Le = 0,
      Ce = null,
      We = null;

    function Ye() {
      if (We) return Promise.reject(We);
      if (Ve) return Ve;
      const ee = Le,
        Me = ye,
        fe = (async () => {
          let fe;
          await Me, Ge ??= (0, Je.B)(new Pe.U(Pe(66039)), (0, Xe.d)("bloxd_wasm_replay"));
          try {
            fe = await Ge
          } catch (Ee) {
            throw Ge = null, new le((0, Je.F)(Ee), Ee)
          }
          if (ee !== Le) throw new le("instantiate", new Error("unloaded while loading"));
          try {
            await oe({
              module_or_path: fe
            })
          } catch (Ee) {
            throw we(), new le("instantiate", Ee)
          }
          if (ee !== Le) throw we(), new le("instantiate", new Error("unloaded while loading"));
          return Ce = Fe(), Be
        })();
      return Ve = fe, ye = fe.catch((() => {})), fe.catch((() => {
        Ve === fe && (Ve = null)
      })), fe
    }

    function Te() {
      We || qe()
    }

    function xe() {
      return Ce?.buffer.byteLength ?? 0
    }

    function He(ee) {
      return We || (We = new le("call", ee), qe()), We
    }

    function qe() {
      Le++, we(), Ve = null, Ce = null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);