export const id = 163;
export const ids = [163];
export const modules = {
  8993: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      loadPageShaderPackCompiler: () => fp
    });
    var Lt = {};
    ht.r(Lt), ht.d(Lt, {
      wbt: () => Rt,
      cV: () => At,
      default: () => Ht,
      xbt: () => bt,
      Hbt: () => Ut,
      initSync: () => xt,
      Nm: () => Gt,
      Vbt: () => et,
      zbt: () => kt,
      abt: () => mt,
      iW: () => Tt,
      Ebt: () => Ot,
      TE: () => rt,
      Jbt: () => ft
    });
    class Rt {
      static __wrap(tt) {
        const pt = Object.create(Rt.prototype);
        return pt.__wbg_ptr = tt, it.register(pt, pt.__wbg_ptr, pt), pt
      }
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, it.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        yt.hS2z(tt, 0)
      }
      get tUt() {
        let tt, pt;
        try {
          const ht = yt.zLtJ(this.__wbg_ptr);
          return tt = ht[0], pt = ht[1], Bt(ht[0], ht[1])
        } finally {
          yt.uO6s(tt, pt, 1)
        }
      }
      get features() {
        const tt = yt.zVpX(this.__wbg_ptr);
        var pt = ot(tt[0], tt[1]);
        return yt.uO6s(tt[0], 4 * tt[1], 4), pt
      }
      get hooks() {
        const tt = yt.Lwsu(this.__wbg_ptr);
        var pt = It(tt[0], tt[1]).slice();
        return yt.uO6s(tt[0], 1 * tt[1], 1), pt
      }
      mapValidationMessage(tt, pt, ht, Lt, Rt) {
        let At, bt;
        try {
          const et = yt.TvDs(this.__wbg_ptr, tt, pt, ht, qt(Lt), qt(Rt));
          var Ut = et[0],
            Gt = et[1];
          if (et[3]) throw Ut = 0, Gt = 0, ut(et[2]);
          return At = Ut, bt = Gt, Bt(Ut, Gt)
        } finally {
          yt.uO6s(At, bt, 1)
        }
      }
      get moduleCodes() {
        const tt = yt.Wn98(this.__wbg_ptr);
        var pt = ot(tt[0], tt[1]);
        return yt.uO6s(tt[0], 4 * tt[1], 4), pt
      }
      get pUt() {
        let tt, pt;
        try {
          const ht = yt.uK4u(this.__wbg_ptr);
          return tt = ht[0], pt = ht[1], Bt(ht[0], ht[1])
        } finally {
          yt.uO6s(tt, pt, 1)
        }
      }
      get reads() {
        const tt = yt.PzMk(this.__wbg_ptr);
        var pt = ot(tt[0], tt[1]);
        return yt.uO6s(tt[0], 4 * tt[1], 4), pt
      }
      get validationModuleCodes() {
        const tt = yt.foLN(this.__wbg_ptr);
        var pt = ot(tt[0], tt[1]);
        return yt.uO6s(tt[0], 4 * tt[1], 4), pt
      }
      get validationModuleKeys() {
        const tt = yt.Zu1a(this.__wbg_ptr);
        var pt = It(tt[0], tt[1]).slice();
        return yt.uO6s(tt[0], 1 * tt[1], 1), pt
      }
      get variantFlags() {
        const tt = yt.zZ1J(this.__wbg_ptr);
        var pt, ht, Lt = (pt = tt[0], ht = tt[1], pt >>>= 0, (null !== Dt && 0 !== Dt.byteLength || (Dt = new Uint16Array(yt.memory.buffer)), Dt).subarray(pt / 2, pt / 2 + ht)).slice();
        return yt.uO6s(tt[0], 2 * tt[1], 2), Lt
      }
      get hUt() {
        let tt, pt;
        try {
          const ht = yt.e9A0(this.__wbg_ptr);
          return tt = ht[0], pt = ht[1], Bt(ht[0], ht[1])
        } finally {
          yt.uO6s(tt, pt, 1)
        }
      }
    }

    function At(tt, pt, ht, Lt, At, bt, Ut) {
      const Gt = Wt(tt, yt.eBlT),
        et = Nt,
        kt = Wt(pt, yt.eBlT),
        mt = Nt,
        Tt = Wt(ht, yt.eBlT),
        Ot = Nt,
        rt = dt(Lt, yt.eBlT),
        ft = Nt,
        Kt = Wt(At, yt.eBlT),
        it = Nt,
        qt = Wt(bt, yt.eBlT),
        ot = Nt,
        It = Wt(Ut, yt.eBlT),
        Qt = Nt,
        Yt = yt.uTIc(Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt);
      if (Yt[2]) throw ut(Yt[1]);
      return Rt.__wrap(Yt[0])
    }

    function bt() {
      const tt = yt.J5TQ();
      var pt = ot(tt[0], tt[1]);
      return yt.uO6s(tt[0], 4 * tt[1], 4), pt
    }

    function Ut() {
      const tt = yt.bqjB();
      var pt = ot(tt[0], tt[1]);
      return yt.uO6s(tt[0], 4 * tt[1], 4), pt
    }

    function Gt() {
      yt.Fp6H()
    }

    function et(tt, pt, ht, Lt, Rt) {
      let At, bt;
      try {
        const et = Wt(tt, yt.eBlT),
          kt = Nt,
          mt = dt(pt, yt.eBlT),
          Tt = Nt,
          Ot = Wt(ht, yt.eBlT),
          rt = Nt,
          ft = dt(Lt, yt.eBlT),
          Kt = Nt,
          it = function(tt, pt) {
            const ht = pt(1 * tt.length, 1) >>> 0;
            return jt().set(tt, ht / 1), Nt = tt.length, ht
          }(Rt, yt.eBlT),
          qt = Nt,
          ot = yt.EPHd(et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt);
        var Ut = ot[0],
          Gt = ot[1];
        if (ot[3]) throw Ut = 0, Gt = 0, ut(ot[2]);
        return At = Ut, bt = Gt, Bt(Ut, Gt)
      } finally {
        yt.uO6s(At, bt, 1)
      }
    }

    function kt() {
      let tt, pt;
      try {
        const ht = yt.Vge3();
        return tt = ht[0], pt = ht[1], Bt(ht[0], ht[1])
      } finally {
        yt.uO6s(tt, pt, 1)
      }
    }

    function mt(tt) {
      let pt, ht;
      try {
        const At = yt.H8hQ(tt);
        var Lt = At[0],
          Rt = At[1];
        if (At[3]) throw Lt = 0, Rt = 0, ut(At[2]);
        return pt = Lt, ht = Rt, Bt(Lt, Rt)
      } finally {
        yt.uO6s(pt, ht, 1)
      }
    }

    function Tt() {
      return yt.WdEj() >>> 0
    }

    function Ot() {
      let tt, pt;
      try {
        const ht = yt.BSIf();
        return tt = ht[0], pt = ht[1], Bt(ht[0], ht[1])
      } finally {
        yt.uO6s(tt, pt, 1)
      }
    }

    function rt(tt, pt) {
      let ht, Lt;
      try {
        const bt = Wt(tt, yt.eBlT),
          Ut = Nt,
          Gt = dt(pt, yt.eBlT),
          et = Nt,
          kt = yt.lpfl(bt, Ut, Gt, et);
        var Rt = kt[0],
          At = kt[1];
        if (kt[3]) throw Rt = 0, At = 0, ut(kt[2]);
        return ht = Rt, Lt = At, Bt(Rt, At)
      } finally {
        yt.uO6s(ht, Lt, 1)
      }
    }

    function ft(tt) {
      let pt, ht;
      try {
        const At = yt.xMhA(qt(tt));
        var Lt = At[0],
          Rt = At[1];
        if (At[3]) throw Lt = 0, Rt = 0, ut(At[2]);
        return pt = Lt, ht = Rt, Bt(Lt, Rt)
      } finally {
        yt.uO6s(pt, ht, 1)
      }
    }

    function Kt() {
      return {
        __proto__: null,
        Z0WN: {
          __proto__: null,
          u65z: function(tt, pt) {
            return qt(Error(Bt(tt, pt)))
          },
          EM6Y: function(tt) {
            return null === lt(tt)
          },
          CMSo: function(tt) {
            return "string" === typeof lt(tt)
          },
          Xmci: function(tt, pt) {
            const ht = lt(pt),
              Lt = "string" === typeof ht ? ht : void 0;
            var Rt, At = void 0 === (Rt = Lt) || null === Rt ? 0 : function(tt, pt, ht) {
                if (void 0 === ht) {
                  const ht = nt.encode(tt),
                    Lt = pt(ht.length, 1) >>> 0;
                  return jt().subarray(Lt, Lt + ht.length).set(ht), Nt = ht.length, Lt
                }
                let Lt = tt.length,
                  Rt = pt(Lt, 1) >>> 0;
                const At = jt();
                let bt = 0;
                for (; bt < Lt; bt++) {
                  const pt = tt.charCodeAt(bt);
                  if (pt > 127) break;
                  At[Rt + bt] = pt
                }
                if (bt !== Lt) {
                  0 !== bt && (tt = tt.slice(bt)), Rt = ht(Rt, Lt, Lt = bt + 3 * tt.length, 1) >>> 0;
                  const pt = jt().subarray(Rt + bt, Rt + Lt);
                  bt += nt.encodeInto(tt, pt).written, Rt = ht(Rt, Lt, bt, 1) >>> 0
                }
                return Nt = bt, Rt
              }(Lt, yt.eBlT, yt.bd1m),
              bt = Nt;
            Yt().setInt32(tt + 4, bt, !0), Yt().setInt32(tt + 0, At, !0)
          },
          cJTX: function(tt, pt) {
            throw new Error(Bt(tt, pt))
          },
          Lxak: function(tt, pt) {
            return lt(tt).charCodeAt(pt >>> 0)
          },
          cIr1: function(tt, pt) {
            console.error(Bt(tt, pt))
          },
          bNgb: function(tt) {
            return lt(tt).length
          },
          I1zH: function(tt, pt) {
            return qt(Bt(tt, pt))
          },
          RDqk: function(tt) {
            ut(tt)
          }
        }
      }
    }
    Symbol.dispose && (Rt.prototype[Symbol.dispose] = Rt.prototype.free);
    const it = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((tt => yt.hS2z(tt, 1)));

    function qt(tt) {
      st === Xt.length && Xt.push(Xt.length + 1);
      const pt = st;
      return st = Xt[pt], Xt[pt] = tt, pt
    }

    function ot(tt, pt) {
      tt >>>= 0;
      const ht = Yt(),
        Lt = [];
      for (let Rt = tt; Rt < tt + 4 * pt; Rt += 4) Lt.push(ut(ht.getUint32(Rt, !0)));
      return Lt
    }

    function It(tt, pt) {
      return tt >>>= 0, jt().subarray(tt / 1, tt / 1 + pt)
    }
    let Qt = null;

    function Yt() {
      return null !== Qt && Qt.buffer === yt.memory.buffer || (Qt = new DataView(yt.memory.buffer)), Qt
    }

    function Bt(tt, pt) {
      return function(tt, pt) {
        Ft += pt, Ft >= gt && (Pt = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Pt.decode(), Ft = pt);
        return Pt.decode(jt().subarray(tt, tt + pt))
      }(tt >>> 0, pt)
    }
    let Dt = null;
    let Mt = null;
    let Ct = null;

    function jt() {
      return null !== Ct && 0 !== Ct.byteLength || (Ct = new Uint8Array(yt.memory.buffer)), Ct
    }

    function lt(tt) {
      return Xt[tt]
    }
    let Xt = new Array(1024).fill(void 0);
    Xt.push(void 0, null, !0, !1);
    let st = Xt.length;

    function dt(tt, pt) {
      const ht = pt(4 * tt.length, 4) >>> 0;
      return (null !== Mt && 0 !== Mt.byteLength || (Mt = new Uint32Array(yt.memory.buffer)), Mt).set(tt, ht / 4), Nt = tt.length, ht
    }

    function Wt(tt, pt) {
      const ht = pt(4 * tt.length, 4) >>> 0,
        Lt = Yt();
      for (let Rt = 0; Rt < tt.length; Rt++) Lt.setUint32(ht + 4 * Rt, qt(tt[Rt]), !0);
      return Nt = tt.length, ht
    }

    function ut(tt) {
      const pt = lt(tt);
      return function(tt) {
        tt < 1028 || (Xt[tt] = st, st = tt)
      }(tt), pt
    }
    let Pt = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Pt.decode();
    const gt = 2146435072;
    let Ft = 0;
    const nt = new TextEncoder;
    "encodeInto" in nt || (nt.encodeInto = function(tt, pt) {
      const ht = nt.encode(tt);
      return pt.set(ht), {
        read: tt.length,
        written: ht.length
      }
    });
    let vt, Zt, yt, Nt = 0;

    function wt(tt, pt) {
      return Zt = tt, yt = tt.exports, vt = pt, Qt = null, Dt = null, Mt = null, Ct = null, yt.OMJ6(), yt
    }

    function xt(tt) {
      if (void 0 !== yt) return yt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const pt = Kt();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return wt(new WebAssembly.Instance(tt, pt), tt)
    }
    async function Ht(tt) {
      if (void 0 !== yt) return yt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const pt = Kt();
      ("string" === typeof tt || "function" === typeof Request && tt instanceof Request || "function" === typeof URL && tt instanceof URL) && (tt = fetch(tt));
      const {
        instance: ht,
        module: Lt
      } = await async function(tt, pt) {
        if ("function" === typeof Response && tt instanceof Response) {
          if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(tt, pt)
          } catch (ht) {
            if (! function(tt) {
                switch (tt) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(tt.type) || "application/wasm" === tt.headers.get("Content-Type")) throw ht;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", ht)
          }
          const Lt = await tt.arrayBuffer();
          return await WebAssembly.instantiate(Lt, pt)
        } {
          const ht = await WebAssembly.instantiate(tt, pt);
          return ht instanceof WebAssembly.Instance ? {
            instance: ht,
            module: tt
          } : ht
        }
      }(await tt, pt);
      return wt(ht, Lt)
    }
    var Vt = ht(3050),
      ct = ht(8997);
    class zt extends Error {
      stage;
      constructor(tt, pt) {
        super((0, Vt.F)(tt, pt), {
          cause: pt
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = tt
      }
    }
    let Et = null,
      St = null;

    function Jt() {
      return Et ? Promise.resolve(Et) : (St || (St = async function() {
        let tt;
        try {
          tt = await (0, Vt.H)(new ht.U(ht(9e3)), (0, ct.c)("bloxd_wasm_shader_pack", "optional"))
        } catch (pt) {
          throw new zt((0, Vt.L)(pt), pt)
        }
        try {
          await Ht({
            module_or_path: tt
          })
        } catch (pt) {
          throw new zt("instantiate", pt)
        }
        return Et = Lt, Et
      }(), St.then(void 0, (() => {
        St = null
      }))), St)
    }
    var tp = ht(9002);

    function pp(tt) {
      let [pt, ht, Lt, Rt] = tt;
      const At = {
        file: pt,
        line: ht,
        message: Lt
      };
      return Rt && (At.variants = Rt.map(tp.o)), At
    }

    function hp(tt) {
      return JSON.parse(tt).map(pp)
    }

    function Lp(tt, pt) {
      if (!Number.isInteger(tt) || tt < 0 || tt > 4294967295) throw new Error(`${pt} ${tt} is not a whole number from 0 to 4294967295`);
      return tt
    }

    function Rp(tt) {
      return [tt.named.map((tt => tt.name)), Uint32Array.from(tt.named, (tt => Lp(tt.id, "Texture ID")))]
    }
    const Ap = new WeakMap;
    const bp = new WeakMap,
      Up = new WeakSet;

    function Gp(tt, pt) {
      if (Up.has(tt)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return pt()
      } catch (ht) {
        throw ht instanceof WebAssembly.RuntimeError && Up.add(tt), ht
      }
    }

    function ep(tt) {
      let pt = bp.get(tt);
      if (!pt) {
        let ht, Lt;
        pt = {
          cV: (pt, ht) => Gp(tt, (() => function(tt, pt, ht) {
            const Lt = tt.cV(pt.map((tt => tt.path)), pt.map((tt => tt.source)), ...Rp(ht), ht.aliases.map((tt => tt.name)), ht.aliases.map((tt => tt.texture)), ht.aliases.map((tt => tt.kind)));
            let Rt = !1;
            try {
              const tt = Lt.validationModuleCodes,
                pt = Array.from(Lt.validationModuleKeys, ((pt, ht) => ({
                  key: (0, tp.o)(pt),
                  code: tt[ht]
                }))),
                ht = {
                  errors: hp(Lt.tUt),
                  offInStrict: hp(Lt.pUt),
                  warnings: hp(Lt.hUt),
                  variants: (0, tp.i)(Lt),
                  validationModules: pt,
                  features: Lt.features
                };
              return pt.forEach(((tt, pt) => {
                Ap.set(tt, {
                  pack: Lt,
                  index: pt
                })
              })), Rt = pt.length > 0, ht
            } finally {
              Rt || Lt.free()
            }
          }(tt, pt, ht))),
          mapValidationMessage: (pt, ht) => {
            const Lt = Ap.get(pt);
            if (!Lt) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return pp(JSON.parse(Gp(tt, (() => Lt.pack.mapValidationMessage(Lt.index, ht.lineNum, ht.linePos, ht.message, ht.type)))))
          },
          Vbt: pt => Gp(tt, (() => function(tt, pt) {
            const ht = new Int32Array(pt.length),
              Lt = [];
            return pt.forEach(((tt, pt) => {
              ht[pt] = tt.variants ? tt.variants.length : -1;
              for (const ht of tt.variants ?? []) Lt.push((0, tp.l)(ht))
            })), hp(tt.Vbt(pt.map((tt => tt.file)), Uint32Array.from(pt, (tt => Lp(tt.line, "Diagnostic line"))), pt.map((tt => tt.message)), ht, Uint8Array.from(Lt)))
          }(tt, pt))),
          TE: pt => Gp(tt, (() => tt.TE(...Rp(pt)))),
          get SHADER_PACK_HEADER_VERSION() {
            return ht ??= Gp(tt, (() => tt.Ebt())), ht
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Lt ??= Gp(tt, (() => {
              const pt = tt.Hbt();
              return tt.xbt().map(((tt, ht) => ({
                path: tt,
                source: pt[ht]
              })))
            })), Lt
          },
          Jbt: pt => Gp(tt, (() => tt.Jbt(pt))),
          resolveHeader: pt => Gp(tt, (() => tt.abt((0, tp.l)(pt)))),
          zbt: () => Gp(tt, (() => tt.zbt()))
        }, bp.set(tt, pt)
      }
      return pt
    }
    var kp = ht(5619),
      mp = ht(969),
      Tp = ht(5227);
    const Op = "bloxdShaderPackWasmFailureReported";
    let rp = null;

    function fp() {
      return rp ??= async function() {
        if ("undefined" === typeof WebAssembly) return Kp("unsupported", "This browser has no WebAssembly"), null;
        const tt = (0, Tp.loadShaderPackTextures)().then((() => !0), (tt => (console.error("Could not load the shader pack textures, so shader packs can't run", tt), !1)));
        try {
          await (0, mp.j)();
          const pt = await async function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jt;
            return ep(await tt())
          }();
          return await tt ? pt : null
        } catch (pt) {
          const tt = pt instanceof Error ? pt.message : String(pt);
          return Kp(kp.b[pt instanceof zt ? pt.stage : "instantiate"], tt), null
        }
      }(), rp
    }

    function Kp(tt, pt) {
      (0, kp.f)(Op, `Shader pack wasm ${tt}, so shader packs can't run: ${pt}`, pt, `shader_pack_${tt}`)
    }
  },
  9e3: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bloxd_wasm_shader_pack_bg.397256a862125f854f58.wasm"
  },
  8997: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(3050),
      Rt = ht(6987),
      At = ht(6975);

    function bt(tt, pt) {
      const ht = Object.prototype.hasOwnProperty.call(Rt.d, tt) ? Rt.d[tt]() : void 0;
      if (void 0 !== ht) return {
        sha256: ht,
        onMismatch: () => {
          (0, At.y)(tt, pt)
        },
        onReloaded: () => {
          (0, At.y)(tt, "reload")
        }
      };
      throw new Lt.l(`${tt} has no release digest, so this build refuses it`)
    }
  },
  9002: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => jt,
      i: () => lt,
      l: () => Dt,
      o: () => Bt
    });
    var Lt = ht(9011);
    const Rt = 8,
      At = 3,
      bt = 1,
      Ut = 2,
      Gt = 4,
      et = 8,
      kt = 16,
      mt = 32,
      Tt = 64,
      Ot = 128,
      rt = 256,
      ft = 512,
      Kt = 1024,
      it = 2048,
      qt = 16384,
      ot = 32768,
      It = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Lt.j, Lt.g];

    function Qt(tt) {
      if (!tt) return 0;
      const pt = It.indexOf(tt);
      if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
      return pt
    }

    function Yt(tt) {
      if (0 === tt) return null;
      const pt = It[tt];
      if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
      return pt
    }

    function Bt(tt) {
      const pt = Lt.e.length;
      return {
        strict: tt >= pt,
        program: Lt.e[tt % pt]
      }
    }

    function Dt(tt) {
      return Number(tt.strict) * Lt.e.length + Lt.e.indexOf(tt.program)
    }

    function Mt(tt) {
      return "" === tt ? [] : tt.split(" ")
    }

    function Ct(tt) {
      if (null === tt) return 0;
      if (tt === Lt.j) return rt;
      if (tt === Lt.g) return ft;
      throw new Error(`"${tt}" is not what bloxdSky calls`)
    }

    function jt(tt) {
      const pt = {
        variantFlags: new Uint16Array(Rt),
        hooks: new Uint8Array(Rt * At),
        moduleCodes: Array(Rt).fill(""),
        reads: Array(2 * Rt).fill("")
      };
      for (const ht of tt) {
        const tt = Dt(ht.key),
          Lt = (tt, pt) => null === ht.hooks.surface || ht.reads.fragment.includes(tt) ? 0 : pt;
        pt.variantFlags[tt] = (ht.sceneDepth ? bt : 0) | (ht.movesVertices ? Ut : 0) | (ht.sunShadow ? Gt : 0) | (ht.airShadow ? et : 0) | (ht.discards ? kt : 0) | Lt("localPosition", mt) | Lt("enchantSpeed", Tt) | Lt("enchantTier", Ot) | Ct(ht.sky) | (ht.noise ? Kt : 0) | (ht.stars ? it : 0) | (ht.texel ? qt : 0) | (ht.skyCells ? ot : 0), pt.hooks[tt * At] = Qt(ht.hooks.vertex), pt.hooks[tt * At + 1] = Qt(ht.hooks.surface), pt.hooks[tt * At + 2] = Qt(ht.hooks.light), pt.moduleCodes[tt] = ht.moduleCode, pt.reads[2 * tt] = ht.reads.vertex.join(" "), pt.reads[2 * tt + 1] = ht.reads.fragment.join(" ")
      }
      if (tt.some((tt => void 0 !== tt.retryModuleCode))) {
        const ht = Array(Rt).fill("");
        for (const pt of tt) ht[Dt(pt.key)] = pt.retryModuleCode ?? "";
        pt.moduleCodes.push(...ht)
      }
      return pt
    }

    function lt(tt) {
      const {
        hooks: pt,
        moduleCodes: ht,
        reads: mt
      } = tt;
      return Array.from(tt.variantFlags, ((tt, Tt) => {
        const Ot = Tt * At,
          It = ht[Rt + Tt];
        return {
          key: Bt(Tt),
          hooks: {
            vertex: Yt(pt[Ot]),
            surface: Yt(pt[Ot + 1]),
            light: Yt(pt[Ot + 2])
          },
          moduleCode: ht[Tt],
          sceneDepth: 0 !== (tt & bt),
          sunShadow: 0 !== (tt & Gt),
          airShadow: 0 !== (tt & et),
          movesVertices: 0 !== (tt & Ut),
          discards: 0 !== (tt & kt),
          sky: 0 !== (tt & rt) ? Lt.j : 0 !== (tt & ft) ? Lt.g : null,
          noise: 0 !== (tt & Kt),
          stars: 0 !== (tt & it),
          texel: 0 !== (tt & qt),
          skyCells: 0 !== (tt & ot),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(ht[Tt]),
          reads: {
            vertex: Mt(mt[2 * Tt]),
            fragment: Mt(mt[2 * Tt + 1])
          },
          ...It ? {
            retryModuleCode: It
          } : {}
        }
      }))
    }
  },
  9011: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      f: () => At,
      g: () => bt,
      j: () => Rt,
      l: () => et,
      o: () => kt,
      r: () => Ut,
      t: () => Gt
    });
    const Lt = ["terrain", "liquid", "model", "sky"],
      Rt = "bloxdSkyLight",
      At = "bloxdSky",
      bt = "bloxdDefaultSkyLight";

    function Ut() {
      const tt = [];
      for (const pt of [!1, !0])
        for (const ht of Lt) tt.push({
          strict: pt,
          program: ht
        });
      return tt
    }

    function Gt(tt) {
      return `${tt.strict?"strict":"allow"}.${tt.program}`
    }

    function et(tt) {
      return !tt.hooks.vertex && !tt.hooks.surface && !tt.hooks.light
    }

    function kt(tt, pt) {
      return "off" !== pt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === pt) && !et(tt))))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);