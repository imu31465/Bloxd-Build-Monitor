export const id = 231;
export const ids = [230, 231];
export const modules = {
  36243: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      CAPPED_COUNTS_VISIT_CAP: () => fV,
      reportCappedWasmFailure: () => gV,
      reportUncappedWasmFailure: () => SV,
      reportWasmCrash: () => pV,
      reportWasmFailure: () => IV
    });
    var tV = PV(2114);

    function pV(VV) {
      (0, tV.reportClientError)("wasm_load", VV.message, VV.code)
    }
    const fV = tV.MAX_ERRORS_PER_VISIT - 4;

    function IV(VV, XV, PV, pV) {
      (0, tV.reportClientError)(VV, XV, PV, !1, tV.MAX_ERRORS_PER_VISIT, {
        context: pV
      })
    }

    function SV(VV, XV, PV, pV) {
      (0, tV.reportClientError)(VV, XV, PV, !1, 1 / 0, {
        context: pV
      })
    }

    function gV(VV, XV, PV, pV) {
      (0, tV.reportClientError)(VV, XV, PV, !1, fV, {
        context: pV
      })
    }
  },
  38698: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => lV,
      e: () => FV,
      h: () => KV,
      k: () => EV
    });
    var tV = PV(38717),
      pV = PV(2732),
      fV = PV(38735),
      IV = PV(2741),
      SV = PV(36243),
      gV = PV(2134),
      jV = PV(4568),
      ZV = PV(5052),
      cV = PV(5048),
      bV = PV(38707),
      kV = PV(2114),
      LV = PV(38710),
      TV = PV(38715),
      wV = PV(2727);
    let nV = !1;
    const eV = 40;
    var sV = PV(371),
      YV = PV(5377);
    const UV = "bloxdWasmFailureReported";

    function CV() {
      return "undefined" === typeof WebAssembly
    }

    function lV() {
      return (0, tV.d)()
    }

    function EV() {
      if (CV()) return "this browser has no WebAssembly";
      const VV = (0, pV.p)();
      return "compile" === VV || "instantiate" === VV ? `the core wasm didn't load here (${(0,pV.i)()})` : null
    }
    async function OV(VV) {
      return await (0, sV.q)(), await (0, fV.g)(fV.c, void 0, VV)
    }

    function FV() {
      CV() || (0, YV.d)((() => {
        OV()
      }))
    }

    function KV() {
      if (CV()) return async () => ((0, jV.h)("unsupported", 0), rV("unsupported", "This browser has no WebAssembly"), !1);
      const VV = {
        reloadFailedDownload: !0
      };
      return OV(VV), async () => {
        var XV;
        const PV = performance.now();
        await OV(VV);
        const tV = (performance.now() - PV) / 1e3;
        if ((0, pV.Q)()) return (0, jV.h)("ready", tV), nV || (nV = !0, (0, pV.V)((() => {
          if ("call" !== (0, pV.p)()) return;
          const VV = (0, pV.l)(),
            XV = (0, bV.h)(VV, pV.D, pV.ab),
            PV = (0, pV.u)().buffer.byteLength,
            tV = (0, bV.d)(XV.kind, XV.refusedBytes),
            fV = tV ? "alloc_failed" : XV.kind,
            IV = (0, LV.h)(PV),
            SV = tV ? `_r${Math.floor(Math.log2(XV.refusedBytes))}` : "",
            gV = (0, wV.d)();
          null === gV && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const jV = new Error((0, TV.b)(VV, PV, XV));
          if (VV instanceof Error && void 0 !== VV.stack) {
            const XV = VV.stack.split("\n"),
              PV = XV.length > eV ? [...XV.slice(0, eV / 2), ...XV.slice(-eV / 2)] : XV;
            jV.stack = PV.join("\n")
          }(0, kV.reportClientError)("wasm_load", jV, `wasm_call_${fV}_${null!==gV&&void 0!==gV?gV:"unnamed"}_m${IV}${SV}`)
        }))), (0, IV.H)(fV.c.url()) && (0, gV.c)((() => {
          (0, SV.reportCappedWasmFailure)("wasm_load", ZV.e.message, ZV.e.code)
        })), !0;
        const sV = cV.b[null !== (XV = (0, pV.p)()) && void 0 !== XV ? XV : "call"];
        return (0, jV.h)(sV, tV), rV(sV, (0, pV.i)()), !1
      }
    }

    function rV(VV, XV) {
      (0, cV.i)(UV, `Bloxd wasm ${VV}, so the game can't start: ${XV}`, XV, VV)
    }
  },
  38715: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      d: () => jV,
      g: () => IV,
      k: () => cV
    });
    var tV = PV(38707),
      pV = PV(11);
    const fV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function IV(VV) {
      if (VV instanceof WebAssembly.RuntimeError) return !0;
      const XV = VV instanceof Error ? VV.stack : void 0;
      return "string" === typeof XV && fV.test(XV)
    }

    function SV(VV, XV, PV) {
      var pV;
      const IV = VV instanceof Error ? VV.name : "thrown",
        SV = (VV instanceof Error && null !== (pV = VV.stack) && void 0 !== pV ? pV : "").split("\n").filter((VV => fV.test(VV))).slice(0, 8).map((VV => VV.trim())),
        gV = null === XV ? "wasm memory unknown" : `wasm memory ${Math.round(XV/2**20)} MB`,
        jV = null === PV.panic ? "" : `, panic: ${(0,tV.f)(PV.panic)}`,
        ZV = `${IV}: ${VV instanceof Error?VV.message:String(VV)}`;
      return `${(0,tV.j)(PV.kind,PV.refusedBytes)} ${ZV} (${gV})${jV}${SV.length>0?` | ${SV.join(" < ")}`:""}`
    }
    const gV = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function jV(VV) {
      var XV;
      let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(VV instanceof Error) || !gV.test(VV.message)) return {};
      if (!("detached" in PV)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, pV.E)(null === (XV = (0, pV.A)(PV, "detached")) || void 0 === XV ? void 0 : XV.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ZV = 500;

    function cV(VV) {
      let XV = "[object Object]";
      try {
        XV = String(VV)
      } catch {}
      if ("[object Object]" !== XV) return XV;
      try {
        var PV, tV;
        return null !== (PV = null === (tV = JSON.stringify(VV)) || void 0 === tV ? void 0 : tV.slice(0, ZV)) && void 0 !== PV ? PV : XV
      } catch {
        return XV
      }
    }
  },
  38755: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bloxd_wasm_bg.7156aaa18c4cac036743.wasm"
  },
  38729: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bloxd_wasm_textures_bg.ba9723aa4455c7c0b0c1.wasm"
  },
  38744: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      UV: () => tV,
      EnvelopeKind: () => pV,
      VP: () => fV,
      PhysicsEngine: () => IV,
      qt: () => SV,
      ip: () => gV,
      xf: () => jV,
      PS: () => ZV,
      IS: () => cV,
      US: () => bV,
      ES: () => kV,
      AS: () => LV,
      wg: () => TV,
      eg: () => wV,
      default: () => lX,
      initSync: () => CX,
      cc: () => nV,
      ec: () => eV,
      ac: () => sV,
      vc: () => YV,
      Dc: () => UV,
      Bc: () => CV,
      Qc: () => lV,
      oc: () => EV,
      hc: () => OV,
      qc: () => FV,
      Gc: () => KV,
      Jc: () => rV,
      Nc: () => WV,
      Rc: () => dV,
      Mc: () => aV
    });
    class tV {
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        sX.fA9T(VV, 0)
      }
      Ac() {
        const VV = sX.ASgs(this.__wbg_ptr);
        if (VV[2]) throw bX(VV[1]);
        return VV[0] >>> 0
      }
      yc() {
        return sX.tjNm(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const VV = sX.GjuN();
        return this.__wbg_ptr = VV, zV.register(this, this.__wbg_ptr, this), this
      }
      xc() {
        return sX.gABC(this.__wbg_ptr) >>> 0
      }
      Hc(VV) {
        const XV = sX.IQos(this.__wbg_ptr, VV);
        if (XV[2]) throw bX(XV[1]);
        return XV[0] >>> 0
      }
      mc(VV) {
        const XV = sX.Zce3(this.__wbg_ptr, VV);
        if (XV[2]) throw bX(XV[1]);
        return XV[0] >>> 0
      }
    }
    Symbol.dispose && (tV.prototype[Symbol.dispose] = tV.prototype.free);
    const pV = Object.freeze({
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
    class fV {
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, uV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        sX.jz0Q(VV, 0)
      }
      Pb(VV, XV) {
        const PV = sX.oKQa(this.__wbg_ptr, VV, XV);
        if (PV[2]) throw bX(PV[1]);
        return PV[0] >>> 0
      }
      tb(VV) {
        const XV = sX.w4NW(this.__wbg_ptr, VV);
        if (XV[2]) throw bX(XV[1]);
        return XV[0] >>> 0
      }
      pb() {
        sX.FcRM(this.__wbg_ptr)
      }
      static fb() {
        return sX.YTY6() >>> 0
      }
      Ib() {
        return sX.EfPG(this.__wbg_ptr) >>> 0
      }
      Sb() {
        const VV = sX.etXv(this.__wbg_ptr);
        return 0 === VV[0] ? void 0 : VV[1]
      }
      gb() {
        return sX.i6V8(this.__wbg_ptr) >>> 0
      }
      jb() {
        return sX.gFhG(this.__wbg_ptr) >>> 0
      }
      static Xb() {
        return sX.KqEl() >>> 0
      }
      constructor() {
        const VV = sX.h8gv();
        return this.__wbg_ptr = VV, uV.register(this, this.__wbg_ptr, this), this
      }
      Zb() {
        return sX.JCTv(this.__wbg_ptr) >>> 0
      }
      cb() {
        return sX.Z8ZJ(this.__wbg_ptr) >>> 0
      }
      bb() {
        return sX.SBGp(this.__wbg_ptr) >>> 0
      }
      Vb(VV) {
        return sX.nkf7(this.__wbg_ptr, VV) >>> 0
      }
      reserve(VV, XV) {
        const PV = sX.bsIc(this.__wbg_ptr, VV, XV);
        if (PV[1]) throw bX(PV[0])
      }
      Tb(VV, XV) {
        const PV = gX(VV, sX.PEYN),
          tV = YX;
        sX.JG3R(this.__wbg_ptr, PV, tV, XV)
      }
      text() {
        let VV, XV;
        try {
          const PV = sX.DdCj(this.__wbg_ptr);
          return VV = PV[0], XV = PV[1], xV(PV[0], PV[1])
        } finally {
          sX.XndZ(VV, XV, 1)
        }
      }
    }
    Symbol.dispose && (fV.prototype[Symbol.dispose] = fV.prototype.free);
    class IV {
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, vV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        sX.hbwL(VV, 0)
      }
      eb(VV, XV) {
        GV(XV, tV);
        const PV = sX.qgp0(this.__wbg_ptr, VV, XV.__wbg_ptr);
        if (PV[2]) throw bX(PV[1]);
        return PV[0] >>> 0
      }
      sb() {
        const VV = sX.I6B2(this.__wbg_ptr);
        if (VV[1]) throw bX(VV[0])
      }
      lb(VV, XV, PV, tV, pV, fV, IV, gV, jV, ZV, cV) {
        GV(VV, SV);
        const bV = sX.NRj9(this.__wbg_ptr, VV.__wbg_ptr, XV, PV, tV, pV, fV, IV, gV, jV, ZV, cV);
        if (bV[2]) throw bX(bV[1]);
        return bV[0]
      }
      Eb() {
        const VV = sX.sqAJ(this.__wbg_ptr);
        var XV = JV(VV[0], VV[1]).slice();
        return sX.XndZ(VV[0], 8 * VV[1], 8), XV
      }
      Ob() {
        return sX.Dkk7(this.__wbg_ptr) >>> 0
      }
      Fb() {
        return sX.jAXX(this.__wbg_ptr) >>> 0
      }
      Kb() {
        return sX.t86P(this.__wbg_ptr) >>> 0
      }
      constructor(VV, XV, PV, tV, pV, fV, IV, SV) {
        const gV = sX.Arme(VV, XV, PV, tV, pV, fV, IV, SV);
        if (gV[2]) throw bX(gV[1]);
        return this.__wbg_ptr = gV[0], vV.register(this, this.__wbg_ptr, this), this
      }
      ab(VV) {
        GV(VV, tV);
        const XV = sX.TvVB(this.__wbg_ptr, VV.__wbg_ptr);
        if (XV[2]) throw bX(XV[1]);
        return XV[0] >>> 0
      }
      ib(VV) {
        const XV = sX.uQ2u(this.__wbg_ptr, VV);
        if (XV[1]) throw bX(XV[0])
      }
      zb() {
        return sX.GflZ(this.__wbg_ptr) >>> 0
      }
      resume(VV, XV) {
        GV(VV, SV), GV(XV, tV);
        const PV = sX.zyuf(this.__wbg_ptr, VV.__wbg_ptr, XV.__wbg_ptr);
        if (PV[2]) throw bX(PV[1]);
        return PV[0] >>> 0
      }
      ob(VV) {
        const XV = sX.RlgB(this.__wbg_ptr, VV);
        if (XV[1]) throw bX(XV[0])
      }
      Gb(VV, XV) {
        GV(XV, tV);
        const PV = sX.yJ8W(this.__wbg_ptr, VV, XV.__wbg_ptr);
        if (PV[1]) throw bX(PV[0])
      }
      Rb(VV) {
        const XV = ZX(VV, sX.PEYN),
          PV = YX,
          tV = sX.DCRU(this.__wbg_ptr, XV, PV);
        if (tV[1]) throw bX(tV[0])
      }
      Ub(VV, XV, PV, tV, pV, fV) {
        const IV = sX.jSkR(this.__wbg_ptr, VV, XV, PV, tV, pV, fV);
        if (IV[1]) throw bX(IV[0])
      }
      Cb(VV, XV, PV, tV) {
        const pV = gX(VV, sX.PEYN),
          fV = YX,
          IV = ZX(XV, sX.PEYN),
          SV = YX,
          gV = ZX(PV, sX.PEYN),
          jV = YX,
          ZV = ZX(tV, sX.PEYN),
          cV = YX,
          bV = sX.nkJj(this.__wbg_ptr, pV, fV, IV, SV, gV, jV, ZV, cV);
        if (bV[1]) throw bX(bV[0])
      }
      Ab(VV, XV) {
        GV(XV, tV);
        const PV = sX.zuCs(this.__wbg_ptr, VV, XV.__wbg_ptr);
        if (PV[1]) throw bX(PV[0])
      }
      Wb(VV, XV, PV) {
        const tV = sX.I26S(this.__wbg_ptr, VV, XV, PV);
        if (tV[1]) throw bX(tV[0])
      }
      xb(VV, XV, PV, tV, pV, fV, IV, gV, jV, ZV) {
        GV(VV, SV);
        return sX.RMFk(this.__wbg_ptr, VV.__wbg_ptr, XV, PV, tV, pV, fV, IV, gV, jV, ZV)
      }
    }
    Symbol.dispose && (IV.prototype[Symbol.dispose] = IV.prototype.free);
    class SV {
      static __wrap(VV) {
        const XV = Object.create(SV.prototype);
        return XV.__wbg_ptr = VV, DV.register(XV, XV.__wbg_ptr, XV), XV
      }
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, DV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        sX.Tz3N(VV, 0)
      }
      Vk(VV) {
        const XV = sX.tsdO(this.__wbg_ptr, VV);
        if (XV[2]) throw bX(XV[1]);
        return XV[0] >>> 0
      }
      Xk(VV, XV, PV) {
        return sX.Klbk(this.__wbg_ptr, VV, XV, PV)
      }
      Pk(VV, XV, PV) {
        return sX.J0jt(this.__wbg_ptr, VV, XV, PV) >>> 0
      }
      tk(VV, XV, PV, tV) {
        return 0 !== sX.HwaT(this.__wbg_ptr, VV, XV, PV, tV)
      }
      fk() {
        sX.rSjC(this.__wbg_ptr)
      }
      Ik(VV) {
        const XV = sX.FlqA(this.__wbg_ptr, VV);
        if (XV[3]) throw bX(XV[2]);
        var PV = RV(XV[0], XV[1]).slice();
        return sX.XndZ(XV[0], 1 * XV[1], 1), PV
      }
      evict(VV, XV) {
        return sX.dkwX(this.__wbg_ptr, VV, XV) >>> 0
      }
      Sk() {
        sX.pYOR(this.__wbg_ptr)
      }
      gk(VV, XV, PV) {
        sX.ejJy(this.__wbg_ptr, VV, XV, PV)
      }
      jk(VV) {
        const XV = sX.sGgC(this.__wbg_ptr, VV);
        if (XV[1]) throw bX(XV[0])
      }
      Zk() {
        return sX.VDaA(this.__wbg_ptr) >>> 0
      }
      bk() {
        return sX.GAYj(this.__wbg_ptr) >>> 0
      }
      kk(VV, XV, PV) {
        sX.Z1Xw(this.__wbg_ptr, VV, XV, PV)
      }
      Lk(VV, XV, PV) {
        sX.qQv0(this.__wbg_ptr, VV, XV, PV)
      }
      Tk() {
        return sX.ABbS(this.__wbg_ptr) >>> 0
      }
      wk() {
        return sX.I2vM(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const VV = sX.B06D();
        return this.__wbg_ptr = VV, DV.register(this, this.__wbg_ptr, this), this
      }
      static nk() {
        const VV = sX.jaLt();
        return SV.__wrap(VV)
      }
      sk() {
        return sX.SrHv(this.__wbg_ptr) >>> 0
      }
      Yk() {
        return sX.xYJ1(this.__wbg_ptr) >>> 0
      }
      Uk(VV, XV, PV, tV) {
        const pV = sX.RVZ6(this.__wbg_ptr, VV, XV, PV, tV);
        if (pV[1]) throw bX(pV[0])
      }
      Ck() {
        return sX.vXbH(this.__wbg_ptr) >>> 0
      }
      lk() {
        return sX.jHu5(this.__wbg_ptr) >>> 0
      }
      Ek(VV, XV, PV, tV) {
        sX.UhHA(this.__wbg_ptr, VV, XV, PV, tV)
      }
      Ok(VV) {
        sX.TZn9(this.__wbg_ptr, VV)
      }
      Kk(VV) {
        const XV = jX(VV, sX.PEYN),
          PV = YX;
        sX.MjDa(this.__wbg_ptr, XV, PV)
      }
      Wk(VV, XV, PV, tV, pV) {
        const fV = jX(XV, sX.PEYN),
          IV = YX,
          SV = gX(PV, sX.PEYN),
          gV = YX,
          jV = ZX(tV, sX.PEYN),
          ZV = YX,
          cV = sX.SJPQ(this.__wbg_ptr, VV, fV, IV, SV, gV, jV, ZV, pV);
        if (cV[1]) throw bX(cV[0])
      }
      rk(VV, XV, PV, tV) {
        const pV = jX(VV, sX.PEYN),
          fV = YX,
          IV = gX(XV, sX.PEYN),
          SV = YX,
          gV = ZX(PV, sX.PEYN),
          jV = YX,
          ZV = jX(tV, sX.PEYN),
          cV = YX,
          bV = sX.mMB6(this.__wbg_ptr, pV, fV, IV, SV, gV, jV, ZV, cV);
        if (bV[1]) throw bX(bV[0])
      }
      uk(VV) {
        const XV = jX(VV, sX.PEYN),
          PV = YX,
          tV = sX.FfHw(this.__wbg_ptr, XV, PV);
        if (tV[1]) throw bX(tV[0])
      }
      vk() {
        return sX.Lacf(this.__wbg_ptr) >>> 0
      }
      Dk(VV) {
        const XV = sX.sRm0(this.__wbg_ptr, VV);
        if (XV[2]) throw bX(XV[1]);
        return XV[0] >>> 0
      }
      steer() {
        return sX.bMGQ(this.__wbg_ptr) >>> 0
      }
      Bk() {
        const VV = sX.kI9y(this.__wbg_ptr);
        var XV = JV(VV[0], VV[1]).slice();
        return sX.XndZ(VV[0], 8 * VV[1], 8), XV
      }
      Qk() {
        return sX.PhSS(this.__wbg_ptr) >>> 0
      }
      Db() {
        const VV = sX.s8Fa(this.__wbg_ptr);
        var XV, PV, tV = (XV = VV[0], PV = VV[1], XV >>>= 0, (null !== yV && 0 !== yV.byteLength || (yV = new Int32Array(sX.memory.buffer)), yV).subarray(XV / 4, XV / 4 + PV)).slice();
        return sX.XndZ(VV[0], 4 * VV[1], 4), tV
      }
    }
    Symbol.dispose && (SV.prototype[Symbol.dispose] = SV.prototype.free);
    class gV {
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, BV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        sX.nMAF(VV, 0)
      }
      sc(VV) {
        const XV = gX(VV, sX.PEYN),
          PV = YX,
          tV = sX.ogfH(this.__wbg_ptr, XV, PV);
        if (tV[1]) throw bX(tV[0])
      }
      hk() {
        return sX.RykN(this.__wbg_ptr) >>> 0
      }
      qk() {
        return sX.d7jj(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const VV = sX.bseP();
        return this.__wbg_ptr = VV, BV.register(this, this.__wbg_ptr, this), this
      }
      run(VV, XV) {
        GV(VV, SV);
        const PV = sX.G07b(this.__wbg_ptr, VV.__wbg_ptr, XV);
        if (PV[2]) throw bX(PV[1]);
        return PV[0] >>> 0
      }
      Gk(VV) {
        const XV = gX(VV, sX.PEYN),
          PV = YX;
        sX.cCaD(this.__wbg_ptr, XV, PV)
      }
      Jk(VV) {
        const XV = gX(VV, sX.PEYN),
          PV = YX;
        sX.Ee5x(this.__wbg_ptr, XV, PV)
      }
    }
    Symbol.dispose && (gV.prototype[Symbol.dispose] = gV.prototype.free);
    class jV {
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, QV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        sX.P5WN(VV, 0)
      }
      Rk(VV, XV) {
        const PV = jX(VV, sX.PEYN),
          tV = YX;
        return sX.EFDW(this.__wbg_ptr, PV, tV, XV) >>> 0
      }
      Mk(VV, XV, PV) {
        GV(VV, SV);
        const tV = jX(PV, sX.PEYN),
          pV = YX,
          fV = sX.my5B(this.__wbg_ptr, VV.__wbg_ptr, XV, tV, pV);
        if (fV[2]) throw bX(fV[1]);
        return fV[0] >>> 0
      }
      Nk(VV) {
        return sX.vmpE(this.__wbg_ptr, VV) >>> 0
      }
      constructor() {
        const VV = sX.ytQl();
        return this.__wbg_ptr = VV, QV.register(this, this.__wbg_ptr, this), this
      }
      scan(VV, XV) {
        GV(VV, SV);
        const PV = sX.TwoV(this.__wbg_ptr, VV.__wbg_ptr, XV);
        if (PV[2]) throw bX(PV[1]);
        return PV[0] >>> 0
      }
      xk(VV) {
        const XV = jX(VV, sX.PEYN),
          PV = YX;
        sX.cnRc(this.__wbg_ptr, XV, PV)
      }
      yk() {
        return sX.f1Q1(this.__wbg_ptr) >>> 0
      }
      Ak() {
        return sX.wYOq(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (jV.prototype[Symbol.dispose] = jV.prototype.free);
    class ZV {
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, oV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        sX.oyqn(VV, 0)
      }
      mk(VV) {
        const XV = sX.x3M8(this.__wbg_ptr, VV);
        if (XV[2]) throw bX(XV[1]);
        return XV[0] >>> 0
      }
      compute(VV, XV, PV, tV) {
        var pV = IX(tV) ? 0 : cX(tV, sX.PEYN, sX.Q9gB),
          fV = YX;
        const IV = sX.gHAh(this.__wbg_ptr, VV, IX(XV) ? Number.MAX_SAFE_INTEGER : XV | 0, PV, pV, fV);
        if (IV[2]) throw bX(IV[1]);
        return IV[0] >>> 0
      }
      XL(VV) {
        const XV = cX(VV, sX.PEYN, sX.Q9gB),
          PV = YX;
        sX.haP7(this.__wbg_ptr, XV, PV)
      }
      PL() {
        return sX.UuNF(this.__wbg_ptr)
      }
      tL(VV) {
        return sX.eS56(this.__wbg_ptr, VV) >>> 0
      }
      pL() {
        return sX.eKWC(this.__wbg_ptr) >>> 0
      }
      fL() {
        return sX.TIes(this.__wbg_ptr) >>> 0
      }
      IL(VV, XV) {
        const PV = sX.Bv97(this.__wbg_ptr, VV, XV);
        if (PV[1]) throw bX(PV[0])
      }
      SL() {
        return sX.cu55(this.__wbg_ptr) >>> 0
      }
      gL() {
        return sX.WPcS(this.__wbg_ptr) >>> 0
      }
      jL() {
        return sX.hSD7(this.__wbg_ptr) >>> 0
      }
      VL(VV, XV, PV) {
        const tV = gX(VV, sX.PEYN),
          pV = YX,
          fV = gX(XV, sX.PEYN),
          IV = YX,
          SV = sX.fSfz(this.__wbg_ptr, tV, pV, fV, IV, PV);
        if (SV[1]) throw bX(SV[0])
      }
      cL() {
        return sX.BFqn(this.__wbg_ptr) >>> 0
      }
      mesh(VV, XV, PV, tV, pV) {
        const fV = sX.oxuW(this.__wbg_ptr, VV, XV, PV, tV, pV);
        if (fV[2]) throw bX(fV[1]);
        return fV[0] >>> 0
      }
      constructor(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV) {
        const UV = SX(VV, sX.PEYN),
          CV = YX,
          lV = ZX(XV, sX.PEYN),
          EV = YX,
          OV = gX(PV, sX.PEYN),
          FV = YX,
          KV = jX(tV, sX.PEYN),
          rV = YX,
          WV = jX(pV, sX.PEYN),
          dV = YX,
          aV = gX(fV, sX.PEYN),
          iV = YX,
          zV = gX(IV, sX.PEYN),
          uV = YX,
          vV = ZX(SV, sX.PEYN),
          DV = YX,
          BV = ZX(gV, sX.PEYN),
          QV = YX,
          hV = jX(jV, sX.PEYN),
          qV = YX;
        var GV = IX(ZV) ? 0 : SX(ZV, sX.PEYN),
          JV = YX;
        const NV = gX(cV, sX.PEYN),
          RV = YX,
          MV = jX(bV, sX.PEYN),
          AV = YX;
        var yV = IX(kV) ? 0 : jX(kV, sX.PEYN),
          xV = YX,
          HV = IX(LV) ? 0 : jX(LV, sX.PEYN),
          mV = YX;
        const VX = ZX(TV, sX.PEYN),
          XX = YX,
          PX = sX.pt15(UV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV, iV, zV, uV, vV, DV, BV, QV, hV, qV, GV, JV, NV, RV, MV, AV, yV, xV, HV, mV, VX, XX, wV, nV, eV, sV, YV);
        if (PX[2]) throw bX(PX[1]);
        return this.__wbg_ptr = PX[0], oV.register(this, this.__wbg_ptr, this), this
      }
      ZL(VV, XV) {
        const PV = gX(VV, sX.PEYN),
          tV = YX,
          pV = sX.MeXq(this.__wbg_ptr, PV, tV, XV);
        if (pV[3]) throw bX(pV[2]);
        var fV = RV(pV[0], pV[1]).slice();
        return sX.XndZ(pV[0], 1 * pV[1], 1), fV
      }
      bL(VV) {
        sX.rzgX(this.__wbg_ptr, IX(VV) ? 16777215 : VV)
      }
      kL(VV) {
        return sX.nuWH(this.__wbg_ptr, VV) >>> 0
      }
      TL() {
        return sX.RxNu(this.__wbg_ptr) >>> 0
      }
      LL() {
        const VV = sX.ys39(this.__wbg_ptr);
        if (VV[2]) throw bX(VV[1]);
        return 0 !== VV[0]
      }
      wL() {
        return sX.J9Z6(this.__wbg_ptr) >>> 0
      }
      nL() {
        return sX.Ve0W(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (ZV.prototype[Symbol.dispose] = ZV.prototype.free);
    class cV {
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, hV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        sX.WXuN(VV, 0)
      }
      compute(VV, XV, PV, tV) {
        var pV = IX(tV) ? 0 : cX(tV, sX.PEYN, sX.Q9gB),
          fV = YX;
        const IV = sX.e4P5(this.__wbg_ptr, VV, IX(XV) ? Number.MAX_SAFE_INTEGER : XV | 0, PV, pV, fV);
        if (IV[2]) throw bX(IV[1]);
        return IV[0] >>> 0
      }
      XL(VV) {
        const XV = cX(VV, sX.PEYN, sX.Q9gB),
          PV = YX;
        sX.x5dk(this.__wbg_ptr, XV, PV)
      }
      gL() {
        return sX.DPY9(this.__wbg_ptr) >>> 0
      }
      jL() {
        return sX.kGry(this.__wbg_ptr) >>> 0
      }
      eL(VV) {
        const XV = sX.C48E(this.__wbg_ptr, VV);
        if (XV[2]) throw bX(XV[1]);
        return XV[0] >>> 0
      }
      constructor(VV, XV, PV, tV, pV, fV) {
        const IV = SX(VV, sX.PEYN),
          SV = YX,
          gV = ZX(XV, sX.PEYN),
          jV = YX,
          ZV = gX(PV, sX.PEYN),
          cV = YX,
          bV = jX(tV, sX.PEYN),
          kV = YX,
          LV = sX.Tt03(IV, SV, gV, jV, ZV, cV, bV, kV, pV, fV);
        if (LV[2]) throw bX(LV[1]);
        return this.__wbg_ptr = LV[0], hV.register(this, this.__wbg_ptr, this), this
      }
      TL() {
        return sX.o1RH(this.__wbg_ptr) >>> 0
      }
      LL() {
        const VV = sX.VLnz(this.__wbg_ptr);
        if (VV[2]) throw bX(VV[1]);
        return 0 !== VV[0]
      }
      wL() {
        return sX.tofd(this.__wbg_ptr) >>> 0
      }
    }

    function bV() {
      const VV = sX.RlpY();
      var XV = NV(VV[0], VV[1]).slice();
      return sX.XndZ(VV[0], 4 * VV[1], 4), XV
    }

    function kV(VV, XV) {
      let PV, tV;
      try {
        const pV = SX(VV, sX.PEYN),
          fV = YX,
          IV = cX(XV, sX.PEYN, sX.Q9gB),
          SV = YX,
          gV = sX.sBpO(pV, fV, IV, SV);
        return PV = gV[0], tV = gV[1], xV(gV[0], gV[1])
      } finally {
        sX.XndZ(PV, tV, 1)
      }
    }

    function LV() {
      const VV = sX.CLXr();
      var XV = NV(VV[0], VV[1]).slice();
      return sX.XndZ(VV[0], 4 * VV[1], 4), XV
    }

    function TV(VV) {
      return 0 !== sX.KJdY(VV)
    }

    function wV(VV, XV) {
      const PV = cX(VV, sX.PEYN, sX.Q9gB),
        tV = YX,
        pV = sX.Jar1(PV, tV, XV);
      if (pV[1]) throw bX(pV[0])
    }

    function nV() {
      sX.VN1F()
    }

    function eV() {
      return sX.tKi6() >>> 0
    }

    function sV(VV) {
      return 0 !== sX.VG4I(VV)
    }

    function YV(VV) {
      return 0 !== sX.g9cp(VV)
    }

    function UV(VV) {
      sX.M5fY(VV)
    }

    function CV() {
      return sX.J4Bc() >>> 0
    }

    function lV() {
      return sX.xWZk() >>> 0
    }

    function EV() {
      return 0 !== sX.G9TS()
    }

    function OV() {
      const VV = sX.jZaJ();
      var XV = NV(VV[0], VV[1]).slice();
      return sX.XndZ(VV[0], 4 * VV[1], 4), XV
    }

    function FV() {
      const VV = sX.BYYd();
      var XV = NV(VV[0], VV[1]).slice();
      return sX.XndZ(VV[0], 4 * VV[1], 4), XV
    }

    function KV() {
      const VV = sX.ruBf();
      var XV = NV(VV[0], VV[1]).slice();
      return sX.XndZ(VV[0], 4 * VV[1], 4), XV
    }

    function rV() {
      return sX.ebEq() >>> 0
    }

    function WV() {
      sX.iQ5K()
    }

    function dV() {
      let VV, XV;
      try {
        const PV = sX.Awvy();
        return VV = PV[0], XV = PV[1], xV(PV[0], PV[1])
      } finally {
        sX.XndZ(VV, XV, 1)
      }
    }

    function aV(VV) {
      sX.Lz5p(qV(VV))
    }

    function iV() {
      return {
        __proto__: null,
        qKHq: {
          __proto__: null,
          RlpH: function(VV, XV) {
            return qV(Error(xV(VV, XV)))
          },
          u0Da: function(VV, XV) {
            throw new Error(xV(VV, XV))
          },
          LGI4: function(VV) {
            tX(VV).call()
          },
          SDFL: function(VV, XV) {
            console.error(xV(VV, XV))
          },
          qTqf: function() {
            return performance.now()
          },
          Q0D2: function(VV) {
            bX(VV)
          }
        }
      }
    }
    Symbol.dispose && (cV.prototype[Symbol.dispose] = cV.prototype.free);
    const zV = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((VV => sX.fA9T(VV, 1))),
      uV = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((VV => sX.jz0Q(VV, 1))),
      vV = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((VV => sX.hbwL(VV, 1))),
      DV = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((VV => sX.Tz3N(VV, 1))),
      BV = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((VV => sX.nMAF(VV, 1))),
      QV = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((VV => sX.P5WN(VV, 1))),
      oV = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((VV => sX.oyqn(VV, 1))),
      hV = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((VV => sX.WXuN(VV, 1)));

    function qV(VV) {
      fX === pX.length && pX.push(pX.length + 1);
      const XV = fX;
      return fX = pX[XV], pX[XV] = VV, XV
    }

    function GV(VV, XV) {
      if (!(VV instanceof XV)) throw new Error(`expected instance of ${XV.name}`)
    }

    function JV(VV, XV) {
      return VV >>>= 0, AV().subarray(VV / 8, VV / 8 + XV)
    }

    function NV(VV, XV) {
      return VV >>>= 0, VX().subarray(VV / 4, VV / 4 + XV)
    }

    function RV(VV, XV) {
      return VV >>>= 0, PX().subarray(VV / 1, VV / 1 + XV)
    }
    let MV = null;

    function AV() {
      return null !== MV && 0 !== MV.byteLength || (MV = new Float64Array(sX.memory.buffer)), MV
    }
    let yV = null;

    function xV(VV, XV) {
      return function(VV, XV) {
        TX += XV, TX >= LX && (kX = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), kX.decode(), TX = XV);
        return kX.decode(PX().subarray(VV, VV + XV))
      }(VV >>> 0, XV)
    }
    let HV = null;
    let mV = null;

    function VX() {
      return null !== mV && 0 !== mV.byteLength || (mV = new Uint32Array(sX.memory.buffer)), mV
    }
    let XX = null;

    function PX() {
      return null !== XX && 0 !== XX.byteLength || (XX = new Uint8Array(sX.memory.buffer)), XX
    }

    function tX(VV) {
      return pX[VV]
    }
    let pX = new Array(1024).fill(void 0);
    pX.push(void 0, null, !0, !1);
    let fX = pX.length;

    function IX(VV) {
      return void 0 === VV || null === VV
    }

    function SX(VV, XV) {
      const PV = XV(2 * VV.length, 2) >>> 0;
      return (null !== HV && 0 !== HV.byteLength || (HV = new Uint16Array(sX.memory.buffer)), HV).set(VV, PV / 2), YX = VV.length, PV
    }

    function gX(VV, XV) {
      const PV = XV(4 * VV.length, 4) >>> 0;
      return VX().set(VV, PV / 4), YX = VV.length, PV
    }

    function jX(VV, XV) {
      const PV = XV(1 * VV.length, 1) >>> 0;
      return PX().set(VV, PV / 1), YX = VV.length, PV
    }

    function ZX(VV, XV) {
      const PV = XV(8 * VV.length, 8) >>> 0;
      return AV().set(VV, PV / 8), YX = VV.length, PV
    }

    function cX(VV, XV, PV) {
      if (void 0 === PV) {
        const PV = wX.encode(VV),
          tV = XV(PV.length, 1) >>> 0;
        return PX().subarray(tV, tV + PV.length).set(PV), YX = PV.length, tV
      }
      let tV = VV.length,
        pV = XV(tV, 1) >>> 0;
      const fV = PX();
      let IV = 0;
      for (; IV < tV; IV++) {
        const XV = VV.charCodeAt(IV);
        if (XV > 127) break;
        fV[pV + IV] = XV
      }
      if (IV !== tV) {
        0 !== IV && (VV = VV.slice(IV)), pV = PV(pV, tV, tV = IV + 3 * VV.length, 1) >>> 0;
        const XV = PX().subarray(pV + IV, pV + tV);
        IV += wX.encodeInto(VV, XV).written, pV = PV(pV, tV, IV, 1) >>> 0
      }
      return YX = IV, pV
    }

    function bX(VV) {
      const XV = tX(VV);
      return function(VV) {
        VV < 1028 || (pX[VV] = fX, fX = VV)
      }(VV), XV
    }
    let kX = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    kX.decode();
    const LX = 2146435072;
    let TX = 0;
    const wX = new TextEncoder;
    "encodeInto" in wX || (wX.encodeInto = function(VV, XV) {
      const PV = wX.encode(VV);
      return XV.set(PV), {
        read: VV.length,
        written: PV.length
      }
    });
    let nX, eX, sX, YX = 0;

    function UX(VV, XV) {
      return eX = VV, sX = VV.exports, nX = XV, MV = null, yV = null, HV = null, mV = null, XX = null, sX.YZZ7(), sX
    }

    function CX(VV) {
      if (void 0 !== sX) return sX;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module: VV
      } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const XV = iV();
      VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
      return UX(new WebAssembly.Instance(VV, XV), VV)
    }
    async function lX(VV) {
      if (void 0 !== sX) return sX;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module_or_path: VV
      } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const XV = iV();
      ("string" === typeof VV || "function" === typeof Request && VV instanceof Request || "function" === typeof URL && VV instanceof URL) && (VV = fetch(VV));
      const {
        instance: PV,
        module: tV
      } = await async function(VV, XV) {
        if ("function" === typeof Response && VV instanceof Response) {
          if (!VV.ok) throw new Error(`failed to fetch Wasm: ${VV.status} ${VV.statusText} fetching '${VV.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(VV, XV)
          } catch (PV) {
            if (! function(VV) {
                switch (VV) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(VV.type) || "application/wasm" === VV.headers.get("Content-Type")) throw PV;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", PV)
          }
          const tV = await VV.arrayBuffer();
          return await WebAssembly.instantiate(tV, XV)
        } {
          const PV = await WebAssembly.instantiate(VV, XV);
          return PV instanceof WebAssembly.Instance ? {
            instance: PV,
            module: VV
          } : PV
        }
      }(await VV, XV);
      return UX(PV, tV)
    }
  },
  38735: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      g: () => SV,
      k: () => gV
    });
    var tV = PV(38744),
      pV = PV(2732),
      fV = PV(38746);
    const IV = {
      name: pV.d,
      url: () => new PV.U(PV(38755)),
      init: tV.default,
      bindings: tV
    };

    function SV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV,
        XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IV,
        PV = arguments.length > 2 ? arguments[2] : void 0;
      return (0, fV.k)(VV, XV, PV)
    }

    function gV(VV) {
      return (0, pV.K)((() => VV), tV, IV)
    }
  },
  38725: (VV, XV, PV) => {
    function tV(VV, XV) {
      return new Error(`${VV}: ${XV instanceof Error?`${XV.name}: ${XV.message}`:String(XV)}`, {
        cause: XV
      })
    }
    PV.d(XV, {
      e: () => tV
    })
  },
  38717: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      d: () => gV
    });
    var tV = PV(2741),
      pV = PV(8108),
      fV = PV(38725);

    function IV() {
      return new URL(new PV.U(PV(38729)).href, globalThis.location?.href).href
    }
    let SV = null;

    function gV() {
      return SV ??= (async () => (0, tV.y)(new URL(IV()), (0, pV.c)("bloxd_wasm_textures")))().catch((VV => {
        throw (0, fV.e)((0, tV.D)(VV), VV)
      })), SV
    }
  },
  38707: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV,
      d: () => fV,
      f: () => gV,
      h: () => IV,
      j: () => pV
    });
    const tV = /^alloc_failed (\d+) bytes$/;

    function pV(VV, XV) {
      return fV(VV, XV) ? `trap=alloc_failed ${XV} bytes` : `trap=${VV}`
    }

    function fV(VV, XV) {
      return "unreachable" === VV && XV > 0
    }

    function IV(VV, XV, PV) {
      const tV = function(VV) {
        return VV instanceof WebAssembly.RuntimeError ? /unreachable/i.test(VV.message) ? "unreachable" : /out of bounds/i.test(VV.message) ? "out_of_bounds" : "runtime_error" : (VV instanceof RangeError || VV instanceof Error && "InternalError" === VV.name) && /call stack|recursion/i.test(VV.message) ? "stack_overflow" : "js_error"
      }(VV);
      if ("unreachable" !== tV) return {
        kind: tV,
        panic: null,
        refusedBytes: 0
      };
      const pV = XV(),
        fV = PV();
      return {
        kind: tV,
        panic: fV > 0 ? null : pV,
        refusedBytes: fV
      }
    }
    const SV = 300;

    function gV(VV) {
      return VV.replace(/\s*\n\s*/g, " / ").slice(0, SV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);