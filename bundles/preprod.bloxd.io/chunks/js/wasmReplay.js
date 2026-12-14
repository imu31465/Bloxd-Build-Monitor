export const id = 90;
export const ids = [90];
export const modules = {
  65320: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/bloxd_wasm_replay_bg.61bc8118acfc23898738.wasm"
  },
  9293: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(3341);
    const Tp = {
      bloxd_wasm: () => "55fdb021467d36a07712fe136c0c80dd0450a34a7ddfbc2abb48f78265fb37f5",
      bloxd_wasm_client: () => "8b297022599d52e29b8a0d0980090f094ec2b07948c0bc5fdf5a21e1d25d6d3f",
      bloxd_wasm_workers: () => "c770fd42c79efd6c4991b154ecafdf0518e2b3d77e6a84784d0b0d9820e5495d",
      bloxd_wasm_models: () => "bdffb2cbeabc3ab55c8806f78f63bd530efe0a0e94623504f59264f7709959f5",
      bloxd_wasm_webgpu: () => "de6d6369c90d8911c865893bc37a0280d65b1999a747bd9f334eec26275447ed",
      bloxd_wasm_webgl: () => "982aa9c3cfbd6ed204b778535cbf7a698dfa5a72cd138f4f6082a9ec21672dc2",
      bloxd_wasm_webgl1: () => "4615864545992fbf9bfaa5170ecb052cb228af9577d0c8e233dfa3d6a8ad4355",
      bloxd_wasm_replay: () => "ccf207f8bf8ca12e5243cdec6b380199b3904725f065ef2e84bebcb11c1d97b0",
      bloxd_wasm_recorder: () => "b770fe20fb1b1280c1317ce4816e5b769992031aeb79ec90f9af6d4b883cf9d4",
      bloxd_wasm_anim: () => "4939c3a337ccc020cdf13410737fe79f04ccd8b257bee4916a4f5997c01599bb",
      bloxd_wasm_textures: () => "cf1858202e8af4636fc6726370d503264042a1758c31a35f28da180be60b8ea6",
      bloxd_wasm_shader_pack: () => "9bc3d7b9a6a557d2fc0a5196a839697ff6e186b74e20ed04c7ad59eeae0d9070"
    };
    var zp = gp(7247);

    function Op(pp, op) {
      const gp = Object.prototype.hasOwnProperty.call(Tp, pp) ? Tp[pp]() : void 0;
      if (void 0 !== gp) return {
        sha256: gp,
        onMismatch: () => {
          (0, zp.q)(pp, op)
        },
        onReloaded: () => {
          (0, zp.q)(pp, "reload")
        }
      };
      throw new Zp.g(`${pp} has no release digest, so this build refuses it`)
    }
  },
  65313: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      BloxdReplayWasmError: () => Gp,
      loadReplayModule: () => Ep,
      markReplayTrapped: () => ep,
      replayMemoryBytes: () => tp,
      unloadReplayModule: () => hp
    });
    var Zp = {};
    gp.r(Zp), gp.d(Zp, {
      Gop: () => Tp,
      qb: () => mp,
      To: () => zp,
      default: () => Xp,
      initSync: () => np,
      Do: () => Op,
      Dpp: () => Dp,
      wop: () => ap
    });
    class Tp {
      __destroy_into_raw() {
        this.__wbg_generation !== Ip && bp("Gop");
        const pp = this.__wbg_ptr;
        return this.__wbg_ptr = 0, jp.unregister(this), pp
      }
      free() {
        if (this.__wbg_generation !== Ip) return void(this.__wbg_ptr = 0);
        const pp = this.__destroy_into_raw();
        Lp.xcQ9(pp, 0)
      }
      xop(pp, op, gp, Zp, Tp, zp) {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.e4yy(this.__wbg_ptr, pp, op, gp, Zp, Tp, zp)
      }
      close() {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.npgY(this.__wbg_ptr)
      }
      crop(pp, op) {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.iHJE(this.__wbg_ptr, pp, op)
      }
      eop(pp, op) {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.bKsr(this.__wbg_ptr, pp, op)
      }
      Kop() {
        this.__wbg_generation !== Ip && bp("Gop");
        return Lp.Vtp2(this.__wbg_ptr) >>> 0
      }
      fop() {
        this.__wbg_generation !== Ip && bp("Gop");
        return Lp.vwT1(this.__wbg_ptr) >>> 0
      }
      pgp() {
        this.__wbg_generation !== Ip && bp("Gop");
        return Lp.J2UN(this.__wbg_ptr) >>> 0
      }
      ogp() {
        this.__wbg_generation !== Ip && bp("Gop");
        return Lp.fgDc(this.__wbg_ptr) >>> 0
      }
      Eop(pp, op) {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.Z2xK(this.__wbg_ptr, pp, op)
      }
      constructor() {
        const pp = Lp.B0Ce();
        return this.__wbg_ptr = pp, this.__wbg_generation = Ip, jp.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.aeI5(this.__wbg_ptr)
      }
      kop() {
        this.__wbg_generation !== Ip && bp("Gop");
        return Lp.wS2y(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.NiS2(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.eKgr(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Ip && bp("Gop");
        return Lp.WxMw(this.__wbg_ptr) >>> 0
      }
      ggp() {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.JBcc(this.__wbg_ptr)
      }
      seek(pp, op) {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.Q4Rq(this.__wbg_ptr, pp, op)
      }
      Tgp(pp) {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.FnxF(this.__wbg_ptr, pp)
      }
      uop(pp) {
        this.__wbg_generation !== Ip && bp("Gop");
        const op = vp(pp, Lp.aSB8, Lp.bSp6),
          gp = kp;
        Lp.Usl6(this.__wbg_ptr, op, gp)
      }
      Qop(pp, op) {
        this.__wbg_generation !== Ip && bp("Gop");
        const gp = function(pp, op) {
            const gp = op(8 * pp.length, 8) >>> 0;
            return function() {
              null !== Cp && 0 !== Cp.byteLength || (Cp = new Float64Array(Lp.memory.buffer));
              return Cp
            }().set(pp, gp / 8), kp = pp.length, gp
          }(op, Lp.aSB8),
          Zp = kp;
        Lp.cQFt(this.__wbg_ptr, pp, gp, Zp)
      }
      Yop(pp, op) {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.puYY(this.__wbg_ptr, pp, op)
      }
      Zgp(pp) {
        this.__wbg_generation !== Ip && bp("Gop"), Lp.yCSW(this.__wbg_ptr, pp)
      }
      stage(pp) {
        this.__wbg_generation !== Ip && bp("Gop");
        return Lp.JMEd(this.__wbg_ptr, pp) >>> 0
      }
      step(pp, op) {
        this.__wbg_generation !== Ip && bp("Gop");
        return Lp.LyOJ(this.__wbg_ptr, pp, op) >>> 0
      }
    }

    function zp(pp, op) {
      const gp = vp(pp, Lp.aSB8, Lp.bSp6),
        Zp = kp,
        Tp = Lp.Mk8T(gp, Zp, op);
      if (Tp[1]) throw Sp(Tp[0])
    }

    function Op() {
      Lp.mGTN()
    }

    function Dp() {
      return Lp.Yc1M() >>> 0
    }

    function ap() {
      return Sp(Lp.YLRi())
    }

    function Bp() {
      return {
        __proto__: null,
        HEQc: {
          __proto__: null,
          f5yj: function(pp, op) {
            return qp(Error(ip(pp, op)))
          },
          cJB3: function() {
            return qp(Lp.memory)
          },
          piTD: function(pp, op) {
            throw new Error(ip(pp, op))
          },
          urPA: function(pp, op) {
            console.error(ip(pp, op))
          },
          u8Qw: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Tp.prototype[Symbol.dispose] = Tp.prototype.free);
    let Ip = 0;

    function lp(pp) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const op = Ip;
      return new FinalizationRegistry((gp => {
        op === Ip && void 0 !== Lp && pp(gp)
      }))
    }

    function bp(pp) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${pp} was used after its instance was recycled (__wbg_reset)`)
    }
    let jp = lp((pp => Lp.xcQ9(pp, 1)));

    function qp(pp) {
      Vp === dp.length && dp.push(dp.length + 1);
      const op = Vp;
      return Vp = dp[op], dp[op] = pp, op
    }
    let Cp = null;

    function ip(pp, op) {
      return function(pp, op) {
        Ap += op, Ap >= Fp && (Rp = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Rp.decode(), Ap = op);
        return Rp.decode(rp().subarray(pp, pp + op))
      }(pp >>> 0, op)
    }
    let Up = null;

    function rp() {
      return null !== Up && 0 !== Up.byteLength || (Up = new Uint8Array(Lp.memory.buffer)), Up
    }
    let dp = new Array(1024).fill(void 0);
    dp.push(void 0, null, !0, !1);
    let Vp = dp.length;

    function vp(pp, op, gp) {
      if (void 0 === gp) {
        const gp = yp.encode(pp),
          Zp = op(gp.length, 1) >>> 0;
        return rp().subarray(Zp, Zp + gp.length).set(gp), kp = gp.length, Zp
      }
      let Zp = pp.length,
        Tp = op(Zp, 1) >>> 0;
      const zp = rp();
      let Op = 0;
      for (; Op < Zp; Op++) {
        const op = pp.charCodeAt(Op);
        if (op > 127) break;
        zp[Tp + Op] = op
      }
      if (Op !== Zp) {
        0 !== Op && (pp = pp.slice(Op)), Tp = gp(Tp, Zp, Zp = Op + 3 * pp.length, 1) >>> 0;
        const op = rp().subarray(Tp + Op, Tp + Zp);
        Op += yp.encodeInto(pp, op).written, Tp = gp(Tp, Zp, Op, 1) >>> 0
      }
      return kp = Op, Tp
    }

    function Sp(pp) {
      const op = function(pp) {
        return dp[pp]
      }(pp);
      return function(pp) {
        pp < 1028 || (dp[pp] = Vp, Vp = pp)
      }(pp), op
    }
    let Rp = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Rp.decode();
    const Fp = 2146435072;
    let Ap = 0;
    const yp = new TextEncoder;
    "encodeInto" in yp || (yp.encodeInto = function(pp, op) {
      const gp = yp.encode(pp);
      return op.set(gp), {
        read: pp.length,
        written: gp.length
      }
    });
    let sp, Jp, Lp, kp = 0;

    function Mp(pp, op) {
      return Jp = pp, Lp = pp.exports, sp = op, Cp = null, Up = null, Lp.UrWJ(), Lp
    }

    function np(pp) {
      if (void 0 !== Lp) return Lp;
      void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
        module: pp
      } = pp) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const op = Bp();
      pp instanceof WebAssembly.Module || (pp = new WebAssembly.Module(pp));
      return Mp(new WebAssembly.Instance(pp, op), pp)
    }
    async function Xp(pp) {
      if (void 0 !== Lp) return Lp;
      void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
        module_or_path: pp
      } = pp) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const op = Bp();
      ("string" === typeof pp || "function" === typeof Request && pp instanceof Request || "function" === typeof URL && pp instanceof URL) && (pp = fetch(pp));
      const {
        instance: gp,
        module: Zp
      } = await async function(pp, op) {
        if ("function" === typeof Response && pp instanceof Response) {
          if (!pp.ok) throw new Error(`failed to fetch Wasm: ${pp.status} ${pp.statusText} fetching '${pp.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(pp, op)
          } catch (gp) {
            if (! function(pp) {
                switch (pp) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(pp.type) || "application/wasm" === pp.headers.get("Content-Type")) throw gp;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", gp)
          }
          const Zp = await pp.arrayBuffer();
          return await WebAssembly.instantiate(Zp, op)
        } {
          const gp = await WebAssembly.instantiate(pp, op);
          return gp instanceof WebAssembly.Instance ? {
            instance: gp,
            module: pp
          } : gp
        }
      }(await pp, op);
      return Mp(gp, Zp)
    }

    function mp() {
      Lp = void 0, Jp = void 0, Cp = null, Up = null, dp = new Array(1024).fill(void 0), dp.push(void 0, null, !0, !1), Vp = dp.length, Ip++, jp = lp((pp => Lp.xcQ9(pp, 1)))
    }
    var Wp = gp(3341),
      cp = gp(9293);
    class Gp extends Error {
      stage;
      constructor(pp, op) {
        super((0, Wp.w)(pp, op), {
          cause: op
        }), this.name = "BloxdReplayWasmError", this.stage = pp
      }
    }
    let wp = null,
      Pp = null,
      Hp = Promise.resolve(),
      Yp = 0,
      xp = null,
      Qp = null;

    function Ep() {
      if (Qp) return Promise.reject(Qp);
      if (Pp) return Pp;
      const pp = Yp,
        op = Hp,
        Tp = (async () => {
          let Tp;
          await op, wp ??= (0, Wp.A)(new gp.U(gp(65320)), (0, cp.b)("bloxd_wasm_replay", "optional"));
          try {
            Tp = await wp
          } catch (zp) {
            throw wp = null, new Gp((0, Wp.G)(zp), zp)
          }
          if (pp !== Yp) throw new Gp("instantiate", new Error("unloaded while loading"));
          try {
            await Xp({
              module_or_path: Tp
            })
          } catch (zp) {
            throw mp(), new Gp("instantiate", zp)
          }
          if (pp !== Yp) throw mp(), new Gp("instantiate", new Error("unloaded while loading"));
          return xp = ap(), Zp
        })();
      return Pp = Tp, Hp = Tp.catch((() => {})), Tp.catch((() => {
        Pp === Tp && (Pp = null)
      })), Tp
    }

    function hp() {
      Qp || fp()
    }

    function tp() {
      return xp?.buffer.byteLength ?? 0
    }

    function ep(pp) {
      return Qp || (Qp = new Gp("call", pp), fp()), Qp
    }

    function fp() {
      Yp++, mp(), Pp = null, xp = null
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);