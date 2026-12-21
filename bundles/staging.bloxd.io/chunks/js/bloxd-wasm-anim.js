export const id = 5;
export const ids = [5];
export const modules = {
  46375: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/bloxd_wasm_anim_bg.d21524d75a394de03647.wasm"
  },
  46367: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      BloxdAnimWasmError: () => xk,
      compileAnimationPackInWasm: () => fk
    });
    var rk = {};

    function Yk(kk, Rk, jk, rk, Yk, Qk) {
      const wk = Bk(kk, pk.gK5E),
        Tk = zk,
        ck = Bk(Rk, pk.gK5E),
        yk = zk,
        Uk = Bk(jk, pk.gK5E),
        Ak = zk,
        Ck = Bk(rk, pk.gK5E),
        Gk = zk,
        Lk = Bk(Yk, pk.gK5E),
        Dk = zk;
      var Ik = bk(Qk) ? 0 : function(kk, Rk) {
          const jk = Rk(1 * kk.length, 1) >>> 0;
          return Ek().set(kk, jk / 1), zk = kk.length, jk
        }(Qk, pk.gK5E),
        lk = zk;
      const Sk = pk.BBjN(wk, Tk, ck, yk, Uk, Ak, Ck, Gk, Lk, Dk, Ik, lk);
      if (Sk[3]) throw dk(Sk[2]);
      var qk, nk, Kk = (qk = Sk[0], nk = Sk[1], qk >>>= 0, Ek().subarray(qk / 1, qk / 1 + nk)).slice();
      return pk.Ae4T(Sk[0], 1 * Sk[1], 1), Kk
    }

    function Qk(kk, Rk) {
      const jk = Ik(kk, pk.gK5E, pk.PzqY),
        rk = zk,
        Yk = pk.SlAp(jk, rk, Rk);
      if (Yk[1]) throw dk(Yk[0])
    }

    function wk() {
      pk.RO2k()
    }

    function Tk() {
      return {
        __proto__: null,
        hz8o: {
          __proto__: null,
          kcR0: function(kk, Rk) {
            return ck(Error(Ak(kk, Rk)))
          },
          AZ1E: function(kk, Rk) {
            const jk = Gk(Rk),
              rk = "string" === typeof jk ? jk : void 0;
            var Yk = bk(rk) ? 0 : Ik(rk, pk.gK5E, pk.PzqY),
              Qk = zk;
            Uk().setInt32(kk + 4, Qk, !0), Uk().setInt32(kk + 0, Yk, !0)
          },
          wPMh: function(kk, Rk) {
            throw new Error(Ak(kk, Rk))
          },
          WmLG: function(kk, Rk) {
            console.error(Ak(kk, Rk))
          },
          kc8L: function(kk) {
            dk(kk)
          }
        }
      }
    }

    function ck(kk) {
      Dk === Lk.length && Lk.push(Lk.length + 1);
      const Rk = Dk;
      return Dk = Lk[Rk], Lk[Rk] = kk, Rk
    }
    jk.r(rk), jk.d(rk, {
      cjk: () => Yk,
      SR: () => Qk,
      default: () => Zk,
      initSync: () => Hk,
      Or: () => wk
    });
    let yk = null;

    function Uk() {
      return null !== yk && yk.buffer === pk.memory.buffer || (yk = new DataView(pk.memory.buffer)), yk
    }

    function Ak(kk, Rk) {
      return function(kk, Rk) {
        qk += Rk, qk >= Sk && (lk = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), lk.decode(), qk = Rk);
        return lk.decode(Ek().subarray(kk, kk + Rk))
      }(kk >>> 0, Rk)
    }
    let Ck = null;

    function Ek() {
      return null !== Ck && 0 !== Ck.byteLength || (Ck = new Uint8Array(pk.memory.buffer)), Ck
    }

    function Gk(kk) {
      return Lk[kk]
    }
    let Lk = new Array(1024).fill(void 0);
    Lk.push(void 0, null, !0, !1);
    let Dk = Lk.length;

    function bk(kk) {
      return void 0 === kk || null === kk
    }

    function Bk(kk, Rk) {
      const jk = Rk(4 * kk.length, 4) >>> 0,
        rk = Uk();
      for (let Yk = 0; Yk < kk.length; Yk++) rk.setUint32(jk + 4 * Yk, ck(kk[Yk]), !0);
      return zk = kk.length, jk
    }

    function Ik(kk, Rk, jk) {
      if (void 0 === jk) {
        const jk = nk.encode(kk),
          rk = Rk(jk.length, 1) >>> 0;
        return Ek().subarray(rk, rk + jk.length).set(jk), zk = jk.length, rk
      }
      let rk = kk.length,
        Yk = Rk(rk, 1) >>> 0;
      const Qk = Ek();
      let wk = 0;
      for (; wk < rk; wk++) {
        const Rk = kk.charCodeAt(wk);
        if (Rk > 127) break;
        Qk[Yk + wk] = Rk
      }
      if (wk !== rk) {
        0 !== wk && (kk = kk.slice(wk)), Yk = jk(Yk, rk, rk = wk + 3 * kk.length, 1) >>> 0;
        const Rk = Ek().subarray(Yk + wk, Yk + rk);
        wk += nk.encodeInto(kk, Rk).written, Yk = jk(Yk, rk, wk, 1) >>> 0
      }
      return zk = wk, Yk
    }

    function dk(kk) {
      const Rk = Gk(kk);
      return function(kk) {
        kk < 1028 || (Lk[kk] = Dk, Dk = kk)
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
      return ak = kk, pk = kk.exports, Kk = Rk, yk = null, Ck = null, pk.IWOt(), pk
    }

    function Hk(kk) {
      if (void 0 !== pk) return pk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Rk = Tk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return Fk(new WebAssembly.Instance(kk, Rk), kk)
    }
    async function Zk(kk) {
      if (void 0 !== pk) return pk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module_or_path: kk
      } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Rk = Tk();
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
    var tk = jk(3373),
      Xk = jk(10114);
    class xk extends Error {
      stage;
      constructor(kk, Rk) {
        super((0, tk.B)(kk, Rk), {
          cause: Rk
        }), this.name = "BloxdAnimWasmError", this.stage = kk
      }
    }
    let Jk = null,
      Nk = null;

    function vk() {
      if (Nk) throw Nk
    }
    async function fk(kk, Rk, Yk) {
      vk();
      const Qk = await (Jk ??= (async () => {
        let kk;
        try {
          kk = await (0, tk.D)(new jk.U(jk(46375)), (0, Xk.d)("bloxd_wasm_anim", "optional"))
        } catch (Rk) {
          throw new xk((0, tk.F)(Rk), Rk)
        }
        try {
          await Zk({
            module_or_path: kk
          })
        } catch (Rk) {
          throw new xk("instantiate", Rk)
        }
        return rk
      })(), Jk.catch((() => {
        Jk = null
      })), Jk);
      vk();
      try {
        return Qk.cjk(Object.entries(kk).flat(), [...Rk.mobTypes], [...Rk.vehicleTypes], [...Rk.mobAiStates], [...Rk.playerPoses], "builtIns" in Yk ? Yk.builtIns : void 0)
      } catch (wk) {
        const kk = new xk("call", wk);
        throw wk instanceof WebAssembly.RuntimeError && (Nk = kk), kk
      }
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