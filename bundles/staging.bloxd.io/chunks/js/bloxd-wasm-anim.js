export const id = 5;
export const ids = [5];
export const modules = {
  45158: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/bloxd_wasm_anim_bg.1e690163b3e8329b9af4.wasm"
  },
  45156: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      BloxdAnimWasmError: () => lO,
      compileAnimationPackInWasm: () => xO
    });
    var kO = {};

    function LO(OO, yO, EO, kO, LO, zO) {
      const nO = UO(OO, JO.BWPd),
        dO = pO,
        BO = UO(yO, JO.BWPd),
        HO = pO,
        QO = UO(EO, JO.BWPd),
        hO = pO,
        VO = UO(kO, JO.BWPd),
        gO = pO,
        wO = UO(LO, JO.BWPd),
        bO = pO;
      var RO = DO(zO) ? 0 : function(OO, yO) {
          const EO = yO(1 * OO.length, 1) >>> 0;
          return tO().set(OO, EO / 1), pO = OO.length, EO
        }(zO, JO.BWPd),
        cO = pO;
      const FO = JO.i6Ei(nO, dO, BO, HO, QO, hO, VO, gO, wO, bO, RO, cO);
      if (FO[3]) throw KO(FO[2]);
      var fO, GO, ZO = (fO = FO[0], GO = FO[1], fO >>>= 0, tO().subarray(fO / 1, fO / 1 + GO)).slice();
      return JO.EehB(FO[0], 1 * FO[1], 1), ZO
    }

    function zO(OO, yO) {
      const EO = RO(OO, JO.BWPd, JO.dZ2a),
        kO = pO,
        LO = JO.kYi9(EO, kO, yO);
      if (LO[1]) throw KO(LO[0])
    }

    function nO() {
      JO.Dbe4()
    }

    function dO() {
      return {
        __proto__: null,
        ippQ: {
          __proto__: null,
          NALl: function(OO, yO) {
            return BO(Error(hO(OO, yO)))
          },
          XqL4: function(OO, yO) {
            const EO = gO(yO),
              kO = "string" === typeof EO ? EO : void 0;
            var LO = DO(kO) ? 0 : RO(kO, JO.BWPd, JO.dZ2a),
              zO = pO;
            QO().setInt32(OO + 4, zO, !0), QO().setInt32(OO + 0, LO, !0)
          },
          pHHb: function(OO, yO) {
            throw new Error(hO(OO, yO))
          },
          WknW: function(OO, yO) {
            console.error(hO(OO, yO))
          },
          OE7T: function(OO) {
            KO(OO)
          }
        }
      }
    }

    function BO(OO) {
      bO === wO.length && wO.push(wO.length + 1);
      const yO = bO;
      return bO = wO[yO], wO[yO] = OO, yO
    }
    EO.r(kO), EO.d(kO, {
      PyO: () => LO,
      BE: () => zO,
      default: () => sO,
      initSync: () => jO,
      HE: () => nO
    });
    let HO = null;

    function QO() {
      return null !== HO && HO.buffer === JO.memory.buffer || (HO = new DataView(JO.memory.buffer)), HO
    }

    function hO(OO, yO) {
      return function(OO, yO) {
        fO += yO, fO >= FO && (cO = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), cO.decode(), fO = yO);
        return cO.decode(tO().subarray(OO, OO + yO))
      }(OO >>> 0, yO)
    }
    let VO = null;

    function tO() {
      return null !== VO && 0 !== VO.byteLength || (VO = new Uint8Array(JO.memory.buffer)), VO
    }

    function gO(OO) {
      return wO[OO]
    }
    let wO = new Array(1024).fill(void 0);
    wO.push(void 0, null, !0, !1);
    let bO = wO.length;

    function DO(OO) {
      return void 0 === OO || null === OO
    }

    function UO(OO, yO) {
      const EO = yO(4 * OO.length, 4) >>> 0,
        kO = QO();
      for (let LO = 0; LO < OO.length; LO++) kO.setUint32(EO + 4 * LO, BO(OO[LO]), !0);
      return pO = OO.length, EO
    }

    function RO(OO, yO, EO) {
      if (void 0 === EO) {
        const EO = GO.encode(OO),
          kO = yO(EO.length, 1) >>> 0;
        return tO().subarray(kO, kO + EO.length).set(EO), pO = EO.length, kO
      }
      let kO = OO.length,
        LO = yO(kO, 1) >>> 0;
      const zO = tO();
      let nO = 0;
      for (; nO < kO; nO++) {
        const yO = OO.charCodeAt(nO);
        if (yO > 127) break;
        zO[LO + nO] = yO
      }
      if (nO !== kO) {
        0 !== nO && (OO = OO.slice(nO)), LO = EO(LO, kO, kO = nO + 3 * OO.length, 1) >>> 0;
        const yO = tO().subarray(LO + nO, LO + kO);
        nO += GO.encodeInto(OO, yO).written, LO = EO(LO, kO, nO, 1) >>> 0
      }
      return pO = nO, LO
    }

    function KO(OO) {
      const yO = gO(OO);
      return function(OO) {
        OO < 1028 || (wO[OO] = bO, bO = OO)
      }(OO), yO
    }
    let cO = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    cO.decode();
    const FO = 2146435072;
    let fO = 0;
    const GO = new TextEncoder;
    "encodeInto" in GO || (GO.encodeInto = function(OO, yO) {
      const EO = GO.encode(OO);
      return yO.set(EO), {
        read: OO.length,
        written: EO.length
      }
    });
    let ZO, vO, JO, pO = 0;

    function mO(OO, yO) {
      return vO = OO, JO = OO.exports, ZO = yO, HO = null, VO = null, JO.MLEY(), JO
    }

    function jO(OO) {
      if (void 0 !== JO) return JO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module: OO
      } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const yO = dO();
      OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
      return mO(new WebAssembly.Instance(OO, yO), OO)
    }
    async function sO(OO) {
      if (void 0 !== JO) return JO;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module_or_path: OO
      } = OO) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const yO = dO();
      ("string" === typeof OO || "function" === typeof Request && OO instanceof Request || "function" === typeof URL && OO instanceof URL) && (OO = fetch(OO));
      const {
        instance: EO,
        module: kO
      } = await async function(OO, yO) {
        if ("function" === typeof Response && OO instanceof Response) {
          if (!OO.ok) throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching '${OO.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(OO, yO)
          } catch (EO) {
            if (! function(OO) {
                switch (OO) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(OO.type) || "application/wasm" === OO.headers.get("Content-Type")) throw EO;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", EO)
          }
          const kO = await OO.arrayBuffer();
          return await WebAssembly.instantiate(kO, yO)
        } {
          const EO = await WebAssembly.instantiate(OO, yO);
          return EO instanceof WebAssembly.Instance ? {
            instance: EO,
            module: OO
          } : EO
        }
      }(await OO, yO);
      return mO(EO, kO)
    }
    var oO = EO(3174),
      iO = EO(9171);
    class lO extends Error {
      stage;
      constructor(OO, yO) {
        super((0, oO.w)(OO, yO), {
          cause: yO
        }), this.name = "BloxdAnimWasmError", this.stage = OO
      }
    }
    let TO = null,
      uO = null;

    function qO() {
      if (uO) throw uO
    }
    async function xO(OO, yO, LO) {
      qO();
      const zO = await (TO ??= (async () => {
        let OO;
        try {
          OO = await (0, oO.x)(new EO.U(EO(45158)), (0, iO.e)("bloxd_wasm_anim", "optional"))
        } catch (yO) {
          throw new lO((0, oO.B)(yO), yO)
        }
        try {
          await sO({
            module_or_path: OO
          })
        } catch (yO) {
          throw new lO("instantiate", yO)
        }
        return kO
      })(), TO.catch((() => {
        TO = null
      })), TO);
      qO();
      try {
        return zO.PyO(Object.entries(OO).flat(), [...yO.mobTypes], [...yO.vehicleTypes], [...yO.mobAiStates], [...yO.playerPoses], "builtIns" in LO ? LO.builtIns : void 0)
      } catch (nO) {
        const OO = new lO("call", nO);
        throw nO instanceof WebAssembly.RuntimeError && (uO = OO), OO
      }
    }
  },
  9171: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(3174);
    const LO = {
      bloxd_wasm: () => "0becbf2fcab4ae63aa95d6d1122e0ddde2d2ba09f9cb84769171a6ef53ebdb5c",
      bloxd_wasm_client: () => "afbca679ee0214b0077dbcc6278411a149f6b40ee1b08dee53938468278cec54",
      bloxd_wasm_workers: () => "78e1798ff8cad3c813c01d2e763ae3692b37819667193fb6e257a27f1089b18c",
      bloxd_wasm_models: () => "670b7b6356431cb55a7a2899bff1dd38d2bf2fd1528b40a6fc115b547c907756",
      bloxd_wasm_webgpu: () => "d9b6d09288632d08d3b9a56c6f72ab04f17a564ae7b5729b39d5e6c57f0f59e3",
      bloxd_wasm_webgl: () => "ffc161399f28fdafd5943f28d1ee9a378a96906ec3db9b2b4fcff1401e7e3aae",
      bloxd_wasm_webgl1: () => "82a12ac5223486bc910e2764ade1716a96fc6a7e420df92058afd5346c2fcadf",
      bloxd_wasm_replay: () => "ec8463b448f1dfc6d202335a885c8a49858a1e449d28f65607741b5027920591",
      bloxd_wasm_recorder: () => "cc263febe8934e870025af424f4636ca3b97b51a78e5ff0a4d722aaf7db3efeb",
      bloxd_wasm_anim: () => "effcbe7a2d441157c9ad69a25bda4362ce049c6058e53a88af1406e1ec266d2e",
      bloxd_wasm_textures: () => "88cf31f4fa68d99e014fa5879a4910116feb71b2cac9ecce4a7249a1205a613a",
      bloxd_wasm_shader_pack: () => "893ed599ab4147cad29fbee47cf87a35de0b80b85876ee423d110f6fbdefc785"
    };
    var zO = EO(7087);

    function nO(OO, yO) {
      const EO = Object.prototype.hasOwnProperty.call(LO, OO) ? LO[OO]() : void 0;
      if (void 0 !== EO) return {
        sha256: EO,
        onMismatch: () => {
          (0, zO.n)(OO, yO)
        },
        onReloaded: () => {
          (0, zO.n)(OO, "reload")
        }
      };
      throw new kO.k(`${OO} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);