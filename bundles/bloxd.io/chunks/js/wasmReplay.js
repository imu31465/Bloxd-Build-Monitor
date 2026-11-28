export const id = 78;
export const ids = [78];
export const modules = {
  64874: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/bloxd_wasm_replay_bg.97de4b4551fe5c9cdb30.wasm"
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
  },
  64868: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      BloxdReplayWasmError: () => et,
      loadReplayModule: () => ut,
      markReplayTrapped: () => Et,
      replayMemoryBytes: () => Xt,
      unloadReplayModule: () => gt
    });
    var dt = {};
    bt.r(dt), bt.d(dt, {
      DDt: () => qt,
      tQt: () => ct,
      AC: () => Kt,
      default: () => Ht,
      initSync: () => Mt,
      SJ: () => Wt,
      dDt: () => Dt,
      aDt: () => Qt
    });
    class qt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Jt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        vt.rjxN(tt, 0)
      }
      VDt(tt, jt, bt, dt, qt, Kt) {
        vt.Gweq(this.__wbg_ptr, tt, jt, bt, dt, qt, Kt)
      }
      close() {
        vt.fSxT(this.__wbg_ptr)
      }
      crop(tt, jt) {
        vt.KYpz(this.__wbg_ptr, tt, jt)
      }
      nDt(tt, jt) {
        vt.lFqt(this.__wbg_ptr, tt, jt)
      }
      rDt() {
        return vt.L8T8(this.__wbg_ptr) >>> 0
      }
      oDt() {
        return vt.O9FE(this.__wbg_ptr) >>> 0
      }
      iDt() {
        return vt.c7qJ(this.__wbg_ptr) >>> 0
      }
      RDt() {
        return vt.UEXw(this.__wbg_ptr) >>> 0
      }
      IDt(tt, jt) {
        vt.JZG5(this.__wbg_ptr, tt, jt)
      }
      constructor() {
        const tt = vt.s41N();
        return this.__wbg_ptr = tt, Jt.register(this, this.__wbg_ptr, this), this
      }
      open() {
        vt.lp21(this.__wbg_ptr)
      }
      AWt() {
        return vt.wUUI(this.__wbg_ptr) >>> 0
      }
      pause() {
        vt.Djph(this.__wbg_ptr)
      }
      play() {
        vt.CsFP(this.__wbg_ptr)
      }
      save() {
        return vt.O2gm(this.__wbg_ptr) >>> 0
      }
      zDt() {
        vt.SoMW(this.__wbg_ptr)
      }
      seek(tt, jt) {
        vt.bR9m(this.__wbg_ptr, tt, jt)
      }
      BDt(tt) {
        vt.q6ht(this.__wbg_ptr, tt)
      }
      pDt(tt, jt) {
        const bt = function(tt, jt) {
            const bt = jt(8 * tt.length, 8) >>> 0;
            return function() {
              null !== pt && 0 !== pt.byteLength || (pt = new Float64Array(vt.memory.buffer));
              return pt
            }().set(tt, bt / 8), Ot = tt.length, bt
          }(jt, vt.mcof),
          dt = Ot;
        vt.YqgU(this.__wbg_ptr, tt, bt, dt)
      }
      JDt(tt, jt) {
        vt.Jnjl(this.__wbg_ptr, tt, jt)
      }
      lDt(tt) {
        vt.n4DF(this.__wbg_ptr, tt)
      }
      stage(tt) {
        return vt.p4Mf(this.__wbg_ptr, tt) >>> 0
      }
      step(tt, jt) {
        return vt.JCGK(this.__wbg_ptr, tt, jt) >>> 0
      }
    }

    function Kt(tt, jt) {
      const bt = function(tt, jt, bt) {
          if (void 0 === bt) {
            const bt = Bt.encode(tt),
              dt = jt(bt.length, 1) >>> 0;
            return nt().subarray(dt, dt + bt.length).set(bt), Ot = bt.length, dt
          }
          let dt = tt.length,
            qt = jt(dt, 1) >>> 0;
          const Kt = nt();
          let Wt = 0;
          for (; Wt < dt; Wt++) {
            const jt = tt.charCodeAt(Wt);
            if (jt > 127) break;
            Kt[qt + Wt] = jt
          }
          if (Wt !== dt) {
            0 !== Wt && (tt = tt.slice(Wt)), qt = bt(qt, dt, dt = Wt + 3 * tt.length, 1) >>> 0;
            const jt = nt().subarray(qt + Wt, qt + dt);
            Wt += Bt.encodeInto(tt, jt).written, qt = bt(qt, dt, Wt, 1) >>> 0
          }
          return Ot = Wt, qt
        }(tt, vt.mcof, vt.CR8m),
        dt = Ot,
        qt = vt.DsKg(bt, dt, jt);
      if (qt[1]) throw it(qt[0])
    }

    function Wt() {
      vt.gQKn()
    }

    function Dt() {
      return vt.rxCP() >>> 0
    }

    function Qt() {
      return it(vt.fbFO())
    }

    function Ct() {
      return {
        __proto__: null,
        ITIH: {
          __proto__: null,
          gsYm: function(tt, jt) {
            return Vt(Error(It(tt, jt)))
          },
          QuhL: function() {
            return Vt(vt.memory)
          },
          YuPF: function(tt, jt) {
            throw new Error(It(tt, jt))
          },
          k9wk: function(tt, jt) {
            console.error(It(tt, jt))
          },
          QhZd: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (qt.prototype[Symbol.dispose] = qt.prototype.free);
    const Jt = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((tt => vt?.__wbg_replaymodule_free(tt, 1)));

    function Vt(tt) {
      rt === ot.length && ot.push(ot.length + 1);
      const jt = rt;
      return rt = ot[jt], ot[jt] = tt, jt
    }
    let pt = null;

    function It(tt, jt) {
      return function(tt, jt) {
        lt += jt, lt >= zt && (Rt = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Rt.decode(), lt = jt);
        return Rt.decode(nt().subarray(tt, tt + jt))
      }(tt >>> 0, jt)
    }
    let Tt = null;

    function nt() {
      return null !== Tt && 0 !== Tt.byteLength || (Tt = new Uint8Array(vt.memory.buffer)), Tt
    }
    let ot = new Array(1024).fill(void 0);
    ot.push(void 0, null, !0, !1);
    let rt = ot.length;

    function it(tt) {
      const jt = function(tt) {
        return ot[tt]
      }(tt);
      return function(tt) {
        tt < 1028 || (ot[tt] = rt, rt = tt)
      }(tt), jt
    }
    let Rt = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Rt.decode();
    const zt = 2146435072;
    let lt = 0;
    const Bt = new TextEncoder;
    "encodeInto" in Bt || (Bt.encodeInto = function(tt, jt) {
      const bt = Bt.encode(tt);
      return jt.set(bt), {
        read: tt.length,
        written: bt.length
      }
    });
    let Yt, Nt, vt, Ot = 0;

    function St(tt, jt) {
      return Nt = tt, vt = tt.exports, Yt = jt, pt = null, Tt = null, vt.pUCZ(), vt
    }

    function Mt(tt) {
      if (void 0 !== vt) return vt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jt = Ct();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return St(new WebAssembly.Instance(tt, jt), tt)
    }
    async function Ht(tt) {
      if (void 0 !== vt) return vt;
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
      return St(bt, dt)
    }

    function ct() {
      vt = void 0, Nt = void 0, pt = null, Tt = null, ot = new Array(1024).fill(void 0), ot.push(void 0, null, !0, !1), rt = ot.length
    }
    var st = bt(2404),
      mt = bt(7578);
    class et extends Error {
      stage;
      constructor(tt, jt) {
        super((0, st.B)(tt, jt), {
          cause: jt
        }), this.name = "BloxdReplayWasmError", this.stage = tt
      }
    }
    let Ut = null,
      Gt = null,
      xt = Promise.resolve(),
      ht = 0,
      Zt = null,
      Pt = null;

    function ut() {
      if (Pt) return Promise.reject(Pt);
      if (Gt) return Gt;
      const tt = ht,
        jt = xt,
        qt = (async () => {
          let qt;
          await jt, Ut ??= (0, st.F)(new bt.U(bt(64874)), (0, mt.b)("bloxd_wasm_replay"));
          try {
            qt = await Ut
          } catch (Kt) {
            throw Ut = null, new et((0, st.K)(Kt), Kt)
          }
          if (tt !== ht) throw new et("instantiate", new Error("unloaded while loading"));
          try {
            await Ht({
              module_or_path: qt
            })
          } catch (Kt) {
            throw ct(), new et("instantiate", Kt)
          }
          if (tt !== ht) throw ct(), new et("instantiate", new Error("unloaded while loading"));
          return Zt = Qt(), dt
        })();
      return Gt = qt, xt = qt.catch((() => {})), qt.catch((() => {
        Gt === qt && (Gt = null)
      })), qt
    }

    function gt() {
      Pt || Ft()
    }

    function Xt() {
      return Zt?.buffer.byteLength ?? 0
    }

    function Et(tt) {
      return Pt || (Pt = new et("call", tt), Ft()), Pt
    }

    function Ft() {
      ht++, ct(), Gt = null, Zt = null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);