export const id = 86;
export const ids = [86];
export const modules = {
  68438: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bloxd_wasm_recorder_bg.2f3666921f5d7064c918.wasm"
  },
  68431: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      BloxdRecorderWasmError: () => ut,
      RECORDER_MODULE_ID: () => Wt,
      loadRecorderModule: () => Ft,
      markRecorderTrapped: () => vt,
      prefetchRecorderModule: () => nt,
      recorderMemoryBytes: () => yt,
      unloadRecorderModule: () => Zt
    });
    var Lt = {};
    ht.r(Lt), ht.d(Lt, {
      Wet: () => Rt,
      pmt: () => Xt,
      ym: () => At,
      default: () => lt,
      initSync: () => jt,
      Nm: () => bt,
      TGt: () => Ut,
      Yet: () => Gt
    });
    class Rt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, kt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Dt.Z2Td(tt, 0)
      }
      busy() {
        return 0 !== Dt.bL4L(this.__wbg_ptr)
      }
      command(tt, pt) {
        return 0 !== Dt.QDys(this.__wbg_ptr, tt, pt)
      }
      Bet(tt) {
        return Dt.ly5A(this.__wbg_ptr, tt) >>> 0
      }
      Qet() {
        Dt.lPeo(this.__wbg_ptr)
      }
      Iet() {
        return Dt.hYTe(this.__wbg_ptr) >>> 0
      }
      oet() {
        return Dt.w0xb(this.__wbg_ptr)
      }
      Cet() {
        return Dt.Biue(this.__wbg_ptr) >>> 0
      }
      Xet() {
        return Dt.lx3v(this.__wbg_ptr) >>> 0
      }
      feed(tt) {
        return Dt.NyMK(this.__wbg_ptr, tt) >>> 0
      }
      constructor() {
        const tt = Dt.H6qZ();
        return this.__wbg_ptr = tt, kt.register(this, this.__wbg_ptr, this), this
      }
      Det() {
        return Dt.hVUm(this.__wbg_ptr) >>> 0
      }
      hmt() {
        return Dt.EMNC(this.__wbg_ptr) >>> 0
      }
      iet(tt, pt, ht) {
        return 0 !== Dt.Zsc7(this.__wbg_ptr, tt, pt, ht)
      }
      stage(tt) {
        return Dt.zC8P(this.__wbg_ptr, tt) >>> 0
      }
      step() {
        return Dt.Mafx(this.__wbg_ptr) >>> 0
      }
    }

    function At(tt, pt) {
      const ht = function(tt, pt, ht) {
          if (void 0 === ht) {
            const ht = Qt.encode(tt),
              Lt = pt(ht.length, 1) >>> 0;
            return rt().subarray(Lt, Lt + ht.length).set(ht), Mt = ht.length, Lt
          }
          let Lt = tt.length,
            Rt = pt(Lt, 1) >>> 0;
          const At = rt();
          let bt = 0;
          for (; bt < Lt; bt++) {
            const pt = tt.charCodeAt(bt);
            if (pt > 127) break;
            At[Rt + bt] = pt
          }
          if (bt !== Lt) {
            0 !== bt && (tt = tt.slice(bt)), Rt = ht(Rt, Lt, Lt = bt + 3 * tt.length, 1) >>> 0;
            const pt = rt().subarray(Rt + bt, Rt + Lt);
            bt += Qt.encodeInto(tt, pt).written, Rt = ht(Rt, Lt, bt, 1) >>> 0
          }
          return Mt = bt, Rt
        }(tt, Dt.tb7i, Dt.hfzC),
        Lt = Mt,
        Rt = Dt.mASG(ht, Lt, pt);
      if (Rt[1]) throw it(Rt[0])
    }

    function bt() {
      Dt.Pl46()
    }

    function Ut() {
      return Dt.QYKR() >>> 0
    }

    function Gt() {
      return it(Dt.LYqU())
    }

    function et() {
      return {
        __proto__: null,
        mX5T: {
          __proto__: null,
          bFco: function(tt, pt) {
            return mt(Error(Tt(tt, pt)))
          },
          q4e1: function() {
            return mt(Dt.memory)
          },
          Q2JD: function(tt, pt) {
            throw new Error(Tt(tt, pt))
          },
          kk9n: function(tt, pt) {
            console.error(Tt(tt, pt))
          },
          eZ3l: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Rt.prototype[Symbol.dispose] = Rt.prototype.free);
    const kt = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((tt => Dt?.__wbg_recordermodule_free(tt, 1)));

    function mt(tt) {
      Kt === ft.length && ft.push(ft.length + 1);
      const pt = Kt;
      return Kt = ft[pt], ft[pt] = tt, pt
    }

    function Tt(tt, pt) {
      return function(tt, pt) {
        It += pt, It >= ot && (qt = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qt.decode(), It = pt);
        return qt.decode(rt().subarray(tt, tt + pt))
      }(tt >>> 0, pt)
    }
    let Ot = null;

    function rt() {
      return null !== Ot && 0 !== Ot.byteLength || (Ot = new Uint8Array(Dt.memory.buffer)), Ot
    }
    let ft = new Array(1024).fill(void 0);
    ft.push(void 0, null, !0, !1);
    let Kt = ft.length;

    function it(tt) {
      const pt = function(tt) {
        return ft[tt]
      }(tt);
      return function(tt) {
        tt < 1028 || (ft[tt] = Kt, Kt = tt)
      }(tt), pt
    }
    let qt = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qt.decode();
    const ot = 2146435072;
    let It = 0;
    const Qt = new TextEncoder;
    "encodeInto" in Qt || (Qt.encodeInto = function(tt, pt) {
      const ht = Qt.encode(tt);
      return pt.set(ht), {
        read: tt.length,
        written: ht.length
      }
    });
    let Yt, Bt, Dt, Mt = 0;

    function Ct(tt, pt) {
      return Bt = tt, Dt = tt.exports, Yt = pt, Ot = null, Dt.cleH(), Dt
    }

    function jt(tt) {
      if (void 0 !== Dt) return Dt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const pt = et();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return Ct(new WebAssembly.Instance(tt, pt), tt)
    }
    async function lt(tt) {
      if (void 0 !== Dt) return Dt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const pt = et();
      ("string" === typeof tt || "function" === typeof Request && tt instanceof Request || "function" === typeof URL && tt instanceof URL) && (tt = fetch(tt));
      const {
        instance: ht,
        module: Lt
      } = await async function(tt, pt) {
        if ("function" === typeof Response && tt instanceof Response) {
          if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(tt, pt)
          } catch (ht) {
            if (! function(tt) {
                switch (tt) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(tt.type) || "application/wasm" === tt.headers.get("Content-Type")) throw ht;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", ht)
          }
          const Lt = await tt.arrayBuffer();
          return await WebAssembly.instantiate(Lt, pt)
        } {
          const ht = await WebAssembly.instantiate(tt, pt);
          return ht instanceof WebAssembly.Instance ? {
            instance: ht,
            module: tt
          } : ht
        }
      }(await tt, pt);
      return Ct(ht, Lt)
    }

    function Xt() {
      Dt = void 0, Bt = void 0, Ot = null, ft = new Array(1024).fill(void 0), ft.push(void 0, null, !0, !1), Kt = ft.length
    }
    var st = ht(3050),
      dt = ht(8997);
    const Wt = 2;
    class ut extends Error {
      stage;
      constructor(tt, pt) {
        super((0, st.F)(tt, pt), {
          cause: pt
        }), this.name = "BloxdRecorderWasmError", this.stage = tt
      }
    }
    let Pt = null;
    const gt = function(tt) {
      let pt = null,
        ht = null,
        Lt = null,
        Rt = null;
      const At = async () => {
        let ht = null;
        try {
          return ht = pt ??= (0, st.H)(tt.url(), (0, dt.c)(tt.name, "optional")), await ht
        } catch (Lt) {
          throw pt === ht && (pt = null), tt.error((0, st.L)(Lt), Lt)
        }
      };
      return {
        load: () => {
          if (Rt) return Promise.reject(Rt);
          if (ht) return ht;
          const pt = (async () => {
            const pt = await At();
            try {
              await tt.init(pt)
            } catch (ht) {
              throw tt.error("instantiate", ht)
            }
            return tt.bindings
          })();
          ht = pt, Lt = pt;
          const bt = () => {
            Lt === pt && (Lt = null)
          };
          return pt.then(bt, (() => {
            bt(), ht === pt && (ht = null)
          })), pt
        },
        prefetch: async () => {
          Rt || ht || await At()
        },
        markTrapped: pt => (Rt ??= tt.error("call", pt), Rt),
        unload: () => {
          Rt || !tt.reset || Lt || (tt.reset(), ht = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new ht.U(ht(68438)),
      init: async tt => {
        await lt({
          module_or_path: tt
        }), Pt = Gt()
      },
      bindings: Lt,
      error: (tt, pt) => new ut(tt, pt),
      reset: () => {
        Xt(), Pt = null
      }
    });

    function Ft() {
      return gt.load()
    }

    function nt() {
      return gt.prefetch()
    }

    function vt(tt) {
      return gt.markTrapped(tt)
    }

    function Zt() {
      gt.unload()
    }

    function yt() {
      return Pt?.buffer.byteLength ?? 0
    }
  },
  8997: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(3050),
      Rt = ht(6987),
      At = ht(6975);

    function bt(tt, pt) {
      const ht = Object.prototype.hasOwnProperty.call(Rt.d, tt) ? Rt.d[tt]() : void 0;
      if (void 0 !== ht) return {
        sha256: ht,
        onMismatch: () => {
          (0, At.y)(tt, pt)
        },
        onReloaded: () => {
          (0, At.y)(tt, "reload")
        }
      };
      throw new Lt.l(`${tt} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);