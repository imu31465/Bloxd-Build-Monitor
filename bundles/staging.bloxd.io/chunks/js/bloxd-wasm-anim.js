export const id = 5;
export const ids = [5];
export const modules = {
  44182: (ff, tf, If) => {
    ff.exports = If.p + "static/media/bloxd_wasm_anim_bg.b3ea81e90ab298ab9c6a.wasm"
  },
  44174: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      BloxdAnimWasmError: () => Pf,
      compileAnimationPackInWasm: () => vf
    });
    var bf = {};

    function ef(ff, tf, If, bf, ef, Lf) {
      const nf = Uf(ff, Qf.URA9),
        Ef = Yf,
        af = Uf(tf, Qf.URA9),
        df = Yf,
        sf = Uf(If, Qf.URA9),
        Df = Yf,
        zf = Uf(bf, Qf.URA9),
        Xf = Yf,
        of = Uf(ef, Qf.URA9),
        Cf = Yf;
      var Jf = wf(Lf) ? 0 : function(ff, tf) {
          const If = tf(1 * ff.length, 1) >>> 0;
          return uf().set(ff, If / 1), Yf = ff.length, If
        }(Lf, Qf.URA9),
        Tf = Yf;
      const Of = Qf.H9ug(nf, Ef, af, df, sf, Df, zf, Xf, of, Cf, Jf, Tf);
      if (Of[3]) throw rf(Of[2]);
      var kf, Kf, lf = (kf = Of[0], Kf = Of[1], kf >>>= 0, uf().subarray(kf / 1, kf / 1 + Kf)).slice();
      return Qf.AqME(Of[0], 1 * Of[1], 1), lf
    }

    function Lf(ff, tf) {
      const If = Jf(ff, Qf.URA9, Qf.B8r5),
        bf = Yf,
        ef = Qf.TNAr(If, bf, tf);
      if (ef[1]) throw rf(ef[0])
    }

    function nf() {
      Qf.KGwt()
    }

    function Ef() {
      return {
        __proto__: null,
        sFKR: {
          __proto__: null,
          KwtB: function(ff, tf) {
            return af(Error(Df(ff, tf)))
          },
          O2gf: function(ff, tf) {
            const If = Xf(tf),
              bf = "string" === typeof If ? If : void 0;
            var ef = wf(bf) ? 0 : Jf(bf, Qf.URA9, Qf.B8r5),
              Lf = Yf;
            sf().setInt32(ff + 4, Lf, !0), sf().setInt32(ff + 0, ef, !0)
          },
          cNfA: function(ff, tf) {
            throw new Error(Df(ff, tf))
          },
          eEuv: function(ff, tf) {
            console.error(Df(ff, tf))
          },
          EMzQ: function(ff) {
            rf(ff)
          }
        }
      }
    }

    function af(ff) {
      Cf === of.length && of.push(of.length + 1);
      const tf = Cf;
      return Cf = of [tf], of [tf] = ff, tf
    }
    If.r(bf), If.d(bf, {
      Pff: () => ef,
      xf: () => Lf,
      default: () => Vf,
      initSync: () => Sf,
      It: () => nf
    });
    let df = null;

    function sf() {
      return null !== df && df.buffer === Qf.memory.buffer || (df = new DataView(Qf.memory.buffer)), df
    }

    function Df(ff, tf) {
      return function(ff, tf) {
        kf += tf, kf >= Of && (Tf = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Tf.decode(), kf = tf);
        return Tf.decode(uf().subarray(ff, ff + tf))
      }(ff >>> 0, tf)
    }
    let zf = null;

    function uf() {
      return null !== zf && 0 !== zf.byteLength || (zf = new Uint8Array(Qf.memory.buffer)), zf
    }

    function Xf(ff) {
      return of [ff]
    }
    let of = new Array(1024).fill(void 0);
    of.push(void 0, null, !0, !1);
    let Cf = of.length;

    function wf(ff) {
      return void 0 === ff || null === ff
    }

    function Uf(ff, tf) {
      const If = tf(4 * ff.length, 4) >>> 0,
        bf = sf();
      for (let ef = 0; ef < ff.length; ef++) bf.setUint32(If + 4 * ef, af(ff[ef]), !0);
      return Yf = ff.length, If
    }

    function Jf(ff, tf, If) {
      if (void 0 === If) {
        const If = Kf.encode(ff),
          bf = tf(If.length, 1) >>> 0;
        return uf().subarray(bf, bf + If.length).set(If), Yf = If.length, bf
      }
      let bf = ff.length,
        ef = tf(bf, 1) >>> 0;
      const Lf = uf();
      let nf = 0;
      for (; nf < bf; nf++) {
        const tf = ff.charCodeAt(nf);
        if (tf > 127) break;
        Lf[ef + nf] = tf
      }
      if (nf !== bf) {
        0 !== nf && (ff = ff.slice(nf)), ef = If(ef, bf, bf = nf + 3 * ff.length, 1) >>> 0;
        const tf = uf().subarray(ef + nf, ef + bf);
        nf += Kf.encodeInto(ff, tf).written, ef = If(ef, bf, nf, 1) >>> 0
      }
      return Yf = nf, ef
    }

    function rf(ff) {
      const tf = Xf(ff);
      return function(ff) {
        ff < 1028 || (of [ff] = Cf, Cf = ff)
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
      return Bf = ff, Qf = ff.exports, lf = tf, df = null, zf = null, Qf.NzAV(), Qf
    }

    function Sf(ff) {
      if (void 0 !== Qf) return Qf;
      void 0 !== ff && (Object.getPrototypeOf(ff) === Object.prototype ? ({
        module: ff
      } = ff) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const tf = Ef();
      ff instanceof WebAssembly.Module || (ff = new WebAssembly.Module(ff));
      return Af(new WebAssembly.Instance(ff, tf), ff)
    }
    async function Vf(ff) {
      if (void 0 !== Qf) return Qf;
      void 0 !== ff && (Object.getPrototypeOf(ff) === Object.prototype ? ({
        module_or_path: ff
      } = ff) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const tf = Ef();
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
    var jf = If(3091),
      Rf = If(8754);
    class Pf extends Error {
      stage;
      constructor(ff, tf) {
        super((0, jf.y)(ff, tf), {
          cause: tf
        }), this.name = "BloxdAnimWasmError", this.stage = ff
      }
    }
    let yf = null,
      mf = null;

    function hf() {
      if (mf) throw mf
    }
    async function vf(ff, tf, ef) {
      hf();
      const Lf = await (yf ??= (async () => {
        let ff;
        try {
          ff = await (0, jf.C)(new If.U(If(44182)), (0, Rf.e)("bloxd_wasm_anim", "optional"))
        } catch (tf) {
          throw new Pf((0, jf.G)(tf), tf)
        }
        try {
          await Vf({
            module_or_path: ff
          })
        } catch (tf) {
          throw new Pf("instantiate", tf)
        }
        return bf
      })(), yf.catch((() => {
        yf = null
      })), yf);
      hf();
      try {
        return Lf.Pff(Object.entries(ff).flat(), [...tf.mobTypes], [...tf.vehicleTypes], [...tf.mobAiStates], [...tf.playerPoses], "builtIns" in ef ? ef.builtIns : void 0)
      } catch (nf) {
        const ff = new Pf("call", nf);
        throw nf instanceof WebAssembly.RuntimeError && (mf = ff), ff
      }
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