export const id = 163;
export const ids = [163];
export const modules = {
  8637: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      loadPageShaderPackCompiler: () => GL
    });
    var Yb = {};
    Qb.r(Yb), Qb.d(Yb, {
      arb: () => Vb,
      f4: () => Hb,
      default: () => Wb,
      lrb: () => Sb,
      Nrb: () => rb,
      initSync: () => yb,
      Or: () => fb,
      srb: () => mb,
      xrb: () => Ab,
      zrb: () => Fb,
      rC: () => wb,
      Prb: () => Xb,
      o4: () => Gb,
      grb: () => Tb
    });
    class Vb {
      static __wrap(bb) {
        const Lb = Object.create(Vb.prototype);
        return Lb.__wbg_ptr = bb, ib.register(Lb, Lb.__wbg_ptr, Lb), Lb
      }
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ib.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        qb.RlcG(bb, 0)
      }
      get Jrb() {
        let bb, Lb;
        try {
          const Qb = qb.wDc8(this.__wbg_ptr);
          return bb = Qb[0], Lb = Qb[1], zb(Qb[0], Qb[1])
        } finally {
          qb.QQJ7(bb, Lb, 1)
        }
      }
      get features() {
        const bb = qb.TtnJ(this.__wbg_ptr);
        var Lb = lb(bb[0], bb[1]);
        return qb.QQJ7(bb[0], 4 * bb[1], 4), Lb
      }
      get hooks() {
        const bb = qb.FwLL(this.__wbg_ptr);
        var Lb = Nb(bb[0], bb[1]).slice();
        return qb.QQJ7(bb[0], 1 * bb[1], 1), Lb
      }
      mapValidationMessage(bb, Lb, Qb, Yb, Vb) {
        let Hb, Sb;
        try {
          const mb = qb.jDPb(this.__wbg_ptr, bb, Lb, Qb, ab(Yb), ab(Vb));
          var rb = mb[0],
            fb = mb[1];
          if (mb[3]) throw rb = 0, fb = 0, Ib(mb[2]);
          return Hb = rb, Sb = fb, zb(rb, fb)
        } finally {
          qb.QQJ7(Hb, Sb, 1)
        }
      }
      get moduleCodes() {
        const bb = qb.S4vK(this.__wbg_ptr);
        var Lb = lb(bb[0], bb[1]);
        return qb.QQJ7(bb[0], 4 * bb[1], 4), Lb
      }
      get erb() {
        let bb, Lb;
        try {
          const Qb = qb.o1UV(this.__wbg_ptr);
          return bb = Qb[0], Lb = Qb[1], zb(Qb[0], Qb[1])
        } finally {
          qb.QQJ7(bb, Lb, 1)
        }
      }
      get reads() {
        const bb = qb.Vszv(this.__wbg_ptr);
        var Lb = lb(bb[0], bb[1]);
        return qb.QQJ7(bb[0], 4 * bb[1], 4), Lb
      }
      get validationModuleCodes() {
        const bb = qb.TWIE(this.__wbg_ptr);
        var Lb = lb(bb[0], bb[1]);
        return qb.QQJ7(bb[0], 4 * bb[1], 4), Lb
      }
      get validationModuleKeys() {
        const bb = qb.uJSA(this.__wbg_ptr);
        var Lb = Nb(bb[0], bb[1]).slice();
        return qb.QQJ7(bb[0], 1 * bb[1], 1), Lb
      }
      get variantFlags() {
        const bb = qb.TWkd(this.__wbg_ptr);
        var Lb, Qb, Yb = (Lb = bb[0], Qb = bb[1], Lb >>>= 0, (null !== Pb && 0 !== Pb.byteLength || (Pb = new Uint16Array(qb.memory.buffer)), Pb).subarray(Lb / 2, Lb / 2 + Qb)).slice();
        return qb.QQJ7(bb[0], 2 * bb[1], 2), Yb
      }
      get Krb() {
        let bb, Lb;
        try {
          const Qb = qb.FXSw(this.__wbg_ptr);
          return bb = Qb[0], Lb = Qb[1], zb(Qb[0], Qb[1])
        } finally {
          qb.QQJ7(bb, Lb, 1)
        }
      }
    }

    function Hb(bb, Lb, Qb, Yb, Hb, Sb, rb) {
      const fb = jb(bb, qb.GKKL),
        mb = ub,
        Ab = jb(Lb, qb.GKKL),
        Fb = ub,
        wb = jb(Qb, qb.GKKL),
        Xb = ub,
        Gb = ob(Yb, qb.GKKL),
        Tb = ub,
        kb = jb(Hb, qb.GKKL),
        ib = ub,
        ab = jb(Sb, qb.GKKL),
        lb = ub,
        Nb = jb(rb, qb.GKKL),
        sb = ub,
        xb = qb.duV8(fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb);
      if (xb[2]) throw Ib(xb[1]);
      return Vb.__wrap(xb[0])
    }

    function Sb() {
      const bb = qb.MM2D();
      var Lb = lb(bb[0], bb[1]);
      return qb.QQJ7(bb[0], 4 * bb[1], 4), Lb
    }

    function rb() {
      const bb = qb.dQBX();
      var Lb = lb(bb[0], bb[1]);
      return qb.QQJ7(bb[0], 4 * bb[1], 4), Lb
    }

    function fb() {
      qb.OnJN()
    }

    function mb(bb, Lb, Qb, Yb, Vb) {
      let Hb, Sb;
      try {
        const mb = jb(bb, qb.GKKL),
          Ab = ub,
          Fb = ob(Lb, qb.GKKL),
          wb = ub,
          Xb = jb(Qb, qb.GKKL),
          Gb = ub,
          Tb = ob(Yb, qb.GKKL),
          kb = ub,
          ib = function(bb, Lb) {
            const Qb = Lb(1 * bb.length, 1) >>> 0;
            return eb().set(bb, Qb / 1), ub = bb.length, Qb
          }(Vb, qb.GKKL),
          ab = ub,
          lb = qb.Esxh(mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab);
        var rb = lb[0],
          fb = lb[1];
        if (lb[3]) throw rb = 0, fb = 0, Ib(lb[2]);
        return Hb = rb, Sb = fb, zb(rb, fb)
      } finally {
        qb.QQJ7(Hb, Sb, 1)
      }
    }

    function Ab() {
      let bb, Lb;
      try {
        const Qb = qb.vXvR();
        return bb = Qb[0], Lb = Qb[1], zb(Qb[0], Qb[1])
      } finally {
        qb.QQJ7(bb, Lb, 1)
      }
    }

    function Fb(bb) {
      let Lb, Qb;
      try {
        const Hb = qb.nakx(bb);
        var Yb = Hb[0],
          Vb = Hb[1];
        if (Hb[3]) throw Yb = 0, Vb = 0, Ib(Hb[2]);
        return Lb = Yb, Qb = Vb, zb(Yb, Vb)
      } finally {
        qb.QQJ7(Lb, Qb, 1)
      }
    }

    function wb() {
      return qb.yURe() >>> 0
    }

    function Xb() {
      let bb, Lb;
      try {
        const Qb = qb.UIQ6();
        return bb = Qb[0], Lb = Qb[1], zb(Qb[0], Qb[1])
      } finally {
        qb.QQJ7(bb, Lb, 1)
      }
    }

    function Gb(bb, Lb) {
      let Qb, Yb;
      try {
        const Sb = jb(bb, qb.GKKL),
          rb = ub,
          fb = ob(Lb, qb.GKKL),
          mb = ub,
          Ab = qb.O3A4(Sb, rb, fb, mb);
        var Vb = Ab[0],
          Hb = Ab[1];
        if (Ab[3]) throw Vb = 0, Hb = 0, Ib(Ab[2]);
        return Qb = Vb, Yb = Hb, zb(Vb, Hb)
      } finally {
        qb.QQJ7(Qb, Yb, 1)
      }
    }

    function Tb(bb) {
      let Lb, Qb;
      try {
        const Hb = qb.z6Dw(ab(bb));
        var Yb = Hb[0],
          Vb = Hb[1];
        if (Hb[3]) throw Yb = 0, Vb = 0, Ib(Hb[2]);
        return Lb = Yb, Qb = Vb, zb(Yb, Vb)
      } finally {
        qb.QQJ7(Lb, Qb, 1)
      }
    }

    function kb() {
      return {
        __proto__: null,
        ooG2: {
          __proto__: null,
          VKFS: function(bb, Lb) {
            return ab(Error(zb(bb, Lb)))
          },
          X6zf: function(bb) {
            return null === Kb(bb)
          },
          aruB: function(bb) {
            return "string" === typeof Kb(bb)
          },
          d9wN: function(bb, Lb) {
            const Qb = Kb(Lb),
              Yb = "string" === typeof Qb ? Qb : void 0;
            var Vb, Hb = void 0 === (Vb = Yb) || null === Vb ? 0 : function(bb, Lb, Qb) {
                if (void 0 === Qb) {
                  const Qb = hb.encode(bb),
                    Yb = Lb(Qb.length, 1) >>> 0;
                  return eb().subarray(Yb, Yb + Qb.length).set(Qb), ub = Qb.length, Yb
                }
                let Yb = bb.length,
                  Vb = Lb(Yb, 1) >>> 0;
                const Hb = eb();
                let Sb = 0;
                for (; Sb < Yb; Sb++) {
                  const Lb = bb.charCodeAt(Sb);
                  if (Lb > 127) break;
                  Hb[Vb + Sb] = Lb
                }
                if (Sb !== Yb) {
                  0 !== Sb && (bb = bb.slice(Sb)), Vb = Qb(Vb, Yb, Yb = Sb + 3 * bb.length, 1) >>> 0;
                  const Lb = eb().subarray(Vb + Sb, Vb + Yb);
                  Sb += hb.encodeInto(bb, Lb).written, Vb = Qb(Vb, Yb, Sb, 1) >>> 0
                }
                return ub = Sb, Vb
              }(Yb, qb.GKKL, qb.OsvU),
              Sb = ub;
            xb().setInt32(bb + 4, Sb, !0), xb().setInt32(bb + 0, Hb, !0)
          },
          aHcQ: function(bb, Lb) {
            throw new Error(zb(bb, Lb))
          },
          alTz: function(bb, Lb) {
            return Kb(bb).charCodeAt(Lb >>> 0)
          },
          MLJT: function(bb, Lb) {
            console.error(zb(bb, Lb))
          },
          S8cy: function(bb) {
            return Kb(bb).length
          },
          qWSh: function(bb, Lb) {
            return ab(zb(bb, Lb))
          },
          l4wC: function(bb) {
            Ib(bb)
          }
        }
      }
    }
    Symbol.dispose && (Vb.prototype[Symbol.dispose] = Vb.prototype.free);
    const ib = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((bb => qb.RlcG(bb, 1)));

    function ab(bb) {
      Mb === pb.length && pb.push(pb.length + 1);
      const Lb = Mb;
      return Mb = pb[Lb], pb[Lb] = bb, Lb
    }

    function lb(bb, Lb) {
      bb >>>= 0;
      const Qb = xb(),
        Yb = [];
      for (let Vb = bb; Vb < bb + 4 * Lb; Vb += 4) Yb.push(Ib(Qb.getUint32(Vb, !0)));
      return Yb
    }

    function Nb(bb, Lb) {
      return bb >>>= 0, eb().subarray(bb / 1, bb / 1 + Lb)
    }
    let sb = null;

    function xb() {
      return null !== sb && sb.buffer === qb.memory.buffer || (sb = new DataView(qb.memory.buffer)), sb
    }

    function zb(bb, Lb) {
      return function(bb, Lb) {
        Bb += Lb, Bb >= Ob && (Eb = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Eb.decode(), Bb = Lb);
        return Eb.decode(eb().subarray(bb, bb + Lb))
      }(bb >>> 0, Lb)
    }
    let Pb = null;
    let gb = null;
    let Jb = null;

    function eb() {
      return null !== Jb && 0 !== Jb.byteLength || (Jb = new Uint8Array(qb.memory.buffer)), Jb
    }

    function Kb(bb) {
      return pb[bb]
    }
    let pb = new Array(1024).fill(void 0);
    pb.push(void 0, null, !0, !1);
    let Mb = pb.length;

    function ob(bb, Lb) {
      const Qb = Lb(4 * bb.length, 4) >>> 0;
      return (null !== gb && 0 !== gb.byteLength || (gb = new Uint32Array(qb.memory.buffer)), gb).set(bb, Qb / 4), ub = bb.length, Qb
    }

    function jb(bb, Lb) {
      const Qb = Lb(4 * bb.length, 4) >>> 0,
        Yb = xb();
      for (let Vb = 0; Vb < bb.length; Vb++) Yb.setUint32(Qb + 4 * Vb, ab(bb[Vb]), !0);
      return ub = bb.length, Qb
    }

    function Ib(bb) {
      const Lb = Kb(bb);
      return function(bb) {
        bb < 1028 || (pb[bb] = Mb, Mb = bb)
      }(bb), Lb
    }
    let Eb = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Eb.decode();
    const Ob = 2146435072;
    let Bb = 0;
    const hb = new TextEncoder;
    "encodeInto" in hb || (hb.encodeInto = function(bb, Lb) {
      const Qb = hb.encode(bb);
      return Lb.set(Qb), {
        read: bb.length,
        written: Qb.length
      }
    });
    let tb, Cb, qb, ub = 0;

    function cb(bb, Lb) {
      return Cb = bb, qb = bb.exports, tb = Lb, sb = null, Pb = null, gb = null, Jb = null, qb.T0aG(), qb
    }

    function yb(bb) {
      if (void 0 !== qb) return qb;
      void 0 !== bb && (Object.getPrototypeOf(bb) === Object.prototype ? ({
        module: bb
      } = bb) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Lb = kb();
      bb instanceof WebAssembly.Module || (bb = new WebAssembly.Module(bb));
      return cb(new WebAssembly.Instance(bb, Lb), bb)
    }
    async function Wb(bb) {
      if (void 0 !== qb) return qb;
      void 0 !== bb && (Object.getPrototypeOf(bb) === Object.prototype ? ({
        module_or_path: bb
      } = bb) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Lb = kb();
      ("string" === typeof bb || "function" === typeof Request && bb instanceof Request || "function" === typeof URL && bb instanceof URL) && (bb = fetch(bb));
      const {
        instance: Qb,
        module: Yb
      } = await async function(bb, Lb) {
        if ("function" === typeof Response && bb instanceof Response) {
          if (!bb.ok) throw new Error(`failed to fetch Wasm: ${bb.status} ${bb.statusText} fetching '${bb.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(bb, Lb)
          } catch (Qb) {
            if (! function(bb) {
                switch (bb) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(bb.type) || "application/wasm" === bb.headers.get("Content-Type")) throw Qb;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Qb)
          }
          const Yb = await bb.arrayBuffer();
          return await WebAssembly.instantiate(Yb, Lb)
        } {
          const Qb = await WebAssembly.instantiate(bb, Lb);
          return Qb instanceof WebAssembly.Instance ? {
            instance: Qb,
            module: bb
          } : Qb
        }
      }(await bb, Lb);
      return cb(Qb, Yb)
    }
    var Db = Qb(2979),
      Ub = Qb(8640);
    class Zb extends Error {
      stage;
      constructor(bb, Lb) {
        super((0, Db.C)(bb, Lb), {
          cause: Lb
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = bb
      }
    }
    let nb = null,
      vb = null;

    function Rb() {
      return nb ? Promise.resolve(nb) : (vb || (vb = async function() {
        let bb;
        try {
          bb = await (0, Db.F)(new Qb.U(Qb(8646)), (0, Ub.c)("bloxd_wasm_shader_pack", "optional"))
        } catch (Lb) {
          throw new Zb((0, Db.J)(Lb), Lb)
        }
        try {
          await Wb({
            module_or_path: bb
          })
        } catch (Lb) {
          throw new Zb("instantiate", Lb)
        }
        return nb = Yb, nb
      }(), vb.then(void 0, (() => {
        vb = null
      }))), vb)
    }
    var db = Qb(8654);

    function bL(bb) {
      let [Lb, Qb, Yb, Vb] = bb;
      const Hb = {
        file: Lb,
        line: Qb,
        message: Yb
      };
      return Vb && (Hb.variants = Vb.map(db.k)), Hb
    }

    function LL(bb) {
      return JSON.parse(bb).map(bL)
    }

    function QL(bb, Lb) {
      if (!Number.isInteger(bb) || bb < 0 || bb > 4294967295) throw new Error(`${Lb} ${bb} is not a whole number from 0 to 4294967295`);
      return bb
    }

    function YL(bb) {
      return [bb.named.map((bb => bb.name)), Uint32Array.from(bb.named, (bb => QL(bb.id, "Texture ID")))]
    }
    const VL = new WeakMap;
    const HL = new WeakMap,
      SL = new WeakSet;

    function rL(bb, Lb) {
      if (SL.has(bb)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Lb()
      } catch (Qb) {
        throw Qb instanceof WebAssembly.RuntimeError && SL.add(bb), Qb
      }
    }

    function fL(bb) {
      let Lb = HL.get(bb);
      if (!Lb) {
        let Qb, Yb;
        Lb = {
          f4: (Lb, Qb) => rL(bb, (() => function(bb, Lb, Qb) {
            const Yb = bb.f4(Lb.map((bb => bb.path)), Lb.map((bb => bb.source)), ...YL(Qb), Qb.aliases.map((bb => bb.name)), Qb.aliases.map((bb => bb.texture)), Qb.aliases.map((bb => bb.kind)));
            let Vb = !1;
            try {
              const bb = Yb.validationModuleCodes,
                Lb = Array.from(Yb.validationModuleKeys, ((Lb, Qb) => ({
                  key: (0, db.k)(Lb),
                  code: bb[Qb]
                }))),
                Qb = {
                  errors: LL(Yb.Jrb),
                  offInStrict: LL(Yb.erb),
                  warnings: LL(Yb.Krb),
                  variants: (0, db.f)(Yb),
                  validationModules: Lb,
                  features: Yb.features
                };
              return Lb.forEach(((bb, Lb) => {
                VL.set(bb, {
                  pack: Yb,
                  index: Lb
                })
              })), Vb = Lb.length > 0, Qb
            } finally {
              Vb || Yb.free()
            }
          }(bb, Lb, Qb))),
          mapValidationMessage: (Lb, Qb) => {
            const Yb = VL.get(Lb);
            if (!Yb) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return bL(JSON.parse(rL(bb, (() => Yb.pack.mapValidationMessage(Yb.index, Qb.lineNum, Qb.linePos, Qb.message, Qb.type)))))
          },
          srb: Lb => rL(bb, (() => function(bb, Lb) {
            const Qb = new Int32Array(Lb.length),
              Yb = [];
            return Lb.forEach(((bb, Lb) => {
              Qb[Lb] = bb.variants ? bb.variants.length : -1;
              for (const Qb of bb.variants ?? []) Yb.push((0, db.i)(Qb))
            })), LL(bb.srb(Lb.map((bb => bb.file)), Uint32Array.from(Lb, (bb => QL(bb.line, "Diagnostic line"))), Lb.map((bb => bb.message)), Qb, Uint8Array.from(Yb)))
          }(bb, Lb))),
          o4: Lb => rL(bb, (() => bb.o4(...YL(Lb)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Qb ??= rL(bb, (() => bb.Prb())), Qb
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Yb ??= rL(bb, (() => {
              const Lb = bb.Nrb();
              return bb.lrb().map(((bb, Qb) => ({
                path: bb,
                source: Lb[Qb]
              })))
            })), Yb
          },
          grb: Lb => rL(bb, (() => bb.grb(Lb))),
          resolveHeader: Lb => rL(bb, (() => bb.zrb((0, db.i)(Lb)))),
          xrb: () => rL(bb, (() => bb.xrb()))
        }, HL.set(bb, Lb)
      }
      return Lb
    }
    var mL = Qb(5298),
      AL = Qb(1005),
      FL = Qb(4895);
    const wL = "bloxdShaderPackWasmFailureReported";
    let XL = null;

    function GL() {
      return XL ??= async function() {
        if ("undefined" === typeof WebAssembly) return TL("unsupported", "This browser has no WebAssembly"), null;
        const bb = (0, FL.loadShaderPackTextures)().then((() => !0), (bb => (console.error("Could not load the shader pack textures, so shader packs can't run", bb), !1)));
        try {
          await (0, AL.l)();
          const Lb = await async function() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rb;
            return fL(await bb())
          }();
          return await bb ? Lb : null
        } catch (Lb) {
          const bb = Lb instanceof Error ? Lb.message : String(Lb);
          return TL(mL.b[Lb instanceof Zb ? Lb.stage : "instantiate"], bb), null
        }
      }(), XL
    }

    function TL(bb, Lb) {
      (0, mL.h)(wL, `Shader pack wasm ${bb}, so shader packs can't run: ${Lb}`, Lb, `shader_pack_${bb}`)
    }
  },
  8646: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/bloxd_wasm_shader_pack_bg.50e5ce98c44e6c3a9fad.wasm"
  },
  8640: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(2979),
      Vb = Qb(6668),
      Hb = Qb(6655);

    function Sb(bb, Lb) {
      const Qb = Object.prototype.hasOwnProperty.call(Vb.c, bb) ? Vb.c[bb]() : void 0;
      if (void 0 !== Qb) return {
        sha256: Qb,
        onMismatch: () => {
          (0, Hb.z)(bb, Lb)
        },
        onReloaded: () => {
          (0, Hb.z)(bb, "reload")
        }
      };
      throw new Yb.i(`${bb} has no release digest, so this build refuses it`)
    }
  },
  8654: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => eb,
      f: () => Kb,
      i: () => Pb,
      k: () => zb
    });
    var Yb = Qb(8663);
    const Vb = 8,
      Hb = 3,
      Sb = 1,
      rb = 2,
      fb = 4,
      mb = 8,
      Ab = 16,
      Fb = 32,
      wb = 64,
      Xb = 128,
      Gb = 256,
      Tb = 512,
      kb = 1024,
      ib = 2048,
      ab = 16384,
      lb = 32768,
      Nb = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Yb.l, Yb.h];

    function sb(bb) {
      if (!bb) return 0;
      const Lb = Nb.indexOf(bb);
      if (Lb <= 0) throw new Error(`"${bb}" is not a shader pack hook function`);
      return Lb
    }

    function xb(bb) {
      if (0 === bb) return null;
      const Lb = Nb[bb];
      if (void 0 === Lb) throw new Error(`${bb} is not a shader pack hook function id`);
      return Lb
    }

    function zb(bb) {
      const Lb = Yb.c.length;
      return {
        strict: bb >= Lb,
        program: Yb.c[bb % Lb]
      }
    }

    function Pb(bb) {
      return Number(bb.strict) * Yb.c.length + Yb.c.indexOf(bb.program)
    }

    function gb(bb) {
      return "" === bb ? [] : bb.split(" ")
    }

    function Jb(bb) {
      if (null === bb) return 0;
      if (bb === Yb.l) return Gb;
      if (bb === Yb.h) return Tb;
      throw new Error(`"${bb}" is not what bloxdSky calls`)
    }

    function eb(bb) {
      const Lb = {
        variantFlags: new Uint16Array(Vb),
        hooks: new Uint8Array(Vb * Hb),
        moduleCodes: Array(Vb).fill(""),
        reads: Array(2 * Vb).fill("")
      };
      for (const Qb of bb) {
        const bb = Pb(Qb.key),
          Yb = (bb, Lb) => null === Qb.hooks.surface || Qb.reads.fragment.includes(bb) ? 0 : Lb;
        Lb.variantFlags[bb] = (Qb.sceneDepth ? Sb : 0) | (Qb.movesVertices ? rb : 0) | (Qb.sunShadow ? fb : 0) | (Qb.airShadow ? mb : 0) | (Qb.discards ? Ab : 0) | Yb("localPosition", Fb) | Yb("enchantSpeed", wb) | Yb("enchantTier", Xb) | Jb(Qb.sky) | (Qb.noise ? kb : 0) | (Qb.stars ? ib : 0) | (Qb.texel ? ab : 0) | (Qb.skyCells ? lb : 0), Lb.hooks[bb * Hb] = sb(Qb.hooks.vertex), Lb.hooks[bb * Hb + 1] = sb(Qb.hooks.surface), Lb.hooks[bb * Hb + 2] = sb(Qb.hooks.light), Lb.moduleCodes[bb] = Qb.moduleCode, Lb.reads[2 * bb] = Qb.reads.vertex.join(" "), Lb.reads[2 * bb + 1] = Qb.reads.fragment.join(" ")
      }
      if (bb.some((bb => void 0 !== bb.retryModuleCode))) {
        const Qb = Array(Vb).fill("");
        for (const Lb of bb) Qb[Pb(Lb.key)] = Lb.retryModuleCode ?? "";
        Lb.moduleCodes.push(...Qb)
      }
      return Lb
    }

    function Kb(bb) {
      const {
        hooks: Lb,
        moduleCodes: Qb,
        reads: Fb
      } = bb;
      return Array.from(bb.variantFlags, ((bb, wb) => {
        const Xb = wb * Hb,
          Nb = Qb[Vb + wb];
        return {
          key: zb(wb),
          hooks: {
            vertex: xb(Lb[Xb]),
            surface: xb(Lb[Xb + 1]),
            light: xb(Lb[Xb + 2])
          },
          moduleCode: Qb[wb],
          sceneDepth: 0 !== (bb & Sb),
          sunShadow: 0 !== (bb & fb),
          airShadow: 0 !== (bb & mb),
          movesVertices: 0 !== (bb & rb),
          discards: 0 !== (bb & Ab),
          sky: 0 !== (bb & Gb) ? Yb.l : 0 !== (bb & Tb) ? Yb.h : null,
          noise: 0 !== (bb & kb),
          stars: 0 !== (bb & ib),
          texel: 0 !== (bb & ab),
          skyCells: 0 !== (bb & lb),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Qb[wb]),
          reads: {
            vertex: gb(Fb[2 * wb]),
            fragment: gb(Fb[2 * wb + 1])
          },
          ...Nb ? {
            retryModuleCode: Nb
          } : {}
        }
      }))
    }
  },
  8663: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      g: () => Hb,
      h: () => Sb,
      l: () => Vb,
      n: () => mb,
      o: () => Ab,
      p: () => rb,
      t: () => fb
    });
    const Yb = ["terrain", "liquid", "model", "sky"],
      Vb = "bloxdSkyLight",
      Hb = "bloxdSky",
      Sb = "bloxdDefaultSkyLight";

    function rb() {
      const bb = [];
      for (const Lb of [!1, !0])
        for (const Qb of Yb) bb.push({
          strict: Lb,
          program: Qb
        });
      return bb
    }

    function fb(bb) {
      return `${bb.strict?"strict":"allow"}.${bb.program}`
    }

    function mb(bb) {
      return !bb.hooks.vertex && !bb.hooks.surface && !bb.hooks.light
    }

    function Ab(bb, Lb) {
      return "off" !== Lb && (null === bb || bb.some((bb => bb.key.strict === ("strict" === Lb) && !mb(bb))))
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);