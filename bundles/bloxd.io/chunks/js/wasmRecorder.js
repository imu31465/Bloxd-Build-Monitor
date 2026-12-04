export const id = 84;
export const ids = [84];
export const modules = {
  67209: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bloxd_wasm_recorder_bg.79e3b10b5c9154907cac.wasm"
  },
  67207: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      BloxdRecorderWasmError: () => Zs,
      RECORDER_MODULE_ID: () => ys,
      loadRecorderModule: () => zs,
      markRecorderTrapped: () => ls,
      prefetchRecorderModule: () => as,
      recorderMemoryBytes: () => ms,
      unloadRecorderModule: () => os
    });
    var fs = {};
    xs.r(fs), xs.d(fs, {
      nXs: () => Bs,
      gEs: () => vs,
      IE: () => Gs,
      default: () => Hs,
      initSync: () => cs,
      QE: () => Ys,
      aYs: () => Xs,
      mXs: () => rs
    });
    class Bs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, qs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        Ss.cdQe(ss, 0)
      }
      busy() {
        return 0 !== Ss.XHnz(this.__wbg_ptr)
      }
      command(ss, ds) {
        return 0 !== Ss.pg1T(this.__wbg_ptr, ss, ds)
      }
      IXs(ss) {
        return Ss.x15z(this.__wbg_ptr, ss) >>> 0
      }
      oXs() {
        Ss.LgLN(this.__wbg_ptr)
      }
      lXs() {
        return Ss.Oh6T(this.__wbg_ptr) >>> 0
      }
      aXs() {
        return Ss.aUVs(this.__wbg_ptr)
      }
      kXs() {
        return Ss.IlZ5(this.__wbg_ptr) >>> 0
      }
      PXs() {
        return Ss.fCBo(this.__wbg_ptr) >>> 0
      }
      feed(ss) {
        return Ss.OEAA(this.__wbg_ptr, ss) >>> 0
      }
      constructor() {
        const ss = Ss.rYKy();
        return this.__wbg_ptr = ss, qs.register(this, this.__wbg_ptr, this), this
      }
      QXs() {
        return Ss.v19b(this.__wbg_ptr) >>> 0
      }
      eEs() {
        return Ss.ceL9(this.__wbg_ptr) >>> 0
      }
      zXs(ss, ds, xs) {
        return 0 !== Ss.N1id(this.__wbg_ptr, ss, ds, xs)
      }
      stage(ss) {
        return Ss.oAMh(this.__wbg_ptr, ss) >>> 0
      }
      step() {
        return Ss.t9ue(this.__wbg_ptr) >>> 0
      }
    }

    function Gs(ss, ds) {
      const xs = function(ss, ds, xs) {
          if (void 0 === xs) {
            const xs = gs.encode(ss),
              fs = ds(xs.length, 1) >>> 0;
            return Ls().subarray(fs, fs + xs.length).set(xs), bs = xs.length, fs
          }
          let fs = ss.length,
            Bs = ds(fs, 1) >>> 0;
          const Gs = Ls();
          let Ys = 0;
          for (; Ys < fs; Ys++) {
            const ds = ss.charCodeAt(Ys);
            if (ds > 127) break;
            Gs[Bs + Ys] = ds
          }
          if (Ys !== fs) {
            0 !== Ys && (ss = ss.slice(Ys)), Bs = xs(Bs, fs, fs = Ys + 3 * ss.length, 1) >>> 0;
            const ds = Ls().subarray(Bs + Ys, Bs + fs);
            Ys += gs.encodeInto(ss, ds).written, Bs = xs(Bs, fs, Ys, 1) >>> 0
          }
          return bs = Ys, Bs
        }(ss, Ss.D5c2, Ss.NEyB),
        fs = bs,
        Bs = Ss.iUM2(xs, fs, ds);
      if (Bs[1]) throw is(Bs[0])
    }

    function Ys() {
      Ss.knBX()
    }

    function Xs() {
      return Ss.QuMN() >>> 0
    }

    function rs() {
      return is(Ss.XPdh())
    }

    function Es() {
      return {
        __proto__: null,
        Raki: {
          __proto__: null,
          wbj7: function(ss, ds) {
            return Ns(Error(Ks(ss, ds)))
          },
          e9QX: function() {
            return Ns(Ss.memory)
          },
          JUlV: function(ss, ds) {
            throw new Error(Ks(ss, ds))
          },
          OWO3: function(ss, ds) {
            console.error(Ks(ss, ds))
          },
          F8Lt: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Bs.prototype[Symbol.dispose] = Bs.prototype.free);
    const qs = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => Ss?.__wbg_recordermodule_free(ss, 1)));

    function Ns(ss) {
      Fs === Vs.length && Vs.push(Vs.length + 1);
      const ds = Fs;
      return Fs = Vs[ds], Vs[ds] = ss, ds
    }

    function Ks(ss, ds) {
      return function(ss, ds) {
        us += ds, us >= ps && (Os = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Os.decode(), us = ds);
        return Os.decode(Ls().subarray(ss, ss + ds))
      }(ss >>> 0, ds)
    }
    let ws = null;

    function Ls() {
      return null !== ws && 0 !== ws.byteLength || (ws = new Uint8Array(Ss.memory.buffer)), ws
    }
    let Vs = new Array(1024).fill(void 0);
    Vs.push(void 0, null, !0, !1);
    let Fs = Vs.length;

    function is(ss) {
      const ds = function(ss) {
        return Vs[ss]
      }(ss);
      return function(ss) {
        ss < 1028 || (Vs[ss] = Fs, Fs = ss)
      }(ss), ds
    }
    let Os = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Os.decode();
    const ps = 2146435072;
    let us = 0;
    const gs = new TextEncoder;
    "encodeInto" in gs || (gs.encodeInto = function(ss, ds) {
      const xs = gs.encode(ss);
      return ds.set(xs), {
        read: ss.length,
        written: xs.length
      }
    });
    let es, Rs, Ss, bs = 0;

    function Ws(ss, ds) {
      return Rs = ss, Ss = ss.exports, es = ds, ws = null, Ss.dctz(), Ss
    }

    function cs(ss) {
      if (void 0 !== Ss) return Ss;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ds = Es();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Ws(new WebAssembly.Instance(ss, ds), ss)
    }
    async function Hs(ss) {
      if (void 0 !== Ss) return Ss;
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
      return Ws(xs, fs)
    }

    function vs() {
      Ss = void 0, Rs = void 0, ws = null, Vs = new Array(1024).fill(void 0), Vs.push(void 0, null, !0, !1), Fs = Vs.length
    }
    var Us = xs(2827),
      Ts = xs(8398);
    const ys = 2;
    class Zs extends Error {
      stage;
      constructor(ss, ds) {
        super((0, Us.F)(ss, ds), {
          cause: ds
        }), this.name = "BloxdRecorderWasmError", this.stage = ss
      }
    }
    let Cs = null;
    const As = function(ss) {
      let ds = null,
        xs = null,
        fs = null,
        Bs = null;
      const Gs = async () => {
        let xs = null;
        try {
          return xs = ds ??= (0, Us.J)(ss.url(), (0, Ts.e)(ss.name)), await xs
        } catch (fs) {
          throw ds === xs && (ds = null), ss.error((0, Us.N)(fs), fs)
        }
      };
      return {
        load: () => {
          if (Bs) return Promise.reject(Bs);
          if (xs) return xs;
          const ds = (async () => {
            const ds = await Gs();
            try {
              await ss.init(ds)
            } catch (xs) {
              throw ss.error("instantiate", xs)
            }
            return ss.bindings
          })();
          xs = ds, fs = ds;
          const Ys = () => {
            fs === ds && (fs = null)
          };
          return ds.then(Ys, (() => {
            Ys(), xs === ds && (xs = null)
          })), ds
        },
        prefetch: async () => {
          Bs || xs || await Gs()
        },
        markTrapped: ds => (Bs ??= ss.error("call", ds), Bs),
        unload: () => {
          Bs || !ss.reset || fs || (ss.reset(), xs = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new xs.U(xs(67209)),
      init: async ss => {
        await Hs({
          module_or_path: ss
        }), Cs = rs()
      },
      bindings: fs,
      error: (ss, ds) => new Zs(ss, ds),
      reset: () => {
        vs(), Cs = null
      }
    });

    function zs() {
      return As.load()
    }

    function as() {
      return As.prefetch()
    }

    function ls(ss) {
      return As.markTrapped(ss)
    }

    function os() {
      As.unload()
    }

    function ms() {
      return Cs?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);