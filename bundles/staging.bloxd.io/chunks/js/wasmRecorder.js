export const id = 81;
export const ids = [81];
export const modules = {
  65528: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bloxd_wasm_recorder_bg.8b5056ae77206f2c49e3.wasm"
  },
  65521: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      BloxdRecorderWasmError: () => Dr,
      RECORDER_MODULE_ID: () => nr,
      loadRecorderModule: () => Wr,
      markRecorderTrapped: () => or,
      prefetchRecorderModule: () => Pr,
      recorderMemoryBytes: () => Ar,
      unloadRecorderModule: () => Or
    });
    var pr = {};
    tr.r(pr), tr.d(pr, {
      jkr: () => sr,
      iSr: () => Yr,
      AS: () => Kr,
      default: () => Er,
      initSync: () => Hr,
      IS: () => Cr,
      Sbr: () => br,
      ekr: () => kr
    });
    class sr {
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Rr.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        lr.YHge(rr, 0)
      }
      busy() {
        return 0 !== lr.IcqN(this.__wbg_ptr)
      }
      command(rr, Lr) {
        return 0 !== lr.Q2w0(this.__wbg_ptr, rr, Lr)
      }
      Zkr(rr) {
        return lr.wmfF(this.__wbg_ptr, rr) >>> 0
      }
      akr() {
        lr.gbcl(this.__wbg_ptr)
      }
      Bkr() {
        return lr.q9ec(this.__wbg_ptr) >>> 0
      }
      qkr() {
        return lr.TxjR(this.__wbg_ptr)
      }
      wkr() {
        return lr.LYzl(this.__wbg_ptr) >>> 0
      }
      xkr() {
        return lr.yDVb(this.__wbg_ptr) >>> 0
      }
      feed(rr) {
        return lr.okyE(this.__wbg_ptr, rr) >>> 0
      }
      constructor() {
        const rr = lr.CAYf();
        return this.__wbg_ptr = rr, Rr.register(this, this.__wbg_ptr, this), this
      }
      vkr() {
        return lr.oDT7(this.__wbg_ptr) >>> 0
      }
      nSr() {
        return lr.MPvQ(this.__wbg_ptr) >>> 0
      }
      ykr(rr, Lr, tr) {
        return 0 !== lr.x4v1(this.__wbg_ptr, rr, Lr, tr)
      }
      stage(rr) {
        return lr.czjj(this.__wbg_ptr, rr) >>> 0
      }
      step() {
        return lr.thCb(this.__wbg_ptr) >>> 0
      }
    }

    function Kr(rr, Lr) {
      const tr = function(rr, Lr, tr) {
          if (void 0 === tr) {
            const tr = jr.encode(rr),
              pr = Lr(tr.length, 1) >>> 0;
            return Br().subarray(pr, pr + tr.length).set(tr), fr = tr.length, pr
          }
          let pr = rr.length,
            sr = Lr(pr, 1) >>> 0;
          const Kr = Br();
          let Cr = 0;
          for (; Cr < pr; Cr++) {
            const Lr = rr.charCodeAt(Cr);
            if (Lr > 127) break;
            Kr[sr + Cr] = Lr
          }
          if (Cr !== pr) {
            0 !== Cr && (rr = rr.slice(Cr)), sr = tr(sr, pr, pr = Cr + 3 * rr.length, 1) >>> 0;
            const Lr = Br().subarray(sr + Cr, sr + pr);
            Cr += jr.encodeInto(rr, Lr).written, sr = tr(sr, pr, Cr, 1) >>> 0
          }
          return fr = Cr, sr
        }(rr, lr.WniU, lr.e1il),
        pr = fr,
        sr = lr.SPKL(tr, pr, Lr);
      if (sr[1]) throw Zr(sr[0])
    }

    function Cr() {
      lr.Oh8z()
    }

    function br() {
      return lr.nEtq() >>> 0
    }

    function kr() {
      return Zr(lr.Qdsn())
    }

    function Sr() {
      return {
        __proto__: null,
        aL0H: {
          __proto__: null,
          QJqU: function(rr, Lr) {
            return Nr(Error(yr(rr, Lr)))
          },
          tdCv: function() {
            return Nr(lr.memory)
          },
          BLKu: function(rr, Lr) {
            throw new Error(yr(rr, Lr))
          },
          sMdE: function(rr, Lr) {
            console.error(yr(rr, Lr))
          },
          CCoc: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (sr.prototype[Symbol.dispose] = sr.prototype.free);
    const Rr = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((rr => lr?.__wbg_recordermodule_free(rr, 1)));

    function Nr(rr) {
      er === ar.length && ar.push(ar.length + 1);
      const Lr = er;
      return er = ar[Lr], ar[Lr] = rr, Lr
    }

    function yr(rr, Lr) {
      return function(rr, Lr) {
        xr += Lr, xr >= wr && (vr = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), vr.decode(), xr = Lr);
        return vr.decode(Br().subarray(rr, rr + Lr))
      }(rr >>> 0, Lr)
    }
    let qr = null;

    function Br() {
      return null !== qr && 0 !== qr.byteLength || (qr = new Uint8Array(lr.memory.buffer)), qr
    }
    let ar = new Array(1024).fill(void 0);
    ar.push(void 0, null, !0, !1);
    let er = ar.length;

    function Zr(rr) {
      const Lr = function(rr) {
        return ar[rr]
      }(rr);
      return function(rr) {
        rr < 1028 || (ar[rr] = er, er = rr)
      }(rr), Lr
    }
    let vr = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    vr.decode();
    const wr = 2146435072;
    let xr = 0;
    const jr = new TextEncoder;
    "encodeInto" in jr || (jr.encodeInto = function(rr, Lr) {
      const tr = jr.encode(rr);
      return Lr.set(tr), {
        read: rr.length,
        written: tr.length
      }
    });
    let gr, cr, lr, fr = 0;

    function ur(rr, Lr) {
      return cr = rr, lr = rr.exports, gr = Lr, qr = null, lr.Rv1N(), lr
    }

    function Hr(rr) {
      if (void 0 !== lr) return lr;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module: rr
      } = rr) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Lr = Sr();
      rr instanceof WebAssembly.Module || (rr = new WebAssembly.Module(rr));
      return ur(new WebAssembly.Instance(rr, Lr), rr)
    }
    async function Er(rr) {
      if (void 0 !== lr) return lr;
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
      return ur(tr, pr)
    }

    function Yr() {
      lr = void 0, cr = void 0, qr = null, ar = new Array(1024).fill(void 0), ar.push(void 0, null, !0, !1), er = ar.length
    }
    var Fr = tr(2627),
      ir = tr(7907);
    const nr = 2;
    class Dr extends Error {
      stage;
      constructor(rr, Lr) {
        super((0, Fr.z)(rr, Lr), {
          cause: Lr
        }), this.name = "BloxdRecorderWasmError", this.stage = rr
      }
    }
    let Tr = null;
    const Jr = function(rr) {
      let Lr = null,
        tr = null,
        pr = null,
        sr = null;
      const Kr = async () => {
        let tr = null;
        try {
          return tr = Lr ??= (0, Fr.A)(rr.url(), (0, ir.b)(rr.name)), await tr
        } catch (pr) {
          throw Lr === tr && (Lr = null), rr.error((0, Fr.I)(pr), pr)
        }
      };
      return {
        load: () => {
          if (sr) return Promise.reject(sr);
          if (tr) return tr;
          const Lr = (async () => {
            const Lr = await Kr();
            try {
              await rr.init(Lr)
            } catch (tr) {
              throw rr.error("instantiate", tr)
            }
            return rr.bindings
          })();
          tr = Lr, pr = Lr;
          const Cr = () => {
            pr === Lr && (pr = null)
          };
          return Lr.then(Cr, (() => {
            Cr(), tr === Lr && (tr = null)
          })), Lr
        },
        prefetch: async () => {
          sr || tr || await Kr()
        },
        markTrapped: Lr => (sr ??= rr.error("call", Lr), sr),
        unload: () => {
          sr || !rr.reset || pr || (rr.reset(), tr = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new tr.U(tr(65528)),
      init: async rr => {
        await Er({
          module_or_path: rr
        }), Tr = kr()
      },
      bindings: pr,
      error: (rr, Lr) => new Dr(rr, Lr),
      reset: () => {
        Yr(), Tr = null
      }
    });

    function Wr() {
      return Jr.load()
    }

    function Pr() {
      return Jr.prefetch()
    }

    function or(rr) {
      return Jr.markTrapped(rr)
    }

    function Or() {
      Jr.unload()
    }

    function Ar() {
      return Tr?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);