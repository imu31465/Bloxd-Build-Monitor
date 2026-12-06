export const id = 158;
export const ids = [158];
export const modules = {
  8550: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      loadPageShaderPackCompiler: () => TC
    });
    var ks = {};
    ts.r(ks), ts.d(ks, {
      ePs: () => os,
      JI: () => Es,
      default: () => Is,
      NPs: () => Ps,
      mPs: () => Os,
      initSync: () => Qs,
      NO: () => zs,
      jPs: () => hs,
      COs: () => ps,
      tOs: () => xs,
      hK: () => Ds,
      kOs: () => qs,
      EY: () => fs,
      oOs: () => Hs
    });
    class os {
      static __wrap(ss) {
        const Cs = Object.create(os.prototype);
        return Cs.__wbg_ptr = ss, Ms.register(Cs, Cs.__wbg_ptr, Cs), Cs
      }
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ms.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        is.sc91(ss, 0)
      }
      get EOs() {
        let ss, Cs;
        try {
          const ts = is.IcXy(this.__wbg_ptr);
          return ss = ts[0], Cs = ts[1], ns(ts[0], ts[1])
        } finally {
          is.mxFn(ss, Cs, 1)
        }
      }
      get features() {
        const ss = is.rYQR(this.__wbg_ptr);
        var Cs = Xs(ss[0], ss[1]);
        return is.mxFn(ss[0], 4 * ss[1], 4), Cs
      }
      get hooks() {
        const ss = is.EiBF(this.__wbg_ptr);
        var Cs = As(ss[0], ss[1]).slice();
        return is.mxFn(ss[0], 1 * ss[1], 1), Cs
      }
      mapValidationMessage(ss, Cs, ts, ks, os) {
        let Es, Ps;
        try {
          const hs = is.Obyu(this.__wbg_ptr, ss, Cs, ts, ws(ks), ws(os));
          var Os = hs[0],
            zs = hs[1];
          if (hs[3]) throw Os = 0, zs = 0, Ks(hs[2]);
          return Es = Os, Ps = zs, ns(Os, zs)
        } finally {
          is.mxFn(Es, Ps, 1)
        }
      }
      get moduleCodes() {
        const ss = is.UBEd(this.__wbg_ptr);
        var Cs = Xs(ss[0], ss[1]);
        return is.mxFn(ss[0], 4 * ss[1], 4), Cs
      }
      get POs() {
        let ss, Cs;
        try {
          const ts = is.v6wG(this.__wbg_ptr);
          return ss = ts[0], Cs = ts[1], ns(ts[0], ts[1])
        } finally {
          is.mxFn(ss, Cs, 1)
        }
      }
      get reads() {
        const ss = is.VHsK(this.__wbg_ptr);
        var Cs = Xs(ss[0], ss[1]);
        return is.mxFn(ss[0], 4 * ss[1], 4), Cs
      }
      get validationModuleCodes() {
        const ss = is.YMfr(this.__wbg_ptr);
        var Cs = Xs(ss[0], ss[1]);
        return is.mxFn(ss[0], 4 * ss[1], 4), Cs
      }
      get validationModuleKeys() {
        const ss = is.uEtb(this.__wbg_ptr);
        var Cs = As(ss[0], ss[1]).slice();
        return is.mxFn(ss[0], 1 * ss[1], 1), Cs
      }
      get variantFlags() {
        const ss = is.stAb(this.__wbg_ptr);
        var Cs, ts, ks = (Cs = ss[0], ts = ss[1], Cs >>>= 0, (null !== vs && 0 !== vs.byteLength || (vs = new Uint16Array(is.memory.buffer)), vs).subarray(Cs / 2, Cs / 2 + ts)).slice();
        return is.mxFn(ss[0], 2 * ss[1], 2), ks
      }
      get OOs() {
        let ss, Cs;
        try {
          const ts = is.UzcO(this.__wbg_ptr);
          return ss = ts[0], Cs = ts[1], ns(ts[0], ts[1])
        } finally {
          is.mxFn(ss, Cs, 1)
        }
      }
    }

    function Es(ss, Cs, ts, ks, Es, Ps, Os) {
      const zs = cs(ss, is.Pq7s),
        hs = rs,
        ps = cs(Cs, is.Pq7s),
        xs = rs,
        Ds = cs(ts, is.Pq7s),
        qs = rs,
        fs = bs(ks, is.Pq7s),
        Hs = rs,
        Ts = cs(Es, is.Pq7s),
        Ms = rs,
        ws = cs(Ps, is.Pq7s),
        Xs = rs,
        As = cs(Os, is.Pq7s),
        Ss = rs,
        us = is.Z0oX(zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss);
      if (us[2]) throw Ks(us[1]);
      return os.__wrap(us[0])
    }

    function Ps() {
      const ss = is.lPS5();
      var Cs = Xs(ss[0], ss[1]);
      return is.mxFn(ss[0], 4 * ss[1], 4), Cs
    }

    function Os() {
      const ss = is.jkrk();
      var Cs = Xs(ss[0], ss[1]);
      return is.mxFn(ss[0], 4 * ss[1], 4), Cs
    }

    function zs() {
      is.l1Y9()
    }

    function hs(ss, Cs, ts, ks, os) {
      let Es, Ps;
      try {
        const hs = cs(ss, is.Pq7s),
          ps = rs,
          xs = bs(Cs, is.Pq7s),
          Ds = rs,
          qs = cs(ts, is.Pq7s),
          fs = rs,
          Hs = bs(ks, is.Pq7s),
          Ts = rs,
          Ms = function(ss, Cs) {
            const ts = Cs(1 * ss.length, 1) >>> 0;
            return Gs().set(ss, ts / 1), rs = ss.length, ts
          }(os, is.Pq7s),
          ws = rs,
          Xs = is.U8lT(hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws);
        var Os = Xs[0],
          zs = Xs[1];
        if (Xs[3]) throw Os = 0, zs = 0, Ks(Xs[2]);
        return Es = Os, Ps = zs, ns(Os, zs)
      } finally {
        is.mxFn(Es, Ps, 1)
      }
    }

    function ps() {
      let ss, Cs;
      try {
        const ts = is.vXgN();
        return ss = ts[0], Cs = ts[1], ns(ts[0], ts[1])
      } finally {
        is.mxFn(ss, Cs, 1)
      }
    }

    function xs(ss) {
      let Cs, ts;
      try {
        const Es = is.M9RC(ss);
        var ks = Es[0],
          os = Es[1];
        if (Es[3]) throw ks = 0, os = 0, Ks(Es[2]);
        return Cs = ks, ts = os, ns(ks, os)
      } finally {
        is.mxFn(Cs, ts, 1)
      }
    }

    function Ds() {
      return is.Mz7O() >>> 0
    }

    function qs() {
      let ss, Cs;
      try {
        const ts = is.EHzU();
        return ss = ts[0], Cs = ts[1], ns(ts[0], ts[1])
      } finally {
        is.mxFn(ss, Cs, 1)
      }
    }

    function fs(ss, Cs) {
      let ts, ks;
      try {
        const Ps = cs(ss, is.Pq7s),
          Os = rs,
          zs = bs(Cs, is.Pq7s),
          hs = rs,
          ps = is.HyS6(Ps, Os, zs, hs);
        var os = ps[0],
          Es = ps[1];
        if (ps[3]) throw os = 0, Es = 0, Ks(ps[2]);
        return ts = os, ks = Es, ns(os, Es)
      } finally {
        is.mxFn(ts, ks, 1)
      }
    }

    function Hs(ss) {
      let Cs, ts;
      try {
        const Es = is.F0UP(ws(ss));
        var ks = Es[0],
          os = Es[1];
        if (Es[3]) throw ks = 0, os = 0, Ks(Es[2]);
        return Cs = ks, ts = os, ns(ks, os)
      } finally {
        is.mxFn(Cs, ts, 1)
      }
    }

    function Ts() {
      return {
        __proto__: null,
        DGjf: {
          __proto__: null,
          AVTn: function(ss, Cs) {
            return ws(Error(ns(ss, Cs)))
          },
          iq7D: function(ss) {
            return null === as(ss)
          },
          GEW4: function(ss) {
            return "string" === typeof as(ss)
          },
          mnwW: function(ss, Cs) {
            const ts = as(Cs),
              ks = "string" === typeof ts ? ts : void 0;
            var os, Es = void 0 === (os = ks) || null === os ? 0 : function(ss, Cs, ts) {
                if (void 0 === ts) {
                  const ts = Us.encode(ss),
                    ks = Cs(ts.length, 1) >>> 0;
                  return Gs().subarray(ks, ks + ts.length).set(ts), rs = ts.length, ks
                }
                let ks = ss.length,
                  os = Cs(ks, 1) >>> 0;
                const Es = Gs();
                let Ps = 0;
                for (; Ps < ks; Ps++) {
                  const Cs = ss.charCodeAt(Ps);
                  if (Cs > 127) break;
                  Es[os + Ps] = Cs
                }
                if (Ps !== ks) {
                  0 !== Ps && (ss = ss.slice(Ps)), os = ts(os, ks, ks = Ps + 3 * ss.length, 1) >>> 0;
                  const Cs = Gs().subarray(os + Ps, os + ks);
                  Ps += Us.encodeInto(ss, Cs).written, os = ts(os, ks, Ps, 1) >>> 0
                }
                return rs = Ps, os
              }(ks, is.Pq7s, is.pOZl),
              Ps = rs;
            us().setInt32(ss + 4, Ps, !0), us().setInt32(ss + 0, Es, !0)
          },
          W4iG: function(ss, Cs) {
            throw new Error(ns(ss, Cs))
          },
          PrLR: function(ss, Cs) {
            return as(ss).charCodeAt(Cs >>> 0)
          },
          cc8z: function(ss, Cs) {
            console.error(ns(ss, Cs))
          },
          pa9i: function(ss) {
            return as(ss).length
          },
          tzT6: function(ss, Cs) {
            return ws(ns(ss, Cs))
          },
          CqcP: function(ss) {
            Ks(ss)
          }
        }
      }
    }
    Symbol.dispose && (os.prototype[Symbol.dispose] = os.prototype.free);
    const Ms = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => is.sc91(ss, 1)));

    function ws(ss) {
      Bs === Fs.length && Fs.push(Fs.length + 1);
      const Cs = Bs;
      return Bs = Fs[Cs], Fs[Cs] = ss, Cs
    }

    function Xs(ss, Cs) {
      ss >>>= 0;
      const ts = us(),
        ks = [];
      for (let os = ss; os < ss + 4 * Cs; os += 4) ks.push(Ks(ts.getUint32(os, !0)));
      return ks
    }

    function As(ss, Cs) {
      return ss >>>= 0, Gs().subarray(ss / 1, ss / 1 + Cs)
    }
    let Ss = null;

    function us() {
      return null !== Ss && Ss.buffer === is.memory.buffer || (Ss = new DataView(is.memory.buffer)), Ss
    }

    function ns(ss, Cs) {
      return function(ss, Cs) {
        gs += Cs, gs >= Ls && (Rs = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Rs.decode(), gs = Cs);
        return Rs.decode(Gs().subarray(ss, ss + Cs))
      }(ss >>> 0, Cs)
    }
    let vs = null;
    let ls = null;
    let Vs = null;

    function Gs() {
      return null !== Vs && 0 !== Vs.byteLength || (Vs = new Uint8Array(is.memory.buffer)), Vs
    }

    function as(ss) {
      return Fs[ss]
    }
    let Fs = new Array(1024).fill(void 0);
    Fs.push(void 0, null, !0, !1);
    let Bs = Fs.length;

    function bs(ss, Cs) {
      const ts = Cs(4 * ss.length, 4) >>> 0;
      return (null !== ls && 0 !== ls.byteLength || (ls = new Uint32Array(is.memory.buffer)), ls).set(ss, ts / 4), rs = ss.length, ts
    }

    function cs(ss, Cs) {
      const ts = Cs(4 * ss.length, 4) >>> 0,
        ks = us();
      for (let os = 0; os < ss.length; os++) ks.setUint32(ts + 4 * os, ws(ss[os]), !0);
      return rs = ss.length, ts
    }

    function Ks(ss) {
      const Cs = as(ss);
      return function(ss) {
        ss < 1028 || (Fs[ss] = Bs, Bs = ss)
      }(ss), Cs
    }
    let Rs = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Rs.decode();
    const Ls = 2146435072;
    let gs = 0;
    const Us = new TextEncoder;
    "encodeInto" in Us || (Us.encodeInto = function(ss, Cs) {
      const ts = Us.encode(ss);
      return Cs.set(ts), {
        read: ss.length,
        written: ts.length
      }
    });
    let ys, Ws, is, rs = 0;

    function Zs(ss, Cs) {
      return Ws = ss, is = ss.exports, ys = Cs, Ss = null, vs = null, ls = null, Vs = null, is.Gej5(), is
    }

    function Qs(ss) {
      if (void 0 !== is) return is;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Cs = Ts();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return Zs(new WebAssembly.Instance(ss, Cs), ss)
    }
    async function Is(ss) {
      if (void 0 !== is) return is;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Cs = Ts();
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
      return Zs(ts, ks)
    }
    var Ys = ts(2829),
      ds = ts(8556);
    class es extends Error {
      stage;
      constructor(ss, Cs) {
        super((0, Ys.F)(ss, Cs), {
          cause: Cs
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ss
      }
    }
    let Ns = null,
      ms = null;

    function sC() {
      return Ns ? Promise.resolve(Ns) : (ms || (ms = async function() {
        let ss;
        try {
          ss = await (0, Ys.I)(new ts.U(ts(8561)), (0, ds.d)("bloxd_wasm_shader_pack"))
        } catch (Cs) {
          throw new es((0, Ys.N)(Cs), Cs)
        }
        try {
          await Is({
            module_or_path: ss
          })
        } catch (Cs) {
          throw new es("instantiate", Cs)
        }
        return Ns = ks, Ns
      }(), ms.then(void 0, (() => {
        ms = null
      }))), ms)
    }
    var CC = ts(8570);

    function tC(ss) {
      let [Cs, ts, ks, os] = ss;
      const Es = {
        file: Cs,
        line: ts,
        message: ks
      };
      return os && (Es.variants = os.map(CC.i)), Es
    }

    function kC(ss) {
      return JSON.parse(ss).map(tC)
    }

    function oC(ss, Cs) {
      if (!Number.isInteger(ss) || ss < 0 || ss > 4294967295) throw new Error(`${Cs} ${ss} is not a whole number from 0 to 4294967295`);
      return ss
    }

    function EC(ss) {
      return [ss.named.map((ss => ss.name)), Uint32Array.from(ss.named, (ss => oC(ss.id, "Texture ID")))]
    }
    const PC = new WeakMap;
    const OC = new WeakMap,
      zC = new WeakSet;

    function hC(ss, Cs) {
      if (zC.has(ss)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Cs()
      } catch (ts) {
        throw ts instanceof WebAssembly.RuntimeError && zC.add(ss), ts
      }
    }

    function pC(ss) {
      let Cs = OC.get(ss);
      if (!Cs) {
        let ts, ks;
        Cs = {
          JI: (Cs, ts) => hC(ss, (() => function(ss, Cs, ts) {
            const ks = ss.JI(Cs.map((ss => ss.path)), Cs.map((ss => ss.source)), ...EC(ts), ts.aliases.map((ss => ss.name)), ts.aliases.map((ss => ss.texture)), ts.aliases.map((ss => ss.kind)));
            let os = !1;
            try {
              const ss = ks.validationModuleCodes,
                Cs = Array.from(ks.validationModuleKeys, ((Cs, ts) => ({
                  key: (0, CC.i)(Cs),
                  code: ss[ts]
                }))),
                ts = {
                  errors: kC(ks.EOs),
                  offInStrict: kC(ks.POs),
                  warnings: kC(ks.OOs),
                  variants: (0, CC.d)(ks),
                  validationModules: Cs,
                  features: ks.features
                };
              return Cs.forEach(((ss, Cs) => {
                PC.set(ss, {
                  pack: ks,
                  index: Cs
                })
              })), os = Cs.length > 0, ts
            } finally {
              os || ks.free()
            }
          }(ss, Cs, ts))),
          mapValidationMessage: (Cs, ts) => {
            const ks = PC.get(Cs);
            if (!ks) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return tC(JSON.parse(hC(ss, (() => ks.pack.mapValidationMessage(ks.index, ts.lineNum, ts.linePos, ts.message, ts.type)))))
          },
          jPs: Cs => hC(ss, (() => function(ss, Cs) {
            const ts = new Int32Array(Cs.length),
              ks = [];
            return Cs.forEach(((ss, Cs) => {
              ts[Cs] = ss.variants ? ss.variants.length : -1;
              for (const ts of ss.variants ?? []) ks.push((0, CC.e)(ts))
            })), kC(ss.jPs(Cs.map((ss => ss.file)), Uint32Array.from(Cs, (ss => oC(ss.line, "Diagnostic line"))), Cs.map((ss => ss.message)), ts, Uint8Array.from(ks)))
          }(ss, Cs))),
          EY: Cs => hC(ss, (() => ss.EY(...EC(Cs)))),
          get SHADER_PACK_HEADER_VERSION() {
            return ts ??= hC(ss, (() => ss.kOs())), ts
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return ks ??= hC(ss, (() => {
              const Cs = ss.mPs();
              return ss.NPs().map(((ss, ts) => ({
                path: ss,
                source: Cs[ts]
              })))
            })), ks
          },
          oOs: Cs => hC(ss, (() => ss.oOs(Cs))),
          resolveHeader: Cs => hC(ss, (() => ss.tOs((0, CC.e)(Cs)))),
          COs: () => hC(ss, (() => ss.COs()))
        }, OC.set(ss, Cs)
      }
      return Cs
    }
    var xC = ts(5158),
      DC = ts(943),
      qC = ts(4579);
    const fC = "bloxdShaderPackWasmFailureReported";
    let HC = null;

    function TC() {
      return HC ??= async function() {
        if ("undefined" === typeof WebAssembly) return MC("unsupported", "This browser has no WebAssembly"), null;
        const ss = (0, qC.loadShaderPackTextures)().then((() => !0), (ss => (console.error("Could not load the shader pack textures, so shader packs can't run", ss), !1)));
        try {
          await (0, DC.l)();
          const Cs = await async function() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sC;
            return pC(await ss())
          }();
          return await ss ? Cs : null
        } catch (Cs) {
          const ss = Cs instanceof Error ? Cs.message : String(Cs);
          return MC(xC.e[Cs instanceof es ? Cs.stage : "instantiate"], ss), null
        }
      }(), HC
    }

    function MC(ss, Cs) {
      (0, xC.h)(fC, `Shader pack wasm ${ss}, so shader packs can't run: ${Cs}`, Cs, `shader_pack_${ss}`)
    }
  },
  8561: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bloxd_wasm_shader_pack_bg.e76fe0d83b6f0fcf7b73.wasm"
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
  8570: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Gs,
      d: () => as,
      e: () => vs,
      i: () => ns
    });
    var ks = ts(8576);
    const os = 8,
      Es = 3,
      Ps = 1,
      Os = 2,
      zs = 4,
      hs = 8,
      ps = 16,
      xs = 32,
      Ds = 64,
      qs = 128,
      fs = 256,
      Hs = 512,
      Ts = 1024,
      Ms = 2048,
      ws = 16384,
      Xs = 32768,
      As = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", ks.m, ks.l];

    function Ss(ss) {
      if (!ss) return 0;
      const Cs = As.indexOf(ss);
      if (Cs <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return Cs
    }

    function us(ss) {
      if (0 === ss) return null;
      const Cs = As[ss];
      if (void 0 === Cs) throw new Error(`${ss} is not a shader pack hook function id`);
      return Cs
    }

    function ns(ss) {
      const Cs = ks.e.length;
      return {
        strict: ss >= Cs,
        program: ks.e[ss % Cs]
      }
    }

    function vs(ss) {
      return Number(ss.strict) * ks.e.length + ks.e.indexOf(ss.program)
    }

    function ls(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Vs(ss) {
      if (null === ss) return 0;
      if (ss === ks.m) return fs;
      if (ss === ks.l) return Hs;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function Gs(ss) {
      const Cs = {
        variantFlags: new Uint16Array(os),
        hooks: new Uint8Array(os * Es),
        moduleCodes: Array(os).fill(""),
        reads: Array(2 * os).fill("")
      };
      for (const ts of ss) {
        const ss = vs(ts.key),
          ks = (ss, Cs) => null === ts.hooks.surface || ts.reads.fragment.includes(ss) ? 0 : Cs;
        Cs.variantFlags[ss] = (ts.sceneDepth ? Ps : 0) | (ts.movesVertices ? Os : 0) | (ts.sunShadow ? zs : 0) | (ts.airShadow ? hs : 0) | (ts.discards ? ps : 0) | ks("localPosition", xs) | ks("enchantSpeed", Ds) | ks("enchantTier", qs) | Vs(ts.sky) | (ts.noise ? Ts : 0) | (ts.stars ? Ms : 0) | (ts.texel ? ws : 0) | (ts.skyCells ? Xs : 0), Cs.hooks[ss * Es] = Ss(ts.hooks.vertex), Cs.hooks[ss * Es + 1] = Ss(ts.hooks.surface), Cs.hooks[ss * Es + 2] = Ss(ts.hooks.light), Cs.moduleCodes[ss] = ts.moduleCode, Cs.reads[2 * ss] = ts.reads.vertex.join(" "), Cs.reads[2 * ss + 1] = ts.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const ts = Array(os).fill("");
        for (const Cs of ss) ts[vs(Cs.key)] = Cs.retryModuleCode ?? "";
        Cs.moduleCodes.push(...ts)
      }
      return Cs
    }

    function as(ss) {
      const {
        hooks: Cs,
        moduleCodes: ts,
        reads: xs
      } = ss;
      return Array.from(ss.variantFlags, ((ss, Ds) => {
        const qs = Ds * Es,
          As = ts[os + Ds];
        return {
          key: ns(Ds),
          hooks: {
            vertex: us(Cs[qs]),
            surface: us(Cs[qs + 1]),
            light: us(Cs[qs + 2])
          },
          moduleCode: ts[Ds],
          sceneDepth: 0 !== (ss & Ps),
          sunShadow: 0 !== (ss & zs),
          airShadow: 0 !== (ss & hs),
          movesVertices: 0 !== (ss & Os),
          discards: 0 !== (ss & ps),
          sky: 0 !== (ss & fs) ? ks.m : 0 !== (ss & Hs) ? ks.l : null,
          noise: 0 !== (ss & Ts),
          stars: 0 !== (ss & Ms),
          texel: 0 !== (ss & ws),
          skyCells: 0 !== (ss & Xs),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(ts[Ds]),
          reads: {
            vertex: ls(xs[2 * Ds]),
            fragment: ls(xs[2 * Ds + 1])
          },
          ...As ? {
            retryModuleCode: As
          } : {}
        }
      }))
    }
  },
  8576: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      h: () => Es,
      l: () => Ps,
      m: () => os,
      o: () => hs,
      p: () => ps,
      t: () => Os,
      x: () => zs
    });
    const ks = ["terrain", "liquid", "model", "sky"],
      os = "bloxdSkyLight",
      Es = "bloxdSky",
      Ps = "bloxdDefaultSkyLight";

    function Os() {
      const ss = [];
      for (const Cs of [!1, !0])
        for (const ts of ks) ss.push({
          strict: Cs,
          program: ts
        });
      return ss
    }

    function zs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function hs(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function ps(ss, Cs) {
      return "off" !== Cs && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Cs) && !hs(ss))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);