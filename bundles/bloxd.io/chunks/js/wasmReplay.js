export const id = 85;
export const ids = [85];
export const modules = {
  67188: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bloxd_wasm_replay_bg.d986757c04723f8a5641.wasm"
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
  },
  67186: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      BloxdReplayWasmError: () => Ks,
      loadReplayModule: () => is,
      markReplayTrapped: () => Qs,
      replayMemoryBytes: () => Zs,
      unloadReplayModule: () => rs
    });
    var ks = {};
    ts.r(ks), ts.d(ks, {
      Lhs: () => os,
      Exs: () => Bs,
      TO: () => Es,
      default: () => Fs,
      initSync: () => as,
      NO: () => Ps,
      Szs: () => Os,
      Uhs: () => zs
    });
    class os {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ps.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ls.zJCw(ss, 0)
      }
      Whs(ss, Cs, ts, ks, os, Es) {
        ls.ucaw(this.__wbg_ptr, ss, Cs, ts, ks, os, Es)
      }
      close() {
        ls.KmjU(this.__wbg_ptr)
      }
      crop(ss, Cs) {
        ls.nbx6(this.__wbg_ptr, ss, Cs)
      }
      Qhs(ss, Cs) {
        ls.IEzK(this.__wbg_ptr, ss, Cs)
      }
      Ihs() {
        return ls.YTvU(this.__wbg_ptr) >>> 0
      }
      Jhs() {
        return ls.pv7w(this.__wbg_ptr) >>> 0
      }
      Yhs() {
        return ls.ZfQD(this.__wbg_ptr) >>> 0
      }
      dhs() {
        return ls.kTgX(this.__wbg_ptr) >>> 0
      }
      Zhs(ss, Cs) {
        ls.lbMz(this.__wbg_ptr, ss, Cs)
      }
      constructor() {
        const ss = ls.WkNJ();
        return this.__wbg_ptr = ss, ps.register(this, this.__wbg_ptr, this), this
      }
      open() {
        ls.vIRW(this.__wbg_ptr)
      }
      bhs() {
        return ls.uMFF(this.__wbg_ptr) >>> 0
      }
      pause() {
        ls.jWVt(this.__wbg_ptr)
      }
      play() {
        ls.yFvn(this.__wbg_ptr)
      }
      save() {
        return ls.cU5t(this.__wbg_ptr) >>> 0
      }
      ehs() {
        ls.qPZL(this.__wbg_ptr)
      }
      seek(ss, Cs) {
        ls.r3tr(this.__wbg_ptr, ss, Cs)
      }
      mhs(ss) {
        ls.qNLT(this.__wbg_ptr, ss)
      }
      ihs(ss, Cs) {
        const ts = function(ss, Cs) {
            const ts = Cs(8 * ss.length, 8) >>> 0;
            return function() {
              null !== Ds && 0 !== Ds.byteLength || (Ds = new Float64Array(ls.memory.buffer));
              return Ds
            }().set(ss, ts / 8), Vs = ss.length, ts
          }(Cs, ls.V9Cz),
          ks = Vs;
        ls.sWwP(this.__wbg_ptr, ss, ts, ks)
      }
      yhs(ss, Cs) {
        ls.wK2p(this.__wbg_ptr, ss, Cs)
      }
      Nhs(ss) {
        ls.am9N(this.__wbg_ptr, ss)
      }
      stage(ss) {
        return ls.zQka(this.__wbg_ptr, ss) >>> 0
      }
      step(ss, Cs) {
        return ls.X8ii(this.__wbg_ptr, ss, Cs) >>> 0
      }
    }

    function Es(ss, Cs) {
      const ts = function(ss, Cs, ts) {
          if (void 0 === ts) {
            const ts = us.encode(ss),
              ks = Cs(ts.length, 1) >>> 0;
            return Hs().subarray(ks, ks + ts.length).set(ts), Vs = ts.length, ks
          }
          let ks = ss.length,
            os = Cs(ks, 1) >>> 0;
          const Es = Hs();
          let Ps = 0;
          for (; Ps < ks; Ps++) {
            const Cs = ss.charCodeAt(Ps);
            if (Cs > 127) break;
            Es[os + Ps] = Cs
          }
          if (Ps !== ks) {
            0 !== Ps && (ss = ss.slice(Ps)), os = ts(os, ks, ks = Ps + 3 * ss.length, 1) >>> 0;
            const Cs = Hs().subarray(os + Ps, os + ks);
            Ps += us.encodeInto(ss, Cs).written, os = ts(os, ks, Ps, 1) >>> 0
          }
          return Vs = Ps, os
        }(ss, ls.V9Cz, ls.YNOo),
        ks = Vs,
        os = ls.rRZQ(ts, ks, Cs);
      if (os[1]) throw ws(os[0])
    }

    function Ps() {
      ls.QePj()
    }

    function Os() {
      return ls.plEq() >>> 0
    }

    function zs() {
      return ws(ls.kTZj())
    }

    function hs() {
      return {
        __proto__: null,
        iu0o: {
          __proto__: null,
          Met1: function(ss, Cs) {
            return xs(Error(qs(ss, Cs)))
          },
          tNl7: function() {
            return xs(ls.memory)
          },
          zLRM: function(ss, Cs) {
            throw new Error(qs(ss, Cs))
          },
          tlQb: function(ss, Cs) {
            console.error(qs(ss, Cs))
          },
          rXbY: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (os.prototype[Symbol.dispose] = os.prototype.free);
    const ps = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => ls?.__wbg_replaymodule_free(ss, 1)));

    function xs(ss) {
      Ms === Ts.length && Ts.push(Ts.length + 1);
      const Cs = Ms;
      return Ms = Ts[Cs], Ts[Cs] = ss, Cs
    }
    let Ds = null;

    function qs(ss, Cs) {
      return function(ss, Cs) {
        Ss += Cs, Ss >= As && (Xs = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Xs.decode(), Ss = Cs);
        return Xs.decode(Hs().subarray(ss, ss + Cs))
      }(ss >>> 0, Cs)
    }
    let fs = null;

    function Hs() {
      return null !== fs && 0 !== fs.byteLength || (fs = new Uint8Array(ls.memory.buffer)), fs
    }
    let Ts = new Array(1024).fill(void 0);
    Ts.push(void 0, null, !0, !1);
    let Ms = Ts.length;

    function ws(ss) {
      const Cs = function(ss) {
        return Ts[ss]
      }(ss);
      return function(ss) {
        ss < 1028 || (Ts[ss] = Ms, Ms = ss)
      }(ss), Cs
    }
    let Xs = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Xs.decode();
    const As = 2146435072;
    let Ss = 0;
    const us = new TextEncoder;
    "encodeInto" in us || (us.encodeInto = function(ss, Cs) {
      const ts = us.encode(ss);
      return Cs.set(ts), {
        read: ss.length,
        written: ts.length
      }
    });
    let ns, vs, ls, Vs = 0;

    function Gs(ss, Cs) {
      return vs = ss, ls = ss.exports, ns = Cs, Ds = null, fs = null, ls.jDun(), ls
    }

    function as(ss) {
      if (void 0 !== ls) return ls;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Cs = hs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Gs(new WebAssembly.Instance(ss, Cs), ss)
    }
    async function Fs(ss) {
      if (void 0 !== ls) return ls;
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
      return Gs(ts, ks)
    }

    function Bs() {
      ls = void 0, vs = void 0, Ds = null, fs = null, Ts = new Array(1024).fill(void 0), Ts.push(void 0, null, !0, !1), Ms = Ts.length
    }
    var bs = ts(2829),
      cs = ts(8556);
    class Ks extends Error {
      stage;
      constructor(ss, Cs) {
        super((0, bs.F)(ss, Cs), {
          cause: Cs
        }), this.name = "BloxdReplayWasmError", this.stage = ss
      }
    }
    let Rs = null,
      Ls = null,
      gs = Promise.resolve(),
      Us = 0,
      ys = null,
      Ws = null;

    function is() {
      if (Ws) return Promise.reject(Ws);
      if (Ls) return Ls;
      const ss = Us,
        Cs = gs,
        os = (async () => {
          let os;
          await Cs, Rs ??= (0, bs.I)(new ts.U(ts(67188)), (0, cs.d)("bloxd_wasm_replay"));
          try {
            os = await Rs
          } catch (Es) {
            throw Rs = null, new Ks((0, bs.N)(Es), Es)
          }
          if (ss !== Us) throw new Ks("instantiate", new Error("unloaded while loading"));
          try {
            await Fs({
              module_or_path: os
            })
          } catch (Es) {
            throw Bs(), new Ks("instantiate", Es)
          }
          if (ss !== Us) throw Bs(), new Ks("instantiate", new Error("unloaded while loading"));
          return ys = zs(), ks
        })();
      return Ls = os, gs = os.catch((() => {})), os.catch((() => {
        Ls === os && (Ls = null)
      })), os
    }

    function rs() {
      Ws || Is()
    }

    function Zs() {
      return ys?.buffer.byteLength ?? 0
    }

    function Qs(ss) {
      return Ws || (Ws = new Ks("call", ss), Is()), Ws
    }

    function Is() {
      Us++, Bs(), Ls = null, ys = null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);