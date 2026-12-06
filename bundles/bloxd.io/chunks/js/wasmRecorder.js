export const id = 84;
export const ids = [84];
export const modules = {
  67183: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bloxd_wasm_recorder_bg.49d0c3523f8437ae2372.wasm"
  },
  67177: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      BloxdRecorderWasmError: () => Ks,
      RECORDER_MODULE_ID: () => cs,
      loadRecorderModule: () => gs,
      markRecorderTrapped: () => ys,
      prefetchRecorderModule: () => Us,
      recorderMemoryBytes: () => is,
      unloadRecorderModule: () => Ws
    });
    var ks = {};
    ts.r(ks), ts.d(ks, {
      Rhs: () => os,
      Exs: () => Fs,
      TO: () => Es,
      default: () => as,
      initSync: () => Gs,
      NO: () => Ps,
      Szs: () => Os,
      Fhs: () => zs
    });
    class os {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ps.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        vs.UWeU(ss, 0)
      }
      busy() {
        return 0 !== vs.wtb4(this.__wbg_ptr)
      }
      command(ss, Cs) {
        return 0 !== vs.R64h(this.__wbg_ptr, ss, Cs)
      }
      Bhs(ss) {
        return vs.rWjY(this.__wbg_ptr, ss) >>> 0
      }
      ahs() {
        vs.oNFj(this.__wbg_ptr)
      }
      Ghs() {
        return vs.NSze(this.__wbg_ptr) >>> 0
      }
      Vhs() {
        return vs.krLv(this.__wbg_ptr)
      }
      chs() {
        return vs.NbA6(this.__wbg_ptr) >>> 0
      }
      Khs() {
        return vs.Dkt9(this.__wbg_ptr) >>> 0
      }
      feed(ss) {
        return vs.CmLY(this.__wbg_ptr, ss) >>> 0
      }
      constructor() {
        const ss = vs.heZ8();
        return this.__wbg_ptr = ss, ps.register(this, this.__wbg_ptr, this), this
      }
      bhs() {
        return vs.KgW6(this.__wbg_ptr) >>> 0
      }
      Pxs() {
        return vs.jodV(this.__wbg_ptr) >>> 0
      }
      nhs(ss, Cs, ts) {
        return 0 !== vs.SLT6(this.__wbg_ptr, ss, Cs, ts)
      }
      stage(ss) {
        return vs.zC2a(this.__wbg_ptr, ss) >>> 0
      }
      step() {
        return vs.rRNF(this.__wbg_ptr) >>> 0
      }
    }

    function Es(ss, Cs) {
      const ts = function(ss, Cs, ts) {
          if (void 0 === ts) {
            const ts = Ss.encode(ss),
              ks = Cs(ts.length, 1) >>> 0;
            return fs().subarray(ks, ks + ts.length).set(ts), ls = ts.length, ks
          }
          let ks = ss.length,
            os = Cs(ks, 1) >>> 0;
          const Es = fs();
          let Ps = 0;
          for (; Ps < ks; Ps++) {
            const Cs = ss.charCodeAt(Ps);
            if (Cs > 127) break;
            Es[os + Ps] = Cs
          }
          if (Ps !== ks) {
            0 !== Ps && (ss = ss.slice(Ps)), os = ts(os, ks, ks = Ps + 3 * ss.length, 1) >>> 0;
            const Cs = fs().subarray(os + Ps, os + ks);
            Ps += Ss.encodeInto(ss, Cs).written, os = ts(os, ks, Ps, 1) >>> 0
          }
          return ls = Ps, os
        }(ss, vs.gh5p, vs.znSm),
        ks = ls,
        os = vs.pCU7(ts, ks, Cs);
      if (os[1]) throw Ms(os[0])
    }

    function Ps() {
      vs.QaYp()
    }

    function Os() {
      return vs.bMoI() >>> 0
    }

    function zs() {
      return Ms(vs.My3m())
    }

    function hs() {
      return {
        __proto__: null,
        FYq4: {
          __proto__: null,
          PXB3: function(ss, Cs) {
            return xs(Error(Ds(ss, Cs)))
          },
          p2fO: function() {
            return xs(vs.memory)
          },
          VUZF: function(ss, Cs) {
            throw new Error(Ds(ss, Cs))
          },
          Ko4e: function(ss, Cs) {
            console.error(Ds(ss, Cs))
          },
          htE3: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (os.prototype[Symbol.dispose] = os.prototype.free);
    const ps = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => vs?.__wbg_recordermodule_free(ss, 1)));

    function xs(ss) {
      Ts === Hs.length && Hs.push(Hs.length + 1);
      const Cs = Ts;
      return Ts = Hs[Cs], Hs[Cs] = ss, Cs
    }

    function Ds(ss, Cs) {
      return function(ss, Cs) {
        As += Cs, As >= Xs && (ws = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ws.decode(), As = Cs);
        return ws.decode(fs().subarray(ss, ss + Cs))
      }(ss >>> 0, Cs)
    }
    let qs = null;

    function fs() {
      return null !== qs && 0 !== qs.byteLength || (qs = new Uint8Array(vs.memory.buffer)), qs
    }
    let Hs = new Array(1024).fill(void 0);
    Hs.push(void 0, null, !0, !1);
    let Ts = Hs.length;

    function Ms(ss) {
      const Cs = function(ss) {
        return Hs[ss]
      }(ss);
      return function(ss) {
        ss < 1028 || (Hs[ss] = Ts, Ts = ss)
      }(ss), Cs
    }
    let ws = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ws.decode();
    const Xs = 2146435072;
    let As = 0;
    const Ss = new TextEncoder;
    "encodeInto" in Ss || (Ss.encodeInto = function(ss, Cs) {
      const ts = Ss.encode(ss);
      return Cs.set(ts), {
        read: ss.length,
        written: ts.length
      }
    });
    let us, ns, vs, ls = 0;

    function Vs(ss, Cs) {
      return ns = ss, vs = ss.exports, us = Cs, qs = null, vs.QXqG(), vs
    }

    function Gs(ss) {
      if (void 0 !== vs) return vs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Cs = hs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Vs(new WebAssembly.Instance(ss, Cs), ss)
    }
    async function as(ss) {
      if (void 0 !== vs) return vs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Cs = hs();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: ts,
        module: ks
      } = await async function(ss, Cs) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, Cs)
          } catch (ts) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw ts;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", ts)
          }
          const ks = await ss.arrayBuffer();
          return await WebAssembly.instantiate(ks, Cs)
        } {
          const ts = await WebAssembly.instantiate(ss, Cs);
          return ts instanceof WebAssembly.Instance ? {
            instance: ts,
            module: ss
          } : ts
        }
      }(await ss, Cs);
      return Vs(ts, ks)
    }

    function Fs() {
      vs = void 0, ns = void 0, qs = null, Hs = new Array(1024).fill(void 0), Hs.push(void 0, null, !0, !1), Ts = Hs.length
    }
    var Bs = ts(2829),
      bs = ts(8556);
    const cs = 2;
    class Ks extends Error {
      stage;
      constructor(ss, Cs) {
        super((0, Bs.F)(ss, Cs), {
          cause: Cs
        }), this.name = "BloxdRecorderWasmError", this.stage = ss
      }
    }
    let Rs = null;
    const Ls = function(ss) {
      let Cs = null,
        ts = null,
        ks = null,
        os = null;
      const Es = async () => {
        let ts = null;
        try {
          return ts = Cs ??= (0, Bs.I)(ss.url(), (0, bs.d)(ss.name)), await ts
        } catch (ks) {
          throw Cs === ts && (Cs = null), ss.error((0, Bs.N)(ks), ks)
        }
      };
      return {
        load: () => {
          if (os) return Promise.reject(os);
          if (ts) return ts;
          const Cs = (async () => {
            const Cs = await Es();
            try {
              await ss.init(Cs)
            } catch (ts) {
              throw ss.error("instantiate", ts)
            }
            return ss.bindings
          })();
          ts = Cs, ks = Cs;
          const Ps = () => {
            ks === Cs && (ks = null)
          };
          return Cs.then(Ps, (() => {
            Ps(), ts === Cs && (ts = null)
          })), Cs
        },
        prefetch: async () => {
          os || ts || await Es()
        },
        markTrapped: Cs => (os ??= ss.error("call", Cs), os),
        unload: () => {
          os || !ss.reset || ks || (ss.reset(), ts = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new ts.U(ts(67183)),
      init: async ss => {
        await as({
          module_or_path: ss
        }), Rs = zs()
      },
      bindings: ks,
      error: (ss, Cs) => new Ks(ss, Cs),
      reset: () => {
        Fs(), Rs = null
      }
    });

    function gs() {
      return Ls.load()
    }

    function Us() {
      return Ls.prefetch()
    }

    function ys(ss) {
      return Ls.markTrapped(ss)
    }

    function Ws() {
      Ls.unload()
    }

    function is() {
      return Rs?.buffer.byteLength ?? 0
    }
  },
  8556: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(2829);
    const os = {
      bloxd_wasm: () => "03ca560c2028688e79161ae3ca5d75f36916b3fbe38136a3e8387791f2a99262",
      bloxd_wasm_client: () => "d8cfd2c152402d4d676162884830f651454a7ec308275e1bbb1c524894cff1ce",
      bloxd_wasm_workers: () => "093fdbd078cacbfc2ade74881e5685452306eab850086aa9a7e138f65dc86bbc",
      bloxd_wasm_models: () => "402f4697e0afdc737c65edff1abcee804e4b878a7075cd7bf4aa26c3e8f382cf",
      bloxd_wasm_webgpu: () => "ace36ee56f85d7d3c8b8948fd33c2faa85cc81a6031364597711f33db51de05f",
      bloxd_wasm_webgl: () => "f3ef1f075953b0a7ae4a066e945d2c5751c2ed20cfc384c992c1ae2742bca8f6",
      bloxd_wasm_webgl1: () => "2505eb3e426a9a99013e50d836034412f9bf1ea0660bf74c17319e92987ddf01",
      bloxd_wasm_replay: () => "a4a723931046a91942ed37d4ac3609bc51a81abe5bcc237c53d11569ad52f102",
      bloxd_wasm_recorder: () => "0f1a07f23e273b8f2aad9c484c05a3bae964c5433703c013eafa528122a06a3a",
      bloxd_wasm_anim: () => "8b87fc6b94dbb3e7f459a9d904d212a3f353c716394eaf027dc56f3c6896f6c4",
      bloxd_wasm_textures: () => "1964f4fde3e524aa0a965d5fe37131b0ed341c2fd6ac01a6ef7b59a009293a6c",
      bloxd_wasm_shader_pack: () => "45c76e16e8fb1f74a368f600b1387581226bbe474b23f23e98cc3e37c2b960c2"
    };
    var Es = ts(6511);

    function Ps(ss) {
      const Cs = Object.prototype.hasOwnProperty.call(os, ss) ? os[ss]() : void 0;
      if (void 0 !== Cs) return {
        sha256: Cs,
        onMismatch: Es.F
      };
      throw new ks.i(`${ss} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);