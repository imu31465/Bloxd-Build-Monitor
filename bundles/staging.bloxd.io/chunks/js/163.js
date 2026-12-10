export const id = 163;
export const ids = [163];
export const modules = {
  8875: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      loadPageShaderPackCompiler: () => kw
    });
    var us = {};
    Gs.r(us), Gs.d(us, {
      nJs: () => ns,
      Qp: () => cs,
      default: () => fs,
      cJs: () => Es,
      EJs: () => Ks,
      initSync: () => as,
      Do: () => bs,
      JJs: () => os,
      KJs: () => Zs,
      jJs: () => Us,
      mI: () => Ps,
      bJs: () => xs,
      Ip: () => qs,
      oJs: () => ks
    });
    class ns {
      static __wrap(ss) {
        const ws = Object.create(ns.prototype);
        return ws.__wbg_ptr = ss, Ms.register(ws, ws.__wbg_ptr, ws), ws
      }
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ms.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ps.xsw7(ss, 0)
      }
      get ZJs() {
        let ss, ws;
        try {
          const Gs = ps.YTJA(this.__wbg_ptr);
          return ss = Gs[0], ws = Gs[1], Ds(Gs[0], Gs[1])
        } finally {
          ps.cXEW(ss, ws, 1)
        }
      }
      get features() {
        const ss = ps.SHLE(this.__wbg_ptr);
        var ws = Cs(ss[0], ss[1]);
        return ps.cXEW(ss[0], 4 * ss[1], 4), ws
      }
      get hooks() {
        const ss = ps.M9hu(this.__wbg_ptr);
        var ws = ms(ss[0], ss[1]).slice();
        return ps.cXEW(ss[0], 1 * ss[1], 1), ws
      }
      mapValidationMessage(ss, ws, Gs, us, ns) {
        let cs, Es;
        try {
          const os = ps.ib84(this.__wbg_ptr, ss, ws, Gs, ls(us), ls(ns));
          var Ks = os[0],
            bs = os[1];
          if (os[3]) throw Ks = 0, bs = 0, hs(os[2]);
          return cs = Ks, Es = bs, Ds(Ks, bs)
        } finally {
          ps.cXEW(cs, Es, 1)
        }
      }
      get moduleCodes() {
        const ss = ps.wZ5m(this.__wbg_ptr);
        var ws = Cs(ss[0], ss[1]);
        return ps.cXEW(ss[0], 4 * ss[1], 4), ws
      }
      get UJs() {
        let ss, ws;
        try {
          const Gs = ps.WE8X(this.__wbg_ptr);
          return ss = Gs[0], ws = Gs[1], Ds(Gs[0], Gs[1])
        } finally {
          ps.cXEW(ss, ws, 1)
        }
      }
      get reads() {
        const ss = ps.Y7MO(this.__wbg_ptr);
        var ws = Cs(ss[0], ss[1]);
        return ps.cXEW(ss[0], 4 * ss[1], 4), ws
      }
      get validationModuleCodes() {
        const ss = ps.u766(this.__wbg_ptr);
        var ws = Cs(ss[0], ss[1]);
        return ps.cXEW(ss[0], 4 * ss[1], 4), ws
      }
      get validationModuleKeys() {
        const ss = ps.FzDh(this.__wbg_ptr);
        var ws = ms(ss[0], ss[1]).slice();
        return ps.cXEW(ss[0], 1 * ss[1], 1), ws
      }
      get variantFlags() {
        const ss = ps.KZpG(this.__wbg_ptr);
        var ws, Gs, us = (ws = ss[0], Gs = ss[1], ws >>>= 0, (null !== ys && 0 !== ys.byteLength || (ys = new Uint16Array(ps.memory.buffer)), ys).subarray(ws / 2, ws / 2 + Gs)).slice();
        return ps.cXEW(ss[0], 2 * ss[1], 2), us
      }
      get PJs() {
        let ss, ws;
        try {
          const Gs = ps.S9XF(this.__wbg_ptr);
          return ss = Gs[0], ws = Gs[1], Ds(Gs[0], Gs[1])
        } finally {
          ps.cXEW(ss, ws, 1)
        }
      }
    }

    function cs(ss, ws, Gs, us, cs, Es, Ks) {
      const bs = Ts(ss, ps.Gq5g),
        os = vs,
        Zs = Ts(ws, ps.Gq5g),
        Us = vs,
        Ps = Ts(Gs, ps.Gq5g),
        xs = vs,
        qs = Hs(us, ps.Gq5g),
        ks = vs,
        Qs = Ts(cs, ps.Gq5g),
        Ms = vs,
        ls = Ts(Es, ps.Gq5g),
        Cs = vs,
        ms = Ts(Ks, ps.Gq5g),
        gs = vs,
        rs = ps.m739(bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs);
      if (rs[2]) throw hs(rs[1]);
      return ns.__wrap(rs[0])
    }

    function Es() {
      const ss = ps.VrGP();
      var ws = Cs(ss[0], ss[1]);
      return ps.cXEW(ss[0], 4 * ss[1], 4), ws
    }

    function Ks() {
      const ss = ps.aSww();
      var ws = Cs(ss[0], ss[1]);
      return ps.cXEW(ss[0], 4 * ss[1], 4), ws
    }

    function bs() {
      ps.oAmJ()
    }

    function os(ss, ws, Gs, us, ns) {
      let cs, Es;
      try {
        const os = Ts(ss, ps.Gq5g),
          Zs = vs,
          Us = Hs(ws, ps.Gq5g),
          Ps = vs,
          xs = Ts(Gs, ps.Gq5g),
          qs = vs,
          ks = Hs(us, ps.Gq5g),
          Qs = vs,
          Ms = function(ss, ws) {
            const Gs = ws(1 * ss.length, 1) >>> 0;
            return Os().set(ss, Gs / 1), vs = ss.length, Gs
          }(ns, ps.Gq5g),
          ls = vs,
          Cs = ps.KSwR(os, Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls);
        var Ks = Cs[0],
          bs = Cs[1];
        if (Cs[3]) throw Ks = 0, bs = 0, hs(Cs[2]);
        return cs = Ks, Es = bs, Ds(Ks, bs)
      } finally {
        ps.cXEW(cs, Es, 1)
      }
    }

    function Zs() {
      let ss, ws;
      try {
        const Gs = ps.bLI8();
        return ss = Gs[0], ws = Gs[1], Ds(Gs[0], Gs[1])
      } finally {
        ps.cXEW(ss, ws, 1)
      }
    }

    function Us(ss) {
      let ws, Gs;
      try {
        const cs = ps.ricx(ss);
        var us = cs[0],
          ns = cs[1];
        if (cs[3]) throw us = 0, ns = 0, hs(cs[2]);
        return ws = us, Gs = ns, Ds(us, ns)
      } finally {
        ps.cXEW(ws, Gs, 1)
      }
    }

    function Ps() {
      return ps.kUdN() >>> 0
    }

    function xs() {
      let ss, ws;
      try {
        const Gs = ps.LQb4();
        return ss = Gs[0], ws = Gs[1], Ds(Gs[0], Gs[1])
      } finally {
        ps.cXEW(ss, ws, 1)
      }
    }

    function qs(ss, ws) {
      let Gs, us;
      try {
        const Es = Ts(ss, ps.Gq5g),
          Ks = vs,
          bs = Hs(ws, ps.Gq5g),
          os = vs,
          Zs = ps.GfnD(Es, Ks, bs, os);
        var ns = Zs[0],
          cs = Zs[1];
        if (Zs[3]) throw ns = 0, cs = 0, hs(Zs[2]);
        return Gs = ns, us = cs, Ds(ns, cs)
      } finally {
        ps.cXEW(Gs, us, 1)
      }
    }

    function ks(ss) {
      let ws, Gs;
      try {
        const cs = ps.XW2y(ls(ss));
        var us = cs[0],
          ns = cs[1];
        if (cs[3]) throw us = 0, ns = 0, hs(cs[2]);
        return ws = us, Gs = ns, Ds(us, ns)
      } finally {
        ps.cXEW(ws, Gs, 1)
      }
    }

    function Qs() {
      return {
        __proto__: null,
        vqVY: {
          __proto__: null,
          TZBb: function(ss, ws) {
            return ls(Error(Ds(ss, ws)))
          },
          rBwV: function(ss) {
            return null === Is(ss)
          },
          B6HU: function(ss) {
            return "string" === typeof Is(ss)
          },
          JqCz: function(ss, ws) {
            const Gs = Is(ws),
              us = "string" === typeof Gs ? Gs : void 0;
            var ns, cs = void 0 === (ns = us) || null === ns ? 0 : function(ss, ws, Gs) {
                if (void 0 === Gs) {
                  const Gs = Ws.encode(ss),
                    us = ws(Gs.length, 1) >>> 0;
                  return Os().subarray(us, us + Gs.length).set(Gs), vs = Gs.length, us
                }
                let us = ss.length,
                  ns = ws(us, 1) >>> 0;
                const cs = Os();
                let Es = 0;
                for (; Es < us; Es++) {
                  const ws = ss.charCodeAt(Es);
                  if (ws > 127) break;
                  cs[ns + Es] = ws
                }
                if (Es !== us) {
                  0 !== Es && (ss = ss.slice(Es)), ns = Gs(ns, us, us = Es + 3 * ss.length, 1) >>> 0;
                  const ws = Os().subarray(ns + Es, ns + us);
                  Es += Ws.encodeInto(ss, ws).written, ns = Gs(ns, us, Es, 1) >>> 0
                }
                return vs = Es, ns
              }(us, ps.Gq5g, ps.wqoy),
              Es = vs;
            rs().setInt32(ss + 4, Es, !0), rs().setInt32(ss + 0, cs, !0)
          },
          NbHm: function(ss, ws) {
            throw new Error(Ds(ss, ws))
          },
          c9of: function(ss, ws) {
            return Is(ss).charCodeAt(ws >>> 0)
          },
          HKkO: function(ss, ws) {
            console.error(Ds(ss, ws))
          },
          Exzw: function(ss) {
            return Is(ss).length
          },
          lwaX: function(ss, ws) {
            return ls(Ds(ss, ws))
          },
          Xo8K: function(ss) {
            hs(ss)
          }
        }
      }
    }
    Symbol.dispose && (ns.prototype[Symbol.dispose] = ns.prototype.free);
    const Ms = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => ps.xsw7(ss, 1)));

    function ls(ss) {
      Bs === es.length && es.push(es.length + 1);
      const ws = Bs;
      return Bs = es[ws], es[ws] = ss, ws
    }

    function Cs(ss, ws) {
      ss >>>= 0;
      const Gs = rs(),
        us = [];
      for (let ns = ss; ns < ss + 4 * ws; ns += 4) us.push(hs(Gs.getUint32(ns, !0)));
      return us
    }

    function ms(ss, ws) {
      return ss >>>= 0, Os().subarray(ss / 1, ss / 1 + ws)
    }
    let gs = null;

    function rs() {
      return null !== gs && gs.buffer === ps.memory.buffer || (gs = new DataView(ps.memory.buffer)), gs
    }

    function Ds(ss, ws) {
      return function(ss, ws) {
        Rs += ws, Rs >= ts && (Ss = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ss.decode(), Rs = ws);
        return Ss.decode(Os().subarray(ss, ss + ws))
      }(ss >>> 0, ws)
    }
    let ys = null;
    let Fs = null;
    let zs = null;

    function Os() {
      return null !== zs && 0 !== zs.byteLength || (zs = new Uint8Array(ps.memory.buffer)), zs
    }

    function Is(ss) {
      return es[ss]
    }
    let es = new Array(1024).fill(void 0);
    es.push(void 0, null, !0, !1);
    let Bs = es.length;

    function Hs(ss, ws) {
      const Gs = ws(4 * ss.length, 4) >>> 0;
      return (null !== Fs && 0 !== Fs.byteLength || (Fs = new Uint32Array(ps.memory.buffer)), Fs).set(ss, Gs / 4), vs = ss.length, Gs
    }

    function Ts(ss, ws) {
      const Gs = ws(4 * ss.length, 4) >>> 0,
        us = rs();
      for (let ns = 0; ns < ss.length; ns++) us.setUint32(Gs + 4 * ns, ls(ss[ns]), !0);
      return vs = ss.length, Gs
    }

    function hs(ss) {
      const ws = Is(ss);
      return function(ss) {
        ss < 1028 || (es[ss] = Bs, Bs = ss)
      }(ss), ws
    }
    let Ss = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ss.decode();
    const ts = 2146435072;
    let Rs = 0;
    const Ws = new TextEncoder;
    "encodeInto" in Ws || (Ws.encodeInto = function(ss, ws) {
      const Gs = Ws.encode(ss);
      return ws.set(Gs), {
        read: ss.length,
        written: Gs.length
      }
    });
    let Vs, Ls, ps, vs = 0;

    function Ys(ss, ws) {
      return Ls = ss, ps = ss.exports, Vs = ws, gs = null, ys = null, Fs = null, zs = null, ps.DgUX(), ps
    }

    function as(ss) {
      if (void 0 !== ps) return ps;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ws = Qs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Ys(new WebAssembly.Instance(ss, ws), ss)
    }
    async function fs(ss) {
      if (void 0 !== ps) return ps;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ws = Qs();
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
      return Ys(Gs, us)
    }
    var Ns = Gs(3021),
      Xs = Gs(8883);
    class As extends Error {
      stage;
      constructor(ss, ws) {
        super((0, Ns.v)(ss, ws), {
          cause: ws
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ss
      }
    }
    let ds = null,
      is = null;

    function sw() {
      return ds ? Promise.resolve(ds) : (is || (is = async function() {
        let ss;
        try {
          ss = await (0, Ns.z)(new Gs.U(Gs(8886)), (0, Xs.e)("bloxd_wasm_shader_pack", "optional"))
        } catch (ws) {
          throw new As((0, Ns.H)(ws), ws)
        }
        try {
          await fs({
            module_or_path: ss
          })
        } catch (ws) {
          throw new As("instantiate", ws)
        }
        return ds = us, ds
      }(), is.then(void 0, (() => {
        is = null
      }))), is)
    }
    var ww = Gs(8892);

    function Gw(ss) {
      let [ws, Gs, us, ns] = ss;
      const cs = {
        file: ws,
        line: Gs,
        message: us
      };
      return ns && (cs.variants = ns.map(ww.m)), cs
    }

    function uw(ss) {
      return JSON.parse(ss).map(Gw)
    }

    function nw(ss, ws) {
      if (!Number.isInteger(ss) || ss < 0 || ss > 4294967295) throw new Error(`${ws} ${ss} is not a whole number from 0 to 4294967295`);
      return ss
    }

    function Ew(ss) {
      return [ss.named.map((ss => ss.name)), Uint32Array.from(ss.named, (ss => nw(ss.id, "Texture ID")))]
    }
    const Jw = new WeakMap;
    const Kw = new WeakMap,
      jw = new WeakSet;

    function bw(ss, ws) {
      if (jw.has(ss)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return ws()
      } catch (Gs) {
        throw Gs instanceof WebAssembly.RuntimeError && jw.add(ss), Gs
      }
    }

    function ow(ss) {
      let ws = Kw.get(ss);
      if (!ws) {
        let Gs, us;
        ws = {
          Qp: (ws, Gs) => bw(ss, (() => function(ss, ws, Gs) {
            const us = ss.Qp(ws.map((ss => ss.path)), ws.map((ss => ss.source)), ...Ew(Gs), Gs.aliases.map((ss => ss.name)), Gs.aliases.map((ss => ss.texture)), Gs.aliases.map((ss => ss.kind)));
            let ns = !1;
            try {
              const ss = us.validationModuleCodes,
                ws = Array.from(us.validationModuleKeys, ((ws, Gs) => ({
                  key: (0, ww.m)(ws),
                  code: ss[Gs]
                }))),
                Gs = {
                  errors: uw(us.ZJs),
                  offInStrict: uw(us.UJs),
                  warnings: uw(us.PJs),
                  variants: (0, ww.g)(us),
                  validationModules: ws,
                  features: us.features
                };
              return ws.forEach(((ss, ws) => {
                Jw.set(ss, {
                  pack: us,
                  index: ws
                })
              })), ns = ws.length > 0, Gs
            } finally {
              ns || us.free()
            }
          }(ss, ws, Gs))),
          mapValidationMessage: (ws, Gs) => {
            const us = Jw.get(ws);
            if (!us) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Gw(JSON.parse(bw(ss, (() => us.pack.mapValidationMessage(us.index, Gs.lineNum, Gs.linePos, Gs.message, Gs.type)))))
          },
          JJs: ws => bw(ss, (() => function(ss, ws) {
            const Gs = new Int32Array(ws.length),
              us = [];
            return ws.forEach(((ss, ws) => {
              Gs[ws] = ss.variants ? ss.variants.length : -1;
              for (const Gs of ss.variants ?? []) us.push((0, ww.j)(Gs))
            })), uw(ss.JJs(ws.map((ss => ss.file)), Uint32Array.from(ws, (ss => nw(ss.line, "Diagnostic line"))), ws.map((ss => ss.message)), Gs, Uint8Array.from(us)))
          }(ss, ws))),
          Ip: ws => bw(ss, (() => ss.Ip(...Ew(ws)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Gs ??= bw(ss, (() => ss.bJs())), Gs
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return us ??= bw(ss, (() => {
              const ws = ss.EJs();
              return ss.cJs().map(((ss, Gs) => ({
                path: ss,
                source: ws[Gs]
              })))
            })), us
          },
          oJs: ws => bw(ss, (() => ss.oJs(ws))),
          resolveHeader: ws => bw(ss, (() => ss.jJs((0, ww.j)(ws)))),
          KJs: () => bw(ss, (() => ss.KJs()))
        }, Kw.set(ss, ws)
      }
      return ws
    }
    var Zw = Gs(5566),
      Uw = Gs(943),
      Pw = Gs(5187);
    const xw = "bloxdShaderPackWasmFailureReported";
    let qw = null;

    function kw() {
      return qw ??= async function() {
        if ("undefined" === typeof WebAssembly) return Qw("unsupported", "This browser has no WebAssembly"), null;
        const ss = (0, Pw.loadShaderPackTextures)().then((() => !0), (ss => (console.error("Could not load the shader pack textures, so shader packs can't run", ss), !1)));
        try {
          await (0, Uw.o)();
          const ws = await async function() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sw;
            return ow(await ss())
          }();
          return await ss ? ws : null
        } catch (ws) {
          const ss = ws instanceof Error ? ws.message : String(ws);
          return Qw(Zw.b[ws instanceof As ? ws.stage : "instantiate"], ss), null
        }
      }(), qw
    }

    function Qw(ss, ws) {
      (0, Zw.f)(xw, `Shader pack wasm ${ss}, so shader packs can't run: ${ws}`, ws, `shader_pack_${ss}`)
    }
  },
  8886: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bloxd_wasm_shader_pack_bg.1a72952afb902b2e2dac.wasm"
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
  },
  8892: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Os,
      g: () => Is,
      j: () => ys,
      m: () => Ds
    });
    var us = Gs(8900);
    const ns = 8,
      cs = 3,
      Es = 1,
      Ks = 2,
      bs = 4,
      os = 8,
      Zs = 16,
      Us = 32,
      Ps = 64,
      xs = 128,
      qs = 256,
      ks = 512,
      Qs = 1024,
      Ms = 2048,
      ls = 16384,
      Cs = 32768,
      ms = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", us.j, us.h];

    function gs(ss) {
      if (!ss) return 0;
      const ws = ms.indexOf(ss);
      if (ws <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return ws
    }

    function rs(ss) {
      if (0 === ss) return null;
      const ws = ms[ss];
      if (void 0 === ws) throw new Error(`${ss} is not a shader pack hook function id`);
      return ws
    }

    function Ds(ss) {
      const ws = us.b.length;
      return {
        strict: ss >= ws,
        program: us.b[ss % ws]
      }
    }

    function ys(ss) {
      return Number(ss.strict) * us.b.length + us.b.indexOf(ss.program)
    }

    function Fs(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function zs(ss) {
      if (null === ss) return 0;
      if (ss === us.j) return qs;
      if (ss === us.h) return ks;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function Os(ss) {
      const ws = {
        variantFlags: new Uint16Array(ns),
        hooks: new Uint8Array(ns * cs),
        moduleCodes: Array(ns).fill(""),
        reads: Array(2 * ns).fill("")
      };
      for (const Gs of ss) {
        const ss = ys(Gs.key),
          us = (ss, ws) => null === Gs.hooks.surface || Gs.reads.fragment.includes(ss) ? 0 : ws;
        ws.variantFlags[ss] = (Gs.sceneDepth ? Es : 0) | (Gs.movesVertices ? Ks : 0) | (Gs.sunShadow ? bs : 0) | (Gs.airShadow ? os : 0) | (Gs.discards ? Zs : 0) | us("localPosition", Us) | us("enchantSpeed", Ps) | us("enchantTier", xs) | zs(Gs.sky) | (Gs.noise ? Qs : 0) | (Gs.stars ? Ms : 0) | (Gs.texel ? ls : 0) | (Gs.skyCells ? Cs : 0), ws.hooks[ss * cs] = gs(Gs.hooks.vertex), ws.hooks[ss * cs + 1] = gs(Gs.hooks.surface), ws.hooks[ss * cs + 2] = gs(Gs.hooks.light), ws.moduleCodes[ss] = Gs.moduleCode, ws.reads[2 * ss] = Gs.reads.vertex.join(" "), ws.reads[2 * ss + 1] = Gs.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const Gs = Array(ns).fill("");
        for (const ws of ss) Gs[ys(ws.key)] = ws.retryModuleCode ?? "";
        ws.moduleCodes.push(...Gs)
      }
      return ws
    }

    function Is(ss) {
      const {
        hooks: ws,
        moduleCodes: Gs,
        reads: Us
      } = ss;
      return Array.from(ss.variantFlags, ((ss, Ps) => {
        const xs = Ps * cs,
          ms = Gs[ns + Ps];
        return {
          key: Ds(Ps),
          hooks: {
            vertex: rs(ws[xs]),
            surface: rs(ws[xs + 1]),
            light: rs(ws[xs + 2])
          },
          moduleCode: Gs[Ps],
          sceneDepth: 0 !== (ss & Es),
          sunShadow: 0 !== (ss & bs),
          airShadow: 0 !== (ss & os),
          movesVertices: 0 !== (ss & Ks),
          discards: 0 !== (ss & Zs),
          sky: 0 !== (ss & qs) ? us.j : 0 !== (ss & ks) ? us.h : null,
          noise: 0 !== (ss & Qs),
          stars: 0 !== (ss & Ms),
          texel: 0 !== (ss & ls),
          skyCells: 0 !== (ss & Cs),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Gs[Ps]),
          reads: {
            vertex: Fs(Us[2 * Ps]),
            fragment: Fs(Us[2 * Ps + 1])
          },
          ...ms ? {
            retryModuleCode: ms
          } : {}
        }
      }))
    }
  },
  8900: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      e: () => cs,
      h: () => Es,
      j: () => ns,
      n: () => os,
      o: () => Zs,
      s: () => Ks,
      v: () => bs
    });
    const us = ["terrain", "liquid", "model", "sky"],
      ns = "bloxdSkyLight",
      cs = "bloxdSky",
      Es = "bloxdDefaultSkyLight";

    function Ks() {
      const ss = [];
      for (const ws of [!1, !0])
        for (const Gs of us) ss.push({
          strict: ws,
          program: Gs
        });
      return ss
    }

    function bs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function os(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function Zs(ss, ws) {
      return "off" !== ws && (null === ss || ss.some((ss => ss.key.strict === ("strict" === ws) && !os(ss))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);