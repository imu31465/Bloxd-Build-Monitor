export const id = 89;
export const ids = [89];
export const modules = {
  64124: (ff, tf, If) => {
    ff.exports = If.p + "static/media/bloxd_wasm_recorder_bg.bcb5517b936970694431.wasm"
  },
  64116: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      BloxdRecorderWasmError: () => mf,
      RECORDER_MODULE_ID: () => yf,
      loadRecorderModule: () => Nf,
      markRecorderTrapped: () => Zf,
      prefetchRecorderModule: () => Gf,
      recorderMemoryBytes: () => Mf,
      unloadRecorderModule: () => xf
    });
    var bf = {};
    If.r(bf), If.d(bf, {
      Etf: () => ef,
      mD: () => jf,
      xf: () => Lf,
      default: () => Vf,
      initSync: () => Sf,
      It: () => nf,
      R_: () => Ef,
      Itf: () => af
    });
    class ef {
      __destroy_into_raw() {
        this.__wbg_generation !== sf && zf("Etf");
        const ff = this.__wbg_ptr;
        return this.__wbg_ptr = 0, uf.unregister(this), ff
      }
      free() {
        if (this.__wbg_generation !== sf) return void(this.__wbg_ptr = 0);
        const ff = this.__destroy_into_raw();
        Qf.VYS5(ff, 0)
      }
      busy() {
        this.__wbg_generation !== sf && zf("Etf");
        return 0 !== Qf.pWx3(this.__wbg_ptr)
      }
      command(ff, tf) {
        this.__wbg_generation !== sf && zf("Etf");
        return 0 !== Qf.lWH1(this.__wbg_ptr, ff, tf)
      }
      btf(ff) {
        this.__wbg_generation !== sf && zf("Etf");
        return Qf.BugC(this.__wbg_ptr, ff) >>> 0
      }
      ftf() {
        this.__wbg_generation !== sf && zf("Etf"), Qf.hF4X(this.__wbg_ptr)
      }
      Hff() {
        this.__wbg_generation !== sf && zf("Etf");
        return Qf.aWIF(this.__wbg_ptr) >>> 0
      }
      Fff() {
        this.__wbg_generation !== sf && zf("Etf");
        return Qf.NEBD(this.__wbg_ptr)
      }
      Ltf() {
        this.__wbg_generation !== sf && zf("Etf");
        return Qf.X0eM(this.__wbg_ptr) >>> 0
      }
      ntf() {
        this.__wbg_generation !== sf && zf("Etf");
        return Qf.MJWn(this.__wbg_ptr) >>> 0
      }
      feed(ff) {
        this.__wbg_generation !== sf && zf("Etf");
        return Qf.F0Bq(this.__wbg_ptr, ff) >>> 0
      }
      constructor() {
        const ff = Qf.LcNr();
        return this.__wbg_ptr = ff, this.__wbg_generation = sf, uf.register(this, this.__wbg_ptr, this), this
      }
      etf() {
        this.__wbg_generation !== sf && zf("Etf");
        return Qf.wMPn(this.__wbg_ptr) >>> 0
      }
      pIf() {
        this.__wbg_generation !== sf && zf("Etf");
        return Qf.Bc1U(this.__wbg_ptr) >>> 0
      }
      pff(ff, tf, If) {
        this.__wbg_generation !== sf && zf("Etf");
        return 0 !== Qf.tTQM(this.__wbg_ptr, ff, tf, If)
      }
      stage(ff) {
        this.__wbg_generation !== sf && zf("Etf");
        return Qf.ujtD(this.__wbg_ptr, ff) >>> 0
      }
      step() {
        this.__wbg_generation !== sf && zf("Etf");
        return Qf.Vl6V(this.__wbg_ptr) >>> 0
      }
    }

    function Lf(ff, tf) {
      const If = function(ff, tf, If) {
          if (void 0 === If) {
            const If = Kf.encode(ff),
              bf = tf(If.length, 1) >>> 0;
            return wf().subarray(bf, bf + If.length).set(If), Yf = If.length, bf
          }
          let bf = ff.length,
            ef = tf(bf, 1) >>> 0;
          const Lf = wf();
          let nf = 0;
          for (; nf < bf; nf++) {
            const tf = ff.charCodeAt(nf);
            if (tf > 127) break;
            Lf[ef + nf] = tf
          }
          if (nf !== bf) {
            0 !== nf && (ff = ff.slice(nf)), ef = If(ef, bf, bf = nf + 3 * ff.length, 1) >>> 0;
            const tf = wf().subarray(ef + nf, ef + bf);
            nf += Kf.encodeInto(ff, tf).written, ef = If(ef, bf, nf, 1) >>> 0
          }
          return Yf = nf, ef
        }(ff, Qf.HeYx, Qf.qZTu),
        bf = Yf,
        ef = Qf.iy5w(If, bf, tf);
      if (ef[1]) throw rf(ef[0])
    }

    function nf() {
      Qf.WM3a()
    }

    function Ef() {
      return Qf.AT1u() >>> 0
    }

    function af() {
      return rf(Qf.dINd())
    }

    function df() {
      return {
        __proto__: null,
        qUBB: {
          __proto__: null,
          Cj8Y: function(ff, tf) {
            return Xf(Error(of(ff, tf)))
          },
          wUkr: function() {
            return Xf(Qf.memory)
          },
          DHNm: function(ff, tf) {
            throw new Error(of(ff, tf))
          },
          gNUb: function(ff, tf) {
            console.error(of(ff, tf))
          },
          rGeM: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (ef.prototype[Symbol.dispose] = ef.prototype.free);
    let sf = 0;

    function Df(ff) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const tf = sf;
      return new FinalizationRegistry((If => {
        tf === sf && void 0 !== Qf && ff(If)
      }))
    }

    function zf(ff) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${ff} was used after its instance was recycled (__wbg_reset)`)
    }
    let uf = Df((ff => Qf.VYS5(ff, 1)));

    function Xf(ff) {
      Jf === Uf.length && Uf.push(Uf.length + 1);
      const tf = Jf;
      return Jf = Uf[tf], Uf[tf] = ff, tf
    }

    function of(ff, tf) {
      return function(ff, tf) {
        kf += tf, kf >= Of && (Tf = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Tf.decode(), kf = tf);
        return Tf.decode(wf().subarray(ff, ff + tf))
      }(ff >>> 0, tf)
    }
    let Cf = null;

    function wf() {
      return null !== Cf && 0 !== Cf.byteLength || (Cf = new Uint8Array(Qf.memory.buffer)), Cf
    }
    let Uf = new Array(1024).fill(void 0);
    Uf.push(void 0, null, !0, !1);
    let Jf = Uf.length;

    function rf(ff) {
      const tf = function(ff) {
        return Uf[ff]
      }(ff);
      return function(ff) {
        ff < 1028 || (Uf[ff] = Jf, Jf = ff)
      }(ff), tf
    }
    let Tf = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Tf.decode();
    const Of = 2146435072;
    let kf = 0;
    const Kf = new TextEncoder;
    "encodeInto" in Kf || (Kf.encodeInto = function(ff, tf) {
      const If = Kf.encode(ff);
      return tf.set(If), {
        read: ff.length,
        written: If.length
      }
    });
    let lf, Bf, Qf, Yf = 0;

    function Af(ff, tf) {
      return Bf = ff, Qf = ff.exports, lf = tf, Cf = null, Qf.Nuvc(), Qf
    }

    function Sf(ff) {
      if (void 0 !== Qf) return Qf;
      void 0 !== ff && (Object.getPrototypeOf(ff) === Object.prototype ? ({
        module: ff
      } = ff) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const tf = df();
      ff instanceof WebAssembly.Module || (ff = new WebAssembly.Module(ff));
      return Af(new WebAssembly.Instance(ff, tf), ff)
    }
    async function Vf(ff) {
      if (void 0 !== Qf) return Qf;
      void 0 !== ff && (Object.getPrototypeOf(ff) === Object.prototype ? ({
        module_or_path: ff
      } = ff) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const tf = df();
      ("string" === typeof ff || "function" === typeof Request && ff instanceof Request || "function" === typeof URL && ff instanceof URL) && (ff = fetch(ff));
      const {
        instance: If,
        module: bf
      } = await async function(ff, tf) {
        if ("function" === typeof Response && ff instanceof Response) {
          if (!ff.ok) throw new Error(`failed to fetch Wasm: ${ff.status} ${ff.statusText} fetching '${ff.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ff, tf)
          } catch (If) {
            if (! function(ff) {
                switch (ff) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ff.type) || "application/wasm" === ff.headers.get("Content-Type")) throw If;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", If)
          }
          const bf = await ff.arrayBuffer();
          return await WebAssembly.instantiate(bf, tf)
        } {
          const If = await WebAssembly.instantiate(ff, tf);
          return If instanceof WebAssembly.Instance ? {
            instance: If,
            module: ff
          } : If
        }
      }(await ff, tf);
      return Af(If, bf)
    }

    function jf() {
      Qf = void 0, Bf = void 0, Cf = null, Uf = new Array(1024).fill(void 0), Uf.push(void 0, null, !0, !1), Jf = Uf.length, sf++, uf = Df((ff => Qf.VYS5(ff, 1)))
    }
    var Rf = If(3091),
      Pf = If(8754);
    const yf = 2;
    class mf extends Error {
      stage;
      constructor(ff, tf) {
        super((0, Rf.y)(ff, tf), {
          cause: tf
        }), this.name = "BloxdRecorderWasmError", this.stage = ff
      }
    }
    let hf = null;
    const vf = function(ff) {
      let tf = null,
        If = null,
        bf = null,
        ef = null;
      const Lf = async () => {
        let If = null;
        try {
          return If = tf ??= (0, Rf.C)(ff.url(), (0, Pf.e)(ff.name, "optional")), await If
        } catch (bf) {
          throw tf === If && (tf = null), ff.error((0, Rf.G)(bf), bf)
        }
      };
      return {
        load: () => {
          if (ef) return Promise.reject(ef);
          if (If) return If;
          const tf = (async () => {
            const tf = await Lf();
            try {
              await ff.init(tf)
            } catch (If) {
              throw ff.error("instantiate", If)
            }
            return ff.bindings
          })();
          If = tf, bf = tf;
          const nf = () => {
            bf === tf && (bf = null)
          };
          return tf.then(nf, (() => {
            nf(), If === tf && (If = null)
          })), tf
        },
        prefetch: async () => {
          ef || If || await Lf()
        },
        markTrapped: tf => (ef ??= ff.error("call", tf), ef),
        unload: () => {
          ef || !ff.reset || bf || (ff.reset(), If = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new If.U(If(64124)),
      init: async ff => {
        await Vf({
          module_or_path: ff
        }), hf = af()
      },
      bindings: bf,
      error: (ff, tf) => new mf(ff, tf),
      reset: () => {
        jf(), hf = null
      }
    });

    function Nf() {
      return vf.load()
    }

    function Gf() {
      return vf.prefetch()
    }

    function Zf(ff) {
      return vf.markTrapped(ff)
    }

    function xf() {
      vf.unload()
    }

    function Mf() {
      return hf?.buffer.byteLength ?? 0
    }
  },
  8754: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf
    });
    var bf = If(3091);
    const ef = {
      bloxd_wasm: () => "42efe12087543225680282b7381b29361ba139b681d4fbe5ff47d8191db287a3",
      bloxd_wasm_client: () => "49c3ec4dce4952cff658cdc4bf616bd5d3b4f4e713a3667fa598897ed366ebc4",
      bloxd_wasm_workers: () => "eb64b18c163debb3cf64864c45cbb7bc645d5149074702526944a86b2a222a34",
      bloxd_wasm_models: () => "c159119937ad5c92a089ac4aaff49085e17bad73fe563891a87f266f10b9577c",
      bloxd_wasm_webgpu: () => "3de38877f89aaa9c2b623f3d63385f2b5d55eb296183cb3185295cf413330cc6",
      bloxd_wasm_webgl: () => "90386e8b168c15dcd9213cb470f9ea27575e6a662b3b4656cd4cd34bd2664ad4",
      bloxd_wasm_webgl1: () => "65218dad76e6aee51c0163041636b2354646515f06c297192f1474cfd2c4a0c2",
      bloxd_wasm_replay: () => "c32a7f1c92d2ff0dec3132aaaeca6055ec7d70a45ba509d48da6d33a8d79d1f4",
      bloxd_wasm_recorder: () => "b74096220506ae75770573e56410cbff435e71f14e930b185a28a395cae9c68a",
      bloxd_wasm_anim: () => "14d6533a7b5453d9c25ee8ae114b8c0c4eeb30c6c22a6e660af3b595a0e5ee16",
      bloxd_wasm_textures: () => "a696d858432541acb68125e21c4e68826e7d7cc96f271ee7677d0eba33096dae",
      bloxd_wasm_shader_pack: () => "a3e8dcd68d77d94d4753dba7a7145e9c5dc74c54a40986ab068ffd49dc237c51"
    };
    var Lf = If(6818);

    function nf(ff, tf) {
      const If = Object.prototype.hasOwnProperty.call(ef, ff) ? ef[ff]() : void 0;
      if (void 0 !== If) return {
        sha256: If,
        onMismatch: () => {
          (0, Lf.j)(ff, tf)
        },
        onReloaded: () => {
          (0, Lf.j)(ff, "reload")
        }
      };
      throw new bf.k(`${ff} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);