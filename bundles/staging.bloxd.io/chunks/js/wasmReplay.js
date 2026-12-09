export const id = 87;
export const ids = [87];
export const modules = {
  68198: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bloxd_wasm_replay_bg.28c7e3a8247308cc3e37.wasm"
  },
  8658: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(3003),
      Me = je(6681),
      ae = je(6669);

    function Re(ee, Qe) {
      const je = Object.prototype.hasOwnProperty.call(Me.e, ee) ? Me.e[ee]() : void 0;
      if (void 0 !== je) return {
        sha256: je,
        onMismatch: () => {
          (0, ae.x)(ee, Qe)
        },
        onReloaded: () => {
          (0, ae.x)(ee, "reload")
        }
      };
      throw new le.h(`${ee} has no release digest, so this build refuses it`)
    }
  },
  68194: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      BloxdReplayWasmError: () => qe,
      loadReplayModule: () => se,
      markReplayTrapped: () => ke,
      replayMemoryBytes: () => de,
      unloadReplayModule: () => be
    });
    var le = {};
    je.r(le), je.d(le, {
      fre: () => Me,
      Joe: () => Le,
      Lo: () => ae,
      default: () => ze,
      initSync: () => Be,
      Do: () => Re,
      lYe: () => ne,
      Nre: () => Ye
    });
    class Me {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, oe.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        Fe.Kl2H(ee, 0)
      }
      cre(ee, Qe, je, le, Me, ae) {
        Fe.KeOI(this.__wbg_ptr, ee, Qe, je, le, Me, ae)
      }
      close() {
        Fe.Xjdl(this.__wbg_ptr)
      }
      crop(ee, Qe) {
        Fe.xcRl(this.__wbg_ptr, ee, Qe)
      }
      hre(ee, Qe) {
        Fe.tpMZ(this.__wbg_ptr, ee, Qe)
      }
      Fre() {
        return Fe.Germ(this.__wbg_ptr) >>> 0
      }
      Gre() {
        return Fe.NcHd(this.__wbg_ptr) >>> 0
      }
      gre() {
        return Fe.rDeF(this.__wbg_ptr) >>> 0
      }
      Bre() {
        return Fe.kfhB(this.__wbg_ptr) >>> 0
      }
      Sre(ee, Qe) {
        Fe.XRcr(this.__wbg_ptr, ee, Qe)
      }
      constructor() {
        const ee = Fe.Rig6();
        return this.__wbg_ptr = ee, oe.register(this, this.__wbg_ptr, this), this
      }
      open() {
        Fe.psX6(this.__wbg_ptr)
      }
      rre() {
        return Fe.geeM(this.__wbg_ptr) >>> 0
      }
      pause() {
        Fe.C4bl(this.__wbg_ptr)
      }
      play() {
        Fe.mvAS(this.__wbg_ptr)
      }
      save() {
        return Fe.hjkx(this.__wbg_ptr) >>> 0
      }
      zre() {
        Fe.MxoO(this.__wbg_ptr)
      }
      seek(ee, Qe) {
        Fe.mhaw(this.__wbg_ptr, ee, Qe)
      }
      Tre(ee) {
        Fe.YDwT(this.__wbg_ptr, ee)
      }
      vre(ee, Qe) {
        const je = function(ee, Qe) {
            const je = Qe(8 * ee.length, 8) >>> 0;
            return function() {
              null !== ie && 0 !== ie.byteLength || (ie = new Float64Array(Fe.memory.buffer));
              return ie
            }().set(ee, je / 8), ge = ee.length, je
          }(Qe, Fe.vAn2),
          le = ge;
        Fe.P60Y(this.__wbg_ptr, ee, je, le)
      }
      mre(ee, Qe) {
        Fe.dC7s(this.__wbg_ptr, ee, Qe)
      }
      Lre(ee) {
        Fe.U7zO(this.__wbg_ptr, ee)
      }
      stage(ee) {
        return Fe.HhRh(this.__wbg_ptr, ee) >>> 0
      }
      step(ee, Qe) {
        return Fe.xDcC(this.__wbg_ptr, ee, Qe) >>> 0
      }
    }

    function ae(ee, Qe) {
      const je = function(ee, Qe, je) {
          if (void 0 === je) {
            const je = Se.encode(ee),
              le = Qe(je.length, 1) >>> 0;
            return fe().subarray(le, le + je.length).set(je), ge = je.length, le
          }
          let le = ee.length,
            Me = Qe(le, 1) >>> 0;
          const ae = fe();
          let Re = 0;
          for (; Re < le; Re++) {
            const Qe = ee.charCodeAt(Re);
            if (Qe > 127) break;
            ae[Me + Re] = Qe
          }
          if (Re !== le) {
            0 !== Re && (ee = ee.slice(Re)), Me = je(Me, le, le = Re + 3 * ee.length, 1) >>> 0;
            const Qe = fe().subarray(Me + Re, Me + le);
            Re += Se.encodeInto(ee, Qe).written, Me = je(Me, le, Re, 1) >>> 0
          }
          return ge = Re, Me
        }(ee, Fe.vAn2, Fe.bnUK),
        le = ge,
        Me = Fe.T3nX(je, le, Qe);
      if (Me[1]) throw me(Me[0])
    }

    function Re() {
      Fe.FHab()
    }

    function ne() {
      return Fe.jLJY() >>> 0
    }

    function Ye() {
      return me(Fe.fess())
    }

    function re() {
      return {
        __proto__: null,
        XFcl: {
          __proto__: null,
          cvri: function(ee, Qe) {
            return Ke(Error(Ae(ee, Qe)))
          },
          Lq6e: function() {
            return Ke(Fe.memory)
          },
          tPR4: function(ee, Qe) {
            throw new Error(Ae(ee, Qe))
          },
          Z7yW: function(ee, Qe) {
            console.error(Ae(ee, Qe))
          },
          YLXp: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Me.prototype[Symbol.dispose] = Me.prototype.free);
    const oe = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ee => Fe?.__wbg_replaymodule_free(ee, 1)));

    function Ke(ee) {
      Pe === Ne.length && Ne.push(Ne.length + 1);
      const Qe = Pe;
      return Pe = Ne[Qe], Ne[Qe] = ee, Qe
    }
    let ie = null;

    function Ae(ee, Qe) {
      return function(ee, Qe) {
        ve += Qe, ve >= ce && (pe = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), pe.decode(), ve = Qe);
        return pe.decode(fe().subarray(ee, ee + Qe))
      }(ee >>> 0, Qe)
    }
    let we = null;

    function fe() {
      return null !== we && 0 !== we.byteLength || (we = new Uint8Array(Fe.memory.buffer)), we
    }
    let Ne = new Array(1024).fill(void 0);
    Ne.push(void 0, null, !0, !1);
    let Pe = Ne.length;

    function me(ee) {
      const Qe = function(ee) {
        return Ne[ee]
      }(ee);
      return function(ee) {
        ee < 1028 || (Ne[ee] = Pe, Pe = ee)
      }(ee), Qe
    }
    let pe = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    pe.decode();
    const ce = 2146435072;
    let ve = 0;
    const Se = new TextEncoder;
    "encodeInto" in Se || (Se.encodeInto = function(ee, Qe) {
      const je = Se.encode(ee);
      return Qe.set(je), {
        read: ee.length,
        written: je.length
      }
    });
    let he, Ge, Fe, ge = 0;

    function te(ee, Qe) {
      return Ge = ee, Fe = ee.exports, he = Qe, ie = null, we = null, Fe.ZCBO(), Fe
    }

    function Be(ee) {
      if (void 0 !== Fe) return Fe;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qe = re();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return te(new WebAssembly.Instance(ee, Qe), ee)
    }
    async function ze(ee) {
      if (void 0 !== Fe) return Fe;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Qe = re();
      ("string" === typeof ee || "function" === typeof Request && ee instanceof Request || "function" === typeof URL && ee instanceof URL) && (ee = fetch(ee));
      const {
        instance: je,
        module: le
      } = await async function(ee, Qe) {
        if ("function" === typeof Response && ee instanceof Response) {
          if (!ee.ok) throw new Error(`failed to fetch Wasm: ${ee.status} ${ee.statusText} fetching '${ee.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ee, Qe)
          } catch (je) {
            if (! function(ee) {
                switch (ee) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ee.type) || "application/wasm" === ee.headers.get("Content-Type")) throw je;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", je)
          }
          const le = await ee.arrayBuffer();
          return await WebAssembly.instantiate(le, Qe)
        } {
          const je = await WebAssembly.instantiate(ee, Qe);
          return je instanceof WebAssembly.Instance ? {
            instance: je,
            module: ee
          } : je
        }
      }(await ee, Qe);
      return te(je, le)
    }

    function Le() {
      Fe = void 0, Ge = void 0, ie = null, we = null, Ne = new Array(1024).fill(void 0), Ne.push(void 0, null, !0, !1), Pe = Ne.length
    }
    var Te = je(3003),
      Ue = je(8658);
    class qe extends Error {
      stage;
      constructor(ee, Qe) {
        super((0, Te.E)(ee, Qe), {
          cause: Qe
        }), this.name = "BloxdReplayWasmError", this.stage = ee
      }
    }
    let Je = null,
      We = null,
      Ce = Promise.resolve(),
      ye = 0,
      Ie = null,
      He = null;

    function se() {
      if (He) return Promise.reject(He);
      if (We) return We;
      const ee = ye,
        Qe = Ce,
        Me = (async () => {
          let Me;
          await Qe, Je ??= (0, Te.F)(new je.U(je(68198)), (0, Ue.e)("bloxd_wasm_replay", "optional"));
          try {
            Me = await Je
          } catch (ae) {
            throw Je = null, new qe((0, Te.I)(ae), ae)
          }
          if (ee !== ye) throw new qe("instantiate", new Error("unloaded while loading"));
          try {
            await ze({
              module_or_path: Me
            })
          } catch (ae) {
            throw Le(), new qe("instantiate", ae)
          }
          if (ee !== ye) throw Le(), new qe("instantiate", new Error("unloaded while loading"));
          return Ie = Ye(), le
        })();
      return We = Me, Ce = Me.catch((() => {})), Me.catch((() => {
        We === Me && (We = null)
      })), Me
    }

    function be() {
      He || Oe()
    }

    function de() {
      return Ie?.buffer.byteLength ?? 0
    }

    function ke(ee) {
      return He || (He = new qe("call", ee), Oe()), He
    }

    function Oe() {
      ye++, Le(), We = null, Ie = null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);