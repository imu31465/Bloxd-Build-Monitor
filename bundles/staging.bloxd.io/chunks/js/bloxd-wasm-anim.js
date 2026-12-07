export const id = 5;
export const ids = [5];
export const modules = {
  46012: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/bloxd_wasm_anim_bg.de3ecc73093db240add0.wasm"
  },
  46004: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      BloxdAnimWasmError: () => Eb,
      compileAnimationPackInWasm: () => tb
    });
    var Yb = {};

    function Vb(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = ab(bb, eb.RNEY),
        rb = Kb,
        fb = ab(Lb, eb.RNEY),
        mb = Kb,
        Ab = ab(Qb, eb.RNEY),
        Fb = Kb,
        wb = ab(Yb, eb.RNEY),
        Gb = Kb,
        Tb = ab(Vb, eb.RNEY),
        kb = Kb;
      var lb = ib(Hb) ? 0 : function(bb, Lb) {
          const Qb = Lb(1 * bb.length, 1) >>> 0;
          return Xb().set(bb, Qb / 1), Kb = bb.length, Qb
        }(Hb, eb.RNEY),
        sb = Kb;
      const xb = eb.DEab(Sb, rb, fb, mb, Ab, Fb, wb, Gb, Tb, kb, lb, sb);
      if (xb[3]) throw Nb(xb[2]);
      var zb, Pb, gb = (zb = xb[0], Pb = xb[1], zb >>>= 0, Xb().subarray(zb / 1, zb / 1 + Pb)).slice();
      return eb.bO0h(xb[0], 1 * xb[1], 1), gb
    }

    function Hb(bb, Lb) {
      const Qb = lb(bb, eb.RNEY, eb.Qyy1),
        Yb = Kb,
        Vb = eb.DDhB(Qb, Yb, Lb);
      if (Vb[1]) throw Nb(Vb[0])
    }

    function Sb() {
      eb.h5B7()
    }

    function rb() {
      return {
        __proto__: null,
        jhNR: {
          __proto__: null,
          vwC7: function(bb, Lb) {
            return fb(Error(Fb(bb, Lb)))
          },
          j7N5: function(bb, Lb) {
            const Qb = Gb(Lb),
              Yb = "string" === typeof Qb ? Qb : void 0;
            var Vb = ib(Yb) ? 0 : lb(Yb, eb.RNEY, eb.Qyy1),
              Hb = Kb;
            Ab().setInt32(bb + 4, Hb, !0), Ab().setInt32(bb + 0, Vb, !0)
          },
          J7zd: function(bb, Lb) {
            throw new Error(Fb(bb, Lb))
          },
          PtyS: function(bb, Lb) {
            console.error(Fb(bb, Lb))
          },
          aOb4: function(bb) {
            Nb(bb)
          }
        }
      }
    }

    function fb(bb) {
      kb === Tb.length && Tb.push(Tb.length + 1);
      const Lb = kb;
      return kb = Tb[Lb], Tb[Lb] = bb, Lb
    }
    Qb.r(Yb), Qb.d(Yb, {
      Wmb: () => Vb,
      US: () => Hb,
      default: () => ob,
      initSync: () => Mb,
      Or: () => Sb
    });
    let mb = null;

    function Ab() {
      return null !== mb && mb.buffer === eb.memory.buffer || (mb = new DataView(eb.memory.buffer)), mb
    }

    function Fb(bb, Lb) {
      return function(bb, Lb) {
        zb += Lb, zb >= xb && (sb = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), sb.decode(), zb = Lb);
        return sb.decode(Xb().subarray(bb, bb + Lb))
      }(bb >>> 0, Lb)
    }
    let wb = null;

    function Xb() {
      return null !== wb && 0 !== wb.byteLength || (wb = new Uint8Array(eb.memory.buffer)), wb
    }

    function Gb(bb) {
      return Tb[bb]
    }
    let Tb = new Array(1024).fill(void 0);
    Tb.push(void 0, null, !0, !1);
    let kb = Tb.length;

    function ib(bb) {
      return void 0 === bb || null === bb
    }

    function ab(bb, Lb) {
      const Qb = Lb(4 * bb.length, 4) >>> 0,
        Yb = Ab();
      for (let Vb = 0; Vb < bb.length; Vb++) Yb.setUint32(Qb + 4 * Vb, fb(bb[Vb]), !0);
      return Kb = bb.length, Qb
    }

    function lb(bb, Lb, Qb) {
      if (void 0 === Qb) {
        const Qb = Pb.encode(bb),
          Yb = Lb(Qb.length, 1) >>> 0;
        return Xb().subarray(Yb, Yb + Qb.length).set(Qb), Kb = Qb.length, Yb
      }
      let Yb = bb.length,
        Vb = Lb(Yb, 1) >>> 0;
      const Hb = Xb();
      let Sb = 0;
      for (; Sb < Yb; Sb++) {
        const Lb = bb.charCodeAt(Sb);
        if (Lb > 127) break;
        Hb[Vb + Sb] = Lb
      }
      if (Sb !== Yb) {
        0 !== Sb && (bb = bb.slice(Sb)), Vb = Qb(Vb, Yb, Yb = Sb + 3 * bb.length, 1) >>> 0;
        const Lb = Xb().subarray(Vb + Sb, Vb + Yb);
        Sb += Pb.encodeInto(bb, Lb).written, Vb = Qb(Vb, Yb, Sb, 1) >>> 0
      }
      return Kb = Sb, Vb
    }

    function Nb(bb) {
      const Lb = Gb(bb);
      return function(bb) {
        bb < 1028 || (Tb[bb] = kb, kb = bb)
      }(bb), Lb
    }
    let sb = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    sb.decode();
    const xb = 2146435072;
    let zb = 0;
    const Pb = new TextEncoder;
    "encodeInto" in Pb || (Pb.encodeInto = function(bb, Lb) {
      const Qb = Pb.encode(bb);
      return Lb.set(Qb), {
        read: bb.length,
        written: Qb.length
      }
    });
    let gb, Jb, eb, Kb = 0;

    function pb(bb, Lb) {
      return Jb = bb, eb = bb.exports, gb = Lb, mb = null, wb = null, eb.I8k0(), eb
    }

    function Mb(bb) {
      if (void 0 !== eb) return eb;
      void 0 !== bb && (Object.getPrototypeOf(bb) === Object.prototype ? ({
        module: bb
      } = bb) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Lb = rb();
      bb instanceof WebAssembly.Module || (bb = new WebAssembly.Module(bb));
      return pb(new WebAssembly.Instance(bb, Lb), bb)
    }
    async function ob(bb) {
      if (void 0 !== eb) return eb;
      void 0 !== bb && (Object.getPrototypeOf(bb) === Object.prototype ? ({
        module_or_path: bb
      } = bb) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Lb = rb();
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
      return pb(Qb, Yb)
    }
    var jb = Qb(2979),
      Ib = Qb(8640);
    class Eb extends Error {
      stage;
      constructor(bb, Lb) {
        super((0, jb.C)(bb, Lb), {
          cause: Lb
        }), this.name = "BloxdAnimWasmError", this.stage = bb
      }
    }
    let Ob = null,
      Bb = null;

    function hb() {
      if (Bb) throw Bb
    }
    async function tb(bb, Lb, Vb) {
      hb();
      const Hb = await (Ob ??= (async () => {
        let bb;
        try {
          bb = await (0, jb.F)(new Qb.U(Qb(46012)), (0, Ib.c)("bloxd_wasm_anim", "optional"))
        } catch (Lb) {
          throw new Eb((0, jb.J)(Lb), Lb)
        }
        try {
          await ob({
            module_or_path: bb
          })
        } catch (Lb) {
          throw new Eb("instantiate", Lb)
        }
        return Yb
      })(), Ob.catch((() => {
        Ob = null
      })), Ob);
      hb();
      try {
        return Hb.Wmb(Object.entries(bb).flat(), [...Lb.mobTypes], [...Lb.vehicleTypes], [...Lb.mobAiStates], [...Lb.playerPoses], "builtIns" in Vb ? Vb.builtIns : void 0)
      } catch (Sb) {
        const bb = new Eb("call", Sb);
        throw Sb instanceof WebAssembly.RuntimeError && (Bb = bb), bb
      }
    }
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
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);