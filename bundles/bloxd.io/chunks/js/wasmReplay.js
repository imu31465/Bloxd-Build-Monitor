export const id = 95;
export const ids = [95];
export const modules = {
  66186: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/bloxd_wasm_replay_bg.ebcded3c9ffa8de5c4b9.wasm"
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
  66179: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      BloxdReplayWasmError: () => vk,
      loadReplayModule: () => mk,
      markReplayTrapped: () => ek,
      replayMemoryBytes: () => gk,
      unloadReplayModule: () => hk
    });
    var rk = {};
    jk.r(rk), jk.d(rk, {
      Hjk: () => Yk,
      oC: () => xk,
      SR: () => Qk,
      default: () => Xk,
      initSync: () => tk,
      Or: () => wk,
      YRk: () => Tk,
      Zjk: () => ck
    });
    class Yk {
      __destroy_into_raw() {
        this.__wbg_generation !== Uk && Ck("Hjk");
        const kk = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ek.unregister(this), kk
      }
      free() {
        if (this.__wbg_generation !== Uk) return void(this.__wbg_ptr = 0);
        const kk = this.__destroy_into_raw();
        Fk.auph(kk, 0)
      }
      Xjk(kk, Rk, jk, rk, Yk, Qk) {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.SPsu(this.__wbg_ptr, kk, Rk, jk, rk, Yk, Qk)
      }
      close() {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.s9xt(this.__wbg_ptr)
      }
      crop(kk, Rk) {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.m5Rv(this.__wbg_ptr, kk, Rk)
      }
      Njk(kk, Rk) {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.Fd3k(this.__wbg_ptr, kk, Rk)
      }
      fjk() {
        this.__wbg_generation !== Uk && Ck("Hjk");
        return Fk.IMA9(this.__wbg_ptr) >>> 0
      }
      vjk() {
        this.__wbg_generation !== Uk && Ck("Hjk");
        return Fk.lkSy(this.__wbg_ptr) >>> 0
      }
      ijk() {
        this.__wbg_generation !== Uk && Ck("Hjk");
        return Fk.W5YS(this.__wbg_ptr) >>> 0
      }
      Vjk() {
        this.__wbg_generation !== Uk && Ck("Hjk");
        return Fk.g1O5(this.__wbg_ptr) >>> 0
      }
      Jjk(kk, Rk) {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.cyrO(this.__wbg_ptr, kk, Rk)
      }
      constructor() {
        const kk = Fk.xjMw();
        return this.__wbg_ptr = kk, this.__wbg_generation = Uk, Ek.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.lByk(this.__wbg_ptr)
      }
      pjk() {
        this.__wbg_generation !== Uk && Ck("Hjk");
        return Fk.RODK(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.Uf4K(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.k1Iv(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Uk && Ck("Hjk");
        return Fk.VYDw(this.__wbg_ptr) >>> 0
      }
      sjk() {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.vcyw(this.__wbg_ptr)
      }
      seek(kk, Rk) {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.zf4a(this.__wbg_ptr, kk, Rk)
      }
      Pjk(kk) {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.nkre(this.__wbg_ptr, kk)
      }
      ojk(kk) {
        this.__wbg_generation !== Uk && Ck("Hjk");
        const Rk = lk(kk, Fk.AmLB, Fk.LDwa),
          jk = Hk;
        Fk.d6hn(this.__wbg_ptr, Rk, jk)
      }
      xjk(kk, Rk) {
        this.__wbg_generation !== Uk && Ck("Hjk");
        const jk = function(kk, Rk) {
            const jk = Rk(8 * kk.length, 8) >>> 0;
            return function() {
              null !== Lk && 0 !== Lk.byteLength || (Lk = new Float64Array(Fk.memory.buffer));
              return Lk
            }().set(kk, jk / 8), Hk = kk.length, jk
          }(Rk, Fk.AmLB),
          rk = Hk;
        Fk.IjqP(this.__wbg_ptr, kk, jk, rk)
      }
      tjk(kk, Rk) {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.mxZ4(this.__wbg_ptr, kk, Rk)
      }
      ujk(kk) {
        this.__wbg_generation !== Uk && Ck("Hjk"), Fk.xMHC(this.__wbg_ptr, kk)
      }
      stage(kk) {
        this.__wbg_generation !== Uk && Ck("Hjk");
        return Fk.iZVs(this.__wbg_ptr, kk) >>> 0
      }
      step(kk, Rk) {
        this.__wbg_generation !== Uk && Ck("Hjk");
        return Fk.HmOy(this.__wbg_ptr, kk, Rk) >>> 0
      }
    }

    function Qk(kk, Rk) {
      const jk = lk(kk, Fk.AmLB, Fk.LDwa),
        rk = Hk,
        Yk = Fk.EWDs(jk, rk, Rk);
      if (Yk[1]) throw Sk(Yk[0])
    }

    function wk() {
      Fk.AW9n()
    }

    function Tk() {
      return Fk.vU9c() >>> 0
    }

    function ck() {
      return Sk(Fk.FGZf())
    }

    function yk() {
      return {
        __proto__: null,
        wIWf: {
          __proto__: null,
          lh8z: function(kk, Rk) {
            return Gk(Error(Dk(kk, Rk)))
          },
          fmXR: function() {
            return Gk(Fk.memory)
          },
          yfNz: function(kk, Rk) {
            throw new Error(Dk(kk, Rk))
          },
          OcLO: function(kk, Rk) {
            console.error(Dk(kk, Rk))
          },
          Mf6F: function() {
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
        Rk === Uk && void 0 !== Fk && kk(jk)
      }))
    }

    function Ck(kk) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${kk} was used after its instance was recycled (__wbg_reset)`)
    }
    let Ek = Ak((kk => Fk.auph(kk, 1)));

    function Gk(kk) {
      dk === Ik.length && Ik.push(Ik.length + 1);
      const Rk = dk;
      return dk = Ik[Rk], Ik[Rk] = kk, Rk
    }
    let Lk = null;

    function Dk(kk, Rk) {
      return function(kk, Rk) {
        Kk += Rk, Kk >= nk && (qk = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qk.decode(), Kk = Rk);
        return qk.decode(Bk().subarray(kk, kk + Rk))
      }(kk >>> 0, Rk)
    }
    let bk = null;

    function Bk() {
      return null !== bk && 0 !== bk.byteLength || (bk = new Uint8Array(Fk.memory.buffer)), bk
    }
    let Ik = new Array(1024).fill(void 0);
    Ik.push(void 0, null, !0, !1);
    let dk = Ik.length;

    function lk(kk, Rk, jk) {
      if (void 0 === jk) {
        const jk = ak.encode(kk),
          rk = Rk(jk.length, 1) >>> 0;
        return Bk().subarray(rk, rk + jk.length).set(jk), Hk = jk.length, rk
      }
      let rk = kk.length,
        Yk = Rk(rk, 1) >>> 0;
      const Qk = Bk();
      let wk = 0;
      for (; wk < rk; wk++) {
        const Rk = kk.charCodeAt(wk);
        if (Rk > 127) break;
        Qk[Yk + wk] = Rk
      }
      if (wk !== rk) {
        0 !== wk && (kk = kk.slice(wk)), Yk = jk(Yk, rk, rk = wk + 3 * kk.length, 1) >>> 0;
        const Rk = Bk().subarray(Yk + wk, Yk + rk);
        wk += ak.encodeInto(kk, Rk).written, Yk = jk(Yk, rk, wk, 1) >>> 0
      }
      return Hk = wk, Yk
    }

    function Sk(kk) {
      const Rk = function(kk) {
        return Ik[kk]
      }(kk);
      return function(kk) {
        kk < 1028 || (Ik[kk] = dk, dk = kk)
      }(kk), Rk
    }
    let qk = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qk.decode();
    const nk = 2146435072;
    let Kk = 0;
    const ak = new TextEncoder;
    "encodeInto" in ak || (ak.encodeInto = function(kk, Rk) {
      const jk = ak.encode(kk);
      return Rk.set(jk), {
        read: kk.length,
        written: jk.length
      }
    });
    let pk, zk, Fk, Hk = 0;

    function Zk(kk, Rk) {
      return zk = kk, Fk = kk.exports, pk = Rk, Lk = null, bk = null, Fk.uSFp(), Fk
    }

    function tk(kk) {
      if (void 0 !== Fk) return Fk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Rk = yk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return Zk(new WebAssembly.Instance(kk, Rk), kk)
    }
    async function Xk(kk) {
      if (void 0 !== Fk) return Fk;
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
      return Zk(jk, rk)
    }

    function xk() {
      Fk = void 0, zk = void 0, Lk = null, bk = null, Ik = new Array(1024).fill(void 0), Ik.push(void 0, null, !0, !1), dk = Ik.length, Uk++, Ek = Ak((kk => Fk.auph(kk, 1)))
    }
    var Jk = jk(3373),
      Nk = jk(10114);
    class vk extends Error {
      stage;
      constructor(kk, Rk) {
        super((0, Jk.B)(kk, Rk), {
          cause: Rk
        }), this.name = "BloxdReplayWasmError", this.stage = kk
      }
    }
    let fk = null,
      ik = null,
      Vk = Promise.resolve(),
      sk = 0,
      uk = null,
      Pk = null;

    function mk() {
      if (Pk) return Promise.reject(Pk);
      if (ik) return ik;
      const kk = sk,
        Rk = Vk,
        Yk = (async () => {
          let Yk;
          await Rk, fk ??= (0, Jk.D)(new jk.U(jk(66186)), (0, Nk.d)("bloxd_wasm_replay", "optional"));
          try {
            Yk = await fk
          } catch (Qk) {
            throw fk = null, new vk((0, Jk.F)(Qk), Qk)
          }
          if (kk !== sk) throw new vk("instantiate", new Error("unloaded while loading"));
          try {
            await Xk({
              module_or_path: Yk
            })
          } catch (Qk) {
            throw xk(), new vk("instantiate", Qk)
          }
          if (kk !== sk) throw xk(), new vk("instantiate", new Error("unloaded while loading"));
          return uk = ck(), rk
        })();
      return ik = Yk, Vk = Yk.catch((() => {})), Yk.catch((() => {
        ik === Yk && (ik = null)
      })), Yk
    }

    function hk() {
      Pk || Wk()
    }

    function gk() {
      return uk?.buffer.byteLength ?? 0
    }

    function ek(kk) {
      return Pk || (Pk = new vk("call", kk), Wk()), Pk
    }

    function Wk() {
      sk++, xk(), ik = null, uk = null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);