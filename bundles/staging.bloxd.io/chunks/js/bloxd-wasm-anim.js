export const id = 5;
export const ids = [5];
export const modules = {
  46229: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/bloxd_wasm_anim_bg.7b81a89d07c9569c66e9.wasm"
  },
  46227: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      BloxdAnimWasmError: () => ne,
      compileAnimationPackInWasm: () => Te
    });
    var Me = {};

    function qe(ee, Pe, Ne, Me, qe, ye) {
      const Ye = Xe(ee, We.XOd9),
        te = ke,
        le = Xe(Pe, We.XOd9),
        se = ke,
        Qe = Xe(Ne, We.XOd9),
        xe = ke,
        Re = Xe(Me, We.XOd9),
        me = ke,
        he = Xe(qe, We.XOd9),
        ue = ke;
      var de = He(ye) ? 0 : function(ee, Pe) {
          const Ne = Pe(1 * ee.length, 1) >>> 0;
          return Le().set(ee, Ne / 1), ke = ee.length, Ne
        }(ye, We.XOd9),
        Fe = ke;
      const Se = We.XAqQ(Ye, te, le, se, Qe, xe, Re, me, he, ue, de, Fe);
      if (Se[3]) throw Ve(Se[2]);
      var Ze, je, Ke = (Ze = Se[0], je = Se[1], Ze >>>= 0, Le().subarray(Ze / 1, Ze / 1 + je)).slice();
      return We.st8M(Se[0], 1 * Se[1], 1), Ke
    }

    function ye(ee, Pe) {
      const Ne = de(ee, We.XOd9, We.iYjN),
        Me = ke,
        qe = We.qK4a(Ne, Me, Pe);
      if (qe[1]) throw Ve(qe[0])
    }

    function Ye() {
      We.ArMJ()
    }

    function te() {
      return {
        __proto__: null,
        AxXy: {
          __proto__: null,
          yRYw: function(ee, Pe) {
            return le(Error(xe(ee, Pe)))
          },
          VoFV: function(ee, Pe) {
            const Ne = me(Pe),
              Me = "string" === typeof Ne ? Ne : void 0;
            var qe = He(Me) ? 0 : de(Me, We.XOd9, We.iYjN),
              ye = ke;
            Qe().setInt32(ee + 4, ye, !0), Qe().setInt32(ee + 0, qe, !0)
          },
          fSpw: function(ee, Pe) {
            throw new Error(xe(ee, Pe))
          },
          dIR7: function(ee, Pe) {
            console.error(xe(ee, Pe))
          },
          UtXi: function(ee) {
            Ve(ee)
          }
        }
      }
    }

    function le(ee) {
      ue === he.length && he.push(he.length + 1);
      const Pe = ue;
      return ue = he[Pe], he[Pe] = ee, Pe
    }
    Ne.r(Me), Ne.d(Me, {
      IPe: () => qe,
      me: () => ye,
      default: () => ve,
      initSync: () => Je,
      We: () => Ye
    });
    let se = null;

    function Qe() {
      return null !== se && se.buffer === We.memory.buffer || (se = new DataView(We.memory.buffer)), se
    }

    function xe(ee, Pe) {
      return function(ee, Pe) {
        Ze += Pe, Ze >= Se && (Fe = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Fe.decode(), Ze = Pe);
        return Fe.decode(Le().subarray(ee, ee + Pe))
      }(ee >>> 0, Pe)
    }
    let Re = null;

    function Le() {
      return null !== Re && 0 !== Re.byteLength || (Re = new Uint8Array(We.memory.buffer)), Re
    }

    function me(ee) {
      return he[ee]
    }
    let he = new Array(1024).fill(void 0);
    he.push(void 0, null, !0, !1);
    let ue = he.length;

    function He(ee) {
      return void 0 === ee || null === ee
    }

    function Xe(ee, Pe) {
      const Ne = Pe(4 * ee.length, 4) >>> 0,
        Me = Qe();
      for (let qe = 0; qe < ee.length; qe++) Me.setUint32(Ne + 4 * qe, le(ee[qe]), !0);
      return ke = ee.length, Ne
    }

    function de(ee, Pe, Ne) {
      if (void 0 === Ne) {
        const Ne = je.encode(ee),
          Me = Pe(Ne.length, 1) >>> 0;
        return Le().subarray(Me, Me + Ne.length).set(Ne), ke = Ne.length, Me
      }
      let Me = ee.length,
        qe = Pe(Me, 1) >>> 0;
      const ye = Le();
      let Ye = 0;
      for (; Ye < Me; Ye++) {
        const Pe = ee.charCodeAt(Ye);
        if (Pe > 127) break;
        ye[qe + Ye] = Pe
      }
      if (Ye !== Me) {
        0 !== Ye && (ee = ee.slice(Ye)), qe = Ne(qe, Me, Me = Ye + 3 * ee.length, 1) >>> 0;
        const Pe = Le().subarray(qe + Ye, qe + Me);
        Ye += je.encodeInto(ee, Pe).written, qe = Ne(qe, Me, Ye, 1) >>> 0
      }
      return ke = Ye, qe
    }

    function Ve(ee) {
      const Pe = me(ee);
      return function(ee) {
        ee < 1028 || (he[ee] = ue, ue = ee)
      }(ee), Pe
    }
    let Fe = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Fe.decode();
    const Se = 2146435072;
    let Ze = 0;
    const je = new TextEncoder;
    "encodeInto" in je || (je.encodeInto = function(ee, Pe) {
      const Ne = je.encode(ee);
      return Pe.set(Ne), {
        read: ee.length,
        written: Ne.length
      }
    });
    let Ke, ze, We, ke = 0;

    function De(ee, Pe) {
      return ze = ee, We = ee.exports, Ke = Pe, se = null, Re = null, We.OmYl(), We
    }

    function Je(ee) {
      if (void 0 !== We) return We;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Pe = te();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return De(new WebAssembly.Instance(ee, Pe), ee)
    }
    async function ve(ee) {
      if (void 0 !== We) return We;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Pe = te();
      ("string" === typeof ee || "function" === typeof Request && ee instanceof Request || "function" === typeof URL && ee instanceof URL) && (ee = fetch(ee));
      const {
        instance: Ne,
        module: Me
      } = await async function(ee, Pe) {
        if ("function" === typeof Response && ee instanceof Response) {
          if (!ee.ok) throw new Error(`failed to fetch Wasm: ${ee.status} ${ee.statusText} fetching '${ee.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ee, Pe)
          } catch (Ne) {
            if (! function(ee) {
                switch (ee) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ee.type) || "application/wasm" === ee.headers.get("Content-Type")) throw Ne;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Ne)
          }
          const Me = await ee.arrayBuffer();
          return await WebAssembly.instantiate(Me, Pe)
        } {
          const Ne = await WebAssembly.instantiate(ee, Pe);
          return Ne instanceof WebAssembly.Instance ? {
            instance: Ne,
            module: ee
          } : Ne
        }
      }(await ee, Pe);
      return De(Ne, Me)
    }
    var pe = Ne(3402),
      Ae = Ne(10224);
    class ne extends Error {
      stage;
      constructor(ee, Pe) {
        super((0, pe.r)(ee, Pe), {
          cause: Pe
        }), this.name = "BloxdAnimWasmError", this.stage = ee
      }
    }
    let Ue = null,
      we = null;

    function Ee() {
      if (we) throw we
    }
    async function Te(ee, Pe, qe) {
      Ee();
      const ye = await (Ue ??= (async () => {
        let ee;
        try {
          ee = await (0, pe.v)(new Ne.U(Ne(46229)), (0, Ae.e)("bloxd_wasm_anim", "optional"))
        } catch (Pe) {
          throw new ne((0, pe.A)(Pe), Pe)
        }
        try {
          await ve({
            module_or_path: ee
          })
        } catch (Pe) {
          throw new ne("instantiate", Pe)
        }
        return Me
      })(), Ue.catch((() => {
        Ue = null
      })), Ue);
      Ee();
      try {
        return ye.IPe(Object.entries(ee).flat(), [...Pe.mobTypes], [...Pe.vehicleTypes], [...Pe.mobAiStates], [...Pe.playerPoses], "builtIns" in qe ? qe.builtIns : void 0)
      } catch (Ye) {
        const ee = new ne("call", Ye);
        throw Ye instanceof WebAssembly.RuntimeError && (we = ee), ee
      }
    }
  },
  10224: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(3402);
    const qe = {
      bloxd_wasm: () => "c29cda870fbf8c68c4256b5ea72c13b2b67e5c4b2c167cb6036a7d371e065595",
      bloxd_wasm_client: () => "e316433488805d2c497b619a72c7156abb244aa0cbda935575250f61e6eaa7a0",
      bloxd_wasm_workers: () => "75ca46cf634e7522200aaee11e0b239c751595852561419e0b5d56ef324ede15",
      bloxd_wasm_models: () => "582077d26572e56e7d3c9e2508b97855fc7be2d66b4c521816999b25488b41f6",
      bloxd_wasm_webgpu: () => "57b2d91ff87d1aff48dc696717bdcd8d7b7ccb35eb8152b2dde6821631eb8485",
      bloxd_wasm_webgl: () => "8fe1c74ae90d84f7e5375da766bd11e224e46319ae201902e24cfd85479b9654",
      bloxd_wasm_webgl1: () => "912866e0401b143afb6a5802dd7ca9929468b4b5719dc50ee5dfea682124d788",
      bloxd_wasm_replay: () => "55ea8e13478fe8dc94e9e6b85ec53a948345dbe69be24487aad2d226e2922c34",
      bloxd_wasm_recorder: () => "cdc35545851eb7158cd0db0608dd14827d974fac57bfd0ad96ea36b6da1285d3",
      bloxd_wasm_anim: () => "28862d2ce78c0e16fd17d8ffad415700c021be7f74cdf5781334f547f3d9dd28",
      bloxd_wasm_textures: () => "d457f62bb4b60a6db8d02b7fe0bdfaf67d1383190520ce5b200519f9c93caec7",
      bloxd_wasm_shader_pack: () => "2a1dce98d16f0b33e67c473e7d2d51459807c035552048d268c09d8e34da63b2"
    };
    var ye = Ne(7653);

    function Ye(ee, Pe) {
      const Ne = Object.prototype.hasOwnProperty.call(qe, ee) ? qe[ee]() : void 0;
      if (void 0 !== Ne) return {
        sha256: Ne,
        onMismatch: () => {
          (0, ye.n)(ee, Pe)
        },
        onReloaded: () => {
          (0, ye.n)(ee, "reload")
        }
      };
      throw new Me.e(`${ee} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);