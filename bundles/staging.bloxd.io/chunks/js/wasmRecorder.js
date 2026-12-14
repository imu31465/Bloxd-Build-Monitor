export const id = 89;
export const ids = [89];
export const modules = {
  65306: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/bloxd_wasm_recorder_bg.06a880d7d5e5afc68a22.wasm"
  },
  65303: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      BloxdRecorderWasmError: () => cp,
      RECORDER_MODULE_ID: () => Wp,
      loadRecorderModule: () => Pp,
      markRecorderTrapped: () => Yp,
      prefetchRecorderModule: () => Hp,
      recorderMemoryBytes: () => Qp,
      unloadRecorderModule: () => xp
    });
    var Zp = {};
    gp.r(Zp), gp.d(Zp, {
      Wop: () => Tp,
      qb: () => np,
      To: () => zp,
      default: () => Mp,
      initSync: () => kp,
      Do: () => Op,
      Dpp: () => Dp,
      Jop: () => ap
    });
    class Tp {
      __destroy_into_raw() {
        this.__wbg_generation !== Ip && bp("Wop");
        const pp = this.__wbg_ptr;
        return this.__wbg_ptr = 0, jp.unregister(this), pp
      }
      free() {
        if (this.__wbg_generation !== Ip) return void(this.__wbg_ptr = 0);
        const pp = this.__destroy_into_raw();
        sp.JjZf(pp, 0)
      }
      busy() {
        this.__wbg_generation !== Ip && bp("Wop");
        return 0 !== sp.mhui(this.__wbg_ptr)
      }
      command(pp, op) {
        this.__wbg_generation !== Ip && bp("Wop");
        return 0 !== sp.Cn1b(this.__wbg_ptr, pp, op)
      }
      Lop(pp) {
        this.__wbg_generation !== Ip && bp("Wop");
        return sp.Zgsn(this.__wbg_ptr, pp) >>> 0
      }
      sop() {
        this.__wbg_generation !== Ip && bp("Wop"), sp.l4db(this.__wbg_ptr)
      }
      yop() {
        this.__wbg_generation !== Ip && bp("Wop");
        return sp.f880(this.__wbg_ptr) >>> 0
      }
      Aop() {
        this.__wbg_generation !== Ip && bp("Wop");
        return sp.M4HZ(this.__wbg_ptr)
      }
      Mop() {
        this.__wbg_generation !== Ip && bp("Wop");
        return sp.OxMj(this.__wbg_ptr) >>> 0
      }
      Xop() {
        this.__wbg_generation !== Ip && bp("Wop");
        return sp.AeD0(this.__wbg_ptr) >>> 0
      }
      feed(pp) {
        this.__wbg_generation !== Ip && bp("Wop");
        return sp.FTv3(this.__wbg_ptr, pp) >>> 0
      }
      constructor() {
        const pp = sp.EEjG();
        return this.__wbg_ptr = pp, this.__wbg_generation = Ip, jp.register(this, this.__wbg_ptr, this), this
      }
      kop() {
        this.__wbg_generation !== Ip && bp("Wop");
        return sp.QpI1(this.__wbg_ptr) >>> 0
      }
      RZp() {
        this.__wbg_generation !== Ip && bp("Wop");
        return sp.M0sP(this.__wbg_ptr) >>> 0
      }
      Fop(pp, op, gp) {
        this.__wbg_generation !== Ip && bp("Wop");
        return 0 !== sp.K1ww(this.__wbg_ptr, pp, op, gp)
      }
      stage(pp) {
        this.__wbg_generation !== Ip && bp("Wop");
        return sp.tIlW(this.__wbg_ptr, pp) >>> 0
      }
      step() {
        this.__wbg_generation !== Ip && bp("Wop");
        return sp.SmHc(this.__wbg_ptr) >>> 0
      }
    }

    function zp(pp, op) {
      const gp = function(pp, op, gp) {
          if (void 0 === gp) {
            const gp = Fp.encode(pp),
              Zp = op(gp.length, 1) >>> 0;
            return Up().subarray(Zp, Zp + gp.length).set(gp), Jp = gp.length, Zp
          }
          let Zp = pp.length,
            Tp = op(Zp, 1) >>> 0;
          const zp = Up();
          let Op = 0;
          for (; Op < Zp; Op++) {
            const op = pp.charCodeAt(Op);
            if (op > 127) break;
            zp[Tp + Op] = op
          }
          if (Op !== Zp) {
            0 !== Op && (pp = pp.slice(Op)), Tp = gp(Tp, Zp, Zp = Op + 3 * pp.length, 1) >>> 0;
            const op = Up().subarray(Tp + Op, Tp + Zp);
            Op += Fp.encodeInto(pp, op).written, Tp = gp(Tp, Zp, Op, 1) >>> 0
          }
          return Jp = Op, Tp
        }(pp, sp.g8wb, sp.NZLi),
        Zp = Jp,
        Tp = sp.Sp59(gp, Zp, op);
      if (Tp[1]) throw Vp(Tp[0])
    }

    function Op() {
      sp.U9BT()
    }

    function Dp() {
      return sp.GhGe() >>> 0
    }

    function ap() {
      return Vp(sp.i6qR())
    }

    function Bp() {
      return {
        __proto__: null,
        LuVD: {
          __proto__: null,
          ype9: function(pp, op) {
            return qp(Error(Cp(pp, op)))
          },
          R2jT: function() {
            return qp(sp.memory)
          },
          ofNF: function(pp, op) {
            throw new Error(Cp(pp, op))
          },
          D4fG: function(pp, op) {
            console.error(Cp(pp, op))
          },
          wVaf: function() {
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
        op === Ip && void 0 !== sp && pp(gp)
      }))
    }

    function bp(pp) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${pp} was used after its instance was recycled (__wbg_reset)`)
    }
    let jp = lp((pp => sp.JjZf(pp, 1)));

    function qp(pp) {
      dp === rp.length && rp.push(rp.length + 1);
      const op = dp;
      return dp = rp[op], rp[op] = pp, op
    }

    function Cp(pp, op) {
      return function(pp, op) {
        Rp += op, Rp >= Sp && (vp = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), vp.decode(), Rp = op);
        return vp.decode(Up().subarray(pp, pp + op))
      }(pp >>> 0, op)
    }
    let ip = null;

    function Up() {
      return null !== ip && 0 !== ip.byteLength || (ip = new Uint8Array(sp.memory.buffer)), ip
    }
    let rp = new Array(1024).fill(void 0);
    rp.push(void 0, null, !0, !1);
    let dp = rp.length;

    function Vp(pp) {
      const op = function(pp) {
        return rp[pp]
      }(pp);
      return function(pp) {
        pp < 1028 || (rp[pp] = dp, dp = pp)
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
      return yp = pp, sp = pp.exports, Ap = op, ip = null, sp.Y5IL(), sp
    }

    function kp(pp) {
      if (void 0 !== sp) return sp;
      void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
        module: pp
      } = pp) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const op = Bp();
      pp instanceof WebAssembly.Module || (pp = new WebAssembly.Module(pp));
      return Lp(new WebAssembly.Instance(pp, op), pp)
    }
    async function Mp(pp) {
      if (void 0 !== sp) return sp;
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
      return Lp(gp, Zp)
    }

    function np() {
      sp = void 0, yp = void 0, ip = null, rp = new Array(1024).fill(void 0), rp.push(void 0, null, !0, !1), dp = rp.length, Ip++, jp = lp((pp => sp.JjZf(pp, 1)))
    }
    var Xp = gp(3341),
      mp = gp(9293);
    const Wp = 2;
    class cp extends Error {
      stage;
      constructor(pp, op) {
        super((0, Xp.w)(pp, op), {
          cause: op
        }), this.name = "BloxdRecorderWasmError", this.stage = pp
      }
    }
    let Gp = null;
    const wp = function(pp) {
      let op = null,
        gp = null,
        Zp = null,
        Tp = null;
      const zp = async () => {
        let gp = null;
        try {
          return gp = op ??= (0, Xp.A)(pp.url(), (0, mp.b)(pp.name, "optional")), await gp
        } catch (Zp) {
          throw op === gp && (op = null), pp.error((0, Xp.G)(Zp), Zp)
        }
      };
      return {
        load: () => {
          if (Tp) return Promise.reject(Tp);
          if (gp) return gp;
          const op = (async () => {
            const op = await zp();
            try {
              await pp.init(op)
            } catch (gp) {
              throw pp.error("instantiate", gp)
            }
            return pp.bindings
          })();
          gp = op, Zp = op;
          const Op = () => {
            Zp === op && (Zp = null)
          };
          return op.then(Op, (() => {
            Op(), gp === op && (gp = null)
          })), op
        },
        prefetch: async () => {
          Tp || gp || await zp()
        },
        markTrapped: op => (Tp ??= pp.error("call", op), Tp),
        unload: () => {
          Tp || !pp.reset || Zp || (pp.reset(), gp = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new gp.U(gp(65306)),
      init: async pp => {
        await Mp({
          module_or_path: pp
        }), Gp = ap()
      },
      bindings: Zp,
      error: (pp, op) => new cp(pp, op),
      reset: () => {
        np(), Gp = null
      }
    });

    function Pp() {
      return wp.load()
    }

    function Hp() {
      return wp.prefetch()
    }

    function Yp(pp) {
      return wp.markTrapped(pp)
    }

    function xp() {
      wp.unload()
    }

    function Qp() {
      return Gp?.buffer.byteLength ?? 0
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