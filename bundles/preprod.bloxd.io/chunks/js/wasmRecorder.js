export const id = 92;
export const ids = [92];
export const modules = {
  66167: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/bloxd_wasm_recorder_bg.d5f23271a82b6ef5e31d.wasm"
  },
  66159: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      BloxdRecorderWasmError: () => hk,
      RECORDER_MODULE_ID: () => zk,
      loadRecorderModule: () => sk,
      markRecorderTrapped: () => tk,
      prefetchRecorderModule: () => Ik,
      recorderMemoryBytes: () => Hk,
      unloadRecorderModule: () => Wk
    });
    var Xk = {};
    Ck.r(Xk), Ck.d(Xk, {
      gek: () => Sk,
      Wd: () => Mk,
      le: () => Tk,
      default: () => rk,
      initSync: () => bk,
      re: () => wk,
      xkk: () => ik,
      mek: () => Gk
    });
    class Sk {
      __destroy_into_raw() {
        this.__wbg_generation !== Yk && uk("gek");
        const kk = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Kk.unregister(this), kk
      }
      free() {
        if (this.__wbg_generation !== Yk) return void(this.__wbg_ptr = 0);
        const kk = this.__destroy_into_raw();
        Zk.RUEF(kk, 0)
      }
      busy() {
        this.__wbg_generation !== Yk && uk("gek");
        return 0 !== Zk.Pt6N(this.__wbg_ptr)
      }
      command(kk, ek) {
        this.__wbg_generation !== Yk && uk("gek");
        return 0 !== Zk.zXWV(this.__wbg_ptr, kk, ek)
      }
      Oek(kk) {
        this.__wbg_generation !== Yk && uk("gek");
        return Zk.O4Y2(this.__wbg_ptr, kk) >>> 0
      }
      vek() {
        this.__wbg_generation !== Yk && uk("gek"), Zk.dreR(this.__wbg_ptr)
      }
      Hek() {
        this.__wbg_generation !== Yk && uk("gek");
        return Zk.SSc6(this.__wbg_ptr) >>> 0
      }
      Wek() {
        this.__wbg_generation !== Yk && uk("gek");
        return Zk.WSW5(this.__wbg_ptr)
      }
      Bek() {
        this.__wbg_generation !== Yk && uk("gek");
        return Zk.i0bj(this.__wbg_ptr) >>> 0
      }
      Fek() {
        this.__wbg_generation !== Yk && uk("gek");
        return Zk.oDOW(this.__wbg_ptr) >>> 0
      }
      feed(kk) {
        this.__wbg_generation !== Yk && uk("gek");
        return Zk.O0e1(this.__wbg_ptr, kk) >>> 0
      }
      constructor() {
        const kk = Zk.WLHq();
        return this.__wbg_ptr = kk, this.__wbg_generation = Yk, Kk.register(this, this.__wbg_ptr, this), this
      }
      Nek() {
        this.__wbg_generation !== Yk && uk("gek");
        return Zk.yNEz(this.__wbg_ptr) >>> 0
      }
      MCk() {
        this.__wbg_generation !== Yk && uk("gek");
        return Zk.d8P0(this.__wbg_ptr) >>> 0
      }
      tek(kk, ek, Ck) {
        this.__wbg_generation !== Yk && uk("gek");
        return 0 !== Zk.RBsn(this.__wbg_ptr, kk, ek, Ck)
      }
      stage(kk) {
        this.__wbg_generation !== Yk && uk("gek");
        return Zk.uPZ6(this.__wbg_ptr, kk) >>> 0
      }
      step() {
        this.__wbg_generation !== Yk && uk("gek");
        return Zk.tpq9(this.__wbg_ptr) >>> 0
      }
    }

    function Tk(kk, ek) {
      const Ck = function(kk, ek, Ck) {
          if (void 0 === Ck) {
            const Ck = pk.encode(kk),
              Xk = ek(Ck.length, 1) >>> 0;
            return xk().subarray(Xk, Xk + Ck.length).set(Ck), ak = Ck.length, Xk
          }
          let Xk = kk.length,
            Sk = ek(Xk, 1) >>> 0;
          const Tk = xk();
          let wk = 0;
          for (; wk < Xk; wk++) {
            const ek = kk.charCodeAt(wk);
            if (ek > 127) break;
            Tk[Sk + wk] = ek
          }
          if (wk !== Xk) {
            0 !== wk && (kk = kk.slice(wk)), Sk = Ck(Sk, Xk, Xk = wk + 3 * kk.length, 1) >>> 0;
            const ek = xk().subarray(Sk + wk, Sk + Xk);
            wk += pk.encodeInto(kk, ek).written, Sk = Ck(Sk, Xk, wk, 1) >>> 0
          }
          return ak = wk, Sk
        }(kk, Zk.dthp, Zk.VOg9),
        Xk = ak,
        Sk = Zk.rhip(Ck, Xk, ek);
      if (Sk[1]) throw yk(Sk[0])
    }

    function wk() {
      Zk.v5nq()
    }

    function ik() {
      return Zk.qNmV() >>> 0
    }

    function Gk() {
      return yk(Zk.bYaM())
    }

    function Vk() {
      return {
        __proto__: null,
        zhRt: {
          __proto__: null,
          eWZ0: function(kk, ek) {
            return Qk(Error(Jk(kk, ek)))
          },
          uCW1: function() {
            return Qk(Zk.memory)
          },
          nD5W: function(kk, ek) {
            throw new Error(Jk(kk, ek))
          },
          FHU3: function(kk, ek) {
            console.error(Jk(kk, ek))
          },
          cN3H: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Sk.prototype[Symbol.dispose] = Sk.prototype.free);
    let Yk = 0;

    function dk(kk) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const ek = Yk;
      return new FinalizationRegistry((Ck => {
        ek === Yk && void 0 !== Zk && kk(Ck)
      }))
    }

    function uk(kk) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${kk} was used after its instance was recycled (__wbg_reset)`)
    }
    let Kk = dk((kk => Zk.RUEF(kk, 1)));

    function Qk(kk) {
      Ak === ck.length && ck.push(ck.length + 1);
      const ek = Ak;
      return Ak = ck[ek], ck[ek] = kk, ek
    }

    function Jk(kk, ek) {
      return function(kk, ek) {
        lk += ek, lk >= Rk && (Uk = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Uk.decode(), lk = ek);
        return Uk.decode(xk().subarray(kk, kk + ek))
      }(kk >>> 0, ek)
    }
    let Pk = null;

    function xk() {
      return null !== Pk && 0 !== Pk.byteLength || (Pk = new Uint8Array(Zk.memory.buffer)), Pk
    }
    let ck = new Array(1024).fill(void 0);
    ck.push(void 0, null, !0, !1);
    let Ak = ck.length;

    function yk(kk) {
      const ek = function(kk) {
        return ck[kk]
      }(kk);
      return function(kk) {
        kk < 1028 || (ck[kk] = Ak, Ak = kk)
      }(kk), ek
    }
    let Uk = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Uk.decode();
    const Rk = 2146435072;
    let lk = 0;
    const pk = new TextEncoder;
    "encodeInto" in pk || (pk.encodeInto = function(kk, ek) {
      const Ck = pk.encode(kk);
      return ek.set(Ck), {
        read: kk.length,
        written: Ck.length
      }
    });
    let nk, fk, Zk, ak = 0;

    function qk(kk, ek) {
      return fk = kk, Zk = kk.exports, nk = ek, Pk = null, Zk.qqyP(), Zk
    }

    function bk(kk) {
      if (void 0 !== Zk) return Zk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ek = Vk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return qk(new WebAssembly.Instance(kk, ek), kk)
    }
    async function rk(kk) {
      if (void 0 !== Zk) return Zk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module_or_path: kk
      } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ek = Vk();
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
      return qk(Ck, Xk)
    }

    function Mk() {
      Zk = void 0, fk = void 0, Pk = null, ck = new Array(1024).fill(void 0), ck.push(void 0, null, !0, !1), Ak = ck.length, Yk++, Kk = dk((kk => Zk.RUEF(kk, 1)))
    }
    var jk = Ck(3577),
      Lk = Ck(11170);
    const zk = 2;
    class hk extends Error {
      stage;
      constructor(kk, ek) {
        super((0, jk.z)(kk, ek), {
          cause: ek
        }), this.name = "BloxdRecorderWasmError", this.stage = kk
      }
    }
    let Dk = null;
    const Ek = function(kk) {
      let ek = null,
        Ck = null,
        Xk = null,
        Sk = null;
      const Tk = async () => {
        let Ck = null;
        try {
          return Ck = ek ??= (0, jk.A)(kk.url(), (0, Lk.e)(kk.name, "optional")), await Ck
        } catch (Xk) {
          throw ek === Ck && (ek = null), kk.error((0, jk.I)(Xk), Xk)
        }
      };
      return {
        load: () => {
          if (Sk) return Promise.reject(Sk);
          if (Ck) return Ck;
          const ek = (async () => {
            const ek = await Tk();
            try {
              await kk.init(ek)
            } catch (Ck) {
              throw kk.error("instantiate", Ck)
            }
            return kk.bindings
          })();
          Ck = ek, Xk = ek;
          const wk = () => {
            Xk === ek && (Xk = null)
          };
          return ek.then(wk, (() => {
            wk(), Ck === ek && (Ck = null)
          })), ek
        },
        prefetch: async () => {
          Sk || Ck || await Tk()
        },
        markTrapped: ek => (Sk ??= kk.error("call", ek), Sk),
        unload: () => {
          Sk || !kk.reset || Xk || (kk.reset(), Ck = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Ck.U(Ck(66167)),
      init: async kk => {
        await rk({
          module_or_path: kk
        }), Dk = Gk()
      },
      bindings: Xk,
      error: (kk, ek) => new hk(kk, ek),
      reset: () => {
        Mk(), Dk = null
      }
    });

    function sk() {
      return Ek.load()
    }

    function Ik() {
      return Ek.prefetch()
    }

    function tk(kk) {
      return Ek.markTrapped(kk)
    }

    function Wk() {
      Ek.unload()
    }

    function Hk() {
      return Dk?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);