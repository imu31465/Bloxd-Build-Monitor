export const id = 4;
export const ids = [4];
export const modules = {
  46011: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/bloxd_wasm_anim_bg.1a9c413e8ae3ef437621.wasm"
  },
  46009: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      BloxdAnimWasmError: () => Lk,
      compileAnimationPackInWasm: () => Ek
    });
    var Xk = {};

    function Sk(kk, ek, Ck, Xk, Sk, Tk) {
      const wk = ck(kk, Zk.D7vt),
        ik = ak,
        Gk = ck(ek, Zk.D7vt),
        Vk = ak,
        Yk = ck(Ck, Zk.D7vt),
        dk = ak,
        uk = ck(Xk, Zk.D7vt),
        Qk = ak,
        Jk = ck(Sk, Zk.D7vt),
        Pk = ak;
      var Ak = xk(Tk) ? 0 : function(kk, ek) {
          const Ck = ek(1 * kk.length, 1) >>> 0;
          return Kk().set(kk, Ck / 1), ak = kk.length, Ck
        }(Tk, Zk.D7vt),
        Uk = ak;
      const Rk = Zk.h9bS(wk, ik, Gk, Vk, Yk, dk, uk, Qk, Jk, Pk, Ak, Uk);
      if (Rk[3]) throw yk(Rk[2]);
      var lk, pk, nk = (lk = Rk[0], pk = Rk[1], lk >>>= 0, Kk().subarray(lk / 1, lk / 1 + pk)).slice();
      return Zk.eQHC(Rk[0], 1 * Rk[1], 1), nk
    }

    function Tk(kk, ek) {
      const Ck = Ak(kk, Zk.D7vt, Zk.MJVA),
        Xk = ak,
        Sk = Zk.vhT9(Ck, Xk, ek);
      if (Sk[1]) throw yk(Sk[0])
    }

    function wk() {
      Zk.KEs4()
    }

    function ik() {
      return {
        __proto__: null,
        KRkT: {
          __proto__: null,
          WYYg: function(kk, ek) {
            return Gk(Error(dk(kk, ek)))
          },
          mh40: function(kk, ek) {
            const Ck = Qk(ek),
              Xk = "string" === typeof Ck ? Ck : void 0;
            var Sk = xk(Xk) ? 0 : Ak(Xk, Zk.D7vt, Zk.MJVA),
              Tk = ak;
            Yk().setInt32(kk + 4, Tk, !0), Yk().setInt32(kk + 0, Sk, !0)
          },
          VlPB: function(kk, ek) {
            throw new Error(dk(kk, ek))
          },
          fINv: function(kk, ek) {
            console.error(dk(kk, ek))
          },
          x4K8: function(kk) {
            yk(kk)
          }
        }
      }
    }

    function Gk(kk) {
      Pk === Jk.length && Jk.push(Jk.length + 1);
      const ek = Pk;
      return Pk = Jk[ek], Jk[ek] = kk, ek
    }
    Ck.r(Xk), Ck.d(Xk, {
      bek: () => Sk,
      le: () => Tk,
      default: () => rk,
      initSync: () => bk,
      re: () => wk
    });
    let Vk = null;

    function Yk() {
      return null !== Vk && Vk.buffer === Zk.memory.buffer || (Vk = new DataView(Zk.memory.buffer)), Vk
    }

    function dk(kk, ek) {
      return function(kk, ek) {
        lk += ek, lk >= Rk && (Uk = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Uk.decode(), lk = ek);
        return Uk.decode(Kk().subarray(kk, kk + ek))
      }(kk >>> 0, ek)
    }
    let uk = null;

    function Kk() {
      return null !== uk && 0 !== uk.byteLength || (uk = new Uint8Array(Zk.memory.buffer)), uk
    }

    function Qk(kk) {
      return Jk[kk]
    }
    let Jk = new Array(1024).fill(void 0);
    Jk.push(void 0, null, !0, !1);
    let Pk = Jk.length;

    function xk(kk) {
      return void 0 === kk || null === kk
    }

    function ck(kk, ek) {
      const Ck = ek(4 * kk.length, 4) >>> 0,
        Xk = Yk();
      for (let Sk = 0; Sk < kk.length; Sk++) Xk.setUint32(Ck + 4 * Sk, Gk(kk[Sk]), !0);
      return ak = kk.length, Ck
    }

    function Ak(kk, ek, Ck) {
      if (void 0 === Ck) {
        const Ck = pk.encode(kk),
          Xk = ek(Ck.length, 1) >>> 0;
        return Kk().subarray(Xk, Xk + Ck.length).set(Ck), ak = Ck.length, Xk
      }
      let Xk = kk.length,
        Sk = ek(Xk, 1) >>> 0;
      const Tk = Kk();
      let wk = 0;
      for (; wk < Xk; wk++) {
        const ek = kk.charCodeAt(wk);
        if (ek > 127) break;
        Tk[Sk + wk] = ek
      }
      if (wk !== Xk) {
        0 !== wk && (kk = kk.slice(wk)), Sk = Ck(Sk, Xk, Xk = wk + 3 * kk.length, 1) >>> 0;
        const ek = Kk().subarray(Sk + wk, Sk + Xk);
        wk += pk.encodeInto(kk, ek).written, Sk = Ck(Sk, Xk, wk, 1) >>> 0
      }
      return ak = wk, Sk
    }

    function yk(kk) {
      const ek = Qk(kk);
      return function(kk) {
        kk < 1028 || (Jk[kk] = Pk, Pk = kk)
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
      return fk = kk, Zk = kk.exports, nk = ek, Vk = null, uk = null, Zk.xrZj(), Zk
    }

    function bk(kk) {
      if (void 0 !== Zk) return Zk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ek = ik();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return qk(new WebAssembly.Instance(kk, ek), kk)
    }
    async function rk(kk) {
      if (void 0 !== Zk) return Zk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module_or_path: kk
      } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ek = ik();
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
    var Mk = Ck(3577),
      jk = Ck(11170);
    class Lk extends Error {
      stage;
      constructor(kk, ek) {
        super((0, Mk.z)(kk, ek), {
          cause: ek
        }), this.name = "BloxdAnimWasmError", this.stage = kk
      }
    }
    let zk = null,
      hk = null;

    function Dk() {
      if (hk) throw hk
    }
    async function Ek(kk, ek, Sk) {
      Dk();
      const Tk = await (zk ??= (async () => {
        let kk;
        try {
          kk = await (0, Mk.A)(new Ck.U(Ck(46011)), (0, jk.e)("bloxd_wasm_anim", "optional"))
        } catch (ek) {
          throw new Lk((0, Mk.I)(ek), ek)
        }
        try {
          await rk({
            module_or_path: kk
          })
        } catch (ek) {
          throw new Lk("instantiate", ek)
        }
        return Xk
      })(), zk.catch((() => {
        zk = null
      })), zk);
      Dk();
      try {
        return Tk.bek(Object.entries(kk).flat(), [...ek.mobTypes], [...ek.vehicleTypes], [...ek.mobAiStates], [...ek.playerPoses], "builtIns" in Sk ? Sk.builtIns : void 0)
      } catch (wk) {
        const kk = new Lk("call", wk);
        throw wk instanceof WebAssembly.RuntimeError && (hk = kk), kk
      }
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