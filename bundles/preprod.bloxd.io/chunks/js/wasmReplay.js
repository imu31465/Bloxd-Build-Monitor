export const id = 90;
export const ids = [90];
export const modules = {
  63922: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/bloxd_wasm_replay_bg.76412cfc36f6b2cf1246.wasm"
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
  },
  63913: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      BloxdReplayWasmError: () => tr,
      loadReplayModule: () => Hr,
      markReplayTrapped: () => Yr,
      replayMemoryBytes: () => Tr,
      unloadReplayModule: () => ur
    });
    var mr = {};
    or.r(mr), or.d(mr, {
      Qor: () => xr,
      qS: () => cr,
      do: () => Vr,
      default: () => hr,
      initSync: () => kr,
      So: () => Zr,
      yrr: () => dr,
      aor: () => Rr
    });
    class xr {
      __destroy_into_raw() {
        this.__wbg_generation !== Xr && Sr("Qor");
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Er.unregister(this), rr
      }
      free() {
        if (this.__wbg_generation !== Xr) return void(this.__wbg_ptr = 0);
        const rr = this.__destroy_into_raw();
        fr.q5Rz(rr, 0)
      }
      Aor(rr, Wr, or, mr, xr, Vr) {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.bNiJ(this.__wbg_ptr, rr, Wr, or, mr, xr, Vr)
      }
      close() {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.GP4l(this.__wbg_ptr)
      }
      crop(rr, Wr) {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.K0Bb(this.__wbg_ptr, rr, Wr)
      }
      kor(rr, Wr) {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.s1Ub(this.__wbg_ptr, rr, Wr)
      }
      cor() {
        this.__wbg_generation !== Xr && Sr("Qor");
        return fr.LHA3(this.__wbg_ptr) >>> 0
      }
      hor() {
        this.__wbg_generation !== Xr && Sr("Qor");
        return fr.GpIH(this.__wbg_ptr) >>> 0
      }
      bor() {
        this.__wbg_generation !== Xr && Sr("Qor");
        return fr.HSjz(this.__wbg_ptr) >>> 0
      }
      Gor() {
        this.__wbg_generation !== Xr && Sr("Qor");
        return fr.Gbgj(this.__wbg_ptr) >>> 0
      }
      Oor(rr, Wr) {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.goLE(this.__wbg_ptr, rr, Wr)
      }
      constructor() {
        const rr = fr.g8Cr();
        return this.__wbg_ptr = rr, this.__wbg_generation = Xr, Er.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.I55X(this.__wbg_ptr)
      }
      Dor() {
        this.__wbg_generation !== Xr && Sr("Qor");
        return fr.ENEb(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.R8sI(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.Re08(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Xr && Sr("Qor");
        return fr.sXFA(this.__wbg_ptr) >>> 0
      }
      tor() {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.QSZx(this.__wbg_ptr)
      }
      seek(rr, Wr) {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.BamN(this.__wbg_ptr, rr, Wr)
      }
      Mor(rr) {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.p6cX(this.__wbg_ptr, rr)
      }
      wor(rr, Wr) {
        this.__wbg_generation !== Xr && Sr("Qor");
        const or = function(rr, Wr) {
            const or = Wr(8 * rr.length, 8) >>> 0;
            return function() {
              null !== Nr && 0 !== Nr.byteLength || (Nr = new Float64Array(fr.memory.buffer));
              return Nr
            }().set(rr, or / 8), wr = rr.length, or
          }(Wr, fr.ucjD),
          mr = wr;
        fr.NUgQ(this.__wbg_ptr, rr, or, mr)
      }
      Cor(rr, Wr) {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.LNp7(this.__wbg_ptr, rr, Wr)
      }
      vor(rr) {
        this.__wbg_generation !== Xr && Sr("Qor"), fr.ZTr8(this.__wbg_ptr, rr)
      }
      stage(rr) {
        this.__wbg_generation !== Xr && Sr("Qor");
        return fr.P6Bj(this.__wbg_ptr, rr) >>> 0
      }
      step(rr, Wr) {
        this.__wbg_generation !== Xr && Sr("Qor");
        return fr.J8GH(this.__wbg_ptr, rr, Wr) >>> 0
      }
    }

    function Vr(rr, Wr) {
      const or = function(rr, Wr, or) {
          if (void 0 === or) {
            const or = ar.encode(rr),
              mr = Wr(or.length, 1) >>> 0;
            return Dr().subarray(mr, mr + or.length).set(or), wr = or.length, mr
          }
          let mr = rr.length,
            xr = Wr(mr, 1) >>> 0;
          const Vr = Dr();
          let Zr = 0;
          for (; Zr < mr; Zr++) {
            const Wr = rr.charCodeAt(Zr);
            if (Wr > 127) break;
            Vr[xr + Zr] = Wr
          }
          if (Zr !== mr) {
            0 !== Zr && (rr = rr.slice(Zr)), xr = or(xr, mr, mr = Zr + 3 * rr.length, 1) >>> 0;
            const Wr = Dr().subarray(xr + Zr, xr + mr);
            Zr += ar.encodeInto(rr, Wr).written, xr = or(xr, mr, Zr, 1) >>> 0
          }
          return wr = Zr, xr
        }(rr, fr.ucjD, fr.ts8D),
        mr = wr,
        xr = fr.zruy(or, mr, Wr);
      if (xr[1]) throw Lr(xr[0])
    }

    function Zr() {
      fr.sbBE()
    }

    function dr() {
      return fr.YFsf() >>> 0
    }

    function Rr() {
      return Lr(fr.J1D6())
    }

    function gr() {
      return {
        __proto__: null,
        A3aP: {
          __proto__: null,
          vPfd: function(rr, Wr) {
            return Br(Error(Ur(rr, Wr)))
          },
          My4d: function() {
            return Br(fr.memory)
          },
          ZWiZ: function(rr, Wr) {
            throw new Error(Ur(rr, Wr))
          },
          cobH: function(rr, Wr) {
            console.error(Ur(rr, Wr))
          },
          JD26: function() {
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
        Wr === Xr && void 0 !== fr && rr(or)
      }))
    }

    function Sr(rr) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${rr} was used after its instance was recycled (__wbg_reset)`)
    }
    let Er = nr((rr => fr.q5Rz(rr, 1)));

    function Br(rr) {
      Kr === pr.length && pr.push(pr.length + 1);
      const Wr = Kr;
      return Kr = pr[Wr], pr[Wr] = rr, Wr
    }
    let Nr = null;

    function Ur(rr, Wr) {
      return function(rr, Wr) {
        Fr += Wr, Fr >= Qr && (lr = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), lr.decode(), Fr = Wr);
        return lr.decode(Dr().subarray(rr, rr + Wr))
      }(rr >>> 0, Wr)
    }
    let zr = null;

    function Dr() {
      return null !== zr && 0 !== zr.byteLength || (zr = new Uint8Array(fr.memory.buffer)), zr
    }
    let pr = new Array(1024).fill(void 0);
    pr.push(void 0, null, !0, !1);
    let Kr = pr.length;

    function Lr(rr) {
      const Wr = function(rr) {
        return pr[rr]
      }(rr);
      return function(rr) {
        rr < 1028 || (pr[rr] = Kr, Kr = rr)
      }(rr), Wr
    }
    let lr = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    lr.decode();
    const Qr = 2146435072;
    let Fr = 0;
    const ar = new TextEncoder;
    "encodeInto" in ar || (ar.encodeInto = function(rr, Wr) {
      const or = ar.encode(rr);
      return Wr.set(or), {
        read: rr.length,
        written: or.length
      }
    });
    let Cr, Ar, fr, wr = 0;

    function Or(rr, Wr) {
      return Ar = rr, fr = rr.exports, Cr = Wr, Nr = null, zr = null, fr.OdXN(), fr
    }

    function kr(rr) {
      if (void 0 !== fr) return fr;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module: rr
      } = rr) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Wr = gr();
      rr instanceof WebAssembly.Module || (rr = new WebAssembly.Module(rr));
      return Or(new WebAssembly.Instance(rr, Wr), rr)
    }
    async function hr(rr) {
      if (void 0 !== fr) return fr;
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
      return Or(or, mr)
    }

    function cr() {
      fr = void 0, Ar = void 0, Nr = null, zr = null, pr = new Array(1024).fill(void 0), pr.push(void 0, null, !0, !1), Kr = pr.length, Xr++, Er = nr((rr => fr.q5Rz(rr, 1)))
    }
    var br = or(3050),
      Gr = or(8829);
    class tr extends Error {
      stage;
      constructor(rr, Wr) {
        super((0, br.D)(rr, Wr), {
          cause: Wr
        }), this.name = "BloxdReplayWasmError", this.stage = rr
      }
    }
    let er = null,
      Ir = null,
      vr = Promise.resolve(),
      Mr = 0,
      Jr = null,
      qr = null;

    function Hr() {
      if (qr) return Promise.reject(qr);
      if (Ir) return Ir;
      const rr = Mr,
        Wr = vr,
        xr = (async () => {
          let xr;
          await Wr, er ??= (0, br.F)(new or.U(or(63922)), (0, Gr.b)("bloxd_wasm_replay", "optional"));
          try {
            xr = await er
          } catch (Vr) {
            throw er = null, new tr((0, br.K)(Vr), Vr)
          }
          if (rr !== Mr) throw new tr("instantiate", new Error("unloaded while loading"));
          try {
            await hr({
              module_or_path: xr
            })
          } catch (Vr) {
            throw cr(), new tr("instantiate", Vr)
          }
          if (rr !== Mr) throw cr(), new tr("instantiate", new Error("unloaded while loading"));
          return Jr = Rr(), mr
        })();
      return Ir = xr, vr = xr.catch((() => {})), xr.catch((() => {
        Ir === xr && (Ir = null)
      })), xr
    }

    function ur() {
      qr || sr()
    }

    function Tr() {
      return Jr?.buffer.byteLength ?? 0
    }

    function Yr(rr) {
      return qr || (qr = new tr("call", rr), sr()), qr
    }

    function sr() {
      Mr++, cr(), Ir = null, Jr = null
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);