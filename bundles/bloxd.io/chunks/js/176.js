export const id = 176;
export const ids = [176];
export const modules = {
  9287: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      loadPageShaderPackCompiler: () => io
    });
    var Zp = {};
    gp.r(Zp), gp.d(Zp, {
      oN: () => Tp,
      FW: () => zp,
      default: () => Ep,
      zN: () => Op,
      lN: () => Dp,
      initSync: () => Qp,
      Do: () => ap,
      wW: () => Bp,
      qN: () => Ip,
      dN: () => lp,
      dL: () => bp,
      yN: () => jp,
      eW: () => qp,
      kN: () => Cp
    });
    class Tp {
      static __wrap(pp) {
        const op = Object.create(Tp.prototype);
        return op.__wbg_ptr = pp, Up.register(op, op.__wbg_ptr, op), op
      }
      __destroy_into_raw() {
        const pp = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Up.unregister(this), pp
      }
      free() {
        const pp = this.__destroy_into_raw();
        Hp.lDo3(pp, 0)
      }
      get fN() {
        let pp, op;
        try {
          const gp = Hp.JnBz(this.__wbg_ptr);
          return pp = gp[0], op = gp[1], Rp(gp[0], gp[1])
        } finally {
          Hp.XwSw(pp, op, 1)
        }
      }
      get features() {
        const pp = Hp.Lw2f(this.__wbg_ptr);
        var op = dp(pp[0], pp[1]);
        return Hp.XwSw(pp[0], 4 * pp[1], 4), op
      }
      get hooks() {
        const pp = Hp.yFce(this.__wbg_ptr);
        var op = Vp(pp[0], pp[1]).slice();
        return Hp.XwSw(pp[0], 1 * pp[1], 1), op
      }
      mapValidationMessage(pp, op, gp, Zp, Tp) {
        let zp, Op;
        try {
          const Bp = Hp.q3Ip(this.__wbg_ptr, pp, op, gp, rp(Zp), rp(Tp));
          var Dp = Bp[0],
            ap = Bp[1];
          if (Bp[3]) throw Dp = 0, ap = 0, Xp(Bp[2]);
          return zp = Dp, Op = ap, Rp(Dp, ap)
        } finally {
          Hp.XwSw(zp, Op, 1)
        }
      }
      get moduleCodes() {
        const pp = Hp.DVPI(this.__wbg_ptr);
        var op = dp(pp[0], pp[1]);
        return Hp.XwSw(pp[0], 4 * pp[1], 4), op
      }
      get O4() {
        let pp, op;
        try {
          const gp = Hp.JU0h(this.__wbg_ptr);
          return pp = gp[0], op = gp[1], Rp(gp[0], gp[1])
        } finally {
          Hp.XwSw(pp, op, 1)
        }
      }
      get reads() {
        const pp = Hp.pEnr(this.__wbg_ptr);
        var op = dp(pp[0], pp[1]);
        return Hp.XwSw(pp[0], 4 * pp[1], 4), op
      }
      get validationModuleCodes() {
        const pp = Hp.Bgf2(this.__wbg_ptr);
        var op = dp(pp[0], pp[1]);
        return Hp.XwSw(pp[0], 4 * pp[1], 4), op
      }
      get validationModuleKeys() {
        const pp = Hp.fkGh(this.__wbg_ptr);
        var op = Vp(pp[0], pp[1]).slice();
        return Hp.XwSw(pp[0], 1 * pp[1], 1), op
      }
      get variantFlags() {
        const pp = Hp.en0r(this.__wbg_ptr);
        var op, gp, Zp = (op = pp[0], gp = pp[1], op >>>= 0, (null !== Fp && 0 !== Fp.byteLength || (Fp = new Uint16Array(Hp.memory.buffer)), Fp).subarray(op / 2, op / 2 + gp)).slice();
        return Hp.XwSw(pp[0], 2 * pp[1], 2), Zp
      }
      get q4() {
        let pp, op;
        try {
          const gp = Hp.gTXi(this.__wbg_ptr);
          return pp = gp[0], op = gp[1], Rp(gp[0], gp[1])
        } finally {
          Hp.XwSw(pp, op, 1)
        }
      }
    }

    function zp(pp, op, gp, Zp, zp, Op, Dp) {
      const ap = np(pp, Hp.wzp2),
        Bp = Yp,
        Ip = np(op, Hp.wzp2),
        lp = Yp,
        bp = np(gp, Hp.wzp2),
        jp = Yp,
        qp = Mp(Zp, Hp.wzp2),
        Cp = Yp,
        ip = np(zp, Hp.wzp2),
        Up = Yp,
        rp = np(Op, Hp.wzp2),
        dp = Yp,
        Vp = np(Dp, Hp.wzp2),
        vp = Yp,
        Sp = Hp.cPBY(ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up, rp, dp, Vp, vp);
      if (Sp[2]) throw Xp(Sp[1]);
      return Tp.__wrap(Sp[0])
    }

    function Op() {
      const pp = Hp.ZGC0();
      var op = dp(pp[0], pp[1]);
      return Hp.XwSw(pp[0], 4 * pp[1], 4), op
    }

    function Dp() {
      const pp = Hp.rVla();
      var op = dp(pp[0], pp[1]);
      return Hp.XwSw(pp[0], 4 * pp[1], 4), op
    }

    function ap() {
      Hp.pRnX()
    }

    function Bp(pp, op, gp, Zp, Tp) {
      let zp, Op;
      try {
        const Bp = np(pp, Hp.wzp2),
          Ip = Yp,
          lp = Mp(op, Hp.wzp2),
          bp = Yp,
          jp = np(gp, Hp.wzp2),
          qp = Yp,
          Cp = Mp(Zp, Hp.wzp2),
          ip = Yp,
          Up = function(pp, op) {
            const gp = op(1 * pp.length, 1) >>> 0;
            return sp().set(pp, gp / 1), Yp = pp.length, gp
          }(Tp, Hp.wzp2),
          rp = Yp,
          dp = Hp.wad5(Bp, Ip, lp, bp, jp, qp, Cp, ip, Up, rp);
        var Dp = dp[0],
          ap = dp[1];
        if (dp[3]) throw Dp = 0, ap = 0, Xp(dp[2]);
        return zp = Dp, Op = ap, Rp(Dp, ap)
      } finally {
        Hp.XwSw(zp, Op, 1)
      }
    }

    function Ip() {
      let pp, op;
      try {
        const gp = Hp.sWlx();
        return pp = gp[0], op = gp[1], Rp(gp[0], gp[1])
      } finally {
        Hp.XwSw(pp, op, 1)
      }
    }

    function lp(pp) {
      let op, gp;
      try {
        const zp = Hp.hIlO(pp);
        var Zp = zp[0],
          Tp = zp[1];
        if (zp[3]) throw Zp = 0, Tp = 0, Xp(zp[2]);
        return op = Zp, gp = Tp, Rp(Zp, Tp)
      } finally {
        Hp.XwSw(op, gp, 1)
      }
    }

    function bp() {
      return Hp.EUrQ() >>> 0
    }

    function jp() {
      let pp, op;
      try {
        const gp = Hp.xAw9();
        return pp = gp[0], op = gp[1], Rp(gp[0], gp[1])
      } finally {
        Hp.XwSw(pp, op, 1)
      }
    }

    function qp(pp, op) {
      let gp, Zp;
      try {
        const Op = np(pp, Hp.wzp2),
          Dp = Yp,
          ap = Mp(op, Hp.wzp2),
          Bp = Yp,
          Ip = Hp.gp1A(Op, Dp, ap, Bp);
        var Tp = Ip[0],
          zp = Ip[1];
        if (Ip[3]) throw Tp = 0, zp = 0, Xp(Ip[2]);
        return gp = Tp, Zp = zp, Rp(Tp, zp)
      } finally {
        Hp.XwSw(gp, Zp, 1)
      }
    }

    function Cp(pp) {
      let op, gp;
      try {
        const zp = Hp.QKwD(rp(pp));
        var Zp = zp[0],
          Tp = zp[1];
        if (zp[3]) throw Zp = 0, Tp = 0, Xp(zp[2]);
        return op = Zp, gp = Tp, Rp(Zp, Tp)
      } finally {
        Hp.XwSw(op, gp, 1)
      }
    }

    function ip() {
      return {
        __proto__: null,
        vqLT: {
          __proto__: null,
          kt14: function(pp, op) {
            return rp(Error(Rp(pp, op)))
          },
          Bqte: function(pp) {
            return null === Jp(pp)
          },
          iSZB: function(pp) {
            return "string" === typeof Jp(pp)
          },
          JDXB: function(pp, op) {
            const gp = Jp(op),
              Zp = "string" === typeof gp ? gp : void 0;
            var Tp, zp = void 0 === (Tp = Zp) || null === Tp ? 0 : function(pp, op, gp) {
                if (void 0 === gp) {
                  const gp = Gp.encode(pp),
                    Zp = op(gp.length, 1) >>> 0;
                  return sp().subarray(Zp, Zp + gp.length).set(gp), Yp = gp.length, Zp
                }
                let Zp = pp.length,
                  Tp = op(Zp, 1) >>> 0;
                const zp = sp();
                let Op = 0;
                for (; Op < Zp; Op++) {
                  const op = pp.charCodeAt(Op);
                  if (op > 127) break;
                  zp[Tp + Op] = op
                }
                if (Op !== Zp) {
                  0 !== Op && (pp = pp.slice(Op)), Tp = gp(Tp, Zp, Zp = Op + 3 * pp.length, 1) >>> 0;
                  const op = sp().subarray(Tp + Op, Tp + Zp);
                  Op += Gp.encodeInto(pp, op).written, Tp = gp(Tp, Zp, Op, 1) >>> 0
                }
                return Yp = Op, Tp
              }(Zp, Hp.wzp2, Hp.X4AV),
              Op = Yp;
            Sp().setInt32(pp + 4, Op, !0), Sp().setInt32(pp + 0, zp, !0)
          },
          Tlyx: function(pp, op) {
            throw new Error(Rp(pp, op))
          },
          xdQx: function(pp, op) {
            return Jp(pp).charCodeAt(op >>> 0)
          },
          zvta: function(pp, op) {
            console.error(Rp(pp, op))
          },
          vNIe: function(pp) {
            return Jp(pp).length
          },
          xFYw: function(pp, op) {
            return rp(Rp(pp, op))
          },
          Re9I: function(pp) {
            Xp(pp)
          }
        }
      }
    }
    Symbol.dispose && (Tp.prototype[Symbol.dispose] = Tp.prototype.free);
    const Up = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((pp => Hp.lDo3(pp, 1)));

    function rp(pp) {
      kp === Lp.length && Lp.push(Lp.length + 1);
      const op = kp;
      return kp = Lp[op], Lp[op] = pp, op
    }

    function dp(pp, op) {
      pp >>>= 0;
      const gp = Sp(),
        Zp = [];
      for (let Tp = pp; Tp < pp + 4 * op; Tp += 4) Zp.push(Xp(gp.getUint32(Tp, !0)));
      return Zp
    }

    function Vp(pp, op) {
      return pp >>>= 0, sp().subarray(pp / 1, pp / 1 + op)
    }
    let vp = null;

    function Sp() {
      return null !== vp && vp.buffer === Hp.memory.buffer || (vp = new DataView(Hp.memory.buffer)), vp
    }

    function Rp(pp, op) {
      return function(pp, op) {
        cp += op, cp >= Wp && (mp = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), mp.decode(), cp = op);
        return mp.decode(sp().subarray(pp, pp + op))
      }(pp >>> 0, op)
    }
    let Fp = null;
    let Ap = null;
    let yp = null;

    function sp() {
      return null !== yp && 0 !== yp.byteLength || (yp = new Uint8Array(Hp.memory.buffer)), yp
    }

    function Jp(pp) {
      return Lp[pp]
    }
    let Lp = new Array(1024).fill(void 0);
    Lp.push(void 0, null, !0, !1);
    let kp = Lp.length;

    function Mp(pp, op) {
      const gp = op(4 * pp.length, 4) >>> 0;
      return (null !== Ap && 0 !== Ap.byteLength || (Ap = new Uint32Array(Hp.memory.buffer)), Ap).set(pp, gp / 4), Yp = pp.length, gp
    }

    function np(pp, op) {
      const gp = op(4 * pp.length, 4) >>> 0,
        Zp = Sp();
      for (let Tp = 0; Tp < pp.length; Tp++) Zp.setUint32(gp + 4 * Tp, rp(pp[Tp]), !0);
      return Yp = pp.length, gp
    }

    function Xp(pp) {
      const op = Jp(pp);
      return function(pp) {
        pp < 1028 || (Lp[pp] = kp, kp = pp)
      }(pp), op
    }
    let mp = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    mp.decode();
    const Wp = 2146435072;
    let cp = 0;
    const Gp = new TextEncoder;
    "encodeInto" in Gp || (Gp.encodeInto = function(pp, op) {
      const gp = Gp.encode(pp);
      return op.set(gp), {
        read: pp.length,
        written: gp.length
      }
    });
    let wp, Pp, Hp, Yp = 0;

    function xp(pp, op) {
      return Pp = pp, Hp = pp.exports, wp = op, vp = null, Fp = null, Ap = null, yp = null, Hp.t8Vk(), Hp
    }

    function Qp(pp) {
      if (void 0 !== Hp) return Hp;
      void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
        module: pp
      } = pp) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const op = ip();
      pp instanceof WebAssembly.Module || (pp = new WebAssembly.Module(pp));
      return xp(new WebAssembly.Instance(pp, op), pp)
    }
    async function Ep(pp) {
      if (void 0 !== Hp) return Hp;
      void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
        module_or_path: pp
      } = pp) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const op = ip();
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
      return xp(gp, Zp)
    }
    var hp = gp(3341),
      tp = gp(9293);
    class ep extends Error {
      stage;
      constructor(pp, op) {
        super((0, hp.w)(pp, op), {
          cause: op
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = pp
      }
    }
    let fp = null,
      Kp = null;

    function Np() {
      return fp ? Promise.resolve(fp) : (Kp || (Kp = async function() {
        let pp;
        try {
          pp = await (0, hp.A)(new gp.U(gp(9297)), (0, tp.b)("bloxd_wasm_shader_pack", "optional"))
        } catch (op) {
          throw new ep((0, hp.G)(op), op)
        }
        try {
          await Ep({
            module_or_path: pp
          })
        } catch (op) {
          throw new ep("instantiate", op)
        }
        return fp = Zp, fp
      }(), Kp.then(void 0, (() => {
        Kp = null
      }))), Kp)
    }
    var po = gp(9301);

    function oo(pp) {
      let [op, gp, Zp, Tp] = pp;
      const zp = {
        file: op,
        line: gp,
        message: Zp
      };
      return Tp && (zp.variants = Tp.map(po.i)), zp
    }

    function go(pp) {
      return JSON.parse(pp).map(oo)
    }

    function Zo(pp, op) {
      if (!Number.isInteger(pp) || pp < 0 || pp > 4294967295) throw new Error(`${op} ${pp} is not a whole number from 0 to 4294967295`);
      return pp
    }

    function To(pp) {
      return [pp.named.map((pp => pp.name)), Uint32Array.from(pp.named, (pp => Zo(pp.id, "Texture ID")))]
    }
    const zo = new WeakMap;
    const Oo = new WeakMap,
      Do = new WeakSet;

    function ao(pp, op) {
      if (Do.has(pp)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return op()
      } catch (gp) {
        throw gp instanceof WebAssembly.RuntimeError && Do.add(pp), gp
      }
    }

    function Bo(pp) {
      let op = Oo.get(pp);
      if (!op) {
        let gp, Zp;
        op = {
          FW: (op, gp) => ao(pp, (() => function(pp, op, gp) {
            const Zp = pp.FW(op.map((pp => pp.path)), op.map((pp => pp.source)), ...To(gp), gp.aliases.map((pp => pp.name)), gp.aliases.map((pp => pp.texture)), gp.aliases.map((pp => pp.kind)));
            let Tp = !1;
            try {
              const pp = Zp.validationModuleCodes,
                op = Array.from(Zp.validationModuleKeys, ((op, gp) => ({
                  key: (0, po.i)(op),
                  code: pp[gp]
                }))),
                gp = {
                  errors: go(Zp.fN),
                  offInStrict: go(Zp.O4),
                  warnings: go(Zp.q4),
                  variants: (0, po.e)(Zp),
                  validationModules: op,
                  features: Zp.features
                };
              return op.forEach(((pp, op) => {
                zo.set(pp, {
                  pack: Zp,
                  index: op
                })
              })), Tp = op.length > 0, gp
            } finally {
              Tp || Zp.free()
            }
          }(pp, op, gp))),
          mapValidationMessage: (op, gp) => {
            const Zp = zo.get(op);
            if (!Zp) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return oo(JSON.parse(ao(pp, (() => Zp.pack.mapValidationMessage(Zp.index, gp.lineNum, gp.linePos, gp.message, gp.type)))))
          },
          wW: op => ao(pp, (() => function(pp, op) {
            const gp = new Int32Array(op.length),
              Zp = [];
            return op.forEach(((pp, op) => {
              gp[op] = pp.variants ? pp.variants.length : -1;
              for (const gp of pp.variants ?? []) Zp.push((0, po.g)(gp))
            })), go(pp.wW(op.map((pp => pp.file)), Uint32Array.from(op, (pp => Zo(pp.line, "Diagnostic line"))), op.map((pp => pp.message)), gp, Uint8Array.from(Zp)))
          }(pp, op))),
          eW: op => ao(pp, (() => pp.eW(...To(op)))),
          get SHADER_PACK_HEADER_VERSION() {
            return gp ??= ao(pp, (() => pp.yN())), gp
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Zp ??= ao(pp, (() => {
              const op = pp.lN();
              return pp.zN().map(((pp, gp) => ({
                path: pp,
                source: op[gp]
              })))
            })), Zp
          },
          kN: op => ao(pp, (() => pp.kN(op))),
          resolveHeader: op => ao(pp, (() => pp.dN((0, po.g)(op)))),
          qN: () => ao(pp, (() => pp.qN()))
        }, Oo.set(pp, op)
      }
      return op
    }
    var Io = gp(5993),
      bo = gp(1050),
      jo = gp(5635);
    const qo = "bloxdShaderPackWasmFailureReported";
    let Co = null;

    function io() {
      return Co ??= async function() {
        if ("undefined" === typeof WebAssembly) return Uo("unsupported", "This browser has no WebAssembly"), null;
        const pp = (0, jo.e)().then((() => !0), (pp => (console.error("Could not load the shader pack textures, so shader packs can't run", pp), !1)));
        try {
          await (0, bo.o)();
          const op = await async function() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Np;
            return Bo(await pp())
          }();
          return await pp ? op : null
        } catch (op) {
          const pp = op instanceof Error ? op.message : String(op);
          return Uo(Io.c[op instanceof ep ? op.stage : "instantiate"], pp), null
        }
      }(), Co
    }

    function Uo(pp, op) {
      (0, Io.g)(qo, `Shader pack wasm ${pp}, so shader packs can't run: ${op}`, op, `shader_pack_${pp}`)
    }
  },
  9297: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/bloxd_wasm_shader_pack_bg.d6b14f155c88e944d884.wasm"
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
  9301: (pp, op, gp) => {
    gp.d(op, {
      c: () => sp,
      e: () => Jp,
      g: () => Fp,
      i: () => Rp
    });
    var Zp = gp(5600);
    const Tp = 8,
      zp = 3,
      Op = 1,
      Dp = 2,
      ap = 4,
      Bp = 8,
      Ip = 16,
      lp = 32,
      bp = 64,
      jp = 128,
      qp = 256,
      Cp = 512,
      ip = 1024,
      Up = 2048,
      rp = 16384,
      dp = 32768,
      Vp = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Zp.h, Zp.g];

    function vp(pp) {
      if (!pp) return 0;
      const op = Vp.indexOf(pp);
      if (op <= 0) throw new Error(`"${pp}" is not a shader pack hook function`);
      return op
    }

    function Sp(pp) {
      if (0 === pp) return null;
      const op = Vp[pp];
      if (void 0 === op) throw new Error(`${pp} is not a shader pack hook function id`);
      return op
    }

    function Rp(pp) {
      const op = Zp.c.length;
      return {
        strict: pp >= op,
        program: Zp.c[pp % op]
      }
    }

    function Fp(pp) {
      return Number(pp.strict) * Zp.c.length + Zp.c.indexOf(pp.program)
    }

    function Ap(pp) {
      return "" === pp ? [] : pp.split(" ")
    }

    function yp(pp) {
      if (null === pp) return 0;
      if (pp === Zp.h) return qp;
      if (pp === Zp.g) return Cp;
      throw new Error(`"${pp}" is not what bloxdSky calls`)
    }

    function sp(pp) {
      const op = {
        variantFlags: new Uint16Array(Tp),
        hooks: new Uint8Array(Tp * zp),
        moduleCodes: Array(Tp).fill(""),
        reads: Array(2 * Tp).fill("")
      };
      for (const gp of pp) {
        const pp = Fp(gp.key),
          Zp = (pp, op) => null === gp.hooks.surface || gp.reads.fragment.includes(pp) ? 0 : op;
        op.variantFlags[pp] = (gp.sceneDepth ? Op : 0) | (gp.movesVertices ? Dp : 0) | (gp.sunShadow ? ap : 0) | (gp.airShadow ? Bp : 0) | (gp.discards ? Ip : 0) | Zp("localPosition", lp) | Zp("enchantSpeed", bp) | Zp("enchantTier", jp) | yp(gp.sky) | (gp.noise ? ip : 0) | (gp.stars ? Up : 0) | (gp.texel ? rp : 0) | (gp.skyCells ? dp : 0), op.hooks[pp * zp] = vp(gp.hooks.vertex), op.hooks[pp * zp + 1] = vp(gp.hooks.surface), op.hooks[pp * zp + 2] = vp(gp.hooks.light), op.moduleCodes[pp] = gp.moduleCode, op.reads[2 * pp] = gp.reads.vertex.join(" "), op.reads[2 * pp + 1] = gp.reads.fragment.join(" ")
      }
      if (pp.some((pp => void 0 !== pp.retryModuleCode))) {
        const gp = Array(Tp).fill("");
        for (const op of pp) gp[Fp(op.key)] = op.retryModuleCode ?? "";
        op.moduleCodes.push(...gp)
      }
      return op
    }

    function Jp(pp) {
      const {
        hooks: op,
        moduleCodes: gp,
        reads: lp
      } = pp;
      return Array.from(pp.variantFlags, ((pp, bp) => {
        const jp = bp * zp,
          Vp = gp[Tp + bp];
        return {
          key: Rp(bp),
          hooks: {
            vertex: Sp(op[jp]),
            surface: Sp(op[jp + 1]),
            light: Sp(op[jp + 2])
          },
          moduleCode: gp[bp],
          sceneDepth: 0 !== (pp & Op),
          sunShadow: 0 !== (pp & ap),
          airShadow: 0 !== (pp & Bp),
          movesVertices: 0 !== (pp & Dp),
          discards: 0 !== (pp & Ip),
          sky: 0 !== (pp & qp) ? Zp.h : 0 !== (pp & Cp) ? Zp.g : null,
          noise: 0 !== (pp & ip),
          stars: 0 !== (pp & Up),
          texel: 0 !== (pp & rp),
          skyCells: 0 !== (pp & dp),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(gp[bp]),
          reads: {
            vertex: Ap(lp[2 * bp]),
            fragment: Ap(lp[2 * bp + 1])
          },
          ...Vp ? {
            retryModuleCode: Vp
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);