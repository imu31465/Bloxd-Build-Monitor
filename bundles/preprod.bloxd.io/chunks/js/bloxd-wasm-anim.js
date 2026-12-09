export const id = 5;
export const ids = [5];
export const modules = {
  46671: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bloxd_wasm_anim_bg.f46554f02fd32a956489.wasm"
  },
  46668: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      BloxdAnimWasmError: () => Pt,
      compileAnimationPackInWasm: () => vt
    });
    var Lt = {};

    function Rt(tt, pt, ht, Lt, Rt, At) {
      const bt = qt(tt, jt.GuMF),
        Ut = lt,
        Gt = qt(pt, jt.GuMF),
        et = lt,
        kt = qt(ht, jt.GuMF),
        mt = lt,
        Tt = qt(Lt, jt.GuMF),
        rt = lt,
        ft = qt(Rt, jt.GuMF),
        Kt = lt;
      var ot = it(At) ? 0 : function(tt, pt) {
          const ht = pt(1 * tt.length, 1) >>> 0;
          return Ot().set(tt, ht / 1), lt = tt.length, ht
        }(At, jt.GuMF),
        Qt = lt;
      const Yt = jt.OV4n(bt, Ut, Gt, et, kt, mt, Tt, rt, ft, Kt, ot, Qt);
      if (Yt[3]) throw It(Yt[2]);
      var Bt, Dt, Mt = (Bt = Yt[0], Dt = Yt[1], Bt >>>= 0, Ot().subarray(Bt / 1, Bt / 1 + Dt)).slice();
      return jt.jI43(Yt[0], 1 * Yt[1], 1), Mt
    }

    function At(tt, pt) {
      const ht = ot(tt, jt.GuMF, jt.WF4v),
        Lt = lt,
        Rt = jt.cw6x(ht, Lt, pt);
      if (Rt[1]) throw It(Rt[0])
    }

    function bt() {
      jt.Whc7()
    }

    function Ut() {
      return {
        __proto__: null,
        ZAx3: {
          __proto__: null,
          F1Hv: function(tt, pt) {
            return Gt(Error(mt(tt, pt)))
          },
          JV36: function(tt, pt) {
            const ht = rt(pt),
              Lt = "string" === typeof ht ? ht : void 0;
            var Rt = it(Lt) ? 0 : ot(Lt, jt.GuMF, jt.WF4v),
              At = lt;
            kt().setInt32(tt + 4, At, !0), kt().setInt32(tt + 0, Rt, !0)
          },
          CpYB: function(tt, pt) {
            throw new Error(mt(tt, pt))
          },
          zil1: function(tt, pt) {
            console.error(mt(tt, pt))
          },
          cDlU: function(tt) {
            It(tt)
          }
        }
      }
    }

    function Gt(tt) {
      Kt === ft.length && ft.push(ft.length + 1);
      const pt = Kt;
      return Kt = ft[pt], ft[pt] = tt, pt
    }
    ht.r(Lt), ht.d(Lt, {
      fet: () => Rt,
      ym: () => At,
      default: () => dt,
      initSync: () => st,
      Nm: () => bt
    });
    let et = null;

    function kt() {
      return null !== et && et.buffer === jt.memory.buffer || (et = new DataView(jt.memory.buffer)), et
    }

    function mt(tt, pt) {
      return function(tt, pt) {
        Bt += pt, Bt >= Yt && (Qt = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Qt.decode(), Bt = pt);
        return Qt.decode(Ot().subarray(tt, tt + pt))
      }(tt >>> 0, pt)
    }
    let Tt = null;

    function Ot() {
      return null !== Tt && 0 !== Tt.byteLength || (Tt = new Uint8Array(jt.memory.buffer)), Tt
    }

    function rt(tt) {
      return ft[tt]
    }
    let ft = new Array(1024).fill(void 0);
    ft.push(void 0, null, !0, !1);
    let Kt = ft.length;

    function it(tt) {
      return void 0 === tt || null === tt
    }

    function qt(tt, pt) {
      const ht = pt(4 * tt.length, 4) >>> 0,
        Lt = kt();
      for (let Rt = 0; Rt < tt.length; Rt++) Lt.setUint32(ht + 4 * Rt, Gt(tt[Rt]), !0);
      return lt = tt.length, ht
    }

    function ot(tt, pt, ht) {
      if (void 0 === ht) {
        const ht = Dt.encode(tt),
          Lt = pt(ht.length, 1) >>> 0;
        return Ot().subarray(Lt, Lt + ht.length).set(ht), lt = ht.length, Lt
      }
      let Lt = tt.length,
        Rt = pt(Lt, 1) >>> 0;
      const At = Ot();
      let bt = 0;
      for (; bt < Lt; bt++) {
        const pt = tt.charCodeAt(bt);
        if (pt > 127) break;
        At[Rt + bt] = pt
      }
      if (bt !== Lt) {
        0 !== bt && (tt = tt.slice(bt)), Rt = ht(Rt, Lt, Lt = bt + 3 * tt.length, 1) >>> 0;
        const pt = Ot().subarray(Rt + bt, Rt + Lt);
        bt += Dt.encodeInto(tt, pt).written, Rt = ht(Rt, Lt, bt, 1) >>> 0
      }
      return lt = bt, Rt
    }

    function It(tt) {
      const pt = rt(tt);
      return function(tt) {
        tt < 1028 || (ft[tt] = Kt, Kt = tt)
      }(tt), pt
    }
    let Qt = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Qt.decode();
    const Yt = 2146435072;
    let Bt = 0;
    const Dt = new TextEncoder;
    "encodeInto" in Dt || (Dt.encodeInto = function(tt, pt) {
      const ht = Dt.encode(tt);
      return pt.set(ht), {
        read: tt.length,
        written: ht.length
      }
    });
    let Mt, Ct, jt, lt = 0;

    function Xt(tt, pt) {
      return Ct = tt, jt = tt.exports, Mt = pt, et = null, Tt = null, jt.O4my(), jt
    }

    function st(tt) {
      if (void 0 !== jt) return jt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const pt = Ut();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return Xt(new WebAssembly.Instance(tt, pt), tt)
    }
    async function dt(tt) {
      if (void 0 !== jt) return jt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const pt = Ut();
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
      return Xt(ht, Lt)
    }
    var Wt = ht(3050),
      ut = ht(8997);
    class Pt extends Error {
      stage;
      constructor(tt, pt) {
        super((0, Wt.F)(tt, pt), {
          cause: pt
        }), this.name = "BloxdAnimWasmError", this.stage = tt
      }
    }
    let gt = null,
      Ft = null;

    function nt() {
      if (Ft) throw Ft
    }
    async function vt(tt, pt, Rt) {
      nt();
      const At = await (gt ??= (async () => {
        let tt;
        try {
          tt = await (0, Wt.H)(new ht.U(ht(46671)), (0, ut.c)("bloxd_wasm_anim", "optional"))
        } catch (pt) {
          throw new Pt((0, Wt.L)(pt), pt)
        }
        try {
          await dt({
            module_or_path: tt
          })
        } catch (pt) {
          throw new Pt("instantiate", pt)
        }
        return Lt
      })(), gt.catch((() => {
        gt = null
      })), gt);
      nt();
      try {
        return At.fet(Object.entries(tt).flat(), [...pt.mobTypes], [...pt.vehicleTypes], [...pt.mobAiStates], [...pt.playerPoses], "builtIns" in Rt ? Rt.builtIns : void 0)
      } catch (bt) {
        const tt = new Pt("call", bt);
        throw bt instanceof WebAssembly.RuntimeError && (Ft = tt), tt
      }
    }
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
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);