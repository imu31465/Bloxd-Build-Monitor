export const id = 85;
export const ids = [85];
export const modules = {
  67316: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bloxd_wasm_replay_bg.4eea85f7f5bddcbd14ed.wasm"
  },
  8334: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(2797);
    const as = {
      bloxd_wasm: () => "48be1c4938d3c595adadc0494f20a367540ccec60fa06598ea6f3b752bba69b7",
      bloxd_wasm_client: () => "4ae2ddca78434a26795cd1a70d655b657db31976d4930b797421af66a47dc2c6",
      bloxd_wasm_workers: () => "38e44a5ec948c3b460b5aa62d9028c1f78b8f37ccdbc9ab8e26d15cdda7afaac",
      bloxd_wasm_models: () => "05fca761815eedf618dc64db75d0169d2c919292795f8cb48f88756513e5841b",
      bloxd_wasm_webgpu: () => "ec095a0b640e9faf72a446929ee0e33252a3138b169ec0d0e347d1804614074a",
      bloxd_wasm_webgl: () => "2aa42a672f99462efdcf87f1c49e72abf56ce0f646bd809c20d993d0474cb0f0",
      bloxd_wasm_webgl1: () => "250fb336e46560713346b014ac8493b3174babaca6d66fb568c4f19be595084c",
      bloxd_wasm_replay: () => "22a95994381b2cd0726ea4d562c6d37a6ffa1c153efdca927d753a74367a998d",
      bloxd_wasm_recorder: () => "aec4d7e71137a8dbcd871ed46c49602b2ae9f707edb94e07eb42a1d39b8084bf",
      bloxd_wasm_anim: () => "93596a4c48d47618f6a57790e7d9d1c6c3dc61489334a3ab3bbe76e8b71be750",
      bloxd_wasm_textures: () => "e976dc8c974ceb2f25f0d3827452610b281609ff2be1537b7bee68fdcd339558",
      bloxd_wasm_shader_pack: () => "7065086bc1f68ebd286319b0ce63d213d2f93376f0024736806b3573c7bbea71"
    };
    var Ys = qs(6364);

    function bs(ss) {
      const Ms = Object.prototype.hasOwnProperty.call(as, ss) ? as[ss]() : void 0;
      if (void 0 !== Ms) return {
        sha256: Ms,
        onMismatch: Ys.v
      };
      throw new Ps.g(`${ss} has no release digest, so this build refuses it`)
    }
  },
  67312: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      BloxdReplayWasmError: () => xs,
      loadReplayModule: () => ys,
      markReplayTrapped: () => hs,
      replayMemoryBytes: () => es,
      unloadReplayModule: () => Cs
    });
    var Ps = {};
    qs.r(Ps), qs.d(Ps, {
      WFs: () => as,
      kzs: () => ns,
      EX: () => Ys,
      default: () => Ks,
      initSync: () => Hs,
      cX: () => bs,
      dvs: () => gs,
      EFs: () => vs
    });
    class as {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        cs.aPnw(ss, 0)
      }
      SFs(ss, Ms, qs, Ps, as, Ys) {
        cs.Ig09(this.__wbg_ptr, ss, Ms, qs, Ps, as, Ys)
      }
      close() {
        cs.M5pk(this.__wbg_ptr)
      }
      crop(ss, Ms) {
        cs.qN1T(this.__wbg_ptr, ss, Ms)
      }
      KFs(ss, Ms) {
        cs.QgE4(this.__wbg_ptr, ss, Ms)
      }
      IFs() {
        return cs.KJkt(this.__wbg_ptr) >>> 0
      }
      nFs() {
        return cs.xoUK(this.__wbg_ptr) >>> 0
      }
      kFs() {
        return cs.dMBU(this.__wbg_ptr) >>> 0
      }
      xFs() {
        return cs.qYTK(this.__wbg_ptr) >>> 0
      }
      HFs(ss, Ms) {
        cs.Ltne(this.__wbg_ptr, ss, Ms)
      }
      constructor() {
        const ss = cs.Is0G();
        return this.__wbg_ptr = ss, zs.register(this, this.__wbg_ptr, this), this
      }
      open() {
        cs.ZDAm(this.__wbg_ptr)
      }
      GFs() {
        return cs.zj82(this.__wbg_ptr) >>> 0
      }
      pause() {
        cs.fIpj(this.__wbg_ptr)
      }
      play() {
        cs.WB9d(this.__wbg_ptr)
      }
      save() {
        return cs.ZM3G(this.__wbg_ptr) >>> 0
      }
      LFs() {
        cs.IGj1(this.__wbg_ptr)
      }
      seek(ss, Ms) {
        cs.sKQF(this.__wbg_ptr, ss, Ms)
      }
      lFs(ss) {
        cs.Ljlv(this.__wbg_ptr, ss)
      }
      pFs(ss, Ms) {
        const qs = function(ss, Ms) {
            const qs = Ms(8 * ss.length, 8) >>> 0;
            return function() {
              null !== ds && 0 !== ds.byteLength || (ds = new Float64Array(cs.memory.buffer));
              return ds
            }().set(ss, qs / 8), Ss = ss.length, qs
          }(Ms, cs.Bk0T),
          Ps = Ss;
        cs.lUj4(this.__wbg_ptr, ss, qs, Ps)
      }
      cFs(ss, Ms) {
        cs.Xpe2(this.__wbg_ptr, ss, Ms)
      }
      TFs(ss) {
        cs.DCiY(this.__wbg_ptr, ss)
      }
      stage(ss) {
        return cs.lzOr(this.__wbg_ptr, ss) >>> 0
      }
      step(ss, Ms) {
        return cs.QU98(this.__wbg_ptr, ss, Ms) >>> 0
      }
    }

    function Ys(ss, Ms) {
      const qs = function(ss, Ms, qs) {
          if (void 0 === qs) {
            const qs = Qs.encode(ss),
              Ps = Ms(qs.length, 1) >>> 0;
            return Os().subarray(Ps, Ps + qs.length).set(qs), Ss = qs.length, Ps
          }
          let Ps = ss.length,
            as = Ms(Ps, 1) >>> 0;
          const Ys = Os();
          let bs = 0;
          for (; bs < Ps; bs++) {
            const Ms = ss.charCodeAt(bs);
            if (Ms > 127) break;
            Ys[as + bs] = Ms
          }
          if (bs !== Ps) {
            0 !== bs && (ss = ss.slice(bs)), as = qs(as, Ps, Ps = bs + 3 * ss.length, 1) >>> 0;
            const Ms = Os().subarray(as + bs, as + Ps);
            bs += Qs.encodeInto(ss, Ms).written, as = qs(as, Ps, bs, 1) >>> 0
          }
          return Ss = bs, as
        }(ss, cs.Bk0T, cs.GmoO),
        Ps = Ss,
        as = cs.O6Cp(qs, Ps, Ms);
      if (as[1]) throw ts(as[0])
    }

    function bs() {
      cs.XnP5()
    }

    function gs() {
      return cs.eN8x() >>> 0
    }

    function vs() {
      return ts(cs.Tdrs())
    }

    function Fs() {
      return {
        __proto__: null,
        GK4a: {
          __proto__: null,
          rdo6: function(ss, Ms) {
            return Xs(Error(os(ss, Ms)))
          },
          Dvth: function() {
            return Xs(cs.memory)
          },
          tO0j: function(ss, Ms) {
            throw new Error(os(ss, Ms))
          },
          gnQw: function(ss, Ms) {
            console.error(os(ss, Ms))
          },
          AJ9H: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (as.prototype[Symbol.dispose] = as.prototype.free);
    const zs = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ss => cs?.__wbg_replaymodule_free(ss, 1)));

    function Xs(ss) {
      Ds === is.length && is.push(is.length + 1);
      const Ms = Ds;
      return Ds = is[Ms], is[Ms] = ss, Ms
    }
    let ds = null;

    function os(ss, Ms) {
      return function(ss, Ms) {
        Us += Ms, Us >= Zs && (Gs = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Gs.decode(), Us = Ms);
        return Gs.decode(Os().subarray(ss, ss + Ms))
      }(ss >>> 0, Ms)
    }
    let Bs = null;

    function Os() {
      return null !== Bs && 0 !== Bs.byteLength || (Bs = new Uint8Array(cs.memory.buffer)), Bs
    }
    let is = new Array(1024).fill(void 0);
    is.push(void 0, null, !0, !1);
    let Ds = is.length;

    function ts(ss) {
      const Ms = function(ss) {
        return is[ss]
      }(ss);
      return function(ss) {
        ss < 1028 || (is[ss] = Ds, Ds = ss)
      }(ss), Ms
    }
    let Gs = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Gs.decode();
    const Zs = 2146435072;
    let Us = 0;
    const Qs = new TextEncoder;
    "encodeInto" in Qs || (Qs.encodeInto = function(ss, Ms) {
      const qs = Qs.encode(ss);
      return Ms.set(qs), {
        read: ss.length,
        written: qs.length
      }
    });
    let Ws, Es, cs, Ss = 0;

    function ps(ss, Ms) {
      return Es = ss, cs = ss.exports, Ws = Ms, ds = null, Bs = null, cs.fy3I(), cs
    }

    function Hs(ss) {
      if (void 0 !== cs) return cs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Ms = Fs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return ps(new WebAssembly.Instance(ss, Ms), ss)
    }
    async function Ks(ss) {
      if (void 0 !== cs) return cs;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Ms = Fs();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: qs,
        module: Ps
      } = await async function(ss, Ms) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, Ms)
          } catch (qs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw qs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", qs)
          }
          const Ps = await ss.arrayBuffer();
          return await WebAssembly.instantiate(Ps, Ms)
        } {
          const qs = await WebAssembly.instantiate(ss, Ms);
          return qs instanceof WebAssembly.Instance ? {
            instance: qs,
            module: ss
          } : qs
        }
      }(await ss, Ms);
      return ps(qs, Ps)
    }

    function ns() {
      cs = void 0, Es = void 0, ds = null, Bs = null, is = new Array(1024).fill(void 0), is.push(void 0, null, !0, !1), Ds = is.length
    }
    var Is = qs(2797),
      ks = qs(8334);
    class xs extends Error {
      stage;
      constructor(ss, Ms) {
        super((0, Is.B)(ss, Ms), {
          cause: Ms
        }), this.name = "BloxdReplayWasmError", this.stage = ss
      }
    }
    let Ls = null,
      Ts = null,
      ls = Promise.resolve(),
      As = 0,
      fs = null,
      Rs = null;

    function ys() {
      if (Rs) return Promise.reject(Rs);
      if (Ts) return Ts;
      const ss = As,
        Ms = ls,
        as = (async () => {
          let as;
          await Ms, Ls ??= (0, Is.E)(new qs.U(qs(67316)), (0, ks.c)("bloxd_wasm_replay"));
          try {
            as = await Ls
          } catch (Ys) {
            throw Ls = null, new xs((0, Is.I)(Ys), Ys)
          }
          if (ss !== As) throw new xs("instantiate", new Error("unloaded while loading"));
          try {
            await Ks({
              module_or_path: as
            })
          } catch (Ys) {
            throw ns(), new xs("instantiate", Ys)
          }
          if (ss !== As) throw ns(), new xs("instantiate", new Error("unloaded while loading"));
          return fs = vs(), Ps
        })();
      return Ts = as, ls = as.catch((() => {})), as.catch((() => {
        Ts === as && (Ts = null)
      })), as
    }

    function Cs() {
      Rs || Ns()
    }

    function es() {
      return fs?.buffer.byteLength ?? 0
    }

    function hs(ss) {
      return Rs || (Rs = new xs("call", ss), Ns()), Rs
    }

    function Ns() {
      As++, ns(), Ts = null, fs = null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);