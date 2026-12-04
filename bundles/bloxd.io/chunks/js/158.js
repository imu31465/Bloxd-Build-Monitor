export const id = 158;
export const ids = [158];
export const modules = {
  8393: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      loadPageShaderPackCompiler: () => Lj
    });
    var fs = {};
    xs.r(fs), xs.d(fs, {
      wGs: () => Bs,
      K4: () => Gs,
      default: () => Ps,
      LGs: () => Ys,
      VGs: () => Xs,
      initSync: () => ks,
      QE: () => rs,
      FGs: () => Es,
      iGs: () => qs,
      OGs: () => Ns,
      WU: () => Ks,
      pGs: () => ws,
      O4: () => Ls,
      uGs: () => Vs
    });
    class Bs {
      static __wrap(ss) {
        const ds = Object.create(Bs.prototype);
        return ds.__wbg_ptr = ss, is.register(ds, ds.__wbg_ptr, ds), ds
      }
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, is.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ms.FQsY(ss, 0)
      }
      get gGs() {
        let ss, ds;
        try {
          const xs = ms.MBe8(this.__wbg_ptr);
          return ss = xs[0], ds = xs[1], Rs(xs[0], xs[1])
        } finally {
          ms.APwW(ss, ds, 1)
        }
      }
      get features() {
        const ss = ms.FtdW(this.__wbg_ptr);
        var ds = ps(ss[0], ss[1]);
        return ms.APwW(ss[0], 4 * ss[1], 4), ds
      }
      get hooks() {
        const ss = ms.tF5x(this.__wbg_ptr);
        var ds = us(ss[0], ss[1]).slice();
        return ms.APwW(ss[0], 1 * ss[1], 1), ds
      }
      mapValidationMessage(ss, ds, xs, fs, Bs) {
        let Gs, Ys;
        try {
          const Es = ms.hNlD(this.__wbg_ptr, ss, ds, xs, Os(fs), Os(Bs));
          var Xs = Es[0],
            rs = Es[1];
          if (Es[3]) throw Xs = 0, rs = 0, Zs(Es[2]);
          return Gs = Xs, Ys = rs, Rs(Xs, rs)
        } finally {
          ms.APwW(Gs, Ys, 1)
        }
      }
      get moduleCodes() {
        const ss = ms.nl74(this.__wbg_ptr);
        var ds = ps(ss[0], ss[1]);
        return ms.APwW(ss[0], 4 * ss[1], 4), ds
      }
      get eGs() {
        let ss, ds;
        try {
          const xs = ms.Fr91(this.__wbg_ptr);
          return ss = xs[0], ds = xs[1], Rs(xs[0], xs[1])
        } finally {
          ms.APwW(ss, ds, 1)
        }
      }
      get reads() {
        const ss = ms.K8Rx(this.__wbg_ptr);
        var ds = ps(ss[0], ss[1]);
        return ms.APwW(ss[0], 4 * ss[1], 4), ds
      }
      get validationModuleCodes() {
        const ss = ms.FsyJ(this.__wbg_ptr);
        var ds = ps(ss[0], ss[1]);
        return ms.APwW(ss[0], 4 * ss[1], 4), ds
      }
      get validationModuleKeys() {
        const ss = ms.ys8W(this.__wbg_ptr);
        var ds = us(ss[0], ss[1]).slice();
        return ms.APwW(ss[0], 1 * ss[1], 1), ds
      }
      get variantFlags() {
        const ss = ms.ybli(this.__wbg_ptr);
        var ds, xs, fs = (ds = ss[0], xs = ss[1], ds >>>= 0, (null !== Ss && 0 !== Ss.byteLength || (Ss = new Uint16Array(ms.memory.buffer)), Ss).subarray(ds / 2, ds / 2 + xs)).slice();
        return ms.APwW(ss[0], 2 * ss[1], 2), fs
      }
      get RGs() {
        let ss, ds;
        try {
          const xs = ms.lQIX(this.__wbg_ptr);
          return ss = xs[0], ds = xs[1], Rs(xs[0], xs[1])
        } finally {
          ms.APwW(ss, ds, 1)
        }
      }
    }

    function Gs(ss, ds, xs, fs, Gs, Ys, Xs) {
      const rs = ys(ss, ms.bDHT),
        Es = Is,
        qs = ys(ds, ms.bDHT),
        Ns = Is,
        Ks = ys(xs, ms.bDHT),
        ws = Is,
        Ls = Ts(fs, ms.bDHT),
        Vs = Is,
        Fs = ys(Gs, ms.bDHT),
        is = Is,
        Os = ys(Ys, ms.bDHT),
        ps = Is,
        us = ys(Xs, ms.bDHT),
        gs = Is,
        es = ms.ER9m(rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us, gs);
      if (es[2]) throw Zs(es[1]);
      return Bs.__wrap(es[0])
    }

    function Ys() {
      const ss = ms.Tg45();
      var ds = ps(ss[0], ss[1]);
      return ms.APwW(ss[0], 4 * ss[1], 4), ds
    }

    function Xs() {
      const ss = ms.IPLY();
      var ds = ps(ss[0], ss[1]);
      return ms.APwW(ss[0], 4 * ss[1], 4), ds
    }

    function rs() {
      ms.vunT()
    }

    function Es(ss, ds, xs, fs, Bs) {
      let Gs, Ys;
      try {
        const Es = ys(ss, ms.bDHT),
          qs = Is,
          Ns = Ts(ds, ms.bDHT),
          Ks = Is,
          ws = ys(xs, ms.bDHT),
          Ls = Is,
          Vs = Ts(fs, ms.bDHT),
          Fs = Is,
          is = function(ss, ds) {
            const xs = ds(1 * ss.length, 1) >>> 0;
            return cs().set(ss, xs / 1), Is = ss.length, xs
          }(Bs, ms.bDHT),
          Os = Is,
          ps = ms.LBwM(Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os);
        var Xs = ps[0],
          rs = ps[1];
        if (ps[3]) throw Xs = 0, rs = 0, Zs(ps[2]);
        return Gs = Xs, Ys = rs, Rs(Xs, rs)
      } finally {
        ms.APwW(Gs, Ys, 1)
      }
    }

    function qs() {
      let ss, ds;
      try {
        const xs = ms.u2Z0();
        return ss = xs[0], ds = xs[1], Rs(xs[0], xs[1])
      } finally {
        ms.APwW(ss, ds, 1)
      }
    }

    function Ns(ss) {
      let ds, xs;
      try {
        const Gs = ms.q9jr(ss);
        var fs = Gs[0],
          Bs = Gs[1];
        if (Gs[3]) throw fs = 0, Bs = 0, Zs(Gs[2]);
        return ds = fs, xs = Bs, Rs(fs, Bs)
      } finally {
        ms.APwW(ds, xs, 1)
      }
    }

    function Ks() {
      return ms.Hvfn() >>> 0
    }

    function ws() {
      let ss, ds;
      try {
        const xs = ms.JqK5();
        return ss = xs[0], ds = xs[1], Rs(xs[0], xs[1])
      } finally {
        ms.APwW(ss, ds, 1)
      }
    }

    function Ls(ss, ds) {
      let xs, fs;
      try {
        const Ys = ys(ss, ms.bDHT),
          Xs = Is,
          rs = Ts(ds, ms.bDHT),
          Es = Is,
          qs = ms.CCW3(Ys, Xs, rs, Es);
        var Bs = qs[0],
          Gs = qs[1];
        if (qs[3]) throw Bs = 0, Gs = 0, Zs(qs[2]);
        return xs = Bs, fs = Gs, Rs(Bs, Gs)
      } finally {
        ms.APwW(xs, fs, 1)
      }
    }

    function Vs(ss) {
      let ds, xs;
      try {
        const Gs = ms.sSrQ(Os(ss));
        var fs = Gs[0],
          Bs = Gs[1];
        if (Gs[3]) throw fs = 0, Bs = 0, Zs(Gs[2]);
        return ds = fs, xs = Bs, Rs(fs, Bs)
      } finally {
        ms.APwW(ds, xs, 1)
      }
    }

    function Fs() {
      return {
        __proto__: null,
        ipR4: {
          __proto__: null,
          Mmyh: function(ss, ds) {
            return Os(Error(Rs(ss, ds)))
          },
          yeLr: function(ss) {
            return null === Hs(ss)
          },
          dpII: function(ss) {
            return "string" === typeof Hs(ss)
          },
          YGGa: function(ss, ds) {
            const xs = Hs(ds),
              fs = "string" === typeof xs ? xs : void 0;
            var Bs, Gs = void 0 === (Bs = fs) || null === Bs ? 0 : function(ss, ds, xs) {
                if (void 0 === xs) {
                  const xs = as.encode(ss),
                    fs = ds(xs.length, 1) >>> 0;
                  return cs().subarray(fs, fs + xs.length).set(xs), Is = xs.length, fs
                }
                let fs = ss.length,
                  Bs = ds(fs, 1) >>> 0;
                const Gs = cs();
                let Ys = 0;
                for (; Ys < fs; Ys++) {
                  const ds = ss.charCodeAt(Ys);
                  if (ds > 127) break;
                  Gs[Bs + Ys] = ds
                }
                if (Ys !== fs) {
                  0 !== Ys && (ss = ss.slice(Ys)), Bs = xs(Bs, fs, fs = Ys + 3 * ss.length, 1) >>> 0;
                  const ds = cs().subarray(Bs + Ys, Bs + fs);
                  Ys += as.encodeInto(ss, ds).written, Bs = xs(Bs, fs, Ys, 1) >>> 0
                }
                return Is = Ys, Bs
              }(fs, ms.bDHT, ms.iIkv),
              Ys = Is;
            es().setInt32(ss + 4, Ys, !0), es().setInt32(ss + 0, Gs, !0)
          },
          xiuB: function(ss, ds) {
            throw new Error(Rs(ss, ds))
          },
          bYNU: function(ss, ds) {
            return Hs(ss).charCodeAt(ds >>> 0)
          },
          xF4B: function(ss, ds) {
            console.error(Rs(ss, ds))
          },
          Wxpt: function(ss) {
            return Hs(ss).length
          },
          OVgi: function(ss, ds) {
            return Os(Rs(ss, ds))
          },
          rPTt: function(ss) {
            Zs(ss)
          }
        }
      }
    }
    Symbol.dispose && (Bs.prototype[Symbol.dispose] = Bs.prototype.free);
    const is = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => ms.FQsY(ss, 1)));

    function Os(ss) {
      Us === vs.length && vs.push(vs.length + 1);
      const ds = Us;
      return Us = vs[ds], vs[ds] = ss, ds
    }

    function ps(ss, ds) {
      ss >>>= 0;
      const xs = es(),
        fs = [];
      for (let Bs = ss; Bs < ss + 4 * ds; Bs += 4) fs.push(Zs(xs.getUint32(Bs, !0)));
      return fs
    }

    function us(ss, ds) {
      return ss >>>= 0, cs().subarray(ss / 1, ss / 1 + ds)
    }
    let gs = null;

    function es() {
      return null !== gs && gs.buffer === ms.memory.buffer || (gs = new DataView(ms.memory.buffer)), gs
    }

    function Rs(ss, ds) {
      return function(ss, ds) {
        zs += ds, zs >= As && (Cs = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Cs.decode(), zs = ds);
        return Cs.decode(cs().subarray(ss, ss + ds))
      }(ss >>> 0, ds)
    }
    let Ss = null;
    let bs = null;
    let Ws = null;

    function cs() {
      return null !== Ws && 0 !== Ws.byteLength || (Ws = new Uint8Array(ms.memory.buffer)), Ws
    }

    function Hs(ss) {
      return vs[ss]
    }
    let vs = new Array(1024).fill(void 0);
    vs.push(void 0, null, !0, !1);
    let Us = vs.length;

    function Ts(ss, ds) {
      const xs = ds(4 * ss.length, 4) >>> 0;
      return (null !== bs && 0 !== bs.byteLength || (bs = new Uint32Array(ms.memory.buffer)), bs).set(ss, xs / 4), Is = ss.length, xs
    }

    function ys(ss, ds) {
      const xs = ds(4 * ss.length, 4) >>> 0,
        fs = es();
      for (let Bs = 0; Bs < ss.length; Bs++) fs.setUint32(xs + 4 * Bs, Os(ss[Bs]), !0);
      return Is = ss.length, xs
    }

    function Zs(ss) {
      const ds = Hs(ss);
      return function(ss) {
        ss < 1028 || (vs[ss] = Us, Us = ss)
      }(ss), ds
    }
    let Cs = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Cs.decode();
    const As = 2146435072;
    let zs = 0;
    const as = new TextEncoder;
    "encodeInto" in as || (as.encodeInto = function(ss, ds) {
      const xs = as.encode(ss);
      return ds.set(xs), {
        read: ss.length,
        written: xs.length
      }
    });
    let ls, os, ms, Is = 0;

    function Qs(ss, ds) {
      return os = ss, ms = ss.exports, ls = ds, gs = null, Ss = null, bs = null, Ws = null, ms.A53y(), ms
    }

    function ks(ss) {
      if (void 0 !== ms) return ms;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ds = Fs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Qs(new WebAssembly.Instance(ss, ds), ss)
    }
    async function Ps(ss) {
      if (void 0 !== ms) return ms;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ds = Fs();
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
      return Qs(xs, fs)
    }
    var ns = xs(2827),
      Ms = xs(8398);
    class ts extends Error {
      stage;
      constructor(ss, ds) {
        super((0, ns.F)(ss, ds), {
          cause: ds
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ss
      }
    }
    let hs = null,
      Ds = null;

    function sj() {
      return hs ? Promise.resolve(hs) : (Ds || (Ds = async function() {
        let ss;
        try {
          ss = await (0, ns.J)(new xs.U(xs(8404)), (0, Ms.e)("bloxd_wasm_shader_pack"))
        } catch (ds) {
          throw new ts((0, ns.N)(ds), ds)
        }
        try {
          await Ps({
            module_or_path: ss
          })
        } catch (ds) {
          throw new ts("instantiate", ds)
        }
        return hs = fs, hs
      }(), Ds.then(void 0, (() => {
        Ds = null
      }))), Ds)
    }
    var jj = xs(8408);

    function dj(ss) {
      let [ds, xs, fs, Bs] = ss;
      const Gs = {
        file: ds,
        line: xs,
        message: fs
      };
      return Bs && (Gs.variants = Bs.map(jj.o)), Gs
    }

    function xj(ss) {
      return JSON.parse(ss).map(dj)
    }

    function fj(ss, ds) {
      if (!Number.isInteger(ss) || ss < 0 || ss > 4294967295) throw new Error(`${ds} ${ss} is not a whole number from 0 to 4294967295`);
      return ss
    }

    function Jj(ss) {
      return [ss.named.map((ss => ss.name)), Uint32Array.from(ss.named, (ss => fj(ss.id, "Texture ID")))]
    }
    const Bj = new WeakMap;
    const Gj = new WeakMap,
      Yj = new WeakSet;

    function Xj(ss, ds) {
      if (Yj.has(ss)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return ds()
      } catch (xs) {
        throw xs instanceof WebAssembly.RuntimeError && Yj.add(ss), xs
      }
    }

    function rj(ss) {
      let ds = Gj.get(ss);
      if (!ds) {
        let xs, fs;
        ds = {
          K4: (ds, xs) => Xj(ss, (() => function(ss, ds, xs) {
            const fs = ss.K4(ds.map((ss => ss.path)), ds.map((ss => ss.source)), ...Jj(xs), xs.aliases.map((ss => ss.name)), xs.aliases.map((ss => ss.texture)), xs.aliases.map((ss => ss.kind)));
            let Bs = !1;
            try {
              const ss = fs.validationModuleCodes,
                ds = Array.from(fs.validationModuleKeys, ((ds, xs) => ({
                  key: (0, jj.o)(ds),
                  code: ss[xs]
                }))),
                xs = {
                  errors: xj(fs.gGs),
                  offInStrict: xj(fs.eGs),
                  warnings: xj(fs.RGs),
                  variants: (0, jj.h)(fs),
                  validationModules: ds,
                  features: fs.features
                };
              return ds.forEach(((ss, ds) => {
                Bj.set(ss, {
                  pack: fs,
                  index: ds
                })
              })), Bs = ds.length > 0, xs
            } finally {
              Bs || fs.free()
            }
          }(ss, ds, xs))),
          mapValidationMessage: (ds, xs) => {
            const fs = Bj.get(ds);
            if (!fs) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return dj(JSON.parse(Xj(ss, (() => fs.pack.mapValidationMessage(fs.index, xs.lineNum, xs.linePos, xs.message, xs.type)))))
          },
          FGs: ds => Xj(ss, (() => function(ss, ds) {
            const xs = new Int32Array(ds.length),
              fs = [];
            return ds.forEach(((ss, ds) => {
              xs[ds] = ss.variants ? ss.variants.length : -1;
              for (const xs of ss.variants ?? []) fs.push((0, jj.l)(xs))
            })), xj(ss.FGs(ds.map((ss => ss.file)), Uint32Array.from(ds, (ss => fj(ss.line, "Diagnostic line"))), ds.map((ss => ss.message)), xs, Uint8Array.from(fs)))
          }(ss, ds))),
          O4: ds => Xj(ss, (() => ss.O4(...Jj(ds)))),
          get SHADER_PACK_HEADER_VERSION() {
            return xs ??= Xj(ss, (() => ss.pGs())), xs
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return fs ??= Xj(ss, (() => {
              const ds = ss.VGs();
              return ss.LGs().map(((ss, xs) => ({
                path: ss,
                source: ds[xs]
              })))
            })), fs
          },
          uGs: ds => Xj(ss, (() => ss.uGs(ds))),
          resolveHeader: ds => Xj(ss, (() => ss.OGs((0, jj.l)(ds)))),
          iGs: () => Xj(ss, (() => ss.iGs()))
        }, Gj.set(ss, ds)
      }
      return ds
    }
    var Ej = xs(5106),
      qj = xs(970),
      Nj = xs(4532);
    const Kj = "bloxdShaderPackWasmFailureReported";
    let wj = null;

    function Lj() {
      return wj ??= async function() {
        if ("undefined" === typeof WebAssembly) return Vj("unsupported", "This browser has no WebAssembly"), null;
        const ss = (0, Nj.loadShaderPackTextures)().then((() => !0), (ss => (console.error("Could not load the shader pack textures, so shader packs can't run", ss), !1)));
        try {
          await (0, qj.i)();
          const ds = await async function() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sj;
            return rj(await ss())
          }();
          return await ss ? ds : null
        } catch (ds) {
          const ss = ds instanceof Error ? ds.message : String(ds);
          return Vj(Ej.d[ds instanceof ts ? ds.stage : "instantiate"], ss), null
        }
      }(), wj
    }

    function Vj(ss, ds) {
      (0, Ej.i)(Kj, `Shader pack wasm ${ss}, so shader packs can't run: ${ds}`, ds, `shader_pack_${ss}`)
    }
  },
  8404: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bloxd_wasm_shader_pack_bg.a4bb1123802d42416faa.wasm"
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
  8408: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => cs,
      h: () => Hs,
      l: () => Ss,
      o: () => Rs
    });
    var fs = xs(8411);
    const Bs = 8,
      Gs = 3,
      Ys = 1,
      Xs = 2,
      rs = 4,
      Es = 8,
      qs = 16,
      Ns = 32,
      Ks = 64,
      ws = 128,
      Ls = 256,
      Vs = 512,
      Fs = 1024,
      is = 2048,
      Os = 16384,
      ps = 32768,
      us = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", fs.k, fs.i];

    function gs(ss) {
      if (!ss) return 0;
      const ds = us.indexOf(ss);
      if (ds <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return ds
    }

    function es(ss) {
      if (0 === ss) return null;
      const ds = us[ss];
      if (void 0 === ds) throw new Error(`${ss} is not a shader pack hook function id`);
      return ds
    }

    function Rs(ss) {
      const ds = fs.e.length;
      return {
        strict: ss >= ds,
        program: fs.e[ss % ds]
      }
    }

    function Ss(ss) {
      return Number(ss.strict) * fs.e.length + fs.e.indexOf(ss.program)
    }

    function bs(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Ws(ss) {
      if (null === ss) return 0;
      if (ss === fs.k) return Ls;
      if (ss === fs.i) return Vs;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function cs(ss) {
      const ds = {
        variantFlags: new Uint16Array(Bs),
        hooks: new Uint8Array(Bs * Gs),
        moduleCodes: Array(Bs).fill(""),
        reads: Array(2 * Bs).fill("")
      };
      for (const xs of ss) {
        const ss = Ss(xs.key),
          fs = (ss, ds) => null === xs.hooks.surface || xs.reads.fragment.includes(ss) ? 0 : ds;
        ds.variantFlags[ss] = (xs.sceneDepth ? Ys : 0) | (xs.movesVertices ? Xs : 0) | (xs.sunShadow ? rs : 0) | (xs.airShadow ? Es : 0) | (xs.discards ? qs : 0) | fs("localPosition", Ns) | fs("enchantSpeed", Ks) | fs("enchantTier", ws) | Ws(xs.sky) | (xs.noise ? Fs : 0) | (xs.stars ? is : 0) | (xs.texel ? Os : 0) | (xs.skyCells ? ps : 0), ds.hooks[ss * Gs] = gs(xs.hooks.vertex), ds.hooks[ss * Gs + 1] = gs(xs.hooks.surface), ds.hooks[ss * Gs + 2] = gs(xs.hooks.light), ds.moduleCodes[ss] = xs.moduleCode, ds.reads[2 * ss] = xs.reads.vertex.join(" "), ds.reads[2 * ss + 1] = xs.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const xs = Array(Bs).fill("");
        for (const ds of ss) xs[Ss(ds.key)] = ds.retryModuleCode ?? "";
        ds.moduleCodes.push(...xs)
      }
      return ds
    }

    function Hs(ss) {
      const {
        hooks: ds,
        moduleCodes: xs,
        reads: Ns
      } = ss;
      return Array.from(ss.variantFlags, ((ss, Ks) => {
        const ws = Ks * Gs,
          us = xs[Bs + Ks];
        return {
          key: Rs(Ks),
          hooks: {
            vertex: es(ds[ws]),
            surface: es(ds[ws + 1]),
            light: es(ds[ws + 2])
          },
          moduleCode: xs[Ks],
          sceneDepth: 0 !== (ss & Ys),
          sunShadow: 0 !== (ss & rs),
          airShadow: 0 !== (ss & Es),
          movesVertices: 0 !== (ss & Xs),
          discards: 0 !== (ss & qs),
          sky: 0 !== (ss & Ls) ? fs.k : 0 !== (ss & Vs) ? fs.i : null,
          noise: 0 !== (ss & Fs),
          stars: 0 !== (ss & is),
          texel: 0 !== (ss & Os),
          skyCells: 0 !== (ss & ps),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(xs[Ks]),
          reads: {
            vertex: bs(Ns[2 * Ks]),
            fragment: bs(Ns[2 * Ks + 1])
          },
          ...us ? {
            retryModuleCode: us
          } : {}
        }
      }))
    }
  },
  8411: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      h: () => Gs,
      i: () => Ys,
      k: () => Bs,
      n: () => Es,
      q: () => qs,
      u: () => Xs,
      x: () => rs
    });
    const fs = ["terrain", "liquid", "model", "sky"],
      Bs = "bloxdSkyLight",
      Gs = "bloxdSky",
      Ys = "bloxdDefaultSkyLight";

    function Xs() {
      const ss = [];
      for (const ds of [!1, !0])
        for (const xs of fs) ss.push({
          strict: ds,
          program: xs
        });
      return ss
    }

    function rs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function Es(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function qs(ss, ds) {
      return "off" !== ds && (null === ss || ss.some((ss => ss.key.strict === ("strict" === ds) && !Es(ss))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);