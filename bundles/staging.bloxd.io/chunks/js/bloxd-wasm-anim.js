export const id = 5;
export const ids = [5];
export const modules = {
  45339: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bloxd_wasm_anim_bg.b853271c233e7443cc61.wasm"
  },
  45337: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      BloxdAnimWasmError: () => Ls,
      compileAnimationPackInWasm: () => fs
    });
    var Ps = {};

    function as(ss, Ms, qs, Ps, as, Ys) {
      const bs = ts(ss, ps.Kgw7),
        gs = Hs,
        vs = ts(Ms, ps.Kgw7),
        Fs = Hs,
        zs = ts(qs, ps.Kgw7),
        Xs = Hs,
        ds = ts(Ps, ps.Kgw7),
        Bs = Hs,
        Os = ts(as, ps.Kgw7),
        is = Hs;
      var Gs = Ds(Ys) ? 0 : function(ss, Ms) {
          const qs = Ms(1 * ss.length, 1) >>> 0;
          return os().set(ss, qs / 1), Hs = ss.length, qs
        }(Ys, ps.Kgw7),
        Us = Hs;
      const Qs = ps.O2uU(bs, gs, vs, Fs, zs, Xs, ds, Bs, Os, is, Gs, Us);
      if (Qs[3]) throw Zs(Qs[2]);
      var Ws, Es, cs = (Ws = Qs[0], Es = Qs[1], Ws >>>= 0, os().subarray(Ws / 1, Ws / 1 + Es)).slice();
      return ps.IsOT(Qs[0], 1 * Qs[1], 1), cs
    }

    function Ys(ss, Ms) {
      const qs = Gs(ss, ps.Kgw7, ps.bORm),
        Ps = Hs,
        as = ps.OiES(qs, Ps, Ms);
      if (as[1]) throw Zs(as[0])
    }

    function bs() {
      ps.EYSl()
    }

    function gs() {
      return {
        __proto__: null,
        Abql: {
          __proto__: null,
          Wsk4: function(ss, Ms) {
            return vs(Error(Xs(ss, Ms)))
          },
          lZYX: function(ss, Ms) {
            const qs = Bs(Ms),
              Ps = "string" === typeof qs ? qs : void 0;
            var as = Ds(Ps) ? 0 : Gs(Ps, ps.Kgw7, ps.bORm),
              Ys = Hs;
            zs().setInt32(ss + 4, Ys, !0), zs().setInt32(ss + 0, as, !0)
          },
          ss4m: function(ss, Ms) {
            throw new Error(Xs(ss, Ms))
          },
          WO6a: function(ss, Ms) {
            console.error(Xs(ss, Ms))
          },
          UrSw: function(ss) {
            Zs(ss)
          }
        }
      }
    }

    function vs(ss) {
      is === Os.length && Os.push(Os.length + 1);
      const Ms = is;
      return is = Os[Ms], Os[Ms] = ss, Ms
    }
    qs.r(Ps), qs.d(Ps, {
      XFs: () => as,
      EX: () => Ys,
      default: () => Is,
      initSync: () => ns,
      cX: () => bs
    });
    let Fs = null;

    function zs() {
      return null !== Fs && Fs.buffer === ps.memory.buffer || (Fs = new DataView(ps.memory.buffer)), Fs
    }

    function Xs(ss, Ms) {
      return function(ss, Ms) {
        Ws += Ms, Ws >= Qs && (Us = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Us.decode(), Ws = Ms);
        return Us.decode(os().subarray(ss, ss + Ms))
      }(ss >>> 0, Ms)
    }
    let ds = null;

    function os() {
      return null !== ds && 0 !== ds.byteLength || (ds = new Uint8Array(ps.memory.buffer)), ds
    }

    function Bs(ss) {
      return Os[ss]
    }
    let Os = new Array(1024).fill(void 0);
    Os.push(void 0, null, !0, !1);
    let is = Os.length;

    function Ds(ss) {
      return void 0 === ss || null === ss
    }

    function ts(ss, Ms) {
      const qs = Ms(4 * ss.length, 4) >>> 0,
        Ps = zs();
      for (let as = 0; as < ss.length; as++) Ps.setUint32(qs + 4 * as, vs(ss[as]), !0);
      return Hs = ss.length, qs
    }

    function Gs(ss, Ms, qs) {
      if (void 0 === qs) {
        const qs = Es.encode(ss),
          Ps = Ms(qs.length, 1) >>> 0;
        return os().subarray(Ps, Ps + qs.length).set(qs), Hs = qs.length, Ps
      }
      let Ps = ss.length,
        as = Ms(Ps, 1) >>> 0;
      const Ys = os();
      let bs = 0;
      for (; bs < Ps; bs++) {
        const Ms = ss.charCodeAt(bs);
        if (Ms > 127) break;
        Ys[as + bs] = Ms
      }
      if (bs !== Ps) {
        0 !== bs && (ss = ss.slice(bs)), as = qs(as, Ps, Ps = bs + 3 * ss.length, 1) >>> 0;
        const Ms = os().subarray(as + bs, as + Ps);
        bs += Es.encodeInto(ss, Ms).written, as = qs(as, Ps, bs, 1) >>> 0
      }
      return Hs = bs, as
    }

    function Zs(ss) {
      const Ms = Bs(ss);
      return function(ss) {
        ss < 1028 || (Os[ss] = is, is = ss)
      }(ss), Ms
    }
    let Us = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Us.decode();
    const Qs = 2146435072;
    let Ws = 0;
    const Es = new TextEncoder;
    "encodeInto" in Es || (Es.encodeInto = function(ss, Ms) {
      const qs = Es.encode(ss);
      return Ms.set(qs), {
        read: ss.length,
        written: qs.length
      }
    });
    let cs, Ss, ps, Hs = 0;

    function Ks(ss, Ms) {
      return Ss = ss, ps = ss.exports, cs = Ms, Fs = null, ds = null, ps.b8IL(), ps
    }

    function ns(ss) {
      if (void 0 !== ps) return ps;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Ms = gs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Ks(new WebAssembly.Instance(ss, Ms), ss)
    }
    async function Is(ss) {
      if (void 0 !== ps) return ps;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Ms = gs();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: qs,
        module: Ps
      } = await async function(ss, Ms) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, Ms)
          } catch (qs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw qs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", qs)
          }
          const Ps = await ss.arrayBuffer();
          return await WebAssembly.instantiate(Ps, Ms)
        } {
          const qs = await WebAssembly.instantiate(ss, Ms);
          return qs instanceof WebAssembly.Instance ? {
            instance: qs,
            module: ss
          } : qs
        }
      }(await ss, Ms);
      return Ks(qs, Ps)
    }
    var ks = qs(2797),
      xs = qs(8334);
    class Ls extends Error {
      stage;
      constructor(ss, Ms) {
        super((0, ks.B)(ss, Ms), {
          cause: Ms
        }), this.name = "BloxdAnimWasmError", this.stage = ss
      }
    }
    let Ts = null,
      ls = null;

    function As() {
      if (ls) throw ls
    }
    async function fs(ss, Ms, as) {
      As();
      const Ys = await (Ts ??= (async () => {
        let ss;
        try {
          ss = await (0, ks.E)(new qs.U(qs(45339)), (0, xs.c)("bloxd_wasm_anim"))
        } catch (Ms) {
          throw new Ls((0, ks.I)(Ms), Ms)
        }
        try {
          await Is({
            module_or_path: ss
          })
        } catch (Ms) {
          throw new Ls("instantiate", Ms)
        }
        return Ps
      })(), Ts.catch((() => {
        Ts = null
      })), Ts);
      As();
      try {
        return Ys.XFs(Object.entries(ss).flat(), [...Ms.mobTypes], [...Ms.vehicleTypes], [...Ms.mobAiStates], [...Ms.playerPoses], "builtIns" in as ? as.builtIns : void 0)
      } catch (bs) {
        const ss = new Ls("call", bs);
        throw bs instanceof WebAssembly.RuntimeError && (ls = ss), ss
      }
    }
  },
  8334: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(2797);
    const as = {
      bloxd_wasm: () => "48be1c4938d3c595adadc0494f20a367540ccec60fa06598ea6f3b752bba69b7",
      bloxd_wasm_client: () => "4ae2ddca78434a26795cd1a70d655b657db31976d4930b797421af66a47dc2c6",
      bloxd_wasm_workers: () => "38e44a5ec948c3b460b5aa62d9028c1f78b8f37ccdbc9ab8e26d15cdda7afaac",
      bloxd_wasm_models: () => "05fca761815eedf618dc64db75d0169d2c919292795f8cb48f88756513e5841b",
      bloxd_wasm_webgpu: () => "ec095a0b640e9faf72a446929ee0e33252a3138b169ec0d0e347d1804614074a",
      bloxd_wasm_webgl: () => "2aa42a672f99462efdcf87f1c49e72abf56ce0f646bd809c20d993d0474cb0f0",
      bloxd_wasm_webgl1: () => "250fb336e46560713346b014ac8493b3174babaca6d66fb568c4f19be595084c",
      bloxd_wasm_replay: () => "22a95994381b2cd0726ea4d562c6d37a6ffa1c153efdca927d753a74367a998d",
      bloxd_wasm_recorder: () => "aec4d7e71137a8dbcd871ed46c49602b2ae9f707edb94e07eb42a1d39b8084bf",
      bloxd_wasm_anim: () => "93596a4c48d47618f6a57790e7d9d1c6c3dc61489334a3ab3bbe76e8b71be750",
      bloxd_wasm_textures: () => "e976dc8c974ceb2f25f0d3827452610b281609ff2be1537b7bee68fdcd339558",
      bloxd_wasm_shader_pack: () => "7065086bc1f68ebd286319b0ce63d213d2f93376f0024736806b3573c7bbea71"
    };
    var Ys = qs(6364);

    function bs(ss) {
      const Ms = Object.prototype.hasOwnProperty.call(as, ss) ? as[ss]() : void 0;
      if (void 0 !== Ms) return {
        sha256: Ms,
        onMismatch: Ys.v
      };
      throw new Ps.g(`${ss} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);