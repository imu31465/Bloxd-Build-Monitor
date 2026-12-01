export const id = 5;
export const ids = [5];
export const modules = {
  44482: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bloxd_wasm_anim_bg.9622983e0bb93ca93cd7.wasm"
  },
  44480: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      BloxdAnimWasmError: () => Tr,
      compileAnimationPackInWasm: () => or
    });
    var pr = {};

    function sr(rr, Lr, tr, pr, sr, Kr) {
      const Cr = vr(rr, Hr.xVmO),
        br = Er,
        kr = vr(Lr, Hr.xVmO),
        Sr = Er,
        Rr = vr(tr, Hr.xVmO),
        Nr = Er,
        yr = vr(pr, Hr.xVmO),
        Br = Er,
        ar = vr(sr, Hr.xVmO),
        er = Er;
      var wr = Zr(Kr) ? 0 : function(rr, Lr) {
          const tr = Lr(1 * rr.length, 1) >>> 0;
          return qr().set(rr, tr / 1), Er = rr.length, tr
        }(Kr, Hr.xVmO),
        jr = Er;
      const gr = Hr.oY2Z(Cr, br, kr, Sr, Rr, Nr, yr, Br, ar, er, wr, jr);
      if (gr[3]) throw xr(gr[2]);
      var cr, lr, fr = (cr = gr[0], lr = gr[1], cr >>>= 0, qr().subarray(cr / 1, cr / 1 + lr)).slice();
      return Hr.GWdd(gr[0], 1 * gr[1], 1), fr
    }

    function Kr(rr, Lr) {
      const tr = wr(rr, Hr.xVmO, Hr.poLJ),
        pr = Er,
        sr = Hr.vv5l(tr, pr, Lr);
      if (sr[1]) throw xr(sr[0])
    }

    function Cr() {
      Hr.ogcI()
    }

    function br() {
      return {
        __proto__: null,
        guU0: {
          __proto__: null,
          pvF2: function(rr, Lr) {
            return kr(Error(Nr(rr, Lr)))
          },
          KVhA: function(rr, Lr) {
            const tr = Br(Lr),
              pr = "string" === typeof tr ? tr : void 0;
            var sr = Zr(pr) ? 0 : wr(pr, Hr.xVmO, Hr.poLJ),
              Kr = Er;
            Rr().setInt32(rr + 4, Kr, !0), Rr().setInt32(rr + 0, sr, !0)
          },
          Ze6z: function(rr, Lr) {
            throw new Error(Nr(rr, Lr))
          },
          TUQb: function(rr, Lr) {
            console.error(Nr(rr, Lr))
          },
          tQZA: function(rr) {
            xr(rr)
          }
        }
      }
    }

    function kr(rr) {
      er === ar.length && ar.push(ar.length + 1);
      const Lr = er;
      return er = ar[Lr], ar[Lr] = rr, Lr
    }
    tr.r(pr), tr.d(pr, {
      Skr: () => sr,
      AS: () => Kr,
      default: () => ir,
      initSync: () => Fr,
      IS: () => Cr
    });
    let Sr = null;

    function Rr() {
      return null !== Sr && Sr.buffer === Hr.memory.buffer || (Sr = new DataView(Hr.memory.buffer)), Sr
    }

    function Nr(rr, Lr) {
      return function(rr, Lr) {
        cr += Lr, cr >= gr && (jr = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), jr.decode(), cr = Lr);
        return jr.decode(qr().subarray(rr, rr + Lr))
      }(rr >>> 0, Lr)
    }
    let yr = null;

    function qr() {
      return null !== yr && 0 !== yr.byteLength || (yr = new Uint8Array(Hr.memory.buffer)), yr
    }

    function Br(rr) {
      return ar[rr]
    }
    let ar = new Array(1024).fill(void 0);
    ar.push(void 0, null, !0, !1);
    let er = ar.length;

    function Zr(rr) {
      return void 0 === rr || null === rr
    }

    function vr(rr, Lr) {
      const tr = Lr(4 * rr.length, 4) >>> 0,
        pr = Rr();
      for (let sr = 0; sr < rr.length; sr++) pr.setUint32(tr + 4 * sr, kr(rr[sr]), !0);
      return Er = rr.length, tr
    }

    function wr(rr, Lr, tr) {
      if (void 0 === tr) {
        const tr = lr.encode(rr),
          pr = Lr(tr.length, 1) >>> 0;
        return qr().subarray(pr, pr + tr.length).set(tr), Er = tr.length, pr
      }
      let pr = rr.length,
        sr = Lr(pr, 1) >>> 0;
      const Kr = qr();
      let Cr = 0;
      for (; Cr < pr; Cr++) {
        const Lr = rr.charCodeAt(Cr);
        if (Lr > 127) break;
        Kr[sr + Cr] = Lr
      }
      if (Cr !== pr) {
        0 !== Cr && (rr = rr.slice(Cr)), sr = tr(sr, pr, pr = Cr + 3 * rr.length, 1) >>> 0;
        const Lr = qr().subarray(sr + Cr, sr + pr);
        Cr += lr.encodeInto(rr, Lr).written, sr = tr(sr, pr, Cr, 1) >>> 0
      }
      return Er = Cr, sr
    }

    function xr(rr) {
      const Lr = Br(rr);
      return function(rr) {
        rr < 1028 || (ar[rr] = er, er = rr)
      }(rr), Lr
    }
    let jr = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    jr.decode();
    const gr = 2146435072;
    let cr = 0;
    const lr = new TextEncoder;
    "encodeInto" in lr || (lr.encodeInto = function(rr, Lr) {
      const tr = lr.encode(rr);
      return Lr.set(tr), {
        read: rr.length,
        written: tr.length
      }
    });
    let fr, ur, Hr, Er = 0;

    function Yr(rr, Lr) {
      return ur = rr, Hr = rr.exports, fr = Lr, Sr = null, yr = null, Hr.Knfv(), Hr
    }

    function Fr(rr) {
      if (void 0 !== Hr) return Hr;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module: rr
      } = rr) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Lr = br();
      rr instanceof WebAssembly.Module || (rr = new WebAssembly.Module(rr));
      return Yr(new WebAssembly.Instance(rr, Lr), rr)
    }
    async function ir(rr) {
      if (void 0 !== Hr) return Hr;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module_or_path: rr
      } = rr) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Lr = br();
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
      return Yr(tr, pr)
    }
    var nr = tr(2627),
      Dr = tr(7907);
    class Tr extends Error {
      stage;
      constructor(rr, Lr) {
        super((0, nr.z)(rr, Lr), {
          cause: Lr
        }), this.name = "BloxdAnimWasmError", this.stage = rr
      }
    }
    let Jr = null,
      Wr = null;

    function Pr() {
      if (Wr) throw Wr
    }
    async function or(rr, Lr, sr) {
      Pr();
      const Kr = await (Jr ??= (async () => {
        let rr;
        try {
          rr = await (0, nr.A)(new tr.U(tr(44482)), (0, Dr.b)("bloxd_wasm_anim"))
        } catch (Lr) {
          throw new Tr((0, nr.I)(Lr), Lr)
        }
        try {
          await ir({
            module_or_path: rr
          })
        } catch (Lr) {
          throw new Tr("instantiate", Lr)
        }
        return pr
      })(), Jr.catch((() => {
        Jr = null
      })), Jr);
      Pr();
      try {
        return Kr.Skr(Object.entries(rr).flat(), [...Lr.mobTypes], [...Lr.vehicleTypes], [...Lr.mobAiStates], [...Lr.playerPoses], "builtIns" in sr ? sr.builtIns : void 0)
      } catch (Cr) {
        const rr = new Tr("call", Cr);
        throw Cr instanceof WebAssembly.RuntimeError && (Wr = rr), rr
      }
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