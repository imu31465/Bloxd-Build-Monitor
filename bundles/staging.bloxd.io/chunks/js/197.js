export const id = 197;
export const ids = [197];
export const modules = {
  10111: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      loadPageShaderPackCompiler: () => LR
    });
    var rk = {};
    jk.r(rk), jk.d(rk, {
      gM: () => Yk,
      lN: () => Qk,
      default: () => mk,
      R7: () => wk,
      N7: () => Tk,
      initSync: () => Pk,
      Or: () => ck,
      qN: () => yk,
      Z2: () => Uk,
      q4: () => Ak,
      WH: () => Ck,
      o4: () => Ek,
      pN: () => Gk,
      W4: () => Lk
    });
    class Yk {
      static __wrap(kk) {
        const Rk = Object.create(Yk.prototype);
        return Rk.__wbg_ptr = kk, bk.register(Rk, Rk.__wbg_ptr, Rk), Rk
      }
      __destroy_into_raw() {
        const kk = this.__wbg_ptr;
        return this.__wbg_ptr = 0, bk.unregister(this), kk
      }
      free() {
        const kk = this.__destroy_into_raw();
        Vk.hzKk(kk, 0)
      }
      get O4() {
        let kk, Rk;
        try {
          const jk = Vk.rwnv(this.__wbg_ptr);
          return kk = jk[0], Rk = jk[1], qk(jk[0], jk[1])
        } finally {
          Vk.csFJ(kk, Rk, 1)
        }
      }
      get features() {
        const kk = Vk.oc7I(this.__wbg_ptr);
        var Rk = Ik(kk[0], kk[1]);
        return Vk.csFJ(kk[0], 4 * kk[1], 4), Rk
      }
      get hooks() {
        const kk = Vk.Wt5J(this.__wbg_ptr);
        var Rk = dk(kk[0], kk[1]).slice();
        return Vk.csFJ(kk[0], 1 * kk[1], 1), Rk
      }
      mapValidationMessage(kk, Rk, jk, rk, Yk) {
        let Qk, wk;
        try {
          const yk = Vk.i841(this.__wbg_ptr, kk, Rk, jk, Bk(rk), Bk(Yk));
          var Tk = yk[0],
            ck = yk[1];
          if (yk[3]) throw Tk = 0, ck = 0, Xk(yk[2]);
          return Qk = Tk, wk = ck, qk(Tk, ck)
        } finally {
          Vk.csFJ(Qk, wk, 1)
        }
      }
      get moduleCodes() {
        const kk = Vk.Nqr8(this.__wbg_ptr);
        var Rk = Ik(kk[0], kk[1]);
        return Vk.csFJ(kk[0], 4 * kk[1], 4), Rk
      }
      get k_() {
        let kk, Rk;
        try {
          const jk = Vk.k3mD(this.__wbg_ptr);
          return kk = jk[0], Rk = jk[1], qk(jk[0], jk[1])
        } finally {
          Vk.csFJ(kk, Rk, 1)
        }
      }
      get reads() {
        const kk = Vk.EgT3(this.__wbg_ptr);
        var Rk = Ik(kk[0], kk[1]);
        return Vk.csFJ(kk[0], 4 * kk[1], 4), Rk
      }
      get validationModuleCodes() {
        const kk = Vk.BEbR(this.__wbg_ptr);
        var Rk = Ik(kk[0], kk[1]);
        return Vk.csFJ(kk[0], 4 * kk[1], 4), Rk
      }
      get validationModuleKeys() {
        const kk = Vk.dO6S(this.__wbg_ptr);
        var Rk = dk(kk[0], kk[1]).slice();
        return Vk.csFJ(kk[0], 1 * kk[1], 1), Rk
      }
      get variantFlags() {
        const kk = Vk.oStG(this.__wbg_ptr);
        var Rk, jk, rk = (Rk = kk[0], jk = kk[1], Rk >>>= 0, (null !== nk && 0 !== nk.byteLength || (nk = new Uint16Array(Vk.memory.buffer)), nk).subarray(Rk / 2, Rk / 2 + jk)).slice();
        return Vk.csFJ(kk[0], 2 * kk[1], 2), rk
      }
      get R_() {
        let kk, Rk;
        try {
          const jk = Vk.zRVi(this.__wbg_ptr);
          return kk = jk[0], Rk = jk[1], qk(jk[0], jk[1])
        } finally {
          Vk.csFJ(kk, Rk, 1)
        }
      }
    }

    function Qk(kk, Rk, jk, rk, Qk, wk, Tk) {
      const ck = tk(kk, Vk.rz5Q),
        yk = sk,
        Uk = tk(Rk, Vk.rz5Q),
        Ak = sk,
        Ck = tk(jk, Vk.rz5Q),
        Ek = sk,
        Gk = Zk(rk, Vk.rz5Q),
        Lk = sk,
        Dk = tk(Qk, Vk.rz5Q),
        bk = sk,
        Bk = tk(wk, Vk.rz5Q),
        Ik = sk,
        dk = tk(Tk, Vk.rz5Q),
        lk = sk,
        Sk = Vk.ZJ1A(ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk, Bk, Ik, dk, lk);
      if (Sk[2]) throw Xk(Sk[1]);
      return Yk.__wrap(Sk[0])
    }

    function wk() {
      const kk = Vk.RFDv();
      var Rk = Ik(kk[0], kk[1]);
      return Vk.csFJ(kk[0], 4 * kk[1], 4), Rk
    }

    function Tk() {
      const kk = Vk.MySH();
      var Rk = Ik(kk[0], kk[1]);
      return Vk.csFJ(kk[0], 4 * kk[1], 4), Rk
    }

    function ck() {
      Vk.rP2p()
    }

    function yk(kk, Rk, jk, rk, Yk) {
      let Qk, wk;
      try {
        const yk = tk(kk, Vk.rz5Q),
          Uk = sk,
          Ak = Zk(Rk, Vk.rz5Q),
          Ck = sk,
          Ek = tk(jk, Vk.rz5Q),
          Gk = sk,
          Lk = Zk(rk, Vk.rz5Q),
          Dk = sk,
          bk = function(kk, Rk) {
            const jk = Rk(1 * kk.length, 1) >>> 0;
            return pk().set(kk, jk / 1), sk = kk.length, jk
          }(Yk, Vk.rz5Q),
          Bk = sk,
          Ik = Vk.q0lb(yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk, Bk);
        var Tk = Ik[0],
          ck = Ik[1];
        if (Ik[3]) throw Tk = 0, ck = 0, Xk(Ik[2]);
        return Qk = Tk, wk = ck, qk(Tk, ck)
      } finally {
        Vk.csFJ(Qk, wk, 1)
      }
    }

    function Uk() {
      let kk, Rk;
      try {
        const jk = Vk.UlQJ();
        return kk = jk[0], Rk = jk[1], qk(jk[0], jk[1])
      } finally {
        Vk.csFJ(kk, Rk, 1)
      }
    }

    function Ak(kk) {
      let Rk, jk;
      try {
        const Qk = Vk.qMVw(kk);
        var rk = Qk[0],
          Yk = Qk[1];
        if (Qk[3]) throw rk = 0, Yk = 0, Xk(Qk[2]);
        return Rk = rk, jk = Yk, qk(rk, Yk)
      } finally {
        Vk.csFJ(Rk, jk, 1)
      }
    }

    function Ck() {
      return Vk.y3zK() >>> 0
    }

    function Ek() {
      let kk, Rk;
      try {
        const jk = Vk.zS86();
        return kk = jk[0], Rk = jk[1], qk(jk[0], jk[1])
      } finally {
        Vk.csFJ(kk, Rk, 1)
      }
    }

    function Gk(kk, Rk) {
      let jk, rk;
      try {
        const wk = tk(kk, Vk.rz5Q),
          Tk = sk,
          ck = Zk(Rk, Vk.rz5Q),
          yk = sk,
          Uk = Vk.R9Xz(wk, Tk, ck, yk);
        var Yk = Uk[0],
          Qk = Uk[1];
        if (Uk[3]) throw Yk = 0, Qk = 0, Xk(Uk[2]);
        return jk = Yk, rk = Qk, qk(Yk, Qk)
      } finally {
        Vk.csFJ(jk, rk, 1)
      }
    }

    function Lk(kk) {
      let Rk, jk;
      try {
        const Qk = Vk.uIuh(Bk(kk));
        var rk = Qk[0],
          Yk = Qk[1];
        if (Qk[3]) throw rk = 0, Yk = 0, Xk(Qk[2]);
        return Rk = rk, jk = Yk, qk(rk, Yk)
      } finally {
        Vk.csFJ(Rk, jk, 1)
      }
    }

    function Dk() {
      return {
        __proto__: null,
        j8Nu: {
          __proto__: null,
          dzBu: function(kk, Rk) {
            return Bk(Error(qk(kk, Rk)))
          },
          o7JH: function(kk) {
            return null === zk(kk)
          },
          pIlW: function(kk) {
            return "string" === typeof zk(kk)
          },
          ZATh: function(kk, Rk) {
            const jk = zk(Rk),
              rk = "string" === typeof jk ? jk : void 0;
            var Yk, Qk = void 0 === (Yk = rk) || null === Yk ? 0 : function(kk, Rk, jk) {
                if (void 0 === jk) {
                  const jk = vk.encode(kk),
                    rk = Rk(jk.length, 1) >>> 0;
                  return pk().subarray(rk, rk + jk.length).set(jk), sk = jk.length, rk
                }
                let rk = kk.length,
                  Yk = Rk(rk, 1) >>> 0;
                const Qk = pk();
                let wk = 0;
                for (; wk < rk; wk++) {
                  const Rk = kk.charCodeAt(wk);
                  if (Rk > 127) break;
                  Qk[Yk + wk] = Rk
                }
                if (wk !== rk) {
                  0 !== wk && (kk = kk.slice(wk)), Yk = jk(Yk, rk, rk = wk + 3 * kk.length, 1) >>> 0;
                  const Rk = pk().subarray(Yk + wk, Yk + rk);
                  wk += vk.encodeInto(kk, Rk).written, Yk = jk(Yk, rk, wk, 1) >>> 0
                }
                return sk = wk, Yk
              }(rk, Vk.rz5Q, Vk.LgyD),
              wk = sk;
            Sk().setInt32(kk + 4, wk, !0), Sk().setInt32(kk + 0, Qk, !0)
          },
          cTfg: function(kk, Rk) {
            throw new Error(qk(kk, Rk))
          },
          PeiY: function(kk, Rk) {
            return zk(kk).charCodeAt(Rk >>> 0)
          },
          xBzp: function(kk, Rk) {
            console.error(qk(kk, Rk))
          },
          MkJ9: function(kk) {
            return zk(kk).length
          },
          JGED: function(kk, Rk) {
            return Bk(qk(kk, Rk))
          },
          I9sr: function(kk) {
            Xk(kk)
          }
        }
      }
    }
    Symbol.dispose && (Yk.prototype[Symbol.dispose] = Yk.prototype.free);
    const bk = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((kk => Vk.hzKk(kk, 1)));

    function Bk(kk) {
      Hk === Fk.length && Fk.push(Fk.length + 1);
      const Rk = Hk;
      return Hk = Fk[Rk], Fk[Rk] = kk, Rk
    }

    function Ik(kk, Rk) {
      kk >>>= 0;
      const jk = Sk(),
        rk = [];
      for (let Yk = kk; Yk < kk + 4 * Rk; Yk += 4) rk.push(Xk(jk.getUint32(Yk, !0)));
      return rk
    }

    function dk(kk, Rk) {
      return kk >>>= 0, pk().subarray(kk / 1, kk / 1 + Rk)
    }
    let lk = null;

    function Sk() {
      return null !== lk && lk.buffer === Vk.memory.buffer || (lk = new DataView(Vk.memory.buffer)), lk
    }

    function qk(kk, Rk) {
      return function(kk, Rk) {
        Nk += Rk, Nk >= Jk && (xk = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), xk.decode(), Nk = Rk);
        return xk.decode(pk().subarray(kk, kk + Rk))
      }(kk >>> 0, Rk)
    }
    let nk = null;
    let Kk = null;
    let ak = null;

    function pk() {
      return null !== ak && 0 !== ak.byteLength || (ak = new Uint8Array(Vk.memory.buffer)), ak
    }

    function zk(kk) {
      return Fk[kk]
    }
    let Fk = new Array(1024).fill(void 0);
    Fk.push(void 0, null, !0, !1);
    let Hk = Fk.length;

    function Zk(kk, Rk) {
      const jk = Rk(4 * kk.length, 4) >>> 0;
      return (null !== Kk && 0 !== Kk.byteLength || (Kk = new Uint32Array(Vk.memory.buffer)), Kk).set(kk, jk / 4), sk = kk.length, jk
    }

    function tk(kk, Rk) {
      const jk = Rk(4 * kk.length, 4) >>> 0,
        rk = Sk();
      for (let Yk = 0; Yk < kk.length; Yk++) rk.setUint32(jk + 4 * Yk, Bk(kk[Yk]), !0);
      return sk = kk.length, jk
    }

    function Xk(kk) {
      const Rk = zk(kk);
      return function(kk) {
        kk < 1028 || (Fk[kk] = Hk, Hk = kk)
      }(kk), Rk
    }
    let xk = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    xk.decode();
    const Jk = 2146435072;
    let Nk = 0;
    const vk = new TextEncoder;
    "encodeInto" in vk || (vk.encodeInto = function(kk, Rk) {
      const jk = vk.encode(kk);
      return Rk.set(jk), {
        read: kk.length,
        written: jk.length
      }
    });
    let fk, ik, Vk, sk = 0;

    function uk(kk, Rk) {
      return ik = kk, Vk = kk.exports, fk = Rk, lk = null, nk = null, Kk = null, ak = null, Vk.APlY(), Vk
    }

    function Pk(kk) {
      if (void 0 !== Vk) return Vk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Rk = Dk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return uk(new WebAssembly.Instance(kk, Rk), kk)
    }
    async function mk(kk) {
      if (void 0 !== Vk) return Vk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module_or_path: kk
      } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Rk = Dk();
      ("string" === typeof kk || "function" === typeof Request && kk instanceof Request || "function" === typeof URL && kk instanceof URL) && (kk = fetch(kk));
      const {
        instance: jk,
        module: rk
      } = await async function(kk, Rk) {
        if ("function" === typeof Response && kk instanceof Response) {
          if (!kk.ok) throw new Error(`failed to fetch Wasm: ${kk.status} ${kk.statusText} fetching '${kk.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(kk, Rk)
          } catch (jk) {
            if (! function(kk) {
                switch (kk) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(kk.type) || "application/wasm" === kk.headers.get("Content-Type")) throw jk;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", jk)
          }
          const rk = await kk.arrayBuffer();
          return await WebAssembly.instantiate(rk, Rk)
        } {
          const jk = await WebAssembly.instantiate(kk, Rk);
          return jk instanceof WebAssembly.Instance ? {
            instance: jk,
            module: kk
          } : jk
        }
      }(await kk, Rk);
      return uk(jk, rk)
    }
    var hk = jk(3373),
      gk = jk(10114);
    class ek extends Error {
      stage;
      constructor(kk, Rk) {
        super((0, hk.B)(kk, Rk), {
          cause: Rk
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = kk
      }
    }
    let Wk = null,
      Ok = null;

    function Mk() {
      return Wk ? Promise.resolve(Wk) : (Ok || (Ok = async function() {
        let kk;
        try {
          kk = await (0, hk.D)(new jk.U(jk(10120)), (0, gk.d)("bloxd_wasm_shader_pack", "optional"))
        } catch (Rk) {
          throw new ek((0, hk.F)(Rk), Rk)
        }
        try {
          await mk({
            module_or_path: kk
          })
        } catch (Rk) {
          throw new ek("instantiate", Rk)
        }
        return Wk = rk, Wk
      }(), Ok.then(void 0, (() => {
        Ok = null
      }))), Ok)
    }
    var kR = jk(10129);

    function RR(kk) {
      let [Rk, jk, rk, Yk] = kk;
      const Qk = {
        file: Rk,
        line: jk,
        message: rk
      };
      return Yk && (Qk.variants = Yk.map(kR.o)), Qk
    }

    function jR(kk) {
      return JSON.parse(kk).map(RR)
    }

    function rR(kk, Rk) {
      if (!Number.isInteger(kk) || kk < 0 || kk > 4294967295) throw new Error(`${Rk} ${kk} is not a whole number from 0 to 4294967295`);
      return kk
    }

    function YR(kk) {
      return [kk.named.map((kk => kk.name)), Uint32Array.from(kk.named, (kk => rR(kk.id, "Texture ID")))]
    }
    const QR = new WeakMap;
    const wR = new WeakMap,
      TR = new WeakSet;

    function cR(kk, Rk) {
      if (TR.has(kk)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Rk()
      } catch (jk) {
        throw jk instanceof WebAssembly.RuntimeError && TR.add(kk), jk
      }
    }

    function yR(kk) {
      let Rk = wR.get(kk);
      if (!Rk) {
        let jk, rk;
        Rk = {
          lN: (Rk, jk) => cR(kk, (() => function(kk, Rk, jk) {
            const rk = kk.lN(Rk.map((kk => kk.path)), Rk.map((kk => kk.source)), ...YR(jk), jk.aliases.map((kk => kk.name)), jk.aliases.map((kk => kk.texture)), jk.aliases.map((kk => kk.kind)));
            let Yk = !1;
            try {
              const kk = rk.validationModuleCodes,
                Rk = Array.from(rk.validationModuleKeys, ((Rk, jk) => ({
                  key: (0, kR.o)(Rk),
                  code: kk[jk]
                }))),
                jk = {
                  errors: jR(rk.O4),
                  offInStrict: jR(rk.k_),
                  warnings: jR(rk.R_),
                  variants: (0, kR.h)(rk),
                  validationModules: Rk,
                  features: rk.features
                };
              return Rk.forEach(((kk, Rk) => {
                QR.set(kk, {
                  pack: rk,
                  index: Rk
                })
              })), Yk = Rk.length > 0, jk
            } finally {
              Yk || rk.free()
            }
          }(kk, Rk, jk))),
          mapValidationMessage: (Rk, jk) => {
            const rk = QR.get(Rk);
            if (!rk) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return RR(JSON.parse(cR(kk, (() => rk.pack.mapValidationMessage(rk.index, jk.lineNum, jk.linePos, jk.message, jk.type)))))
          },
          qN: Rk => cR(kk, (() => function(kk, Rk) {
            const jk = new Int32Array(Rk.length),
              rk = [];
            return Rk.forEach(((kk, Rk) => {
              jk[Rk] = kk.variants ? kk.variants.length : -1;
              for (const jk of kk.variants ?? []) rk.push((0, kR.k)(jk))
            })), jR(kk.qN(Rk.map((kk => kk.file)), Uint32Array.from(Rk, (kk => rR(kk.line, "Diagnostic line"))), Rk.map((kk => kk.message)), jk, Uint8Array.from(rk)))
          }(kk, Rk))),
          pN: Rk => cR(kk, (() => kk.pN(...YR(Rk)))),
          get SHADER_PACK_HEADER_VERSION() {
            return jk ??= cR(kk, (() => kk.o4())), jk
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return rk ??= cR(kk, (() => {
              const Rk = kk.N7();
              return kk.R7().map(((kk, jk) => ({
                path: kk,
                source: Rk[jk]
              })))
            })), rk
          },
          W4: Rk => cR(kk, (() => kk.W4(Rk))),
          resolveHeader: Rk => cR(kk, (() => kk.q4((0, kR.k)(Rk)))),
          Z2: () => cR(kk, (() => kk.Z2()))
        }, wR.set(kk, Rk)
      }
      return Rk
    }
    var UR = jk(6257),
      AR = jk(1026),
      CR = jk(5810);
    const ER = "bloxdShaderPackWasmFailureReported";
    let GR = null;

    function LR() {
      return GR ??= async function() {
        if ("undefined" === typeof WebAssembly) return DR("unsupported", "This browser has no WebAssembly"), null;
        const kk = (0, CR.e)().then((() => !0), (kk => (console.error("Could not load the shader pack textures, so shader packs can't run", kk), !1)));
        try {
          await (0, AR.k)();
          const Rk = await async function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Mk;
            return yR(await kk())
          }();
          return await kk ? Rk : null
        } catch (Rk) {
          const kk = Rk instanceof Error ? Rk.message : String(Rk);
          return DR(UR.b[Rk instanceof ek ? Rk.stage : "instantiate"], kk), null
        }
      }(), GR
    }

    function DR(kk, Rk) {
      (0, UR.h)(ER, `Shader pack wasm ${kk}, so shader packs can't run: ${Rk}`, Rk, `shader_pack_${kk}`)
    }
  },
  10120: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/bloxd_wasm_shader_pack_bg.aee0fc14bd3d64f028dc.wasm"
  },
  10114: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(3373);
    const Yk = {
      bloxd_wasm: () => "98d28265b77a5057e373a661f7a2caa0678147d4d47e3da4620a942b4ed0429d",
      bloxd_wasm_client: () => "cc40583641b5bee0d03c64c3d1a0ef81fd378238a797cf5d20d5ad6349b535f5",
      bloxd_wasm_workers: () => "14ff90a2cf0672bb8906091e2285e1c13241fb57ce88eb51e2b3d8a1fd3a9272",
      bloxd_wasm_models: () => "6b98ce6a128c9a234fc14273598ec118b7ffbe4a697bd5eb6e4c9825a9af51e1",
      bloxd_wasm_webgpu: () => "da83e0b83a9ca19a4500cdd444647d6bed25eacd5af9927dd35f47e3022aa7af",
      bloxd_wasm_webgl: () => "5cfe6f748879e889d8af50f31ee0da7ac8af4bea5e23baa841718d049a3daad8",
      bloxd_wasm_webgl1: () => "57c35e645e7655ace7a199497f3ec667b9519c2f8e40b437d5f5b147ef39391e",
      bloxd_wasm_replay: () => "3ed44889e63edad7fd7cc3effc96a628c53304f539792417fd701bd63b9b2662",
      bloxd_wasm_recorder: () => "8ba45dde72694ba340c2709962dfb03b33930b0677f76dfa4605ba8466e11f60",
      bloxd_wasm_anim: () => "4c020fadd517db97192de43dc408576a662cd60620f91da78aed06591106e044",
      bloxd_wasm_textures: () => "cb0d618701161dd5ebf7e60d031094649b287fc3147a75f27b6993cdf2df5627",
      bloxd_wasm_shader_pack: () => "afa960d6520746def8bc5c13c32ce0538aed015788e3831f5235bf0fbe83d084"
    };
    var Qk = jk(7623);

    function wk(kk, Rk) {
      const jk = Object.prototype.hasOwnProperty.call(Yk, kk) ? Yk[kk]() : void 0;
      if (void 0 !== jk) return {
        sha256: jk,
        onMismatch: () => {
          (0, Qk.o)(kk, Rk)
        },
        onReloaded: () => {
          (0, Qk.o)(kk, "reload")
        }
      };
      throw new rk.j(`${kk} has no release digest, so this build refuses it`)
    }
  },
  10129: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => pk,
      h: () => zk,
      k: () => nk,
      o: () => qk
    });
    var rk = jk(5744);
    const Yk = 8,
      Qk = 3,
      wk = 1,
      Tk = 2,
      ck = 4,
      yk = 8,
      Uk = 16,
      Ak = 32,
      Ck = 64,
      Ek = 128,
      Gk = 256,
      Lk = 512,
      Dk = 1024,
      bk = 2048,
      Bk = 16384,
      Ik = 32768,
      dk = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", rk.j, rk.h];

    function lk(kk) {
      if (!kk) return 0;
      const Rk = dk.indexOf(kk);
      if (Rk <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
      return Rk
    }

    function Sk(kk) {
      if (0 === kk) return null;
      const Rk = dk[kk];
      if (void 0 === Rk) throw new Error(`${kk} is not a shader pack hook function id`);
      return Rk
    }

    function qk(kk) {
      const Rk = rk.d.length;
      return {
        strict: kk >= Rk,
        program: rk.d[kk % Rk]
      }
    }

    function nk(kk) {
      return Number(kk.strict) * rk.d.length + rk.d.indexOf(kk.program)
    }

    function Kk(kk) {
      return "" === kk ? [] : kk.split(" ")
    }

    function ak(kk) {
      if (null === kk) return 0;
      if (kk === rk.j) return Gk;
      if (kk === rk.h) return Lk;
      throw new Error(`"${kk}" is not what bloxdSky calls`)
    }

    function pk(kk) {
      const Rk = {
        variantFlags: new Uint16Array(Yk),
        hooks: new Uint8Array(Yk * Qk),
        moduleCodes: Array(Yk).fill(""),
        reads: Array(2 * Yk).fill("")
      };
      for (const jk of kk) {
        const kk = nk(jk.key),
          rk = (kk, Rk) => null === jk.hooks.surface || jk.reads.fragment.includes(kk) ? 0 : Rk;
        Rk.variantFlags[kk] = (jk.sceneDepth ? wk : 0) | (jk.movesVertices ? Tk : 0) | (jk.sunShadow ? ck : 0) | (jk.airShadow ? yk : 0) | (jk.discards ? Uk : 0) | rk("localPosition", Ak) | rk("enchantSpeed", Ck) | rk("enchantTier", Ek) | ak(jk.sky) | (jk.noise ? Dk : 0) | (jk.stars ? bk : 0) | (jk.texel ? Bk : 0) | (jk.skyCells ? Ik : 0), Rk.hooks[kk * Qk] = lk(jk.hooks.vertex), Rk.hooks[kk * Qk + 1] = lk(jk.hooks.surface), Rk.hooks[kk * Qk + 2] = lk(jk.hooks.light), Rk.moduleCodes[kk] = jk.moduleCode, Rk.reads[2 * kk] = jk.reads.vertex.join(" "), Rk.reads[2 * kk + 1] = jk.reads.fragment.join(" ")
      }
      if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
        const jk = Array(Yk).fill("");
        for (const Rk of kk) jk[nk(Rk.key)] = Rk.retryModuleCode ?? "";
        Rk.moduleCodes.push(...jk)
      }
      return Rk
    }

    function zk(kk) {
      const {
        hooks: Rk,
        moduleCodes: jk,
        reads: Ak
      } = kk;
      return Array.from(kk.variantFlags, ((kk, Ck) => {
        const Ek = Ck * Qk,
          dk = jk[Yk + Ck];
        return {
          key: qk(Ck),
          hooks: {
            vertex: Sk(Rk[Ek]),
            surface: Sk(Rk[Ek + 1]),
            light: Sk(Rk[Ek + 2])
          },
          moduleCode: jk[Ck],
          sceneDepth: 0 !== (kk & wk),
          sunShadow: 0 !== (kk & ck),
          airShadow: 0 !== (kk & yk),
          movesVertices: 0 !== (kk & Tk),
          discards: 0 !== (kk & Uk),
          sky: 0 !== (kk & Gk) ? rk.j : 0 !== (kk & Lk) ? rk.h : null,
          noise: 0 !== (kk & Dk),
          stars: 0 !== (kk & bk),
          texel: 0 !== (kk & Bk),
          skyCells: 0 !== (kk & Ik),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(jk[Ck]),
          reads: {
            vertex: Kk(Ak[2 * Ck]),
            fragment: Kk(Ak[2 * Ck + 1])
          },
          ...dk ? {
            retryModuleCode: dk
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);