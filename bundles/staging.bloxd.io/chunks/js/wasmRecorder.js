export const id = 85;
export const ids = [85];
export const modules = {
  68055: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/bloxd_wasm_recorder_bg.5d95c4ce8692ae66ea08.wasm"
  },
  68051: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      BloxdRecorderWasmError: () => Ib,
      RECORDER_MODULE_ID: () => jb,
      loadRecorderModule: () => Bb,
      markRecorderTrapped: () => tb,
      prefetchRecorderModule: () => hb,
      recorderMemoryBytes: () => qb,
      unloadRecorderModule: () => Cb
    });
    var Yb = {};
    Qb.r(Yb), Qb.d(Yb, {
      YAb: () => Vb,
      XFb: () => pb,
      US: () => Hb,
      default: () => Kb,
      initSync: () => eb,
      Or: () => Sb,
      Dfb: () => rb,
      Rmb: () => fb
    });
    class Vb {
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ab.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        Pb.V9c9(bb, 0)
      }
      busy() {
        return 0 !== Pb.FBJA(this.__wbg_ptr)
      }
      command(bb, Lb) {
        return 0 !== Pb.BUCm(this.__wbg_ptr, bb, Lb)
      }
      dmb(bb) {
        return Pb.DSCD(this.__wbg_ptr, bb) >>> 0
      }
      vmb() {
        Pb.SesU(this.__wbg_ptr)
      }
      nmb() {
        return Pb.qemx(this.__wbg_ptr) >>> 0
      }
      Zmb() {
        return Pb.kHXU(this.__wbg_ptr)
      }
      LAb() {
        return Pb.J1B7(this.__wbg_ptr) >>> 0
      }
      QAb() {
        return Pb.Hxb1(this.__wbg_ptr) >>> 0
      }
      feed(bb) {
        return Pb.LMP1(this.__wbg_ptr, bb) >>> 0
      }
      constructor() {
        const bb = Pb.ShWK();
        return this.__wbg_ptr = bb, Ab.register(this, this.__wbg_ptr, this), this
      }
      bAb() {
        return Pb.ctOz(this.__wbg_ptr) >>> 0
      }
      GFb() {
        return Pb.I8FU(this.__wbg_ptr) >>> 0
      }
      Umb(bb, Lb, Qb) {
        return 0 !== Pb.OEki(this.__wbg_ptr, bb, Lb, Qb)
      }
      stage(bb) {
        return Pb.UaBv(this.__wbg_ptr, bb) >>> 0
      }
      step() {
        return Pb.eVaG(this.__wbg_ptr) >>> 0
      }
    }

    function Hb(bb, Lb) {
      const Qb = function(bb, Lb, Qb) {
          if (void 0 === Qb) {
            const Qb = sb.encode(bb),
              Yb = Lb(Qb.length, 1) >>> 0;
            return Gb().subarray(Yb, Yb + Qb.length).set(Qb), gb = Qb.length, Yb
          }
          let Yb = bb.length,
            Vb = Lb(Yb, 1) >>> 0;
          const Hb = Gb();
          let Sb = 0;
          for (; Sb < Yb; Sb++) {
            const Lb = bb.charCodeAt(Sb);
            if (Lb > 127) break;
            Hb[Vb + Sb] = Lb
          }
          if (Sb !== Yb) {
            0 !== Sb && (bb = bb.slice(Sb)), Vb = Qb(Vb, Yb, Yb = Sb + 3 * bb.length, 1) >>> 0;
            const Lb = Gb().subarray(Vb + Sb, Vb + Yb);
            Sb += sb.encodeInto(bb, Lb).written, Vb = Qb(Vb, Yb, Sb, 1) >>> 0
          }
          return gb = Sb, Vb
        }(bb, Pb.UeMQ, Pb.aIoz),
        Yb = gb,
        Vb = Pb.VFYI(Qb, Yb, Lb);
      if (Vb[1]) throw ib(Vb[0])
    }

    function Sb() {
      Pb.Me5B()
    }

    function rb() {
      return Pb.oh9z() >>> 0
    }

    function fb() {
      return ib(Pb.DSY1())
    }

    function mb() {
      return {
        __proto__: null,
        gKAI: {
          __proto__: null,
          CvOW: function(bb, Lb) {
            return Fb(Error(wb(bb, Lb)))
          },
          gJZM: function() {
            return Fb(Pb.memory)
          },
          T2VO: function(bb, Lb) {
            throw new Error(wb(bb, Lb))
          },
          Bq1c: function(bb, Lb) {
            console.error(wb(bb, Lb))
          },
          Ak7f: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Vb.prototype[Symbol.dispose] = Vb.prototype.free);
    const Ab = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((bb => Pb?.__wbg_recordermodule_free(bb, 1)));

    function Fb(bb) {
      kb === Tb.length && Tb.push(Tb.length + 1);
      const Lb = kb;
      return kb = Tb[Lb], Tb[Lb] = bb, Lb
    }

    function wb(bb, Lb) {
      return function(bb, Lb) {
        Nb += Lb, Nb >= lb && (ab = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ab.decode(), Nb = Lb);
        return ab.decode(Gb().subarray(bb, bb + Lb))
      }(bb >>> 0, Lb)
    }
    let Xb = null;

    function Gb() {
      return null !== Xb && 0 !== Xb.byteLength || (Xb = new Uint8Array(Pb.memory.buffer)), Xb
    }
    let Tb = new Array(1024).fill(void 0);
    Tb.push(void 0, null, !0, !1);
    let kb = Tb.length;

    function ib(bb) {
      const Lb = function(bb) {
        return Tb[bb]
      }(bb);
      return function(bb) {
        bb < 1028 || (Tb[bb] = kb, kb = bb)
      }(bb), Lb
    }
    let ab = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ab.decode();
    const lb = 2146435072;
    let Nb = 0;
    const sb = new TextEncoder;
    "encodeInto" in sb || (sb.encodeInto = function(bb, Lb) {
      const Qb = sb.encode(bb);
      return Lb.set(Qb), {
        read: bb.length,
        written: Qb.length
      }
    });
    let xb, zb, Pb, gb = 0;

    function Jb(bb, Lb) {
      return zb = bb, Pb = bb.exports, xb = Lb, Xb = null, Pb.pgRg(), Pb
    }

    function eb(bb) {
      if (void 0 !== Pb) return Pb;
      void 0 !== bb && (Object.getPrototypeOf(bb) === Object.prototype ? ({
        module: bb
      } = bb) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Lb = mb();
      bb instanceof WebAssembly.Module || (bb = new WebAssembly.Module(bb));
      return Jb(new WebAssembly.Instance(bb, Lb), bb)
    }
    async function Kb(bb) {
      if (void 0 !== Pb) return Pb;
      void 0 !== bb && (Object.getPrototypeOf(bb) === Object.prototype ? ({
        module_or_path: bb
      } = bb) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Lb = mb();
      ("string" === typeof bb || "function" === typeof Request && bb instanceof Request || "function" === typeof URL && bb instanceof URL) && (bb = fetch(bb));
      const {
        instance: Qb,
        module: Yb
      } = await async function(bb, Lb) {
        if ("function" === typeof Response && bb instanceof Response) {
          if (!bb.ok) throw new Error(`failed to fetch Wasm: ${bb.status} ${bb.statusText} fetching '${bb.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(bb, Lb)
          } catch (Qb) {
            if (! function(bb) {
                switch (bb) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(bb.type) || "application/wasm" === bb.headers.get("Content-Type")) throw Qb;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Qb)
          }
          const Yb = await bb.arrayBuffer();
          return await WebAssembly.instantiate(Yb, Lb)
        } {
          const Qb = await WebAssembly.instantiate(bb, Lb);
          return Qb instanceof WebAssembly.Instance ? {
            instance: Qb,
            module: bb
          } : Qb
        }
      }(await bb, Lb);
      return Jb(Qb, Yb)
    }

    function pb() {
      Pb = void 0, zb = void 0, Xb = null, Tb = new Array(1024).fill(void 0), Tb.push(void 0, null, !0, !1), kb = Tb.length
    }
    var Mb = Qb(2979),
      ob = Qb(8640);
    const jb = 2;
    class Ib extends Error {
      stage;
      constructor(bb, Lb) {
        super((0, Mb.C)(bb, Lb), {
          cause: Lb
        }), this.name = "BloxdRecorderWasmError", this.stage = bb
      }
    }
    let Eb = null;
    const Ob = function(bb) {
      let Lb = null,
        Qb = null,
        Yb = null,
        Vb = null;
      const Hb = async () => {
        let Qb = null;
        try {
          return Qb = Lb ??= (0, Mb.F)(bb.url(), (0, ob.c)(bb.name, "optional")), await Qb
        } catch (Yb) {
          throw Lb === Qb && (Lb = null), bb.error((0, Mb.J)(Yb), Yb)
        }
      };
      return {
        load: () => {
          if (Vb) return Promise.reject(Vb);
          if (Qb) return Qb;
          const Lb = (async () => {
            const Lb = await Hb();
            try {
              await bb.init(Lb)
            } catch (Qb) {
              throw bb.error("instantiate", Qb)
            }
            return bb.bindings
          })();
          Qb = Lb, Yb = Lb;
          const Sb = () => {
            Yb === Lb && (Yb = null)
          };
          return Lb.then(Sb, (() => {
            Sb(), Qb === Lb && (Qb = null)
          })), Lb
        },
        prefetch: async () => {
          Vb || Qb || await Hb()
        },
        markTrapped: Lb => (Vb ??= bb.error("call", Lb), Vb),
        unload: () => {
          Vb || !bb.reset || Yb || (bb.reset(), Qb = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Qb.U(Qb(68055)),
      init: async bb => {
        await Kb({
          module_or_path: bb
        }), Eb = fb()
      },
      bindings: Yb,
      error: (bb, Lb) => new Ib(bb, Lb),
      reset: () => {
        pb(), Eb = null
      }
    });

    function Bb() {
      return Ob.load()
    }

    function hb() {
      return Ob.prefetch()
    }

    function tb(bb) {
      return Ob.markTrapped(bb)
    }

    function Cb() {
      Ob.unload()
    }

    function qb() {
      return Eb?.buffer.byteLength ?? 0
    }
  },
  8640: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(2979),
      Vb = Qb(6668),
      Hb = Qb(6655);

    function Sb(bb, Lb) {
      const Qb = Object.prototype.hasOwnProperty.call(Vb.c, bb) ? Vb.c[bb]() : void 0;
      if (void 0 !== Qb) return {
        sha256: Qb,
        onMismatch: () => {
          (0, Hb.z)(bb, Lb)
        },
        onReloaded: () => {
          (0, Hb.z)(bb, "reload")
        }
      };
      throw new Yb.i(`${bb} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);