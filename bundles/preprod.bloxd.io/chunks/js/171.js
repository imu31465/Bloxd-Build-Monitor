export const id = 171;
export const ids = [171];
export const modules = {
  8823: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      loadPageShaderPackCompiler: () => BW
    });
    var mr = {};
    or.r(mr), or.d(mr, {
      Iy: () => xr,
      PJ: () => Vr,
      default: () => ur,
      vy: () => Zr,
      RP: () => dr,
      initSync: () => Hr,
      So: () => Rr,
      qP: () => gr,
      Z2: () => Xr,
      R7: () => nr,
      mG: () => Sr,
      N7: () => Er,
      mq: () => Br,
      K9: () => Nr
    });
    class xr {
      static __wrap(rr) {
        const Wr = Object.create(xr.prototype);
        return Wr.__wbg_ptr = rr, zr.register(Wr, Wr.__wbg_ptr, Wr), Wr
      }
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zr.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        Mr.sLjC(rr, 0)
      }
      get I9() {
        let rr, Wr;
        try {
          const or = Mr.XKL4(this.__wbg_ptr);
          return rr = or[0], Wr = or[1], Qr(or[0], or[1])
        } finally {
          Mr.yc0V(rr, Wr, 1)
        }
      }
      get features() {
        const rr = Mr.R8vd(this.__wbg_ptr);
        var Wr = pr(rr[0], rr[1]);
        return Mr.yc0V(rr[0], 4 * rr[1], 4), Wr
      }
      get hooks() {
        const rr = Mr.JR6B(this.__wbg_ptr);
        var Wr = Kr(rr[0], rr[1]).slice();
        return Mr.yc0V(rr[0], 1 * rr[1], 1), Wr
      }
      mapValidationMessage(rr, Wr, or, mr, xr) {
        let Vr, Zr;
        try {
          const gr = Mr.oZMW(this.__wbg_ptr, rr, Wr, or, Dr(mr), Dr(xr));
          var dr = gr[0],
            Rr = gr[1];
          if (gr[3]) throw dr = 0, Rr = 0, cr(gr[2]);
          return Vr = dr, Zr = Rr, Qr(dr, Rr)
        } finally {
          Mr.yc0V(Vr, Zr, 1)
        }
      }
      get moduleCodes() {
        const rr = Mr.cGqU(this.__wbg_ptr);
        var Wr = pr(rr[0], rr[1]);
        return Mr.yc0V(rr[0], 4 * rr[1], 4), Wr
      }
      get J9() {
        let rr, Wr;
        try {
          const or = Mr.xcRS(this.__wbg_ptr);
          return rr = or[0], Wr = or[1], Qr(or[0], or[1])
        } finally {
          Mr.yc0V(rr, Wr, 1)
        }
      }
      get reads() {
        const rr = Mr.bXVL(this.__wbg_ptr);
        var Wr = pr(rr[0], rr[1]);
        return Mr.yc0V(rr[0], 4 * rr[1], 4), Wr
      }
      get validationModuleCodes() {
        const rr = Mr.MbzW(this.__wbg_ptr);
        var Wr = pr(rr[0], rr[1]);
        return Mr.yc0V(rr[0], 4 * rr[1], 4), Wr
      }
      get validationModuleKeys() {
        const rr = Mr.Fo1a(this.__wbg_ptr);
        var Wr = Kr(rr[0], rr[1]).slice();
        return Mr.yc0V(rr[0], 1 * rr[1], 1), Wr
      }
      get variantFlags() {
        const rr = Mr.AyHp(this.__wbg_ptr);
        var Wr, or, mr = (Wr = rr[0], or = rr[1], Wr >>>= 0, (null !== Fr && 0 !== Fr.byteLength || (Fr = new Uint16Array(Mr.memory.buffer)), Fr).subarray(Wr / 2, Wr / 2 + or)).slice();
        return Mr.yc0V(rr[0], 2 * rr[1], 2), mr
      }
      get i9() {
        let rr, Wr;
        try {
          const or = Mr.diOQ(this.__wbg_ptr);
          return rr = or[0], Wr = or[1], Qr(or[0], or[1])
        } finally {
          Mr.yc0V(rr, Wr, 1)
        }
      }
    }

    function Vr(rr, Wr, or, mr, Vr, Zr, dr) {
      const Rr = hr(rr, Mr.VcSw),
        gr = Jr,
        Xr = hr(Wr, Mr.VcSw),
        nr = Jr,
        Sr = hr(or, Mr.VcSw),
        Er = Jr,
        Br = kr(mr, Mr.VcSw),
        Nr = Jr,
        Ur = hr(Vr, Mr.VcSw),
        zr = Jr,
        Dr = hr(Zr, Mr.VcSw),
        pr = Jr,
        Kr = hr(dr, Mr.VcSw),
        Lr = Jr,
        lr = Mr.MHYV(Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur, zr, Dr, pr, Kr, Lr);
      if (lr[2]) throw cr(lr[1]);
      return xr.__wrap(lr[0])
    }

    function Zr() {
      const rr = Mr.HmQc();
      var Wr = pr(rr[0], rr[1]);
      return Mr.yc0V(rr[0], 4 * rr[1], 4), Wr
    }

    function dr() {
      const rr = Mr.ewQa();
      var Wr = pr(rr[0], rr[1]);
      return Mr.yc0V(rr[0], 4 * rr[1], 4), Wr
    }

    function Rr() {
      Mr.vI94()
    }

    function gr(rr, Wr, or, mr, xr) {
      let Vr, Zr;
      try {
        const gr = hr(rr, Mr.VcSw),
          Xr = Jr,
          nr = kr(Wr, Mr.VcSw),
          Sr = Jr,
          Er = hr(or, Mr.VcSw),
          Br = Jr,
          Nr = kr(mr, Mr.VcSw),
          Ur = Jr,
          zr = function(rr, Wr) {
            const or = Wr(1 * rr.length, 1) >>> 0;
            return Ar().set(rr, or / 1), Jr = rr.length, or
          }(xr, Mr.VcSw),
          Dr = Jr,
          pr = Mr.qTLO(gr, Xr, nr, Sr, Er, Br, Nr, Ur, zr, Dr);
        var dr = pr[0],
          Rr = pr[1];
        if (pr[3]) throw dr = 0, Rr = 0, cr(pr[2]);
        return Vr = dr, Zr = Rr, Qr(dr, Rr)
      } finally {
        Mr.yc0V(Vr, Zr, 1)
      }
    }

    function Xr() {
      let rr, Wr;
      try {
        const or = Mr.ezwe();
        return rr = or[0], Wr = or[1], Qr(or[0], or[1])
      } finally {
        Mr.yc0V(rr, Wr, 1)
      }
    }

    function nr(rr) {
      let Wr, or;
      try {
        const Vr = Mr.JcCY(rr);
        var mr = Vr[0],
          xr = Vr[1];
        if (Vr[3]) throw mr = 0, xr = 0, cr(Vr[2]);
        return Wr = mr, or = xr, Qr(mr, xr)
      } finally {
        Mr.yc0V(Wr, or, 1)
      }
    }

    function Sr() {
      return Mr.BeI3() >>> 0
    }

    function Er() {
      let rr, Wr;
      try {
        const or = Mr.xlSp();
        return rr = or[0], Wr = or[1], Qr(or[0], or[1])
      } finally {
        Mr.yc0V(rr, Wr, 1)
      }
    }

    function Br(rr, Wr) {
      let or, mr;
      try {
        const Zr = hr(rr, Mr.VcSw),
          dr = Jr,
          Rr = kr(Wr, Mr.VcSw),
          gr = Jr,
          Xr = Mr.tGCX(Zr, dr, Rr, gr);
        var xr = Xr[0],
          Vr = Xr[1];
        if (Xr[3]) throw xr = 0, Vr = 0, cr(Xr[2]);
        return or = xr, mr = Vr, Qr(xr, Vr)
      } finally {
        Mr.yc0V(or, mr, 1)
      }
    }

    function Nr(rr) {
      let Wr, or;
      try {
        const Vr = Mr.H4tX(Dr(rr));
        var mr = Vr[0],
          xr = Vr[1];
        if (Vr[3]) throw mr = 0, xr = 0, cr(Vr[2]);
        return Wr = mr, or = xr, Qr(mr, xr)
      } finally {
        Mr.yc0V(Wr, or, 1)
      }
    }

    function Ur() {
      return {
        __proto__: null,
        Vp8s: {
          __proto__: null,
          WVHC: function(rr, Wr) {
            return Dr(Error(Qr(rr, Wr)))
          },
          MMXY: function(rr) {
            return null === fr(rr)
          },
          vpl8: function(rr) {
            return "string" === typeof fr(rr)
          },
          cjLE: function(rr, Wr) {
            const or = fr(Wr),
              mr = "string" === typeof or ? or : void 0;
            var xr, Vr = void 0 === (xr = mr) || null === xr ? 0 : function(rr, Wr, or) {
                if (void 0 === or) {
                  const or = er.encode(rr),
                    mr = Wr(or.length, 1) >>> 0;
                  return Ar().subarray(mr, mr + or.length).set(or), Jr = or.length, mr
                }
                let mr = rr.length,
                  xr = Wr(mr, 1) >>> 0;
                const Vr = Ar();
                let Zr = 0;
                for (; Zr < mr; Zr++) {
                  const Wr = rr.charCodeAt(Zr);
                  if (Wr > 127) break;
                  Vr[xr + Zr] = Wr
                }
                if (Zr !== mr) {
                  0 !== Zr && (rr = rr.slice(Zr)), xr = or(xr, mr, mr = Zr + 3 * rr.length, 1) >>> 0;
                  const Wr = Ar().subarray(xr + Zr, xr + mr);
                  Zr += er.encodeInto(rr, Wr).written, xr = or(xr, mr, Zr, 1) >>> 0
                }
                return Jr = Zr, xr
              }(mr, Mr.VcSw, Mr.qAu7),
              Zr = Jr;
            lr().setInt32(rr + 4, Zr, !0), lr().setInt32(rr + 0, Vr, !0)
          },
          lkE8: function(rr, Wr) {
            throw new Error(Qr(rr, Wr))
          },
          oozf: function(rr, Wr) {
            return fr(rr).charCodeAt(Wr >>> 0)
          },
          wlFC: function(rr, Wr) {
            console.error(Qr(rr, Wr))
          },
          kLSP: function(rr) {
            return fr(rr).length
          },
          KEqZ: function(rr, Wr) {
            return Dr(Qr(rr, Wr))
          },
          d7e2: function(rr) {
            cr(rr)
          }
        }
      }
    }
    Symbol.dispose && (xr.prototype[Symbol.dispose] = xr.prototype.free);
    const zr = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((rr => Mr.sLjC(rr, 1)));

    function Dr(rr) {
      Or === wr.length && wr.push(wr.length + 1);
      const Wr = Or;
      return Or = wr[Wr], wr[Wr] = rr, Wr
    }

    function pr(rr, Wr) {
      rr >>>= 0;
      const or = lr(),
        mr = [];
      for (let xr = rr; xr < rr + 4 * Wr; xr += 4) mr.push(cr(or.getUint32(xr, !0)));
      return mr
    }

    function Kr(rr, Wr) {
      return rr >>>= 0, Ar().subarray(rr / 1, rr / 1 + Wr)
    }
    let Lr = null;

    function lr() {
      return null !== Lr && Lr.buffer === Mr.memory.buffer || (Lr = new DataView(Mr.memory.buffer)), Lr
    }

    function Qr(rr, Wr) {
      return function(rr, Wr) {
        tr += Wr, tr >= Gr && (br = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), br.decode(), tr = Wr);
        return br.decode(Ar().subarray(rr, rr + Wr))
      }(rr >>> 0, Wr)
    }
    let Fr = null;
    let ar = null;
    let Cr = null;

    function Ar() {
      return null !== Cr && 0 !== Cr.byteLength || (Cr = new Uint8Array(Mr.memory.buffer)), Cr
    }

    function fr(rr) {
      return wr[rr]
    }
    let wr = new Array(1024).fill(void 0);
    wr.push(void 0, null, !0, !1);
    let Or = wr.length;

    function kr(rr, Wr) {
      const or = Wr(4 * rr.length, 4) >>> 0;
      return (null !== ar && 0 !== ar.byteLength || (ar = new Uint32Array(Mr.memory.buffer)), ar).set(rr, or / 4), Jr = rr.length, or
    }

    function hr(rr, Wr) {
      const or = Wr(4 * rr.length, 4) >>> 0,
        mr = lr();
      for (let xr = 0; xr < rr.length; xr++) mr.setUint32(or + 4 * xr, Dr(rr[xr]), !0);
      return Jr = rr.length, or
    }

    function cr(rr) {
      const Wr = fr(rr);
      return function(rr) {
        rr < 1028 || (wr[rr] = Or, Or = rr)
      }(rr), Wr
    }
    let br = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    br.decode();
    const Gr = 2146435072;
    let tr = 0;
    const er = new TextEncoder;
    "encodeInto" in er || (er.encodeInto = function(rr, Wr) {
      const or = er.encode(rr);
      return Wr.set(or), {
        read: rr.length,
        written: or.length
      }
    });
    let Ir, vr, Mr, Jr = 0;

    function qr(rr, Wr) {
      return vr = rr, Mr = rr.exports, Ir = Wr, Lr = null, Fr = null, ar = null, Cr = null, Mr.UL4w(), Mr
    }

    function Hr(rr) {
      if (void 0 !== Mr) return Mr;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module: rr
      } = rr) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Wr = Ur();
      rr instanceof WebAssembly.Module || (rr = new WebAssembly.Module(rr));
      return qr(new WebAssembly.Instance(rr, Wr), rr)
    }
    async function ur(rr) {
      if (void 0 !== Mr) return Mr;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module_or_path: rr
      } = rr) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Wr = Ur();
      ("string" === typeof rr || "function" === typeof Request && rr instanceof Request || "function" === typeof URL && rr instanceof URL) && (rr = fetch(rr));
      const {
        instance: or,
        module: mr
      } = await async function(rr, Wr) {
        if ("function" === typeof Response && rr instanceof Response) {
          if (!rr.ok) throw new Error(`failed to fetch Wasm: ${rr.status} ${rr.statusText} fetching '${rr.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(rr, Wr)
          } catch (or) {
            if (! function(rr) {
                switch (rr) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(rr.type) || "application/wasm" === rr.headers.get("Content-Type")) throw or;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", or)
          }
          const mr = await rr.arrayBuffer();
          return await WebAssembly.instantiate(mr, Wr)
        } {
          const or = await WebAssembly.instantiate(rr, Wr);
          return or instanceof WebAssembly.Instance ? {
            instance: or,
            module: rr
          } : or
        }
      }(await rr, Wr);
      return qr(or, mr)
    }
    var Tr = or(3050),
      Yr = or(8829);
    class sr extends Error {
      stage;
      constructor(rr, Wr) {
        super((0, Tr.D)(rr, Wr), {
          cause: Wr
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = rr
      }
    }
    let yr = null,
      ir = null;

    function Pr() {
      return yr ? Promise.resolve(yr) : (ir || (ir = async function() {
        let rr;
        try {
          rr = await (0, Tr.F)(new or.U(or(8837)), (0, Yr.b)("bloxd_wasm_shader_pack", "optional"))
        } catch (Wr) {
          throw new sr((0, Tr.K)(Wr), Wr)
        }
        try {
          await ur({
            module_or_path: rr
          })
        } catch (Wr) {
          throw new sr("instantiate", Wr)
        }
        return yr = mr, yr
      }(), ir.then(void 0, (() => {
        ir = null
      }))), ir)
    }
    var jr = or(8845);

    function rW(rr) {
      let [Wr, or, mr, xr] = rr;
      const Vr = {
        file: Wr,
        line: or,
        message: mr
      };
      return xr && (Vr.variants = xr.map(jr.j)), Vr
    }

    function WW(rr) {
      return JSON.parse(rr).map(rW)
    }

    function oW(rr, Wr) {
      if (!Number.isInteger(rr) || rr < 0 || rr > 4294967295) throw new Error(`${Wr} ${rr} is not a whole number from 0 to 4294967295`);
      return rr
    }

    function mW(rr) {
      return [rr.named.map((rr => rr.name)), Uint32Array.from(rr.named, (rr => oW(rr.id, "Texture ID")))]
    }
    const xW = new WeakMap;
    const VW = new WeakMap,
      ZW = new WeakSet;

    function dW(rr, Wr) {
      if (ZW.has(rr)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Wr()
      } catch (or) {
        throw or instanceof WebAssembly.RuntimeError && ZW.add(rr), or
      }
    }

    function RW(rr) {
      let Wr = VW.get(rr);
      if (!Wr) {
        let or, mr;
        Wr = {
          PJ: (Wr, or) => dW(rr, (() => function(rr, Wr, or) {
            const mr = rr.PJ(Wr.map((rr => rr.path)), Wr.map((rr => rr.source)), ...mW(or), or.aliases.map((rr => rr.name)), or.aliases.map((rr => rr.texture)), or.aliases.map((rr => rr.kind)));
            let xr = !1;
            try {
              const rr = mr.validationModuleCodes,
                Wr = Array.from(mr.validationModuleKeys, ((Wr, or) => ({
                  key: (0, jr.j)(Wr),
                  code: rr[or]
                }))),
                or = {
                  errors: WW(mr.I9),
                  offInStrict: WW(mr.J9),
                  warnings: WW(mr.i9),
                  variants: (0, jr.c)(mr),
                  validationModules: Wr,
                  features: mr.features
                };
              return Wr.forEach(((rr, Wr) => {
                xW.set(rr, {
                  pack: mr,
                  index: Wr
                })
              })), xr = Wr.length > 0, or
            } finally {
              xr || mr.free()
            }
          }(rr, Wr, or))),
          mapValidationMessage: (Wr, or) => {
            const mr = xW.get(Wr);
            if (!mr) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return rW(JSON.parse(dW(rr, (() => mr.pack.mapValidationMessage(mr.index, or.lineNum, or.linePos, or.message, or.type)))))
          },
          qP: Wr => dW(rr, (() => function(rr, Wr) {
            const or = new Int32Array(Wr.length),
              mr = [];
            return Wr.forEach(((rr, Wr) => {
              or[Wr] = rr.variants ? rr.variants.length : -1;
              for (const or of rr.variants ?? []) mr.push((0, jr.f)(or))
            })), WW(rr.qP(Wr.map((rr => rr.file)), Uint32Array.from(Wr, (rr => oW(rr.line, "Diagnostic line"))), Wr.map((rr => rr.message)), or, Uint8Array.from(mr)))
          }(rr, Wr))),
          mq: Wr => dW(rr, (() => rr.mq(...mW(Wr)))),
          get SHADER_PACK_HEADER_VERSION() {
            return or ??= dW(rr, (() => rr.N7())), or
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return mr ??= dW(rr, (() => {
              const Wr = rr.RP();
              return rr.vy().map(((rr, or) => ({
                path: rr,
                source: Wr[or]
              })))
            })), mr
          },
          K9: Wr => dW(rr, (() => rr.K9(Wr))),
          resolveHeader: Wr => dW(rr, (() => rr.R7((0, jr.f)(Wr)))),
          Z2: () => dW(rr, (() => rr.Z2()))
        }, VW.set(rr, Wr)
      }
      return Wr
    }
    var gW = or(5576),
      XW = or(949),
      nW = or(5236);
    const SW = "bloxdShaderPackWasmFailureReported";
    let EW = null;

    function BW() {
      return EW ??= async function() {
        if ("undefined" === typeof WebAssembly) return NW("unsupported", "This browser has no WebAssembly"), null;
        const rr = (0, nW.loadShaderPackTextures)().then((() => !0), (rr => (console.error("Could not load the shader pack textures, so shader packs can't run", rr), !1)));
        try {
          await (0, XW.l)();
          const Wr = await async function() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pr;
            return RW(await rr())
          }();
          return await rr ? Wr : null
        } catch (Wr) {
          const rr = Wr instanceof Error ? Wr.message : String(Wr);
          return NW(gW.b[Wr instanceof sr ? Wr.stage : "instantiate"], rr), null
        }
      }(), EW
    }

    function NW(rr, Wr) {
      (0, gW.i)(SW, `Shader pack wasm ${rr}, so shader packs can't run: ${Wr}`, Wr, `shader_pack_${rr}`)
    }
  },
  8837: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/bloxd_wasm_shader_pack_bg.84f46878ed5a3ef1f8ff.wasm"
  },
  8829: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(3050);
    const xr = {
      bloxd_wasm: () => "a4c8704d29adfe0267e0d96530255885e198ec98940fa77e2aada430fbeacac3",
      bloxd_wasm_client: () => "f830db2978ff6e58442eac4451b738b397013b41d2ea31cf3e49b66e2805757c",
      bloxd_wasm_workers: () => "d1c52f34cc3f61aa7fae0ff5a866b0c43048422278f6387b9b910ac365b42b1f",
      bloxd_wasm_models: () => "cc7a643c5649f6b29d2909e5d466e4576ce85365d3a693d25aa54e80e84a7952",
      bloxd_wasm_webgpu: () => "a9b512bc8af0c995dd60b7c6475234bc72ddbdb19cc863e7885f074154aa799a",
      bloxd_wasm_webgl: () => "aab589f7da56b5d09194fde2394bf9858eba8dac450560cf446b6d334cb0810e",
      bloxd_wasm_webgl1: () => "f7df82f92f47441651e1e9df846117eeaa872aff64e72190b8506ebc7607de77",
      bloxd_wasm_replay: () => "028e21db483a3e4bfa47cb07774b46a3d09b4b99f6c9e1b29031c305fa11559f",
      bloxd_wasm_recorder: () => "0654b66492573bbd40e15fa85c311ff64969f0a131b872f1cc27e83d5230e88a",
      bloxd_wasm_anim: () => "80ed336a09d71f06d680fd19a0c6f42a14c9ed7b4654129372c3ceaebe1db57f",
      bloxd_wasm_textures: () => "e9d2e6ace2397773fbc010d29109d3ca1412086e83e6ce04ae5995578b106c18",
      bloxd_wasm_shader_pack: () => "7257f78d4d2bf723e254e12433c400b4416fc4b2570ce0ed7847c6a27629180c"
    };
    var Vr = or(6820);

    function Zr(rr, Wr) {
      const or = Object.prototype.hasOwnProperty.call(xr, rr) ? xr[rr]() : void 0;
      if (void 0 !== or) return {
        sha256: or,
        onMismatch: () => {
          (0, Vr.n)(rr, Wr)
        },
        onReloaded: () => {
          (0, Vr.n)(rr, "reload")
        }
      };
      throw new mr.i(`${rr} has no release digest, so this build refuses it`)
    }
  },
  8845: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Ar,
      c: () => fr,
      f: () => Fr,
      j: () => Qr
    });
    var mr = or(8851);
    const xr = 8,
      Vr = 3,
      Zr = 1,
      dr = 2,
      Rr = 4,
      gr = 8,
      Xr = 16,
      nr = 32,
      Sr = 64,
      Er = 128,
      Br = 256,
      Nr = 512,
      Ur = 1024,
      zr = 2048,
      Dr = 16384,
      pr = 32768,
      Kr = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", mr.l, mr.k];

    function Lr(rr) {
      if (!rr) return 0;
      const Wr = Kr.indexOf(rr);
      if (Wr <= 0) throw new Error(`"${rr}" is not a shader pack hook function`);
      return Wr
    }

    function lr(rr) {
      if (0 === rr) return null;
      const Wr = Kr[rr];
      if (void 0 === Wr) throw new Error(`${rr} is not a shader pack hook function id`);
      return Wr
    }

    function Qr(rr) {
      const Wr = mr.c.length;
      return {
        strict: rr >= Wr,
        program: mr.c[rr % Wr]
      }
    }

    function Fr(rr) {
      return Number(rr.strict) * mr.c.length + mr.c.indexOf(rr.program)
    }

    function ar(rr) {
      return "" === rr ? [] : rr.split(" ")
    }

    function Cr(rr) {
      if (null === rr) return 0;
      if (rr === mr.l) return Br;
      if (rr === mr.k) return Nr;
      throw new Error(`"${rr}" is not what bloxdSky calls`)
    }

    function Ar(rr) {
      const Wr = {
        variantFlags: new Uint16Array(xr),
        hooks: new Uint8Array(xr * Vr),
        moduleCodes: Array(xr).fill(""),
        reads: Array(2 * xr).fill("")
      };
      for (const or of rr) {
        const rr = Fr(or.key),
          mr = (rr, Wr) => null === or.hooks.surface || or.reads.fragment.includes(rr) ? 0 : Wr;
        Wr.variantFlags[rr] = (or.sceneDepth ? Zr : 0) | (or.movesVertices ? dr : 0) | (or.sunShadow ? Rr : 0) | (or.airShadow ? gr : 0) | (or.discards ? Xr : 0) | mr("localPosition", nr) | mr("enchantSpeed", Sr) | mr("enchantTier", Er) | Cr(or.sky) | (or.noise ? Ur : 0) | (or.stars ? zr : 0) | (or.texel ? Dr : 0) | (or.skyCells ? pr : 0), Wr.hooks[rr * Vr] = Lr(or.hooks.vertex), Wr.hooks[rr * Vr + 1] = Lr(or.hooks.surface), Wr.hooks[rr * Vr + 2] = Lr(or.hooks.light), Wr.moduleCodes[rr] = or.moduleCode, Wr.reads[2 * rr] = or.reads.vertex.join(" "), Wr.reads[2 * rr + 1] = or.reads.fragment.join(" ")
      }
      if (rr.some((rr => void 0 !== rr.retryModuleCode))) {
        const or = Array(xr).fill("");
        for (const Wr of rr) or[Fr(Wr.key)] = Wr.retryModuleCode ?? "";
        Wr.moduleCodes.push(...or)
      }
      return Wr
    }

    function fr(rr) {
      const {
        hooks: Wr,
        moduleCodes: or,
        reads: nr
      } = rr;
      return Array.from(rr.variantFlags, ((rr, Sr) => {
        const Er = Sr * Vr,
          Kr = or[xr + Sr];
        return {
          key: Qr(Sr),
          hooks: {
            vertex: lr(Wr[Er]),
            surface: lr(Wr[Er + 1]),
            light: lr(Wr[Er + 2])
          },
          moduleCode: or[Sr],
          sceneDepth: 0 !== (rr & Zr),
          sunShadow: 0 !== (rr & Rr),
          airShadow: 0 !== (rr & gr),
          movesVertices: 0 !== (rr & dr),
          discards: 0 !== (rr & Xr),
          sky: 0 !== (rr & Br) ? mr.l : 0 !== (rr & Nr) ? mr.k : null,
          noise: 0 !== (rr & Ur),
          stars: 0 !== (rr & zr),
          texel: 0 !== (rr & Dr),
          skyCells: 0 !== (rr & pr),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(or[Sr]),
          reads: {
            vertex: ar(nr[2 * Sr]),
            fragment: ar(nr[2 * Sr + 1])
          },
          ...Kr ? {
            retryModuleCode: Kr
          } : {}
        }
      }))
    }
  },
  8851: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr,
      g: () => Vr,
      k: () => Zr,
      l: () => xr,
      o: () => gr,
      r: () => Xr,
      s: () => dr,
      v: () => Rr
    });
    const mr = ["terrain", "liquid", "model", "sky"],
      xr = "bloxdSkyLight",
      Vr = "bloxdSky",
      Zr = "bloxdDefaultSkyLight";

    function dr() {
      const rr = [];
      for (const Wr of [!1, !0])
        for (const or of mr) rr.push({
          strict: Wr,
          program: or
        });
      return rr
    }

    function Rr(rr) {
      return `${rr.strict?"strict":"allow"}.${rr.program}`
    }

    function gr(rr) {
      return !rr.hooks.vertex && !rr.hooks.surface && !rr.hooks.light
    }

    function Xr(rr, Wr) {
      return "off" !== Wr && (null === rr || rr.some((rr => rr.key.strict === ("strict" === Wr) && !gr(rr))))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);