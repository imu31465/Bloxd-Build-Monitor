export const id = 85;
export const ids = [85];
export const modules = {
  67216: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bloxd_wasm_replay_bg.133d2ee002088111c426.wasm"
  },
  8398: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys
    });
    var fs = xs(2827);
    const Bs = {
      bloxd_wasm: () => "ff72ae8fd1cdcbd2caa05730b198e19344a4ac5b403382854b9fcf4f68e261a5",
      bloxd_wasm_client: () => "ac52b13f2fb6055206a9d56eb54952af3041e2805329942c191a711269de27f5",
      bloxd_wasm_workers: () => "1e74df8dea6509313528a81d6a757506c70d0abd45d53797750eb559c31c2803",
      bloxd_wasm_models: () => "1cdcc314fea3b6104c4ef5264af3fc3a21a5b5c5f35cd147873ba1550ed8a3dd",
      bloxd_wasm_webgpu: () => "de9c75def627ed138988b58de7c312b638f1ea6ec4812188e0443c82281165f8",
      bloxd_wasm_webgl: () => "efce9d57f44617c128ac8becc309142e54d9cb2d460af74bc44371480634e96e",
      bloxd_wasm_webgl1: () => "ecc4a601de096b3a038a3f7359292189e4d2ee754515119c1b703456d571f8a5",
      bloxd_wasm_replay: () => "7fc32b1d4c73ae7da459e2229f1d6324be2a87787c1ee91e8c1783a65875d8d1",
      bloxd_wasm_recorder: () => "148bb19f93a5fd912406914ada6a1ef13262e112d5a8df06c9a3162cd58fb532",
      bloxd_wasm_anim: () => "a7b107aaf66717ab626eda1d76675aa23030ddaf6d0a9cde996214acb7f71dfc",
      bloxd_wasm_textures: () => "c4c22644338e6929e5a9205332c582ea6d4cdd87aa0044a1d274a403faf71155",
      bloxd_wasm_shader_pack: () => "70785df9ca362f41f9482f5074b91531bca91fb34bc7bbfed56ae27698a71e76"
    };
    var Gs = xs(6460);

    function Ys(ss) {
      const ds = Object.prototype.hasOwnProperty.call(Bs, ss) ? Bs[ss]() : void 0;
      if (void 0 !== ds) return {
        sha256: ds,
        onMismatch: Gs.w
      };
      throw new fs.h(`${ss} has no release digest, so this build refuses it`)
    }
  },
  67214: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      BloxdReplayWasmError: () => Zs,
      loadReplayModule: () => ms,
      markReplayTrapped: () => ks,
      replayMemoryBytes: () => Qs,
      unloadReplayModule: () => Is
    });
    var fs = {};
    xs.r(fs), xs.d(fs, {
      MXs: () => Bs,
      gEs: () => Us,
      IE: () => Gs,
      default: () => vs,
      initSync: () => Hs,
      QE: () => Ys,
      aYs: () => Xs,
      tXs: () => rs
    });
    class Bs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, qs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        bs.ebni(ss, 0)
      }
      DXs(ss, ds, xs, fs, Bs, Gs) {
        bs.x3RX(this.__wbg_ptr, ss, ds, xs, fs, Bs, Gs)
      }
      close() {
        bs.tj08(this.__wbg_ptr)
      }
      crop(ss, ds) {
        bs.mC8y(this.__wbg_ptr, ss, ds)
      }
      xrs(ss, ds) {
        bs.GN70(this.__wbg_ptr, ss, ds)
      }
      Brs() {
        return bs.N42P(this.__wbg_ptr) >>> 0
      }
      Jrs() {
        return bs.ZSjZ(this.__wbg_ptr) >>> 0
      }
      Grs() {
        return bs.qZeo(this.__wbg_ptr) >>> 0
      }
      Yrs() {
        return bs.go69(this.__wbg_ptr) >>> 0
      }
      jrs(ss, ds) {
        bs.zHQW(this.__wbg_ptr, ss, ds)
      }
      constructor() {
        const ss = bs.PLS3();
        return this.__wbg_ptr = ss, qs.register(this, this.__wbg_ptr, this), this
      }
      open() {
        bs.SbHx(this.__wbg_ptr)
      }
      QXs() {
        return bs.aDGZ(this.__wbg_ptr) >>> 0
      }
      pause() {
        bs.kSc1(this.__wbg_ptr)
      }
      play() {
        bs.nGxO(this.__wbg_ptr)
      }
      save() {
        return bs.l2HR(this.__wbg_ptr) >>> 0
      }
      Xrs() {
        bs.NPDi(this.__wbg_ptr)
      }
      seek(ss, ds) {
        bs.jTE2(this.__wbg_ptr, ss, ds)
      }
      qrs(ss) {
        bs.cLJZ(this.__wbg_ptr, ss)
      }
      srs(ss, ds) {
        const xs = function(ss, ds) {
            const xs = ds(8 * ss.length, 8) >>> 0;
            return function() {
              null !== Ks && 0 !== Ks.byteLength || (Ks = new Float64Array(bs.memory.buffer));
              return Ks
            }().set(ss, xs / 8), Ws = ss.length, xs
          }(ds, bs.XCll),
          fs = Ws;
        bs.xMid(this.__wbg_ptr, ss, xs, fs)
      }
      hXs(ss, ds) {
        bs.NLTo(this.__wbg_ptr, ss, ds)
      }
      Ers(ss) {
        bs.L245(this.__wbg_ptr, ss)
      }
      stage(ss) {
        return bs.BOBZ(this.__wbg_ptr, ss) >>> 0
      }
      step(ss, ds) {
        return bs.zRGC(this.__wbg_ptr, ss, ds) >>> 0
      }
    }

    function Gs(ss, ds) {
      const xs = function(ss, ds, xs) {
          if (void 0 === xs) {
            const xs = es.encode(ss),
              fs = ds(xs.length, 1) >>> 0;
            return Vs().subarray(fs, fs + xs.length).set(xs), Ws = xs.length, fs
          }
          let fs = ss.length,
            Bs = ds(fs, 1) >>> 0;
          const Gs = Vs();
          let Ys = 0;
          for (; Ys < fs; Ys++) {
            const ds = ss.charCodeAt(Ys);
            if (ds > 127) break;
            Gs[Bs + Ys] = ds
          }
          if (Ys !== fs) {
            0 !== Ys && (ss = ss.slice(Ys)), Bs = xs(Bs, fs, fs = Ys + 3 * ss.length, 1) >>> 0;
            const ds = Vs().subarray(Bs + Ys, Bs + fs);
            Ys += es.encodeInto(ss, ds).written, Bs = xs(Bs, fs, Ys, 1) >>> 0
          }
          return Ws = Ys, Bs
        }(ss, bs.XCll, bs.XNyA),
        fs = Ws,
        Bs = bs.fWvE(xs, fs, ds);
      if (Bs[1]) throw Os(Bs[0])
    }

    function Ys() {
      bs.DX0r()
    }

    function Xs() {
      return bs.PEI0() >>> 0
    }

    function rs() {
      return Os(bs.zNU2())
    }

    function Es() {
      return {
        __proto__: null,
        WjZI: {
          __proto__: null,
          L0As: function(ss, ds) {
            return Ns(Error(ws(ss, ds)))
          },
          kqy3: function() {
            return Ns(bs.memory)
          },
          OgmT: function(ss, ds) {
            throw new Error(ws(ss, ds))
          },
          XtpP: function(ss, ds) {
            console.error(ws(ss, ds))
          },
          MwRF: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Bs.prototype[Symbol.dispose] = Bs.prototype.free);
    const qs = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => bs?.__wbg_replaymodule_free(ss, 1)));

    function Ns(ss) {
      is === Fs.length && Fs.push(Fs.length + 1);
      const ds = is;
      return is = Fs[ds], Fs[ds] = ss, ds
    }
    let Ks = null;

    function ws(ss, ds) {
      return function(ss, ds) {
        gs += ds, gs >= us && (ps = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ps.decode(), gs = ds);
        return ps.decode(Vs().subarray(ss, ss + ds))
      }(ss >>> 0, ds)
    }
    let Ls = null;

    function Vs() {
      return null !== Ls && 0 !== Ls.byteLength || (Ls = new Uint8Array(bs.memory.buffer)), Ls
    }
    let Fs = new Array(1024).fill(void 0);
    Fs.push(void 0, null, !0, !1);
    let is = Fs.length;

    function Os(ss) {
      const ds = function(ss) {
        return Fs[ss]
      }(ss);
      return function(ss) {
        ss < 1028 || (Fs[ss] = is, is = ss)
      }(ss), ds
    }
    let ps = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ps.decode();
    const us = 2146435072;
    let gs = 0;
    const es = new TextEncoder;
    "encodeInto" in es || (es.encodeInto = function(ss, ds) {
      const xs = es.encode(ss);
      return ds.set(xs), {
        read: ss.length,
        written: xs.length
      }
    });
    let Rs, Ss, bs, Ws = 0;

    function cs(ss, ds) {
      return Ss = ss, bs = ss.exports, Rs = ds, Ks = null, Ls = null, bs.z1E3(), bs
    }

    function Hs(ss) {
      if (void 0 !== bs) return bs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ds = Es();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return cs(new WebAssembly.Instance(ss, ds), ss)
    }
    async function vs(ss) {
      if (void 0 !== bs) return bs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ds = Es();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: xs,
        module: fs
      } = await async function(ss, ds) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, ds)
          } catch (xs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw xs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", xs)
          }
          const fs = await ss.arrayBuffer();
          return await WebAssembly.instantiate(fs, ds)
        } {
          const xs = await WebAssembly.instantiate(ss, ds);
          return xs instanceof WebAssembly.Instance ? {
            instance: xs,
            module: ss
          } : xs
        }
      }(await ss, ds);
      return cs(xs, fs)
    }

    function Us() {
      bs = void 0, Ss = void 0, Ks = null, Ls = null, Fs = new Array(1024).fill(void 0), Fs.push(void 0, null, !0, !1), is = Fs.length
    }
    var Ts = xs(2827),
      ys = xs(8398);
    class Zs extends Error {
      stage;
      constructor(ss, ds) {
        super((0, Ts.F)(ss, ds), {
          cause: ds
        }), this.name = "BloxdReplayWasmError", this.stage = ss
      }
    }
    let Cs = null,
      As = null,
      zs = Promise.resolve(),
      as = 0,
      ls = null,
      os = null;

    function ms() {
      if (os) return Promise.reject(os);
      if (As) return As;
      const ss = as,
        ds = zs,
        Bs = (async () => {
          let Bs;
          await ds, Cs ??= (0, Ts.J)(new xs.U(xs(67216)), (0, ys.e)("bloxd_wasm_replay"));
          try {
            Bs = await Cs
          } catch (Gs) {
            throw Cs = null, new Zs((0, Ts.N)(Gs), Gs)
          }
          if (ss !== as) throw new Zs("instantiate", new Error("unloaded while loading"));
          try {
            await vs({
              module_or_path: Bs
            })
          } catch (Gs) {
            throw Us(), new Zs("instantiate", Gs)
          }
          if (ss !== as) throw Us(), new Zs("instantiate", new Error("unloaded while loading"));
          return ls = rs(), fs
        })();
      return As = Bs, zs = Bs.catch((() => {})), Bs.catch((() => {
        As === Bs && (As = null)
      })), Bs
    }

    function Is() {
      os || Ps()
    }

    function Qs() {
      return ls?.buffer.byteLength ?? 0
    }

    function ks(ss) {
      return os || (os = new Zs("call", ss), Ps()), os
    }

    function Ps() {
      as++, Us(), As = null, ls = null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);