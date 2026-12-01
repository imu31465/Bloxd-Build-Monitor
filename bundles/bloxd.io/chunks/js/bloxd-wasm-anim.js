export const id = 5;
export const ids = [5];
export const modules = {
  44665: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bloxd_wasm_anim_bg.44bdb7a8e9e00195f245.wasm"
  },
  44659: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      BloxdAnimWasmError: () => Ge,
      compileAnimationPackInWasm: () => Ce
    });
    var Be = {};

    function fe(ee, Me, Pe, Be, fe, Ee) {
      const Ne = ue(ee, Ae.mrvZ),
        Qe = ae,
        Fe = ue(Me, Ae.mrvZ),
        ge = ae,
        Ue = ue(Pe, Ae.mrvZ),
        Ke = ae,
        ke = ue(Be, Ae.mrvZ),
        de = ae,
        me = ue(fe, Ae.mrvZ),
        Oe = ae;
      var Ze = Re(Ee) ? 0 : function(ee, Me) {
          const Pe = Me(1 * ee.length, 1) >>> 0;
          return ie().set(ee, Pe / 1), ae = ee.length, Pe
        }(Ee, Ae.mrvZ),
        re = ae;
      const Ie = Ae.ADf2(Ne, Qe, Fe, ge, Ue, Ke, ke, de, me, Oe, Ze, re);
      if (Ie[3]) throw Se(Ie[2]);
      var De, be, ve = (De = Ie[0], be = Ie[1], De >>>= 0, ie().subarray(De / 1, De / 1 + be)).slice();
      return Ae.rZR4(Ie[0], 1 * Ie[1], 1), ve
    }

    function Ee(ee, Me) {
      const Pe = Ze(ee, Ae.mrvZ, Ae.MpZ1),
        Be = ae,
        fe = Ae.RKeK(Pe, Be, Me);
      if (fe[1]) throw Se(fe[0])
    }

    function Ne() {
      Ae.Qxd0()
    }

    function Qe() {
      return {
        __proto__: null,
        xTI9: {
          __proto__: null,
          fMHR: function(ee, Me) {
            return Fe(Error(Ke(ee, Me)))
          },
          YCJO: function(ee, Me) {
            const Pe = de(Me),
              Be = "string" === typeof Pe ? Pe : void 0;
            var fe = Re(Be) ? 0 : Ze(Be, Ae.mrvZ, Ae.MpZ1),
              Ee = ae;
            Ue().setInt32(ee + 4, Ee, !0), Ue().setInt32(ee + 0, fe, !0)
          },
          ATth: function(ee, Me) {
            throw new Error(Ke(ee, Me))
          },
          KJ8y: function(ee, Me) {
            console.error(Ke(ee, Me))
          },
          Kkgp: function(ee) {
            Se(ee)
          }
        }
      }
    }

    function Fe(ee) {
      Oe === me.length && me.push(me.length + 1);
      const Me = Oe;
      return Oe = me[Me], me[Me] = ee, Me
    }
    Pe.r(Be), Pe.d(Be, {
      WQe: () => fe,
      OF: () => Ee,
      default: () => Je,
      initSync: () => we,
      eg: () => Ne
    });
    let ge = null;

    function Ue() {
      return null !== ge && ge.buffer === Ae.memory.buffer || (ge = new DataView(Ae.memory.buffer)), ge
    }

    function Ke(ee, Me) {
      return function(ee, Me) {
        De += Me, De >= Ie && (re = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), re.decode(), De = Me);
        return re.decode(ie().subarray(ee, ee + Me))
      }(ee >>> 0, Me)
    }
    let ke = null;

    function ie() {
      return null !== ke && 0 !== ke.byteLength || (ke = new Uint8Array(Ae.memory.buffer)), ke
    }

    function de(ee) {
      return me[ee]
    }
    let me = new Array(1024).fill(void 0);
    me.push(void 0, null, !0, !1);
    let Oe = me.length;

    function Re(ee) {
      return void 0 === ee || null === ee
    }

    function ue(ee, Me) {
      const Pe = Me(4 * ee.length, 4) >>> 0,
        Be = Ue();
      for (let fe = 0; fe < ee.length; fe++) Be.setUint32(Pe + 4 * fe, Fe(ee[fe]), !0);
      return ae = ee.length, Pe
    }

    function Ze(ee, Me, Pe) {
      if (void 0 === Pe) {
        const Pe = be.encode(ee),
          Be = Me(Pe.length, 1) >>> 0;
        return ie().subarray(Be, Be + Pe.length).set(Pe), ae = Pe.length, Be
      }
      let Be = ee.length,
        fe = Me(Be, 1) >>> 0;
      const Ee = ie();
      let Ne = 0;
      for (; Ne < Be; Ne++) {
        const Me = ee.charCodeAt(Ne);
        if (Me > 127) break;
        Ee[fe + Ne] = Me
      }
      if (Ne !== Be) {
        0 !== Ne && (ee = ee.slice(Ne)), fe = Pe(fe, Be, Be = Ne + 3 * ee.length, 1) >>> 0;
        const Me = ie().subarray(fe + Ne, fe + Be);
        Ne += be.encodeInto(ee, Me).written, fe = Pe(fe, Be, Ne, 1) >>> 0
      }
      return ae = Ne, fe
    }

    function Se(ee) {
      const Me = de(ee);
      return function(ee) {
        ee < 1028 || (me[ee] = Oe, Oe = ee)
      }(ee), Me
    }
    let re = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    re.decode();
    const Ie = 2146435072;
    let De = 0;
    const be = new TextEncoder;
    "encodeInto" in be || (be.encodeInto = function(ee, Me) {
      const Pe = be.encode(ee);
      return Me.set(Pe), {
        read: ee.length,
        written: Pe.length
      }
    });
    let ve, ne, Ae, ae = 0;

    function oe(ee, Me) {
      return ne = ee, Ae = ee.exports, ve = Me, ge = null, ke = null, Ae.rZi1(), Ae
    }

    function we(ee) {
      if (void 0 !== Ae) return Ae;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Me = Qe();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return oe(new WebAssembly.Instance(ee, Me), ee)
    }
    async function Je(ee) {
      if (void 0 !== Ae) return Ae;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Me = Qe();
      ("string" === typeof ee || "function" === typeof Request && ee instanceof Request || "function" === typeof URL && ee instanceof URL) && (ee = fetch(ee));
      const {
        instance: Pe,
        module: Be
      } = await async function(ee, Me) {
        if ("function" === typeof Response && ee instanceof Response) {
          if (!ee.ok) throw new Error(`failed to fetch Wasm: ${ee.status} ${ee.statusText} fetching '${ee.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ee, Me)
          } catch (Pe) {
            if (! function(ee) {
                switch (ee) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ee.type) || "application/wasm" === ee.headers.get("Content-Type")) throw Pe;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Pe)
          }
          const Be = await ee.arrayBuffer();
          return await WebAssembly.instantiate(Be, Me)
        } {
          const Pe = await WebAssembly.instantiate(ee, Me);
          return Pe instanceof WebAssembly.Instance ? {
            instance: Pe,
            module: ee
          } : Pe
        }
      }(await ee, Me);
      return oe(Pe, Be)
    }
    var Xe = Pe(2614),
      le = Pe(7834);
    class Ge extends Error {
      stage;
      constructor(ee, Me) {
        super((0, Xe.A)(ee, Me), {
          cause: Me
        }), this.name = "BloxdAnimWasmError", this.stage = ee
      }
    }
    let Ve = null,
      ye = null;

    function Le() {
      if (ye) throw ye
    }
    async function Ce(ee, Me, fe) {
      Le();
      const Ee = await (Ve ??= (async () => {
        let ee;
        try {
          ee = await (0, Xe.B)(new Pe.U(Pe(44665)), (0, le.d)("bloxd_wasm_anim"))
        } catch (Me) {
          throw new Ge((0, Xe.F)(Me), Me)
        }
        try {
          await Je({
            module_or_path: ee
          })
        } catch (Me) {
          throw new Ge("instantiate", Me)
        }
        return Be
      })(), Ve.catch((() => {
        Ve = null
      })), Ve);
      Le();
      try {
        return Ee.WQe(Object.entries(ee).flat(), [...Me.mobTypes], [...Me.vehicleTypes], [...Me.mobAiStates], [...Me.playerPoses], "builtIns" in fe ? fe.builtIns : void 0)
      } catch (Ne) {
        const ee = new Ge("call", Ne);
        throw Ne instanceof WebAssembly.RuntimeError && (ye = ee), ee
      }
    }
  },
  7834: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(2614);
    const fe = {
      bloxd_wasm: () => "e36da4f347a4cdf15e1c486f9ab0b0ebadf2927405c9dded92b4907ccba3e6a6",
      bloxd_wasm_client: () => "38434259442abca1856e54e5ba703850af961fcbea79500ff1d27fdf980e0733",
      bloxd_wasm_workers: () => "de385409e7598c5b6e2b039afbd364b7f8e2a149b61c141d11e276e239f85976",
      bloxd_wasm_models: () => "d7a51568624918c7303e2cef9c6734251ab4d31a7b3255c2b2fb8dbfa0d2bb03",
      bloxd_wasm_webgpu: () => "297feab5cf8db4f469011614aa036d4d5a7823158900c7b990164a05aa253612",
      bloxd_wasm_webgl: () => "52c5ed60f69b07db1c62ee7762d9ac14af44ab14e0d32e4a9460a0b16fe442ef",
      bloxd_wasm_webgl1: () => "468befb9d242d35a15925884691028de10a920425dad4afdacc73bcb07360d51",
      bloxd_wasm_replay: () => "a9110246bbf3dae3f8a806ddb80a9b9844f794ffcb077f909dee7505c31638d6",
      bloxd_wasm_recorder: () => "43be0e1863799411ced9ca50fb70bdfa3f7583fd2e4700f1efb62ff9c30eb0a5",
      bloxd_wasm_anim: () => "5ec6de570a98327b0f188a447024a3157e6e530bfc1c5f37edc9ccd653162340",
      bloxd_wasm_textures: () => "65080962da6fb7f0d06b27831cebab72658ef72ef25ad40a603eac704691dd6b",
      bloxd_wasm_shader_pack: () => "4ef604d31c8c09b5410d3a27413b8987dd99bf5901b02333ecd90b6120e49adb"
    };
    var Ee = Pe(5785);

    function Ne(ee) {
      const Me = Object.prototype.hasOwnProperty.call(fe, ee) ? fe[ee]() : void 0;
      if (void 0 !== Me) return {
        sha256: Me,
        onMismatch: Ee.A
      };
      throw new Be.h(`${ee} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);