export const id = 5;
export const ids = [5];
export const modules = {
  44082: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bloxd_wasm_anim_bg.bc99cfcbb084ec8b4d6f.wasm"
  },
  44076: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      BloxdAnimWasmError: () => xs,
      compileAnimationPackInWasm: () => Vs
    });
    var Ts = {};

    function ws(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = es(ss, Ls.n0ac),
        ls = ds,
        Fs = es(Qs, Ls.n0ac),
        vs = ds,
        Us = es(fs, Ls.n0ac),
        Hs = ds,
        as = es(Ts, Ls.n0ac),
        Os = ds,
        As = es(ws, Ls.n0ac),
        Ms = ds;
      var ns = ys(Ds) ? 0 : function(ss, Qs) {
          const fs = Qs(1 * ss.length, 1) >>> 0;
          return Bs().set(ss, fs / 1), ds = ss.length, fs
        }(Ds, Ls.n0ac),
        cs = ds;
      const Gs = Ls.W8nZ(Ks, ls, Fs, vs, Us, Hs, as, Os, As, Ms, ns, cs);
      if (Gs[3]) throw Ns(Gs[2]);
      var Cs, ks, hs = (Cs = Gs[0], ks = Gs[1], Cs >>>= 0, Bs().subarray(Cs / 1, Cs / 1 + ks)).slice();
      return Ls.YQnX(Gs[0], 1 * Gs[1], 1), hs
    }

    function Ds(ss, Qs) {
      const fs = ns(ss, Ls.n0ac, Ls.S3G2),
        Ts = ds,
        ws = Ls.qIGH(fs, Ts, Qs);
      if (ws[1]) throw Ns(ws[0])
    }

    function Ks() {
      Ls.gBRt()
    }

    function ls() {
      return {
        __proto__: null,
        QefG: {
          __proto__: null,
          nAfS: function(ss, Qs) {
            return Fs(Error(Hs(ss, Qs)))
          },
          qMjd: function(ss, Qs) {
            const fs = Os(Qs),
              Ts = "string" === typeof fs ? fs : void 0;
            var ws = ys(Ts) ? 0 : ns(Ts, Ls.n0ac, Ls.S3G2),
              Ds = ds;
            Us().setInt32(ss + 4, Ds, !0), Us().setInt32(ss + 0, ws, !0)
          },
          TiPf: function(ss, Qs) {
            throw new Error(Hs(ss, Qs))
          },
          zWjU: function(ss, Qs) {
            console.error(Hs(ss, Qs))
          },
          lhoA: function(ss) {
            Ns(ss)
          }
        }
      }
    }

    function Fs(ss) {
      Ms === As.length && As.push(As.length + 1);
      const Qs = Ms;
      return Ms = As[Qs], As[Qs] = ss, Qs
    }
    fs.r(Ts), fs.d(Ts, {
      nls: () => ws,
      ll: () => Ds,
      default: () => us,
      initSync: () => rs,
      OF: () => Ks
    });
    let vs = null;

    function Us() {
      return null !== vs && vs.buffer === Ls.memory.buffer || (vs = new DataView(Ls.memory.buffer)), vs
    }

    function Hs(ss, Qs) {
      return function(ss, Qs) {
        Cs += Qs, Cs >= Gs && (cs = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), cs.decode(), Cs = Qs);
        return cs.decode(Bs().subarray(ss, ss + Qs))
      }(ss >>> 0, Qs)
    }
    let as = null;

    function Bs() {
      return null !== as && 0 !== as.byteLength || (as = new Uint8Array(Ls.memory.buffer)), as
    }

    function Os(ss) {
      return As[ss]
    }
    let As = new Array(1024).fill(void 0);
    As.push(void 0, null, !0, !1);
    let Ms = As.length;

    function ys(ss) {
      return void 0 === ss || null === ss
    }

    function es(ss, Qs) {
      const fs = Qs(4 * ss.length, 4) >>> 0,
        Ts = Us();
      for (let ws = 0; ws < ss.length; ws++) Ts.setUint32(fs + 4 * ws, Fs(ss[ws]), !0);
      return ds = ss.length, fs
    }

    function ns(ss, Qs, fs) {
      if (void 0 === fs) {
        const fs = ks.encode(ss),
          Ts = Qs(fs.length, 1) >>> 0;
        return Bs().subarray(Ts, Ts + fs.length).set(fs), ds = fs.length, Ts
      }
      let Ts = ss.length,
        ws = Qs(Ts, 1) >>> 0;
      const Ds = Bs();
      let Ks = 0;
      for (; Ks < Ts; Ks++) {
        const Qs = ss.charCodeAt(Ks);
        if (Qs > 127) break;
        Ds[ws + Ks] = Qs
      }
      if (Ks !== Ts) {
        0 !== Ks && (ss = ss.slice(Ks)), ws = fs(ws, Ts, Ts = Ks + 3 * ss.length, 1) >>> 0;
        const Qs = Bs().subarray(ws + Ks, ws + Ts);
        Ks += ks.encodeInto(ss, Qs).written, ws = fs(ws, Ts, Ks, 1) >>> 0
      }
      return ds = Ks, ws
    }

    function Ns(ss) {
      const Qs = Os(ss);
      return function(ss) {
        ss < 1028 || (As[ss] = Ms, Ms = ss)
      }(ss), Qs
    }
    let cs = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    cs.decode();
    const Gs = 2146435072;
    let Cs = 0;
    const ks = new TextEncoder;
    "encodeInto" in ks || (ks.encodeInto = function(ss, Qs) {
      const fs = ks.encode(ss);
      return Qs.set(fs), {
        read: ss.length,
        written: fs.length
      }
    });
    let hs, Zs, Ls, ds = 0;

    function ts(ss, Qs) {
      return Zs = ss, Ls = ss.exports, hs = Qs, vs = null, as = null, Ls.f5aQ(), Ls
    }

    function rs(ss) {
      if (void 0 !== Ls) return Ls;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qs = ls();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return ts(new WebAssembly.Instance(ss, Qs), ss)
    }
    async function us(ss) {
      if (void 0 !== Ls) return Ls;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Qs = ls();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: fs,
        module: Ts
      } = await async function(ss, Qs) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, Qs)
          } catch (fs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw fs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", fs)
          }
          const Ts = await ss.arrayBuffer();
          return await WebAssembly.instantiate(Ts, Qs)
        } {
          const fs = await WebAssembly.instantiate(ss, Qs);
          return fs instanceof WebAssembly.Instance ? {
            instance: fs,
            module: ss
          } : fs
        }
      }(await ss, Qs);
      return ts(fs, Ts)
    }
    var Is = fs(2457),
      ps = fs(7785);
    class xs extends Error {
      stage;
      constructor(ss, Qs) {
        super((0, Is.D)(ss, Qs), {
          cause: Qs
        }), this.name = "BloxdAnimWasmError", this.stage = ss
      }
    }
    let qs = null,
      ms = null;

    function is() {
      if (ms) throw ms
    }
    async function Vs(ss, Qs, ws) {
      is();
      const Ds = await (qs ??= (async () => {
        let ss;
        try {
          ss = await (0, Is.F)(new fs.U(fs(44082)), (0, ps.c)("bloxd_wasm_anim"))
        } catch (Qs) {
          throw new xs((0, Is.N)(Qs), Qs)
        }
        try {
          await us({
            module_or_path: ss
          })
        } catch (Qs) {
          throw new xs("instantiate", Qs)
        }
        return Ts
      })(), qs.catch((() => {
        qs = null
      })), qs);
      is();
      try {
        return Ds.nls(Object.entries(ss).flat(), [...Qs.mobTypes], [...Qs.vehicleTypes], [...Qs.mobAiStates], [...Qs.playerPoses], "builtIns" in ws ? ws.builtIns : void 0)
      } catch (Ks) {
        const ss = new xs("call", Ks);
        throw Ks instanceof WebAssembly.RuntimeError && (ms = ss), ss
      }
    }
  },
  7785: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(2457);
    const ws = {
      bloxd_wasm: () => "8927a0f16150c65f747a96f466b449a982dacb9f4a98392336020af2723fdbac",
      bloxd_wasm_client: () => "709374483399e47b3811a4721f728dce1852b3a335da52bdfaaf4e96d9cd9144",
      bloxd_wasm_workers: () => "c9626ac5baded6e9506c3f58a9aa89ee959b55285292dc214b154762a0b0b946",
      bloxd_wasm_models: () => "340731d848029e512f0653bc716db991f8244735cccbfda6a491a1e29e05c456",
      bloxd_wasm_webgpu: () => "3db81f0d8fcd8737364376021ae144312ef87e88a9770dc0429f3749cbd13337",
      bloxd_wasm_webgl: () => "cf4060d31bcf3cb20497230438f4475d7ee2cefb01d2d71292bd27f280af6420",
      bloxd_wasm_webgl1: () => "38771817c517e2137d07e41c0a783b7d8130972203e1ccc0ced933ef4470ff67",
      bloxd_wasm_replay: () => "d2b96004cd5ded153a37d093b00bd813c10b62302484cd051e449df1c00e64a1",
      bloxd_wasm_recorder: () => "b1076587c7cfe693a00c4b57de5524566c3c010833eacc56ec654c768c5fa3cd",
      bloxd_wasm_anim: () => "efb39f1827bd956b52557ff357e3a08cbb2ef08dcd10c8292ca17f6f096dd5b0",
      bloxd_wasm_textures: () => "fb24f6f558c969d5dfc29dde4b76dca32669f968a8ceb9f543708b0f9bd130f0",
      bloxd_wasm_shader_pack: () => "12bc5f8c967f0781ede41d850b898845bac7d3a01c0c261c8b9bee04a53a15bb"
    };
    var Ds = fs(5802);

    function Ks(ss) {
      const Qs = Object.prototype.hasOwnProperty.call(ws, ss) ? ws[ss]() : void 0;
      if (void 0 !== Qs) return {
        sha256: Qs,
        onMismatch: Ds.y
      };
      throw new Ts.h(`${ss} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);