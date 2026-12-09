export const id = 87;
export const ids = [87];
export const modules = {
  68453: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bloxd_wasm_replay_bg.bb3d06b270b20beae125.wasm"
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
  68447: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      BloxdReplayWasmError: () => ut,
      loadReplayModule: () => yt,
      markReplayTrapped: () => xt,
      replayMemoryBytes: () => wt,
      unloadReplayModule: () => Nt
    });
    var Lt = {};
    ht.r(Lt), ht.d(Lt, {
      uet: () => Rt,
      pmt: () => st,
      ym: () => At,
      default: () => Xt,
      initSync: () => lt,
      Nm: () => bt,
      TGt: () => Ut,
      Fet: () => Gt
    });
    class Rt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, kt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Mt.Ksum(tt, 0)
      }
      xet(tt, pt, ht, Lt, Rt, At) {
        Mt.h8Kp(this.__wbg_ptr, tt, pt, ht, Lt, Rt, At)
      }
      close() {
        Mt.sTJ2(this.__wbg_ptr)
      }
      crop(tt, pt) {
        Mt.O7fO(this.__wbg_ptr, tt, pt)
      }
      cet(tt, pt) {
        Mt.NM4E(this.__wbg_ptr, tt, pt)
      }
      aet() {
        return Mt.QEWV(this.__wbg_ptr) >>> 0
      }
      zet() {
        return Mt.iCKr(this.__wbg_ptr) >>> 0
      }
      Eet() {
        return Mt.gpbz(this.__wbg_ptr) >>> 0
      }
      tkt() {
        return Mt.TbKK(this.__wbg_ptr) >>> 0
      }
      Vet(tt, pt) {
        Mt.Xre0(this.__wbg_ptr, tt, pt)
      }
      constructor() {
        const tt = Mt.cXDf();
        return this.__wbg_ptr = tt, kt.register(this, this.__wbg_ptr, this), this
      }
      open() {
        Mt.vDC7(this.__wbg_ptr)
      }
      Det() {
        return Mt.CErh(this.__wbg_ptr) >>> 0
      }
      pause() {
        Mt.EGGB(this.__wbg_ptr)
      }
      play() {
        Mt.R2MY(this.__wbg_ptr)
      }
      save() {
        return Mt.OdN4(this.__wbg_ptr) >>> 0
      }
      pkt() {
        Mt.CCM6(this.__wbg_ptr)
      }
      seek(tt, pt) {
        Mt.pIY4(this.__wbg_ptr, tt, pt)
      }
      Lkt(tt) {
        Mt.cz8L(this.__wbg_ptr, tt)
      }
      Het(tt, pt) {
        const ht = function(tt, pt) {
            const ht = pt(8 * tt.length, 8) >>> 0;
            return function() {
              null !== Tt && 0 !== Tt.byteLength || (Tt = new Float64Array(Mt.memory.buffer));
              return Tt
            }().set(tt, ht / 8), Ct = tt.length, ht
          }(pt, Mt.hNqn),
          Lt = Ct;
        Mt.V40C(this.__wbg_ptr, tt, ht, Lt)
      }
      Zet(tt, pt) {
        Mt.XAeH(this.__wbg_ptr, tt, pt)
      }
      hkt(tt) {
        Mt.iVrd(this.__wbg_ptr, tt)
      }
      stage(tt) {
        return Mt.aQ6d(this.__wbg_ptr, tt) >>> 0
      }
      step(tt, pt) {
        return Mt.wyPv(this.__wbg_ptr, tt, pt) >>> 0
      }
    }

    function At(tt, pt) {
      const ht = function(tt, pt, ht) {
          if (void 0 === ht) {
            const ht = Yt.encode(tt),
              Lt = pt(ht.length, 1) >>> 0;
            return ft().subarray(Lt, Lt + ht.length).set(ht), Ct = ht.length, Lt
          }
          let Lt = tt.length,
            Rt = pt(Lt, 1) >>> 0;
          const At = ft();
          let bt = 0;
          for (; bt < Lt; bt++) {
            const pt = tt.charCodeAt(bt);
            if (pt > 127) break;
            At[Rt + bt] = pt
          }
          if (bt !== Lt) {
            0 !== bt && (tt = tt.slice(bt)), Rt = ht(Rt, Lt, Lt = bt + 3 * tt.length, 1) >>> 0;
            const pt = ft().subarray(Rt + bt, Rt + Lt);
            bt += Yt.encodeInto(tt, pt).written, Rt = ht(Rt, Lt, bt, 1) >>> 0
          }
          return Ct = bt, Rt
        }(tt, Mt.hNqn, Mt.lRwk),
        Lt = Ct,
        Rt = Mt.al4H(ht, Lt, pt);
      if (Rt[1]) throw qt(Rt[0])
    }

    function bt() {
      Mt.DGaa()
    }

    function Ut() {
      return Mt.VgY6() >>> 0
    }

    function Gt() {
      return qt(Mt.ZzNf())
    }

    function et() {
      return {
        __proto__: null,
        JSla: {
          __proto__: null,
          mG8z: function(tt, pt) {
            return mt(Error(Ot(tt, pt)))
          },
          S608: function() {
            return mt(Mt.memory)
          },
          I6nF: function(tt, pt) {
            throw new Error(Ot(tt, pt))
          },
          zhTS: function(tt, pt) {
            console.error(Ot(tt, pt))
          },
          CxmA: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Rt.prototype[Symbol.dispose] = Rt.prototype.free);
    const kt = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((tt => Mt?.__wbg_replaymodule_free(tt, 1)));

    function mt(tt) {
      it === Kt.length && Kt.push(Kt.length + 1);
      const pt = it;
      return it = Kt[pt], Kt[pt] = tt, pt
    }
    let Tt = null;

    function Ot(tt, pt) {
      return function(tt, pt) {
        Qt += pt, Qt >= It && (ot = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ot.decode(), Qt = pt);
        return ot.decode(ft().subarray(tt, tt + pt))
      }(tt >>> 0, pt)
    }
    let rt = null;

    function ft() {
      return null !== rt && 0 !== rt.byteLength || (rt = new Uint8Array(Mt.memory.buffer)), rt
    }
    let Kt = new Array(1024).fill(void 0);
    Kt.push(void 0, null, !0, !1);
    let it = Kt.length;

    function qt(tt) {
      const pt = function(tt) {
        return Kt[tt]
      }(tt);
      return function(tt) {
        tt < 1028 || (Kt[tt] = it, it = tt)
      }(tt), pt
    }
    let ot = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ot.decode();
    const It = 2146435072;
    let Qt = 0;
    const Yt = new TextEncoder;
    "encodeInto" in Yt || (Yt.encodeInto = function(tt, pt) {
      const ht = Yt.encode(tt);
      return pt.set(ht), {
        read: tt.length,
        written: ht.length
      }
    });
    let Bt, Dt, Mt, Ct = 0;

    function jt(tt, pt) {
      return Dt = tt, Mt = tt.exports, Bt = pt, Tt = null, rt = null, Mt.lrkO(), Mt
    }

    function lt(tt) {
      if (void 0 !== Mt) return Mt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const pt = et();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return jt(new WebAssembly.Instance(tt, pt), tt)
    }
    async function Xt(tt) {
      if (void 0 !== Mt) return Mt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const pt = et();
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
      return jt(ht, Lt)
    }

    function st() {
      Mt = void 0, Dt = void 0, Tt = null, rt = null, Kt = new Array(1024).fill(void 0), Kt.push(void 0, null, !0, !1), it = Kt.length
    }
    var dt = ht(3050),
      Wt = ht(8997);
    class ut extends Error {
      stage;
      constructor(tt, pt) {
        super((0, dt.F)(tt, pt), {
          cause: pt
        }), this.name = "BloxdReplayWasmError", this.stage = tt
      }
    }
    let Pt = null,
      gt = null,
      Ft = Promise.resolve(),
      nt = 0,
      vt = null,
      Zt = null;

    function yt() {
      if (Zt) return Promise.reject(Zt);
      if (gt) return gt;
      const tt = nt,
        pt = Ft,
        Rt = (async () => {
          let Rt;
          await pt, Pt ??= (0, dt.H)(new ht.U(ht(68453)), (0, Wt.c)("bloxd_wasm_replay", "optional"));
          try {
            Rt = await Pt
          } catch (At) {
            throw Pt = null, new ut((0, dt.L)(At), At)
          }
          if (tt !== nt) throw new ut("instantiate", new Error("unloaded while loading"));
          try {
            await Xt({
              module_or_path: Rt
            })
          } catch (At) {
            throw st(), new ut("instantiate", At)
          }
          if (tt !== nt) throw st(), new ut("instantiate", new Error("unloaded while loading"));
          return vt = Gt(), Lt
        })();
      return gt = Rt, Ft = Rt.catch((() => {})), Rt.catch((() => {
        gt === Rt && (gt = null)
      })), Rt
    }

    function Nt() {
      Zt || Ht()
    }

    function wt() {
      return vt?.buffer.byteLength ?? 0
    }

    function xt(tt) {
      return Zt || (Zt = new ut("call", tt), Ht()), Zt
    }

    function Ht() {
      nt++, st(), gt = null, vt = null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);