export const id = 231;
export const ids = [230, 231];
export const modules = {
  35768: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CAPPED_COUNTS_VISIT_CAP: () => Kr,
      reportCappedWasmFailure: () => kr,
      reportUncappedWasmFailure: () => br,
      reportWasmCrash: () => sr,
      reportWasmFailure: () => Cr
    });
    var pr = tr(2039);

    function sr(rr) {
      (0, pr.reportClientError)("wasm_load", rr.message, rr.code)
    }
    const Kr = pr.MAX_ERRORS_PER_VISIT - 4;

    function Cr(rr, Lr, tr, sr) {
      (0, pr.reportClientError)(rr, Lr, tr, !1, pr.MAX_ERRORS_PER_VISIT, {
        context: sr
      })
    }

    function br(rr, Lr, tr, sr) {
      (0, pr.reportClientError)(rr, Lr, tr, !1, 1 / 0, {
        context: sr
      })
    }

    function kr(rr, Lr, tr, sr) {
      (0, pr.reportClientError)(rr, Lr, tr, !1, Kr, {
        context: sr
      })
    }
  },
  38048: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => cr,
      h: () => ur,
      k: () => Hr,
      n: () => lr
    });
    var pr = tr(38076),
      sr = tr(2622),
      Kr = tr(38086),
      Cr = tr(2627),
      br = tr(35768),
      kr = tr(2071),
      Sr = tr(4329),
      Rr = tr(4790),
      Nr = tr(4788),
      yr = tr(38057),
      qr = tr(2039),
      Br = tr(38066),
      ar = tr(38070),
      er = tr(2617);
    let Zr = !1;
    const vr = 40;
    var wr = tr(346),
      xr = tr(5139);
    const jr = "bloxdWasmFailureReported";

    function gr() {
      return "undefined" === typeof WebAssembly
    }

    function cr() {
      return (0, pr.e)()
    }

    function lr() {
      if (gr()) return "this browser has no WebAssembly";
      const rr = (0, sr.s)();
      return "compile" === rr || "instantiate" === rr ? `the core wasm didn't load here (${(0,sr.j)()})` : null
    }
    async function fr(rr) {
      return await (0, wr.l)(), await (0, Kr.i)(Kr.e, void 0, rr)
    }

    function ur() {
      gr() || (0, xr.f)((() => {
        fr()
      }))
    }

    function Hr() {
      if (gr()) return async () => ((0, Sr.h)("unsupported", 0), Er("unsupported", "This browser has no WebAssembly"), !1);
      const rr = {
        reloadFailedDownload: !0
      };
      return fr(rr), async () => {
        var Lr;
        const tr = performance.now();
        await fr(rr);
        const pr = (performance.now() - tr) / 1e3;
        if ((0, sr.T)()) return (0, Sr.h)("ready", pr), Zr || (Zr = !0, (0, sr._)((() => {
          if ("call" !== (0, sr.s)()) return;
          const rr = (0, sr.p)(),
            Lr = (0, yr.j)(rr, sr.I, sr.hb),
            tr = (0, sr.z)().buffer.byteLength,
            pr = (0, yr.e)(Lr.kind, Lr.refusedBytes),
            Kr = pr ? "alloc_failed" : Lr.kind,
            Cr = (0, Br.j)(tr),
            br = pr ? `_r${Math.floor(Math.log2(Lr.refusedBytes))}` : "",
            kr = (0, er.d)();
          null === kr && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const Sr = new Error((0, ar.c)(rr, tr, Lr));
          if (rr instanceof Error && void 0 !== rr.stack) {
            const Lr = rr.stack.split("\n"),
              tr = Lr.length > vr ? [...Lr.slice(0, vr / 2), ...Lr.slice(-vr / 2)] : Lr;
            Sr.stack = tr.join("\n")
          }(0, qr.reportClientError)("wasm_load", Sr, `wasm_call_${Kr}_${null!==kr&&void 0!==kr?kr:"unnamed"}_m${Cr}${br}`)
        }))), (0, Cr.N)(Kr.e.url()) && (0, kr.c)((() => {
          (0, br.reportCappedWasmFailure)("wasm_load", Rr.d.message, Rr.d.code)
        })), !0;
        const wr = Nr.c[null !== (Lr = (0, sr.s)()) && void 0 !== Lr ? Lr : "call"];
        return (0, Sr.h)(wr, pr), Er(wr, (0, sr.j)()), !1
      }
    }

    function Er(rr, Lr) {
      (0, Nr.g)(jr, `Bloxd wasm ${rr}, so the game can't start: ${Lr}`, Lr, rr)
    }
  },
  38070: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      f: () => Sr,
      j: () => Cr,
      n: () => Nr
    });
    var pr = tr(38057),
      sr = tr(12);
    const Kr = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Cr(rr) {
      if (rr instanceof WebAssembly.RuntimeError) return !0;
      const Lr = rr instanceof Error ? rr.stack : void 0;
      return "string" === typeof Lr && Kr.test(Lr)
    }

    function br(rr, Lr, tr) {
      var sr;
      const Cr = rr instanceof Error ? rr.name : "thrown",
        br = (rr instanceof Error && null !== (sr = rr.stack) && void 0 !== sr ? sr : "").split("\n").filter((rr => Kr.test(rr))).slice(0, 8).map((rr => rr.trim())),
        kr = null === Lr ? "wasm memory unknown" : `wasm memory ${Math.round(Lr/2**20)} MB`,
        Sr = null === tr.panic ? "" : `, panic: ${(0,pr.i)(tr.panic)}`,
        Rr = `${Cr}: ${rr instanceof Error?rr.message:String(rr)}`;
      return `${(0,pr.n)(tr.kind,tr.refusedBytes)} ${Rr} (${kr})${Sr}${br.length>0?` | ${br.join(" < ")}`:""}`
    }
    const kr = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Sr(rr) {
      var Lr;
      let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(rr instanceof Error) || !kr.test(rr.message)) return {};
      if (!("detached" in tr)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, sr.S)(null === (Lr = (0, sr.J)(tr, "detached")) || void 0 === Lr ? void 0 : Lr.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Rr = 500;

    function Nr(rr) {
      let Lr = "[object Object]";
      try {
        Lr = String(rr)
      } catch {}
      if ("[object Object]" !== Lr) return Lr;
      try {
        var tr, pr;
        return null !== (tr = null === (pr = JSON.stringify(rr)) || void 0 === pr ? void 0 : pr.slice(0, Rr)) && void 0 !== tr ? tr : Lr
      } catch {
        return Lr
      }
    }
  },
  38108: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bloxd_wasm_bg.a46d9a4e4b2529242879.wasm"
  },
  38082: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bloxd_wasm_textures_bg.accd3bea5d73804fd5d8.wasm"
  },
  38094: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Or: () => pr,
      EnvelopeKind: () => sr,
      SL: () => Kr,
      PhysicsEngine: () => Cr,
      qt: () => br,
      ip: () => kr,
      fs: () => Sr,
      ns: () => Rr,
      LC: () => Nr,
      EC: () => yr,
      AC: () => qr,
      ES: () => Br,
      PS: () => ar,
      AS: () => er,
      default: () => cL,
      initSync: () => gL,
      IS: () => Zr,
      US: () => vr,
      SR: () => wr,
      TR: () => xr,
      AN: () => jr,
      IN: () => gr,
      mN: () => cr,
      GN: () => lr,
      QN: () => fr,
      VN: () => ur,
      zN: () => Hr,
      UN: () => Er,
      Ly: () => Yr,
      ty: () => Fr,
      py: () => ir
    });
    class pr {
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Dr.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        wL.MdnM(rr, 0)
      }
      sy() {
        const rr = wL.hbYP(this.__wbg_ptr);
        if (rr[2]) throw yL(rr[1]);
        return rr[0] >>> 0
      }
      Ky() {
        return wL.XOwo(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const rr = wL.R2vj();
        return this.__wbg_ptr = rr, Dr.register(this, this.__wbg_ptr, this), this
      }
      Cy() {
        return wL.OJFC(this.__wbg_ptr) >>> 0
      }
      ky(rr) {
        const Lr = wL.j0lL(this.__wbg_ptr, rr);
        if (Lr[2]) throw yL(Lr[1]);
        return Lr[0] >>> 0
      }
      Sy(rr) {
        const Lr = wL.PvTb(this.__wbg_ptr, rr);
        if (Lr[2]) throw yL(Lr[1]);
        return Lr[0] >>> 0
      }
    }
    Symbol.dispose && (pr.prototype[Symbol.dispose] = pr.prototype.free);
    const sr = Object.freeze({
      Js: 0,
      0: "Js",
      Error: 1,
      1: "Error",
      LeaveRoom: 2,
      2: "LeaveRoom",
      RoomState: 3,
      3: "RoomState",
      RoomStatePatch: 4,
      4: "RoomStatePatch",
      RoomDataNone: 5,
      5: "RoomDataNone",
      RoomDataBin: 6,
      6: "RoomDataBin",
      RoomDataBytes: 7,
      7: "RoomDataBytes",
      Ignored: 8,
      8: "Ignored",
      StringType: 16,
      16: "StringType"
    });
    class Kr {
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Tr.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        wL.HkAC(rr, 0)
      }
      yy(rr, Lr) {
        const tr = wL.dOkX(this.__wbg_ptr, rr, Lr);
        if (tr[2]) throw yL(tr[1]);
        return tr[0] >>> 0
      }
      qy(rr) {
        const Lr = wL.V4ri(this.__wbg_ptr, rr);
        if (Lr[2]) throw yL(Lr[1]);
        return Lr[0] >>> 0
      }
      ey() {
        wL.lJZP(this.__wbg_ptr)
      }
      static Zy() {
        return wL.B7jg() >>> 0
      }
      vy() {
        return wL.azGW(this.__wbg_ptr) >>> 0
      }
      wy() {
        const rr = wL.X39P(this.__wbg_ptr);
        return 0 === rr[0] ? void 0 : rr[1]
      }
      xy() {
        return wL.JGLb(this.__wbg_ptr) >>> 0
      }
      jy() {
        return wL.UcIy(this.__wbg_ptr) >>> 0
      }
      static Ny() {
        return wL.C74U() >>> 0
      }
      constructor() {
        const rr = wL.taDG();
        return this.__wbg_ptr = rr, Tr.register(this, this.__wbg_ptr, this), this
      }
      gy() {
        return wL.jvYF(this.__wbg_ptr) >>> 0
      }
      ly() {
        return wL.Opy6(this.__wbg_ptr) >>> 0
      }
      Hy() {
        return wL.lk09(this.__wbg_ptr) >>> 0
      }
      Ry(rr) {
        return wL.N1ng(this.__wbg_ptr, rr) >>> 0
      }
      reserve(rr, Lr) {
        const tr = wL.Ilm9(this.__wbg_ptr, rr, Lr);
        if (tr[1]) throw yL(tr[0])
      }
      Fy(rr, Lr) {
        const tr = kL(rr, wL.sDdy),
          pr = xL;
        wL.FvWr(this.__wbg_ptr, tr, pr, Lr)
      }
      text() {
        let rr, Lr;
        try {
          const tr = wL.LiIt(this.__wbg_ptr);
          return rr = tr[0], Lr = tr[1], Vr(tr[0], tr[1])
        } finally {
          wL.LFFp(rr, Lr, 1)
        }
      }
    }
    Symbol.dispose && (Kr.prototype[Symbol.dispose] = Kr.prototype.free);
    class Cr {
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Jr.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        wL.BKl4(rr, 0)
      }
      ny(rr, Lr) {
        Ir(Lr, pr);
        const tr = wL.tGZW(this.__wbg_ptr, rr, Lr.__wbg_ptr);
        if (tr[2]) throw yL(tr[1]);
        return tr[0] >>> 0
      }
      Dy() {
        const rr = wL.i2xD(this.__wbg_ptr);
        if (rr[1]) throw yL(rr[0])
      }
      Py(rr, Lr, tr, pr, sr, Kr, Cr, kr, Sr, Rr, Nr) {
        Ir(rr, br);
        const yr = wL.zqzH(this.__wbg_ptr, rr.__wbg_ptr, Lr, tr, pr, sr, Kr, Cr, kr, Sr, Rr, Nr);
        if (yr[2]) throw yL(yr[1]);
        return yr[0]
      }
      Oy() {
        const rr = wL.rdIz(this.__wbg_ptr);
        var Lr = Xr(rr[0], rr[1]).slice();
        return wL.LFFp(rr[0], 8 * rr[1], 8), Lr
      }
      Ay() {
        return wL.Ay6B(this.__wbg_ptr) >>> 0
      }
      Iy() {
        return wL.gYyY(this.__wbg_ptr) >>> 0
      }
      Xy() {
        return wL.kWEg(this.__wbg_ptr) >>> 0
      }
      constructor(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        const kr = wL.JRCu(rr, Lr, tr, pr, sr, Kr, Cr, br);
        if (kr[2]) throw yL(kr[1]);
        return this.__wbg_ptr = kr[0], Jr.register(this, this.__wbg_ptr, this), this
      }
      my(rr) {
        Ir(rr, pr);
        const Lr = wL.bXnc(this.__wbg_ptr, rr.__wbg_ptr);
        if (Lr[2]) throw yL(Lr[1]);
        return Lr[0] >>> 0
      }
      Gy(rr) {
        const Lr = wL.Aryb(this.__wbg_ptr, rr);
        if (Lr[1]) throw yL(Lr[0])
      }
      Qy() {
        return wL.OmJ7(this.__wbg_ptr) >>> 0
      }
      resume(rr, Lr) {
        Ir(rr, br), Ir(Lr, pr);
        const tr = wL.mEkK(this.__wbg_ptr, rr.__wbg_ptr, Lr.__wbg_ptr);
        if (tr[2]) throw yL(tr[1]);
        return tr[0] >>> 0
      }
      Lq(rr) {
        const Lr = wL.tmi1(this.__wbg_ptr, rr);
        if (Lr[1]) throw yL(Lr[0])
      }
      Kq(rr, Lr) {
        Ir(Lr, pr);
        const tr = wL.nSYS(this.__wbg_ptr, rr, Lr.__wbg_ptr);
        if (tr[1]) throw yL(tr[0])
      }
      kq(rr) {
        const Lr = RL(rr, wL.sDdy),
          tr = xL,
          pr = wL.OA9R(this.__wbg_ptr, Lr, tr);
        if (pr[1]) throw yL(pr[0])
      }
      Jy(rr, Lr, tr, pr, sr, Kr) {
        const Cr = wL.EIOn(this.__wbg_ptr, rr, Lr, tr, pr, sr, Kr);
        if (Cr[1]) throw yL(Cr[0])
      }
      Wy(rr, Lr, tr, pr) {
        const sr = kL(rr, wL.sDdy),
          Kr = xL,
          Cr = RL(Lr, wL.sDdy),
          br = xL,
          kr = RL(tr, wL.sDdy),
          Sr = xL,
          Rr = RL(pr, wL.sDdy),
          Nr = xL,
          yr = wL.tbHq(this.__wbg_ptr, sr, Kr, Cr, br, kr, Sr, Rr, Nr);
        if (yr[1]) throw yL(yr[0])
      }
      Rq(rr, Lr) {
        Ir(Lr, pr);
        const tr = wL.MZh1(this.__wbg_ptr, rr, Lr.__wbg_ptr);
        if (tr[1]) throw yL(tr[0])
      }
      hy(rr, Lr, tr) {
        const pr = wL.QgdF(this.__wbg_ptr, rr, Lr, tr);
        if (pr[1]) throw yL(pr[0])
      }
      yq(rr, Lr, tr, pr, sr, Kr, Cr, kr, Sr, Rr) {
        Ir(rr, br);
        return wL.Tt82(this.__wbg_ptr, rr.__wbg_ptr, Lr, tr, pr, sr, Kr, Cr, kr, Sr, Rr)
      }
    }
    Symbol.dispose && (Cr.prototype[Symbol.dispose] = Cr.prototype.free);
    class br {
      static __wrap(rr) {
        const Lr = Object.create(br.prototype);
        return Lr.__wbg_ptr = rr, Wr.register(Lr, Lr.__wbg_ptr, Lr), Lr
      }
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Wr.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        wL.lGxC(rr, 0)
      }
      Bq(rr) {
        const Lr = wL.REw3(this.__wbg_ptr, rr);
        if (Lr[2]) throw yL(Lr[1]);
        return Lr[0] >>> 0
      }
      aq(rr, Lr, tr) {
        return wL.pPEz(this.__wbg_ptr, rr, Lr, tr)
      }
      eq(rr, Lr, tr) {
        return wL.Q9tl(this.__wbg_ptr, rr, Lr, tr) >>> 0
      }
      Zq(rr, Lr, tr, pr) {
        return 0 !== wL.Dl8f(this.__wbg_ptr, rr, Lr, tr, pr)
      }
      vq() {
        wL.uxlK(this.__wbg_ptr)
      }
      wq(rr) {
        const Lr = wL.i4UR(this.__wbg_ptr, rr);
        if (Lr[3]) throw yL(Lr[2]);
        var tr = hr(Lr[0], Lr[1]).slice();
        return wL.LFFp(Lr[0], 1 * Lr[1], 1), tr
      }
      evict(rr, Lr) {
        return wL.PKC8(this.__wbg_ptr, rr, Lr) >>> 0
      }
      xq() {
        wL.uAN1(this.__wbg_ptr)
      }
      jq(rr, Lr, tr) {
        wL.xA3h(this.__wbg_ptr, rr, Lr, tr)
      }
      cq(rr) {
        const Lr = wL.cDr0(this.__wbg_ptr, rr);
        if (Lr[1]) throw yL(Lr[0])
      }
      lq() {
        return wL.B1Ec(this.__wbg_ptr) >>> 0
      }
      fq() {
        return wL.syZP(this.__wbg_ptr) >>> 0
      }
      uq(rr, Lr, tr) {
        wL.Pwij(this.__wbg_ptr, rr, Lr, tr)
      }
      Hq(rr, Lr, tr) {
        wL.x9Ji(this.__wbg_ptr, rr, Lr, tr)
      }
      Eq() {
        return wL.PqXP(this.__wbg_ptr) >>> 0
      }
      Yq() {
        return wL.nerr(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const rr = wL.jUoM();
        return this.__wbg_ptr = rr, Wr.register(this, this.__wbg_ptr, this), this
      }
      static Fq() {
        const rr = wL.l9ZP();
        return br.__wrap(rr)
      }
      iq() {
        return wL.N6fU(this.__wbg_ptr) >>> 0
      }
      nq() {
        return wL.PlhE(this.__wbg_ptr) >>> 0
      }
      Dq(rr, Lr, tr, pr) {
        const sr = wL.D3I6(this.__wbg_ptr, rr, Lr, tr, pr);
        if (sr[1]) throw yL(sr[0])
      }
      Tq() {
        return wL.Rf5d(this.__wbg_ptr) >>> 0
      }
      Jq() {
        return wL.HfDV(this.__wbg_ptr) >>> 0
      }
      Wq(rr, Lr, tr, pr) {
        wL.KzLE(this.__wbg_ptr, rr, Lr, tr, pr)
      }
      Pq(rr) {
        wL.TSqP(this.__wbg_ptr, rr)
      }
      Oq(rr) {
        const Lr = SL(rr, wL.sDdy),
          tr = xL;
        wL.rKjQ(this.__wbg_ptr, Lr, tr)
      }
      dq(rr, Lr, tr, pr, sr) {
        const Kr = SL(Lr, wL.sDdy),
          Cr = xL,
          br = kL(tr, wL.sDdy),
          kr = xL,
          Sr = RL(pr, wL.sDdy),
          Rr = xL,
          Nr = wL.vSyi(this.__wbg_ptr, rr, Kr, Cr, br, kr, Sr, Rr, sr);
        if (Nr[1]) throw yL(Nr[0])
      }
      Aq(rr, Lr, tr, pr) {
        const sr = SL(rr, wL.sDdy),
          Kr = xL,
          Cr = kL(Lr, wL.sDdy),
          br = xL,
          kr = RL(tr, wL.sDdy),
          Sr = xL,
          Rr = SL(pr, wL.sDdy),
          Nr = xL,
          yr = wL.DiLX(this.__wbg_ptr, sr, Kr, Cr, br, kr, Sr, Rr, Nr);
        if (yr[1]) throw yL(yr[0])
      }
      hq(rr) {
        const Lr = SL(rr, wL.sDdy),
          tr = xL,
          pr = wL.m3wy(this.__wbg_ptr, Lr, tr);
        if (pr[1]) throw yL(pr[0])
      }
      mq() {
        return wL.dMP8(this.__wbg_ptr) >>> 0
      }
      Gq(rr) {
        const Lr = wL.nObJ(this.__wbg_ptr, rr);
        if (Lr[2]) throw yL(Lr[1]);
        return Lr[0] >>> 0
      }
      steer() {
        return wL.mjrn(this.__wbg_ptr) >>> 0
      }
      Qq() {
        const rr = wL.gyyv(this.__wbg_ptr);
        var Lr = Xr(rr[0], rr[1]).slice();
        return wL.LFFp(rr[0], 8 * rr[1], 8), Lr
      }
      Vq() {
        return wL.sIKM(this.__wbg_ptr) >>> 0
      }
      zy() {
        const rr = wL.kALF(this.__wbg_ptr);
        var Lr, tr, pr = (Lr = rr[0], tr = rr[1], Lr >>>= 0, (null !== Qr && 0 !== Qr.byteLength || (Qr = new Int32Array(wL.memory.buffer)), Qr).subarray(Lr / 4, Lr / 4 + tr)).slice();
        return wL.LFFp(rr[0], 4 * rr[1], 4), pr
      }
    }
    Symbol.dispose && (br.prototype[Symbol.dispose] = br.prototype.free);
    class kr {
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Pr.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        wL.MMNN(rr, 0)
      }
      FN(rr) {
        const Lr = kL(rr, wL.sDdy),
          tr = xL,
          pr = wL.J2yy(this.__wbg_ptr, Lr, tr);
        if (pr[1]) throw yL(pr[0])
      }
      zq() {
        return wL.b4LL(this.__wbg_ptr) >>> 0
      }
      Uq() {
        return wL.TEfq(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const rr = wL.m6Ve();
        return this.__wbg_ptr = rr, Pr.register(this, this.__wbg_ptr, this), this
      }
      run(rr, Lr) {
        Ir(rr, br);
        const tr = wL.PuiX(this.__wbg_ptr, rr.__wbg_ptr, Lr);
        if (tr[2]) throw yL(tr[1]);
        return tr[0] >>> 0
      }
      rB(rr) {
        const Lr = kL(rr, wL.sDdy),
          tr = xL;
        wL.Xmk6(this.__wbg_ptr, Lr, tr)
      }
      LB(rr) {
        const Lr = kL(rr, wL.sDdy),
          tr = xL;
        wL.Fo3V(this.__wbg_ptr, Lr, tr)
      }
    }
    Symbol.dispose && (kr.prototype[Symbol.dispose] = kr.prototype.free);
    class Sr {
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, or.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        wL.lDvQ(rr, 0)
      }
      pB(rr, Lr) {
        const tr = SL(rr, wL.sDdy),
          pr = xL;
        return wL.a8BT(this.__wbg_ptr, tr, pr, Lr) >>> 0
      }
      sB(rr, Lr, tr) {
        Ir(rr, br);
        const pr = SL(tr, wL.sDdy),
          sr = xL,
          Kr = wL.SAs7(this.__wbg_ptr, rr.__wbg_ptr, Lr, pr, sr);
        if (Kr[2]) throw yL(Kr[1]);
        return Kr[0] >>> 0
      }
      tB(rr) {
        return wL.TWKK(this.__wbg_ptr, rr) >>> 0
      }
      constructor() {
        const rr = wL.KcyB();
        return this.__wbg_ptr = rr, or.register(this, this.__wbg_ptr, this), this
      }
      scan(rr, Lr) {
        Ir(rr, br);
        const tr = wL.UncW(this.__wbg_ptr, rr.__wbg_ptr, Lr);
        if (tr[2]) throw yL(tr[1]);
        return tr[0] >>> 0
      }
      kB(rr) {
        const Lr = SL(rr, wL.sDdy),
          tr = xL;
        wL.U5Uv(this.__wbg_ptr, Lr, tr)
      }
      bB() {
        return wL.KtMG(this.__wbg_ptr) >>> 0
      }
      CB() {
        return wL.vaJh(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Sr.prototype[Symbol.dispose] = Sr.prototype.free);
    class Rr {
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Or.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        wL.kUpn(rr, 0)
      }
      RB(rr) {
        const Lr = wL.QTuH(this.__wbg_ptr, rr);
        if (Lr[2]) throw yL(Lr[1]);
        return Lr[0] >>> 0
      }
      compute(rr, Lr, tr, pr) {
        var sr = CL(pr) ? 0 : NL(pr, wL.sDdy, wL.bC5O),
          Kr = xL;
        const Cr = wL.iAd0(this.__wbg_ptr, rr, CL(Lr) ? Number.MAX_SAFE_INTEGER : Lr | 0, tr, sr, Kr);
        if (Cr[2]) throw yL(Cr[1]);
        return Cr[0] >>> 0
      }
      yB(rr) {
        const Lr = NL(rr, wL.sDdy, wL.bC5O),
          tr = xL;
        wL.aRct(this.__wbg_ptr, Lr, tr)
      }
      qB() {
        return wL.a3sy(this.__wbg_ptr)
      }
      BB(rr) {
        return wL.bbAW(this.__wbg_ptr, rr) >>> 0
      }
      aB() {
        return wL.tx2c(this.__wbg_ptr) >>> 0
      }
      eB() {
        return wL.CVsZ(this.__wbg_ptr) >>> 0
      }
      ZB(rr, Lr) {
        const tr = wL.MVR2(this.__wbg_ptr, rr, Lr);
        if (tr[1]) throw yL(tr[0])
      }
      vB() {
        return wL.q614(this.__wbg_ptr) >>> 0
      }
      wB() {
        return wL.v3lz(this.__wbg_ptr) >>> 0
      }
      xB() {
        return wL.FTci(this.__wbg_ptr) >>> 0
      }
      NB(rr, Lr, tr) {
        const pr = kL(rr, wL.sDdy),
          sr = xL,
          Kr = kL(Lr, wL.sDdy),
          Cr = xL,
          br = wL.FUqT(this.__wbg_ptr, pr, sr, Kr, Cr, tr);
        if (br[1]) throw yL(br[0])
      }
      gB() {
        return wL.gWtX(this.__wbg_ptr) >>> 0
      }
      mesh(rr, Lr, tr, pr, sr) {
        const Kr = wL.sUAJ(this.__wbg_ptr, rr, Lr, tr, pr, sr);
        if (Kr[2]) throw yL(Kr[1]);
        return Kr[0] >>> 0
      }
      constructor(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr, xr) {
        const jr = bL(rr, wL.sDdy),
          gr = xL,
          cr = RL(Lr, wL.sDdy),
          lr = xL,
          fr = kL(tr, wL.sDdy),
          ur = xL,
          Hr = SL(pr, wL.sDdy),
          Er = xL,
          Yr = SL(sr, wL.sDdy),
          Fr = xL,
          ir = kL(Kr, wL.sDdy),
          nr = xL,
          Dr = kL(Cr, wL.sDdy),
          Tr = xL,
          Jr = RL(br, wL.sDdy),
          Wr = xL,
          Pr = RL(kr, wL.sDdy),
          or = xL,
          Ar = SL(Sr, wL.sDdy),
          dr = xL;
        var Ir = CL(Rr) ? 0 : bL(Rr, wL.sDdy),
          Xr = xL;
        const Mr = kL(Nr, wL.sDdy),
          hr = xL,
          mr = SL(yr, wL.sDdy),
          Gr = xL;
        var Qr = CL(qr) ? 0 : SL(qr, wL.sDdy),
          Vr = xL,
          zr = CL(Br) ? 0 : SL(Br, wL.sDdy),
          Ur = xL;
        const rL = RL(ar, wL.sDdy),
          LL = xL,
          tL = wL.HGog(jr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr, ir, nr, Dr, Tr, Jr, Wr, Pr, or, Ar, dr, Ir, Xr, Mr, hr, mr, Gr, Qr, Vr, zr, Ur, rL, LL, er, Zr, vr, wr, xr);
        if (tL[2]) throw yL(tL[1]);
        return this.__wbg_ptr = tL[0], Or.register(this, this.__wbg_ptr, this), this
      }
      jB(rr, Lr) {
        const tr = kL(rr, wL.sDdy),
          pr = xL,
          sr = wL.Dh9j(this.__wbg_ptr, tr, pr, Lr);
        if (sr[3]) throw yL(sr[2]);
        var Kr = hr(sr[0], sr[1]).slice();
        return wL.LFFp(sr[0], 1 * sr[1], 1), Kr
      }
      cB(rr) {
        wL.nUGk(this.__wbg_ptr, CL(rr) ? 16777215 : rr)
      }
      lB(rr) {
        return wL.pnn4(this.__wbg_ptr, rr) >>> 0
      }
      uB() {
        return wL.J4MJ(this.__wbg_ptr) >>> 0
      }
      fB() {
        const rr = wL.r6Bw(this.__wbg_ptr);
        if (rr[2]) throw yL(rr[1]);
        return 0 !== rr[0]
      }
      HB() {
        return wL.G8Ew(this.__wbg_ptr) >>> 0
      }
      EB() {
        return wL.mlhB(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Rr.prototype[Symbol.dispose] = Rr.prototype.free);
    class Nr {
      __destroy_into_raw() {
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ar.unregister(this), rr
      }
      free() {
        const rr = this.__destroy_into_raw();
        wL.IdMk(rr, 0)
      }
      compute(rr, Lr, tr, pr) {
        var sr = CL(pr) ? 0 : NL(pr, wL.sDdy, wL.bC5O),
          Kr = xL;
        const Cr = wL.f2ps(this.__wbg_ptr, rr, CL(Lr) ? Number.MAX_SAFE_INTEGER : Lr | 0, tr, sr, Kr);
        if (Cr[2]) throw yL(Cr[1]);
        return Cr[0] >>> 0
      }
      yB(rr) {
        const Lr = NL(rr, wL.sDdy, wL.bC5O),
          tr = xL;
        wL.VMHh(this.__wbg_ptr, Lr, tr)
      }
      wB() {
        return wL.CDc2(this.__wbg_ptr) >>> 0
      }
      xB() {
        return wL.A1ag(this.__wbg_ptr) >>> 0
      }
      YB(rr) {
        const Lr = wL.Ke3Y(this.__wbg_ptr, rr);
        if (Lr[2]) throw yL(Lr[1]);
        return Lr[0] >>> 0
      }
      constructor(rr, Lr, tr, pr, sr, Kr) {
        const Cr = bL(rr, wL.sDdy),
          br = xL,
          kr = RL(Lr, wL.sDdy),
          Sr = xL,
          Rr = kL(tr, wL.sDdy),
          Nr = xL,
          yr = SL(pr, wL.sDdy),
          qr = xL,
          Br = wL.MwKN(Cr, br, kr, Sr, Rr, Nr, yr, qr, sr, Kr);
        if (Br[2]) throw yL(Br[1]);
        return this.__wbg_ptr = Br[0], Ar.register(this, this.__wbg_ptr, this), this
      }
      uB() {
        return wL.ho3I(this.__wbg_ptr) >>> 0
      }
      fB() {
        const rr = wL.ojmj(this.__wbg_ptr);
        if (rr[2]) throw yL(rr[1]);
        return 0 !== rr[0]
      }
      HB() {
        return wL.QNeu(this.__wbg_ptr) >>> 0
      }
    }

    function yr() {
      const rr = wL.a4Wj();
      var Lr = Mr(rr[0], rr[1]).slice();
      return wL.LFFp(rr[0], 4 * rr[1], 4), Lr
    }

    function qr(rr, Lr) {
      let tr, pr;
      try {
        const sr = bL(rr, wL.sDdy),
          Kr = xL,
          Cr = NL(Lr, wL.sDdy, wL.bC5O),
          br = xL,
          kr = wL.lynG(sr, Kr, Cr, br);
        return tr = kr[0], pr = kr[1], Vr(kr[0], kr[1])
      } finally {
        wL.LFFp(tr, pr, 1)
      }
    }

    function Br() {
      const rr = wL.Syal();
      var Lr = Mr(rr[0], rr[1]).slice();
      return wL.LFFp(rr[0], 4 * rr[1], 4), Lr
    }

    function ar(rr) {
      return 0 !== wL.snDO(rr)
    }

    function er(rr, Lr) {
      const tr = NL(rr, wL.sDdy, wL.bC5O),
        pr = xL,
        sr = wL.wDLF(tr, pr, Lr);
      if (sr[1]) throw yL(sr[0])
    }

    function Zr() {
      wL.kbVJ()
    }

    function vr() {
      return wL.XNEF() >>> 0
    }

    function wr(rr) {
      return 0 !== wL.V7lw(rr)
    }

    function xr(rr) {
      return 0 !== wL.fovK(rr)
    }

    function jr(rr) {
      wL.M06z(rr)
    }

    function gr() {
      return wL.e1FY() >>> 0
    }

    function cr() {
      return wL.bSiN() >>> 0
    }

    function lr() {
      return 0 !== wL.LGJS()
    }

    function fr() {
      const rr = wL.AOKh();
      var Lr = Mr(rr[0], rr[1]).slice();
      return wL.LFFp(rr[0], 4 * rr[1], 4), Lr
    }

    function ur() {
      const rr = wL.dnLG();
      var Lr = Mr(rr[0], rr[1]).slice();
      return wL.LFFp(rr[0], 4 * rr[1], 4), Lr
    }

    function Hr() {
      const rr = wL.uIG3();
      var Lr = Mr(rr[0], rr[1]).slice();
      return wL.LFFp(rr[0], 4 * rr[1], 4), Lr
    }

    function Er() {
      return wL.kKQh() >>> 0
    }

    function Yr() {
      wL.v07x()
    }

    function Fr() {
      let rr, Lr;
      try {
        const tr = wL.CQuH();
        return rr = tr[0], Lr = tr[1], Vr(tr[0], tr[1])
      } finally {
        wL.LFFp(rr, Lr, 1)
      }
    }

    function ir(rr) {
      wL.EzQY(dr(rr))
    }

    function nr() {
      return {
        __proto__: null,
        Nw5S: {
          __proto__: null,
          aNK2: function(rr, Lr) {
            return dr(Error(Vr(rr, Lr)))
          },
          jNQ8: function(rr, Lr) {
            throw new Error(Vr(rr, Lr))
          },
          avCt: function(rr) {
            pL(rr).call()
          },
          BQqU: function(rr, Lr) {
            console.error(Vr(rr, Lr))
          },
          EL5V: function() {
            return performance.now()
          },
          hbGw: function(rr) {
            yL(rr)
          }
        }
      }
    }
    Symbol.dispose && (Nr.prototype[Symbol.dispose] = Nr.prototype.free);
    const Dr = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((rr => wL.MdnM(rr, 1))),
      Tr = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((rr => wL.HkAC(rr, 1))),
      Jr = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((rr => wL.BKl4(rr, 1))),
      Wr = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((rr => wL.lGxC(rr, 1))),
      Pr = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((rr => wL.MMNN(rr, 1))),
      or = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((rr => wL.lDvQ(rr, 1))),
      Or = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((rr => wL.kUpn(rr, 1))),
      Ar = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((rr => wL.IdMk(rr, 1)));

    function dr(rr) {
      KL === sL.length && sL.push(sL.length + 1);
      const Lr = KL;
      return KL = sL[Lr], sL[Lr] = rr, Lr
    }

    function Ir(rr, Lr) {
      if (!(rr instanceof Lr)) throw new Error(`expected instance of ${Lr.name}`)
    }

    function Xr(rr, Lr) {
      return rr >>>= 0, Gr().subarray(rr / 8, rr / 8 + Lr)
    }

    function Mr(rr, Lr) {
      return rr >>>= 0, rL().subarray(rr / 4, rr / 4 + Lr)
    }

    function hr(rr, Lr) {
      return rr >>>= 0, tL().subarray(rr / 1, rr / 1 + Lr)
    }
    let mr = null;

    function Gr() {
      return null !== mr && 0 !== mr.byteLength || (mr = new Float64Array(wL.memory.buffer)), mr
    }
    let Qr = null;

    function Vr(rr, Lr) {
      return function(rr, Lr) {
        aL += Lr, aL >= BL && (qL = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qL.decode(), aL = Lr);
        return qL.decode(tL().subarray(rr, rr + Lr))
      }(rr >>> 0, Lr)
    }
    let zr = null;
    let Ur = null;

    function rL() {
      return null !== Ur && 0 !== Ur.byteLength || (Ur = new Uint32Array(wL.memory.buffer)), Ur
    }
    let LL = null;

    function tL() {
      return null !== LL && 0 !== LL.byteLength || (LL = new Uint8Array(wL.memory.buffer)), LL
    }

    function pL(rr) {
      return sL[rr]
    }
    let sL = new Array(1024).fill(void 0);
    sL.push(void 0, null, !0, !1);
    let KL = sL.length;

    function CL(rr) {
      return void 0 === rr || null === rr
    }

    function bL(rr, Lr) {
      const tr = Lr(2 * rr.length, 2) >>> 0;
      return (null !== zr && 0 !== zr.byteLength || (zr = new Uint16Array(wL.memory.buffer)), zr).set(rr, tr / 2), xL = rr.length, tr
    }

    function kL(rr, Lr) {
      const tr = Lr(4 * rr.length, 4) >>> 0;
      return rL().set(rr, tr / 4), xL = rr.length, tr
    }

    function SL(rr, Lr) {
      const tr = Lr(1 * rr.length, 1) >>> 0;
      return tL().set(rr, tr / 1), xL = rr.length, tr
    }

    function RL(rr, Lr) {
      const tr = Lr(8 * rr.length, 8) >>> 0;
      return Gr().set(rr, tr / 8), xL = rr.length, tr
    }

    function NL(rr, Lr, tr) {
      if (void 0 === tr) {
        const tr = eL.encode(rr),
          pr = Lr(tr.length, 1) >>> 0;
        return tL().subarray(pr, pr + tr.length).set(tr), xL = tr.length, pr
      }
      let pr = rr.length,
        sr = Lr(pr, 1) >>> 0;
      const Kr = tL();
      let Cr = 0;
      for (; Cr < pr; Cr++) {
        const Lr = rr.charCodeAt(Cr);
        if (Lr > 127) break;
        Kr[sr + Cr] = Lr
      }
      if (Cr !== pr) {
        0 !== Cr && (rr = rr.slice(Cr)), sr = tr(sr, pr, pr = Cr + 3 * rr.length, 1) >>> 0;
        const Lr = tL().subarray(sr + Cr, sr + pr);
        Cr += eL.encodeInto(rr, Lr).written, sr = tr(sr, pr, Cr, 1) >>> 0
      }
      return xL = Cr, sr
    }

    function yL(rr) {
      const Lr = pL(rr);
      return function(rr) {
        rr < 1028 || (sL[rr] = KL, KL = rr)
      }(rr), Lr
    }
    let qL = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qL.decode();
    const BL = 2146435072;
    let aL = 0;
    const eL = new TextEncoder;
    "encodeInto" in eL || (eL.encodeInto = function(rr, Lr) {
      const tr = eL.encode(rr);
      return Lr.set(tr), {
        read: rr.length,
        written: tr.length
      }
    });
    let ZL, vL, wL, xL = 0;

    function jL(rr, Lr) {
      return vL = rr, wL = rr.exports, ZL = Lr, mr = null, Qr = null, zr = null, Ur = null, LL = null, wL.Ldd9(), wL
    }

    function gL(rr) {
      if (void 0 !== wL) return wL;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module: rr
      } = rr) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Lr = nr();
      rr instanceof WebAssembly.Module || (rr = new WebAssembly.Module(rr));
      return jL(new WebAssembly.Instance(rr, Lr), rr)
    }
    async function cL(rr) {
      if (void 0 !== wL) return wL;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module_or_path: rr
      } = rr) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Lr = nr();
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
      return jL(tr, pr)
    }
  },
  38086: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      i: () => br,
      l: () => kr
    });
    var pr = tr(38094),
      sr = tr(2622),
      Kr = tr(38103);
    const Cr = {
      name: sr.b,
      url: () => new tr.U(tr(38108)),
      init: pr.default,
      bindings: pr
    };

    function br() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr,
        Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cr,
        tr = arguments.length > 2 ? arguments[2] : void 0;
      return (0, Kr.m)(rr, Lr, tr)
    }

    function kr(rr) {
      return (0, sr.M)((() => rr), pr, Cr)
    }
  },
  38078: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return new Error(`${rr}: ${Lr instanceof Error?`${Lr.name}: ${Lr.message}`:String(Lr)}`, {
        cause: Lr
      })
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  38076: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      e: () => kr
    });
    var pr = tr(2627),
      sr = tr(7907),
      Kr = tr(38078);

    function Cr() {
      return new URL(new tr.U(tr(38082)).href, globalThis.location?.href).href
    }
    let br = null;

    function kr() {
      return br ??= (async () => (0, pr.A)(new URL(Cr()), (0, sr.b)("bloxd_wasm_textures")))().catch((rr => {
        throw (0, Kr.c)((0, pr.I)(rr), rr)
      })), br
    }
  },
  38057: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      e: () => Kr,
      i: () => kr,
      j: () => Cr,
      n: () => sr
    });
    const pr = /^alloc_failed (\d+) bytes$/;

    function sr(rr, Lr) {
      return Kr(rr, Lr) ? `trap=alloc_failed ${Lr} bytes` : `trap=${rr}`
    }

    function Kr(rr, Lr) {
      return "unreachable" === rr && Lr > 0
    }

    function Cr(rr, Lr, tr) {
      const pr = function(rr) {
        return rr instanceof WebAssembly.RuntimeError ? /unreachable/i.test(rr.message) ? "unreachable" : /out of bounds/i.test(rr.message) ? "out_of_bounds" : "runtime_error" : (rr instanceof RangeError || rr instanceof Error && "InternalError" === rr.name) && /call stack|recursion/i.test(rr.message) ? "stack_overflow" : "js_error"
      }(rr);
      if ("unreachable" !== pr) return {
        kind: pr,
        panic: null,
        refusedBytes: 0
      };
      const sr = Lr(),
        Kr = tr();
      return {
        kind: pr,
        panic: Kr > 0 ? null : sr,
        refusedBytes: Kr
      }
    }
    const br = 300;

    function kr(rr) {
      return rr.replace(/\s*\n\s*/g, " / ").slice(0, br)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);