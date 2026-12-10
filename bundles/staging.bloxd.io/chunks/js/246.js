export const id = 246;
export const ids = [245, 246];
export const modules = {
  37098: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      CAPPED_COUNTS_VISIT_CAP: () => cs,
      reportCappedWasmFailure: () => bs,
      reportUncappedWasmFailure: () => Ks,
      reportWasmCrash: () => ns,
      reportWasmFailure: () => Es
    });
    var us = Gs(2132);

    function ns(ss) {
      (0, us.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const cs = us.MAX_ERRORS_PER_VISIT - 4;

    function Es(ss, ws, Gs, ns) {
      (0, us.reportClientError)(ss, ws, Gs, !1, us.MAX_ERRORS_PER_VISIT, {
        context: ns
      })
    }

    function Ks(ss, ws, Gs, ns) {
      (0, us.reportClientError)(ss, ws, Gs, !1, 1 / 0, {
        context: ns
      })
    }

    function bs(ss, ws, Gs, ns) {
      (0, us.reportClientError)(ss, ws, Gs, !1, cs, {
        context: ns
      })
    }
  },
  39480: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ds,
      i: () => zs,
      m: () => Os,
      o: () => ys
    });
    var us = Gs(39510),
      ns = Gs(3018),
      cs = Gs(39538),
      Es = Gs(3021),
      Ks = Gs(37098),
      bs = Gs(2153),
      os = Gs(5323),
      Zs = Gs(5575),
      Us = Gs(5566),
      Ps = Gs(39489),
      xs = Gs(2132),
      qs = Gs(39497),
      ks = Gs(39503),
      Qs = Gs(3015);
    let Ms = !1;
    const ls = 40;
    var Cs = Gs(943),
      ms = Gs(5891);
    const gs = "bloxdWasmFailureReported";

    function rs() {
      return "undefined" === typeof WebAssembly
    }

    function Ds() {
      return (0, us.c)()
    }

    function ys() {
      if (rs()) return "this browser has no WebAssembly";
      const ss = (0, ns.m)();
      return "compile" === ss || "instantiate" === ss ? `the core wasm didn't load here (${(0,ns.h)()})` : null
    }
    async function Fs(ss) {
      return await (0, Cs.o)(), await (0, cs.i)(cs.e, void 0, ss)
    }

    function zs() {
      rs() || (0, ms.d)((() => {
        Fs()
      }))
    }

    function Os() {
      if (rs()) return async () => ((0, os.h)("unsupported", 0), Is("unsupported", "This browser has no WebAssembly"), !1);
      const ss = {
        reloadFailedDownload: !0
      };
      return Fs(ss), async () => {
        var ws;
        const Gs = performance.now();
        await Fs(ss);
        const us = (performance.now() - Gs) / 1e3;
        if ((0, ns.M)()) return (0, os.h)("ready", us), Ms || (Ms = !0, (0, ns.O)((() => {
          if ("call" !== (0, ns.m)()) return;
          const ss = (0, ns.l)(),
            ws = (0, Ps.m)(ss, ns.A, ns.W),
            Gs = (0, ns.r)().buffer.byteLength,
            us = (0, Ps.f)(ws.kind, ws.refusedBytes),
            cs = us ? "alloc_failed" : ws.kind,
            Es = (0, qs.g)(Gs),
            Ks = us ? `_r${Math.floor(Math.log2(ws.refusedBytes))}` : "",
            bs = (0, Qs.b)();
          null === bs && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const os = new Error((0, ks.d)(ss, Gs, ws));
          if (ss instanceof Error && void 0 !== ss.stack) {
            const ws = ss.stack.split("\n"),
              Gs = ws.length > ls ? [...ws.slice(0, ls / 2), ...ws.slice(-ls / 2)] : ws;
            os.stack = Gs.join("\n")
          }(0, xs.reportClientError)("wasm_load", os, `wasm_call_${cs}_${null!==bs&&void 0!==bs?bs:"unnamed"}_m${Es}${Ks}`)
        }))), (0, Es.N)(cs.e.url()) && (0, bs.b)((() => {
          (0, Ks.reportCappedWasmFailure)("wasm_load", Zs.b.message, Zs.b.code)
        })), !0;
        const Cs = Us.b[null !== (ws = (0, ns.m)()) && void 0 !== ws ? ws : "call"];
        return (0, os.h)(Cs, us), Is(Cs, (0, ns.h)()), !1
      }
    }

    function Is(ss, ws) {
      (0, Us.f)(gs, `Bloxd wasm ${ss}, so the game can't start: ${ws}`, ws, ss)
    }
  },
  39503: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      f: () => os,
      h: () => Es,
      k: () => Us
    });
    var us = Gs(39489),
      ns = Gs(10);
    const cs = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Es(ss) {
      if (ss instanceof WebAssembly.RuntimeError) return !0;
      const ws = ss instanceof Error ? ss.stack : void 0;
      return "string" === typeof ws && cs.test(ws)
    }

    function Ks(ss, ws, Gs) {
      var ns;
      const Es = ss instanceof Error ? ss.name : "thrown",
        Ks = (ss instanceof Error && null !== (ns = ss.stack) && void 0 !== ns ? ns : "").split("\n").filter((ss => cs.test(ss))).slice(0, 8).map((ss => ss.trim())),
        bs = null === ws ? "wasm memory unknown" : `wasm memory ${Math.round(ws/2**20)} MB`,
        os = null === Gs.panic ? "" : `, panic: ${(0,us.j)(Gs.panic)}`,
        Zs = `${Es}: ${ss instanceof Error?ss.message:String(ss)}`;
      return `${(0,us.n)(Gs.kind,Gs.refusedBytes)} ${Zs} (${bs})${os}${Ks.length>0?` | ${Ks.join(" < ")}`:""}`
    }
    const bs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function os(ss) {
      var ws;
      let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ss instanceof Error) || !bs.test(ss.message)) return {};
      if (!("detached" in Gs)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, ns.R)(null === (ws = (0, ns.L)(Gs, "detached")) || void 0 === ws ? void 0 : ws.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Zs = 500;

    function Us(ss) {
      let ws = "[object Object]";
      try {
        ws = String(ss)
      } catch {}
      if ("[object Object]" !== ws) return ws;
      try {
        var Gs, us;
        return null !== (Gs = null === (us = JSON.stringify(ss)) || void 0 === us ? void 0 : us.slice(0, Zs)) && void 0 !== Gs ? Gs : ws
      } catch {
        return ws
      }
    }
  },
  39571: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bloxd_wasm_bg.5ddcb1db782658b6da39.wasm"
  },
  39533: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bloxd_wasm_textures_bg.d99ab6fb43a4de6a1b63.wasm"
  },
  39545: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      ns: () => us,
      EnvelopeKind: () => ns,
      fs: () => cs,
      PhysicsEngine: () => Es,
      sw: () => Ks,
      EG: () => bs,
      BG: () => os,
      Nu: () => Zs,
      en: () => Us,
      cc: () => Ps,
      ec: () => xs,
      ac: () => qs,
      BE: () => ks,
      HE: () => Qs,
      default: () => yw,
      initSync: () => Dw,
      Do: () => Ms,
      Lo: () => ls,
      Ao: () => Cs,
      sZ: () => ms,
      wZ: () => gs,
      GZ: () => rs,
      uZ: () => Ds,
      cZ: () => ys,
      EZ: () => Fs,
      JZ: () => zs,
      KZ: () => Os,
      jZ: () => Is,
      bZ: () => es,
      oZ: () => Bs,
      ZZ: () => Hs
    });
    class us {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, hs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        mw.mQFf(ss, 0)
      }
      UZ() {
        const ss = mw.iM6K(this.__wbg_ptr);
        if (ss[2]) throw xw(ss[1]);
        return ss[0] >>> 0
      }
      capacity() {
        return mw.S23u(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = mw.ehzp();
        return this.__wbg_ptr = ss, hs.register(this, this.__wbg_ptr, this), this
      }
      PZ() {
        return mw.FwBD(this.__wbg_ptr) >>> 0
      }
      xZ(ss) {
        const ws = mw.iezL(this.__wbg_ptr, ss);
        if (ws[2]) throw xw(ws[1]);
        return ws[0] >>> 0
      }
      qZ(ss) {
        const ws = mw.p7Y4(this.__wbg_ptr, ss);
        if (ws[2]) throw xw(ws[1]);
        return ws[0] >>> 0
      }
    }
    Symbol.dispose && (us.prototype[Symbol.dispose] = us.prototype.free);
    const ns = Object.freeze({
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
    class cs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ss.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        mw.s52b(ss, 0)
      }
      MZ(ss, ws) {
        const Gs = mw.YJhy(this.__wbg_ptr, ss, ws);
        if (Gs[2]) throw xw(Gs[1]);
        return Gs[0] >>> 0
      }
      lZ(ss) {
        const ws = mw.yRMT(this.__wbg_ptr, ss);
        if (ws[2]) throw xw(ws[1]);
        return ws[0] >>> 0
      }
      CZ() {
        mw.Wguf(this.__wbg_ptr)
      }
      static mZ() {
        return mw.OIbv() >>> 0
      }
      gZ() {
        return mw.deyN(this.__wbg_ptr) >>> 0
      }
      rZ() {
        const ss = mw.uqOD(this.__wbg_ptr);
        return 0 === ss[0] ? void 0 : ss[1]
      }
      DZ() {
        return mw.xL0c(this.__wbg_ptr) >>> 0
      }
      yZ() {
        return mw.COhp(this.__wbg_ptr) >>> 0
      }
      static QZ() {
        return mw.F2tp() >>> 0
      }
      constructor() {
        const ss = mw.cSjm();
        return this.__wbg_ptr = ss, Ss.register(this, this.__wbg_ptr, this), this
      }
      FZ() {
        return mw.mt79(this.__wbg_ptr) >>> 0
      }
      zZ() {
        return mw.Tbjs(this.__wbg_ptr) >>> 0
      }
      OZ() {
        return mw.LvhR(this.__wbg_ptr) >>> 0
      }
      kZ(ss) {
        return mw.Vzvb(this.__wbg_ptr, ss) >>> 0
      }
      reserve(ss, ws) {
        const Gs = mw.QSF1(this.__wbg_ptr, ss, ws);
        if (Gs[1]) throw xw(Gs[0])
      }
      BZ(ss, ws) {
        const Gs = ow(ss, mw.PFu7),
          us = gw;
        mw.LJeN(this.__wbg_ptr, Gs, us, ws)
      }
      text() {
        let ss, ws;
        try {
          const Gs = mw.vudz(this.__wbg_ptr);
          return ss = Gs[0], ws = Gs[1], is(Gs[0], Gs[1])
        } finally {
          mw.s14u(ss, ws, 1)
        }
      }
    }
    Symbol.dispose && (cs.prototype[Symbol.dispose] = cs.prototype.free);
    class Es {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ts.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        mw.csa8(ss, 0)
      }
      TZ(ss, ws) {
        Ys(ws, us);
        const Gs = mw.YD8Y(this.__wbg_ptr, ss, ws.__wbg_ptr);
        if (Gs[2]) throw xw(Gs[1]);
        return Gs[0] >>> 0
      }
      hZ() {
        const ss = mw.ab8Z(this.__wbg_ptr);
        if (ss[1]) throw xw(ss[0])
      }
      WZ(ss, ws, Gs, us, ns, cs, Es, bs, os, Zs, Us) {
        Ys(ss, Ks);
        const Ps = mw.muxF(this.__wbg_ptr, ss.__wbg_ptr, ws, Gs, us, ns, cs, Es, bs, os, Zs, Us);
        if (Ps[2]) throw xw(Ps[1]);
        return Ps[0]
      }
      VZ() {
        const ss = mw.l8j4(this.__wbg_ptr);
        var ws = as(ss[0], ss[1]).slice();
        return mw.s14u(ss[0], 8 * ss[1], 8), ws
      }
      LZ() {
        return mw.Fj5l(this.__wbg_ptr) >>> 0
      }
      pZ() {
        return mw.Ou4m(this.__wbg_ptr) >>> 0
      }
      vZ() {
        return mw.ZT84(this.__wbg_ptr) >>> 0
      }
      constructor(ss, ws, Gs, us, ns, cs, Es, Ks) {
        const bs = mw.TaYg(ss, ws, Gs, us, ns, cs, Es, Ks);
        if (bs[2]) throw xw(bs[1]);
        return this.__wbg_ptr = bs[0], ts.register(this, this.__wbg_ptr, this), this
      }
      fZ(ss) {
        Ys(ss, us);
        const ws = mw.y8sa(this.__wbg_ptr, ss.__wbg_ptr);
        if (ws[2]) throw xw(ws[1]);
        return ws[0] >>> 0
      }
      NZ(ss) {
        const ws = mw.ecXm(this.__wbg_ptr, ss);
        if (ws[1]) throw xw(ws[0])
      }
      XZ() {
        return mw.Ytnt(this.__wbg_ptr) >>> 0
      }
      resume(ss, ws) {
        Ys(ss, Ks), Ys(ws, us);
        const Gs = mw.HrQv(this.__wbg_ptr, ss.__wbg_ptr, ws.__wbg_ptr);
        if (Gs[2]) throw xw(Gs[1]);
        return Gs[0] >>> 0
      }
      wU(ss) {
        const ws = mw.EgCB(this.__wbg_ptr, ss);
        if (ws[1]) throw xw(ws[0])
      }
      nU(ss, ws) {
        Ys(ws, us);
        const Gs = mw.nTCI(this.__wbg_ptr, ss, ws.__wbg_ptr);
        if (Gs[1]) throw xw(Gs[0])
      }
      JU(ss) {
        const ws = Uw(ss, mw.PFu7),
          Gs = gw,
          us = mw.sQsS(this.__wbg_ptr, ws, Gs);
        if (us[1]) throw xw(us[0])
      }
      tZ(ss, ws, Gs, us, ns, cs) {
        const Es = mw.pw07(this.__wbg_ptr, ss, ws, Gs, us, ns, cs);
        if (Es[1]) throw xw(Es[0])
      }
      RZ(ss, ws, Gs, us) {
        const ns = ow(ss, mw.PFu7),
          cs = gw,
          Es = Uw(ws, mw.PFu7),
          Ks = gw,
          bs = Uw(Gs, mw.PFu7),
          os = gw,
          Zs = Uw(us, mw.PFu7),
          Us = gw,
          Ps = mw.nkal(this.__wbg_ptr, ns, cs, Es, Ks, bs, os, Zs, Us);
        if (Ps[1]) throw xw(Ps[0])
      }
      jU(ss, ws) {
        Ys(ws, us);
        const Gs = mw.D0Fr(this.__wbg_ptr, ss, ws.__wbg_ptr);
        if (Gs[1]) throw xw(Gs[0])
      }
      aZ(ss, ws, Gs) {
        const us = mw.I1iw(this.__wbg_ptr, ss, ws, Gs);
        if (us[1]) throw xw(us[0])
      }
      ZU(ss, ws, Gs, us, ns, cs, Es, bs, os, Zs) {
        Ys(ss, Ks);
        return mw.NeaQ(this.__wbg_ptr, ss.__wbg_ptr, ws, Gs, us, ns, cs, Es, bs, os, Zs)
      }
    }
    Symbol.dispose && (Es.prototype[Symbol.dispose] = Es.prototype.free);
    class Ks {
      static __wrap(ss) {
        const ws = Object.create(Ks.prototype);
        return ws.__wbg_ptr = ss, Rs.register(ws, ws.__wbg_ptr, ws), ws
      }
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Rs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        mw.Gskz(ss, 0)
      }
      PU(ss) {
        const ws = mw.KP6Q(this.__wbg_ptr, ss);
        if (ws[2]) throw xw(ws[1]);
        return ws[0] >>> 0
      }
      xU(ss, ws, Gs) {
        return mw.BLxV(this.__wbg_ptr, ss, ws, Gs)
      }
      qU(ss, ws, Gs) {
        return mw.PqAE(this.__wbg_ptr, ss, ws, Gs) >>> 0
      }
      kU(ss, ws, Gs, us) {
        return 0 !== mw.QKNh(this.__wbg_ptr, ss, ws, Gs, us)
      }
      QU() {
        mw.Yt28(this.__wbg_ptr)
      }
      MU(ss) {
        const ws = mw.eLJo(this.__wbg_ptr, ss);
        if (ws[3]) throw xw(ws[2]);
        var Gs = Ns(ws[0], ws[1]).slice();
        return mw.s14u(ws[0], 1 * ws[1], 1), Gs
      }
      evict(ss, ws) {
        return mw.q9ie(this.__wbg_ptr, ss, ws) >>> 0
      }
      lU() {
        mw.K0qS(this.__wbg_ptr)
      }
      CU(ss, ws, Gs) {
        mw.nLFb(this.__wbg_ptr, ss, ws, Gs)
      }
      mU(ss) {
        const ws = mw.IDdB(this.__wbg_ptr, ss);
        if (ws[1]) throw xw(ws[0])
      }
      gU() {
        return mw.btMd(this.__wbg_ptr) >>> 0
      }
      rU() {
        return mw.s8Rd(this.__wbg_ptr) >>> 0
      }
      DU(ss, ws, Gs) {
        mw.dQYk(this.__wbg_ptr, ss, ws, Gs)
      }
      yU(ss, ws, Gs) {
        mw.eKvF(this.__wbg_ptr, ss, ws, Gs)
      }
      FU() {
        return mw.fYHx(this.__wbg_ptr) >>> 0
      }
      zU() {
        return mw.Tvlq(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = mw.LtHc();
        return this.__wbg_ptr = ss, Rs.register(this, this.__wbg_ptr, this), this
      }
      static OU() {
        const ss = mw.JSY2();
        return Ks.__wrap(ss)
      }
      IU() {
        return mw.HmNr(this.__wbg_ptr) >>> 0
      }
      eU() {
        return mw.rMIk(this.__wbg_ptr) >>> 0
      }
      BU(ss, ws, Gs, us) {
        const ns = mw.EQYw(this.__wbg_ptr, ss, ws, Gs, us);
        if (ns[1]) throw xw(ns[0])
      }
      HU() {
        return mw.IFal(this.__wbg_ptr) >>> 0
      }
      TU() {
        return mw.qzur(this.__wbg_ptr) >>> 0
      }
      hU(ss, ws, Gs, us) {
        mw.gsql(this.__wbg_ptr, ss, ws, Gs, us)
      }
      SU(ss) {
        mw.wcau(this.__wbg_ptr, ss)
      }
      RU(ss) {
        const ws = Zw(ss, mw.PFu7),
          Gs = gw;
        mw.na7f(this.__wbg_ptr, ws, Gs)
      }
      VU(ss, ws, Gs, us, ns) {
        const cs = Zw(ws, mw.PFu7),
          Es = gw,
          Ks = ow(Gs, mw.PFu7),
          bs = gw,
          os = Uw(us, mw.PFu7),
          Zs = gw,
          Us = mw.xdbD(this.__wbg_ptr, ss, cs, Es, Ks, bs, os, Zs, ns);
        if (Us[1]) throw xw(Us[0])
      }
      WU(ss, ws, Gs, us) {
        const ns = Zw(ss, mw.PFu7),
          cs = gw,
          Es = ow(ws, mw.PFu7),
          Ks = gw,
          bs = Uw(Gs, mw.PFu7),
          os = gw,
          Zs = Zw(us, mw.PFu7),
          Us = gw,
          Ps = mw.LAem(this.__wbg_ptr, ns, cs, Es, Ks, bs, os, Zs, Us);
        if (Ps[1]) throw xw(Ps[0])
      }
      YU(ss) {
        const ws = Zw(ss, mw.PFu7),
          Gs = gw,
          us = mw.TYUV(this.__wbg_ptr, ws, Gs);
        if (us[1]) throw xw(us[0])
      }
      aU() {
        return mw.nRpP(this.__wbg_ptr) >>> 0
      }
      fU(ss) {
        const ws = mw.lR4z(this.__wbg_ptr, ss);
        if (ws[2]) throw xw(ws[1]);
        return ws[0] >>> 0
      }
      steer() {
        return mw.rWkl(this.__wbg_ptr) >>> 0
      }
      NU() {
        const ss = mw.AtYr(this.__wbg_ptr);
        var ws = as(ss[0], ss[1]).slice();
        return mw.s14u(ss[0], 8 * ss[1], 8), ws
      }
      XU() {
        return mw.rBTO(this.__wbg_ptr) >>> 0
      }
      dZ() {
        const ss = mw.On1r(this.__wbg_ptr);
        var ws, Gs, us = (ws = ss[0], Gs = ss[1], ws >>>= 0, (null !== ds && 0 !== ds.byteLength || (ds = new Int32Array(mw.memory.buffer)), ds).subarray(ws / 4, ws / 4 + Gs)).slice();
        return mw.s14u(ss[0], 4 * ss[1], 4), us
      }
    }
    Symbol.dispose && (Ks.prototype[Symbol.dispose] = Ks.prototype.free);
    class bs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ws.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        mw.U3cY(ss, 0)
      }
      Io(ss) {
        const ws = ow(ss, mw.PFu7),
          Gs = gw,
          us = mw.YF8h(this.__wbg_ptr, ws, Gs);
        if (us[1]) throw xw(us[0])
      }
      AU() {
        return mw.zrTp(this.__wbg_ptr) >>> 0
      }
      dU() {
        return mw.soU4(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = mw.zgjE();
        return this.__wbg_ptr = ss, Ws.register(this, this.__wbg_ptr, this), this
      }
      run(ss, ws) {
        Ys(ss, Ks);
        const Gs = mw.oqzl(this.__wbg_ptr, ss.__wbg_ptr, ws);
        if (Gs[2]) throw xw(Gs[1]);
        return Gs[0] >>> 0
      }
      iU(ss) {
        const ws = ow(ss, mw.PFu7),
          Gs = gw;
        mw.uBXk(this.__wbg_ptr, ws, Gs)
      }
      sP(ss) {
        const ws = ow(ss, mw.PFu7),
          Gs = gw;
        mw.GxQr(this.__wbg_ptr, ws, Gs)
      }
    }
    Symbol.dispose && (bs.prototype[Symbol.dispose] = bs.prototype.free);
    class os {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Vs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        mw.IaQd(ss, 0)
      }
      GP(ss, ws) {
        const Gs = Zw(ss, mw.PFu7),
          us = gw;
        return mw.zkbS(this.__wbg_ptr, Gs, us, ws) >>> 0
      }
      uP(ss, ws, Gs) {
        Ys(ss, Ks);
        const us = Zw(Gs, mw.PFu7),
          ns = gw,
          cs = mw.NgYu(this.__wbg_ptr, ss.__wbg_ptr, ws, us, ns);
        if (cs[2]) throw xw(cs[1]);
        return cs[0] >>> 0
      }
      wP(ss) {
        return mw.w6q6(this.__wbg_ptr, ss) >>> 0
      }
      constructor() {
        const ss = mw.mhLh();
        return this.__wbg_ptr = ss, Vs.register(this, this.__wbg_ptr, this), this
      }
      scan(ss, ws) {
        Ys(ss, Ks);
        const Gs = mw.Ds6p(this.__wbg_ptr, ss.__wbg_ptr, ws);
        if (Gs[2]) throw xw(Gs[1]);
        return Gs[0] >>> 0
      }
      EP(ss) {
        const ws = Zw(ss, mw.PFu7),
          Gs = gw;
        mw.dsjB(this.__wbg_ptr, ws, Gs)
      }
      cP() {
        return mw.lKVO(this.__wbg_ptr) >>> 0
      }
      nP() {
        return mw.D1kQ(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (os.prototype[Symbol.dispose] = os.prototype.free);
    class Zs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ls.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        mw.J5vP(ss, 0)
      }
      KP(ss) {
        const ws = mw.gAeb(this.__wbg_ptr, ss);
        if (ws[2]) throw xw(ws[1]);
        return ws[0] >>> 0
      }
      compute(ss, ws, Gs, us) {
        var ns = jw(us) ? 0 : Pw(us, mw.PFu7, mw.HGuc),
          cs = gw;
        const Es = mw.z905(this.__wbg_ptr, ss, jw(ws) ? Number.MAX_SAFE_INTEGER : ws | 0, Gs, ns, cs);
        if (Es[2]) throw xw(Es[1]);
        return Es[0] >>> 0
      }
      bP(ss) {
        const ws = Pw(ss, mw.PFu7, mw.HGuc),
          Gs = gw;
        mw.u9T7(this.__wbg_ptr, ws, Gs)
      }
      oP() {
        return mw.Cp8r(this.__wbg_ptr)
      }
      ZP(ss) {
        return mw.e6cP(this.__wbg_ptr, ss) >>> 0
      }
      UP() {
        return mw.n9Qq(this.__wbg_ptr) >>> 0
      }
      PP() {
        return mw.Ouq5(this.__wbg_ptr) >>> 0
      }
      xP(ss, ws) {
        const Gs = mw.UJKa(this.__wbg_ptr, ss, ws);
        if (Gs[1]) throw xw(Gs[0])
      }
      qP() {
        return mw.Sne4(this.__wbg_ptr) >>> 0
      }
      kP() {
        return mw.gmXg(this.__wbg_ptr) >>> 0
      }
      QP() {
        return mw.BWI6(this.__wbg_ptr) >>> 0
      }
      jP(ss, ws, Gs) {
        const us = ow(ss, mw.PFu7),
          ns = gw,
          cs = ow(ws, mw.PFu7),
          Es = gw,
          Ks = mw.PEv3(this.__wbg_ptr, us, ns, cs, Es, Gs);
        if (Ks[1]) throw xw(Ks[0])
      }
      lP() {
        return mw.psfu(this.__wbg_ptr) >>> 0
      }
      mesh(ss, ws, Gs, us, ns) {
        const cs = mw.s0Af(this.__wbg_ptr, ss, ws, Gs, us, ns);
        if (cs[2]) throw xw(cs[1]);
        return cs[0] >>> 0
      }
      constructor(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms) {
        const gs = bw(ss, mw.PFu7),
          rs = gw,
          Ds = Uw(ws, mw.PFu7),
          ys = gw,
          Fs = ow(Gs, mw.PFu7),
          zs = gw,
          Os = Zw(us, mw.PFu7),
          Is = gw,
          es = Zw(ns, mw.PFu7),
          Bs = gw,
          Hs = ow(cs, mw.PFu7),
          Ts = gw,
          hs = ow(Es, mw.PFu7),
          Ss = gw,
          ts = Uw(Ks, mw.PFu7),
          Rs = gw,
          Ws = Uw(bs, mw.PFu7),
          Vs = gw,
          ps = Zw(os, mw.PFu7),
          vs = gw;
        var Ys = jw(Zs) ? 0 : bw(Zs, mw.PFu7),
          as = gw;
        const fs = ow(Us, mw.PFu7),
          Ns = gw,
          Xs = Zw(Ps, mw.PFu7),
          As = gw;
        var ds = jw(xs) ? 0 : Zw(xs, mw.PFu7),
          is = gw,
          sw = jw(qs) ? 0 : Zw(qs, mw.PFu7),
          ww = gw;
        const Gw = Uw(ks, mw.PFu7),
          uw = gw,
          nw = mw.DPpE(gs, rs, Ds, ys, Fs, zs, Os, Is, es, Bs, Hs, Ts, hs, Ss, ts, Rs, Ws, Vs, ps, vs, Ys, as, fs, Ns, Xs, As, ds, is, sw, ww, Gw, uw, Qs, Ms, ls, Cs, ms);
        if (nw[2]) throw xw(nw[1]);
        return this.__wbg_ptr = nw[0], Ls.register(this, this.__wbg_ptr, this), this
      }
      MP(ss, ws) {
        const Gs = ow(ss, mw.PFu7),
          us = gw,
          ns = mw.OPrv(this.__wbg_ptr, Gs, us, ws);
        if (ns[3]) throw xw(ns[2]);
        var cs = Ns(ns[0], ns[1]).slice();
        return mw.s14u(ns[0], 1 * ns[1], 1), cs
      }
      CP(ss) {
        mw.VZao(this.__wbg_ptr, jw(ss) ? 16777215 : ss)
      }
      mP(ss) {
        return mw.VXOe(this.__wbg_ptr, ss) >>> 0
      }
      rP() {
        return mw.aD4J(this.__wbg_ptr) >>> 0
      }
      gP() {
        const ss = mw.X6wr(this.__wbg_ptr);
        if (ss[2]) throw xw(ss[1]);
        return 0 !== ss[0]
      }
      DP() {
        return mw.ccYO(this.__wbg_ptr) >>> 0
      }
      yP() {
        return mw.G1ru(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Zs.prototype[Symbol.dispose] = Zs.prototype.free);
    class Us {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ps.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        mw.G2CH(ss, 0)
      }
      compute(ss, ws, Gs, us) {
        var ns = jw(us) ? 0 : Pw(us, mw.PFu7, mw.HGuc),
          cs = gw;
        const Es = mw.Zq8o(this.__wbg_ptr, ss, jw(ws) ? Number.MAX_SAFE_INTEGER : ws | 0, Gs, ns, cs);
        if (Es[2]) throw xw(Es[1]);
        return Es[0] >>> 0
      }
      bP(ss) {
        const ws = Pw(ss, mw.PFu7, mw.HGuc),
          Gs = gw;
        mw.EM7J(this.__wbg_ptr, ws, Gs)
      }
      kP() {
        return mw.BiSB(this.__wbg_ptr) >>> 0
      }
      QP() {
        return mw.dGy9(this.__wbg_ptr) >>> 0
      }
      FP(ss) {
        const ws = mw.OJdO(this.__wbg_ptr, ss);
        if (ws[2]) throw xw(ws[1]);
        return ws[0] >>> 0
      }
      constructor(ss, ws, Gs, us, ns, cs) {
        const Es = bw(ss, mw.PFu7),
          Ks = gw,
          bs = Uw(ws, mw.PFu7),
          os = gw,
          Zs = ow(Gs, mw.PFu7),
          Us = gw,
          Ps = Zw(us, mw.PFu7),
          xs = gw,
          qs = mw.tCWg(Es, Ks, bs, os, Zs, Us, Ps, xs, ns, cs);
        if (qs[2]) throw xw(qs[1]);
        return this.__wbg_ptr = qs[0], ps.register(this, this.__wbg_ptr, this), this
      }
      rP() {
        return mw.Nrh8(this.__wbg_ptr) >>> 0
      }
      gP() {
        const ss = mw.ugLV(this.__wbg_ptr);
        if (ss[2]) throw xw(ss[1]);
        return 0 !== ss[0]
      }
      DP() {
        return mw.nOq4(this.__wbg_ptr) >>> 0
      }
    }

    function Ps() {
      const ss = mw.j2FL();
      var ws = fs(ss[0], ss[1]).slice();
      return mw.s14u(ss[0], 4 * ss[1], 4), ws
    }

    function xs(ss, ws) {
      let Gs, us;
      try {
        const ns = bw(ss, mw.PFu7),
          cs = gw,
          Es = Pw(ws, mw.PFu7, mw.HGuc),
          Ks = gw,
          bs = mw.Tcu7(ns, cs, Es, Ks);
        return Gs = bs[0], us = bs[1], is(bs[0], bs[1])
      } finally {
        mw.s14u(Gs, us, 1)
      }
    }

    function qs() {
      const ss = mw.xpmX();
      var ws = fs(ss[0], ss[1]).slice();
      return mw.s14u(ss[0], 4 * ss[1], 4), ws
    }

    function ks(ss) {
      return 0 !== mw.qGIN(ss)
    }

    function Qs(ss, ws) {
      const Gs = Pw(ss, mw.PFu7, mw.HGuc),
        us = gw,
        ns = mw.mJpy(Gs, us, ws);
      if (ns[1]) throw xw(ns[0])
    }

    function Ms() {
      mw.iRui()
    }

    function ls() {
      return mw.riKT() >>> 0
    }

    function Cs(ss) {
      return 0 !== mw.K1YR(ss)
    }

    function ms(ss) {
      return 0 !== mw.G6Y7(ss)
    }

    function gs(ss) {
      mw.YBnI(ss)
    }

    function rs() {
      return mw.Ksq7() >>> 0
    }

    function Ds() {
      return mw.KZTx() >>> 0
    }

    function ys() {
      return 0 !== mw.C8qv()
    }

    function Fs() {
      const ss = mw.weHJ();
      var ws = fs(ss[0], ss[1]).slice();
      return mw.s14u(ss[0], 4 * ss[1], 4), ws
    }

    function zs() {
      const ss = mw.kf6Q();
      var ws = fs(ss[0], ss[1]).slice();
      return mw.s14u(ss[0], 4 * ss[1], 4), ws
    }

    function Os() {
      const ss = mw.b24L();
      var ws = fs(ss[0], ss[1]).slice();
      return mw.s14u(ss[0], 4 * ss[1], 4), ws
    }

    function Is() {
      return mw.m2tO() >>> 0
    }

    function es() {
      mw.GEEY()
    }

    function Bs() {
      let ss, ws;
      try {
        const Gs = mw.O0e9();
        return ss = Gs[0], ws = Gs[1], is(Gs[0], Gs[1])
      } finally {
        mw.s14u(ss, ws, 1)
      }
    }

    function Hs(ss) {
      mw.tTWO(vs(ss))
    }

    function Ts() {
      return {
        __proto__: null,
        q4hc: {
          __proto__: null,
          kRfO: function(ss, ws) {
            return vs(Error(is(ss, ws)))
          },
          f4tY: function(ss, ws) {
            throw new Error(is(ss, ws))
          },
          lOuk: function(ss) {
            Ew(ss).call()
          },
          yiga: function(ss, ws) {
            console.error(is(ss, ws))
          },
          OoBe: function() {
            return performance.now()
          },
          NWiB: function(ss) {
            xw(ss)
          }
        }
      }
    }
    Symbol.dispose && (Us.prototype[Symbol.dispose] = Us.prototype.free);
    const hs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => mw.mQFf(ss, 1))),
      Ss = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => mw.s52b(ss, 1))),
      ts = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => mw.csa8(ss, 1))),
      Rs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => mw.Gskz(ss, 1))),
      Ws = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => mw.U3cY(ss, 1))),
      Vs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => mw.IaQd(ss, 1))),
      Ls = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => mw.J5vP(ss, 1))),
      ps = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => mw.G2CH(ss, 1)));

    function vs(ss) {
      Kw === Jw.length && Jw.push(Jw.length + 1);
      const ws = Kw;
      return Kw = Jw[ws], Jw[ws] = ss, ws
    }

    function Ys(ss, ws) {
      if (!(ss instanceof ws)) throw new Error(`expected instance of ${ws.name}`)
    }

    function as(ss, ws) {
      return ss >>>= 0, As().subarray(ss / 8, ss / 8 + ws)
    }

    function fs(ss, ws) {
      return ss >>>= 0, Gw().subarray(ss / 4, ss / 4 + ws)
    }

    function Ns(ss, ws) {
      return ss >>>= 0, nw().subarray(ss / 1, ss / 1 + ws)
    }
    let Xs = null;

    function As() {
      return null !== Xs && 0 !== Xs.byteLength || (Xs = new Float64Array(mw.memory.buffer)), Xs
    }
    let ds = null;

    function is(ss, ws) {
      return function(ss, ws) {
        Qw += ws, Qw >= kw && (qw = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qw.decode(), Qw = ws);
        return qw.decode(nw().subarray(ss, ss + ws))
      }(ss >>> 0, ws)
    }
    let sw = null;
    let ww = null;

    function Gw() {
      return null !== ww && 0 !== ww.byteLength || (ww = new Uint32Array(mw.memory.buffer)), ww
    }
    let uw = null;

    function nw() {
      return null !== uw && 0 !== uw.byteLength || (uw = new Uint8Array(mw.memory.buffer)), uw
    }

    function Ew(ss) {
      return Jw[ss]
    }
    let Jw = new Array(1024).fill(void 0);
    Jw.push(void 0, null, !0, !1);
    let Kw = Jw.length;

    function jw(ss) {
      return void 0 === ss || null === ss
    }

    function bw(ss, ws) {
      const Gs = ws(2 * ss.length, 2) >>> 0;
      return (null !== sw && 0 !== sw.byteLength || (sw = new Uint16Array(mw.memory.buffer)), sw).set(ss, Gs / 2), gw = ss.length, Gs
    }

    function ow(ss, ws) {
      const Gs = ws(4 * ss.length, 4) >>> 0;
      return Gw().set(ss, Gs / 4), gw = ss.length, Gs
    }

    function Zw(ss, ws) {
      const Gs = ws(1 * ss.length, 1) >>> 0;
      return nw().set(ss, Gs / 1), gw = ss.length, Gs
    }

    function Uw(ss, ws) {
      const Gs = ws(8 * ss.length, 8) >>> 0;
      return As().set(ss, Gs / 8), gw = ss.length, Gs
    }

    function Pw(ss, ws, Gs) {
      if (void 0 === Gs) {
        const Gs = Mw.encode(ss),
          us = ws(Gs.length, 1) >>> 0;
        return nw().subarray(us, us + Gs.length).set(Gs), gw = Gs.length, us
      }
      let us = ss.length,
        ns = ws(us, 1) >>> 0;
      const cs = nw();
      let Es = 0;
      for (; Es < us; Es++) {
        const ws = ss.charCodeAt(Es);
        if (ws > 127) break;
        cs[ns + Es] = ws
      }
      if (Es !== us) {
        0 !== Es && (ss = ss.slice(Es)), ns = Gs(ns, us, us = Es + 3 * ss.length, 1) >>> 0;
        const ws = nw().subarray(ns + Es, ns + us);
        Es += Mw.encodeInto(ss, ws).written, ns = Gs(ns, us, Es, 1) >>> 0
      }
      return gw = Es, ns
    }

    function xw(ss) {
      const ws = Ew(ss);
      return function(ss) {
        ss < 1028 || (Jw[ss] = Kw, Kw = ss)
      }(ss), ws
    }
    let qw = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qw.decode();
    const kw = 2146435072;
    let Qw = 0;
    const Mw = new TextEncoder;
    "encodeInto" in Mw || (Mw.encodeInto = function(ss, ws) {
      const Gs = Mw.encode(ss);
      return ws.set(Gs), {
        read: ss.length,
        written: Gs.length
      }
    });
    let lw, Cw, mw, gw = 0;

    function rw(ss, ws) {
      return Cw = ss, mw = ss.exports, lw = ws, Xs = null, ds = null, sw = null, ww = null, uw = null, mw.IIkV(), mw
    }

    function Dw(ss) {
      if (void 0 !== mw) return mw;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ws = Ts();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return rw(new WebAssembly.Instance(ss, ws), ss)
    }
    async function yw(ss) {
      if (void 0 !== mw) return mw;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ws = Ts();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: Gs,
        module: us
      } = await async function(ss, ws) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, ws)
          } catch (Gs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw Gs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Gs)
          }
          const us = await ss.arrayBuffer();
          return await WebAssembly.instantiate(us, ws)
        } {
          const Gs = await WebAssembly.instantiate(ss, ws);
          return Gs instanceof WebAssembly.Instance ? {
            instance: Gs,
            module: ss
          } : Gs
        }
      }(await ss, ws);
      return rw(Gs, us)
    }
  },
  39538: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      i: () => Ks,
      k: () => bs
    });
    var us = Gs(39545),
      ns = Gs(3018),
      cs = Gs(39547);
    const Es = {
      name: ns.b,
      url: () => new Gs.U(Gs(39571)),
      init: us.default,
      bindings: us
    };

    function Ks() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es,
        ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es,
        Gs = arguments.length > 2 ? arguments[2] : void 0;
      return (0, cs.m)(ss, ws, Gs)
    }

    function bs(ss) {
      return (0, ns.E)((() => ss), us, Es)
    }
  },
  39524: (ss, ws, Gs) => {
    function us(ss, ws) {
      return new Error(`${ss}: ${ws instanceof Error?`${ws.name}: ${ws.message}`:String(ws)}`, {
        cause: ws
      })
    }
    Gs.d(ws, {
      b: () => us
    })
  },
  39510: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      c: () => os
    });
    var us = Gs(3021),
      ns = Gs(39515),
      cs = Gs(8883),
      Es = Gs(39524);

    function Ks() {
      return new URL(new Gs.U(Gs(39533)).href, globalThis.location?.href).href
    }
    let bs = null;

    function os() {
      return bs ??= (async () => (0, ns.b)((() => (0, us.z)(new URL(Ks()), (0, cs.e)("bloxd_wasm_textures", "optional")))))().catch((ss => {
        throw (0, Es.b)((0, us.H)(ss), ss)
      })), bs
    }
  },
  39489: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      f: () => cs,
      j: () => bs,
      m: () => Es,
      n: () => ns
    });
    const us = /^alloc_failed (\d+) bytes$/;

    function ns(ss, ws) {
      return cs(ss, ws) ? `trap=alloc_failed ${ws} bytes` : `trap=${ss}`
    }

    function cs(ss, ws) {
      return "unreachable" === ss && ws > 0
    }

    function Es(ss, ws, Gs) {
      const us = function(ss) {
        return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recursion/i.test(ss.message) ? "stack_overflow" : "js_error"
      }(ss);
      if ("unreachable" !== us) return {
        kind: us,
        panic: null,
        refusedBytes: 0
      };
      const ns = ws(),
        cs = Gs();
      return {
        kind: us,
        panic: cs > 0 ? null : ns,
        refusedBytes: cs
      }
    }
    const Ks = 300;

    function bs(ss) {
      return ss.replace(/\s*\n\s*/g, " / ").slice(0, Ks)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);