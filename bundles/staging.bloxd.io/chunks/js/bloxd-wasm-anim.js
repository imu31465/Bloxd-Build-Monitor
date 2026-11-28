export const id = 5;
export const ids = [5];
export const modules = {
  55024: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/bloxd_wasm_anim_bg.1d0044058402726a46e8.wasm"
  },
  55022: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      BloxdAnimWasmError: () => Ut,
      compileAnimationPackInWasm: () => Zt
    });
    var dt = {};

    function qt(tt, jt, bt, dt, qt, Kt) {
      const Wt = it(tt, St.nUXl),
        Dt = Mt,
        Qt = it(jt, St.nUXl),
        Ct = Mt,
        Jt = it(bt, St.nUXl),
        Vt = Mt,
        pt = it(dt, St.nUXl),
        Tt = Mt,
        nt = it(qt, St.nUXl),
        ot = Mt;
      var Rt = rt(Kt) ? 0 : function(tt, jt) {
          const bt = jt(1 * tt.length, 1) >>> 0;
          return It().set(tt, bt / 1), Mt = tt.length, bt
        }(Kt, St.nUXl),
        lt = Mt;
      const Bt = St.jgw7(Wt, Dt, Qt, Ct, Jt, Vt, pt, Tt, nt, ot, Rt, lt);
      if (Bt[3]) throw zt(Bt[2]);
      var Yt, Nt, vt = (Yt = Bt[0], Nt = Bt[1], Yt >>>= 0, It().subarray(Yt / 1, Yt / 1 + Nt)).slice();
      return St.oDLs(Bt[0], 1 * Bt[1], 1), vt
    }

    function Kt(tt, jt) {
      const bt = Rt(tt, St.nUXl, St.aV5v),
        dt = Mt,
        qt = St.EEnE(bt, dt, jt);
      if (qt[1]) throw zt(qt[0])
    }

    function Wt() {
      St.dvFg()
    }

    function Dt() {
      return {
        __proto__: null,
        pdQZ: {
          __proto__: null,
          yL4W: function(tt, jt) {
            return Qt(Error(Vt(tt, jt)))
          },
          VQ1f: function(tt, jt) {
            const bt = Tt(jt),
              dt = "string" === typeof bt ? bt : void 0;
            var qt = rt(dt) ? 0 : Rt(dt, St.nUXl, St.aV5v),
              Kt = Mt;
            Jt().setInt32(tt + 4, Kt, !0), Jt().setInt32(tt + 0, qt, !0)
          },
          aVsB: function(tt, jt) {
            throw new Error(Vt(tt, jt))
          },
          rvHd: function(tt, jt) {
            console.error(Vt(tt, jt))
          },
          j1TT: function(tt) {
            zt(tt)
          }
        }
      }
    }

    function Qt(tt) {
      ot === nt.length && nt.push(nt.length + 1);
      const jt = ot;
      return ot = nt[jt], nt[jt] = tt, jt
    }
    bt.r(dt), bt.d(dt, {
      yat: () => qt,
      AC: () => Kt,
      default: () => st,
      initSync: () => ct,
      SJ: () => Wt
    });
    let Ct = null;

    function Jt() {
      return null !== Ct && Ct.buffer === St.memory.buffer || (Ct = new DataView(St.memory.buffer)), Ct
    }

    function Vt(tt, jt) {
      return function(tt, jt) {
        Yt += jt, Yt >= Bt && (lt = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), lt.decode(), Yt = jt);
        return lt.decode(It().subarray(tt, tt + jt))
      }(tt >>> 0, jt)
    }
    let pt = null;

    function It() {
      return null !== pt && 0 !== pt.byteLength || (pt = new Uint8Array(St.memory.buffer)), pt
    }

    function Tt(tt) {
      return nt[tt]
    }
    let nt = new Array(1024).fill(void 0);
    nt.push(void 0, null, !0, !1);
    let ot = nt.length;

    function rt(tt) {
      return void 0 === tt || null === tt
    }

    function it(tt, jt) {
      const bt = jt(4 * tt.length, 4) >>> 0,
        dt = Jt();
      for (let qt = 0; qt < tt.length; qt++) dt.setUint32(bt + 4 * qt, Qt(tt[qt]), !0);
      return Mt = tt.length, bt
    }

    function Rt(tt, jt, bt) {
      if (void 0 === bt) {
        const bt = Nt.encode(tt),
          dt = jt(bt.length, 1) >>> 0;
        return It().subarray(dt, dt + bt.length).set(bt), Mt = bt.length, dt
      }
      let dt = tt.length,
        qt = jt(dt, 1) >>> 0;
      const Kt = It();
      let Wt = 0;
      for (; Wt < dt; Wt++) {
        const jt = tt.charCodeAt(Wt);
        if (jt > 127) break;
        Kt[qt + Wt] = jt
      }
      if (Wt !== dt) {
        0 !== Wt && (tt = tt.slice(Wt)), qt = bt(qt, dt, dt = Wt + 3 * tt.length, 1) >>> 0;
        const jt = It().subarray(qt + Wt, qt + dt);
        Wt += Nt.encodeInto(tt, jt).written, qt = bt(qt, dt, Wt, 1) >>> 0
      }
      return Mt = Wt, qt
    }

    function zt(tt) {
      const jt = Tt(tt);
      return function(tt) {
        tt < 1028 || (nt[tt] = ot, ot = tt)
      }(tt), jt
    }
    let lt = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    lt.decode();
    const Bt = 2146435072;
    let Yt = 0;
    const Nt = new TextEncoder;
    "encodeInto" in Nt || (Nt.encodeInto = function(tt, jt) {
      const bt = Nt.encode(tt);
      return jt.set(bt), {
        read: tt.length,
        written: bt.length
      }
    });
    let vt, Ot, St, Mt = 0;

    function Ht(tt, jt) {
      return Ot = tt, St = tt.exports, vt = jt, Ct = null, pt = null, St.vpQ2(), St
    }

    function ct(tt) {
      if (void 0 !== St) return St;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jt = Dt();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return Ht(new WebAssembly.Instance(tt, jt), tt)
    }
    async function st(tt) {
      if (void 0 !== St) return St;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jt = Dt();
      ("string" === typeof tt || "function" === typeof Request && tt instanceof Request || "function" === typeof URL && tt instanceof URL) && (tt = fetch(tt));
      const {
        instance: bt,
        module: dt
      } = await async function(tt, jt) {
        if ("function" === typeof Response && tt instanceof Response) {
          if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(tt, jt)
          } catch (bt) {
            if (! function(tt) {
                switch (tt) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(tt.type) || "application/wasm" === tt.headers.get("Content-Type")) throw bt;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", bt)
          }
          const dt = await tt.arrayBuffer();
          return await WebAssembly.instantiate(dt, jt)
        } {
          const bt = await WebAssembly.instantiate(tt, jt);
          return bt instanceof WebAssembly.Instance ? {
            instance: bt,
            module: tt
          } : bt
        }
      }(await tt, jt);
      return Ht(bt, dt)
    }
    var mt = bt(2404),
      et = bt(7578);
    class Ut extends Error {
      stage;
      constructor(tt, jt) {
        super((0, mt.B)(tt, jt), {
          cause: jt
        }), this.name = "BloxdAnimWasmError", this.stage = tt
      }
    }
    let Gt = null,
      xt = null;

    function ht() {
      if (xt) throw xt
    }
    async function Zt(tt, jt, qt) {
      ht();
      const Kt = await (Gt ??= (async () => {
        let tt;
        try {
          tt = await (0, mt.F)(new bt.U(bt(55024)), (0, et.b)("bloxd_wasm_anim"))
        } catch (jt) {
          throw new Ut((0, mt.K)(jt), jt)
        }
        try {
          await st({
            module_or_path: tt
          })
        } catch (jt) {
          throw new Ut("instantiate", jt)
        }
        return dt
      })(), Gt.catch((() => {
        Gt = null
      })), Gt);
      ht();
      try {
        return Kt.yat(Object.entries(tt).flat(), [...jt.mobTypes], [...jt.vehicleTypes], [...jt.mobAiStates], [...jt.playerPoses], "builtIns" in qt ? qt.builtIns : void 0)
      } catch (Wt) {
        const tt = new Ut("call", Wt);
        throw Wt instanceof WebAssembly.RuntimeError && (xt = tt), tt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);