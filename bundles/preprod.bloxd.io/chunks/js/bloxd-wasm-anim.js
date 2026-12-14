export const id = 5;
export const ids = [5];
export const modules = {
  44043: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bloxd_wasm_anim_bg.9d4cf10b4186c245ccdd.wasm"
  },
  44036: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      BloxdAnimWasmError: () => KT,
      compileAnimationPackInWasm: () => zT
    });
    var dT = {};

    function yT(TT, wT, NT, dT, yT, rT) {
      const xT = AT(TT, bT.NG8q),
        YT = gT,
        GT = AT(wT, bT.NG8q),
        oT = gT,
        VT = AT(NT, bT.NG8q),
        hT = gT,
        mT = AT(dT, bT.NG8q),
        BT = gT,
        FT = AT(yT, bT.NG8q),
        RT = gT;
      var DT = ST(rT) ? 0 : function(TT, wT) {
          const NT = wT(1 * TT.length, 1) >>> 0;
          return WT().set(TT, NT / 1), gT = TT.length, NT
        }(rT, bT.NG8q),
        uT = gT;
      const fT = bT.GFBd(xT, YT, GT, oT, VT, hT, mT, BT, FT, RT, DT, uT);
      if (fT[3]) throw MT(fT[2]);
      var kT, XT, UT = (kT = fT[0], XT = fT[1], kT >>>= 0, WT().subarray(kT / 1, kT / 1 + XT)).slice();
      return bT.PU2X(fT[0], 1 * fT[1], 1), UT
    }

    function rT(TT, wT) {
      const NT = DT(TT, bT.NG8q, bT.jdP8),
        dT = gT,
        yT = bT.RVQn(NT, dT, wT);
      if (yT[1]) throw MT(yT[0])
    }

    function xT() {
      bT.U1Y1()
    }

    function YT() {
      return {
        __proto__: null,
        wC9n: {
          __proto__: null,
          RFLW: function(TT, wT) {
            return GT(Error(hT(TT, wT)))
          },
          zs3P: function(TT, wT) {
            const NT = BT(wT),
              dT = "string" === typeof NT ? NT : void 0;
            var yT = ST(dT) ? 0 : DT(dT, bT.NG8q, bT.jdP8),
              rT = gT;
            VT().setInt32(TT + 4, rT, !0), VT().setInt32(TT + 0, yT, !0)
          },
          p7kB: function(TT, wT) {
            throw new Error(hT(TT, wT))
          },
          upsP: function(TT, wT) {
            console.error(hT(TT, wT))
          },
          Awg9: function(TT) {
            MT(TT)
          }
        }
      }
    }

    function GT(TT) {
      RT === FT.length && FT.push(FT.length + 1);
      const wT = RT;
      return RT = FT[wT], FT[wT] = TT, wT
    }
    NT.r(dT), NT.d(dT, {
      SNT: () => yT,
      LT: () => rT,
      default: () => ET,
      initSync: () => LT,
      sw: () => xT
    });
    let oT = null;

    function VT() {
      return null !== oT && oT.buffer === bT.memory.buffer || (oT = new DataView(bT.memory.buffer)), oT
    }

    function hT(TT, wT) {
      return function(TT, wT) {
        kT += wT, kT >= fT && (uT = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), uT.decode(), kT = wT);
        return uT.decode(WT().subarray(TT, TT + wT))
      }(TT >>> 0, wT)
    }
    let mT = null;

    function WT() {
      return null !== mT && 0 !== mT.byteLength || (mT = new Uint8Array(bT.memory.buffer)), mT
    }

    function BT(TT) {
      return FT[TT]
    }
    let FT = new Array(1024).fill(void 0);
    FT.push(void 0, null, !0, !1);
    let RT = FT.length;

    function ST(TT) {
      return void 0 === TT || null === TT
    }

    function AT(TT, wT) {
      const NT = wT(4 * TT.length, 4) >>> 0,
        dT = VT();
      for (let yT = 0; yT < TT.length; yT++) dT.setUint32(NT + 4 * yT, GT(TT[yT]), !0);
      return gT = TT.length, NT
    }

    function DT(TT, wT, NT) {
      if (void 0 === NT) {
        const NT = XT.encode(TT),
          dT = wT(NT.length, 1) >>> 0;
        return WT().subarray(dT, dT + NT.length).set(NT), gT = NT.length, dT
      }
      let dT = TT.length,
        yT = wT(dT, 1) >>> 0;
      const rT = WT();
      let xT = 0;
      for (; xT < dT; xT++) {
        const wT = TT.charCodeAt(xT);
        if (wT > 127) break;
        rT[yT + xT] = wT
      }
      if (xT !== dT) {
        0 !== xT && (TT = TT.slice(xT)), yT = NT(yT, dT, dT = xT + 3 * TT.length, 1) >>> 0;
        const wT = WT().subarray(yT + xT, yT + dT);
        xT += XT.encodeInto(TT, wT).written, yT = NT(yT, dT, xT, 1) >>> 0
      }
      return gT = xT, yT
    }

    function MT(TT) {
      const wT = BT(TT);
      return function(TT) {
        TT < 1028 || (FT[TT] = RT, RT = TT)
      }(TT), wT
    }
    let uT = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    uT.decode();
    const fT = 2146435072;
    let kT = 0;
    const XT = new TextEncoder;
    "encodeInto" in XT || (XT.encodeInto = function(TT, wT) {
      const NT = XT.encode(TT);
      return wT.set(NT), {
        read: TT.length,
        written: NT.length
      }
    });
    let UT, lT, bT, gT = 0;

    function eT(TT, wT) {
      return lT = TT, bT = TT.exports, UT = wT, oT = null, mT = null, bT.fZ9k(), bT
    }

    function LT(TT) {
      if (void 0 !== bT) return bT;
      void 0 !== TT && (Object.getPrototypeOf(TT) === Object.prototype ? ({
        module: TT
      } = TT) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const wT = YT();
      TT instanceof WebAssembly.Module || (TT = new WebAssembly.Module(TT));
      return eT(new WebAssembly.Instance(TT, wT), TT)
    }
    async function ET(TT) {
      if (void 0 !== bT) return bT;
      void 0 !== TT && (Object.getPrototypeOf(TT) === Object.prototype ? ({
        module_or_path: TT
      } = TT) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const wT = YT();
      ("string" === typeof TT || "function" === typeof Request && TT instanceof Request || "function" === typeof URL && TT instanceof URL) && (TT = fetch(TT));
      const {
        instance: NT,
        module: dT
      } = await async function(TT, wT) {
        if ("function" === typeof Response && TT instanceof Response) {
          if (!TT.ok) throw new Error(`failed to fetch Wasm: ${TT.status} ${TT.statusText} fetching '${TT.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(TT, wT)
          } catch (NT) {
            if (! function(TT) {
                switch (TT) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(TT.type) || "application/wasm" === TT.headers.get("Content-Type")) throw NT;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", NT)
          }
          const dT = await TT.arrayBuffer();
          return await WebAssembly.instantiate(dT, wT)
        } {
          const NT = await WebAssembly.instantiate(TT, wT);
          return NT instanceof WebAssembly.Instance ? {
            instance: NT,
            module: TT
          } : NT
        }
      }(await TT, wT);
      return eT(NT, dT)
    }
    var iT = NT(3213),
      cT = NT(9040);
    class KT extends Error {
      stage;
      constructor(TT, wT) {
        super((0, iT.E)(TT, wT), {
          cause: wT
        }), this.name = "BloxdAnimWasmError", this.stage = TT
      }
    }
    let jT = null,
      PT = null;

    function qT() {
      if (PT) throw PT
    }
    async function zT(TT, wT, yT) {
      qT();
      const rT = await (jT ??= (async () => {
        let TT;
        try {
          TT = await (0, iT.I)(new NT.U(NT(44043)), (0, cT.b)("bloxd_wasm_anim", "optional"))
        } catch (wT) {
          throw new KT((0, iT.O)(wT), wT)
        }
        try {
          await ET({
            module_or_path: TT
          })
        } catch (wT) {
          throw new KT("instantiate", wT)
        }
        return dT
      })(), jT.catch((() => {
        jT = null
      })), jT);
      qT();
      try {
        return rT.SNT(Object.entries(TT).flat(), [...wT.mobTypes], [...wT.vehicleTypes], [...wT.mobAiStates], [...wT.playerPoses], "builtIns" in yT ? yT.builtIns : void 0)
      } catch (xT) {
        const TT = new KT("call", xT);
        throw xT instanceof WebAssembly.RuntimeError && (PT = TT), TT
      }
    }
  },
  9040: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(3213);
    const yT = {
      bloxd_wasm: () => "e1e324b0046174d92ac81eadc3f7fa21084e8f605feb846766350a1147ae6991",
      bloxd_wasm_client: () => "c3adba44815cd7375b3e8c1b769a15c8ff5187029a3359562847051dfcfda816",
      bloxd_wasm_workers: () => "f349a19b92be1b5ce527a6ad526b98345db6c3dea6e28bddc9f4d64bf69634dd",
      bloxd_wasm_models: () => "31b6a4e0e5290d7371be3e546dcb2d6dd7cbe34da8a39a1a5ba1003345c501c0",
      bloxd_wasm_webgpu: () => "052bced11ac425cf5e49c8c46dbd2a75b00c9244c4f572cc66fd3bc73f15b8bf",
      bloxd_wasm_webgl: () => "0b5d18fd4315d10391e2aa95caf0d74d70cb518b4a1131df9c4895bc60dc97f8",
      bloxd_wasm_webgl1: () => "c9adb5b218e9303fa71328f7ad1466c671871b4481c6ec715cd727aa721bba62",
      bloxd_wasm_replay: () => "5d744fd7043464cfcd7cb0ae3e964464094c1bd22c632b2bccf0498cc8824260",
      bloxd_wasm_recorder: () => "72a9f9814f04a9814720d3bead967caaffc607b7a903af3542c44adad31364db",
      bloxd_wasm_anim: () => "a76decae7c233ff3952c7722a3bc144b05e4b93cf2ab77ddf55c181ae4290ef0",
      bloxd_wasm_textures: () => "feba85286ed92c1779d1cceceaa0f20b75597ce60f2dcee86bb2935552f83da8",
      bloxd_wasm_shader_pack: () => "dac1759497902cec2aace25a4586adf134bf81e5f53481ff83055923c64b7d9f"
    };
    var rT = NT(7086);

    function xT(TT, wT) {
      const NT = Object.prototype.hasOwnProperty.call(yT, TT) ? yT[TT]() : void 0;
      if (void 0 !== NT) return {
        sha256: NT,
        onMismatch: () => {
          (0, rT.p)(TT, wT)
        },
        onReloaded: () => {
          (0, rT.p)(TT, "reload")
        }
      };
      throw new dT.k(`${TT} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);