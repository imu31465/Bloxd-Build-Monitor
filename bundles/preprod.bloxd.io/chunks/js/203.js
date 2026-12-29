export const id = 203;
export const ids = [203];
export const modules = {
  11167: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      loadPageShaderPackCompiler: () => Qe
    });
    var Xk = {};
    Ck.r(Xk), Ck.d(Xk, {
      hkk: () => Sk,
      Wm: () => Tk,
      default: () => vk,
      QCk: () => wk,
      JCk: () => ik,
      initSync: () => Hk,
      re: () => Gk,
      kN: () => Vk,
      PCk: () => Yk,
      xCk: () => dk,
      bD: () => uk,
      cCk: () => Kk,
      lE: () => Qk,
      ACk: () => Jk
    });
    class Sk {
      static __wrap(kk) {
        const ek = Object.create(Sk.prototype);
        return ek.__wbg_ptr = kk, xk.register(ek, ek.__wbg_ptr, ek), ek
      }
      __destroy_into_raw() {
        const kk = this.__wbg_ptr;
        return this.__wbg_ptr = 0, xk.unregister(this), kk
      }
      free() {
        const kk = this.__destroy_into_raw();
        Ik.F2qc(kk, 0)
      }
      get yCk() {
        let kk, ek;
        try {
          const Ck = Ik.RxMk(this.__wbg_ptr);
          return kk = Ck[0], ek = Ck[1], lk(Ck[0], Ck[1])
        } finally {
          Ik.iUtc(kk, ek, 1)
        }
      }
      get features() {
        const kk = Ik.gpXZ(this.__wbg_ptr);
        var ek = Ak(kk[0], kk[1]);
        return Ik.iUtc(kk[0], 4 * kk[1], 4), ek
      }
      get hooks() {
        const kk = Ik.tcvD(this.__wbg_ptr);
        var ek = yk(kk[0], kk[1]).slice();
        return Ik.iUtc(kk[0], 1 * kk[1], 1), ek
      }
      mapValidationMessage(kk, ek, Ck, Xk, Sk) {
        let Tk, wk;
        try {
          const Vk = Ik.yrBJ(this.__wbg_ptr, kk, ek, Ck, ck(Xk), ck(Sk));
          var ik = Vk[0],
            Gk = Vk[1];
          if (Vk[3]) throw ik = 0, Gk = 0, jk(Vk[2]);
          return Tk = ik, wk = Gk, lk(ik, Gk)
        } finally {
          Ik.iUtc(Tk, wk, 1)
        }
      }
      get moduleCodes() {
        const kk = Ik.EuD1(this.__wbg_ptr);
        var ek = Ak(kk[0], kk[1]);
        return Ik.iUtc(kk[0], 4 * kk[1], 4), ek
      }
      get RCk() {
        let kk, ek;
        try {
          const Ck = Ik.WNBf(this.__wbg_ptr);
          return kk = Ck[0], ek = Ck[1], lk(Ck[0], Ck[1])
        } finally {
          Ik.iUtc(kk, ek, 1)
        }
      }
      get reads() {
        const kk = Ik.Wxhz(this.__wbg_ptr);
        var ek = Ak(kk[0], kk[1]);
        return Ik.iUtc(kk[0], 4 * kk[1], 4), ek
      }
      get validationModuleCodes() {
        const kk = Ik.iLrj(this.__wbg_ptr);
        var ek = Ak(kk[0], kk[1]);
        return Ik.iUtc(kk[0], 4 * kk[1], 4), ek
      }
      get validationModuleKeys() {
        const kk = Ik.NSfZ(this.__wbg_ptr);
        var ek = yk(kk[0], kk[1]).slice();
        return Ik.iUtc(kk[0], 1 * kk[1], 1), ek
      }
      get variantFlags() {
        const kk = Ik.DRbM(this.__wbg_ptr);
        var ek, Ck, Xk = (ek = kk[0], Ck = kk[1], ek >>>= 0, (null !== pk && 0 !== pk.byteLength || (pk = new Uint16Array(Ik.memory.buffer)), pk).subarray(ek / 2, ek / 2 + Ck)).slice();
        return Ik.iUtc(kk[0], 2 * kk[1], 2), Xk
      }
      get lCk() {
        let kk, ek;
        try {
          const Ck = Ik.b6P8(this.__wbg_ptr);
          return kk = Ck[0], ek = Ck[1], lk(Ck[0], Ck[1])
        } finally {
          Ik.iUtc(kk, ek, 1)
        }
      }
    }

    function Tk(kk, ek, Ck, Xk, Tk, wk, ik) {
      const Gk = Mk(kk, Ik.TEJA),
        Vk = tk,
        Yk = Mk(ek, Ik.TEJA),
        dk = tk,
        uk = Mk(Ck, Ik.TEJA),
        Kk = tk,
        Qk = rk(Xk, Ik.TEJA),
        Jk = tk,
        Pk = Mk(Tk, Ik.TEJA),
        xk = tk,
        ck = Mk(wk, Ik.TEJA),
        Ak = tk,
        yk = Mk(ik, Ik.TEJA),
        Uk = tk,
        Rk = Ik.CTbz(Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk, ck, Ak, yk, Uk);
      if (Rk[2]) throw jk(Rk[1]);
      return Sk.__wrap(Rk[0])
    }

    function wk() {
      const kk = Ik.lIrK();
      var ek = Ak(kk[0], kk[1]);
      return Ik.iUtc(kk[0], 4 * kk[1], 4), ek
    }

    function ik() {
      const kk = Ik.v3ce();
      var ek = Ak(kk[0], kk[1]);
      return Ik.iUtc(kk[0], 4 * kk[1], 4), ek
    }

    function Gk() {
      Ik.cobC()
    }

    function Vk(kk, ek, Ck, Xk, Sk) {
      let Tk, wk;
      try {
        const Vk = Mk(kk, Ik.TEJA),
          Yk = tk,
          dk = rk(ek, Ik.TEJA),
          uk = tk,
          Kk = Mk(Ck, Ik.TEJA),
          Qk = tk,
          Jk = rk(Xk, Ik.TEJA),
          Pk = tk,
          xk = function(kk, ek) {
            const Ck = ek(1 * kk.length, 1) >>> 0;
            return Zk().set(kk, Ck / 1), tk = kk.length, Ck
          }(Sk, Ik.TEJA),
          ck = tk,
          Ak = Ik.kdaC(Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk, ck);
        var ik = Ak[0],
          Gk = Ak[1];
        if (Ak[3]) throw ik = 0, Gk = 0, jk(Ak[2]);
        return Tk = ik, wk = Gk, lk(ik, Gk)
      } finally {
        Ik.iUtc(Tk, wk, 1)
      }
    }

    function Yk() {
      let kk, ek;
      try {
        const Ck = Ik.raUe();
        return kk = Ck[0], ek = Ck[1], lk(Ck[0], Ck[1])
      } finally {
        Ik.iUtc(kk, ek, 1)
      }
    }

    function dk(kk) {
      let ek, Ck;
      try {
        const Tk = Ik.J4Os(kk);
        var Xk = Tk[0],
          Sk = Tk[1];
        if (Tk[3]) throw Xk = 0, Sk = 0, jk(Tk[2]);
        return ek = Xk, Ck = Sk, lk(Xk, Sk)
      } finally {
        Ik.iUtc(ek, Ck, 1)
      }
    }

    function uk() {
      return Ik.aUqB() >>> 0
    }

    function Kk() {
      let kk, ek;
      try {
        const Ck = Ik.uoJJ();
        return kk = Ck[0], ek = Ck[1], lk(Ck[0], Ck[1])
      } finally {
        Ik.iUtc(kk, ek, 1)
      }
    }

    function Qk(kk, ek) {
      let Ck, Xk;
      try {
        const wk = Mk(kk, Ik.TEJA),
          ik = tk,
          Gk = rk(ek, Ik.TEJA),
          Vk = tk,
          Yk = Ik.eFTH(wk, ik, Gk, Vk);
        var Sk = Yk[0],
          Tk = Yk[1];
        if (Yk[3]) throw Sk = 0, Tk = 0, jk(Yk[2]);
        return Ck = Sk, Xk = Tk, lk(Sk, Tk)
      } finally {
        Ik.iUtc(Ck, Xk, 1)
      }
    }

    function Jk(kk) {
      let ek, Ck;
      try {
        const Tk = Ik.AO40(ck(kk));
        var Xk = Tk[0],
          Sk = Tk[1];
        if (Tk[3]) throw Xk = 0, Sk = 0, jk(Tk[2]);
        return ek = Xk, Ck = Sk, lk(Xk, Sk)
      } finally {
        Ik.iUtc(ek, Ck, 1)
      }
    }

    function Pk() {
      return {
        __proto__: null,
        xXw5: {
          __proto__: null,
          g9Gn: function(kk, ek) {
            return ck(Error(lk(kk, ek)))
          },
          IDhB: function(kk) {
            return null === ak(kk)
          },
          z33q: function(kk) {
            return "string" === typeof ak(kk)
          },
          SpuS: function(kk, ek) {
            const Ck = ak(ek),
              Xk = "string" === typeof Ck ? Ck : void 0;
            var Sk, Tk = void 0 === (Sk = Xk) || null === Sk ? 0 : function(kk, ek, Ck) {
                if (void 0 === Ck) {
                  const Ck = Dk.encode(kk),
                    Xk = ek(Ck.length, 1) >>> 0;
                  return Zk().subarray(Xk, Xk + Ck.length).set(Ck), tk = Ck.length, Xk
                }
                let Xk = kk.length,
                  Sk = ek(Xk, 1) >>> 0;
                const Tk = Zk();
                let wk = 0;
                for (; wk < Xk; wk++) {
                  const ek = kk.charCodeAt(wk);
                  if (ek > 127) break;
                  Tk[Sk + wk] = ek
                }
                if (wk !== Xk) {
                  0 !== wk && (kk = kk.slice(wk)), Sk = Ck(Sk, Xk, Xk = wk + 3 * kk.length, 1) >>> 0;
                  const ek = Zk().subarray(Sk + wk, Sk + Xk);
                  wk += Dk.encodeInto(kk, ek).written, Sk = Ck(Sk, Xk, wk, 1) >>> 0
                }
                return tk = wk, Sk
              }(Xk, Ik.TEJA, Ik.GDOx),
              wk = tk;
            Rk().setInt32(kk + 4, wk, !0), Rk().setInt32(kk + 0, Tk, !0)
          },
          ZkJP: function(kk, ek) {
            throw new Error(lk(kk, ek))
          },
          ixPf: function(kk, ek) {
            return ak(kk).charCodeAt(ek >>> 0)
          },
          v2Qy: function(kk, ek) {
            console.error(lk(kk, ek))
          },
          MPiw: function(kk) {
            return ak(kk).length
          },
          Do2O: function(kk, ek) {
            return ck(lk(kk, ek))
          },
          OeWD: function(kk) {
            jk(kk)
          }
        }
      }
    }
    Symbol.dispose && (Sk.prototype[Symbol.dispose] = Sk.prototype.free);
    const xk = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((kk => Ik.F2qc(kk, 1)));

    function ck(kk) {
      bk === qk.length && qk.push(qk.length + 1);
      const ek = bk;
      return bk = qk[ek], qk[ek] = kk, ek
    }

    function Ak(kk, ek) {
      kk >>>= 0;
      const Ck = Rk(),
        Xk = [];
      for (let Sk = kk; Sk < kk + 4 * ek; Sk += 4) Xk.push(jk(Ck.getUint32(Sk, !0)));
      return Xk
    }

    function yk(kk, ek) {
      return kk >>>= 0, Zk().subarray(kk / 1, kk / 1 + ek)
    }
    let Uk = null;

    function Rk() {
      return null !== Uk && Uk.buffer === Ik.memory.buffer || (Uk = new DataView(Ik.memory.buffer)), Uk
    }

    function lk(kk, ek) {
      return function(kk, ek) {
        hk += ek, hk >= zk && (Lk = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Lk.decode(), hk = ek);
        return Lk.decode(Zk().subarray(kk, kk + ek))
      }(kk >>> 0, ek)
    }
    let pk = null;
    let nk = null;
    let fk = null;

    function Zk() {
      return null !== fk && 0 !== fk.byteLength || (fk = new Uint8Array(Ik.memory.buffer)), fk
    }

    function ak(kk) {
      return qk[kk]
    }
    let qk = new Array(1024).fill(void 0);
    qk.push(void 0, null, !0, !1);
    let bk = qk.length;

    function rk(kk, ek) {
      const Ck = ek(4 * kk.length, 4) >>> 0;
      return (null !== nk && 0 !== nk.byteLength || (nk = new Uint32Array(Ik.memory.buffer)), nk).set(kk, Ck / 4), tk = kk.length, Ck
    }

    function Mk(kk, ek) {
      const Ck = ek(4 * kk.length, 4) >>> 0,
        Xk = Rk();
      for (let Sk = 0; Sk < kk.length; Sk++) Xk.setUint32(Ck + 4 * Sk, ck(kk[Sk]), !0);
      return tk = kk.length, Ck
    }

    function jk(kk) {
      const ek = ak(kk);
      return function(kk) {
        kk < 1028 || (qk[kk] = bk, bk = kk)
      }(kk), ek
    }
    let Lk = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Lk.decode();
    const zk = 2146435072;
    let hk = 0;
    const Dk = new TextEncoder;
    "encodeInto" in Dk || (Dk.encodeInto = function(kk, ek) {
      const Ck = Dk.encode(kk);
      return ek.set(Ck), {
        read: kk.length,
        written: Ck.length
      }
    });
    let Ek, sk, Ik, tk = 0;

    function Wk(kk, ek) {
      return sk = kk, Ik = kk.exports, Ek = ek, Uk = null, pk = null, nk = null, fk = null, Ik.eoce(), Ik
    }

    function Hk(kk) {
      if (void 0 !== Ik) return Ik;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ek = Pk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return Wk(new WebAssembly.Instance(kk, ek), kk)
    }
    async function vk(kk) {
      if (void 0 !== Ik) return Ik;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module_or_path: kk
      } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ek = Pk();
      ("string" === typeof kk || "function" === typeof Request && kk instanceof Request || "function" === typeof URL && kk instanceof URL) && (kk = fetch(kk));
      const {
        instance: Ck,
        module: Xk
      } = await async function(kk, ek) {
        if ("function" === typeof Response && kk instanceof Response) {
          if (!kk.ok) throw new Error(`failed to fetch Wasm: ${kk.status} ${kk.statusText} fetching '${kk.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(kk, ek)
          } catch (Ck) {
            if (! function(kk) {
                switch (kk) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(kk.type) || "application/wasm" === kk.headers.get("Content-Type")) throw Ck;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Ck)
          }
          const Xk = await kk.arrayBuffer();
          return await WebAssembly.instantiate(Xk, ek)
        } {
          const Ck = await WebAssembly.instantiate(kk, ek);
          return Ck instanceof WebAssembly.Instance ? {
            instance: Ck,
            module: kk
          } : Ck
        }
      }(await kk, ek);
      return Wk(Ck, Xk)
    }
    var mk = Ck(3577),
      Ok = Ck(11170);
    class gk extends Error {
      stage;
      constructor(kk, ek) {
        super((0, mk.z)(kk, ek), {
          cause: ek
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = kk
      }
    }
    let Nk = null,
      Bk = null;

    function Fk() {
      return Nk ? Promise.resolve(Nk) : (Bk || (Bk = async function() {
        let kk;
        try {
          kk = await (0, mk.A)(new Ck.U(Ck(11174)), (0, Ok.e)("bloxd_wasm_shader_pack", "optional"))
        } catch (ek) {
          throw new gk((0, mk.I)(ek), ek)
        }
        try {
          await vk({
            module_or_path: kk
          })
        } catch (ek) {
          throw new gk("instantiate", ek)
        }
        return Nk = Xk, Nk
      }(), Bk.then(void 0, (() => {
        Bk = null
      }))), Bk)
    }
    var ke = Ck(11183);

    function ee(kk) {
      let [ek, Ck, Xk, Sk] = kk;
      const Tk = {
        file: ek,
        line: Ck,
        message: Xk
      };
      return Sk && (Tk.variants = Sk.map(ke.n)), Tk
    }

    function Ce(kk) {
      return JSON.parse(kk).map(ee)
    }

    function Xe(kk, ek) {
      if (!Number.isInteger(kk) || kk < 0 || kk > 4294967295) throw new Error(`${ek} ${kk} is not a whole number from 0 to 4294967295`);
      return kk
    }

    function Se(kk) {
      return [kk.named.map((kk => kk.name)), Uint32Array.from(kk.named, (kk => Xe(kk.id, "Texture ID")))]
    }
    const oe = new WeakMap;
    const Te = new WeakMap,
      we = new WeakSet;

    function ie(kk, ek) {
      if (we.has(kk)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return ek()
      } catch (Ck) {
        throw Ck instanceof WebAssembly.RuntimeError && we.add(kk), Ck
      }
    }

    function Ge(kk) {
      let ek = Te.get(kk);
      if (!ek) {
        let Ck, Xk;
        ek = {
          Wm: (ek, Ck) => ie(kk, (() => function(kk, ek, Ck) {
            const Xk = kk.Wm(ek.map((kk => kk.path)), ek.map((kk => kk.source)), ...Se(Ck), Ck.aliases.map((kk => kk.name)), Ck.aliases.map((kk => kk.texture)), Ck.aliases.map((kk => kk.kind)));
            let Sk = !1;
            try {
              const kk = Xk.validationModuleCodes,
                ek = Array.from(Xk.validationModuleKeys, ((ek, Ck) => ({
                  key: (0, ke.n)(ek),
                  code: kk[Ck]
                }))),
                Ck = {
                  errors: Ce(Xk.yCk),
                  offInStrict: Ce(Xk.RCk),
                  warnings: Ce(Xk.lCk),
                  variants: (0, ke.h)(Xk),
                  validationModules: ek,
                  features: Xk.features
                };
              return ek.forEach(((kk, ek) => {
                oe.set(kk, {
                  pack: Xk,
                  index: ek
                })
              })), Sk = ek.length > 0, Ck
            } finally {
              Sk || Xk.free()
            }
          }(kk, ek, Ck))),
          mapValidationMessage: (ek, Ck) => {
            const Xk = oe.get(ek);
            if (!Xk) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return ee(JSON.parse(ie(kk, (() => Xk.pack.mapValidationMessage(Xk.index, Ck.lineNum, Ck.linePos, Ck.message, Ck.type)))))
          },
          kN: ek => ie(kk, (() => function(kk, ek) {
            const Ck = new Int32Array(ek.length),
              Xk = [];
            return ek.forEach(((kk, ek) => {
              Ck[ek] = kk.variants ? kk.variants.length : -1;
              for (const Ck of kk.variants ?? []) Xk.push((0, ke.k)(Ck))
            })), Ce(kk.kN(ek.map((kk => kk.file)), Uint32Array.from(ek, (kk => Xe(kk.line, "Diagnostic line"))), ek.map((kk => kk.message)), Ck, Uint8Array.from(Xk)))
          }(kk, ek))),
          lE: ek => ie(kk, (() => kk.lE(...Se(ek)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Ck ??= ie(kk, (() => kk.cCk())), Ck
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Xk ??= ie(kk, (() => {
              const ek = kk.JCk();
              return kk.QCk().map(((kk, Ck) => ({
                path: kk,
                source: ek[Ck]
              })))
            })), Xk
          },
          ACk: ek => ie(kk, (() => kk.ACk(ek))),
          resolveHeader: ek => ie(kk, (() => kk.xCk((0, ke.k)(ek)))),
          PCk: () => ie(kk, (() => kk.PCk()))
        }, Te.set(kk, ek)
      }
      return ek
    }
    var Ve = Ck(6865),
      Ye = Ck(990),
      de = Ck(11176);
    const ue = "bloxdShaderPackWasmFailureReported";
    let Ke = null;

    function Qe() {
      return Ke ??= async function() {
        if ("undefined" === typeof WebAssembly) return Je("unsupported", "This browser has no WebAssembly"), null;
        const kk = (0, de.b)().then((() => !0), (kk => (console.error("Could not load the shader pack textures, so shader packs can't run", kk), !1)));
        try {
          await (0, Ye.k)();
          const ek = await async function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fk;
            return Ge(await kk())
          }();
          return await kk ? ek : null
        } catch (ek) {
          const kk = ek instanceof Error ? ek.message : String(ek);
          return Je(Ve.e[ek instanceof gk ? ek.stage : "instantiate"], kk), null
        }
      }(), Ke
    }

    function Je(kk, ek) {
      (0, Ve.m)(ue, `Shader pack wasm ${kk}, so shader packs can't run: ${ek}`, ek, `shader_pack_${kk}`)
    }
  },
  11174: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/bloxd_wasm_shader_pack_bg.d377beaca69e91570e20.wasm"
  },
  11170: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(3577);
    const Sk = {
      bloxd_wasm: () => "cd6b65ef8eb1bb525436170e82a613fdef2fff4e1605b43996409ba184d6341f",
      bloxd_wasm_client: () => "e8e8a939e9f021a7f5cb93f2705dc54df721e1ba0bfdf1e28b443f60d88d1ee1",
      bloxd_wasm_workers: () => "7a5fba7941cde981cad57abd31125168ce979e34181722c87450787f51820cda",
      bloxd_wasm_models: () => "09c721fc042ff4097c6a5bc0760d74e2cb7cc16a6d8f5606feb26e2cc79c67ea",
      bloxd_wasm_webgpu: () => "b4d4a9337baeb03c413a5f17b4d005ab0db51da7fad5406f5c777764ab9af8d7",
      bloxd_wasm_webgl: () => "e02289e51d56dc99bea9bb587ab7582d2634f1f415c2dc4689cb681fa39bb5e7",
      bloxd_wasm_webgl1: () => "5bbaccf108313fa647c671324e5e13aececfb33a2e0d9e8615bcc12e618ee86c",
      bloxd_wasm_replay: () => "07fef42ee00d9658f761eb51f4011369097de41bdc50d761ab5b169a8574d958",
      bloxd_wasm_recorder: () => "696de35c07f370411cdc9f148fdd0e34b294f5f92401a492c759f6973ba0ff83",
      bloxd_wasm_anim: () => "c2847c50c0e045f375a2bb175de4b996f82cd196b8fc5112878584a23c4de6ba",
      bloxd_wasm_textures: () => "cb9a89af62fa37a3f763251f9980fc1ad48591d82455f98f3a6960d3a8763cc3",
      bloxd_wasm_shader_pack: () => "741492660518dcdeea4eacabb78f0ddc435b5ec69cd94689c639dfd11667ea40"
    };
    var Tk = Ck(8340);

    function wk(kk, ek) {
      const Ck = Object.prototype.hasOwnProperty.call(Sk, kk) ? Sk[kk]() : void 0;
      if (void 0 !== Ck) return {
        sha256: Ck,
        onMismatch: () => {
          (0, Tk.k)(kk, ek)
        },
        onReloaded: () => {
          (0, Tk.k)(kk, "reload")
        }
      };
      throw new Xk.h(`${kk} has no release digest, so this build refuses it`)
    }
  },
  11183: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ak,
      h: () => qk,
      k: () => nk,
      n: () => pk
    });
    var Xk = Ck(6484);
    const Sk = 8,
      Tk = 3,
      wk = 1,
      ik = 2,
      Gk = 4,
      Vk = 8,
      Yk = 16,
      dk = 32,
      uk = 64,
      Kk = 128,
      Qk = 256,
      Jk = 512,
      Pk = 1024,
      xk = 2048,
      ck = 4096,
      Ak = 16384,
      yk = 32768,
      Uk = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Xk.n, Xk.k];

    function Rk(kk) {
      if (!kk) return 0;
      const ek = Uk.indexOf(kk);
      if (ek <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
      return ek
    }

    function lk(kk) {
      if (0 === kk) return null;
      const ek = Uk[kk];
      if (void 0 === ek) throw new Error(`${kk} is not a shader pack hook function id`);
      return ek
    }

    function pk(kk) {
      const ek = Xk.c.length;
      return {
        strict: kk >= ek,
        program: Xk.c[kk % ek]
      }
    }

    function nk(kk) {
      return Number(kk.strict) * Xk.c.length + Xk.c.indexOf(kk.program)
    }

    function fk(kk) {
      return "" === kk ? [] : kk.split(" ")
    }

    function Zk(kk) {
      if (null === kk) return 0;
      if (kk === Xk.n) return Qk;
      if (kk === Xk.k) return Jk;
      throw new Error(`"${kk}" is not what bloxdSky calls`)
    }

    function ak(kk) {
      const ek = {
        variantFlags: new Uint16Array(Sk),
        hooks: new Uint8Array(Sk * Tk),
        moduleCodes: Array(Sk).fill(""),
        reads: Array(2 * Sk).fill("")
      };
      for (const Ck of kk) {
        const kk = nk(Ck.key),
          Xk = (kk, ek) => null === Ck.hooks.surface || Ck.reads.fragment.includes(kk) ? 0 : ek;
        ek.variantFlags[kk] = (Ck.sceneDepth ? wk : 0) | (Ck.movesVertices ? ik : 0) | (Ck.sunShadow ? Gk : 0) | (Ck.airShadow ? Vk : 0) | (Ck.discards ? Yk : 0) | Xk("localPosition", dk) | Xk("enchantSpeed", uk) | Xk("enchantTier", Kk) | Zk(Ck.sky) | (Ck.noise ? Pk : 0) | (Ck.stars ? xk : 0) | (Ck.fogsLast ? ck : 0) | (Ck.texel ? Ak : 0) | (Ck.skyCells ? yk : 0), ek.hooks[kk * Tk] = Rk(Ck.hooks.vertex), ek.hooks[kk * Tk + 1] = Rk(Ck.hooks.surface), ek.hooks[kk * Tk + 2] = Rk(Ck.hooks.light), ek.moduleCodes[kk] = Ck.moduleCode, ek.reads[2 * kk] = Ck.reads.vertex.join(" "), ek.reads[2 * kk + 1] = Ck.reads.fragment.join(" ")
      }
      if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
        const Ck = Array(Sk).fill("");
        for (const ek of kk) Ck[nk(ek.key)] = ek.retryModuleCode ?? "";
        ek.moduleCodes.push(...Ck)
      }
      return ek
    }

    function qk(kk) {
      const {
        hooks: ek,
        moduleCodes: Ck,
        reads: dk
      } = kk;
      return Array.from(kk.variantFlags, ((kk, uk) => {
        const Kk = uk * Tk,
          Uk = Ck[Sk + uk];
        return {
          key: pk(uk),
          hooks: {
            vertex: lk(ek[Kk]),
            surface: lk(ek[Kk + 1]),
            light: lk(ek[Kk + 2])
          },
          moduleCode: Ck[uk],
          sceneDepth: 0 !== (kk & wk),
          sunShadow: 0 !== (kk & Gk),
          airShadow: 0 !== (kk & Vk),
          movesVertices: 0 !== (kk & ik),
          discards: 0 !== (kk & Yk),
          sky: 0 !== (kk & Qk) ? Xk.n : 0 !== (kk & Jk) ? Xk.k : null,
          noise: 0 !== (kk & Pk),
          stars: 0 !== (kk & xk),
          fogsLast: 0 !== (kk & ck),
          texel: 0 !== (kk & Ak),
          skyCells: 0 !== (kk & yk),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Ck[uk]),
          reads: {
            vertex: fk(dk[2 * uk]),
            fragment: fk(dk[2 * uk + 1])
          },
          ...Uk ? {
            retryModuleCode: Uk
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);