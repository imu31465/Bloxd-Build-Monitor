export const id = 171;
export const ids = [171];
export const modules = {
  8747: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      loadPageShaderPackCompiler: () => Ct
    });
    var bf = {};
    If.r(bf), If.d(bf, {
      QG: () => ef,
      rR: () => Lf,
      default: () => Wf,
      YG: () => nf,
      mG: () => Ef,
      initSync: () => Mf,
      It: () => af,
      vG: () => df,
      xG: () => sf,
      iG: () => Df,
      pB: () => zf,
      WG: () => uf,
      jR: () => Xf,
      pG: () => of
    });
    class ef {
      static __wrap(ff) {
        const tf = Object.create(ef.prototype);
        return tf.__wbg_ptr = ff, wf.register(tf, tf.__wbg_ptr, tf), tf
      }
      __destroy_into_raw() {
        const ff = this.__wbg_ptr;
        return this.__wbg_ptr = 0, wf.unregister(this), ff
      }
      free() {
        const ff = this.__destroy_into_raw();
        Gf.mnOM(ff, 0)
      }
      get bZ() {
        let ff, tf;
        try {
          const If = Gf.Ogax(this.__wbg_ptr);
          return ff = If[0], tf = If[1], kf(If[0], If[1])
        } finally {
          Gf.JmuZ(ff, tf, 1)
        }
      }
      get features() {
        const ff = Gf.rYTH(this.__wbg_ptr);
        var tf = Jf(ff[0], ff[1]);
        return Gf.JmuZ(ff[0], 4 * ff[1], 4), tf
      }
      get hooks() {
        const ff = Gf.SsBI(this.__wbg_ptr);
        var tf = rf(ff[0], ff[1]).slice();
        return Gf.JmuZ(ff[0], 1 * ff[1], 1), tf
      }
      mapValidationMessage(ff, tf, If, bf, ef) {
        let Lf, nf;
        try {
          const df = Gf.W8sG(this.__wbg_ptr, ff, tf, If, Uf(bf), Uf(ef));
          var Ef = df[0],
            af = df[1];
          if (df[3]) throw Ef = 0, af = 0, Rf(df[2]);
          return Lf = Ef, nf = af, kf(Ef, af)
        } finally {
          Gf.JmuZ(Lf, nf, 1)
        }
      }
      get moduleCodes() {
        const ff = Gf.Twlc(this.__wbg_ptr);
        var tf = Jf(ff[0], ff[1]);
        return Gf.JmuZ(ff[0], 4 * ff[1], 4), tf
      }
      get eZ() {
        let ff, tf;
        try {
          const If = Gf.cItQ(this.__wbg_ptr);
          return ff = If[0], tf = If[1], kf(If[0], If[1])
        } finally {
          Gf.JmuZ(ff, tf, 1)
        }
      }
      get reads() {
        const ff = Gf.fX7O(this.__wbg_ptr);
        var tf = Jf(ff[0], ff[1]);
        return Gf.JmuZ(ff[0], 4 * ff[1], 4), tf
      }
      get validationModuleCodes() {
        const ff = Gf.KYoU(this.__wbg_ptr);
        var tf = Jf(ff[0], ff[1]);
        return Gf.JmuZ(ff[0], 4 * ff[1], 4), tf
      }
      get validationModuleKeys() {
        const ff = Gf.nfPd(this.__wbg_ptr);
        var tf = rf(ff[0], ff[1]).slice();
        return Gf.JmuZ(ff[0], 1 * ff[1], 1), tf
      }
      get variantFlags() {
        const ff = Gf.jCVm(this.__wbg_ptr);
        var tf, If, bf = (tf = ff[0], If = ff[1], tf >>>= 0, (null !== Kf && 0 !== Kf.byteLength || (Kf = new Uint16Array(Gf.memory.buffer)), Kf).subarray(tf / 2, tf / 2 + If)).slice();
        return Gf.JmuZ(ff[0], 2 * ff[1], 2), bf
      }
      get sZ() {
        let ff, tf;
        try {
          const If = Gf.lAoH(this.__wbg_ptr);
          return ff = If[0], tf = If[1], kf(If[0], If[1])
        } finally {
          Gf.JmuZ(ff, tf, 1)
        }
      }
    }

    function Lf(ff, tf, If, bf, Lf, nf, Ef) {
      const af = jf(ff, Gf.KoP5),
        df = Zf,
        sf = jf(tf, Gf.KoP5),
        Df = Zf,
        zf = jf(If, Gf.KoP5),
        uf = Zf,
        Xf = Vf(bf, Gf.KoP5),
        of = Zf,
        Cf = jf(Lf, Gf.KoP5),
        wf = Zf,
        Uf = jf(nf, Gf.KoP5),
        Jf = Zf,
        rf = jf(Ef, Gf.KoP5),
        Tf = Zf,
        Of = Gf.sypA(af, df, sf, Df, zf, uf, Xf, of, Cf, wf, Uf, Jf, rf, Tf);
      if (Of[2]) throw Rf(Of[1]);
      return ef.__wrap(Of[0])
    }

    function nf() {
      const ff = Gf.Q3Bt();
      var tf = Jf(ff[0], ff[1]);
      return Gf.JmuZ(ff[0], 4 * ff[1], 4), tf
    }

    function Ef() {
      const ff = Gf.gXuA();
      var tf = Jf(ff[0], ff[1]);
      return Gf.JmuZ(ff[0], 4 * ff[1], 4), tf
    }

    function af() {
      Gf.q0e0()
    }

    function df(ff, tf, If, bf, ef) {
      let Lf, nf;
      try {
        const df = jf(ff, Gf.KoP5),
          sf = Zf,
          Df = Vf(tf, Gf.KoP5),
          zf = Zf,
          uf = jf(If, Gf.KoP5),
          Xf = Zf,
          of = Vf(bf, Gf.KoP5),
          Cf = Zf,
          wf = function(ff, tf) {
            const If = tf(1 * ff.length, 1) >>> 0;
            return Qf().set(ff, If / 1), Zf = ff.length, If
          }(ef, Gf.KoP5),
          Uf = Zf,
          Jf = Gf.SGhR(df, sf, Df, zf, uf, Xf, of, Cf, wf, Uf);
        var Ef = Jf[0],
          af = Jf[1];
        if (Jf[3]) throw Ef = 0, af = 0, Rf(Jf[2]);
        return Lf = Ef, nf = af, kf(Ef, af)
      } finally {
        Gf.JmuZ(Lf, nf, 1)
      }
    }

    function sf() {
      let ff, tf;
      try {
        const If = Gf.kSJF();
        return ff = If[0], tf = If[1], kf(If[0], If[1])
      } finally {
        Gf.JmuZ(ff, tf, 1)
      }
    }

    function Df(ff) {
      let tf, If;
      try {
        const Lf = Gf.qkUv(ff);
        var bf = Lf[0],
          ef = Lf[1];
        if (Lf[3]) throw bf = 0, ef = 0, Rf(Lf[2]);
        return tf = bf, If = ef, kf(bf, ef)
      } finally {
        Gf.JmuZ(tf, If, 1)
      }
    }

    function zf() {
      return Gf.OPny() >>> 0
    }

    function uf() {
      let ff, tf;
      try {
        const If = Gf.zaKD();
        return ff = If[0], tf = If[1], kf(If[0], If[1])
      } finally {
        Gf.JmuZ(ff, tf, 1)
      }
    }

    function Xf(ff, tf) {
      let If, bf;
      try {
        const nf = jf(ff, Gf.KoP5),
          Ef = Zf,
          af = Vf(tf, Gf.KoP5),
          df = Zf,
          sf = Gf.jPed(nf, Ef, af, df);
        var ef = sf[0],
          Lf = sf[1];
        if (sf[3]) throw ef = 0, Lf = 0, Rf(sf[2]);
        return If = ef, bf = Lf, kf(ef, Lf)
      } finally {
        Gf.JmuZ(If, bf, 1)
      }
    }

    function of(ff) {
      let tf, If;
      try {
        const Lf = Gf.Q9jZ(Uf(ff));
        var bf = Lf[0],
          ef = Lf[1];
        if (Lf[3]) throw bf = 0, ef = 0, Rf(Lf[2]);
        return tf = bf, If = ef, kf(bf, ef)
      } finally {
        Gf.JmuZ(tf, If, 1)
      }
    }

    function Cf() {
      return {
        __proto__: null,
        nTjs: {
          __proto__: null,
          ZNyC: function(ff, tf) {
            return Uf(Error(kf(ff, tf)))
          },
          v0mq: function(ff) {
            return null === Yf(ff)
          },
          Dl9K: function(ff) {
            return "string" === typeof Yf(ff)
          },
          SEMP: function(ff, tf) {
            const If = Yf(tf),
              bf = "string" === typeof If ? If : void 0;
            var ef, Lf = void 0 === (ef = bf) || null === ef ? 0 : function(ff, tf, If) {
                if (void 0 === If) {
                  const If = hf.encode(ff),
                    bf = tf(If.length, 1) >>> 0;
                  return Qf().subarray(bf, bf + If.length).set(If), Zf = If.length, bf
                }
                let bf = ff.length,
                  ef = tf(bf, 1) >>> 0;
                const Lf = Qf();
                let nf = 0;
                for (; nf < bf; nf++) {
                  const tf = ff.charCodeAt(nf);
                  if (tf > 127) break;
                  Lf[ef + nf] = tf
                }
                if (nf !== bf) {
                  0 !== nf && (ff = ff.slice(nf)), ef = If(ef, bf, bf = nf + 3 * ff.length, 1) >>> 0;
                  const tf = Qf().subarray(ef + nf, ef + bf);
                  nf += hf.encodeInto(ff, tf).written, ef = If(ef, bf, nf, 1) >>> 0
                }
                return Zf = nf, ef
              }(bf, Gf.KoP5, Gf.KlN7),
              nf = Zf;
            Of().setInt32(ff + 4, nf, !0), Of().setInt32(ff + 0, Lf, !0)
          },
          he5g: function(ff, tf) {
            throw new Error(kf(ff, tf))
          },
          YJ8S: function(ff, tf) {
            return Yf(ff).charCodeAt(tf >>> 0)
          },
          Ucel: function(ff, tf) {
            console.error(kf(ff, tf))
          },
          TtEU: function(ff) {
            return Yf(ff).length
          },
          x4tS: function(ff, tf) {
            return Uf(kf(ff, tf))
          },
          ImXj: function(ff) {
            Rf(ff)
          }
        }
      }
    }
    Symbol.dispose && (ef.prototype[Symbol.dispose] = ef.prototype.free);
    const wf = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ff => Gf.mnOM(ff, 1)));

    function Uf(ff) {
      Sf === Af.length && Af.push(Af.length + 1);
      const tf = Sf;
      return Sf = Af[tf], Af[tf] = ff, tf
    }

    function Jf(ff, tf) {
      ff >>>= 0;
      const If = Of(),
        bf = [];
      for (let ef = ff; ef < ff + 4 * tf; ef += 4) bf.push(Rf(If.getUint32(ef, !0)));
      return bf
    }

    function rf(ff, tf) {
      return ff >>>= 0, Qf().subarray(ff / 1, ff / 1 + tf)
    }
    let Tf = null;

    function Of() {
      return null !== Tf && Tf.buffer === Gf.memory.buffer || (Tf = new DataView(Gf.memory.buffer)), Tf
    }

    function kf(ff, tf) {
      return function(ff, tf) {
        mf += tf, mf >= yf && (Pf = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Pf.decode(), mf = tf);
        return Pf.decode(Qf().subarray(ff, ff + tf))
      }(ff >>> 0, tf)
    }
    let Kf = null;
    let lf = null;
    let Bf = null;

    function Qf() {
      return null !== Bf && 0 !== Bf.byteLength || (Bf = new Uint8Array(Gf.memory.buffer)), Bf
    }

    function Yf(ff) {
      return Af[ff]
    }
    let Af = new Array(1024).fill(void 0);
    Af.push(void 0, null, !0, !1);
    let Sf = Af.length;

    function Vf(ff, tf) {
      const If = tf(4 * ff.length, 4) >>> 0;
      return (null !== lf && 0 !== lf.byteLength || (lf = new Uint32Array(Gf.memory.buffer)), lf).set(ff, If / 4), Zf = ff.length, If
    }

    function jf(ff, tf) {
      const If = tf(4 * ff.length, 4) >>> 0,
        bf = Of();
      for (let ef = 0; ef < ff.length; ef++) bf.setUint32(If + 4 * ef, Uf(ff[ef]), !0);
      return Zf = ff.length, If
    }

    function Rf(ff) {
      const tf = Yf(ff);
      return function(ff) {
        ff < 1028 || (Af[ff] = Sf, Sf = ff)
      }(ff), tf
    }
    let Pf = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Pf.decode();
    const yf = 2146435072;
    let mf = 0;
    const hf = new TextEncoder;
    "encodeInto" in hf || (hf.encodeInto = function(ff, tf) {
      const If = hf.encode(ff);
      return tf.set(If), {
        read: ff.length,
        written: If.length
      }
    });
    let vf, Nf, Gf, Zf = 0;

    function xf(ff, tf) {
      return Nf = ff, Gf = ff.exports, vf = tf, Tf = null, Kf = null, lf = null, Bf = null, Gf.G6x2(), Gf
    }

    function Mf(ff) {
      if (void 0 !== Gf) return Gf;
      void 0 !== ff && (Object.getPrototypeOf(ff) === Object.prototype ? ({
        module: ff
      } = ff) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const tf = Cf();
      ff instanceof WebAssembly.Module || (ff = new WebAssembly.Module(ff));
      return xf(new WebAssembly.Instance(ff, tf), ff)
    }
    async function Wf(ff) {
      if (void 0 !== Gf) return Gf;
      void 0 !== ff && (Object.getPrototypeOf(ff) === Object.prototype ? ({
        module_or_path: ff
      } = ff) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const tf = Cf();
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
      return xf(If, bf)
    }
    var qf = If(3091),
      gf = If(8754);
    class pf extends Error {
      stage;
      constructor(ff, tf) {
        super((0, qf.y)(ff, tf), {
          cause: tf
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ff
      }
    }
    let Ff = null,
      Hf = null;

    function ft() {
      return Ff ? Promise.resolve(Ff) : (Hf || (Hf = async function() {
        let ff;
        try {
          ff = await (0, qf.C)(new If.U(If(8759)), (0, gf.e)("bloxd_wasm_shader_pack", "optional"))
        } catch (tf) {
          throw new pf((0, qf.G)(tf), tf)
        }
        try {
          await Wf({
            module_or_path: ff
          })
        } catch (tf) {
          throw new pf("instantiate", tf)
        }
        return Ff = bf, Ff
      }(), Hf.then(void 0, (() => {
        Hf = null
      }))), Hf)
    }
    var tt = If(8767);

    function It(ff) {
      let [tf, If, bf, ef] = ff;
      const Lf = {
        file: tf,
        line: If,
        message: bf
      };
      return ef && (Lf.variants = ef.map(tt.k)), Lf
    }

    function bt(ff) {
      return JSON.parse(ff).map(It)
    }

    function et(ff, tf) {
      if (!Number.isInteger(ff) || ff < 0 || ff > 4294967295) throw new Error(`${tf} ${ff} is not a whole number from 0 to 4294967295`);
      return ff
    }

    function Lt(ff) {
      return [ff.named.map((ff => ff.name)), Uint32Array.from(ff.named, (ff => et(ff.id, "Texture ID")))]
    }
    const nt = new WeakMap;
    const Et = new WeakMap,
      dt = new WeakSet;

    function ct(ff, tf) {
      if (dt.has(ff)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return tf()
      } catch (If) {
        throw If instanceof WebAssembly.RuntimeError && dt.add(ff), If
      }
    }

    function st(ff) {
      let tf = Et.get(ff);
      if (!tf) {
        let If, bf;
        tf = {
          rR: (tf, If) => ct(ff, (() => function(ff, tf, If) {
            const bf = ff.rR(tf.map((ff => ff.path)), tf.map((ff => ff.source)), ...Lt(If), If.aliases.map((ff => ff.name)), If.aliases.map((ff => ff.texture)), If.aliases.map((ff => ff.kind)));
            let ef = !1;
            try {
              const ff = bf.validationModuleCodes,
                tf = Array.from(bf.validationModuleKeys, ((tf, If) => ({
                  key: (0, tt.k)(tf),
                  code: ff[If]
                }))),
                If = {
                  errors: bt(bf.bZ),
                  offInStrict: bt(bf.eZ),
                  warnings: bt(bf.sZ),
                  variants: (0, tt.d)(bf),
                  validationModules: tf,
                  features: bf.features
                };
              return tf.forEach(((ff, tf) => {
                nt.set(ff, {
                  pack: bf,
                  index: tf
                })
              })), ef = tf.length > 0, If
            } finally {
              ef || bf.free()
            }
          }(ff, tf, If))),
          mapValidationMessage: (tf, If) => {
            const bf = nt.get(tf);
            if (!bf) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return It(JSON.parse(ct(ff, (() => bf.pack.mapValidationMessage(bf.index, If.lineNum, If.linePos, If.message, If.type)))))
          },
          vG: tf => ct(ff, (() => function(ff, tf) {
            const If = new Int32Array(tf.length),
              bf = [];
            return tf.forEach(((ff, tf) => {
              If[tf] = ff.variants ? ff.variants.length : -1;
              for (const If of ff.variants ?? []) bf.push((0, tt.g)(If))
            })), bt(ff.vG(tf.map((ff => ff.file)), Uint32Array.from(tf, (ff => et(ff.line, "Diagnostic line"))), tf.map((ff => ff.message)), If, Uint8Array.from(bf)))
          }(ff, tf))),
          jR: tf => ct(ff, (() => ff.jR(...Lt(tf)))),
          get SHADER_PACK_HEADER_VERSION() {
            return If ??= ct(ff, (() => ff.WG())), If
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return bf ??= ct(ff, (() => {
              const tf = ff.mG();
              return ff.YG().map(((ff, If) => ({
                path: ff,
                source: tf[If]
              })))
            })), bf
          },
          pG: tf => ct(ff, (() => ff.pG(tf))),
          resolveHeader: tf => ct(ff, (() => ff.iG((0, tt.g)(tf)))),
          xG: () => ct(ff, (() => ff.xG()))
        }, Et.set(ff, tf)
      }
      return tf
    }
    var Dt = If(5520),
      zt = If(987),
      ut = If(5205);
    const Xt = "bloxdShaderPackWasmFailureReported";
    let ot = null;

    function Ct() {
      return ot ??= async function() {
        if ("undefined" === typeof WebAssembly) return wt("unsupported", "This browser has no WebAssembly"), null;
        const ff = (0, ut.loadShaderPackTextures)().then((() => !0), (ff => (console.error("Could not load the shader pack textures, so shader packs can't run", ff), !1)));
        try {
          await (0, zt.l)();
          const tf = await async function() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ft;
            return st(await ff())
          }();
          return await ff ? tf : null
        } catch (tf) {
          const ff = tf instanceof Error ? tf.message : String(tf);
          return wt(Dt.e[tf instanceof pf ? tf.stage : "instantiate"], ff), null
        }
      }(), ot
    }

    function wt(ff, tf) {
      (0, Dt.i)(Xt, `Shader pack wasm ${ff}, so shader packs can't run: ${tf}`, tf, `shader_pack_${ff}`)
    }
  },
  8759: (ff, tf, If) => {
    ff.exports = If.p + "static/media/bloxd_wasm_shader_pack_bg.4a912f96fa6c90f1f8c7.wasm"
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
  },
  8767: (ff, tf, If) => {
    If.d(tf, {
      b: () => Qf,
      d: () => Yf,
      g: () => Kf,
      k: () => kf
    });
    var bf = If(8776);
    const ef = 8,
      Lf = 3,
      nf = 1,
      Ef = 2,
      af = 4,
      df = 8,
      sf = 16,
      Df = 32,
      zf = 64,
      uf = 128,
      Xf = 256,
      of = 512,
      Cf = 1024,
      wf = 2048,
      Uf = 16384,
      Jf = 32768,
      rf = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", bf.k, bf.i];

    function Tf(ff) {
      if (!ff) return 0;
      const tf = rf.indexOf(ff);
      if (tf <= 0) throw new Error(`"${ff}" is not a shader pack hook function`);
      return tf
    }

    function Of(ff) {
      if (0 === ff) return null;
      const tf = rf[ff];
      if (void 0 === tf) throw new Error(`${ff} is not a shader pack hook function id`);
      return tf
    }

    function kf(ff) {
      const tf = bf.c.length;
      return {
        strict: ff >= tf,
        program: bf.c[ff % tf]
      }
    }

    function Kf(ff) {
      return Number(ff.strict) * bf.c.length + bf.c.indexOf(ff.program)
    }

    function lf(ff) {
      return "" === ff ? [] : ff.split(" ")
    }

    function Bf(ff) {
      if (null === ff) return 0;
      if (ff === bf.k) return Xf;
      if (ff === bf.i) return of;
      throw new Error(`"${ff}" is not what bloxdSky calls`)
    }

    function Qf(ff) {
      const tf = {
        variantFlags: new Uint16Array(ef),
        hooks: new Uint8Array(ef * Lf),
        moduleCodes: Array(ef).fill(""),
        reads: Array(2 * ef).fill("")
      };
      for (const If of ff) {
        const ff = Kf(If.key),
          bf = (ff, tf) => null === If.hooks.surface || If.reads.fragment.includes(ff) ? 0 : tf;
        tf.variantFlags[ff] = (If.sceneDepth ? nf : 0) | (If.movesVertices ? Ef : 0) | (If.sunShadow ? af : 0) | (If.airShadow ? df : 0) | (If.discards ? sf : 0) | bf("localPosition", Df) | bf("enchantSpeed", zf) | bf("enchantTier", uf) | Bf(If.sky) | (If.noise ? Cf : 0) | (If.stars ? wf : 0) | (If.texel ? Uf : 0) | (If.skyCells ? Jf : 0), tf.hooks[ff * Lf] = Tf(If.hooks.vertex), tf.hooks[ff * Lf + 1] = Tf(If.hooks.surface), tf.hooks[ff * Lf + 2] = Tf(If.hooks.light), tf.moduleCodes[ff] = If.moduleCode, tf.reads[2 * ff] = If.reads.vertex.join(" "), tf.reads[2 * ff + 1] = If.reads.fragment.join(" ")
      }
      if (ff.some((ff => void 0 !== ff.retryModuleCode))) {
        const If = Array(ef).fill("");
        for (const tf of ff) If[Kf(tf.key)] = tf.retryModuleCode ?? "";
        tf.moduleCodes.push(...If)
      }
      return tf
    }

    function Yf(ff) {
      const {
        hooks: tf,
        moduleCodes: If,
        reads: Df
      } = ff;
      return Array.from(ff.variantFlags, ((ff, zf) => {
        const uf = zf * Lf,
          rf = If[ef + zf];
        return {
          key: kf(zf),
          hooks: {
            vertex: Of(tf[uf]),
            surface: Of(tf[uf + 1]),
            light: Of(tf[uf + 2])
          },
          moduleCode: If[zf],
          sceneDepth: 0 !== (ff & nf),
          sunShadow: 0 !== (ff & af),
          airShadow: 0 !== (ff & df),
          movesVertices: 0 !== (ff & Ef),
          discards: 0 !== (ff & sf),
          sky: 0 !== (ff & Xf) ? bf.k : 0 !== (ff & of) ? bf.i : null,
          noise: 0 !== (ff & Cf),
          stars: 0 !== (ff & wf),
          texel: 0 !== (ff & Uf),
          skyCells: 0 !== (ff & Jf),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(If[zf]),
          reads: {
            vertex: lf(Df[2 * zf]),
            fragment: lf(Df[2 * zf + 1])
          },
          ...rf ? {
            retryModuleCode: rf
          } : {}
        }
      }))
    }
  },
  8776: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      e: () => Lf,
      i: () => nf,
      k: () => ef,
      n: () => df,
      p: () => sf,
      t: () => Ef,
      w: () => af
    });
    const bf = ["terrain", "liquid", "model", "sky"],
      ef = "bloxdSkyLight",
      Lf = "bloxdSky",
      nf = "bloxdDefaultSkyLight";

    function Ef() {
      const ff = [];
      for (const tf of [!1, !0])
        for (const If of bf) ff.push({
          strict: tf,
          program: If
        });
      return ff
    }

    function af(ff) {
      return `${ff.strict?"strict":"allow"}.${ff.program}`
    }

    function df(ff) {
      return !ff.hooks.vertex && !ff.hooks.surface && !ff.hooks.light
    }

    function sf(ff, tf) {
      return "off" !== tf && (null === ff || ff.some((ff => ff.key.strict === ("strict" === tf) && !df(ff))))
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);