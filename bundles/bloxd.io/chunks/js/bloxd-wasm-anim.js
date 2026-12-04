export const id = 5;
export const ids = [5];
export const modules = {
  45587: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bloxd_wasm_anim_bg.d328db73fda1a3356d09.wasm"
  },
  45584: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      BloxdAnimWasmError: () => Cs,
      compileAnimationPackInWasm: () => ls
    });
    var fs = {};

    function Bs(ss, ds, xs, fs, Bs, Gs) {
      const Ys = Os(ss, cs.E0SD),
        Xs = Hs,
        rs = Os(ds, cs.E0SD),
        Es = Hs,
        qs = Os(xs, cs.E0SD),
        Ns = Hs,
        Ks = Os(fs, cs.E0SD),
        Ls = Hs,
        Vs = Os(Bs, cs.E0SD),
        Fs = Hs;
      var ps = is(Gs) ? 0 : function(ss, ds) {
          const xs = ds(1 * ss.length, 1) >>> 0;
          return ws().set(ss, xs / 1), Hs = ss.length, xs
        }(Gs, cs.E0SD),
        gs = Hs;
      const es = cs.YHSy(Ys, Xs, rs, Es, qs, Ns, Ks, Ls, Vs, Fs, ps, gs);
      if (es[3]) throw us(es[2]);
      var Rs, Ss, bs = (Rs = es[0], Ss = es[1], Rs >>>= 0, ws().subarray(Rs / 1, Rs / 1 + Ss)).slice();
      return cs.dQFe(es[0], 1 * es[1], 1), bs
    }

    function Gs(ss, ds) {
      const xs = ps(ss, cs.E0SD, cs.VcF0),
        fs = Hs,
        Bs = cs.irI5(xs, fs, ds);
      if (Bs[1]) throw us(Bs[0])
    }

    function Ys() {
      cs.Fg51()
    }

    function Xs() {
      return {
        __proto__: null,
        cgv5: {
          __proto__: null,
          MI61: function(ss, ds) {
            return rs(Error(Ns(ss, ds)))
          },
          u5I5: function(ss, ds) {
            const xs = Ls(ds),
              fs = "string" === typeof xs ? xs : void 0;
            var Bs = is(fs) ? 0 : ps(fs, cs.E0SD, cs.VcF0),
              Gs = Hs;
            qs().setInt32(ss + 4, Gs, !0), qs().setInt32(ss + 0, Bs, !0)
          },
          vqpa: function(ss, ds) {
            throw new Error(Ns(ss, ds))
          },
          LJgh: function(ss, ds) {
            console.error(Ns(ss, ds))
          },
          eQg9: function(ss) {
            us(ss)
          }
        }
      }
    }

    function rs(ss) {
      Fs === Vs.length && Vs.push(Vs.length + 1);
      const ds = Fs;
      return Fs = Vs[ds], Vs[ds] = ss, ds
    }
    xs.r(fs), xs.d(fs, {
      ZXs: () => Bs,
      IE: () => Gs,
      default: () => Ts,
      initSync: () => Us,
      QE: () => Ys
    });
    let Es = null;

    function qs() {
      return null !== Es && Es.buffer === cs.memory.buffer || (Es = new DataView(cs.memory.buffer)), Es
    }

    function Ns(ss, ds) {
      return function(ss, ds) {
        Rs += ds, Rs >= es && (gs = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), gs.decode(), Rs = ds);
        return gs.decode(ws().subarray(ss, ss + ds))
      }(ss >>> 0, ds)
    }
    let Ks = null;

    function ws() {
      return null !== Ks && 0 !== Ks.byteLength || (Ks = new Uint8Array(cs.memory.buffer)), Ks
    }

    function Ls(ss) {
      return Vs[ss]
    }
    let Vs = new Array(1024).fill(void 0);
    Vs.push(void 0, null, !0, !1);
    let Fs = Vs.length;

    function is(ss) {
      return void 0 === ss || null === ss
    }

    function Os(ss, ds) {
      const xs = ds(4 * ss.length, 4) >>> 0,
        fs = qs();
      for (let Bs = 0; Bs < ss.length; Bs++) fs.setUint32(xs + 4 * Bs, rs(ss[Bs]), !0);
      return Hs = ss.length, xs
    }

    function ps(ss, ds, xs) {
      if (void 0 === xs) {
        const xs = Ss.encode(ss),
          fs = ds(xs.length, 1) >>> 0;
        return ws().subarray(fs, fs + xs.length).set(xs), Hs = xs.length, fs
      }
      let fs = ss.length,
        Bs = ds(fs, 1) >>> 0;
      const Gs = ws();
      let Ys = 0;
      for (; Ys < fs; Ys++) {
        const ds = ss.charCodeAt(Ys);
        if (ds > 127) break;
        Gs[Bs + Ys] = ds
      }
      if (Ys !== fs) {
        0 !== Ys && (ss = ss.slice(Ys)), Bs = xs(Bs, fs, fs = Ys + 3 * ss.length, 1) >>> 0;
        const ds = ws().subarray(Bs + Ys, Bs + fs);
        Ys += Ss.encodeInto(ss, ds).written, Bs = xs(Bs, fs, Ys, 1) >>> 0
      }
      return Hs = Ys, Bs
    }

    function us(ss) {
      const ds = Ls(ss);
      return function(ss) {
        ss < 1028 || (Vs[ss] = Fs, Fs = ss)
      }(ss), ds
    }
    let gs = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    gs.decode();
    const es = 2146435072;
    let Rs = 0;
    const Ss = new TextEncoder;
    "encodeInto" in Ss || (Ss.encodeInto = function(ss, ds) {
      const xs = Ss.encode(ss);
      return ds.set(xs), {
        read: ss.length,
        written: xs.length
      }
    });
    let bs, Ws, cs, Hs = 0;

    function vs(ss, ds) {
      return Ws = ss, cs = ss.exports, bs = ds, Es = null, Ks = null, cs.Mqpj(), cs
    }

    function Us(ss) {
      if (void 0 !== cs) return cs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ds = Xs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return vs(new WebAssembly.Instance(ss, ds), ss)
    }
    async function Ts(ss) {
      if (void 0 !== cs) return cs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ds = Xs();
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
      return vs(xs, fs)
    }
    var ys = xs(2827),
      Zs = xs(8398);
    class Cs extends Error {
      stage;
      constructor(ss, ds) {
        super((0, ys.F)(ss, ds), {
          cause: ds
        }), this.name = "BloxdAnimWasmError", this.stage = ss
      }
    }
    let As = null,
      zs = null;

    function as() {
      if (zs) throw zs
    }
    async function ls(ss, ds, Bs) {
      as();
      const Gs = await (As ??= (async () => {
        let ss;
        try {
          ss = await (0, ys.J)(new xs.U(xs(45587)), (0, Zs.e)("bloxd_wasm_anim"))
        } catch (ds) {
          throw new Cs((0, ys.N)(ds), ds)
        }
        try {
          await Ts({
            module_or_path: ss
          })
        } catch (ds) {
          throw new Cs("instantiate", ds)
        }
        return fs
      })(), As.catch((() => {
        As = null
      })), As);
      as();
      try {
        return Gs.ZXs(Object.entries(ss).flat(), [...ds.mobTypes], [...ds.vehicleTypes], [...ds.mobAiStates], [...ds.playerPoses], "builtIns" in Bs ? Bs.builtIns : void 0)
      } catch (Ys) {
        const ss = new Cs("call", Ys);
        throw Ys instanceof WebAssembly.RuntimeError && (zs = ss), ss
      }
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