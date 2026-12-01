export const id = 158;
export const ids = [158];
export const modules = {
  7898: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      loadPageShaderPackCompiler: () => BL
    });
    var pr = {};
    tr.r(pr), tr.d(pr, {
      PKr: () => sr,
      LO: () => Kr,
      default: () => Mr,
      oKr: () => Cr,
      OKr: () => br,
      initSync: () => Xr,
      IS: () => kr,
      sA: () => Sr,
      AKr: () => Rr,
      dKr: () => Nr,
      VY: () => yr,
      IKr: () => qr,
      HO: () => Br,
      XKr: () => ar
    });
    class sr {
      static __wrap(rr) {
        const Lr = Object.create(sr.prototype);
        return Lr.__wbg_ptr = rr, Zr.register(Lr, Lr.__wbg_ptr, Lr), Lr
      }
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Zr.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        Ar.FzpS(rr, 0)
      }
      get MKr() {
        let rr, Lr;
        try {
          const tr = Ar.W1Yk(this.__wbg_ptr);
          return rr = tr[0], Lr = tr[1], cr(tr[0], tr[1])
        } finally {
          Ar.tySo(rr, Lr, 1)
        }
      }
      get features() {
        const rr = Ar.rKHC(this.__wbg_ptr);
        var Lr = wr(rr[0], rr[1]);
        return Ar.tySo(rr[0], 4 * rr[1], 4), Lr
      }
      get hooks() {
        const rr = Ar.rtdV(this.__wbg_ptr);
        var Lr = xr(rr[0], rr[1]).slice();
        return Ar.tySo(rr[0], 1 * rr[1], 1), Lr
      }
      mapValidationMessage(rr, Lr, tr, pr, sr) {
        let Kr, Cr;
        try {
          const Sr = Ar.PYSR(this.__wbg_ptr, rr, Lr, tr, vr(pr), vr(sr));
          var br = Sr[0],
            kr = Sr[1];
          if (Sr[3]) throw br = 0, kr = 0, Dr(Sr[2]);
          return Kr = br, Cr = kr, cr(br, kr)
        } finally {
          Ar.tySo(Kr, Cr, 1)
        }
      }
      get moduleCodes() {
        const rr = Ar.TraS(this.__wbg_ptr);
        var Lr = wr(rr[0], rr[1]);
        return Ar.tySo(rr[0], 4 * rr[1], 4), Lr
      }
      get hKr() {
        let rr, Lr;
        try {
          const tr = Ar.vBvh(this.__wbg_ptr);
          return rr = tr[0], Lr = tr[1], cr(tr[0], tr[1])
        } finally {
          Ar.tySo(rr, Lr, 1)
        }
      }
      get reads() {
        const rr = Ar.Tv8c(this.__wbg_ptr);
        var Lr = wr(rr[0], rr[1]);
        return Ar.tySo(rr[0], 4 * rr[1], 4), Lr
      }
      get validationModuleCodes() {
        const rr = Ar.mj54(this.__wbg_ptr);
        var Lr = wr(rr[0], rr[1]);
        return Ar.tySo(rr[0], 4 * rr[1], 4), Lr
      }
      get validationModuleKeys() {
        const rr = Ar.Czg4(this.__wbg_ptr);
        var Lr = xr(rr[0], rr[1]).slice();
        return Ar.tySo(rr[0], 1 * rr[1], 1), Lr
      }
      get variantFlags() {
        const rr = Ar.BuLG(this.__wbg_ptr);
        var Lr, tr, pr = (Lr = rr[0], tr = rr[1], Lr >>>= 0, (null !== lr && 0 !== lr.byteLength || (lr = new Uint16Array(Ar.memory.buffer)), lr).subarray(Lr / 2, Lr / 2 + tr)).slice();
        return Ar.tySo(rr[0], 2 * rr[1], 2), pr
      }
    }

    function Kr(rr, Lr, tr, pr, Kr, Cr, br) {
      const kr = nr(rr, Ar.EVy2),
        Sr = dr,
        Rr = nr(Lr, Ar.EVy2),
        Nr = dr,
        yr = nr(tr, Ar.EVy2),
        qr = dr,
        Br = ir(pr, Ar.EVy2),
        ar = dr,
        er = nr(Kr, Ar.EVy2),
        Zr = dr,
        vr = nr(Cr, Ar.EVy2),
        wr = dr,
        xr = nr(br, Ar.EVy2),
        jr = dr,
        gr = Ar.HT8x(kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr, xr, jr);
      if (gr[2]) throw Dr(gr[1]);
      return sr.__wrap(gr[0])
    }

    function Cr() {
      const rr = Ar.r4Ed();
      var Lr = wr(rr[0], rr[1]);
      return Ar.tySo(rr[0], 4 * rr[1], 4), Lr
    }

    function br() {
      const rr = Ar.Qs7o();
      var Lr = wr(rr[0], rr[1]);
      return Ar.tySo(rr[0], 4 * rr[1], 4), Lr
    }

    function kr() {
      Ar.rbJ4()
    }

    function Sr(rr, Lr, tr, pr, sr) {
      let Kr, Cr;
      try {
        const Sr = nr(rr, Ar.EVy2),
          Rr = dr,
          Nr = ir(Lr, Ar.EVy2),
          yr = dr,
          qr = nr(tr, Ar.EVy2),
          Br = dr,
          ar = ir(pr, Ar.EVy2),
          er = dr,
          Zr = function(rr, Lr) {
            const tr = Lr(1 * rr.length, 1) >>> 0;
            return Hr().set(rr, tr / 1), dr = rr.length, tr
          }(sr, Ar.EVy2),
          vr = dr,
          wr = Ar.ItO0(Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr);
        var br = wr[0],
          kr = wr[1];
        if (wr[3]) throw br = 0, kr = 0, Dr(wr[2]);
        return Kr = br, Cr = kr, cr(br, kr)
      } finally {
        Ar.tySo(Kr, Cr, 1)
      }
    }

    function Rr() {
      let rr, Lr;
      try {
        const tr = Ar.iYnJ();
        return rr = tr[0], Lr = tr[1], cr(tr[0], tr[1])
      } finally {
        Ar.tySo(rr, Lr, 1)
      }
    }

    function Nr(rr) {
      let Lr, tr;
      try {
        const Kr = Ar.n9Im(rr);
        var pr = Kr[0],
          sr = Kr[1];
        if (Kr[3]) throw pr = 0, sr = 0, Dr(Kr[2]);
        return Lr = pr, tr = sr, cr(pr, sr)
      } finally {
        Ar.tySo(Lr, tr, 1)
      }
    }

    function yr() {
      return Ar.uFkY() >>> 0
    }

    function qr() {
      let rr, Lr;
      try {
        const tr = Ar.ILVH();
        return rr = tr[0], Lr = tr[1], cr(tr[0], tr[1])
      } finally {
        Ar.tySo(rr, Lr, 1)
      }
    }

    function Br(rr, Lr) {
      let tr, pr;
      try {
        const Cr = nr(rr, Ar.EVy2),
          br = dr,
          kr = ir(Lr, Ar.EVy2),
          Sr = dr,
          Rr = Ar.aqet(Cr, br, kr, Sr);
        var sr = Rr[0],
          Kr = Rr[1];
        if (Rr[3]) throw sr = 0, Kr = 0, Dr(Rr[2]);
        return tr = sr, pr = Kr, cr(sr, Kr)
      } finally {
        Ar.tySo(tr, pr, 1)
      }
    }

    function ar(rr) {
      let Lr, tr;
      try {
        const Kr = Ar.pdfD(vr(rr));
        var pr = Kr[0],
          sr = Kr[1];
        if (Kr[3]) throw pr = 0, sr = 0, Dr(Kr[2]);
        return Lr = pr, tr = sr, cr(pr, sr)
      } finally {
        Ar.tySo(Lr, tr, 1)
      }
    }

    function er() {
      return {
        __proto__: null,
        bZMf: {
          __proto__: null,
          TAhm: function(rr, Lr) {
            return vr(Error(cr(rr, Lr)))
          },
          y0cE: function(rr) {
            return null === Er(rr)
          },
          DcdS: function(rr) {
            return "string" === typeof Er(rr)
          },
          TetD: function(rr, Lr) {
            const tr = Er(Lr),
              pr = "string" === typeof tr ? tr : void 0;
            var sr, Kr = void 0 === (sr = pr) || null === sr ? 0 : function(rr, Lr, tr) {
                if (void 0 === tr) {
                  const tr = Pr.encode(rr),
                    pr = Lr(tr.length, 1) >>> 0;
                  return Hr().subarray(pr, pr + tr.length).set(tr), dr = tr.length, pr
                }
                let pr = rr.length,
                  sr = Lr(pr, 1) >>> 0;
                const Kr = Hr();
                let Cr = 0;
                for (; Cr < pr; Cr++) {
                  const Lr = rr.charCodeAt(Cr);
                  if (Lr > 127) break;
                  Kr[sr + Cr] = Lr
                }
                if (Cr !== pr) {
                  0 !== Cr && (rr = rr.slice(Cr)), sr = tr(sr, pr, pr = Cr + 3 * rr.length, 1) >>> 0;
                  const Lr = Hr().subarray(sr + Cr, sr + pr);
                  Cr += Pr.encodeInto(rr, Lr).written, sr = tr(sr, pr, Cr, 1) >>> 0
                }
                return dr = Cr, sr
              }(pr, Ar.EVy2, Ar.KifX),
              Cr = dr;
            gr().setInt32(rr + 4, Cr, !0), gr().setInt32(rr + 0, Kr, !0)
          },
          kP7r: function(rr, Lr) {
            throw new Error(cr(rr, Lr))
          },
          s6ri: function(rr, Lr) {
            return Er(rr).charCodeAt(Lr >>> 0)
          },
          cLWO: function(rr, Lr) {
            console.error(cr(rr, Lr))
          },
          vZIx: function(rr) {
            return Er(rr).length
          },
          y9pD: function(rr, Lr) {
            return vr(cr(rr, Lr))
          },
          LeHi: function(rr) {
            Dr(rr)
          }
        }
      }
    }
    Symbol.dispose && (sr.prototype[Symbol.dispose] = sr.prototype.free);
    const Zr = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((rr => Ar.FzpS(rr, 1)));

    function vr(rr) {
      Fr === Yr.length && Yr.push(Yr.length + 1);
      const Lr = Fr;
      return Fr = Yr[Lr], Yr[Lr] = rr, Lr
    }

    function wr(rr, Lr) {
      rr >>>= 0;
      const tr = gr(),
        pr = [];
      for (let sr = rr; sr < rr + 4 * Lr; sr += 4) pr.push(Dr(tr.getUint32(sr, !0)));
      return pr
    }

    function xr(rr, Lr) {
      return rr >>>= 0, Hr().subarray(rr / 1, rr / 1 + Lr)
    }
    let jr = null;

    function gr() {
      return null !== jr && jr.buffer === Ar.memory.buffer || (jr = new DataView(Ar.memory.buffer)), jr
    }

    function cr(rr, Lr) {
      return function(rr, Lr) {
        Wr += Lr, Wr >= Jr && (Tr = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Tr.decode(), Wr = Lr);
        return Tr.decode(Hr().subarray(rr, rr + Lr))
      }(rr >>> 0, Lr)
    }
    let lr = null;
    let fr = null;
    let ur = null;

    function Hr() {
      return null !== ur && 0 !== ur.byteLength || (ur = new Uint8Array(Ar.memory.buffer)), ur
    }

    function Er(rr) {
      return Yr[rr]
    }
    let Yr = new Array(1024).fill(void 0);
    Yr.push(void 0, null, !0, !1);
    let Fr = Yr.length;

    function ir(rr, Lr) {
      const tr = Lr(4 * rr.length, 4) >>> 0;
      return (null !== fr && 0 !== fr.byteLength || (fr = new Uint32Array(Ar.memory.buffer)), fr).set(rr, tr / 4), dr = rr.length, tr
    }

    function nr(rr, Lr) {
      const tr = Lr(4 * rr.length, 4) >>> 0,
        pr = gr();
      for (let sr = 0; sr < rr.length; sr++) pr.setUint32(tr + 4 * sr, vr(rr[sr]), !0);
      return dr = rr.length, tr
    }

    function Dr(rr) {
      const Lr = Er(rr);
      return function(rr) {
        rr < 1028 || (Yr[rr] = Fr, Fr = rr)
      }(rr), Lr
    }
    let Tr = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Tr.decode();
    const Jr = 2146435072;
    let Wr = 0;
    const Pr = new TextEncoder;
    "encodeInto" in Pr || (Pr.encodeInto = function(rr, Lr) {
      const tr = Pr.encode(rr);
      return Lr.set(tr), {
        read: rr.length,
        written: tr.length
      }
    });
    let or, Or, Ar, dr = 0;

    function Ir(rr, Lr) {
      return Or = rr, Ar = rr.exports, or = Lr, jr = null, lr = null, fr = null, ur = null, Ar.HWas(), Ar
    }

    function Xr(rr) {
      if (void 0 !== Ar) return Ar;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module: rr
      } = rr) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Lr = er();
      rr instanceof WebAssembly.Module || (rr = new WebAssembly.Module(rr));
      return Ir(new WebAssembly.Instance(rr, Lr), rr)
    }
    async function Mr(rr) {
      if (void 0 !== Ar) return Ar;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module_or_path: rr
      } = rr) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Lr = er();
      ("string" === typeof rr || "function" === typeof Request && rr instanceof Request || "function" === typeof URL && rr instanceof URL) && (rr = fetch(rr));
      const {
        instance: tr,
        module: pr
      } = await async function(rr, Lr) {
        if ("function" === typeof Response && rr instanceof Response) {
          if (!rr.ok) throw new Error(`failed to fetch Wasm: ${rr.status} ${rr.statusText} fetching '${rr.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(rr, Lr)
          } catch (tr) {
            if (! function(rr) {
                switch (rr) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(rr.type) || "application/wasm" === rr.headers.get("Content-Type")) throw tr;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", tr)
          }
          const pr = await rr.arrayBuffer();
          return await WebAssembly.instantiate(pr, Lr)
        } {
          const tr = await WebAssembly.instantiate(rr, Lr);
          return tr instanceof WebAssembly.Instance ? {
            instance: tr,
            module: rr
          } : tr
        }
      }(await rr, Lr);
      return Ir(tr, pr)
    }
    var hr = tr(2627),
      mr = tr(7907);
    class Gr extends Error {
      stage;
      constructor(rr, Lr) {
        super((0, hr.z)(rr, Lr), {
          cause: Lr
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = rr
      }
    }
    let Qr = null,
      Vr = null;

    function zr() {
      return Qr ? Promise.resolve(Qr) : (Vr || (Vr = async function() {
        let rr;
        try {
          rr = await (0, hr.A)(new tr.U(tr(7915)), (0, mr.b)("bloxd_wasm_shader_pack"))
        } catch (Lr) {
          throw new Gr((0, hr.I)(Lr), Lr)
        }
        try {
          await Mr({
            module_or_path: rr
          })
        } catch (Lr) {
          throw new Gr("instantiate", Lr)
        }
        return Qr = pr, Qr
      }(), Vr.then(void 0, (() => {
        Vr = null
      }))), Vr)
    }
    var Ur = tr(7922);

    function rL(rr) {
      let [Lr, tr, pr, sr] = rr;
      const Kr = {
        file: Lr,
        line: tr,
        message: pr
      };
      return sr && (Kr.variants = sr.map(Ur.i)), Kr
    }

    function LL(rr) {
      return JSON.parse(rr).map(rL)
    }

    function tL(rr, Lr) {
      if (!Number.isInteger(rr) || rr < 0 || rr > 4294967295) throw new Error(`${Lr} ${rr} is not a whole number from 0 to 4294967295`);
      return rr
    }

    function pL(rr) {
      return [rr.named.map((rr => rr.name)), Uint32Array.from(rr.named, (rr => tL(rr.id, "Texture ID")))]
    }
    const sL = new WeakMap;
    const KL = new WeakMap,
      CL = new WeakSet;

    function bL(rr, Lr) {
      if (CL.has(rr)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Lr()
      } catch (tr) {
        throw tr instanceof WebAssembly.RuntimeError && CL.add(rr), tr
      }
    }

    function kL(rr) {
      let Lr = KL.get(rr);
      if (!Lr) {
        let tr, pr;
        Lr = {
          LO: (Lr, tr) => bL(rr, (() => function(rr, Lr, tr) {
            const pr = rr.LO(Lr.map((rr => rr.path)), Lr.map((rr => rr.source)), ...pL(tr), tr.aliases.map((rr => rr.name)), tr.aliases.map((rr => rr.texture)), tr.aliases.map((rr => rr.kind)));
            let sr = !1;
            try {
              const rr = pr.validationModuleCodes,
                Lr = Array.from(pr.validationModuleKeys, ((Lr, tr) => ({
                  key: (0, Ur.i)(Lr),
                  code: rr[tr]
                }))),
                tr = {
                  errors: LL(pr.MKr),
                  offInStrict: LL(pr.hKr),
                  variants: (0, Ur.c)(pr),
                  validationModules: Lr,
                  features: pr.features
                };
              return Lr.forEach(((rr, Lr) => {
                sL.set(rr, {
                  pack: pr,
                  index: Lr
                })
              })), sr = Lr.length > 0, tr
            } finally {
              sr || pr.free()
            }
          }(rr, Lr, tr))),
          mapValidationMessage: (Lr, tr) => {
            const pr = sL.get(Lr);
            if (!pr) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return rL(JSON.parse(bL(rr, (() => pr.pack.mapValidationMessage(pr.index, tr.lineNum, tr.linePos, tr.message, tr.type)))))
          },
          sA: Lr => bL(rr, (() => function(rr, Lr) {
            const tr = new Int32Array(Lr.length),
              pr = [];
            return Lr.forEach(((rr, Lr) => {
              tr[Lr] = rr.variants ? rr.variants.length : -1;
              for (const tr of rr.variants ?? []) pr.push((0, Ur.f)(tr))
            })), LL(rr.sA(Lr.map((rr => rr.file)), Uint32Array.from(Lr, (rr => tL(rr.line, "Diagnostic line"))), Lr.map((rr => rr.message)), tr, Uint8Array.from(pr)))
          }(rr, Lr))),
          HO: Lr => bL(rr, (() => rr.HO(...pL(Lr)))),
          get SHADER_PACK_HEADER_VERSION() {
            return tr ??= bL(rr, (() => rr.IKr())), tr
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return pr ??= bL(rr, (() => {
              const Lr = rr.OKr();
              return rr.oKr().map(((rr, tr) => ({
                path: rr,
                source: Lr[tr]
              })))
            })), pr
          },
          XKr: Lr => bL(rr, (() => rr.XKr(Lr))),
          resolveHeader: Lr => bL(rr, (() => rr.dKr((0, Ur.f)(Lr)))),
          AKr: () => bL(rr, (() => rr.AKr()))
        }, KL.set(rr, Lr)
      }
      return Lr
    }
    var SL = tr(4788),
      RL = tr(346),
      NL = tr(4186);
    const yL = "bloxdShaderPackWasmFailureReported";
    let qL = null;

    function BL() {
      return qL ??= async function() {
        if ("undefined" === typeof WebAssembly) return aL("unsupported", "This browser has no WebAssembly"), null;
        const rr = (0, NL.loadShaderPackTextures)().then((() => !0), (rr => (console.error("Could not load the shader pack textures, so shader packs can't run", rr), !1)));
        try {
          await (0, RL.l)();
          const Lr = await async function() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zr;
            return kL(await rr())
          }();
          return await rr ? Lr : null
        } catch (Lr) {
          const rr = Lr instanceof Error ? Lr.message : String(Lr);
          return aL(SL.c[Lr instanceof Gr ? Lr.stage : "instantiate"], rr), null
        }
      }(), qL
    }

    function aL(rr, Lr) {
      (0, SL.g)(yL, `Shader pack wasm ${rr}, so shader packs can't run: ${Lr}`, Lr, `shader_pack_${rr}`)
    }
  },
  7915: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bloxd_wasm_shader_pack_bg.2b94dfdcef6126437aad.wasm"
  },
  7907: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr = tr(2627);
    const sr = {
      bloxd_wasm: () => "7eec61b849b3e3608a92ad2f134f535ca661b6b6f7c410702eb8327cb55d00ab",
      bloxd_wasm_client: () => "438896046f53e6010ca75893647aaf183980c3be16ca18e37ec1dee89a100d3f",
      bloxd_wasm_workers: () => "e85e7c87cd2d2abc4105a7d40d706d672ac6445122e02a98e7728bb118b756ec",
      bloxd_wasm_models: () => "c05c4a11e9c8f1378622e1fa5e8a38f37c5f3cdebcaea05b6597ee4c035fb308",
      bloxd_wasm_webgpu: () => "6ed04059fc460db364c33b6149923851080049fce628eb76233af392f89cdb8f",
      bloxd_wasm_webgl: () => "54708c9c614631c5c1602f4d421fcea88237ba57df7e664ce3644b71c18d7cac",
      bloxd_wasm_webgl1: () => "4265a117e891996e8695f9d077bb35b9c5492e22c6a7c4b42df5d89d01a17228",
      bloxd_wasm_replay: () => "72935ce39cc195137e17f791b46638466720a8ac6381002fa6e8151aa1beaed0",
      bloxd_wasm_recorder: () => "af9e9bb64e7af4b0c4793570369c00d088affa6790c320e970be99e3c9bef353",
      bloxd_wasm_anim: () => "22d00eea6e019556785b43f4aca3f5f18af90ab00b280f0d1d9a4a1492c110f5",
      bloxd_wasm_textures: () => "7aa2794a84919f195944e7e90040b18c045b046a47d0eddf950545e65ad6d306",
      bloxd_wasm_shader_pack: () => "c3ecb569ab369e2bbe27569e4a7d5e2243a3e75a488347fba7ab82a926a27f7e"
    };
    var Kr = tr(5943);

    function Cr(rr) {
      const Lr = Object.prototype.hasOwnProperty.call(sr, rr) ? sr[rr]() : void 0;
      if (void 0 !== Lr) return {
        sha256: Lr,
        onMismatch: Kr.C
      };
      throw new pr.g(`${rr} has no release digest, so this build refuses it`)
    }
  },
  7922: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Hr,
      c: () => Er,
      f: () => lr,
      i: () => cr
    });
    var pr = tr(7927);
    const sr = 8,
      Kr = 3,
      Cr = 1,
      br = 2,
      kr = 4,
      Sr = 8,
      Rr = 16,
      Nr = 32,
      yr = 64,
      qr = 128,
      Br = 256,
      ar = 512,
      er = 1024,
      Zr = 2048,
      vr = 16384,
      wr = 32768,
      xr = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", pr.k, pr.i];

    function jr(rr) {
      if (!rr) return 0;
      const Lr = xr.indexOf(rr);
      if (Lr <= 0) throw new Error(`"${rr}" is not a shader pack hook function`);
      return Lr
    }

    function gr(rr) {
      if (0 === rr) return null;
      const Lr = xr[rr];
      if (void 0 === Lr) throw new Error(`${rr} is not a shader pack hook function id`);
      return Lr
    }

    function cr(rr) {
      const Lr = pr.c.length;
      return {
        strict: rr >= Lr,
        program: pr.c[rr % Lr]
      }
    }

    function lr(rr) {
      return Number(rr.strict) * pr.c.length + pr.c.indexOf(rr.program)
    }

    function fr(rr) {
      return "" === rr ? [] : rr.split(" ")
    }

    function ur(rr) {
      if (null === rr) return 0;
      if (rr === pr.k) return Br;
      if (rr === pr.i) return ar;
      throw new Error(`"${rr}" is not what bloxdSky calls`)
    }

    function Hr(rr) {
      const Lr = {
        variantFlags: new Uint16Array(sr),
        hooks: new Uint8Array(sr * Kr),
        moduleCodes: Array(sr).fill(""),
        reads: Array(2 * sr).fill("")
      };
      for (const tr of rr) {
        const rr = lr(tr.key),
          pr = (rr, Lr) => null === tr.hooks.surface || tr.reads.fragment.includes(rr) ? 0 : Lr;
        Lr.variantFlags[rr] = (tr.sceneDepth ? Cr : 0) | (tr.movesVertices ? br : 0) | (tr.sunShadow ? kr : 0) | (tr.airShadow ? Sr : 0) | (tr.discards ? Rr : 0) | pr("localPosition", Nr) | pr("enchantSpeed", yr) | pr("enchantTier", qr) | ur(tr.sky) | (tr.noise ? er : 0) | (tr.stars ? Zr : 0) | (tr.texel ? vr : 0) | (tr.skyCells ? wr : 0), Lr.hooks[rr * Kr] = jr(tr.hooks.vertex), Lr.hooks[rr * Kr + 1] = jr(tr.hooks.surface), Lr.hooks[rr * Kr + 2] = jr(tr.hooks.light), Lr.moduleCodes[rr] = tr.moduleCode, Lr.reads[2 * rr] = tr.reads.vertex.join(" "), Lr.reads[2 * rr + 1] = tr.reads.fragment.join(" ")
      }
      return Lr
    }

    function Er(rr) {
      const {
        hooks: Lr,
        moduleCodes: tr,
        reads: sr
      } = rr;
      return Array.from(rr.variantFlags, ((rr, Nr) => {
        const yr = Nr * Kr;
        return {
          key: cr(Nr),
          hooks: {
            vertex: gr(Lr[yr]),
            surface: gr(Lr[yr + 1]),
            light: gr(Lr[yr + 2])
          },
          moduleCode: tr[Nr],
          sceneDepth: 0 !== (rr & Cr),
          sunShadow: 0 !== (rr & kr),
          airShadow: 0 !== (rr & Sr),
          movesVertices: 0 !== (rr & br),
          discards: 0 !== (rr & Rr),
          sky: 0 !== (rr & Br) ? pr.k : 0 !== (rr & ar) ? pr.i : null,
          noise: 0 !== (rr & er),
          stars: 0 !== (rr & Zr),
          texel: 0 !== (rr & vr),
          skyCells: 0 !== (rr & wr),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(tr[Nr]),
          reads: {
            vertex: fr(sr[2 * Nr]),
            fragment: fr(sr[2 * Nr + 1])
          }
        }
      }))
    }
  },
  7927: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr,
      e: () => Kr,
      i: () => Cr,
      k: () => sr,
      o: () => Sr,
      q: () => Rr,
      r: () => br,
      s: () => kr
    });
    const pr = ["terrain", "liquid", "model", "sky"],
      sr = "bloxdSkyLight",
      Kr = "bloxdSky",
      Cr = "bloxdDefaultSkyLight";

    function br() {
      const rr = [];
      for (const Lr of [!1, !0])
        for (const tr of pr) rr.push({
          strict: Lr,
          program: tr
        });
      return rr
    }

    function kr(rr) {
      return `${rr.strict?"strict":"allow"}.${rr.program}`
    }

    function Sr(rr) {
      return !rr.hooks.vertex && !rr.hooks.surface && !rr.hooks.light
    }

    function Rr(rr, Lr) {
      return "off" !== Lr && (null === rr || rr.some((rr => rr.key.strict === ("strict" === Lr) && !Sr(rr))))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);