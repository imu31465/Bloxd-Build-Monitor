export const id = 77;
export const ids = [77];
export const modules = {
  64860: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/bloxd_wasm_recorder_bg.eb10db1d8f3d83705d81.wasm"
  },
  64853: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      BloxdRecorderWasmError: () => et,
      RECORDER_MODULE_ID: () => mt,
      loadRecorderModule: () => xt,
      markRecorderTrapped: () => Zt,
      prefetchRecorderModule: () => ht,
      recorderMemoryBytes: () => ut,
      unloadRecorderModule: () => Pt
    });
    var dt = {};
    bt.r(dt), bt.d(dt, {
      KDt: () => qt,
      tQt: () => Ht,
      AC: () => Kt,
      default: () => Mt,
      initSync: () => St,
      SJ: () => Wt,
      dDt: () => Dt,
      kWt: () => Qt
    });
    class qt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Jt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Nt.xbWo(tt, 0)
      }
      busy() {
        return 0 !== Nt.Fx9I(this.__wbg_ptr)
      }
      command(tt, jt) {
        return 0 !== Nt.gpVd(this.__wbg_ptr, tt, jt)
      }
      fWt(tt) {
        return Nt.OAH8(this.__wbg_ptr, tt) >>> 0
      }
      yWt() {
        Nt.XnGf(this.__wbg_ptr)
      }
      FWt() {
        return Nt.Bx1q(this.__wbg_ptr) >>> 0
      }
      EWt() {
        return Nt.KqFG(this.__wbg_ptr)
      }
      tDt() {
        return Nt.SF4B(this.__wbg_ptr) >>> 0
      }
      jDt() {
        return Nt.zsja(this.__wbg_ptr) >>> 0
      }
      feed(tt) {
        return Nt.vfde(this.__wbg_ptr, tt) >>> 0
      }
      constructor() {
        const tt = Nt.qqyf();
        return this.__wbg_ptr = tt, Jt.register(this, this.__wbg_ptr, this), this
      }
      AWt() {
        return Nt.gDPL(this.__wbg_ptr) >>> 0
      }
      jQt() {
        return Nt.dgSZ(this.__wbg_ptr) >>> 0
      }
      XWt(tt, jt, bt) {
        return 0 !== Nt.ZnOP(this.__wbg_ptr, tt, jt, bt)
      }
      stage(tt) {
        return Nt.SJvB(this.__wbg_ptr, tt) >>> 0
      }
      step() {
        return Nt.kZXE(this.__wbg_ptr) >>> 0
      }
    }

    function Kt(tt, jt) {
      const bt = function(tt, jt, bt) {
          if (void 0 === bt) {
            const bt = lt.encode(tt),
              dt = jt(bt.length, 1) >>> 0;
            return Tt().subarray(dt, dt + bt.length).set(bt), vt = bt.length, dt
          }
          let dt = tt.length,
            qt = jt(dt, 1) >>> 0;
          const Kt = Tt();
          let Wt = 0;
          for (; Wt < dt; Wt++) {
            const jt = tt.charCodeAt(Wt);
            if (jt > 127) break;
            Kt[qt + Wt] = jt
          }
          if (Wt !== dt) {
            0 !== Wt && (tt = tt.slice(Wt)), qt = bt(qt, dt, dt = Wt + 3 * tt.length, 1) >>> 0;
            const jt = Tt().subarray(qt + Wt, qt + dt);
            Wt += lt.encodeInto(tt, jt).written, qt = bt(qt, dt, Wt, 1) >>> 0
          }
          return vt = Wt, qt
        }(tt, Nt.uMSq, Nt.Q90K),
        dt = vt,
        qt = Nt.OGnG(bt, dt, jt);
      if (qt[1]) throw rt(qt[0])
    }

    function Wt() {
      Nt.nl1b()
    }

    function Dt() {
      return Nt.jk4A() >>> 0
    }

    function Qt() {
      return rt(Nt.BdaL())
    }

    function Ct() {
      return {
        __proto__: null,
        sXGT: {
          __proto__: null,
          i9Ct: function(tt, jt) {
            return Vt(Error(pt(tt, jt)))
          },
          JeG7: function() {
            return Vt(Nt.memory)
          },
          D7w7: function(tt, jt) {
            throw new Error(pt(tt, jt))
          },
          yprF: function(tt, jt) {
            console.error(pt(tt, jt))
          },
          TMwP: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (qt.prototype[Symbol.dispose] = qt.prototype.free);
    const Jt = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((tt => Nt?.__wbg_recordermodule_free(tt, 1)));

    function Vt(tt) {
      ot === nt.length && nt.push(nt.length + 1);
      const jt = ot;
      return ot = nt[jt], nt[jt] = tt, jt
    }

    function pt(tt, jt) {
      return function(tt, jt) {
        zt += jt, zt >= Rt && (it = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), it.decode(), zt = jt);
        return it.decode(Tt().subarray(tt, tt + jt))
      }(tt >>> 0, jt)
    }
    let It = null;

    function Tt() {
      return null !== It && 0 !== It.byteLength || (It = new Uint8Array(Nt.memory.buffer)), It
    }
    let nt = new Array(1024).fill(void 0);
    nt.push(void 0, null, !0, !1);
    let ot = nt.length;

    function rt(tt) {
      const jt = function(tt) {
        return nt[tt]
      }(tt);
      return function(tt) {
        tt < 1028 || (nt[tt] = ot, ot = tt)
      }(tt), jt
    }
    let it = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    it.decode();
    const Rt = 2146435072;
    let zt = 0;
    const lt = new TextEncoder;
    "encodeInto" in lt || (lt.encodeInto = function(tt, jt) {
      const bt = lt.encode(tt);
      return jt.set(bt), {
        read: tt.length,
        written: bt.length
      }
    });
    let Bt, Yt, Nt, vt = 0;

    function Ot(tt, jt) {
      return Yt = tt, Nt = tt.exports, Bt = jt, It = null, Nt.yNHS(), Nt
    }

    function St(tt) {
      if (void 0 !== Nt) return Nt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jt = Ct();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return Ot(new WebAssembly.Instance(tt, jt), tt)
    }
    async function Mt(tt) {
      if (void 0 !== Nt) return Nt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jt = Ct();
      ("string" === typeof tt || "function" === typeof Request && tt instanceof Request || "function" === typeof URL && tt instanceof URL) && (tt = fetch(tt));
      const {
        instance: bt,
        module: dt
      } = await async function(tt, jt) {
        if ("function" === typeof Response && tt instanceof Response) {
          if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(tt, jt)
          } catch (bt) {
            if (! function(tt) {
                switch (tt) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(tt.type) || "application/wasm" === tt.headers.get("Content-Type")) throw bt;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", bt)
          }
          const dt = await tt.arrayBuffer();
          return await WebAssembly.instantiate(dt, jt)
        } {
          const bt = await WebAssembly.instantiate(tt, jt);
          return bt instanceof WebAssembly.Instance ? {
            instance: bt,
            module: tt
          } : bt
        }
      }(await tt, jt);
      return Ot(bt, dt)
    }

    function Ht() {
      Nt = void 0, Yt = void 0, It = null, nt = new Array(1024).fill(void 0), nt.push(void 0, null, !0, !1), ot = nt.length
    }
    var ct = bt(2404),
      st = bt(7578);
    const mt = 2;
    class et extends Error {
      stage;
      constructor(tt, jt) {
        super((0, ct.B)(tt, jt), {
          cause: jt
        }), this.name = "BloxdRecorderWasmError", this.stage = tt
      }
    }
    let Ut = null;
    const Gt = function(tt) {
      let jt = null,
        bt = null,
        dt = null,
        qt = null;
      const Kt = async () => {
        let bt = null;
        try {
          return bt = jt ??= (0, ct.F)(tt.url(), (0, st.b)(tt.name)), await bt
        } catch (dt) {
          throw jt === bt && (jt = null), tt.error((0, ct.K)(dt), dt)
        }
      };
      return {
        load: () => {
          if (qt) return Promise.reject(qt);
          if (bt) return bt;
          const jt = (async () => {
            const jt = await Kt();
            try {
              await tt.init(jt)
            } catch (bt) {
              throw tt.error("instantiate", bt)
            }
            return tt.bindings
          })();
          bt = jt, dt = jt;
          const Wt = () => {
            dt === jt && (dt = null)
          };
          return jt.then(Wt, (() => {
            Wt(), bt === jt && (bt = null)
          })), jt
        },
        prefetch: async () => {
          qt || bt || await Kt()
        },
        markTrapped: jt => (qt ??= tt.error("call", jt), qt),
        unload: () => {
          qt || !tt.reset || dt || (tt.reset(), bt = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new bt.U(bt(64860)),
      init: async tt => {
        await Mt({
          module_or_path: tt
        }), Ut = Qt()
      },
      bindings: dt,
      error: (tt, jt) => new et(tt, jt),
      reset: () => {
        Ht(), Ut = null
      }
    });

    function xt() {
      return Gt.load()
    }

    function ht() {
      return Gt.prefetch()
    }

    function Zt(tt) {
      return Gt.markTrapped(tt)
    }

    function Pt() {
      Gt.unload()
    }

    function ut() {
      return Ut?.buffer.byteLength ?? 0
    }
  },
  7578: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(2404);
    const qt = {
      bloxd_wasm: () => "50c7085a2399dca97e37e05c069f99aea0d205a5cceca6908ba771d57b684cd0",
      bloxd_wasm_client: () => "7f9fa7f7318503b0f90e18aba9bc237b2148c6e02a8767a3f372026555d16915",
      bloxd_wasm_workers: () => "5b8ce2faefe4d1651937185e995819aa8fd159a28fc27c6b5156db62a351275b",
      bloxd_wasm_models: () => "8abf2c6aeb2d0a9aaacd1c7a5230ca6e5d1053d2490209aa140f84f841eb6e6d",
      bloxd_wasm_webgpu: () => "995d22dd3af3a8508fe9766eafb529048d340b73d22416112fb8ad68aff198d0",
      bloxd_wasm_webgl: () => "29f96392c66b8acd61d7701a96daa6e26403d380a4f4d666f55ee9e25e8ee301",
      bloxd_wasm_webgl1: () => "91d48e1a6299074394bcb41a399932e56ab19b62a83d2142ddee4aaef6534208",
      bloxd_wasm_replay: () => "cab7a914a58948ac85cf84508104813afa67486331775c97d2e65379d9a4669b",
      bloxd_wasm_recorder: () => "217e4540fa3c9ec64a17b147583aafdb444cd2ebb5b8142ac0011448d2e2960a",
      bloxd_wasm_anim: () => "94666bb0633e6d863f815a7e664f8cbe73980916aa10f88eeef725e4ec6e39c4",
      bloxd_wasm_textures: () => "8f214bd6926344a2a048132f501b86de56a0136bc3cff1fe098114c6d31f5b1e",
      bloxd_wasm_shader_pack: () => "cfea49348eb36e65c5c344edbd940df3dbe50189242f85b89df8fb789fb588e3"
    };
    var Kt = bt(5479);

    function Wt(tt) {
      const jt = Object.prototype.hasOwnProperty.call(qt, tt) ? qt[tt]() : void 0;
      if (void 0 !== jt) return {
        sha256: jt,
        onMismatch: Kt.C
      };
      throw new dt.i(`${tt} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);