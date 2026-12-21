export const id = 94;
export const ids = [94];
export const modules = {
  66171: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/bloxd_wasm_recorder_bg.9fda5b72a10d850187c2.wasm"
  },
  66168: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      BloxdRecorderWasmError: () => Nk,
      RECORDER_MODULE_ID: () => Jk,
      loadRecorderModule: () => ik,
      markRecorderTrapped: () => sk,
      prefetchRecorderModule: () => Vk,
      recorderMemoryBytes: () => Pk,
      unloadRecorderModule: () => uk
    });
    var rk = {};
    jk.r(rk), jk.d(rk, {
      ajk: () => Yk,
      oC: () => tk,
      SR: () => Qk,
      default: () => Zk,
      initSync: () => Hk,
      Or: () => wk,
      YRk: () => Tk,
      njk: () => ck
    });
    class Yk {
      __destroy_into_raw() {
        this.__wbg_generation !== Uk && Ck("ajk");
        const kk = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ek.unregister(this), kk
      }
      free() {
        if (this.__wbg_generation !== Uk) return void(this.__wbg_ptr = 0);
        const kk = this.__destroy_into_raw();
        pk.FzVg(kk, 0)
      }
      busy() {
        this.__wbg_generation !== Uk && Ck("ajk");
        return 0 !== pk.hPAP(this.__wbg_ptr)
      }
      command(kk, Rk) {
        this.__wbg_generation !== Uk && Ck("ajk");
        return 0 !== pk.VXHm(this.__wbg_ptr, kk, Rk)
      }
      Kjk(kk) {
        this.__wbg_generation !== Uk && Ck("ajk");
        return pk.aZKF(this.__wbg_ptr, kk) >>> 0
      }
      qjk() {
        this.__wbg_generation !== Uk && Ck("ajk"), pk.Wc0u(this.__wbg_ptr)
      }
      Sjk() {
        this.__wbg_generation !== Uk && Ck("ajk");
        return pk.kDup(this.__wbg_ptr) >>> 0
      }
      ljk() {
        this.__wbg_generation !== Uk && Ck("ajk");
        return pk.G0u5(this.__wbg_ptr)
      }
      zjk() {
        this.__wbg_generation !== Uk && Ck("ajk");
        return pk.d5bw(this.__wbg_ptr) >>> 0
      }
      Fjk() {
        this.__wbg_generation !== Uk && Ck("ajk");
        return pk.u9Kw(this.__wbg_ptr) >>> 0
      }
      feed(kk) {
        this.__wbg_generation !== Uk && Ck("ajk");
        return pk.Gcy1(this.__wbg_ptr, kk) >>> 0
      }
      constructor() {
        const kk = pk.EDkC();
        return this.__wbg_ptr = kk, this.__wbg_generation = Uk, Ek.register(this, this.__wbg_ptr, this), this
      }
      pjk() {
        this.__wbg_generation !== Uk && Ck("ajk");
        return pk.sWmT(this.__wbg_ptr) >>> 0
      }
      AYk() {
        this.__wbg_generation !== Uk && Ck("ajk");
        return pk.e9ii(this.__wbg_ptr) >>> 0
      }
      djk(kk, Rk, jk) {
        this.__wbg_generation !== Uk && Ck("ajk");
        return 0 !== pk.WbeT(this.__wbg_ptr, kk, Rk, jk)
      }
      stage(kk) {
        this.__wbg_generation !== Uk && Ck("ajk");
        return pk.Rqwj(this.__wbg_ptr, kk) >>> 0
      }
      step() {
        this.__wbg_generation !== Uk && Ck("ajk");
        return pk.Ufbh(this.__wbg_ptr) >>> 0
      }
    }

    function Qk(kk, Rk) {
      const jk = function(kk, Rk, jk) {
          if (void 0 === jk) {
            const jk = nk.encode(kk),
              rk = Rk(jk.length, 1) >>> 0;
            return bk().subarray(rk, rk + jk.length).set(jk), zk = jk.length, rk
          }
          let rk = kk.length,
            Yk = Rk(rk, 1) >>> 0;
          const Qk = bk();
          let wk = 0;
          for (; wk < rk; wk++) {
            const Rk = kk.charCodeAt(wk);
            if (Rk > 127) break;
            Qk[Yk + wk] = Rk
          }
          if (wk !== rk) {
            0 !== wk && (kk = kk.slice(wk)), Yk = jk(Yk, rk, rk = wk + 3 * kk.length, 1) >>> 0;
            const Rk = bk().subarray(Yk + wk, Yk + rk);
            wk += nk.encodeInto(kk, Rk).written, Yk = jk(Yk, rk, wk, 1) >>> 0
          }
          return zk = wk, Yk
        }(kk, pk.rIiG, pk.BvAo),
        rk = zk,
        Yk = pk.HTPQ(jk, rk, Rk);
      if (Yk[1]) throw dk(Yk[0])
    }

    function wk() {
      pk.Ifi1()
    }

    function Tk() {
      return pk.uPd2() >>> 0
    }

    function ck() {
      return dk(pk.YjWV())
    }

    function yk() {
      return {
        __proto__: null,
        mGzQ: {
          __proto__: null,
          OA0M: function(kk, Rk) {
            return Gk(Error(Lk(kk, Rk)))
          },
          h7Zd: function() {
            return Gk(pk.memory)
          },
          l8Wh: function(kk, Rk) {
            throw new Error(Lk(kk, Rk))
          },
          TdHU: function(kk, Rk) {
            console.error(Lk(kk, Rk))
          },
          ojd9: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Yk.prototype[Symbol.dispose] = Yk.prototype.free);
    let Uk = 0;

    function Ak(kk) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const Rk = Uk;
      return new FinalizationRegistry((jk => {
        Rk === Uk && void 0 !== pk && kk(jk)
      }))
    }

    function Ck(kk) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${kk} was used after its instance was recycled (__wbg_reset)`)
    }
    let Ek = Ak((kk => pk.FzVg(kk, 1)));

    function Gk(kk) {
      Ik === Bk.length && Bk.push(Bk.length + 1);
      const Rk = Ik;
      return Ik = Bk[Rk], Bk[Rk] = kk, Rk
    }

    function Lk(kk, Rk) {
      return function(kk, Rk) {
        qk += Rk, qk >= Sk && (lk = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), lk.decode(), qk = Rk);
        return lk.decode(bk().subarray(kk, kk + Rk))
      }(kk >>> 0, Rk)
    }
    let Dk = null;

    function bk() {
      return null !== Dk && 0 !== Dk.byteLength || (Dk = new Uint8Array(pk.memory.buffer)), Dk
    }
    let Bk = new Array(1024).fill(void 0);
    Bk.push(void 0, null, !0, !1);
    let Ik = Bk.length;

    function dk(kk) {
      const Rk = function(kk) {
        return Bk[kk]
      }(kk);
      return function(kk) {
        kk < 1028 || (Bk[kk] = Ik, Ik = kk)
      }(kk), Rk
    }
    let lk = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    lk.decode();
    const Sk = 2146435072;
    let qk = 0;
    const nk = new TextEncoder;
    "encodeInto" in nk || (nk.encodeInto = function(kk, Rk) {
      const jk = nk.encode(kk);
      return Rk.set(jk), {
        read: kk.length,
        written: jk.length
      }
    });
    let Kk, ak, pk, zk = 0;

    function Fk(kk, Rk) {
      return ak = kk, pk = kk.exports, Kk = Rk, Dk = null, pk.DWNl(), pk
    }

    function Hk(kk) {
      if (void 0 !== pk) return pk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Rk = yk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return Fk(new WebAssembly.Instance(kk, Rk), kk)
    }
    async function Zk(kk) {
      if (void 0 !== pk) return pk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module_or_path: kk
      } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Rk = yk();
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
      return Fk(jk, rk)
    }

    function tk() {
      pk = void 0, ak = void 0, Dk = null, Bk = new Array(1024).fill(void 0), Bk.push(void 0, null, !0, !1), Ik = Bk.length, Uk++, Ek = Ak((kk => pk.FzVg(kk, 1)))
    }
    var Xk = jk(3373),
      xk = jk(10114);
    const Jk = 2;
    class Nk extends Error {
      stage;
      constructor(kk, Rk) {
        super((0, Xk.B)(kk, Rk), {
          cause: Rk
        }), this.name = "BloxdRecorderWasmError", this.stage = kk
      }
    }
    let vk = null;
    const fk = function(kk) {
      let Rk = null,
        jk = null,
        rk = null,
        Yk = null;
      const Qk = async () => {
        let jk = null;
        try {
          return jk = Rk ??= (0, Xk.D)(kk.url(), (0, xk.d)(kk.name, "optional")), await jk
        } catch (rk) {
          throw Rk === jk && (Rk = null), kk.error((0, Xk.F)(rk), rk)
        }
      };
      return {
        load: () => {
          if (Yk) return Promise.reject(Yk);
          if (jk) return jk;
          const Rk = (async () => {
            const Rk = await Qk();
            try {
              await kk.init(Rk)
            } catch (jk) {
              throw kk.error("instantiate", jk)
            }
            return kk.bindings
          })();
          jk = Rk, rk = Rk;
          const wk = () => {
            rk === Rk && (rk = null)
          };
          return Rk.then(wk, (() => {
            wk(), jk === Rk && (jk = null)
          })), Rk
        },
        prefetch: async () => {
          Yk || jk || await Qk()
        },
        markTrapped: Rk => (Yk ??= kk.error("call", Rk), Yk),
        unload: () => {
          Yk || !kk.reset || rk || (kk.reset(), jk = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new jk.U(jk(66171)),
      init: async kk => {
        await Zk({
          module_or_path: kk
        }), vk = ck()
      },
      bindings: rk,
      error: (kk, Rk) => new Nk(kk, Rk),
      reset: () => {
        tk(), vk = null
      }
    });

    function ik() {
      return fk.load()
    }

    function Vk() {
      return fk.prefetch()
    }

    function sk(kk) {
      return fk.markTrapped(kk)
    }

    function uk() {
      fk.unload()
    }

    function Pk() {
      return vk?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);