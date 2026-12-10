export const id = 86;
export const ids = [86];
export const modules = {
  68247: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bloxd_wasm_recorder_bg.ec6bf6c6b9b6b1566275.wasm"
  },
  68240: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      BloxdRecorderWasmError: () => hs,
      RECORDER_MODULE_ID: () => Ts,
      loadRecorderModule: () => Rs,
      markRecorderTrapped: () => Vs,
      prefetchRecorderModule: () => Ws,
      recorderMemoryBytes: () => ps,
      unloadRecorderModule: () => Ls
    });
    var us = {};
    Gs.r(us), Gs.d(us, {
      Vjs: () => ns,
      Jos: () => es,
      HE: () => cs,
      default: () => Is,
      initSync: () => Os,
      Do: () => Es,
      yKs: () => Ks,
      Tjs: () => bs
    });
    class ns {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Zs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ys.DZfC(ss, 0)
      }
      busy() {
        return 0 !== ys.MsFG(this.__wbg_ptr)
      }
      command(ss, ws) {
        return 0 !== ys.uyTL(this.__wbg_ptr, ss, ws)
      }
      hjs(ss) {
        return ys.dnUK(this.__wbg_ptr, ss) >>> 0
      }
      Hjs() {
        ys.svkn(this.__wbg_ptr)
      }
      Bjs() {
        return ys.Q8bm(this.__wbg_ptr) >>> 0
      }
      ejs() {
        return ys.ULVv(this.__wbg_ptr)
      }
      Rjs() {
        return ys.amir(this.__wbg_ptr) >>> 0
      }
      Wjs() {
        return ys.eUzG(this.__wbg_ptr) >>> 0
      }
      feed(ss) {
        return ys.UEKC(this.__wbg_ptr, ss) >>> 0
      }
      constructor() {
        const ss = ys.wVBk();
        return this.__wbg_ptr = ss, Zs.register(this, this.__wbg_ptr, this), this
      }
      Sjs() {
        return ys.ybz6(this.__wbg_ptr) >>> 0
      }
      Kos() {
        return ys.BfAc(this.__wbg_ptr) >>> 0
      }
      Ijs(ss, ws, Gs) {
        return 0 !== ys.ovV2(this.__wbg_ptr, ss, ws, Gs)
      }
      stage(ss) {
        return ys.u9JG(this.__wbg_ptr, ss) >>> 0
      }
      step() {
        return ys.X0V5(this.__wbg_ptr) >>> 0
      }
    }

    function cs(ss, ws) {
      const Gs = function(ss, ws, Gs) {
          if (void 0 === Gs) {
            const Gs = gs.encode(ss),
              us = ws(Gs.length, 1) >>> 0;
            return qs().subarray(us, us + Gs.length).set(Gs), Fs = Gs.length, us
          }
          let us = ss.length,
            ns = ws(us, 1) >>> 0;
          const cs = qs();
          let Es = 0;
          for (; Es < us; Es++) {
            const ws = ss.charCodeAt(Es);
            if (ws > 127) break;
            cs[ns + Es] = ws
          }
          if (Es !== us) {
            0 !== Es && (ss = ss.slice(Es)), ns = Gs(ns, us, us = Es + 3 * ss.length, 1) >>> 0;
            const ws = qs().subarray(ns + Es, ns + us);
            Es += gs.encodeInto(ss, ws).written, ns = Gs(ns, us, Es, 1) >>> 0
          }
          return Fs = Es, ns
        }(ss, ys.VGz9, ys.eSe1),
        us = Fs,
        ns = ys.SHHT(Gs, us, ws);
      if (ns[1]) throw Ms(ns[0])
    }

    function Es() {
      ys.fTjT()
    }

    function Ks() {
      return ys.EHMu() >>> 0
    }

    function bs() {
      return Ms(ys.xx7K())
    }

    function os() {
      return {
        __proto__: null,
        jwVF: {
          __proto__: null,
          mDbn: function(ss, ws) {
            return Us(Error(Ps(ss, ws)))
          },
          DUcB: function() {
            return Us(ys.memory)
          },
          QAqz: function(ss, ws) {
            throw new Error(Ps(ss, ws))
          },
          WK27: function(ss, ws) {
            console.error(Ps(ss, ws))
          },
          PMN0: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (ns.prototype[Symbol.dispose] = ns.prototype.free);
    const Zs = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => ys?.__wbg_recordermodule_free(ss, 1)));

    function Us(ss) {
      Qs === ks.length && ks.push(ks.length + 1);
      const ws = Qs;
      return Qs = ks[ws], ks[ws] = ss, ws
    }

    function Ps(ss, ws) {
      return function(ss, ws) {
        ms += ws, ms >= Cs && (ls = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ls.decode(), ms = ws);
        return ls.decode(qs().subarray(ss, ss + ws))
      }(ss >>> 0, ws)
    }
    let xs = null;

    function qs() {
      return null !== xs && 0 !== xs.byteLength || (xs = new Uint8Array(ys.memory.buffer)), xs
    }
    let ks = new Array(1024).fill(void 0);
    ks.push(void 0, null, !0, !1);
    let Qs = ks.length;

    function Ms(ss) {
      const ws = function(ss) {
        return ks[ss]
      }(ss);
      return function(ss) {
        ss < 1028 || (ks[ss] = Qs, Qs = ss)
      }(ss), ws
    }
    let ls = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ls.decode();
    const Cs = 2146435072;
    let ms = 0;
    const gs = new TextEncoder;
    "encodeInto" in gs || (gs.encodeInto = function(ss, ws) {
      const Gs = gs.encode(ss);
      return ws.set(Gs), {
        read: ss.length,
        written: Gs.length
      }
    });
    let rs, Ds, ys, Fs = 0;

    function zs(ss, ws) {
      return Ds = ss, ys = ss.exports, rs = ws, xs = null, ys.A2f8(), ys
    }

    function Os(ss) {
      if (void 0 !== ys) return ys;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ws = os();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return zs(new WebAssembly.Instance(ss, ws), ss)
    }
    async function Is(ss) {
      if (void 0 !== ys) return ys;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ws = os();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: Gs,
        module: us
      } = await async function(ss, ws) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, ws)
          } catch (Gs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw Gs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Gs)
          }
          const us = await ss.arrayBuffer();
          return await WebAssembly.instantiate(us, ws)
        } {
          const Gs = await WebAssembly.instantiate(ss, ws);
          return Gs instanceof WebAssembly.Instance ? {
            instance: Gs,
            module: ss
          } : Gs
        }
      }(await ss, ws);
      return zs(Gs, us)
    }

    function es() {
      ys = void 0, Ds = void 0, xs = null, ks = new Array(1024).fill(void 0), ks.push(void 0, null, !0, !1), Qs = ks.length
    }
    var Bs = Gs(3021),
      Hs = Gs(8883);
    const Ts = 2;
    class hs extends Error {
      stage;
      constructor(ss, ws) {
        super((0, Bs.v)(ss, ws), {
          cause: ws
        }), this.name = "BloxdRecorderWasmError", this.stage = ss
      }
    }
    let Ss = null;
    const ts = function(ss) {
      let ws = null,
        Gs = null,
        us = null,
        ns = null;
      const cs = async () => {
        let Gs = null;
        try {
          return Gs = ws ??= (0, Bs.z)(ss.url(), (0, Hs.e)(ss.name, "optional")), await Gs
        } catch (us) {
          throw ws === Gs && (ws = null), ss.error((0, Bs.H)(us), us)
        }
      };
      return {
        load: () => {
          if (ns) return Promise.reject(ns);
          if (Gs) return Gs;
          const ws = (async () => {
            const ws = await cs();
            try {
              await ss.init(ws)
            } catch (Gs) {
              throw ss.error("instantiate", Gs)
            }
            return ss.bindings
          })();
          Gs = ws, us = ws;
          const Es = () => {
            us === ws && (us = null)
          };
          return ws.then(Es, (() => {
            Es(), Gs === ws && (Gs = null)
          })), ws
        },
        prefetch: async () => {
          ns || Gs || await cs()
        },
        markTrapped: ws => (ns ??= ss.error("call", ws), ns),
        unload: () => {
          ns || !ss.reset || us || (ss.reset(), Gs = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Gs.U(Gs(68247)),
      init: async ss => {
        await Is({
          module_or_path: ss
        }), Ss = bs()
      },
      bindings: us,
      error: (ss, ws) => new hs(ss, ws),
      reset: () => {
        es(), Ss = null
      }
    });

    function Rs() {
      return ts.load()
    }

    function Ws() {
      return ts.prefetch()
    }

    function Vs(ss) {
      return ts.markTrapped(ss)
    }

    function Ls() {
      ts.unload()
    }

    function ps() {
      return Ss?.buffer.byteLength ?? 0
    }
  },
  8883: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(3021),
      ns = Gs(6909),
      cs = Gs(6900);

    function Es(ss, ws) {
      const Gs = Object.prototype.hasOwnProperty.call(ns.b, ss) ? ns.b[ss]() : void 0;
      if (void 0 !== Gs) return {
        sha256: Gs,
        onMismatch: () => {
          (0, cs.I)(ss, ws)
        },
        onReloaded: () => {
          (0, cs.I)(ss, "reload")
        }
      };
      throw new us.f(`${ss} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);