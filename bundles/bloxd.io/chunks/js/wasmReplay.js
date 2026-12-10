export const id = 87;
export const ids = [87];
export const modules = {
  68259: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bloxd_wasm_replay_bg.f0d6ec5c72610d3b3372.wasm"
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
  },
  68250: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      BloxdReplayWasmError: () => hs,
      loadReplayModule: () => ps,
      markReplayTrapped: () => as,
      replayMemoryBytes: () => Ys,
      unloadReplayModule: () => vs
    });
    var us = {};
    Gs.r(us), Gs.d(us, {
      Ljs: () => ns,
      Jos: () => Bs,
      HE: () => cs,
      default: () => es,
      initSync: () => Is,
      Do: () => Es,
      yKs: () => Ks,
      pjs: () => bs
    });
    class ns {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Zs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        Fs.a7BB(ss, 0)
      }
      Yjs(ss, ws, Gs, us, ns, cs) {
        Fs.uT7r(this.__wbg_ptr, ss, ws, Gs, us, ns, cs)
      }
      close() {
        Fs.g1fa(this.__wbg_ptr)
      }
      crop(ss, ws) {
        Fs.pFvi(this.__wbg_ptr, ss, ws)
      }
      Njs(ss, ws) {
        Fs.GR8Z(this.__wbg_ptr, ss, ws)
      }
      Ajs() {
        return Fs.YHzl(this.__wbg_ptr) >>> 0
      }
      Xjs() {
        return Fs.DVOx(this.__wbg_ptr) >>> 0
      }
      djs() {
        return Fs.tYmz(this.__wbg_ptr) >>> 0
      }
      ijs() {
        return Fs.zeFx(this.__wbg_ptr) >>> 0
      }
      fjs(ss, ws) {
        Fs.if4j(this.__wbg_ptr, ss, ws)
      }
      constructor() {
        const ss = Fs.MY7h();
        return this.__wbg_ptr = ss, Zs.register(this, this.__wbg_ptr, this), this
      }
      open() {
        Fs.qDYS(this.__wbg_ptr)
      }
      Sjs() {
        return Fs.ejf9(this.__wbg_ptr) >>> 0
      }
      pause() {
        Fs.BVJz(this.__wbg_ptr)
      }
      play() {
        Fs.mnzW(this.__wbg_ptr)
      }
      save() {
        return Fs.r2nn(this.__wbg_ptr) >>> 0
      }
      sbs() {
        Fs.SXMk(this.__wbg_ptr)
      }
      seek(ss, ws) {
        Fs.QAYH(this.__wbg_ptr, ss, ws)
      }
      Gbs(ss) {
        Fs.h76y(this.__wbg_ptr, ss)
      }
      ajs(ss, ws) {
        const Gs = function(ss, ws) {
            const Gs = ws(8 * ss.length, 8) >>> 0;
            return function() {
              null !== Ps && 0 !== Ps.byteLength || (Ps = new Float64Array(Fs.memory.buffer));
              return Ps
            }().set(ss, Gs / 8), zs = ss.length, Gs
          }(ws, Fs.qG8C),
          us = zs;
        Fs.SSeC(this.__wbg_ptr, ss, Gs, us)
      }
      vjs(ss, ws) {
        Fs.a1yj(this.__wbg_ptr, ss, ws)
      }
      wbs(ss) {
        Fs.QRo6(this.__wbg_ptr, ss)
      }
      stage(ss) {
        return Fs.lnRP(this.__wbg_ptr, ss) >>> 0
      }
      step(ss, ws) {
        return Fs.jyHJ(this.__wbg_ptr, ss, ws) >>> 0
      }
    }

    function cs(ss, ws) {
      const Gs = function(ss, ws, Gs) {
          if (void 0 === Gs) {
            const Gs = rs.encode(ss),
              us = ws(Gs.length, 1) >>> 0;
            return ks().subarray(us, us + Gs.length).set(Gs), zs = Gs.length, us
          }
          let us = ss.length,
            ns = ws(us, 1) >>> 0;
          const cs = ks();
          let Es = 0;
          for (; Es < us; Es++) {
            const ws = ss.charCodeAt(Es);
            if (ws > 127) break;
            cs[ns + Es] = ws
          }
          if (Es !== us) {
            0 !== Es && (ss = ss.slice(Es)), ns = Gs(ns, us, us = Es + 3 * ss.length, 1) >>> 0;
            const ws = ks().subarray(ns + Es, ns + us);
            Es += rs.encodeInto(ss, ws).written, ns = Gs(ns, us, Es, 1) >>> 0
          }
          return zs = Es, ns
        }(ss, Fs.qG8C, Fs.NIjR),
        us = zs,
        ns = Fs.C0lG(Gs, us, ws);
      if (ns[1]) throw ls(ns[0])
    }

    function Es() {
      Fs.SC3I()
    }

    function Ks() {
      return Fs.VXWP() >>> 0
    }

    function bs() {
      return ls(Fs.RG1Y())
    }

    function os() {
      return {
        __proto__: null,
        wolD: {
          __proto__: null,
          Ac7T: function(ss, ws) {
            return Us(Error(xs(ss, ws)))
          },
          M0ct: function() {
            return Us(Fs.memory)
          },
          VumM: function(ss, ws) {
            throw new Error(xs(ss, ws))
          },
          c4SC: function(ss, ws) {
            console.error(xs(ss, ws))
          },
          MwDl: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (ns.prototype[Symbol.dispose] = ns.prototype.free);
    const Zs = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => Fs?.__wbg_replaymodule_free(ss, 1)));

    function Us(ss) {
      Ms === Qs.length && Qs.push(Qs.length + 1);
      const ws = Ms;
      return Ms = Qs[ws], Qs[ws] = ss, ws
    }
    let Ps = null;

    function xs(ss, ws) {
      return function(ss, ws) {
        gs += ws, gs >= ms && (Cs = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Cs.decode(), gs = ws);
        return Cs.decode(ks().subarray(ss, ss + ws))
      }(ss >>> 0, ws)
    }
    let qs = null;

    function ks() {
      return null !== qs && 0 !== qs.byteLength || (qs = new Uint8Array(Fs.memory.buffer)), qs
    }
    let Qs = new Array(1024).fill(void 0);
    Qs.push(void 0, null, !0, !1);
    let Ms = Qs.length;

    function ls(ss) {
      const ws = function(ss) {
        return Qs[ss]
      }(ss);
      return function(ss) {
        ss < 1028 || (Qs[ss] = Ms, Ms = ss)
      }(ss), ws
    }
    let Cs = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Cs.decode();
    const ms = 2146435072;
    let gs = 0;
    const rs = new TextEncoder;
    "encodeInto" in rs || (rs.encodeInto = function(ss, ws) {
      const Gs = rs.encode(ss);
      return ws.set(Gs), {
        read: ss.length,
        written: Gs.length
      }
    });
    let Ds, ys, Fs, zs = 0;

    function Os(ss, ws) {
      return ys = ss, Fs = ss.exports, Ds = ws, Ps = null, qs = null, Fs.GaTI(), Fs
    }

    function Is(ss) {
      if (void 0 !== Fs) return Fs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ws = os();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Os(new WebAssembly.Instance(ss, ws), ss)
    }
    async function es(ss) {
      if (void 0 !== Fs) return Fs;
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
      return Os(Gs, us)
    }

    function Bs() {
      Fs = void 0, ys = void 0, Ps = null, qs = null, Qs = new Array(1024).fill(void 0), Qs.push(void 0, null, !0, !1), Ms = Qs.length
    }
    var Hs = Gs(3021),
      Ts = Gs(8883);
    class hs extends Error {
      stage;
      constructor(ss, ws) {
        super((0, Hs.v)(ss, ws), {
          cause: ws
        }), this.name = "BloxdReplayWasmError", this.stage = ss
      }
    }
    let Ss = null,
      ts = null,
      Rs = Promise.resolve(),
      Ws = 0,
      Vs = null,
      Ls = null;

    function ps() {
      if (Ls) return Promise.reject(Ls);
      if (ts) return ts;
      const ss = Ws,
        ws = Rs,
        ns = (async () => {
          let ns;
          await ws, Ss ??= (0, Hs.z)(new Gs.U(Gs(68259)), (0, Ts.e)("bloxd_wasm_replay", "optional"));
          try {
            ns = await Ss
          } catch (cs) {
            throw Ss = null, new hs((0, Hs.H)(cs), cs)
          }
          if (ss !== Ws) throw new hs("instantiate", new Error("unloaded while loading"));
          try {
            await es({
              module_or_path: ns
            })
          } catch (cs) {
            throw Bs(), new hs("instantiate", cs)
          }
          if (ss !== Ws) throw Bs(), new hs("instantiate", new Error("unloaded while loading"));
          return Vs = bs(), us
        })();
      return ts = ns, Rs = ns.catch((() => {})), ns.catch((() => {
        ts === ns && (ts = null)
      })), ns
    }

    function vs() {
      Ls || fs()
    }

    function Ys() {
      return Vs?.buffer.byteLength ?? 0
    }

    function as(ss) {
      return Ls || (Ls = new hs("call", ss), fs()), Ls
    }

    function fs() {
      Ws++, Bs(), ts = null, Vs = null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);