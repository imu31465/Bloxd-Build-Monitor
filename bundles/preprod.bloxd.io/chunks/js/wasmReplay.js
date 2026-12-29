export const id = 93;
export const ids = [93];
export const modules = {
  66179: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/bloxd_wasm_replay_bg.7da4f13bd77870622b28.wasm"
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
  66176: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      BloxdReplayWasmError: () => Dk,
      loadReplayModule: () => vk,
      markReplayTrapped: () => gk,
      replayMemoryBytes: () => Ok,
      unloadReplayModule: () => mk
    });
    var Xk = {};
    Ck.r(Xk), Ck.d(Xk, {
      kCk: () => Sk,
      Wd: () => Lk,
      le: () => Tk,
      default: () => jk,
      initSync: () => Mk,
      re: () => wk,
      xkk: () => ik,
      eCk: () => Gk
    });
    class Sk {
      __destroy_into_raw() {
        this.__wbg_generation !== Yk && uk("kCk");
        const kk = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Kk.unregister(this), kk
      }
      free() {
        if (this.__wbg_generation !== Yk) return void(this.__wbg_ptr = 0);
        const kk = this.__destroy_into_raw();
        qk.O6UB(kk, 0)
      }
      SCk(kk, ek, Ck, Xk, Sk, Tk) {
        this.__wbg_generation !== Yk && uk("kCk"), qk.ZKi6(this.__wbg_ptr, kk, ek, Ck, Xk, Sk, Tk)
      }
      close() {
        this.__wbg_generation !== Yk && uk("kCk"), qk.QRQb(this.__wbg_ptr)
      }
      crop(kk, ek) {
        this.__wbg_generation !== Yk && uk("kCk"), qk.kqAW(this.__wbg_ptr, kk, ek)
      }
      wCk(kk, ek) {
        this.__wbg_generation !== Yk && uk("kCk"), qk.ET8v(this.__wbg_ptr, kk, ek)
      }
      GCk() {
        this.__wbg_generation !== Yk && uk("kCk");
        return qk.Z8N4(this.__wbg_ptr) >>> 0
      }
      iCk() {
        this.__wbg_generation !== Yk && uk("kCk");
        return qk.umiv(this.__wbg_ptr) >>> 0
      }
      VCk() {
        this.__wbg_generation !== Yk && uk("kCk");
        return qk.TzGH(this.__wbg_ptr) >>> 0
      }
      YCk() {
        this.__wbg_generation !== Yk && uk("kCk");
        return qk.K9JR(this.__wbg_ptr) >>> 0
      }
      TCk(kk, ek) {
        this.__wbg_generation !== Yk && uk("kCk"), qk.ATH7(this.__wbg_ptr, kk, ek)
      }
      constructor() {
        const kk = qk.X8N0();
        return this.__wbg_ptr = kk, this.__wbg_generation = Yk, Kk.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Yk && uk("kCk"), qk.c4lY(this.__wbg_ptr)
      }
      Nek() {
        this.__wbg_generation !== Yk && uk("kCk");
        return qk.apgu(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Yk && uk("kCk"), qk.BE94(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Yk && uk("kCk"), qk.RMRc(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Yk && uk("kCk");
        return qk.fBym(this.__wbg_ptr) >>> 0
      }
      dCk() {
        this.__wbg_generation !== Yk && uk("kCk"), qk.LIhi(this.__wbg_ptr)
      }
      seek(kk, ek) {
        this.__wbg_generation !== Yk && uk("kCk"), qk.pLmg(this.__wbg_ptr, kk, ek)
      }
      KCk(kk) {
        this.__wbg_generation !== Yk && uk("kCk"), qk.V9Pk(this.__wbg_ptr, kk)
      }
      CCk(kk) {
        this.__wbg_generation !== Yk && uk("kCk");
        const ek = Uk(kk, qk.N5sA, qk.Iw9T),
          Ck = bk;
        qk.DNlw(this.__wbg_ptr, ek, Ck)
      }
      oCk(kk, ek) {
        this.__wbg_generation !== Yk && uk("kCk");
        const Ck = function(kk, ek) {
            const Ck = ek(8 * kk.length, 8) >>> 0;
            return function() {
              null !== Jk && 0 !== Jk.byteLength || (Jk = new Float64Array(qk.memory.buffer));
              return Jk
            }().set(kk, Ck / 8), bk = kk.length, Ck
          }(ek, qk.N5sA),
          Xk = bk;
        qk.wTfz(this.__wbg_ptr, kk, Ck, Xk)
      }
      XCk(kk, ek) {
        this.__wbg_generation !== Yk && uk("kCk"), qk.vNTQ(this.__wbg_ptr, kk, ek)
      }
      uCk(kk) {
        this.__wbg_generation !== Yk && uk("kCk"), qk.QVIC(this.__wbg_ptr, kk)
      }
      stage(kk) {
        this.__wbg_generation !== Yk && uk("kCk");
        return qk.I3wP(this.__wbg_ptr, kk) >>> 0
      }
      step(kk, ek) {
        this.__wbg_generation !== Yk && uk("kCk");
        return qk.wTUh(this.__wbg_ptr, kk, ek) >>> 0
      }
    }

    function Tk(kk, ek) {
      const Ck = Uk(kk, qk.N5sA, qk.Iw9T),
        Xk = bk,
        Sk = qk.i6mF(Ck, Xk, ek);
      if (Sk[1]) throw Rk(Sk[0])
    }

    function wk() {
      qk.uBX8()
    }

    function ik() {
      return qk.iG1J() >>> 0
    }

    function Gk() {
      return Rk(qk.knhh())
    }

    function Vk() {
      return {
        __proto__: null,
        fnHN: {
          __proto__: null,
          FYPl: function(kk, ek) {
            return Qk(Error(Pk(kk, ek)))
          },
          GHyh: function() {
            return Qk(qk.memory)
          },
          v3xo: function(kk, ek) {
            throw new Error(Pk(kk, ek))
          },
          n6Rf: function(kk, ek) {
            console.error(Pk(kk, ek))
          },
          Qgcs: function() {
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
        ek === Yk && void 0 !== qk && kk(Ck)
      }))
    }

    function uk(kk) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${kk} was used after its instance was recycled (__wbg_reset)`)
    }
    let Kk = dk((kk => qk.O6UB(kk, 1)));

    function Qk(kk) {
      yk === Ak.length && Ak.push(Ak.length + 1);
      const ek = yk;
      return yk = Ak[ek], Ak[ek] = kk, ek
    }
    let Jk = null;

    function Pk(kk, ek) {
      return function(kk, ek) {
        nk += ek, nk >= pk && (lk = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), lk.decode(), nk = ek);
        return lk.decode(ck().subarray(kk, kk + ek))
      }(kk >>> 0, ek)
    }
    let xk = null;

    function ck() {
      return null !== xk && 0 !== xk.byteLength || (xk = new Uint8Array(qk.memory.buffer)), xk
    }
    let Ak = new Array(1024).fill(void 0);
    Ak.push(void 0, null, !0, !1);
    let yk = Ak.length;

    function Uk(kk, ek, Ck) {
      if (void 0 === Ck) {
        const Ck = fk.encode(kk),
          Xk = ek(Ck.length, 1) >>> 0;
        return ck().subarray(Xk, Xk + Ck.length).set(Ck), bk = Ck.length, Xk
      }
      let Xk = kk.length,
        Sk = ek(Xk, 1) >>> 0;
      const Tk = ck();
      let wk = 0;
      for (; wk < Xk; wk++) {
        const ek = kk.charCodeAt(wk);
        if (ek > 127) break;
        Tk[Sk + wk] = ek
      }
      if (wk !== Xk) {
        0 !== wk && (kk = kk.slice(wk)), Sk = Ck(Sk, Xk, Xk = wk + 3 * kk.length, 1) >>> 0;
        const ek = ck().subarray(Sk + wk, Sk + Xk);
        wk += fk.encodeInto(kk, ek).written, Sk = Ck(Sk, Xk, wk, 1) >>> 0
      }
      return bk = wk, Sk
    }

    function Rk(kk) {
      const ek = function(kk) {
        return Ak[kk]
      }(kk);
      return function(kk) {
        kk < 1028 || (Ak[kk] = yk, yk = kk)
      }(kk), ek
    }
    let lk = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    lk.decode();
    const pk = 2146435072;
    let nk = 0;
    const fk = new TextEncoder;
    "encodeInto" in fk || (fk.encodeInto = function(kk, ek) {
      const Ck = fk.encode(kk);
      return ek.set(Ck), {
        read: kk.length,
        written: Ck.length
      }
    });
    let Zk, ak, qk, bk = 0;

    function rk(kk, ek) {
      return ak = kk, qk = kk.exports, Zk = ek, Jk = null, xk = null, qk.ULag(), qk
    }

    function Mk(kk) {
      if (void 0 !== qk) return qk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ek = Vk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return rk(new WebAssembly.Instance(kk, ek), kk)
    }
    async function jk(kk) {
      if (void 0 !== qk) return qk;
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
      return rk(Ck, Xk)
    }

    function Lk() {
      qk = void 0, ak = void 0, Jk = null, xk = null, Ak = new Array(1024).fill(void 0), Ak.push(void 0, null, !0, !1), yk = Ak.length, Yk++, Kk = dk((kk => qk.O6UB(kk, 1)))
    }
    var zk = Ck(3577),
      hk = Ck(11170);
    class Dk extends Error {
      stage;
      constructor(kk, ek) {
        super((0, zk.z)(kk, ek), {
          cause: ek
        }), this.name = "BloxdReplayWasmError", this.stage = kk
      }
    }
    let Ek = null,
      sk = null,
      Ik = Promise.resolve(),
      tk = 0,
      Wk = null,
      Hk = null;

    function vk() {
      if (Hk) return Promise.reject(Hk);
      if (sk) return sk;
      const kk = tk,
        ek = Ik,
        Sk = (async () => {
          let Sk;
          await ek, Ek ??= (0, zk.A)(new Ck.U(Ck(66179)), (0, hk.e)("bloxd_wasm_replay", "optional"));
          try {
            Sk = await Ek
          } catch (Tk) {
            throw Ek = null, new Dk((0, zk.I)(Tk), Tk)
          }
          if (kk !== tk) throw new Dk("instantiate", new Error("unloaded while loading"));
          try {
            await jk({
              module_or_path: Sk
            })
          } catch (Tk) {
            throw Lk(), new Dk("instantiate", Tk)
          }
          if (kk !== tk) throw Lk(), new Dk("instantiate", new Error("unloaded while loading"));
          return Wk = Gk(), Xk
        })();
      return sk = Sk, Ik = Sk.catch((() => {})), Sk.catch((() => {
        sk === Sk && (sk = null)
      })), Sk
    }

    function mk() {
      Hk || Nk()
    }

    function Ok() {
      return Wk?.buffer.byteLength ?? 0
    }

    function gk(kk) {
      return Hk || (Hk = new Dk("call", kk), Nk()), Hk
    }

    function Nk() {
      tk++, Lk(), sk = null, Wk = null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);