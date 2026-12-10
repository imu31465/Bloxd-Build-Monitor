export const id = 5;
export const ids = [5];
export const modules = {
  46314: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bloxd_wasm_anim_bg.d3fc4e7b152986d310c1.wasm"
  },
  46308: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      BloxdAnimWasmError: () => Ss,
      compileAnimationPackInWasm: () => Vs
    });
    var us = {};

    function ns(ss, ws, Gs, us, ns, cs) {
      const Es = ls(ss, Os.lVsv),
        Ks = Is,
        bs = ls(ws, Os.lVsv),
        os = Is,
        Zs = ls(Gs, Os.lVsv),
        Us = Is,
        Ps = ls(us, Os.lVsv),
        qs = Is,
        ks = ls(ns, Os.lVsv),
        Qs = Is;
      var Cs = Ms(cs) ? 0 : function(ss, ws) {
          const Gs = ws(1 * ss.length, 1) >>> 0;
          return xs().set(ss, Gs / 1), Is = ss.length, Gs
        }(cs, Os.lVsv),
        gs = Is;
      const rs = Os.zi0x(Es, Ks, bs, os, Zs, Us, Ps, qs, ks, Qs, Cs, gs);
      if (rs[3]) throw ms(rs[2]);
      var Ds, ys, Fs = (Ds = rs[0], ys = rs[1], Ds >>>= 0, xs().subarray(Ds / 1, Ds / 1 + ys)).slice();
      return Os.FpzT(rs[0], 1 * rs[1], 1), Fs
    }

    function cs(ss, ws) {
      const Gs = Cs(ss, Os.lVsv, Os.tNSU),
        us = Is,
        ns = Os.oG7i(Gs, us, ws);
      if (ns[1]) throw ms(ns[0])
    }

    function Es() {
      Os.d5Ll()
    }

    function Ks() {
      return {
        __proto__: null,
        URe7: {
          __proto__: null,
          F873: function(ss, ws) {
            return bs(Error(Us(ss, ws)))
          },
          sZnU: function(ss, ws) {
            const Gs = qs(ws),
              us = "string" === typeof Gs ? Gs : void 0;
            var ns = Ms(us) ? 0 : Cs(us, Os.lVsv, Os.tNSU),
              cs = Is;
            Zs().setInt32(ss + 4, cs, !0), Zs().setInt32(ss + 0, ns, !0)
          },
          esEm: function(ss, ws) {
            throw new Error(Us(ss, ws))
          },
          HgrV: function(ss, ws) {
            console.error(Us(ss, ws))
          },
          P6oE: function(ss) {
            ms(ss)
          }
        }
      }
    }

    function bs(ss) {
      Qs === ks.length && ks.push(ks.length + 1);
      const ws = Qs;
      return Qs = ks[ws], ks[ws] = ss, ws
    }
    Gs.r(us), Gs.d(us, {
      zjs: () => ns,
      HE: () => cs,
      default: () => Hs,
      initSync: () => Bs,
      Do: () => Es
    });
    let os = null;

    function Zs() {
      return null !== os && os.buffer === Os.memory.buffer || (os = new DataView(Os.memory.buffer)), os
    }

    function Us(ss, ws) {
      return function(ss, ws) {
        Ds += ws, Ds >= rs && (gs = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), gs.decode(), Ds = ws);
        return gs.decode(xs().subarray(ss, ss + ws))
      }(ss >>> 0, ws)
    }
    let Ps = null;

    function xs() {
      return null !== Ps && 0 !== Ps.byteLength || (Ps = new Uint8Array(Os.memory.buffer)), Ps
    }

    function qs(ss) {
      return ks[ss]
    }
    let ks = new Array(1024).fill(void 0);
    ks.push(void 0, null, !0, !1);
    let Qs = ks.length;

    function Ms(ss) {
      return void 0 === ss || null === ss
    }

    function ls(ss, ws) {
      const Gs = ws(4 * ss.length, 4) >>> 0,
        us = Zs();
      for (let ns = 0; ns < ss.length; ns++) us.setUint32(Gs + 4 * ns, bs(ss[ns]), !0);
      return Is = ss.length, Gs
    }

    function Cs(ss, ws, Gs) {
      if (void 0 === Gs) {
        const Gs = ys.encode(ss),
          us = ws(Gs.length, 1) >>> 0;
        return xs().subarray(us, us + Gs.length).set(Gs), Is = Gs.length, us
      }
      let us = ss.length,
        ns = ws(us, 1) >>> 0;
      const cs = xs();
      let Es = 0;
      for (; Es < us; Es++) {
        const ws = ss.charCodeAt(Es);
        if (ws > 127) break;
        cs[ns + Es] = ws
      }
      if (Es !== us) {
        0 !== Es && (ss = ss.slice(Es)), ns = Gs(ns, us, us = Es + 3 * ss.length, 1) >>> 0;
        const ws = xs().subarray(ns + Es, ns + us);
        Es += ys.encodeInto(ss, ws).written, ns = Gs(ns, us, Es, 1) >>> 0
      }
      return Is = Es, ns
    }

    function ms(ss) {
      const ws = qs(ss);
      return function(ss) {
        ss < 1028 || (ks[ss] = Qs, Qs = ss)
      }(ss), ws
    }
    let gs = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    gs.decode();
    const rs = 2146435072;
    let Ds = 0;
    const ys = new TextEncoder;
    "encodeInto" in ys || (ys.encodeInto = function(ss, ws) {
      const Gs = ys.encode(ss);
      return ws.set(Gs), {
        read: ss.length,
        written: Gs.length
      }
    });
    let Fs, zs, Os, Is = 0;

    function es(ss, ws) {
      return zs = ss, Os = ss.exports, Fs = ws, os = null, Ps = null, Os.X8Fb(), Os
    }

    function Bs(ss) {
      if (void 0 !== Os) return Os;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ws = Ks();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return es(new WebAssembly.Instance(ss, ws), ss)
    }
    async function Hs(ss) {
      if (void 0 !== Os) return Os;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ws = Ks();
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
      return es(Gs, us)
    }
    var Ts = Gs(3021),
      hs = Gs(8883);
    class Ss extends Error {
      stage;
      constructor(ss, ws) {
        super((0, Ts.v)(ss, ws), {
          cause: ws
        }), this.name = "BloxdAnimWasmError", this.stage = ss
      }
    }
    let ts = null,
      Rs = null;

    function Ws() {
      if (Rs) throw Rs
    }
    async function Vs(ss, ws, ns) {
      Ws();
      const cs = await (ts ??= (async () => {
        let ss;
        try {
          ss = await (0, Ts.z)(new Gs.U(Gs(46314)), (0, hs.e)("bloxd_wasm_anim", "optional"))
        } catch (ws) {
          throw new Ss((0, Ts.H)(ws), ws)
        }
        try {
          await Hs({
            module_or_path: ss
          })
        } catch (ws) {
          throw new Ss("instantiate", ws)
        }
        return us
      })(), ts.catch((() => {
        ts = null
      })), ts);
      Ws();
      try {
        return cs.zjs(Object.entries(ss).flat(), [...ws.mobTypes], [...ws.vehicleTypes], [...ws.mobAiStates], [...ws.playerPoses], "builtIns" in ns ? ns.builtIns : void 0)
      } catch (Es) {
        const ss = new Ss("call", Es);
        throw Es instanceof WebAssembly.RuntimeError && (Rs = ss), ss
      }
    }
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
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);