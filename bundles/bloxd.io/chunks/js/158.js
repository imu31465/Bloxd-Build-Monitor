export const id = 158;
export const ids = [158];
export const modules = {
  8328: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      loadPageShaderPackCompiler: () => JM
    });
    var Ps = {};
    qs.r(Ps), qs.d(Ps, {
      Lbs: () => as,
      WC: () => Ys,
      default: () => Ns,
      Tbs: () => bs,
      lbs: () => gs,
      initSync: () => hs,
      cX: () => vs,
      Abs: () => Fs,
      fbs: () => zs,
      Rbs: () => Xs,
      ZH: () => ds,
      ybs: () => os,
      nC: () => Bs,
      Cbs: () => Os
    });
    class as {
      static __wrap(ss) {
        const Ms = Object.create(as.prototype);
        return Ms.__wbg_ptr = ss, Ds.register(Ms, Ms.__wbg_ptr, Ms), Ms
      }
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ds.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ys.fAki(ss, 0)
      }
      get ebs() {
        let ss, Ms;
        try {
          const qs = ys.CBKz(this.__wbg_ptr);
          return ss = qs[0], Ms = qs[1], Ws(qs[0], qs[1])
        } finally {
          ys.UgeI(ss, Ms, 1)
        }
      }
      get features() {
        const ss = ys.lKHj(this.__wbg_ptr);
        var Ms = Gs(ss[0], ss[1]);
        return ys.UgeI(ss[0], 4 * ss[1], 4), Ms
      }
      get hooks() {
        const ss = ys.OwM8(this.__wbg_ptr);
        var Ms = Zs(ss[0], ss[1]).slice();
        return ys.UgeI(ss[0], 1 * ss[1], 1), Ms
      }
      mapValidationMessage(ss, Ms, qs, Ps, as) {
        let Ys, bs;
        try {
          const Fs = ys.bCUB(this.__wbg_ptr, ss, Ms, qs, ts(Ps), ts(as));
          var gs = Fs[0],
            vs = Fs[1];
          if (Fs[3]) throw gs = 0, vs = 0, xs(Fs[2]);
          return Ys = gs, bs = vs, Ws(gs, vs)
        } finally {
          ys.UgeI(Ys, bs, 1)
        }
      }
      get moduleCodes() {
        const ss = ys.P3Ty(this.__wbg_ptr);
        var Ms = Gs(ss[0], ss[1]);
        return ys.UgeI(ss[0], 4 * ss[1], 4), Ms
      }
      get Nbs() {
        let ss, Ms;
        try {
          const qs = ys.eKXs(this.__wbg_ptr);
          return ss = qs[0], Ms = qs[1], Ws(qs[0], qs[1])
        } finally {
          ys.UgeI(ss, Ms, 1)
        }
      }
      get reads() {
        const ss = ys.rBzu(this.__wbg_ptr);
        var Ms = Gs(ss[0], ss[1]);
        return ys.UgeI(ss[0], 4 * ss[1], 4), Ms
      }
      get validationModuleCodes() {
        const ss = ys.Gbjf(this.__wbg_ptr);
        var Ms = Gs(ss[0], ss[1]);
        return ys.UgeI(ss[0], 4 * ss[1], 4), Ms
      }
      get validationModuleKeys() {
        const ss = ys.lqFd(this.__wbg_ptr);
        var Ms = Zs(ss[0], ss[1]).slice();
        return ys.UgeI(ss[0], 1 * ss[1], 1), Ms
      }
      get variantFlags() {
        const ss = ys.u91Y(this.__wbg_ptr);
        var Ms, qs, Ps = (Ms = ss[0], qs = ss[1], Ms >>>= 0, (null !== Es && 0 !== Es.byteLength || (Es = new Uint16Array(ys.memory.buffer)), Es).subarray(Ms / 2, Ms / 2 + qs)).slice();
        return ys.UgeI(ss[0], 2 * ss[1], 2), Ps
      }
      get ubs() {
        let ss, Ms;
        try {
          const qs = ys.khOn(this.__wbg_ptr);
          return ss = qs[0], Ms = qs[1], Ws(qs[0], qs[1])
        } finally {
          ys.UgeI(ss, Ms, 1)
        }
      }
    }

    function Ys(ss, Ms, qs, Ps, Ys, bs, gs) {
      const vs = ks(ss, ys.H5kY),
        Fs = Cs,
        zs = ks(Ms, ys.H5kY),
        Xs = Cs,
        ds = ks(qs, ys.H5kY),
        os = Cs,
        Bs = Is(Ps, ys.H5kY),
        Os = Cs,
        is = ks(Ys, ys.H5kY),
        Ds = Cs,
        ts = ks(bs, ys.H5kY),
        Gs = Cs,
        Zs = ks(gs, ys.H5kY),
        Us = Cs,
        Qs = ys.Fbg8(vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us);
      if (Qs[2]) throw xs(Qs[1]);
      return as.__wrap(Qs[0])
    }

    function bs() {
      const ss = ys.MOLY();
      var Ms = Gs(ss[0], ss[1]);
      return ys.UgeI(ss[0], 4 * ss[1], 4), Ms
    }

    function gs() {
      const ss = ys.eMta();
      var Ms = Gs(ss[0], ss[1]);
      return ys.UgeI(ss[0], 4 * ss[1], 4), Ms
    }

    function vs() {
      ys.uCpV()
    }

    function Fs(ss, Ms, qs, Ps, as) {
      let Ys, bs;
      try {
        const Fs = ks(ss, ys.H5kY),
          zs = Cs,
          Xs = Is(Ms, ys.H5kY),
          ds = Cs,
          os = ks(qs, ys.H5kY),
          Bs = Cs,
          Os = Is(Ps, ys.H5kY),
          is = Cs,
          Ds = function(ss, Ms) {
            const qs = Ms(1 * ss.length, 1) >>> 0;
            return ps().set(ss, qs / 1), Cs = ss.length, qs
          }(as, ys.H5kY),
          ts = Cs,
          Gs = ys.p66i(Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts);
        var gs = Gs[0],
          vs = Gs[1];
        if (Gs[3]) throw gs = 0, vs = 0, xs(Gs[2]);
        return Ys = gs, bs = vs, Ws(gs, vs)
      } finally {
        ys.UgeI(Ys, bs, 1)
      }
    }

    function zs() {
      let ss, Ms;
      try {
        const qs = ys.qfdQ();
        return ss = qs[0], Ms = qs[1], Ws(qs[0], qs[1])
      } finally {
        ys.UgeI(ss, Ms, 1)
      }
    }

    function Xs(ss) {
      let Ms, qs;
      try {
        const Ys = ys.hZrU(ss);
        var Ps = Ys[0],
          as = Ys[1];
        if (Ys[3]) throw Ps = 0, as = 0, xs(Ys[2]);
        return Ms = Ps, qs = as, Ws(Ps, as)
      } finally {
        ys.UgeI(Ms, qs, 1)
      }
    }

    function ds() {
      return ys.bB0P() >>> 0
    }

    function os() {
      let ss, Ms;
      try {
        const qs = ys.zz6w();
        return ss = qs[0], Ms = qs[1], Ws(qs[0], qs[1])
      } finally {
        ys.UgeI(ss, Ms, 1)
      }
    }

    function Bs(ss, Ms) {
      let qs, Ps;
      try {
        const bs = ks(ss, ys.H5kY),
          gs = Cs,
          vs = Is(Ms, ys.H5kY),
          Fs = Cs,
          zs = ys.kEGl(bs, gs, vs, Fs);
        var as = zs[0],
          Ys = zs[1];
        if (zs[3]) throw as = 0, Ys = 0, xs(zs[2]);
        return qs = as, Ps = Ys, Ws(as, Ys)
      } finally {
        ys.UgeI(qs, Ps, 1)
      }
    }

    function Os(ss) {
      let Ms, qs;
      try {
        const Ys = ys.yBQq(ts(ss));
        var Ps = Ys[0],
          as = Ys[1];
        if (Ys[3]) throw Ps = 0, as = 0, xs(Ys[2]);
        return Ms = Ps, qs = as, Ws(Ps, as)
      } finally {
        ys.UgeI(Ms, qs, 1)
      }
    }

    function is() {
      return {
        __proto__: null,
        ctPj: {
          __proto__: null,
          OVSU: function(ss, Ms) {
            return ts(Error(Ws(ss, Ms)))
          },
          B0t8: function(ss) {
            return null === Hs(ss)
          },
          k3My: function(ss) {
            return "string" === typeof Hs(ss)
          },
          bH0Y: function(ss, Ms) {
            const qs = Hs(Ms),
              Ps = "string" === typeof qs ? qs : void 0;
            var as, Ys = void 0 === (as = Ps) || null === as ? 0 : function(ss, Ms, qs) {
                if (void 0 === qs) {
                  const qs = As.encode(ss),
                    Ps = Ms(qs.length, 1) >>> 0;
                  return ps().subarray(Ps, Ps + qs.length).set(qs), Cs = qs.length, Ps
                }
                let Ps = ss.length,
                  as = Ms(Ps, 1) >>> 0;
                const Ys = ps();
                let bs = 0;
                for (; bs < Ps; bs++) {
                  const Ms = ss.charCodeAt(bs);
                  if (Ms > 127) break;
                  Ys[as + bs] = Ms
                }
                if (bs !== Ps) {
                  0 !== bs && (ss = ss.slice(bs)), as = qs(as, Ps, Ps = bs + 3 * ss.length, 1) >>> 0;
                  const Ms = ps().subarray(as + bs, as + Ps);
                  bs += As.encodeInto(ss, Ms).written, as = qs(as, Ps, bs, 1) >>> 0
                }
                return Cs = bs, as
              }(Ps, ys.H5kY, ys.NsT9),
              bs = Cs;
            Qs().setInt32(ss + 4, bs, !0), Qs().setInt32(ss + 0, Ys, !0)
          },
          bSLP: function(ss, Ms) {
            throw new Error(Ws(ss, Ms))
          },
          p5YN: function(ss, Ms) {
            return Hs(ss).charCodeAt(Ms >>> 0)
          },
          y6JF: function(ss, Ms) {
            console.error(Ws(ss, Ms))
          },
          y3Y3: function(ss) {
            return Hs(ss).length
          },
          GBPj: function(ss, Ms) {
            return ts(Ws(ss, Ms))
          },
          pq4K: function(ss) {
            xs(ss)
          }
        }
      }
    }
    Symbol.dispose && (as.prototype[Symbol.dispose] = as.prototype.free);
    const Ds = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => ys.fAki(ss, 1)));

    function ts(ss) {
      ns === Ks.length && Ks.push(Ks.length + 1);
      const Ms = ns;
      return ns = Ks[Ms], Ks[Ms] = ss, Ms
    }

    function Gs(ss, Ms) {
      ss >>>= 0;
      const qs = Qs(),
        Ps = [];
      for (let as = ss; as < ss + 4 * Ms; as += 4) Ps.push(xs(qs.getUint32(as, !0)));
      return Ps
    }

    function Zs(ss, Ms) {
      return ss >>>= 0, ps().subarray(ss / 1, ss / 1 + Ms)
    }
    let Us = null;

    function Qs() {
      return null !== Us && Us.buffer === ys.memory.buffer || (Us = new DataView(ys.memory.buffer)), Us
    }

    function Ws(ss, Ms) {
      return function(ss, Ms) {
        ls += Ms, ls >= Ts && (Ls = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ls.decode(), ls = Ms);
        return Ls.decode(ps().subarray(ss, ss + Ms))
      }(ss >>> 0, Ms)
    }
    let Es = null;
    let cs = null;
    let Ss = null;

    function ps() {
      return null !== Ss && 0 !== Ss.byteLength || (Ss = new Uint8Array(ys.memory.buffer)), Ss
    }

    function Hs(ss) {
      return Ks[ss]
    }
    let Ks = new Array(1024).fill(void 0);
    Ks.push(void 0, null, !0, !1);
    let ns = Ks.length;

    function Is(ss, Ms) {
      const qs = Ms(4 * ss.length, 4) >>> 0;
      return (null !== cs && 0 !== cs.byteLength || (cs = new Uint32Array(ys.memory.buffer)), cs).set(ss, qs / 4), Cs = ss.length, qs
    }

    function ks(ss, Ms) {
      const qs = Ms(4 * ss.length, 4) >>> 0,
        Ps = Qs();
      for (let as = 0; as < ss.length; as++) Ps.setUint32(qs + 4 * as, ts(ss[as]), !0);
      return Cs = ss.length, qs
    }

    function xs(ss) {
      const Ms = Hs(ss);
      return function(ss) {
        ss < 1028 || (Ks[ss] = ns, ns = ss)
      }(ss), Ms
    }
    let Ls = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ls.decode();
    const Ts = 2146435072;
    let ls = 0;
    const As = new TextEncoder;
    "encodeInto" in As || (As.encodeInto = function(ss, Ms) {
      const qs = As.encode(ss);
      return Ms.set(qs), {
        read: ss.length,
        written: qs.length
      }
    });
    let fs, Rs, ys, Cs = 0;

    function es(ss, Ms) {
      return Rs = ss, ys = ss.exports, fs = Ms, Us = null, Es = null, cs = null, Ss = null, ys.VcPr(), ys
    }

    function hs(ss) {
      if (void 0 !== ys) return ys;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Ms = is();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return es(new WebAssembly.Instance(ss, Ms), ss)
    }
    async function Ns(ss) {
      if (void 0 !== ys) return ys;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Ms = is();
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
      return es(qs, Ps)
    }
    var us = qs(2797),
      Vs = qs(8334);
    class ws extends Error {
      stage;
      constructor(ss, Ms) {
        super((0, us.B)(ss, Ms), {
          cause: Ms
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ss
      }
    }
    let rs = null,
      ms = null;

    function sM() {
      return rs ? Promise.resolve(rs) : (ms || (ms = async function() {
        let ss;
        try {
          ss = await (0, us.E)(new qs.U(qs(8336)), (0, Vs.c)("bloxd_wasm_shader_pack"))
        } catch (Ms) {
          throw new ws((0, us.I)(Ms), Ms)
        }
        try {
          await Ns({
            module_or_path: ss
          })
        } catch (Ms) {
          throw new ws("instantiate", Ms)
        }
        return rs = Ps, rs
      }(), ms.then(void 0, (() => {
        ms = null
      }))), ms)
    }
    var MM = qs(8342);

    function qM(ss) {
      let [Ms, qs, Ps, as] = ss;
      const Ys = {
        file: Ms,
        line: qs,
        message: Ps
      };
      return as && (Ys.variants = as.map(MM.l)), Ys
    }

    function PM(ss) {
      return JSON.parse(ss).map(qM)
    }

    function aM(ss, Ms) {
      if (!Number.isInteger(ss) || ss < 0 || ss > 4294967295) throw new Error(`${Ms} ${ss} is not a whole number from 0 to 4294967295`);
      return ss
    }

    function YM(ss) {
      return [ss.named.map((ss => ss.name)), Uint32Array.from(ss.named, (ss => aM(ss.id, "Texture ID")))]
    }
    const bM = new WeakMap;
    const gM = new WeakMap,
      vM = new WeakSet;

    function FM(ss, Ms) {
      if (vM.has(ss)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Ms()
      } catch (qs) {
        throw qs instanceof WebAssembly.RuntimeError && vM.add(ss), qs
      }
    }

    function zM(ss) {
      let Ms = gM.get(ss);
      if (!Ms) {
        let qs, Ps;
        Ms = {
          WC: (Ms, qs) => FM(ss, (() => function(ss, Ms, qs) {
            const Ps = ss.WC(Ms.map((ss => ss.path)), Ms.map((ss => ss.source)), ...YM(qs), qs.aliases.map((ss => ss.name)), qs.aliases.map((ss => ss.texture)), qs.aliases.map((ss => ss.kind)));
            let as = !1;
            try {
              const ss = Ps.validationModuleCodes,
                Ms = Array.from(Ps.validationModuleKeys, ((Ms, qs) => ({
                  key: (0, MM.l)(Ms),
                  code: ss[qs]
                }))),
                qs = {
                  errors: PM(Ps.ebs),
                  offInStrict: PM(Ps.Nbs),
                  warnings: PM(Ps.ubs),
                  variants: (0, MM.g)(Ps),
                  validationModules: Ms,
                  features: Ps.features
                };
              return Ms.forEach(((ss, Ms) => {
                bM.set(ss, {
                  pack: Ps,
                  index: Ms
                })
              })), as = Ms.length > 0, qs
            } finally {
              as || Ps.free()
            }
          }(ss, Ms, qs))),
          mapValidationMessage: (Ms, qs) => {
            const Ps = bM.get(Ms);
            if (!Ps) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return qM(JSON.parse(FM(ss, (() => Ps.pack.mapValidationMessage(Ps.index, qs.lineNum, qs.linePos, qs.message, qs.type)))))
          },
          Abs: Ms => FM(ss, (() => function(ss, Ms) {
            const qs = new Int32Array(Ms.length),
              Ps = [];
            return Ms.forEach(((ss, Ms) => {
              qs[Ms] = ss.variants ? ss.variants.length : -1;
              for (const qs of ss.variants ?? []) Ps.push((0, MM.j)(qs))
            })), PM(ss.Abs(Ms.map((ss => ss.file)), Uint32Array.from(Ms, (ss => aM(ss.line, "Diagnostic line"))), Ms.map((ss => ss.message)), qs, Uint8Array.from(Ps)))
          }(ss, Ms))),
          nC: Ms => FM(ss, (() => ss.nC(...YM(Ms)))),
          get SHADER_PACK_HEADER_VERSION() {
            return qs ??= FM(ss, (() => ss.ybs())), qs
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Ps ??= FM(ss, (() => {
              const Ms = ss.lbs();
              return ss.Tbs().map(((ss, qs) => ({
                path: ss,
                source: Ms[qs]
              })))
            })), Ps
          },
          Cbs: Ms => FM(ss, (() => ss.Cbs(Ms))),
          resolveHeader: Ms => FM(ss, (() => ss.Rbs((0, MM.j)(Ms)))),
          fbs: () => FM(ss, (() => ss.fbs()))
        }, gM.set(ss, Ms)
      }
      return Ms
    }
    var XM = qs(5069),
      dM = qs(1003),
      oM = qs(4495);
    const BM = "bloxdShaderPackWasmFailureReported";
    let OM = null;

    function JM() {
      return OM ??= async function() {
        if ("undefined" === typeof WebAssembly) return iM("unsupported", "This browser has no WebAssembly"), null;
        const ss = (0, oM.loadShaderPackTextures)().then((() => !0), (ss => (console.error("Could not load the shader pack textures, so shader packs can't run", ss), !1)));
        try {
          await (0, dM.r)();
          const Ms = await async function() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sM;
            return zM(await ss())
          }();
          return await ss ? Ms : null
        } catch (Ms) {
          const ss = Ms instanceof Error ? Ms.message : String(Ms);
          return iM(XM.d[Ms instanceof ws ? Ms.stage : "instantiate"], ss), null
        }
      }(), OM
    }

    function iM(ss, Ms) {
      (0, XM.g)(BM, `Shader pack wasm ${ss}, so shader packs can't run: ${Ms}`, Ms, `shader_pack_${ss}`)
    }
  },
  8336: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bloxd_wasm_shader_pack_bg.3cb372e7b364cb0790f7.wasm"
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
  },
  8342: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ps,
      g: () => Hs,
      j: () => Es,
      l: () => Ws
    });
    var Ps = qs(8346);
    const as = 8,
      Ys = 3,
      bs = 1,
      gs = 2,
      vs = 4,
      Fs = 8,
      zs = 16,
      Xs = 32,
      ds = 64,
      os = 128,
      Bs = 256,
      Os = 512,
      is = 1024,
      Ds = 2048,
      ts = 16384,
      Gs = 32768,
      Zs = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Ps.f, Ps.e];

    function Us(ss) {
      if (!ss) return 0;
      const Ms = Zs.indexOf(ss);
      if (Ms <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return Ms
    }

    function Qs(ss) {
      if (0 === ss) return null;
      const Ms = Zs[ss];
      if (void 0 === Ms) throw new Error(`${ss} is not a shader pack hook function id`);
      return Ms
    }

    function Ws(ss) {
      const Ms = Ps.b.length;
      return {
        strict: ss >= Ms,
        program: Ps.b[ss % Ms]
      }
    }

    function Es(ss) {
      return Number(ss.strict) * Ps.b.length + Ps.b.indexOf(ss.program)
    }

    function cs(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Ss(ss) {
      if (null === ss) return 0;
      if (ss === Ps.f) return Bs;
      if (ss === Ps.e) return Os;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function ps(ss) {
      const Ms = {
        variantFlags: new Uint16Array(as),
        hooks: new Uint8Array(as * Ys),
        moduleCodes: Array(as).fill(""),
        reads: Array(2 * as).fill("")
      };
      for (const qs of ss) {
        const ss = Es(qs.key),
          Ps = (ss, Ms) => null === qs.hooks.surface || qs.reads.fragment.includes(ss) ? 0 : Ms;
        Ms.variantFlags[ss] = (qs.sceneDepth ? bs : 0) | (qs.movesVertices ? gs : 0) | (qs.sunShadow ? vs : 0) | (qs.airShadow ? Fs : 0) | (qs.discards ? zs : 0) | Ps("localPosition", Xs) | Ps("enchantSpeed", ds) | Ps("enchantTier", os) | Ss(qs.sky) | (qs.noise ? is : 0) | (qs.stars ? Ds : 0) | (qs.texel ? ts : 0) | (qs.skyCells ? Gs : 0), Ms.hooks[ss * Ys] = Us(qs.hooks.vertex), Ms.hooks[ss * Ys + 1] = Us(qs.hooks.surface), Ms.hooks[ss * Ys + 2] = Us(qs.hooks.light), Ms.moduleCodes[ss] = qs.moduleCode, Ms.reads[2 * ss] = qs.reads.vertex.join(" "), Ms.reads[2 * ss + 1] = qs.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const qs = Array(as).fill("");
        for (const Ms of ss) qs[Es(Ms.key)] = Ms.retryModuleCode ?? "";
        Ms.moduleCodes.push(...qs)
      }
      return Ms
    }

    function Hs(ss) {
      const {
        hooks: Ms,
        moduleCodes: qs,
        reads: Xs
      } = ss;
      return Array.from(ss.variantFlags, ((ss, ds) => {
        const os = ds * Ys,
          Zs = qs[as + ds];
        return {
          key: Ws(ds),
          hooks: {
            vertex: Qs(Ms[os]),
            surface: Qs(Ms[os + 1]),
            light: Qs(Ms[os + 2])
          },
          moduleCode: qs[ds],
          sceneDepth: 0 !== (ss & bs),
          sunShadow: 0 !== (ss & vs),
          airShadow: 0 !== (ss & Fs),
          movesVertices: 0 !== (ss & gs),
          discards: 0 !== (ss & zs),
          sky: 0 !== (ss & Bs) ? Ps.f : 0 !== (ss & Os) ? Ps.e : null,
          noise: 0 !== (ss & is),
          stars: 0 !== (ss & Ds),
          texel: 0 !== (ss & ts),
          skyCells: 0 !== (ss & Gs),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(qs[ds]),
          reads: {
            vertex: cs(Xs[2 * ds]),
            fragment: cs(Xs[2 * ds + 1])
          },
          ...Zs ? {
            retryModuleCode: Zs
          } : {}
        }
      }))
    }
  },
  8346: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => Ys,
      e: () => bs,
      f: () => as,
      j: () => Fs,
      n: () => zs,
      q: () => gs,
      s: () => vs
    });
    const Ps = ["terrain", "liquid", "model", "sky"],
      as = "bloxdSkyLight",
      Ys = "bloxdSky",
      bs = "bloxdDefaultSkyLight";

    function gs() {
      const ss = [];
      for (const Ms of [!1, !0])
        for (const qs of Ps) ss.push({
          strict: Ms,
          program: qs
        });
      return ss
    }

    function vs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function Fs(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function zs(ss, Ms) {
      return "off" !== Ms && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Ms) && !Fs(ss))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);