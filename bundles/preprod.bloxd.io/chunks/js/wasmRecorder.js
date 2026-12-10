export const id = 89;
export const ids = [89];
export const modules = {
  63906: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/bloxd_wasm_recorder_bg.1c616a67eb18ac4e8107.wasm"
  },
  63904: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      BloxdRecorderWasmError: () => tr,
      RECORDER_MODULE_ID: () => Gr,
      loadRecorderModule: () => vr,
      markRecorderTrapped: () => Jr,
      prefetchRecorderModule: () => Mr,
      recorderMemoryBytes: () => Hr,
      unloadRecorderModule: () => qr
    });
    var mr = {};
    or.r(mr), or.d(mr, {
      lor: () => xr,
      qS: () => hr,
      do: () => Vr,
      default: () => kr,
      initSync: () => Or,
      So: () => Zr,
      yrr: () => dr,
      Uor: () => Rr
    });
    class xr {
      __destroy_into_raw() {
        this.__wbg_generation !== Xr && Sr("lor");
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Er.unregister(this), rr
      }
      free() {
        if (this.__wbg_generation !== Xr) return void(this.__wbg_ptr = 0);
        const rr = this.__destroy_into_raw();
        Ar.Cnzs(rr, 0)
      }
      busy() {
        this.__wbg_generation !== Xr && Sr("lor");
        return 0 !== Ar.bpNw(this.__wbg_ptr)
      }
      command(rr, Wr) {
        this.__wbg_generation !== Xr && Sr("lor");
        return 0 !== Ar.ddZ9(this.__wbg_ptr, rr, Wr)
      }
      zor(rr) {
        this.__wbg_generation !== Xr && Sr("lor");
        return Ar.Q5jG(this.__wbg_ptr, rr) >>> 0
      }
      Bor() {
        this.__wbg_generation !== Xr && Sr("lor"), Ar.AT7s(this.__wbg_ptr)
      }
      Eor() {
        this.__wbg_generation !== Xr && Sr("lor");
        return Ar.PaVX(this.__wbg_ptr) >>> 0
      }
      Sor() {
        this.__wbg_generation !== Xr && Sr("lor");
        return Ar.RdO9(this.__wbg_ptr)
      }
      Kor() {
        this.__wbg_generation !== Xr && Sr("lor");
        return Ar.M90c(this.__wbg_ptr) >>> 0
      }
      Lor() {
        this.__wbg_generation !== Xr && Sr("lor");
        return Ar.J8X3(this.__wbg_ptr) >>> 0
      }
      feed(rr) {
        this.__wbg_generation !== Xr && Sr("lor");
        return Ar.HXKX(this.__wbg_ptr, rr) >>> 0
      }
      constructor() {
        const rr = Ar.o0LK();
        return this.__wbg_ptr = rr, this.__wbg_generation = Xr, Er.register(this, this.__wbg_ptr, this), this
      }
      Dor() {
        this.__wbg_generation !== Xr && Sr("lor");
        return Ar.nQ6B(this.__wbg_ptr) >>> 0
      }
      nxr() {
        this.__wbg_generation !== Xr && Sr("lor");
        return Ar.Mfiy(this.__wbg_ptr) >>> 0
      }
      Xor(rr, Wr, or) {
        this.__wbg_generation !== Xr && Sr("lor");
        return 0 !== Ar.HjVU(this.__wbg_ptr, rr, Wr, or)
      }
      stage(rr) {
        this.__wbg_generation !== Xr && Sr("lor");
        return Ar.bvAh(this.__wbg_ptr, rr) >>> 0
      }
      step() {
        this.__wbg_generation !== Xr && Sr("lor");
        return Ar.ZPcj(this.__wbg_ptr) >>> 0
      }
    }

    function Vr(rr, Wr) {
      const or = function(rr, Wr, or) {
          if (void 0 === or) {
            const or = Fr.encode(rr),
              mr = Wr(or.length, 1) >>> 0;
            return zr().subarray(mr, mr + or.length).set(or), fr = or.length, mr
          }
          let mr = rr.length,
            xr = Wr(mr, 1) >>> 0;
          const Vr = zr();
          let Zr = 0;
          for (; Zr < mr; Zr++) {
            const Wr = rr.charCodeAt(Zr);
            if (Wr > 127) break;
            Vr[xr + Zr] = Wr
          }
          if (Zr !== mr) {
            0 !== Zr && (rr = rr.slice(Zr)), xr = or(xr, mr, mr = Zr + 3 * rr.length, 1) >>> 0;
            const Wr = zr().subarray(xr + Zr, xr + mr);
            Zr += Fr.encodeInto(rr, Wr).written, xr = or(xr, mr, Zr, 1) >>> 0
          }
          return fr = Zr, xr
        }(rr, Ar.fHcW, Ar.DtIc),
        mr = fr,
        xr = Ar.naCZ(or, mr, Wr);
      if (xr[1]) throw Kr(xr[0])
    }

    function Zr() {
      Ar.MN8E()
    }

    function dr() {
      return Ar.ByL5() >>> 0
    }

    function Rr() {
      return Kr(Ar.mwo1())
    }

    function gr() {
      return {
        __proto__: null,
        pM1K: {
          __proto__: null,
          mNo9: function(rr, Wr) {
            return Br(Error(Nr(rr, Wr)))
          },
          KyXb: function() {
            return Br(Ar.memory)
          },
          NZLO: function(rr, Wr) {
            throw new Error(Nr(rr, Wr))
          },
          lSFH: function(rr, Wr) {
            console.error(Nr(rr, Wr))
          },
          Hd6g: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (xr.prototype[Symbol.dispose] = xr.prototype.free);
    let Xr = 0;

    function nr(rr) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const Wr = Xr;
      return new FinalizationRegistry((or => {
        Wr === Xr && void 0 !== Ar && rr(or)
      }))
    }

    function Sr(rr) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${rr} was used after its instance was recycled (__wbg_reset)`)
    }
    let Er = nr((rr => Ar.Cnzs(rr, 1)));

    function Br(rr) {
      pr === Dr.length && Dr.push(Dr.length + 1);
      const Wr = pr;
      return pr = Dr[Wr], Dr[Wr] = rr, Wr
    }

    function Nr(rr, Wr) {
      return function(rr, Wr) {
        Qr += Wr, Qr >= lr && (Lr = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Lr.decode(), Qr = Wr);
        return Lr.decode(zr().subarray(rr, rr + Wr))
      }(rr >>> 0, Wr)
    }
    let Ur = null;

    function zr() {
      return null !== Ur && 0 !== Ur.byteLength || (Ur = new Uint8Array(Ar.memory.buffer)), Ur
    }
    let Dr = new Array(1024).fill(void 0);
    Dr.push(void 0, null, !0, !1);
    let pr = Dr.length;

    function Kr(rr) {
      const Wr = function(rr) {
        return Dr[rr]
      }(rr);
      return function(rr) {
        rr < 1028 || (Dr[rr] = pr, pr = rr)
      }(rr), Wr
    }
    let Lr = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Lr.decode();
    const lr = 2146435072;
    let Qr = 0;
    const Fr = new TextEncoder;
    "encodeInto" in Fr || (Fr.encodeInto = function(rr, Wr) {
      const or = Fr.encode(rr);
      return Wr.set(or), {
        read: rr.length,
        written: or.length
      }
    });
    let ar, Cr, Ar, fr = 0;

    function wr(rr, Wr) {
      return Cr = rr, Ar = rr.exports, ar = Wr, Ur = null, Ar.DYsj(), Ar
    }

    function Or(rr) {
      if (void 0 !== Ar) return Ar;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module: rr
      } = rr) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Wr = gr();
      rr instanceof WebAssembly.Module || (rr = new WebAssembly.Module(rr));
      return wr(new WebAssembly.Instance(rr, Wr), rr)
    }
    async function kr(rr) {
      if (void 0 !== Ar) return Ar;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module_or_path: rr
      } = rr) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Wr = gr();
      ("string" === typeof rr || "function" === typeof Request && rr instanceof Request || "function" === typeof URL && rr instanceof URL) && (rr = fetch(rr));
      const {
        instance: or,
        module: mr
      } = await async function(rr, Wr) {
        if ("function" === typeof Response && rr instanceof Response) {
          if (!rr.ok) throw new Error(`failed to fetch Wasm: ${rr.status} ${rr.statusText} fetching '${rr.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(rr, Wr)
          } catch (or) {
            if (! function(rr) {
                switch (rr) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(rr.type) || "application/wasm" === rr.headers.get("Content-Type")) throw or;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", or)
          }
          const mr = await rr.arrayBuffer();
          return await WebAssembly.instantiate(mr, Wr)
        } {
          const or = await WebAssembly.instantiate(rr, Wr);
          return or instanceof WebAssembly.Instance ? {
            instance: or,
            module: rr
          } : or
        }
      }(await rr, Wr);
      return wr(or, mr)
    }

    function hr() {
      Ar = void 0, Cr = void 0, Ur = null, Dr = new Array(1024).fill(void 0), Dr.push(void 0, null, !0, !1), pr = Dr.length, Xr++, Er = nr((rr => Ar.Cnzs(rr, 1)))
    }
    var cr = or(3050),
      br = or(8829);
    const Gr = 2;
    class tr extends Error {
      stage;
      constructor(rr, Wr) {
        super((0, cr.D)(rr, Wr), {
          cause: Wr
        }), this.name = "BloxdRecorderWasmError", this.stage = rr
      }
    }
    let er = null;
    const Ir = function(rr) {
      let Wr = null,
        or = null,
        mr = null,
        xr = null;
      const Vr = async () => {
        let or = null;
        try {
          return or = Wr ??= (0, cr.F)(rr.url(), (0, br.b)(rr.name, "optional")), await or
        } catch (mr) {
          throw Wr === or && (Wr = null), rr.error((0, cr.K)(mr), mr)
        }
      };
      return {
        load: () => {
          if (xr) return Promise.reject(xr);
          if (or) return or;
          const Wr = (async () => {
            const Wr = await Vr();
            try {
              await rr.init(Wr)
            } catch (or) {
              throw rr.error("instantiate", or)
            }
            return rr.bindings
          })();
          or = Wr, mr = Wr;
          const Zr = () => {
            mr === Wr && (mr = null)
          };
          return Wr.then(Zr, (() => {
            Zr(), or === Wr && (or = null)
          })), Wr
        },
        prefetch: async () => {
          xr || or || await Vr()
        },
        markTrapped: Wr => (xr ??= rr.error("call", Wr), xr),
        unload: () => {
          xr || !rr.reset || mr || (rr.reset(), or = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new or.U(or(63906)),
      init: async rr => {
        await kr({
          module_or_path: rr
        }), er = Rr()
      },
      bindings: mr,
      error: (rr, Wr) => new tr(rr, Wr),
      reset: () => {
        hr(), er = null
      }
    });

    function vr() {
      return Ir.load()
    }

    function Mr() {
      return Ir.prefetch()
    }

    function Jr(rr) {
      return Ir.markTrapped(rr)
    }

    function qr() {
      Ir.unload()
    }

    function Hr() {
      return er?.buffer.byteLength ?? 0
    }
  },
  8829: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(3050);
    const xr = {
      bloxd_wasm: () => "a4c8704d29adfe0267e0d96530255885e198ec98940fa77e2aada430fbeacac3",
      bloxd_wasm_client: () => "f830db2978ff6e58442eac4451b738b397013b41d2ea31cf3e49b66e2805757c",
      bloxd_wasm_workers: () => "d1c52f34cc3f61aa7fae0ff5a866b0c43048422278f6387b9b910ac365b42b1f",
      bloxd_wasm_models: () => "cc7a643c5649f6b29d2909e5d466e4576ce85365d3a693d25aa54e80e84a7952",
      bloxd_wasm_webgpu: () => "a9b512bc8af0c995dd60b7c6475234bc72ddbdb19cc863e7885f074154aa799a",
      bloxd_wasm_webgl: () => "aab589f7da56b5d09194fde2394bf9858eba8dac450560cf446b6d334cb0810e",
      bloxd_wasm_webgl1: () => "f7df82f92f47441651e1e9df846117eeaa872aff64e72190b8506ebc7607de77",
      bloxd_wasm_replay: () => "028e21db483a3e4bfa47cb07774b46a3d09b4b99f6c9e1b29031c305fa11559f",
      bloxd_wasm_recorder: () => "0654b66492573bbd40e15fa85c311ff64969f0a131b872f1cc27e83d5230e88a",
      bloxd_wasm_anim: () => "80ed336a09d71f06d680fd19a0c6f42a14c9ed7b4654129372c3ceaebe1db57f",
      bloxd_wasm_textures: () => "e9d2e6ace2397773fbc010d29109d3ca1412086e83e6ce04ae5995578b106c18",
      bloxd_wasm_shader_pack: () => "7257f78d4d2bf723e254e12433c400b4416fc4b2570ce0ed7847c6a27629180c"
    };
    var Vr = or(6820);

    function Zr(rr, Wr) {
      const or = Object.prototype.hasOwnProperty.call(xr, rr) ? xr[rr]() : void 0;
      if (void 0 !== or) return {
        sha256: or,
        onMismatch: () => {
          (0, Vr.n)(rr, Wr)
        },
        onReloaded: () => {
          (0, Vr.n)(rr, "reload")
        }
      };
      throw new mr.i(`${rr} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);