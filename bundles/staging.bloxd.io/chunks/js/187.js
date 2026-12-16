export const id = 187;
export const ids = [187];
export const modules = {
  9641: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      loadPageShaderPackCompiler: () => EP
    });
    var Fw = {};
    Uw.r(Fw), Uw.d(Fw, {
      o5: () => Dw,
      fC: () => uw,
      default: () => Jw,
      B5: () => jw,
      I5: () => pw,
      initSync: () => Tw,
      FD: () => ow,
      zC: () => Lw,
      E1: () => Kw,
      Y1: () => tw,
      Yk: () => ew,
      R7: () => Qw,
      rC: () => hw,
      N7: () => Ew
    });
    class Dw {
      static __wrap(ww) {
        const Pw = Object.create(Dw.prototype);
        return Pw.__wbg_ptr = ww, gw.register(Pw, Pw.__wbg_ptr, Pw), Pw
      }
      __destroy_into_raw() {
        const ww = this.__wbg_ptr;
        return this.__wbg_ptr = 0, gw.unregister(this), ww
      }
      free() {
        const ww = this.__destroy_into_raw();
        yw.AW8R(ww, 0)
      }
      get P_() {
        let ww, Pw;
        try {
          const Uw = yw.K7aB(this.__wbg_ptr);
          return ww = Uw[0], Pw = Uw[1], lw(Uw[0], Uw[1])
        } finally {
          yw.Af8U(ww, Pw, 1)
        }
      }
      get features() {
        const ww = yw.zeTi(this.__wbg_ptr);
        var Pw = nw(ww[0], ww[1]);
        return yw.Af8U(ww[0], 4 * ww[1], 4), Pw
      }
      get hooks() {
        const ww = yw.H2M0(this.__wbg_ptr);
        var Pw = sw(ww[0], ww[1]).slice();
        return yw.Af8U(ww[0], 1 * ww[1], 1), Pw
      }
      mapValidationMessage(ww, Pw, Uw, Fw, Dw) {
        let uw, jw;
        try {
          const Lw = yw.sh0e(this.__wbg_ptr, ww, Pw, Uw, Ww(Fw), Ww(Dw));
          var pw = Lw[0],
            ow = Lw[1];
          if (Lw[3]) throw pw = 0, ow = 0, Sw(Lw[2]);
          return uw = pw, jw = ow, lw(pw, ow)
        } finally {
          yw.Af8U(uw, jw, 1)
        }
      }
      get moduleCodes() {
        const ww = yw.NOfa(this.__wbg_ptr);
        var Pw = nw(ww[0], ww[1]);
        return yw.Af8U(ww[0], 4 * ww[1], 4), Pw
      }
      get F_() {
        let ww, Pw;
        try {
          const Uw = yw.wNoB(this.__wbg_ptr);
          return ww = Uw[0], Pw = Uw[1], lw(Uw[0], Uw[1])
        } finally {
          yw.Af8U(ww, Pw, 1)
        }
      }
      get reads() {
        const ww = yw.aFxD(this.__wbg_ptr);
        var Pw = nw(ww[0], ww[1]);
        return yw.Af8U(ww[0], 4 * ww[1], 4), Pw
      }
      get validationModuleCodes() {
        const ww = yw.UDYP(this.__wbg_ptr);
        var Pw = nw(ww[0], ww[1]);
        return yw.Af8U(ww[0], 4 * ww[1], 4), Pw
      }
      get validationModuleKeys() {
        const ww = yw.Q1ft(this.__wbg_ptr);
        var Pw = sw(ww[0], ww[1]).slice();
        return yw.Af8U(ww[0], 1 * ww[1], 1), Pw
      }
      get variantFlags() {
        const ww = yw.HW4D(this.__wbg_ptr);
        var Pw, Uw, Fw = (Pw = ww[0], Uw = ww[1], Pw >>>= 0, (null !== dw && 0 !== dw.byteLength || (dw = new Uint16Array(yw.memory.buffer)), dw).subarray(Pw / 2, Pw / 2 + Uw)).slice();
        return yw.Af8U(ww[0], 2 * ww[1], 2), Fw
      }
      get j_() {
        let ww, Pw;
        try {
          const Uw = yw.yW5X(this.__wbg_ptr);
          return ww = Uw[0], Pw = Uw[1], lw(Uw[0], Uw[1])
        } finally {
          yw.Af8U(ww, Pw, 1)
        }
      }
    }

    function uw(ww, Pw, Uw, Fw, uw, jw, pw) {
      const ow = Yw(ww, yw.FXfy),
        Lw = Rw,
        Kw = Yw(Pw, yw.FXfy),
        tw = Rw,
        ew = Yw(Uw, yw.FXfy),
        Qw = Rw,
        hw = zw(Fw, yw.FXfy),
        Ew = Rw,
        Zw = Yw(uw, yw.FXfy),
        gw = Rw,
        Ww = Yw(jw, yw.FXfy),
        nw = Rw,
        sw = Yw(pw, yw.FXfy),
        aw = Rw,
        Aw = yw.SVlI(ow, Lw, Kw, tw, ew, Qw, hw, Ew, Zw, gw, Ww, nw, sw, aw);
      if (Aw[2]) throw Sw(Aw[1]);
      return Dw.__wrap(Aw[0])
    }

    function jw() {
      const ww = yw.GrAO();
      var Pw = nw(ww[0], ww[1]);
      return yw.Af8U(ww[0], 4 * ww[1], 4), Pw
    }

    function pw() {
      const ww = yw.q8w7();
      var Pw = nw(ww[0], ww[1]);
      return yw.Af8U(ww[0], 4 * ww[1], 4), Pw
    }

    function ow() {
      yw.HJ9M()
    }

    function Lw(ww, Pw, Uw, Fw, Dw) {
      let uw, jw;
      try {
        const Lw = Yw(ww, yw.FXfy),
          Kw = Rw,
          tw = zw(Pw, yw.FXfy),
          ew = Rw,
          Qw = Yw(Uw, yw.FXfy),
          hw = Rw,
          Ew = zw(Fw, yw.FXfy),
          Zw = Rw,
          gw = function(ww, Pw) {
            const Uw = Pw(1 * ww.length, 1) >>> 0;
            return Mw().set(ww, Uw / 1), Rw = ww.length, Uw
          }(Dw, yw.FXfy),
          Ww = Rw,
          nw = yw.HXc5(Lw, Kw, tw, ew, Qw, hw, Ew, Zw, gw, Ww);
        var pw = nw[0],
          ow = nw[1];
        if (nw[3]) throw pw = 0, ow = 0, Sw(nw[2]);
        return uw = pw, jw = ow, lw(pw, ow)
      } finally {
        yw.Af8U(uw, jw, 1)
      }
    }

    function Kw() {
      let ww, Pw;
      try {
        const Uw = yw.MIpU();
        return ww = Uw[0], Pw = Uw[1], lw(Uw[0], Uw[1])
      } finally {
        yw.Af8U(ww, Pw, 1)
      }
    }

    function tw(ww) {
      let Pw, Uw;
      try {
        const uw = yw.b5U3(ww);
        var Fw = uw[0],
          Dw = uw[1];
        if (uw[3]) throw Fw = 0, Dw = 0, Sw(uw[2]);
        return Pw = Fw, Uw = Dw, lw(Fw, Dw)
      } finally {
        yw.Af8U(Pw, Uw, 1)
      }
    }

    function ew() {
      return yw.gecw() >>> 0
    }

    function Qw() {
      let ww, Pw;
      try {
        const Uw = yw.yQjo();
        return ww = Uw[0], Pw = Uw[1], lw(Uw[0], Uw[1])
      } finally {
        yw.Af8U(ww, Pw, 1)
      }
    }

    function hw(ww, Pw) {
      let Uw, Fw;
      try {
        const jw = Yw(ww, yw.FXfy),
          pw = Rw,
          ow = zw(Pw, yw.FXfy),
          Lw = Rw,
          Kw = yw.U5jU(jw, pw, ow, Lw);
        var Dw = Kw[0],
          uw = Kw[1];
        if (Kw[3]) throw Dw = 0, uw = 0, Sw(Kw[2]);
        return Uw = Dw, Fw = uw, lw(Dw, uw)
      } finally {
        yw.Af8U(Uw, Fw, 1)
      }
    }

    function Ew(ww) {
      let Pw, Uw;
      try {
        const uw = yw.vfhu(Ww(ww));
        var Fw = uw[0],
          Dw = uw[1];
        if (uw[3]) throw Fw = 0, Dw = 0, Sw(uw[2]);
        return Pw = Fw, Uw = Dw, lw(Fw, Dw)
      } finally {
        yw.Af8U(Pw, Uw, 1)
      }
    }

    function Zw() {
      return {
        __proto__: null,
        ezz3: {
          __proto__: null,
          bZHm: function(ww, Pw) {
            return Ww(Error(lw(ww, Pw)))
          },
          JRjV: function(ww) {
            return null === mw(ww)
          },
          NC9i: function(ww) {
            return "string" === typeof mw(ww)
          },
          fgDI: function(ww, Pw) {
            const Uw = mw(Pw),
              Fw = "string" === typeof Uw ? Uw : void 0;
            var Dw, uw = void 0 === (Dw = Fw) || null === Dw ? 0 : function(ww, Pw, Uw) {
                if (void 0 === Uw) {
                  const Uw = Gw.encode(ww),
                    Fw = Pw(Uw.length, 1) >>> 0;
                  return Mw().subarray(Fw, Fw + Uw.length).set(Uw), Rw = Uw.length, Fw
                }
                let Fw = ww.length,
                  Dw = Pw(Fw, 1) >>> 0;
                const uw = Mw();
                let jw = 0;
                for (; jw < Fw; jw++) {
                  const Pw = ww.charCodeAt(jw);
                  if (Pw > 127) break;
                  uw[Dw + jw] = Pw
                }
                if (jw !== Fw) {
                  0 !== jw && (ww = ww.slice(jw)), Dw = Uw(Dw, Fw, Fw = jw + 3 * ww.length, 1) >>> 0;
                  const Pw = Mw().subarray(Dw + jw, Dw + Fw);
                  jw += Gw.encodeInto(ww, Pw).written, Dw = Uw(Dw, Fw, jw, 1) >>> 0
                }
                return Rw = jw, Dw
              }(Fw, yw.FXfy, yw.Jsch),
              jw = Rw;
            Aw().setInt32(ww + 4, jw, !0), Aw().setInt32(ww + 0, uw, !0)
          },
          gl7k: function(ww, Pw) {
            throw new Error(lw(ww, Pw))
          },
          pJp1: function(ww, Pw) {
            return mw(ww).charCodeAt(Pw >>> 0)
          },
          yyqF: function(ww, Pw) {
            console.error(lw(ww, Pw))
          },
          EsD6: function(ww) {
            return mw(ww).length
          },
          UvHr: function(ww, Pw) {
            return Ww(lw(ww, Pw))
          },
          yUaH: function(ww) {
            Sw(ww)
          }
        }
      }
    }
    Symbol.dispose && (Dw.prototype[Symbol.dispose] = Dw.prototype.free);
    const gw = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ww => yw.AW8R(ww, 1)));

    function Ww(ww) {
      Bw === fw.length && fw.push(fw.length + 1);
      const Pw = Bw;
      return Bw = fw[Pw], fw[Pw] = ww, Pw
    }

    function nw(ww, Pw) {
      ww >>>= 0;
      const Uw = Aw(),
        Fw = [];
      for (let Dw = ww; Dw < ww + 4 * Pw; Dw += 4) Fw.push(Sw(Uw.getUint32(Dw, !0)));
      return Fw
    }

    function sw(ww, Pw) {
      return ww >>>= 0, Mw().subarray(ww / 1, ww / 1 + Pw)
    }
    let aw = null;

    function Aw() {
      return null !== aw && aw.buffer === yw.memory.buffer || (aw = new DataView(yw.memory.buffer)), aw
    }

    function lw(ww, Pw) {
      return function(ww, Pw) {
        xw += Pw, xw >= kw && (iw = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), iw.decode(), xw = Pw);
        return iw.decode(Mw().subarray(ww, ww + Pw))
      }(ww >>> 0, Pw)
    }
    let dw = null;
    let Hw = null;
    let qw = null;

    function Mw() {
      return null !== qw && 0 !== qw.byteLength || (qw = new Uint8Array(yw.memory.buffer)), qw
    }

    function mw(ww) {
      return fw[ww]
    }
    let fw = new Array(1024).fill(void 0);
    fw.push(void 0, null, !0, !1);
    let Bw = fw.length;

    function zw(ww, Pw) {
      const Uw = Pw(4 * ww.length, 4) >>> 0;
      return (null !== Hw && 0 !== Hw.byteLength || (Hw = new Uint32Array(yw.memory.buffer)), Hw).set(ww, Uw / 4), Rw = ww.length, Uw
    }

    function Yw(ww, Pw) {
      const Uw = Pw(4 * ww.length, 4) >>> 0,
        Fw = Aw();
      for (let Dw = 0; Dw < ww.length; Dw++) Fw.setUint32(Uw + 4 * Dw, Ww(ww[Dw]), !0);
      return Rw = ww.length, Uw
    }

    function Sw(ww) {
      const Pw = mw(ww);
      return function(ww) {
        ww < 1028 || (fw[ww] = Bw, Bw = ww)
      }(ww), Pw
    }
    let iw = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    iw.decode();
    const kw = 2146435072;
    let xw = 0;
    const Gw = new TextEncoder;
    "encodeInto" in Gw || (Gw.encodeInto = function(ww, Pw) {
      const Uw = Gw.encode(ww);
      return Pw.set(Uw), {
        read: ww.length,
        written: Uw.length
      }
    });
    let vw, Cw, yw, Rw = 0;

    function Ow(ww, Pw) {
      return Cw = ww, yw = ww.exports, vw = Pw, aw = null, dw = null, Hw = null, qw = null, yw.bogW(), yw
    }

    function Tw(ww) {
      if (void 0 !== yw) return yw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module: ww
      } = ww) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Pw = Zw();
      ww instanceof WebAssembly.Module || (ww = new WebAssembly.Module(ww));
      return Ow(new WebAssembly.Instance(ww, Pw), ww)
    }
    async function Jw(ww) {
      if (void 0 !== yw) return yw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module_or_path: ww
      } = ww) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Pw = Zw();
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
      return Ow(Uw, Fw)
    }
    var Vw = Uw(3395),
      rw = Uw(9644);
    class Iw extends Error {
      stage;
      constructor(ww, Pw) {
        super((0, Vw.t)(ww, Pw), {
          cause: Pw
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ww
      }
    }
    let Xw = null,
      Nw = null;

    function bw() {
      return Xw ? Promise.resolve(Xw) : (Nw || (Nw = async function() {
        let ww;
        try {
          ww = await (0, Vw.v)(new Uw.U(Uw(9647)), (0, rw.b)("bloxd_wasm_shader_pack", "optional"))
        } catch (Pw) {
          throw new Iw((0, Vw.A)(Pw), Pw)
        }
        try {
          await Jw({
            module_or_path: ww
          })
        } catch (Pw) {
          throw new Iw("instantiate", Pw)
        }
        return Xw = Fw, Xw
      }(), Nw.then(void 0, (() => {
        Nw = null
      }))), Nw)
    }
    var wP = Uw(9654);

    function PP(ww) {
      let [Pw, Uw, Fw, Dw] = ww;
      const uw = {
        file: Pw,
        line: Uw,
        message: Fw
      };
      return Dw && (uw.variants = Dw.map(wP.i)), uw
    }

    function UP(ww) {
      return JSON.parse(ww).map(PP)
    }

    function FP(ww, Pw) {
      if (!Number.isInteger(ww) || ww < 0 || ww > 4294967295) throw new Error(`${Pw} ${ww} is not a whole number from 0 to 4294967295`);
      return ww
    }

    function DP(ww) {
      return [ww.named.map((ww => ww.name)), Uint32Array.from(ww.named, (ww => FP(ww.id, "Texture ID")))]
    }
    const uP = new WeakMap;
    const jP = new WeakMap,
      pP = new WeakSet;

    function oP(ww, Pw) {
      if (pP.has(ww)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Pw()
      } catch (Uw) {
        throw Uw instanceof WebAssembly.RuntimeError && pP.add(ww), Uw
      }
    }

    function LP(ww) {
      let Pw = jP.get(ww);
      if (!Pw) {
        let Uw, Fw;
        Pw = {
          fC: (Pw, Uw) => oP(ww, (() => function(ww, Pw, Uw) {
            const Fw = ww.fC(Pw.map((ww => ww.path)), Pw.map((ww => ww.source)), ...DP(Uw), Uw.aliases.map((ww => ww.name)), Uw.aliases.map((ww => ww.texture)), Uw.aliases.map((ww => ww.kind)));
            let Dw = !1;
            try {
              const ww = Fw.validationModuleCodes,
                Pw = Array.from(Fw.validationModuleKeys, ((Pw, Uw) => ({
                  key: (0, wP.i)(Pw),
                  code: ww[Uw]
                }))),
                Uw = {
                  errors: UP(Fw.P_),
                  offInStrict: UP(Fw.F_),
                  warnings: UP(Fw.j_),
                  variants: (0, wP.f)(Fw),
                  validationModules: Pw,
                  features: Fw.features
                };
              return Pw.forEach(((ww, Pw) => {
                uP.set(ww, {
                  pack: Fw,
                  index: Pw
                })
              })), Dw = Pw.length > 0, Uw
            } finally {
              Dw || Fw.free()
            }
          }(ww, Pw, Uw))),
          mapValidationMessage: (Pw, Uw) => {
            const Fw = uP.get(Pw);
            if (!Fw) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return PP(JSON.parse(oP(ww, (() => Fw.pack.mapValidationMessage(Fw.index, Uw.lineNum, Uw.linePos, Uw.message, Uw.type)))))
          },
          zC: Pw => oP(ww, (() => function(ww, Pw) {
            const Uw = new Int32Array(Pw.length),
              Fw = [];
            return Pw.forEach(((ww, Pw) => {
              Uw[Pw] = ww.variants ? ww.variants.length : -1;
              for (const Uw of ww.variants ?? []) Fw.push((0, wP.g)(Uw))
            })), UP(ww.zC(Pw.map((ww => ww.file)), Uint32Array.from(Pw, (ww => FP(ww.line, "Diagnostic line"))), Pw.map((ww => ww.message)), Uw, Uint8Array.from(Fw)))
          }(ww, Pw))),
          rC: Pw => oP(ww, (() => ww.rC(...DP(Pw)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Uw ??= oP(ww, (() => ww.R7())), Uw
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Fw ??= oP(ww, (() => {
              const Pw = ww.I5();
              return ww.B5().map(((ww, Uw) => ({
                path: ww,
                source: Pw[Uw]
              })))
            })), Fw
          },
          N7: Pw => oP(ww, (() => ww.N7(Pw))),
          resolveHeader: Pw => oP(ww, (() => ww.Y1((0, wP.g)(Pw)))),
          E1: () => oP(ww, (() => ww.E1()))
        }, jP.set(ww, Pw)
      }
      return Pw
    }
    var KP = Uw(6140),
      tP = Uw(1037),
      eP = Uw(5770);
    const QP = "bloxdShaderPackWasmFailureReported";
    let hP = null;

    function EP() {
      return hP ??= async function() {
        if ("undefined" === typeof WebAssembly) return ZP("unsupported", "This browser has no WebAssembly"), null;
        const ww = (0, eP.e)().then((() => !0), (ww => (console.error("Could not load the shader pack textures, so shader packs can't run", ww), !1)));
        try {
          await (0, tP.i)();
          const Pw = await async function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bw;
            return LP(await ww())
          }();
          return await ww ? Pw : null
        } catch (Pw) {
          const ww = Pw instanceof Error ? Pw.message : String(Pw);
          return ZP(KP.e[Pw instanceof Iw ? Pw.stage : "instantiate"], ww), null
        }
      }(), hP
    }

    function ZP(ww, Pw) {
      (0, KP.k)(QP, `Shader pack wasm ${ww}, so shader packs can't run: ${Pw}`, Pw, `shader_pack_${ww}`)
    }
  },
  9647: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/bloxd_wasm_shader_pack_bg.0e3f0fcb770437aeb0af.wasm"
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
  },
  9654: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Mw,
      f: () => mw,
      g: () => dw,
      i: () => lw
    });
    var Fw = Uw(5715);
    const Dw = 8,
      uw = 3,
      jw = 1,
      pw = 2,
      ow = 4,
      Lw = 8,
      Kw = 16,
      tw = 32,
      ew = 64,
      Qw = 128,
      hw = 256,
      Ew = 512,
      Zw = 1024,
      gw = 2048,
      Ww = 16384,
      nw = 32768,
      sw = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Fw.n, Fw.j];

    function aw(ww) {
      if (!ww) return 0;
      const Pw = sw.indexOf(ww);
      if (Pw <= 0) throw new Error(`"${ww}" is not a shader pack hook function`);
      return Pw
    }

    function Aw(ww) {
      if (0 === ww) return null;
      const Pw = sw[ww];
      if (void 0 === Pw) throw new Error(`${ww} is not a shader pack hook function id`);
      return Pw
    }

    function lw(ww) {
      const Pw = Fw.b.length;
      return {
        strict: ww >= Pw,
        program: Fw.b[ww % Pw]
      }
    }

    function dw(ww) {
      return Number(ww.strict) * Fw.b.length + Fw.b.indexOf(ww.program)
    }

    function Hw(ww) {
      return "" === ww ? [] : ww.split(" ")
    }

    function qw(ww) {
      if (null === ww) return 0;
      if (ww === Fw.n) return hw;
      if (ww === Fw.j) return Ew;
      throw new Error(`"${ww}" is not what bloxdSky calls`)
    }

    function Mw(ww) {
      const Pw = {
        variantFlags: new Uint16Array(Dw),
        hooks: new Uint8Array(Dw * uw),
        moduleCodes: Array(Dw).fill(""),
        reads: Array(2 * Dw).fill("")
      };
      for (const Uw of ww) {
        const ww = dw(Uw.key),
          Fw = (ww, Pw) => null === Uw.hooks.surface || Uw.reads.fragment.includes(ww) ? 0 : Pw;
        Pw.variantFlags[ww] = (Uw.sceneDepth ? jw : 0) | (Uw.movesVertices ? pw : 0) | (Uw.sunShadow ? ow : 0) | (Uw.airShadow ? Lw : 0) | (Uw.discards ? Kw : 0) | Fw("localPosition", tw) | Fw("enchantSpeed", ew) | Fw("enchantTier", Qw) | qw(Uw.sky) | (Uw.noise ? Zw : 0) | (Uw.stars ? gw : 0) | (Uw.texel ? Ww : 0) | (Uw.skyCells ? nw : 0), Pw.hooks[ww * uw] = aw(Uw.hooks.vertex), Pw.hooks[ww * uw + 1] = aw(Uw.hooks.surface), Pw.hooks[ww * uw + 2] = aw(Uw.hooks.light), Pw.moduleCodes[ww] = Uw.moduleCode, Pw.reads[2 * ww] = Uw.reads.vertex.join(" "), Pw.reads[2 * ww + 1] = Uw.reads.fragment.join(" ")
      }
      if (ww.some((ww => void 0 !== ww.retryModuleCode))) {
        const Uw = Array(Dw).fill("");
        for (const Pw of ww) Uw[dw(Pw.key)] = Pw.retryModuleCode ?? "";
        Pw.moduleCodes.push(...Uw)
      }
      return Pw
    }

    function mw(ww) {
      const {
        hooks: Pw,
        moduleCodes: Uw,
        reads: tw
      } = ww;
      return Array.from(ww.variantFlags, ((ww, ew) => {
        const Qw = ew * uw,
          sw = Uw[Dw + ew];
        return {
          key: lw(ew),
          hooks: {
            vertex: Aw(Pw[Qw]),
            surface: Aw(Pw[Qw + 1]),
            light: Aw(Pw[Qw + 2])
          },
          moduleCode: Uw[ew],
          sceneDepth: 0 !== (ww & jw),
          sunShadow: 0 !== (ww & ow),
          airShadow: 0 !== (ww & Lw),
          movesVertices: 0 !== (ww & pw),
          discards: 0 !== (ww & Kw),
          sky: 0 !== (ww & hw) ? Fw.n : 0 !== (ww & Ew) ? Fw.j : null,
          noise: 0 !== (ww & Zw),
          stars: 0 !== (ww & gw),
          texel: 0 !== (ww & Ww),
          skyCells: 0 !== (ww & nw),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Uw[ew]),
          reads: {
            vertex: Hw(tw[2 * ew]),
            fragment: Hw(tw[2 * ew + 1])
          },
          ...sw ? {
            retryModuleCode: sw
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);