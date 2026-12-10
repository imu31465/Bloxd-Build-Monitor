export const id = 90;
export const ids = [90];
export const modules = {
  64135: (ff, tf, If) => {
    ff.exports = If.p + "static/media/bloxd_wasm_replay_bg.ed5cc7d5b08261e02ab1.wasm"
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
  64126: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      BloxdReplayWasmError: () => mf,
      loadReplayModule: () => Mf,
      markReplayTrapped: () => gf,
      replayMemoryBytes: () => qf,
      unloadReplayModule: () => Wf
    });
    var bf = {};
    If.r(bf), If.d(bf, {
      atf: () => ef,
      mD: () => Rf,
      xf: () => Lf,
      default: () => jf,
      initSync: () => Vf,
      It: () => nf,
      R_: () => Ef,
      dtf: () => af
    });
    class ef {
      __destroy_into_raw() {
        this.__wbg_generation !== sf && zf("atf");
        const ff = this.__wbg_ptr;
        return this.__wbg_ptr = 0, uf.unregister(this), ff
      }
      free() {
        if (this.__wbg_generation !== sf) return void(this.__wbg_ptr = 0);
        const ff = this.__destroy_into_raw();
        Yf.WrMw(ff, 0)
      }
      Dtf(ff, tf, If, bf, ef, Lf) {
        this.__wbg_generation !== sf && zf("atf"), Yf.qPbq(this.__wbg_ptr, ff, tf, If, bf, ef, Lf)
      }
      close() {
        this.__wbg_generation !== sf && zf("atf"), Yf.cgmT(this.__wbg_ptr)
      }
      crop(ff, tf) {
        this.__wbg_generation !== sf && zf("atf"), Yf.BtX1(this.__wbg_ptr, ff, tf)
      }
      Ctf(ff, tf) {
        this.__wbg_generation !== sf && zf("atf"), Yf.vC04(this.__wbg_ptr, ff, tf)
      }
      Jtf() {
        this.__wbg_generation !== sf && zf("atf");
        return Yf.KKdf(this.__wbg_ptr) >>> 0
      }
      Utf() {
        this.__wbg_generation !== sf && zf("atf");
        return Yf.ke4L(this.__wbg_ptr) >>> 0
      }
      Otf() {
        this.__wbg_generation !== sf && zf("atf");
        return Yf.a9jb(this.__wbg_ptr) >>> 0
      }
      ktf() {
        this.__wbg_generation !== sf && zf("atf");
        return Yf.Gd5o(this.__wbg_ptr) >>> 0
      }
      Xtf(ff, tf) {
        this.__wbg_generation !== sf && zf("atf"), Yf.deOS(this.__wbg_ptr, ff, tf)
      }
      constructor() {
        const ff = Yf.jwTf();
        return this.__wbg_ptr = ff, this.__wbg_generation = sf, uf.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== sf && zf("atf"), Yf.IRjt(this.__wbg_ptr)
      }
      etf() {
        this.__wbg_generation !== sf && zf("atf");
        return Yf.bdT2(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== sf && zf("atf"), Yf.haa2(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== sf && zf("atf"), Yf.SUg7(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== sf && zf("atf");
        return Yf.eAXS(this.__wbg_ptr) >>> 0
      }
      Ktf() {
        this.__wbg_generation !== sf && zf("atf"), Yf.Had3(this.__wbg_ptr)
      }
      seek(ff, tf) {
        this.__wbg_generation !== sf && zf("atf"), Yf.g2Im(this.__wbg_ptr, ff, tf)
      }
      Btf(ff) {
        this.__wbg_generation !== sf && zf("atf"), Yf.psvJ(this.__wbg_ptr, ff)
      }
      ztf(ff, tf) {
        this.__wbg_generation !== sf && zf("atf");
        const If = function(ff, tf) {
            const If = tf(8 * ff.length, 8) >>> 0;
            return function() {
              null !== of && 0 !== of.byteLength || (of = new Float64Array(Yf.memory.buffer));
              return of
            }().set(ff, If / 8), Af = ff.length, If
          }(tf, Yf.fkE4),
          bf = Af;
        Yf.x1rk(this.__wbg_ptr, ff, If, bf)
      }
      stf(ff, tf) {
        this.__wbg_generation !== sf && zf("atf"), Yf.oL97(this.__wbg_ptr, ff, tf)
      }
      ltf(ff) {
        this.__wbg_generation !== sf && zf("atf"), Yf.J21D(this.__wbg_ptr, ff)
      }
      stage(ff) {
        this.__wbg_generation !== sf && zf("atf");
        return Yf.M8gV(this.__wbg_ptr, ff) >>> 0
      }
      step(ff, tf) {
        this.__wbg_generation !== sf && zf("atf");
        return Yf.Iw9v(this.__wbg_ptr, ff, tf) >>> 0
      }
    }

    function Lf(ff, tf) {
      const If = function(ff, tf, If) {
          if (void 0 === If) {
            const If = lf.encode(ff),
              bf = tf(If.length, 1) >>> 0;
            return Uf().subarray(bf, bf + If.length).set(If), Af = If.length, bf
          }
          let bf = ff.length,
            ef = tf(bf, 1) >>> 0;
          const Lf = Uf();
          let nf = 0;
          for (; nf < bf; nf++) {
            const tf = ff.charCodeAt(nf);
            if (tf > 127) break;
            Lf[ef + nf] = tf
          }
          if (nf !== bf) {
            0 !== nf && (ff = ff.slice(nf)), ef = If(ef, bf, bf = nf + 3 * ff.length, 1) >>> 0;
            const tf = Uf().subarray(ef + nf, ef + bf);
            nf += lf.encodeInto(ff, tf).written, ef = If(ef, bf, nf, 1) >>> 0
          }
          return Af = nf, ef
        }(ff, Yf.fkE4, Yf.wJRa),
        bf = Af,
        ef = Yf.sygB(If, bf, tf);
      if (ef[1]) throw Tf(ef[0])
    }

    function nf() {
      Yf.Muuz()
    }

    function Ef() {
      return Yf.Hy7j() >>> 0
    }

    function af() {
      return Tf(Yf.RM8P())
    }

    function df() {
      return {
        __proto__: null,
        LKvA: {
          __proto__: null,
          MXCG: function(ff, tf) {
            return Xf(Error(Cf(ff, tf)))
          },
          zOjl: function() {
            return Xf(Yf.memory)
          },
          yoF9: function(ff, tf) {
            throw new Error(Cf(ff, tf))
          },
          fj6f: function(ff, tf) {
            console.error(Cf(ff, tf))
          },
          XDhm: function() {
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
        tf === sf && void 0 !== Yf && ff(If)
      }))
    }

    function zf(ff) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${ff} was used after its instance was recycled (__wbg_reset)`)
    }
    let uf = Df((ff => Yf.WrMw(ff, 1)));

    function Xf(ff) {
      rf === Jf.length && Jf.push(Jf.length + 1);
      const tf = rf;
      return rf = Jf[tf], Jf[tf] = ff, tf
    }
    let of = null;

    function Cf(ff, tf) {
      return function(ff, tf) {
        Kf += tf, Kf >= kf && (Of = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Of.decode(), Kf = tf);
        return Of.decode(Uf().subarray(ff, ff + tf))
      }(ff >>> 0, tf)
    }
    let wf = null;

    function Uf() {
      return null !== wf && 0 !== wf.byteLength || (wf = new Uint8Array(Yf.memory.buffer)), wf
    }
    let Jf = new Array(1024).fill(void 0);
    Jf.push(void 0, null, !0, !1);
    let rf = Jf.length;

    function Tf(ff) {
      const tf = function(ff) {
        return Jf[ff]
      }(ff);
      return function(ff) {
        ff < 1028 || (Jf[ff] = rf, rf = ff)
      }(ff), tf
    }
    let Of = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Of.decode();
    const kf = 2146435072;
    let Kf = 0;
    const lf = new TextEncoder;
    "encodeInto" in lf || (lf.encodeInto = function(ff, tf) {
      const If = lf.encode(ff);
      return tf.set(If), {
        read: ff.length,
        written: If.length
      }
    });
    let Bf, Qf, Yf, Af = 0;

    function Sf(ff, tf) {
      return Qf = ff, Yf = ff.exports, Bf = tf, of = null, wf = null, Yf.c3Y8(), Yf
    }

    function Vf(ff) {
      if (void 0 !== Yf) return Yf;
      void 0 !== ff && (Object.getPrototypeOf(ff) === Object.prototype ? ({
        module: ff
      } = ff) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const tf = df();
      ff instanceof WebAssembly.Module || (ff = new WebAssembly.Module(ff));
      return Sf(new WebAssembly.Instance(ff, tf), ff)
    }
    async function jf(ff) {
      if (void 0 !== Yf) return Yf;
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
      return Sf(If, bf)
    }

    function Rf() {
      Yf = void 0, Qf = void 0, of = null, wf = null, Jf = new Array(1024).fill(void 0), Jf.push(void 0, null, !0, !1), rf = Jf.length, sf++, uf = Df((ff => Yf.WrMw(ff, 1)))
    }
    var Pf = If(3091),
      yf = If(8754);
    class mf extends Error {
      stage;
      constructor(ff, tf) {
        super((0, Pf.y)(ff, tf), {
          cause: tf
        }), this.name = "BloxdReplayWasmError", this.stage = ff
      }
    }
    let hf = null,
      vf = null,
      Nf = Promise.resolve(),
      Gf = 0,
      Zf = null,
      xf = null;

    function Mf() {
      if (xf) return Promise.reject(xf);
      if (vf) return vf;
      const ff = Gf,
        tf = Nf,
        ef = (async () => {
          let ef;
          await tf, hf ??= (0, Pf.C)(new If.U(If(64135)), (0, yf.e)("bloxd_wasm_replay", "optional"));
          try {
            ef = await hf
          } catch (Lf) {
            throw hf = null, new mf((0, Pf.G)(Lf), Lf)
          }
          if (ff !== Gf) throw new mf("instantiate", new Error("unloaded while loading"));
          try {
            await jf({
              module_or_path: ef
            })
          } catch (Lf) {
            throw Rf(), new mf("instantiate", Lf)
          }
          if (ff !== Gf) throw Rf(), new mf("instantiate", new Error("unloaded while loading"));
          return Zf = af(), bf
        })();
      return vf = ef, Nf = ef.catch((() => {})), ef.catch((() => {
        vf === ef && (vf = null)
      })), ef
    }

    function Wf() {
      xf || pf()
    }

    function qf() {
      return Zf?.buffer.byteLength ?? 0
    }

    function gf(ff) {
      return xf || (xf = new mf("call", ff), pf()), xf
    }

    function pf() {
      Gf++, Rf(), vf = null, Zf = null
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);