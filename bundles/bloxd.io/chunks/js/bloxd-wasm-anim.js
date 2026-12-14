export const id = 5;
export const ids = [5];
export const modules = {
  45331: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/bloxd_wasm_anim_bg.ca5b332868df8c4a2ca2.wasm"
  },
  45322: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      BloxdAnimWasmError: () => mp,
      compileAnimationPackInWasm: () => wp
    });
    var Zp = {};

    function Tp(pp, op, gp, Zp, Tp, zp) {
      const Op = rp(pp, sp.fDtw),
        Dp = Jp,
        ap = rp(op, sp.fDtw),
        Bp = Jp,
        Ip = rp(gp, sp.fDtw),
        lp = Jp,
        bp = rp(Zp, sp.fDtw),
        qp = Jp,
        Cp = rp(Tp, sp.fDtw),
        ip = Jp;
      var dp = Up(zp) ? 0 : function(pp, op) {
          const gp = op(1 * pp.length, 1) >>> 0;
          return jp().set(pp, gp / 1), Jp = pp.length, gp
        }(zp, sp.fDtw),
        vp = Jp;
      const Sp = sp.K4vq(Op, Dp, ap, Bp, Ip, lp, bp, qp, Cp, ip, dp, vp);
      if (Sp[3]) throw Vp(Sp[2]);
      var Rp, Fp, Ap = (Rp = Sp[0], Fp = Sp[1], Rp >>>= 0, jp().subarray(Rp / 1, Rp / 1 + Fp)).slice();
      return sp.lKNY(Sp[0], 1 * Sp[1], 1), Ap
    }

    function zp(pp, op) {
      const gp = dp(pp, sp.fDtw, sp.Hfsk),
        Zp = Jp,
        Tp = sp.crxe(gp, Zp, op);
      if (Tp[1]) throw Vp(Tp[0])
    }

    function Op() {
      sp.MLdg()
    }

    function Dp() {
      return {
        __proto__: null,
        n90c: {
          __proto__: null,
          lXcS: function(pp, op) {
            return ap(Error(lp(pp, op)))
          },
          bcAF: function(pp, op) {
            const gp = qp(op),
              Zp = "string" === typeof gp ? gp : void 0;
            var Tp = Up(Zp) ? 0 : dp(Zp, sp.fDtw, sp.Hfsk),
              zp = Jp;
            Ip().setInt32(pp + 4, zp, !0), Ip().setInt32(pp + 0, Tp, !0)
          },
          UdDq: function(pp, op) {
            throw new Error(lp(pp, op))
          },
          DCsJ: function(pp, op) {
            console.error(lp(pp, op))
          },
          nQEQ: function(pp) {
            Vp(pp)
          }
        }
      }
    }

    function ap(pp) {
      ip === Cp.length && Cp.push(Cp.length + 1);
      const op = ip;
      return ip = Cp[op], Cp[op] = pp, op
    }
    gp.r(Zp), gp.d(Zp, {
      Bop: () => Tp,
      To: () => zp,
      default: () => Mp,
      initSync: () => kp,
      Do: () => Op
    });
    let Bp = null;

    function Ip() {
      return null !== Bp && Bp.buffer === sp.memory.buffer || (Bp = new DataView(sp.memory.buffer)), Bp
    }

    function lp(pp, op) {
      return function(pp, op) {
        Rp += op, Rp >= Sp && (vp = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), vp.decode(), Rp = op);
        return vp.decode(jp().subarray(pp, pp + op))
      }(pp >>> 0, op)
    }
    let bp = null;

    function jp() {
      return null !== bp && 0 !== bp.byteLength || (bp = new Uint8Array(sp.memory.buffer)), bp
    }

    function qp(pp) {
      return Cp[pp]
    }
    let Cp = new Array(1024).fill(void 0);
    Cp.push(void 0, null, !0, !1);
    let ip = Cp.length;

    function Up(pp) {
      return void 0 === pp || null === pp
    }

    function rp(pp, op) {
      const gp = op(4 * pp.length, 4) >>> 0,
        Zp = Ip();
      for (let Tp = 0; Tp < pp.length; Tp++) Zp.setUint32(gp + 4 * Tp, ap(pp[Tp]), !0);
      return Jp = pp.length, gp
    }

    function dp(pp, op, gp) {
      if (void 0 === gp) {
        const gp = Fp.encode(pp),
          Zp = op(gp.length, 1) >>> 0;
        return jp().subarray(Zp, Zp + gp.length).set(gp), Jp = gp.length, Zp
      }
      let Zp = pp.length,
        Tp = op(Zp, 1) >>> 0;
      const zp = jp();
      let Op = 0;
      for (; Op < Zp; Op++) {
        const op = pp.charCodeAt(Op);
        if (op > 127) break;
        zp[Tp + Op] = op
      }
      if (Op !== Zp) {
        0 !== Op && (pp = pp.slice(Op)), Tp = gp(Tp, Zp, Zp = Op + 3 * pp.length, 1) >>> 0;
        const op = jp().subarray(Tp + Op, Tp + Zp);
        Op += Fp.encodeInto(pp, op).written, Tp = gp(Tp, Zp, Op, 1) >>> 0
      }
      return Jp = Op, Tp
    }

    function Vp(pp) {
      const op = qp(pp);
      return function(pp) {
        pp < 1028 || (Cp[pp] = ip, ip = pp)
      }(pp), op
    }
    let vp = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    vp.decode();
    const Sp = 2146435072;
    let Rp = 0;
    const Fp = new TextEncoder;
    "encodeInto" in Fp || (Fp.encodeInto = function(pp, op) {
      const gp = Fp.encode(pp);
      return op.set(gp), {
        read: pp.length,
        written: gp.length
      }
    });
    let Ap, yp, sp, Jp = 0;

    function Lp(pp, op) {
      return yp = pp, sp = pp.exports, Ap = op, Bp = null, bp = null, sp.Jes3(), sp
    }

    function kp(pp) {
      if (void 0 !== sp) return sp;
      void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
        module: pp
      } = pp) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const op = Dp();
      pp instanceof WebAssembly.Module || (pp = new WebAssembly.Module(pp));
      return Lp(new WebAssembly.Instance(pp, op), pp)
    }
    async function Mp(pp) {
      if (void 0 !== sp) return sp;
      void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
        module_or_path: pp
      } = pp) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const op = Dp();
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
      return Lp(gp, Zp)
    }
    var np = gp(3341),
      Xp = gp(9293);
    class mp extends Error {
      stage;
      constructor(pp, op) {
        super((0, np.w)(pp, op), {
          cause: op
        }), this.name = "BloxdAnimWasmError", this.stage = pp
      }
    }
    let Wp = null,
      cp = null;

    function Gp() {
      if (cp) throw cp
    }
    async function wp(pp, op, Tp) {
      Gp();
      const zp = await (Wp ??= (async () => {
        let pp;
        try {
          pp = await (0, np.A)(new gp.U(gp(45331)), (0, Xp.b)("bloxd_wasm_anim", "optional"))
        } catch (op) {
          throw new mp((0, np.G)(op), op)
        }
        try {
          await Mp({
            module_or_path: pp
          })
        } catch (op) {
          throw new mp("instantiate", op)
        }
        return Zp
      })(), Wp.catch((() => {
        Wp = null
      })), Wp);
      Gp();
      try {
        return zp.Bop(Object.entries(pp).flat(), [...op.mobTypes], [...op.vehicleTypes], [...op.mobAiStates], [...op.playerPoses], "builtIns" in Tp ? Tp.builtIns : void 0)
      } catch (Op) {
        const pp = new mp("call", Op);
        throw Op instanceof WebAssembly.RuntimeError && (cp = pp), pp
      }
    }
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
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);