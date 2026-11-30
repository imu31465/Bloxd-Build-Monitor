export const id = 5;
export const ids = [5];
export const modules = {
  44251: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bloxd_wasm_anim_bg.a22bd10c15fc5e11f1d8.wasm"
  },
  44247: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      BloxdAnimWasmError: () => IC,
      compileAnimationPackInWasm: () => FC
    });
    var oC = {};

    function aC(CC, DC, lC, oC, aC, PC) {
      const AC = XC(CC, BC.gYqe),
        KC = sC,
        LC = XC(DC, BC.gYqe),
        vC = sC,
        bC = XC(lC, BC.gYqe),
        cC = sC,
        hC = XC(oC, BC.gYqe),
        QC = sC,
        rC = XC(aC, BC.gYqe),
        yC = sC;
      var RC = iC(PC) ? 0 : function(CC, DC) {
          const lC = DC(1 * CC.length, 1) >>> 0;
          return kC().set(CC, lC / 1), sC = CC.length, lC
        }(PC, BC.gYqe),
        xC = sC;
      const nC = BC.MOoO(AC, KC, LC, vC, bC, cC, hC, QC, rC, yC, RC, xC);
      if (nC[3]) throw EC(nC[2]);
      var wC, uC, jC = (wC = nC[0], uC = nC[1], wC >>>= 0, kC().subarray(wC / 1, wC / 1 + uC)).slice();
      return BC.nPHD(nC[0], 1 * nC[1], 1), jC
    }

    function PC(CC, DC) {
      const lC = RC(CC, BC.gYqe, BC.N8T9),
        oC = sC,
        aC = BC.c1LO(lC, oC, DC);
      if (aC[1]) throw EC(aC[0])
    }

    function AC() {
      BC.FAaV()
    }

    function KC() {
      return {
        __proto__: null,
        kNdt: {
          __proto__: null,
          q0H8: function(CC, DC) {
            return LC(Error(cC(CC, DC)))
          },
          GY4y: function(CC, DC) {
            const lC = QC(DC),
              oC = "string" === typeof lC ? lC : void 0;
            var aC = iC(oC) ? 0 : RC(oC, BC.gYqe, BC.N8T9),
              PC = sC;
            bC().setInt32(CC + 4, PC, !0), bC().setInt32(CC + 0, aC, !0)
          },
          R6ge: function(CC, DC) {
            throw new Error(cC(CC, DC))
          },
          pMDc: function(CC, DC) {
            console.error(cC(CC, DC))
          },
          JW0v: function(CC) {
            EC(CC)
          }
        }
      }
    }

    function LC(CC) {
      yC === rC.length && rC.push(rC.length + 1);
      const DC = yC;
      return yC = rC[DC], rC[DC] = CC, DC
    }
    lC.r(oC), lC.d(oC, {
      lKC: () => aC,
      SL: () => PC,
      default: () => TC,
      initSync: () => UC,
      ac: () => AC
    });
    let vC = null;

    function bC() {
      return null !== vC && vC.buffer === BC.memory.buffer || (vC = new DataView(BC.memory.buffer)), vC
    }

    function cC(CC, DC) {
      return function(CC, DC) {
        wC += DC, wC >= nC && (xC = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), xC.decode(), wC = DC);
        return xC.decode(kC().subarray(CC, CC + DC))
      }(CC >>> 0, DC)
    }
    let hC = null;

    function kC() {
      return null !== hC && 0 !== hC.byteLength || (hC = new Uint8Array(BC.memory.buffer)), hC
    }

    function QC(CC) {
      return rC[CC]
    }
    let rC = new Array(1024).fill(void 0);
    rC.push(void 0, null, !0, !1);
    let yC = rC.length;

    function iC(CC) {
      return void 0 === CC || null === CC
    }

    function XC(CC, DC) {
      const lC = DC(4 * CC.length, 4) >>> 0,
        oC = bC();
      for (let aC = 0; aC < CC.length; aC++) oC.setUint32(lC + 4 * aC, LC(CC[aC]), !0);
      return sC = CC.length, lC
    }

    function RC(CC, DC, lC) {
      if (void 0 === lC) {
        const lC = uC.encode(CC),
          oC = DC(lC.length, 1) >>> 0;
        return kC().subarray(oC, oC + lC.length).set(lC), sC = lC.length, oC
      }
      let oC = CC.length,
        aC = DC(oC, 1) >>> 0;
      const PC = kC();
      let AC = 0;
      for (; AC < oC; AC++) {
        const DC = CC.charCodeAt(AC);
        if (DC > 127) break;
        PC[aC + AC] = DC
      }
      if (AC !== oC) {
        0 !== AC && (CC = CC.slice(AC)), aC = lC(aC, oC, oC = AC + 3 * CC.length, 1) >>> 0;
        const DC = kC().subarray(aC + AC, aC + oC);
        AC += uC.encodeInto(CC, DC).written, aC = lC(aC, oC, AC, 1) >>> 0
      }
      return sC = AC, aC
    }

    function EC(CC) {
      const DC = QC(CC);
      return function(CC) {
        CC < 1028 || (rC[CC] = yC, yC = CC)
      }(CC), DC
    }
    let xC = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    xC.decode();
    const nC = 2146435072;
    let wC = 0;
    const uC = new TextEncoder;
    "encodeInto" in uC || (uC.encodeInto = function(CC, DC) {
      const lC = uC.encode(CC);
      return DC.set(lC), {
        read: CC.length,
        written: lC.length
      }
    });
    let jC, SC, BC, sC = 0;

    function ZC(CC, DC) {
      return SC = CC, BC = CC.exports, jC = DC, vC = null, hC = null, BC.xglN(), BC
    }

    function UC(CC) {
      if (void 0 !== BC) return BC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module: CC
      } = CC) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const DC = KC();
      CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
      return ZC(new WebAssembly.Instance(CC, DC), CC)
    }
    async function TC(CC) {
      if (void 0 !== BC) return BC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module_or_path: CC
      } = CC) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const DC = KC();
      ("string" === typeof CC || "function" === typeof Request && CC instanceof Request || "function" === typeof URL && CC instanceof URL) && (CC = fetch(CC));
      const {
        instance: lC,
        module: oC
      } = await async function(CC, DC) {
        if ("function" === typeof Response && CC instanceof Response) {
          if (!CC.ok) throw new Error(`failed to fetch Wasm: ${CC.status} ${CC.statusText} fetching '${CC.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(CC, DC)
          } catch (lC) {
            if (! function(CC) {
                switch (CC) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(CC.type) || "application/wasm" === CC.headers.get("Content-Type")) throw lC;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", lC)
          }
          const oC = await CC.arrayBuffer();
          return await WebAssembly.instantiate(oC, DC)
        } {
          const lC = await WebAssembly.instantiate(CC, DC);
          return lC instanceof WebAssembly.Instance ? {
            instance: lC,
            module: CC
          } : lC
        }
      }(await CC, DC);
      return ZC(lC, oC)
    }
    var dC = lC(2571),
      MC = lC(7854);
    class IC extends Error {
      stage;
      constructor(CC, DC) {
        super((0, dC.K)(CC, DC), {
          cause: DC
        }), this.name = "BloxdAnimWasmError", this.stage = CC
      }
    }
    let eC = null,
      qC = null;

    function tC() {
      if (qC) throw qC
    }
    async function FC(CC, DC, aC) {
      tC();
      const PC = await (eC ??= (async () => {
        let CC;
        try {
          CC = await (0, dC.O)(new lC.U(lC(44251)), (0, MC.c)("bloxd_wasm_anim"))
        } catch (DC) {
          throw new IC((0, dC.U)(DC), DC)
        }
        try {
          await TC({
            module_or_path: CC
          })
        } catch (DC) {
          throw new IC("instantiate", DC)
        }
        return oC
      })(), eC.catch((() => {
        eC = null
      })), eC);
      tC();
      try {
        return PC.lKC(Object.entries(CC).flat(), [...DC.mobTypes], [...DC.vehicleTypes], [...DC.mobAiStates], [...DC.playerPoses], "builtIns" in aC ? aC.builtIns : void 0)
      } catch (AC) {
        const CC = new IC("call", AC);
        throw AC instanceof WebAssembly.RuntimeError && (qC = CC), CC
      }
    }
  },
  7854: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(2571);
    const aC = {
      bloxd_wasm: () => "57affc645eb6053e64287e9ca4266565d4c6cab41eda46e2c12704568e4f925f",
      bloxd_wasm_client: () => "63e687a46fcfbebea5ec1a240956dc4beff5b2fa2856b469e8e5f379fd59b927",
      bloxd_wasm_workers: () => "2c28f77a3735be9879fc0b8828b642440da2cfb598522a965aae7537d6592810",
      bloxd_wasm_models: () => "7c5724e7c948fa73d91ccfe6cf1dbbe2febe5c9a9e2975221303ac6ced98f0d2",
      bloxd_wasm_webgpu: () => "9434e63f3e1e1f4481f43f8b131d78a077f9112aa318e0bb8ca2f3fc3559af61",
      bloxd_wasm_webgl: () => "654a653724856e91e1772969e53cf3b9a127767659ed83aaac450586d1e51c8d",
      bloxd_wasm_webgl1: () => "8c67b3cbf53c57cccde40b3879d6ef8661126fb21ad96204ecd6da977263e398",
      bloxd_wasm_replay: () => "fb259fcfcf4d82a96a1f9ae5ed875131c0db07a21a2658895890b1dc84daab3c",
      bloxd_wasm_recorder: () => "3d7629f83c1aee3287684263fcabea5cfff9ee892d97e0fce8d13617935f2b8b",
      bloxd_wasm_anim: () => "18e11094c7065d580b3ba6ef75f50eedad610a419fb1120745625381f2b611c7",
      bloxd_wasm_textures: () => "3aaefb0d8067bbd6895e0bf4a615f554ec8f1484641edc1e013ec6c29b274c75",
      bloxd_wasm_shader_pack: () => "973e5c3dc18716af02b1836f182449240b2dc944b40fa73549b69662760c196e"
    };
    var PC = lC(5801);

    function AC(CC) {
      const DC = Object.prototype.hasOwnProperty.call(aC, CC) ? aC[CC]() : void 0;
      if (void 0 !== DC) return {
        sha256: DC,
        onMismatch: PC.z
      };
      throw new oC.j(`${CC} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);