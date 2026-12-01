export const id = 82;
export const ids = [82];
export const modules = {
  65541: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bloxd_wasm_replay_bg.dc7ac47a75643d8ef569.wasm"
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
  65535: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      BloxdReplayWasmError: () => Dr,
      loadReplayModule: () => Ar,
      markReplayTrapped: () => Xr,
      replayMemoryBytes: () => Ir,
      unloadReplayModule: () => dr
    });
    var pr = {};
    tr.r(pr), tr.d(pr, {
      gkr: () => sr,
      iSr: () => Fr,
      AS: () => Kr,
      default: () => Yr,
      initSync: () => Er,
      IS: () => Cr,
      Sbr: () => br,
      ckr: () => kr
    });
    class sr {
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Rr.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        fr.Eeme(rr, 0)
      }
      ukr(rr, Lr, tr, pr, sr, Kr) {
        fr.CkkW(this.__wbg_ptr, rr, Lr, tr, pr, sr, Kr)
      }
      close() {
        fr.tjHx(this.__wbg_ptr)
      }
      crop(rr, Lr) {
        fr.I5tB(this.__wbg_ptr, rr, Lr)
      }
      Ykr(rr, Lr) {
        fr.EwZO(this.__wbg_ptr, rr, Lr)
      }
      ikr() {
        return fr.Se2S(this.__wbg_ptr) >>> 0
      }
      Fkr() {
        return fr.YO3y(this.__wbg_ptr) >>> 0
      }
      nkr() {
        return fr.mGxt(this.__wbg_ptr) >>> 0
      }
      Dkr() {
        return fr.cJY1(this.__wbg_ptr) >>> 0
      }
      Ekr(rr, Lr) {
        fr.zgJz(this.__wbg_ptr, rr, Lr)
      }
      constructor() {
        const rr = fr.nnHK();
        return this.__wbg_ptr = rr, Rr.register(this, this.__wbg_ptr, this), this
      }
      open() {
        fr.O95f(this.__wbg_ptr)
      }
      vkr() {
        return fr.C2dj(this.__wbg_ptr) >>> 0
      }
      pause() {
        fr.jCDl(this.__wbg_ptr)
      }
      play() {
        fr.BREb(this.__wbg_ptr)
      }
      save() {
        return fr.Qa4G(this.__wbg_ptr) >>> 0
      }
      Tkr() {
        fr.LIr8(this.__wbg_ptr)
      }
      seek(rr, Lr) {
        fr.fYYn(this.__wbg_ptr, rr, Lr)
      }
      Wkr(rr) {
        fr.EXc1(this.__wbg_ptr, rr)
      }
      Hkr(rr, Lr) {
        const tr = function(rr, Lr) {
            const tr = Lr(8 * rr.length, 8) >>> 0;
            return function() {
              null !== yr && 0 !== yr.byteLength || (yr = new Float64Array(fr.memory.buffer));
              return yr
            }().set(rr, tr / 8), ur = rr.length, tr
          }(Lr, fr.kJbb),
          pr = ur;
        fr.AP70(this.__wbg_ptr, rr, tr, pr)
      }
      fkr(rr, Lr) {
        fr.tVpG(this.__wbg_ptr, rr, Lr)
      }
      Jkr(rr) {
        fr.wz2G(this.__wbg_ptr, rr)
      }
      stage(rr) {
        return fr.mZvj(this.__wbg_ptr, rr) >>> 0
      }
      step(rr, Lr) {
        return fr.m5lW(this.__wbg_ptr, rr, Lr) >>> 0
      }
    }

    function Kr(rr, Lr) {
      const tr = function(rr, Lr, tr) {
          if (void 0 === tr) {
            const tr = gr.encode(rr),
              pr = Lr(tr.length, 1) >>> 0;
            return ar().subarray(pr, pr + tr.length).set(tr), ur = tr.length, pr
          }
          let pr = rr.length,
            sr = Lr(pr, 1) >>> 0;
          const Kr = ar();
          let Cr = 0;
          for (; Cr < pr; Cr++) {
            const Lr = rr.charCodeAt(Cr);
            if (Lr > 127) break;
            Kr[sr + Cr] = Lr
          }
          if (Cr !== pr) {
            0 !== Cr && (rr = rr.slice(Cr)), sr = tr(sr, pr, pr = Cr + 3 * rr.length, 1) >>> 0;
            const Lr = ar().subarray(sr + Cr, sr + pr);
            Cr += gr.encodeInto(rr, Lr).written, sr = tr(sr, pr, Cr, 1) >>> 0
          }
          return ur = Cr, sr
        }(rr, fr.kJbb, fr.lziS),
        pr = ur,
        sr = fr.Qnjm(tr, pr, Lr);
      if (sr[1]) throw vr(sr[0])
    }

    function Cr() {
      fr.jMEX()
    }

    function br() {
      return fr.BIJZ() >>> 0
    }

    function kr() {
      return vr(fr.yj63())
    }

    function Sr() {
      return {
        __proto__: null,
        pDWb: {
          __proto__: null,
          tT3G: function(rr, Lr) {
            return Nr(Error(qr(rr, Lr)))
          },
          kXnL: function() {
            return Nr(fr.memory)
          },
          YbZV: function(rr, Lr) {
            throw new Error(qr(rr, Lr))
          },
          AWhp: function(rr, Lr) {
            console.error(qr(rr, Lr))
          },
          ihG1: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (sr.prototype[Symbol.dispose] = sr.prototype.free);
    const Rr = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((rr => fr?.__wbg_replaymodule_free(rr, 1)));

    function Nr(rr) {
      Zr === er.length && er.push(er.length + 1);
      const Lr = Zr;
      return Zr = er[Lr], er[Lr] = rr, Lr
    }
    let yr = null;

    function qr(rr, Lr) {
      return function(rr, Lr) {
        jr += Lr, jr >= xr && (wr = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), wr.decode(), jr = Lr);
        return wr.decode(ar().subarray(rr, rr + Lr))
      }(rr >>> 0, Lr)
    }
    let Br = null;

    function ar() {
      return null !== Br && 0 !== Br.byteLength || (Br = new Uint8Array(fr.memory.buffer)), Br
    }
    let er = new Array(1024).fill(void 0);
    er.push(void 0, null, !0, !1);
    let Zr = er.length;

    function vr(rr) {
      const Lr = function(rr) {
        return er[rr]
      }(rr);
      return function(rr) {
        rr < 1028 || (er[rr] = Zr, Zr = rr)
      }(rr), Lr
    }
    let wr = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    wr.decode();
    const xr = 2146435072;
    let jr = 0;
    const gr = new TextEncoder;
    "encodeInto" in gr || (gr.encodeInto = function(rr, Lr) {
      const tr = gr.encode(rr);
      return Lr.set(tr), {
        read: rr.length,
        written: tr.length
      }
    });
    let cr, lr, fr, ur = 0;

    function Hr(rr, Lr) {
      return lr = rr, fr = rr.exports, cr = Lr, yr = null, Br = null, fr.T46C(), fr
    }

    function Er(rr) {
      if (void 0 !== fr) return fr;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module: rr
      } = rr) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Lr = Sr();
      rr instanceof WebAssembly.Module || (rr = new WebAssembly.Module(rr));
      return Hr(new WebAssembly.Instance(rr, Lr), rr)
    }
    async function Yr(rr) {
      if (void 0 !== fr) return fr;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module_or_path: rr
      } = rr) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Lr = Sr();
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
      return Hr(tr, pr)
    }

    function Fr() {
      fr = void 0, lr = void 0, yr = null, Br = null, er = new Array(1024).fill(void 0), er.push(void 0, null, !0, !1), Zr = er.length
    }
    var ir = tr(2627),
      nr = tr(7907);
    class Dr extends Error {
      stage;
      constructor(rr, Lr) {
        super((0, ir.z)(rr, Lr), {
          cause: Lr
        }), this.name = "BloxdReplayWasmError", this.stage = rr
      }
    }
    let Tr = null,
      Jr = null,
      Wr = Promise.resolve(),
      Pr = 0,
      or = null,
      Or = null;

    function Ar() {
      if (Or) return Promise.reject(Or);
      if (Jr) return Jr;
      const rr = Pr,
        Lr = Wr,
        sr = (async () => {
          let sr;
          await Lr, Tr ??= (0, ir.A)(new tr.U(tr(65541)), (0, nr.b)("bloxd_wasm_replay"));
          try {
            sr = await Tr
          } catch (Kr) {
            throw Tr = null, new Dr((0, ir.I)(Kr), Kr)
          }
          if (rr !== Pr) throw new Dr("instantiate", new Error("unloaded while loading"));
          try {
            await Yr({
              module_or_path: sr
            })
          } catch (Kr) {
            throw Fr(), new Dr("instantiate", Kr)
          }
          if (rr !== Pr) throw Fr(), new Dr("instantiate", new Error("unloaded while loading"));
          return or = kr(), pr
        })();
      return Jr = sr, Wr = sr.catch((() => {})), sr.catch((() => {
        Jr === sr && (Jr = null)
      })), sr
    }

    function dr() {
      Or || Mr()
    }

    function Ir() {
      return or?.buffer.byteLength ?? 0
    }

    function Xr(rr) {
      return Or || (Or = new Dr("call", rr), Mr()), Or
    }

    function Mr() {
      Pr++, Fr(), Jr = null, or = null
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);