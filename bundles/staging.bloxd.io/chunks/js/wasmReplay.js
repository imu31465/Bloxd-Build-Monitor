export const id = 86;
export const ids = [86];
export const modules = {
  68068: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/bloxd_wasm_replay_bg.c2c3f27cda9206170dd3.wasm"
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
  68059: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      BloxdReplayWasmError: () => Ib,
      loadReplayModule: () => qb,
      markReplayTrapped: () => yb,
      replayMemoryBytes: () => cb,
      unloadReplayModule: () => ub
    });
    var Yb = {};
    Qb.r(Yb), Qb.d(Yb, {
      VAb: () => Vb,
      XFb: () => Mb,
      US: () => Hb,
      default: () => pb,
      initSync: () => Kb,
      Or: () => Sb,
      Dfb: () => rb,
      HAb: () => fb
    });
    class Vb {
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ab.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        gb.W4E1(bb, 0)
      }
      rAb(bb, Lb, Qb, Yb, Vb, Hb) {
        gb.nbJc(this.__wbg_ptr, bb, Lb, Qb, Yb, Vb, Hb)
      }
      close() {
        gb.GHA9(this.__wbg_ptr)
      }
      crop(bb, Lb) {
        gb.OPxc(this.__wbg_ptr, bb, Lb)
      }
      AAb(bb, Lb) {
        gb.ttSS(this.__wbg_ptr, bb, Lb)
      }
      XAb() {
        return gb.Vt5p(this.__wbg_ptr) >>> 0
      }
      FAb() {
        return gb.wO87(this.__wbg_ptr) >>> 0
      }
      GAb() {
        return gb.hHUe(this.__wbg_ptr) >>> 0
      }
      TAb() {
        return gb.Rioq(this.__wbg_ptr) >>> 0
      }
      mAb(bb, Lb) {
        gb.gDMS(this.__wbg_ptr, bb, Lb)
      }
      constructor() {
        const bb = gb.vg3e();
        return this.__wbg_ptr = bb, Ab.register(this, this.__wbg_ptr, this), this
      }
      open() {
        gb.yAin(this.__wbg_ptr)
      }
      bAb() {
        return gb.dzmB(this.__wbg_ptr) >>> 0
      }
      pause() {
        gb.GQyq(this.__wbg_ptr)
      }
      play() {
        gb.xmDS(this.__wbg_ptr)
      }
      save() {
        return gb.uIjA(this.__wbg_ptr) >>> 0
      }
      kAb() {
        gb.vUrq(this.__wbg_ptr)
      }
      seek(bb, Lb) {
        gb.grBZ(this.__wbg_ptr, bb, Lb)
      }
      aAb(bb) {
        gb.Iqng(this.__wbg_ptr, bb)
      }
      fAb(bb, Lb) {
        const Qb = function(bb, Lb) {
            const Qb = Lb(8 * bb.length, 8) >>> 0;
            return function() {
              null !== wb && 0 !== wb.byteLength || (wb = new Float64Array(gb.memory.buffer));
              return wb
            }().set(bb, Qb / 8), Jb = bb.length, Qb
          }(Lb, gb.HVsa),
          Yb = Jb;
        gb.WY8U(this.__wbg_ptr, bb, Qb, Yb)
      }
      SAb(bb, Lb) {
        gb.zFDF(this.__wbg_ptr, bb, Lb)
      }
      iAb(bb) {
        gb.UAC0(this.__wbg_ptr, bb)
      }
      stage(bb) {
        return gb.nkrw(this.__wbg_ptr, bb) >>> 0
      }
      step(bb, Lb) {
        return gb.qneB(this.__wbg_ptr, bb, Lb) >>> 0
      }
    }

    function Hb(bb, Lb) {
      const Qb = function(bb, Lb, Qb) {
          if (void 0 === Qb) {
            const Qb = xb.encode(bb),
              Yb = Lb(Qb.length, 1) >>> 0;
            return Tb().subarray(Yb, Yb + Qb.length).set(Qb), Jb = Qb.length, Yb
          }
          let Yb = bb.length,
            Vb = Lb(Yb, 1) >>> 0;
          const Hb = Tb();
          let Sb = 0;
          for (; Sb < Yb; Sb++) {
            const Lb = bb.charCodeAt(Sb);
            if (Lb > 127) break;
            Hb[Vb + Sb] = Lb
          }
          if (Sb !== Yb) {
            0 !== Sb && (bb = bb.slice(Sb)), Vb = Qb(Vb, Yb, Yb = Sb + 3 * bb.length, 1) >>> 0;
            const Lb = Tb().subarray(Vb + Sb, Vb + Yb);
            Sb += xb.encodeInto(bb, Lb).written, Vb = Qb(Vb, Yb, Sb, 1) >>> 0
          }
          return Jb = Sb, Vb
        }(bb, gb.HVsa, gb.swdj),
        Yb = Jb,
        Vb = gb.q486(Qb, Yb, Lb);
      if (Vb[1]) throw ab(Vb[0])
    }

    function Sb() {
      gb.cA0s()
    }

    function rb() {
      return gb.Dt8p() >>> 0
    }

    function fb() {
      return ab(gb.ozJ9())
    }

    function mb() {
      return {
        __proto__: null,
        q5KO: {
          __proto__: null,
          nXBw: function(bb, Lb) {
            return Fb(Error(Xb(bb, Lb)))
          },
          Hpc9: function() {
            return Fb(gb.memory)
          },
          EvMZ: function(bb, Lb) {
            throw new Error(Xb(bb, Lb))
          },
          SUXZ: function(bb, Lb) {
            console.error(Xb(bb, Lb))
          },
          g74l: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Vb.prototype[Symbol.dispose] = Vb.prototype.free);
    const Ab = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((bb => gb?.__wbg_replaymodule_free(bb, 1)));

    function Fb(bb) {
      ib === kb.length && kb.push(kb.length + 1);
      const Lb = ib;
      return ib = kb[Lb], kb[Lb] = bb, Lb
    }
    let wb = null;

    function Xb(bb, Lb) {
      return function(bb, Lb) {
        sb += Lb, sb >= Nb && (lb = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), lb.decode(), sb = Lb);
        return lb.decode(Tb().subarray(bb, bb + Lb))
      }(bb >>> 0, Lb)
    }
    let Gb = null;

    function Tb() {
      return null !== Gb && 0 !== Gb.byteLength || (Gb = new Uint8Array(gb.memory.buffer)), Gb
    }
    let kb = new Array(1024).fill(void 0);
    kb.push(void 0, null, !0, !1);
    let ib = kb.length;

    function ab(bb) {
      const Lb = function(bb) {
        return kb[bb]
      }(bb);
      return function(bb) {
        bb < 1028 || (kb[bb] = ib, ib = bb)
      }(bb), Lb
    }
    let lb = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    lb.decode();
    const Nb = 2146435072;
    let sb = 0;
    const xb = new TextEncoder;
    "encodeInto" in xb || (xb.encodeInto = function(bb, Lb) {
      const Qb = xb.encode(bb);
      return Lb.set(Qb), {
        read: bb.length,
        written: Qb.length
      }
    });
    let zb, Pb, gb, Jb = 0;

    function eb(bb, Lb) {
      return Pb = bb, gb = bb.exports, zb = Lb, wb = null, Gb = null, gb.dM02(), gb
    }

    function Kb(bb) {
      if (void 0 !== gb) return gb;
      void 0 !== bb && (Object.getPrototypeOf(bb) === Object.prototype ? ({
        module: bb
      } = bb) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Lb = mb();
      bb instanceof WebAssembly.Module || (bb = new WebAssembly.Module(bb));
      return eb(new WebAssembly.Instance(bb, Lb), bb)
    }
    async function pb(bb) {
      if (void 0 !== gb) return gb;
      void 0 !== bb && (Object.getPrototypeOf(bb) === Object.prototype ? ({
        module_or_path: bb
      } = bb) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Lb = mb();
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
      return eb(Qb, Yb)
    }

    function Mb() {
      gb = void 0, Pb = void 0, wb = null, Gb = null, kb = new Array(1024).fill(void 0), kb.push(void 0, null, !0, !1), ib = kb.length
    }
    var ob = Qb(2979),
      jb = Qb(8640);
    class Ib extends Error {
      stage;
      constructor(bb, Lb) {
        super((0, ob.C)(bb, Lb), {
          cause: Lb
        }), this.name = "BloxdReplayWasmError", this.stage = bb
      }
    }
    let Eb = null,
      Ob = null,
      Bb = Promise.resolve(),
      hb = 0,
      tb = null,
      Cb = null;

    function qb() {
      if (Cb) return Promise.reject(Cb);
      if (Ob) return Ob;
      const bb = hb,
        Lb = Bb,
        Vb = (async () => {
          let Vb;
          await Lb, Eb ??= (0, ob.F)(new Qb.U(Qb(68068)), (0, jb.c)("bloxd_wasm_replay", "optional"));
          try {
            Vb = await Eb
          } catch (Hb) {
            throw Eb = null, new Ib((0, ob.J)(Hb), Hb)
          }
          if (bb !== hb) throw new Ib("instantiate", new Error("unloaded while loading"));
          try {
            await pb({
              module_or_path: Vb
            })
          } catch (Hb) {
            throw Mb(), new Ib("instantiate", Hb)
          }
          if (bb !== hb) throw Mb(), new Ib("instantiate", new Error("unloaded while loading"));
          return tb = fb(), Yb
        })();
      return Ob = Vb, Bb = Vb.catch((() => {})), Vb.catch((() => {
        Ob === Vb && (Ob = null)
      })), Vb
    }

    function ub() {
      Cb || Wb()
    }

    function cb() {
      return tb?.buffer.byteLength ?? 0
    }

    function yb(bb) {
      return Cb || (Cb = new Ib("call", bb), Wb()), Cb
    }

    function Wb() {
      hb++, Mb(), Ob = null, tb = null
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);