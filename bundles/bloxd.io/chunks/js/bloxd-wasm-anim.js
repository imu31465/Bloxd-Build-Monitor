export const id = 5;
export const ids = [5];
export const modules = {
  46291: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bloxd_wasm_anim_bg.60d29455b8d98684bff3.wasm"
  },
  46287: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      BloxdAnimWasmError: () => Je,
      compileAnimationPackInWasm: () => Ie
    });
    var le = {};

    function Me(ee, Qe, je, le, Me, ae) {
      const Re = me(ee, te.P9VY),
        ne = Be,
        Ye = me(Qe, te.P9VY),
        re = Be,
        oe = me(je, te.P9VY),
        Ke = Be,
        ie = me(le, te.P9VY),
        we = Be,
        fe = me(Me, te.P9VY),
        Ne = Be;
      var pe = Pe(ae) ? 0 : function(ee, Qe) {
          const je = Qe(1 * ee.length, 1) >>> 0;
          return Ae().set(ee, je / 1), Be = ee.length, je
        }(ae, te.P9VY),
        ve = Be;
      const Se = te.kkBW(Re, ne, Ye, re, oe, Ke, ie, we, fe, Ne, pe, ve);
      if (Se[3]) throw ce(Se[2]);
      var he, Ge, Fe = (he = Se[0], Ge = Se[1], he >>>= 0, Ae().subarray(he / 1, he / 1 + Ge)).slice();
      return te.kel2(Se[0], 1 * Se[1], 1), Fe
    }

    function ae(ee, Qe) {
      const je = pe(ee, te.P9VY, te.rVcJ),
        le = Be,
        Me = te.HtNX(je, le, Qe);
      if (Me[1]) throw ce(Me[0])
    }

    function Re() {
      te.kQlS()
    }

    function ne() {
      return {
        __proto__: null,
        y3ZA: {
          __proto__: null,
          dHxI: function(ee, Qe) {
            return Ye(Error(Ke(ee, Qe)))
          },
          enh6: function(ee, Qe) {
            const je = we(Qe),
              le = "string" === typeof je ? je : void 0;
            var Me = Pe(le) ? 0 : pe(le, te.P9VY, te.rVcJ),
              ae = Be;
            oe().setInt32(ee + 4, ae, !0), oe().setInt32(ee + 0, Me, !0)
          },
          GLEw: function(ee, Qe) {
            throw new Error(Ke(ee, Qe))
          },
          ZBgR: function(ee, Qe) {
            console.error(Ke(ee, Qe))
          },
          xZWn: function(ee) {
            ce(ee)
          }
        }
      }
    }

    function Ye(ee) {
      Ne === fe.length && fe.push(fe.length + 1);
      const Qe = Ne;
      return Ne = fe[Qe], fe[Qe] = ee, Qe
    }
    je.r(le), je.d(le, {
      ere: () => Me,
      Lo: () => ae,
      default: () => Te,
      initSync: () => Le,
      Do: () => Re
    });
    let re = null;

    function oe() {
      return null !== re && re.buffer === te.memory.buffer || (re = new DataView(te.memory.buffer)), re
    }

    function Ke(ee, Qe) {
      return function(ee, Qe) {
        he += Qe, he >= Se && (ve = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ve.decode(), he = Qe);
        return ve.decode(Ae().subarray(ee, ee + Qe))
      }(ee >>> 0, Qe)
    }
    let ie = null;

    function Ae() {
      return null !== ie && 0 !== ie.byteLength || (ie = new Uint8Array(te.memory.buffer)), ie
    }

    function we(ee) {
      return fe[ee]
    }
    let fe = new Array(1024).fill(void 0);
    fe.push(void 0, null, !0, !1);
    let Ne = fe.length;

    function Pe(ee) {
      return void 0 === ee || null === ee
    }

    function me(ee, Qe) {
      const je = Qe(4 * ee.length, 4) >>> 0,
        le = oe();
      for (let Me = 0; Me < ee.length; Me++) le.setUint32(je + 4 * Me, Ye(ee[Me]), !0);
      return Be = ee.length, je
    }

    function pe(ee, Qe, je) {
      if (void 0 === je) {
        const je = Ge.encode(ee),
          le = Qe(je.length, 1) >>> 0;
        return Ae().subarray(le, le + je.length).set(je), Be = je.length, le
      }
      let le = ee.length,
        Me = Qe(le, 1) >>> 0;
      const ae = Ae();
      let Re = 0;
      for (; Re < le; Re++) {
        const Qe = ee.charCodeAt(Re);
        if (Qe > 127) break;
        ae[Me + Re] = Qe
      }
      if (Re !== le) {
        0 !== Re && (ee = ee.slice(Re)), Me = je(Me, le, le = Re + 3 * ee.length, 1) >>> 0;
        const Qe = Ae().subarray(Me + Re, Me + le);
        Re += Ge.encodeInto(ee, Qe).written, Me = je(Me, le, Re, 1) >>> 0
      }
      return Be = Re, Me
    }

    function ce(ee) {
      const Qe = we(ee);
      return function(ee) {
        ee < 1028 || (fe[ee] = Ne, Ne = ee)
      }(ee), Qe
    }
    let ve = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ve.decode();
    const Se = 2146435072;
    let he = 0;
    const Ge = new TextEncoder;
    "encodeInto" in Ge || (Ge.encodeInto = function(ee, Qe) {
      const je = Ge.encode(ee);
      return Qe.set(je), {
        read: ee.length,
        written: je.length
      }
    });
    let Fe, ge, te, Be = 0;

    function ze(ee, Qe) {
      return ge = ee, te = ee.exports, Fe = Qe, re = null, ie = null, te.JdtK(), te
    }

    function Le(ee) {
      if (void 0 !== te) return te;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qe = ne();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return ze(new WebAssembly.Instance(ee, Qe), ee)
    }
    async function Te(ee) {
      if (void 0 !== te) return te;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Qe = ne();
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
      return ze(je, le)
    }
    var Ue = je(3003),
      qe = je(8658);
    class Je extends Error {
      stage;
      constructor(ee, Qe) {
        super((0, Ue.E)(ee, Qe), {
          cause: Qe
        }), this.name = "BloxdAnimWasmError", this.stage = ee
      }
    }
    let We = null,
      Ce = null;

    function ye() {
      if (Ce) throw Ce
    }
    async function Ie(ee, Qe, Me) {
      ye();
      const ae = await (We ??= (async () => {
        let ee;
        try {
          ee = await (0, Ue.F)(new je.U(je(46291)), (0, qe.e)("bloxd_wasm_anim", "optional"))
        } catch (Qe) {
          throw new Je((0, Ue.I)(Qe), Qe)
        }
        try {
          await Te({
            module_or_path: ee
          })
        } catch (Qe) {
          throw new Je("instantiate", Qe)
        }
        return le
      })(), We.catch((() => {
        We = null
      })), We);
      ye();
      try {
        return ae.ere(Object.entries(ee).flat(), [...Qe.mobTypes], [...Qe.vehicleTypes], [...Qe.mobAiStates], [...Qe.playerPoses], "builtIns" in Me ? Me.builtIns : void 0)
      } catch (Re) {
        const ee = new Je("call", Re);
        throw Re instanceof WebAssembly.RuntimeError && (Ce = ee), ee
      }
    }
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);