export const id = 5;
export const ids = [5];
export const modules = {
  44165: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/bloxd_wasm_anim_bg.67c39e448b0868a1ed20.wasm"
  },
  44163: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      BloxdAnimWasmError: () => br,
      compileAnimationPackInWasm: () => Ir
    });
    var mr = {};

    function xr(rr, Wr, or, mr, xr, Vr) {
      const Zr = Dr(rr, Ar.oYQq),
        dr = fr,
        Rr = Dr(Wr, Ar.oYQq),
        gr = fr,
        Xr = Dr(or, Ar.oYQq),
        nr = fr,
        Sr = Dr(mr, Ar.oYQq),
        Br = fr,
        Nr = Dr(xr, Ar.oYQq),
        Ur = fr;
      var pr = zr(Vr) ? 0 : function(rr, Wr) {
          const or = Wr(1 * rr.length, 1) >>> 0;
          return Er().set(rr, or / 1), fr = rr.length, or
        }(Vr, Ar.oYQq),
        Lr = fr;
      const lr = Ar.ELyD(Zr, dr, Rr, gr, Xr, nr, Sr, Br, Nr, Ur, pr, Lr);
      if (lr[3]) throw Kr(lr[2]);
      var Qr, Fr, ar = (Qr = lr[0], Fr = lr[1], Qr >>>= 0, Er().subarray(Qr / 1, Qr / 1 + Fr)).slice();
      return Ar.TgLF(lr[0], 1 * lr[1], 1), ar
    }

    function Vr(rr, Wr) {
      const or = pr(rr, Ar.oYQq, Ar.Qzjh),
        mr = fr,
        xr = Ar.cVme(or, mr, Wr);
      if (xr[1]) throw Kr(xr[0])
    }

    function Zr() {
      Ar.YAzk()
    }

    function dr() {
      return {
        __proto__: null,
        asAx: {
          __proto__: null,
          GNXg: function(rr, Wr) {
            return Rr(Error(nr(rr, Wr)))
          },
          sI66: function(rr, Wr) {
            const or = Br(Wr),
              mr = "string" === typeof or ? or : void 0;
            var xr = zr(mr) ? 0 : pr(mr, Ar.oYQq, Ar.Qzjh),
              Vr = fr;
            Xr().setInt32(rr + 4, Vr, !0), Xr().setInt32(rr + 0, xr, !0)
          },
          DdHF: function(rr, Wr) {
            throw new Error(nr(rr, Wr))
          },
          DhgP: function(rr, Wr) {
            console.error(nr(rr, Wr))
          },
          hwTo: function(rr) {
            Kr(rr)
          }
        }
      }
    }

    function Rr(rr) {
      Ur === Nr.length && Nr.push(Nr.length + 1);
      const Wr = Ur;
      return Ur = Nr[Wr], Nr[Wr] = rr, Wr
    }
    or.r(mr), or.d(mr, {
      iWr: () => xr,
      do: () => Vr,
      default: () => kr,
      initSync: () => Or,
      So: () => Zr
    });
    let gr = null;

    function Xr() {
      return null !== gr && gr.buffer === Ar.memory.buffer || (gr = new DataView(Ar.memory.buffer)), gr
    }

    function nr(rr, Wr) {
      return function(rr, Wr) {
        Qr += Wr, Qr >= lr && (Lr = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Lr.decode(), Qr = Wr);
        return Lr.decode(Er().subarray(rr, rr + Wr))
      }(rr >>> 0, Wr)
    }
    let Sr = null;

    function Er() {
      return null !== Sr && 0 !== Sr.byteLength || (Sr = new Uint8Array(Ar.memory.buffer)), Sr
    }

    function Br(rr) {
      return Nr[rr]
    }
    let Nr = new Array(1024).fill(void 0);
    Nr.push(void 0, null, !0, !1);
    let Ur = Nr.length;

    function zr(rr) {
      return void 0 === rr || null === rr
    }

    function Dr(rr, Wr) {
      const or = Wr(4 * rr.length, 4) >>> 0,
        mr = Xr();
      for (let xr = 0; xr < rr.length; xr++) mr.setUint32(or + 4 * xr, Rr(rr[xr]), !0);
      return fr = rr.length, or
    }

    function pr(rr, Wr, or) {
      if (void 0 === or) {
        const or = Fr.encode(rr),
          mr = Wr(or.length, 1) >>> 0;
        return Er().subarray(mr, mr + or.length).set(or), fr = or.length, mr
      }
      let mr = rr.length,
        xr = Wr(mr, 1) >>> 0;
      const Vr = Er();
      let Zr = 0;
      for (; Zr < mr; Zr++) {
        const Wr = rr.charCodeAt(Zr);
        if (Wr > 127) break;
        Vr[xr + Zr] = Wr
      }
      if (Zr !== mr) {
        0 !== Zr && (rr = rr.slice(Zr)), xr = or(xr, mr, mr = Zr + 3 * rr.length, 1) >>> 0;
        const Wr = Er().subarray(xr + Zr, xr + mr);
        Zr += Fr.encodeInto(rr, Wr).written, xr = or(xr, mr, Zr, 1) >>> 0
      }
      return fr = Zr, xr
    }

    function Kr(rr) {
      const Wr = Br(rr);
      return function(rr) {
        rr < 1028 || (Nr[rr] = Ur, Ur = rr)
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
      return Cr = rr, Ar = rr.exports, ar = Wr, gr = null, Sr = null, Ar.Mkj4(), Ar
    }

    function Or(rr) {
      if (void 0 !== Ar) return Ar;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module: rr
      } = rr) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Wr = dr();
      rr instanceof WebAssembly.Module || (rr = new WebAssembly.Module(rr));
      return wr(new WebAssembly.Instance(rr, Wr), rr)
    }
    async function kr(rr) {
      if (void 0 !== Ar) return Ar;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module_or_path: rr
      } = rr) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Wr = dr();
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
    var hr = or(3050),
      cr = or(8829);
    class br extends Error {
      stage;
      constructor(rr, Wr) {
        super((0, hr.D)(rr, Wr), {
          cause: Wr
        }), this.name = "BloxdAnimWasmError", this.stage = rr
      }
    }
    let Gr = null,
      tr = null;

    function er() {
      if (tr) throw tr
    }
    async function Ir(rr, Wr, xr) {
      er();
      const Vr = await (Gr ??= (async () => {
        let rr;
        try {
          rr = await (0, hr.F)(new or.U(or(44165)), (0, cr.b)("bloxd_wasm_anim", "optional"))
        } catch (Wr) {
          throw new br((0, hr.K)(Wr), Wr)
        }
        try {
          await kr({
            module_or_path: rr
          })
        } catch (Wr) {
          throw new br("instantiate", Wr)
        }
        return mr
      })(), Gr.catch((() => {
        Gr = null
      })), Gr);
      er();
      try {
        return Vr.iWr(Object.entries(rr).flat(), [...Wr.mobTypes], [...Wr.vehicleTypes], [...Wr.mobAiStates], [...Wr.playerPoses], "builtIns" in xr ? xr.builtIns : void 0)
      } catch (Zr) {
        const rr = new br("call", Zr);
        throw Zr instanceof WebAssembly.RuntimeError && (tr = rr), rr
      }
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