export const id = 5;
export const ids = [5];
export const modules = {
  45395: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bloxd_wasm_anim_bg.39f32b223497b7f45288.wasm"
  },
  45387: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      BloxdAnimWasmError: () => Rs,
      compileAnimationPackInWasm: () => ys
    });
    var ks = {};

    function os(ss, Cs, ts, ks, os, Es) {
      const Ps = ws(ss, Gs.W8X8),
        Os = as,
        zs = ws(Cs, Gs.W8X8),
        hs = as,
        ps = ws(ts, Gs.W8X8),
        xs = as,
        Ds = ws(ks, Gs.W8X8),
        fs = as,
        Hs = ws(os, Gs.W8X8),
        Ts = as;
      var Xs = Ms(Es) ? 0 : function(ss, Cs) {
          const ts = Cs(1 * ss.length, 1) >>> 0;
          return qs().set(ss, ts / 1), as = ss.length, ts
        }(Es, Gs.W8X8),
        Ss = as;
      const us = Gs.tkLA(Ps, Os, zs, hs, ps, xs, Ds, fs, Hs, Ts, Xs, Ss);
      if (us[3]) throw As(us[2]);
      var ns, vs, ls = (ns = us[0], vs = us[1], ns >>>= 0, qs().subarray(ns / 1, ns / 1 + vs)).slice();
      return Gs.Dnwp(us[0], 1 * us[1], 1), ls
    }

    function Es(ss, Cs) {
      const ts = Xs(ss, Gs.W8X8, Gs.uLqM),
        ks = as,
        os = Gs.ptW3(ts, ks, Cs);
      if (os[1]) throw As(os[0])
    }

    function Ps() {
      Gs.nrlm()
    }

    function Os() {
      return {
        __proto__: null,
        DRcQ: {
          __proto__: null,
          hI8D: function(ss, Cs) {
            return zs(Error(xs(ss, Cs)))
          },
          V8Tp: function(ss, Cs) {
            const ts = fs(Cs),
              ks = "string" === typeof ts ? ts : void 0;
            var os = Ms(ks) ? 0 : Xs(ks, Gs.W8X8, Gs.uLqM),
              Es = as;
            ps().setInt32(ss + 4, Es, !0), ps().setInt32(ss + 0, os, !0)
          },
          ICA7: function(ss, Cs) {
            throw new Error(xs(ss, Cs))
          },
          E0NR: function(ss, Cs) {
            console.error(xs(ss, Cs))
          },
          PInp: function(ss) {
            As(ss)
          }
        }
      }
    }

    function zs(ss) {
      Ts === Hs.length && Hs.push(Hs.length + 1);
      const Cs = Ts;
      return Ts = Hs[Cs], Hs[Cs] = ss, Cs
    }
    ts.r(ks), ts.d(ks, {
      Ahs: () => os,
      TO: () => Es,
      default: () => bs,
      initSync: () => Bs,
      NO: () => Ps
    });
    let hs = null;

    function ps() {
      return null !== hs && hs.buffer === Gs.memory.buffer || (hs = new DataView(Gs.memory.buffer)), hs
    }

    function xs(ss, Cs) {
      return function(ss, Cs) {
        ns += Cs, ns >= us && (Ss = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ss.decode(), ns = Cs);
        return Ss.decode(qs().subarray(ss, ss + Cs))
      }(ss >>> 0, Cs)
    }
    let Ds = null;

    function qs() {
      return null !== Ds && 0 !== Ds.byteLength || (Ds = new Uint8Array(Gs.memory.buffer)), Ds
    }

    function fs(ss) {
      return Hs[ss]
    }
    let Hs = new Array(1024).fill(void 0);
    Hs.push(void 0, null, !0, !1);
    let Ts = Hs.length;

    function Ms(ss) {
      return void 0 === ss || null === ss
    }

    function ws(ss, Cs) {
      const ts = Cs(4 * ss.length, 4) >>> 0,
        ks = ps();
      for (let os = 0; os < ss.length; os++) ks.setUint32(ts + 4 * os, zs(ss[os]), !0);
      return as = ss.length, ts
    }

    function Xs(ss, Cs, ts) {
      if (void 0 === ts) {
        const ts = vs.encode(ss),
          ks = Cs(ts.length, 1) >>> 0;
        return qs().subarray(ks, ks + ts.length).set(ts), as = ts.length, ks
      }
      let ks = ss.length,
        os = Cs(ks, 1) >>> 0;
      const Es = qs();
      let Ps = 0;
      for (; Ps < ks; Ps++) {
        const Cs = ss.charCodeAt(Ps);
        if (Cs > 127) break;
        Es[os + Ps] = Cs
      }
      if (Ps !== ks) {
        0 !== Ps && (ss = ss.slice(Ps)), os = ts(os, ks, ks = Ps + 3 * ss.length, 1) >>> 0;
        const Cs = qs().subarray(os + Ps, os + ks);
        Ps += vs.encodeInto(ss, Cs).written, os = ts(os, ks, Ps, 1) >>> 0
      }
      return as = Ps, os
    }

    function As(ss) {
      const Cs = fs(ss);
      return function(ss) {
        ss < 1028 || (Hs[ss] = Ts, Ts = ss)
      }(ss), Cs
    }
    let Ss = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ss.decode();
    const us = 2146435072;
    let ns = 0;
    const vs = new TextEncoder;
    "encodeInto" in vs || (vs.encodeInto = function(ss, Cs) {
      const ts = vs.encode(ss);
      return Cs.set(ts), {
        read: ss.length,
        written: ts.length
      }
    });
    let ls, Vs, Gs, as = 0;

    function Fs(ss, Cs) {
      return Vs = ss, Gs = ss.exports, ls = Cs, hs = null, Ds = null, Gs.yOy6(), Gs
    }

    function Bs(ss) {
      if (void 0 !== Gs) return Gs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Cs = Os();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Fs(new WebAssembly.Instance(ss, Cs), ss)
    }
    async function bs(ss) {
      if (void 0 !== Gs) return Gs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Cs = Os();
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
      return Fs(ts, ks)
    }
    var cs = ts(2829),
      Ks = ts(8556);
    class Rs extends Error {
      stage;
      constructor(ss, Cs) {
        super((0, cs.F)(ss, Cs), {
          cause: Cs
        }), this.name = "BloxdAnimWasmError", this.stage = ss
      }
    }
    let Ls = null,
      gs = null;

    function Us() {
      if (gs) throw gs
    }
    async function ys(ss, Cs, os) {
      Us();
      const Es = await (Ls ??= (async () => {
        let ss;
        try {
          ss = await (0, cs.I)(new ts.U(ts(45395)), (0, Ks.d)("bloxd_wasm_anim"))
        } catch (Cs) {
          throw new Rs((0, cs.N)(Cs), Cs)
        }
        try {
          await bs({
            module_or_path: ss
          })
        } catch (Cs) {
          throw new Rs("instantiate", Cs)
        }
        return ks
      })(), Ls.catch((() => {
        Ls = null
      })), Ls);
      Us();
      try {
        return Es.Ahs(Object.entries(ss).flat(), [...Cs.mobTypes], [...Cs.vehicleTypes], [...Cs.mobAiStates], [...Cs.playerPoses], "builtIns" in os ? os.builtIns : void 0)
      } catch (Ps) {
        const ss = new Rs("call", Ps);
        throw Ps instanceof WebAssembly.RuntimeError && (gs = ss), ss
      }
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