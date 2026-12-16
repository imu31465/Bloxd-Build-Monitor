export const id = 5;
export const ids = [5];
export const modules = {
  46411: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/bloxd_wasm_anim_bg.05704d84f61b34bec21c.wasm"
  },
  46409: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      BloxdAnimWasmError: () => iw,
      compileAnimationPackInWasm: () => vw
    });
    var Fw = {};

    function Dw(ww, Pw, Uw, Fw, Dw, uw) {
      const jw = Ww(ww, Mw.pvJY),
        pw = mw,
        ow = Ww(Pw, Mw.pvJY),
        Lw = mw,
        Kw = Ww(Uw, Mw.pvJY),
        tw = mw,
        ew = Ww(Fw, Mw.pvJY),
        hw = mw,
        Ew = Ww(Dw, Mw.pvJY),
        Zw = mw;
      var nw = gw(uw) ? 0 : function(ww, Pw) {
          const Uw = Pw(1 * ww.length, 1) >>> 0;
          return Qw().set(ww, Uw / 1), mw = ww.length, Uw
        }(uw, Mw.pvJY),
        aw = mw;
      const Aw = Mw.TpTx(jw, pw, ow, Lw, Kw, tw, ew, hw, Ew, Zw, nw, aw);
      if (Aw[3]) throw sw(Aw[2]);
      var lw, dw, Hw = (lw = Aw[0], dw = Aw[1], lw >>>= 0, Qw().subarray(lw / 1, lw / 1 + dw)).slice();
      return Mw.wX9S(Aw[0], 1 * Aw[1], 1), Hw
    }

    function uw(ww, Pw) {
      const Uw = nw(ww, Mw.pvJY, Mw.cNID),
        Fw = mw,
        Dw = Mw.FiFA(Uw, Fw, Pw);
      if (Dw[1]) throw sw(Dw[0])
    }

    function jw() {
      Mw.Jmb1()
    }

    function pw() {
      return {
        __proto__: null,
        CzVW: {
          __proto__: null,
          bCNI: function(ww, Pw) {
            return ow(Error(tw(ww, Pw)))
          },
          Isxx: function(ww, Pw) {
            const Uw = hw(Pw),
              Fw = "string" === typeof Uw ? Uw : void 0;
            var Dw = gw(Fw) ? 0 : nw(Fw, Mw.pvJY, Mw.cNID),
              uw = mw;
            Kw().setInt32(ww + 4, uw, !0), Kw().setInt32(ww + 0, Dw, !0)
          },
          Rehw: function(ww, Pw) {
            throw new Error(tw(ww, Pw))
          },
          vHcp: function(ww, Pw) {
            console.error(tw(ww, Pw))
          },
          EnI3: function(ww) {
            sw(ww)
          }
        }
      }
    }

    function ow(ww) {
      Zw === Ew.length && Ew.push(Ew.length + 1);
      const Pw = Zw;
      return Zw = Ew[Pw], Ew[Pw] = ww, Pw
    }
    Uw.r(Fw), Uw.d(Fw, {
      YPw: () => Dw,
      VP: () => uw,
      default: () => zw,
      initSync: () => Bw,
      FD: () => jw
    });
    let Lw = null;

    function Kw() {
      return null !== Lw && Lw.buffer === Mw.memory.buffer || (Lw = new DataView(Mw.memory.buffer)), Lw
    }

    function tw(ww, Pw) {
      return function(ww, Pw) {
        lw += Pw, lw >= Aw && (aw = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), aw.decode(), lw = Pw);
        return aw.decode(Qw().subarray(ww, ww + Pw))
      }(ww >>> 0, Pw)
    }
    let ew = null;

    function Qw() {
      return null !== ew && 0 !== ew.byteLength || (ew = new Uint8Array(Mw.memory.buffer)), ew
    }

    function hw(ww) {
      return Ew[ww]
    }
    let Ew = new Array(1024).fill(void 0);
    Ew.push(void 0, null, !0, !1);
    let Zw = Ew.length;

    function gw(ww) {
      return void 0 === ww || null === ww
    }

    function Ww(ww, Pw) {
      const Uw = Pw(4 * ww.length, 4) >>> 0,
        Fw = Kw();
      for (let Dw = 0; Dw < ww.length; Dw++) Fw.setUint32(Uw + 4 * Dw, ow(ww[Dw]), !0);
      return mw = ww.length, Uw
    }

    function nw(ww, Pw, Uw) {
      if (void 0 === Uw) {
        const Uw = dw.encode(ww),
          Fw = Pw(Uw.length, 1) >>> 0;
        return Qw().subarray(Fw, Fw + Uw.length).set(Uw), mw = Uw.length, Fw
      }
      let Fw = ww.length,
        Dw = Pw(Fw, 1) >>> 0;
      const uw = Qw();
      let jw = 0;
      for (; jw < Fw; jw++) {
        const Pw = ww.charCodeAt(jw);
        if (Pw > 127) break;
        uw[Dw + jw] = Pw
      }
      if (jw !== Fw) {
        0 !== jw && (ww = ww.slice(jw)), Dw = Uw(Dw, Fw, Fw = jw + 3 * ww.length, 1) >>> 0;
        const Pw = Qw().subarray(Dw + jw, Dw + Fw);
        jw += dw.encodeInto(ww, Pw).written, Dw = Uw(Dw, Fw, jw, 1) >>> 0
      }
      return mw = jw, Dw
    }

    function sw(ww) {
      const Pw = hw(ww);
      return function(ww) {
        ww < 1028 || (Ew[ww] = Zw, Zw = ww)
      }(ww), Pw
    }
    let aw = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    aw.decode();
    const Aw = 2146435072;
    let lw = 0;
    const dw = new TextEncoder;
    "encodeInto" in dw || (dw.encodeInto = function(ww, Pw) {
      const Uw = dw.encode(ww);
      return Pw.set(Uw), {
        read: ww.length,
        written: Uw.length
      }
    });
    let Hw, qw, Mw, mw = 0;

    function fw(ww, Pw) {
      return qw = ww, Mw = ww.exports, Hw = Pw, Lw = null, ew = null, Mw.S5F7(), Mw
    }

    function Bw(ww) {
      if (void 0 !== Mw) return Mw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module: ww
      } = ww) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Pw = pw();
      ww instanceof WebAssembly.Module || (ww = new WebAssembly.Module(ww));
      return fw(new WebAssembly.Instance(ww, Pw), ww)
    }
    async function zw(ww) {
      if (void 0 !== Mw) return Mw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module_or_path: ww
      } = ww) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Pw = pw();
      ("string" === typeof ww || "function" === typeof Request && ww instanceof Request || "function" === typeof URL && ww instanceof URL) && (ww = fetch(ww));
      const {
        instance: Uw,
        module: Fw
      } = await async function(ww, Pw) {
        if ("function" === typeof Response && ww instanceof Response) {
          if (!ww.ok) throw new Error(`failed to fetch Wasm: ${ww.status} ${ww.statusText} fetching '${ww.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ww, Pw)
          } catch (Uw) {
            if (! function(ww) {
                switch (ww) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ww.type) || "application/wasm" === ww.headers.get("Content-Type")) throw Uw;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Uw)
          }
          const Fw = await ww.arrayBuffer();
          return await WebAssembly.instantiate(Fw, Pw)
        } {
          const Uw = await WebAssembly.instantiate(ww, Pw);
          return Uw instanceof WebAssembly.Instance ? {
            instance: Uw,
            module: ww
          } : Uw
        }
      }(await ww, Pw);
      return fw(Uw, Fw)
    }
    var Yw = Uw(3395),
      Sw = Uw(9644);
    class iw extends Error {
      stage;
      constructor(ww, Pw) {
        super((0, Yw.t)(ww, Pw), {
          cause: Pw
        }), this.name = "BloxdAnimWasmError", this.stage = ww
      }
    }
    let kw = null,
      xw = null;

    function Gw() {
      if (xw) throw xw
    }
    async function vw(ww, Pw, Dw) {
      Gw();
      const uw = await (kw ??= (async () => {
        let ww;
        try {
          ww = await (0, Yw.v)(new Uw.U(Uw(46411)), (0, Sw.b)("bloxd_wasm_anim", "optional"))
        } catch (Pw) {
          throw new iw((0, Yw.A)(Pw), Pw)
        }
        try {
          await zw({
            module_or_path: ww
          })
        } catch (Pw) {
          throw new iw("instantiate", Pw)
        }
        return Fw
      })(), kw.catch((() => {
        kw = null
      })), kw);
      Gw();
      try {
        return uw.YPw(Object.entries(ww).flat(), [...Pw.mobTypes], [...Pw.vehicleTypes], [...Pw.mobAiStates], [...Pw.playerPoses], "builtIns" in Dw ? Dw.builtIns : void 0)
      } catch (jw) {
        const ww = new iw("call", jw);
        throw jw instanceof WebAssembly.RuntimeError && (xw = ww), ww
      }
    }
  },
  9644: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(3395);
    const Dw = {
      bloxd_wasm: () => "7074ae63d6c9ec38ee872b10dd79eb9120b2be7e35aa48d5bbe7b12df58bc635",
      bloxd_wasm_client: () => "bfb99498daddad2e13a03c72019a68bcf1c537ed164549832020ef1048b52ec4",
      bloxd_wasm_workers: () => "07bc295ec6f91079f166b04f7835867c3c5c7f5dc0b5133c259b3079debe9bfb",
      bloxd_wasm_models: () => "0a1c68bc6e3d4bdd8eacb695d19cd4d627b24bff11386a971bf0ab82d037cce7",
      bloxd_wasm_webgpu: () => "0741be0c4d90c45bc2fb09b211141fc13fee5fac60dd80be010e83b182dca05c",
      bloxd_wasm_webgl: () => "b3c71fe291f2170e46dd2ea2091a92482aac007d97edd1d6313c2ee1917f46bd",
      bloxd_wasm_webgl1: () => "5f86128f25138d73277e87d69c0095e73d70f0077e2e8cc43f9294b9b0b686cd",
      bloxd_wasm_replay: () => "32c02a4cc56270f5f270b9d764f52b02bbd4d32ec3038bd98e3bc18188dfb656",
      bloxd_wasm_recorder: () => "393ff6a5a7953d49769fe3674d2a00cea10062f0ae465a59ea57136e71e3aab6",
      bloxd_wasm_anim: () => "f344121c33e513bb01818419f3ae5b080ee28cb66292efc2f35e9c8cbb5ed90a",
      bloxd_wasm_textures: () => "238f357e47c91b6ba8456fb5eac6db4223ad3dc7f6f3bc37f456235119420355",
      bloxd_wasm_shader_pack: () => "366f5ec761f0433a3fda722e0d74c7c5423a191e030109632149abd49ccfb6b2"
    };
    var uw = Uw(7592);

    function jw(ww, Pw) {
      const Uw = Object.prototype.hasOwnProperty.call(Dw, ww) ? Dw[ww]() : void 0;
      if (void 0 !== Uw) return {
        sha256: Uw,
        onMismatch: () => {
          (0, uw.m)(ww, Pw)
        },
        onReloaded: () => {
          (0, uw.m)(ww, "reload")
        }
      };
      throw new Fw.i(`${ww} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);