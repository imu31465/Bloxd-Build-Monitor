export const id = 237;
export const ids = [236, 237];
export const modules = {
  36312: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      CAPPED_COUNTS_VISIT_CAP: () => Es,
      reportCappedWasmFailure: () => zs,
      reportUncappedWasmFailure: () => Os,
      reportWasmCrash: () => os,
      reportWasmFailure: () => Ps
    });
    var ks = ts(2126);

    function os(ss) {
      (0, ks.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const Es = ks.MAX_ERRORS_PER_VISIT - 4;

    function Ps(ss, Cs, ts, os) {
      (0, ks.reportClientError)(ss, Cs, ts, !1, ks.MAX_ERRORS_PER_VISIT, {
        context: os
      })
    }

    function Os(ss, Cs, ts, os) {
      (0, ks.reportClientError)(ss, Cs, ts, !1, 1 / 0, {
        context: os
      })
    }

    function zs(ss, Cs, ts, os) {
      (0, ks.reportClientError)(ss, Cs, ts, !1, Es, {
        context: os
      })
    }
  },
  38793: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ns,
      f: () => Vs,
      i: () => Gs,
      l: () => vs
    });
    var ks = ts(38815),
      os = ts(2822),
      Es = ts(38826),
      Ps = ts(2829),
      Os = ts(36312),
      zs = ts(2149),
      hs = ts(4709),
      ps = ts(5165),
      xs = ts(5158),
      Ds = ts(38802),
      qs = ts(2126),
      fs = ts(38809),
      Hs = ts(38812),
      Ts = ts(2817);
    let Ms = !1;
    const ws = 40;
    var Xs = ts(943),
      As = ts(5483);
    const Ss = "bloxdWasmFailureReported";

    function us() {
      return "undefined" === typeof WebAssembly
    }

    function ns() {
      return (0, ks.d)()
    }

    function vs() {
      if (us()) return "this browser has no WebAssembly";
      const ss = (0, os.s)();
      return "compile" === ss || "instantiate" === ss ? `the core wasm didn't load here (${(0,os.h)()})` : null
    }
    async function ls(ss) {
      return await (0, Xs.l)(), await (0, Es.c)(Es.b, void 0, ss)
    }

    function Vs() {
      us() || (0, As.f)((() => {
        ls()
      }))
    }

    function Gs() {
      if (us()) return async () => ((0, hs.i)("unsupported", 0), as("unsupported", "This browser has no WebAssembly"), !1);
      const ss = {
        reloadFailedDownload: !0
      };
      return ls(ss), async () => {
        var Cs;
        const ts = performance.now();
        await ls(ss);
        const ks = (performance.now() - ts) / 1e3;
        if ((0, os.P)()) return (0, hs.i)("ready", ks), Ms || (Ms = !0, (0, os.T)((() => {
          if ("call" !== (0, os.s)()) return;
          const ss = (0, os.o)(),
            Cs = (0, Ds.m)(ss, os.D, os.eb),
            ts = (0, os.u)().buffer.byteLength,
            ks = (0, Ds.h)(Cs.kind, Cs.refusedBytes),
            Es = ks ? "alloc_failed" : Cs.kind,
            Ps = (0, fs.k)(ts),
            Os = ks ? `_r${Math.floor(Math.log2(Cs.refusedBytes))}` : "",
            zs = (0, Ts.b)();
          null === zs && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const hs = new Error((0, Hs.d)(ss, ts, Cs));
          if (ss instanceof Error && void 0 !== ss.stack) {
            const Cs = ss.stack.split("\n"),
              ts = Cs.length > ws ? [...Cs.slice(0, ws / 2), ...Cs.slice(-ws / 2)] : Cs;
            hs.stack = ts.join("\n")
          }(0, qs.reportClientError)("wasm_load", hs, `wasm_call_${Es}_${null!==zs&&void 0!==zs?zs:"unnamed"}_m${Ps}${Os}`)
        }))), (0, Ps.T)(Es.b.url()) && (0, zs.c)((() => {
          (0, Os.reportCappedWasmFailure)("wasm_load", ps.b.message, ps.b.code)
        })), !0;
        const Xs = xs.e[null !== (Cs = (0, os.s)()) && void 0 !== Cs ? Cs : "call"];
        return (0, hs.i)(Xs, ks), as(Xs, (0, os.h)()), !1
      }
    }

    function as(ss, Cs) {
      (0, xs.h)(Ss, `Bloxd wasm ${ss}, so the game can't start: ${Cs}`, Cs, ss)
    }
  },
  38812: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      g: () => hs,
      h: () => Ps,
      l: () => xs
    });
    var ks = ts(38802),
      os = ts(7);
    const Es = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Ps(ss) {
      if (ss instanceof WebAssembly.RuntimeError) return !0;
      const Cs = ss instanceof Error ? ss.stack : void 0;
      return "string" === typeof Cs && Es.test(Cs)
    }

    function Os(ss, Cs, ts) {
      var os;
      const Ps = ss instanceof Error ? ss.name : "thrown",
        Os = (ss instanceof Error && null !== (os = ss.stack) && void 0 !== os ? os : "").split("\n").filter((ss => Es.test(ss))).slice(0, 8).map((ss => ss.trim())),
        zs = null === Cs ? "wasm memory unknown" : `wasm memory ${Math.round(Cs/2**20)} MB`,
        hs = null === ts.panic ? "" : `, panic: ${(0,ks.k)(ts.panic)}`,
        ps = `${Ps}: ${ss instanceof Error?ss.message:String(ss)}`;
      return `${(0,ks.p)(ts.kind,ts.refusedBytes)} ${ps} (${zs})${hs}${Os.length>0?` | ${Os.join(" < ")}`:""}`
    }
    const zs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function hs(ss) {
      var Cs;
      let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ss instanceof Error) || !zs.test(ss.message)) return {};
      if (!("detached" in ts)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, os.N)(null === (Cs = (0, os.J)(ts, "detached")) || void 0 === Cs ? void 0 : Cs.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ps = 500;

    function xs(ss) {
      let Cs = "[object Object]";
      try {
        Cs = String(ss)
      } catch {}
      if ("[object Object]" !== Cs) return Cs;
      try {
        var ts, ks;
        return null !== (ts = null === (ks = JSON.stringify(ss)) || void 0 === ks ? void 0 : ks.slice(0, ps)) && void 0 !== ts ? ts : Cs
      } catch {
        return Cs
      }
    }
  },
  38865: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bloxd_wasm_bg.09a88a9dd341834fcdab.wasm"
  },
  38823: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bloxd_wasm_textures_bg.5aa7f10f051c4cf2f797.wasm"
  },
  38835: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      fs: () => ks,
      EnvelopeKind: () => os,
      ns: () => Es,
      PhysicsEngine: () => Ps,
      EC: () => Os,
      AC: () => zs,
      LC: () => hs,
      qt: () => ps,
      Do: () => xs,
      Lo: () => Ds,
      HE: () => qs,
      BE: () => fs,
      VP: () => Hs,
      TO: () => Ts,
      default: () => lC,
      initSync: () => vC,
      NO: () => Ms,
      oh: () => ws,
      ip: () => Xs,
      sx: () => As,
      tx: () => Ss,
      zD: () => us,
      hD: () => ns,
      pD: () => vs,
      xD: () => ls,
      DD: () => Vs,
      qD: () => Gs,
      fD: () => as,
      HD: () => Fs,
      TD: () => Bs,
      MD: () => bs
    });
    class ks {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ks.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        SC.JiGB(ss, 0)
      }
      wD() {
        const ss = SC.fB3r(this.__wbg_ptr);
        if (ss[2]) throw fC(ss[1]);
        return ss[0] >>> 0
      }
      capacity() {
        return SC.kz3Z(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = SC.gHVf();
        return this.__wbg_ptr = ss, Ks.register(this, this.__wbg_ptr, this), this
      }
      XD() {
        return SC.e6sP(this.__wbg_ptr) >>> 0
      }
      AD(ss) {
        const Cs = SC.fAKt(this.__wbg_ptr, ss);
        if (Cs[2]) throw fC(Cs[1]);
        return Cs[0] >>> 0
      }
      SD(ss) {
        const Cs = SC.BSig(this.__wbg_ptr, ss);
        if (Cs[2]) throw fC(Cs[1]);
        return Cs[0] >>> 0
      }
    }
    Symbol.dispose && (ks.prototype[Symbol.dispose] = ks.prototype.free);
    const os = Object.freeze({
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
    class Es {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Rs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        SC.ghCi(ss, 0)
      }
      vD(ss, Cs) {
        const ts = SC.lbSD(this.__wbg_ptr, ss, Cs);
        if (ts[2]) throw fC(ts[1]);
        return ts[0] >>> 0
      }
      lD(ss) {
        const Cs = SC.PxDp(this.__wbg_ptr, ss);
        if (Cs[2]) throw fC(Cs[1]);
        return Cs[0] >>> 0
      }
      VD() {
        SC.T9Df(this.__wbg_ptr)
      }
      static GD() {
        return SC.kOH5() >>> 0
      }
      aD() {
        return SC.IQvT(this.__wbg_ptr) >>> 0
      }
      FD() {
        const ss = SC.oAF2(this.__wbg_ptr);
        return 0 === ss[0] ? void 0 : ss[1]
      }
      BD() {
        return SC.GkN2(this.__wbg_ptr) >>> 0
      }
      bD() {
        return SC.rAjw(this.__wbg_ptr) >>> 0
      }
      static nD() {
        return SC.WfeS() >>> 0
      }
      constructor() {
        const ss = SC.X4ou();
        return this.__wbg_ptr = ss, Rs.register(this, this.__wbg_ptr, this), this
      }
      cD() {
        return SC.G2M2(this.__wbg_ptr) >>> 0
      }
      KD() {
        return SC.PVmR(this.__wbg_ptr) >>> 0
      }
      RD() {
        return SC.A7uY(this.__wbg_ptr) >>> 0
      }
      uD(ss) {
        return SC.yz9r(this.__wbg_ptr, ss) >>> 0
      }
      reserve(ss, Cs) {
        const ts = SC.ox4p(this.__wbg_ptr, ss, Cs);
        if (ts[1]) throw fC(ts[0])
      }
      UD(ss, Cs) {
        const ts = pC(ss, SC.sxNx),
          ks = uC;
        SC.iWnh(this.__wbg_ptr, ts, ks, Cs)
      }
      text() {
        let ss, Cs;
        try {
          const ts = SC.mFA0(this.__wbg_ptr);
          return ss = ts[0], Cs = ts[1], ms(ts[0], ts[1])
        } finally {
          SC.hWDM(ss, Cs, 1)
        }
      }
    }
    Symbol.dispose && (Es.prototype[Symbol.dispose] = Es.prototype.free);
    class Ps {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ls.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        SC.JO9W(ss, 0)
      }
      WD(ss, Cs) {
        Zs(Cs, ks);
        const ts = SC.HTE0(this.__wbg_ptr, ss, Cs.__wbg_ptr);
        if (ts[2]) throw fC(ts[1]);
        return ts[0] >>> 0
      }
      iD() {
        const ss = SC.zJ62(this.__wbg_ptr);
        if (ss[1]) throw fC(ss[0])
      }
      JD(ss, Cs, ts, ks, os, Es, Ps, zs, hs, ps, xs) {
        Zs(ss, Os);
        const Ds = SC.lsQm(this.__wbg_ptr, ss.__wbg_ptr, Cs, ts, ks, os, Es, Ps, zs, hs, ps, xs);
        if (Ds[2]) throw fC(Ds[1]);
        return Ds[0]
      }
      YD() {
        const ss = SC.zZYD(this.__wbg_ptr);
        var Cs = Qs(ss[0], ss[1]).slice();
        return SC.hWDM(ss[0], 8 * ss[1], 8), Cs
      }
      dD() {
        return SC.yNT7(this.__wbg_ptr) >>> 0
      }
      eD() {
        return SC.OxQ7(this.__wbg_ptr) >>> 0
      }
      ND() {
        return SC.ACcc(this.__wbg_ptr) >>> 0
      }
      constructor(ss, Cs, ts, ks, os, Es, Ps, Os) {
        const zs = SC.zU4r(ss, Cs, ts, ks, os, Es, Ps, Os);
        if (zs[2]) throw fC(zs[1]);
        return this.__wbg_ptr = zs[0], Ls.register(this, this.__wbg_ptr, this), this
      }
      Cq(ss) {
        Zs(ss, ks);
        const Cs = SC.pp43(this.__wbg_ptr, ss.__wbg_ptr);
        if (Cs[2]) throw fC(Cs[1]);
        return Cs[0] >>> 0
      }
      tq(ss) {
        const Cs = SC.pq3P(this.__wbg_ptr, ss);
        if (Cs[1]) throw fC(Cs[0])
      }
      kq() {
        return SC.VbRj(this.__wbg_ptr) >>> 0
      }
      resume(ss, Cs) {
        Zs(ss, Os), Zs(Cs, ks);
        const ts = SC.jVjP(this.__wbg_ptr, ss.__wbg_ptr, Cs.__wbg_ptr);
        if (ts[2]) throw fC(ts[1]);
        return ts[0] >>> 0
      }
      zq(ss) {
        const Cs = SC.BWuP(this.__wbg_ptr, ss);
        if (Cs[1]) throw fC(Cs[0])
      }
      xq(ss, Cs) {
        Zs(Cs, ks);
        const ts = SC.A7AX(this.__wbg_ptr, ss, Cs.__wbg_ptr);
        if (ts[1]) throw fC(ts[0])
      }
      fq(ss) {
        const Cs = DC(ss, SC.sxNx),
          ts = uC,
          ks = SC.Forj(this.__wbg_ptr, Cs, ts);
        if (ks[1]) throw fC(ks[0])
      }
      ZD(ss, Cs, ts, ks, os, Es) {
        const Ps = SC.LUV5(this.__wbg_ptr, ss, Cs, ts, ks, os, Es);
        if (Ps[1]) throw fC(Ps[0])
      }
      QD(ss, Cs, ts, ks) {
        const os = pC(ss, SC.sxNx),
          Es = uC,
          Ps = DC(Cs, SC.sxNx),
          Os = uC,
          zs = DC(ts, SC.sxNx),
          hs = uC,
          ps = DC(ks, SC.sxNx),
          xs = uC,
          Ds = SC.Eipo(this.__wbg_ptr, os, Es, Ps, Os, zs, hs, ps, xs);
        if (Ds[1]) throw fC(Ds[0])
      }
      Tq(ss, Cs) {
        Zs(Cs, ks);
        const ts = SC.YWLR(this.__wbg_ptr, ss, Cs.__wbg_ptr);
        if (ts[1]) throw fC(ts[0])
      }
      jD(ss, Cs, ts) {
        const ks = SC.oSJy(this.__wbg_ptr, ss, Cs, ts);
        if (ks[1]) throw fC(ks[0])
      }
      wq(ss, Cs, ts, ks, os, Es, Ps, zs, hs, ps) {
        Zs(ss, Os);
        return SC.DKsZ(this.__wbg_ptr, ss.__wbg_ptr, Cs, ts, ks, os, Es, Ps, zs, hs, ps)
      }
    }
    Symbol.dispose && (Ps.prototype[Symbol.dispose] = Ps.prototype.free);
    class Os {
      static __wrap(ss) {
        const Cs = Object.create(Os.prototype);
        return Cs.__wbg_ptr = ss, gs.register(Cs, Cs.__wbg_ptr, Cs), Cs
      }
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, gs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        SC.LNbE(ss, 0)
      }
      Aq(ss) {
        const Cs = SC.rO9Z(this.__wbg_ptr, ss);
        if (Cs[2]) throw fC(Cs[1]);
        return Cs[0] >>> 0
      }
      Sq(ss, Cs, ts) {
        return SC.LJsW(this.__wbg_ptr, ss, Cs, ts)
      }
      uq(ss, Cs, ts) {
        return SC.Z4Pr(this.__wbg_ptr, ss, Cs, ts) >>> 0
      }
      nq(ss, Cs, ts, ks) {
        return 0 !== SC.z5YP(this.__wbg_ptr, ss, Cs, ts, ks)
      }
      vq() {
        SC.Tcyu(this.__wbg_ptr)
      }
      lq(ss) {
        const Cs = SC.JVXw(this.__wbg_ptr, ss);
        if (Cs[3]) throw fC(Cs[2]);
        var ts = Ys(Cs[0], Cs[1]).slice();
        return SC.hWDM(Cs[0], 1 * Cs[1], 1), ts
      }
      evict(ss, Cs) {
        return SC.xtVj(this.__wbg_ptr, ss, Cs) >>> 0
      }
      Vq() {
        SC.DHpm(this.__wbg_ptr)
      }
      Gq(ss, Cs, ts) {
        SC.dJ0S(this.__wbg_ptr, ss, Cs, ts)
      }
      aq(ss) {
        const Cs = SC.OHP8(this.__wbg_ptr, ss);
        if (Cs[1]) throw fC(Cs[0])
      }
      Fq() {
        return SC.y3LQ(this.__wbg_ptr) >>> 0
      }
      Bq() {
        return SC.gX71(this.__wbg_ptr) >>> 0
      }
      bq(ss, Cs, ts) {
        SC.dTEz(this.__wbg_ptr, ss, Cs, ts)
      }
      cq(ss, Cs, ts) {
        SC.Gan3(this.__wbg_ptr, ss, Cs, ts)
      }
      Kq() {
        return SC.JNCn(this.__wbg_ptr) >>> 0
      }
      Rq() {
        return SC.DEwC(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = SC.SWDu();
        return this.__wbg_ptr = ss, gs.register(this, this.__wbg_ptr, this), this
      }
      static Lq() {
        const ss = SC.PDLo();
        return Os.__wrap(ss)
      }
      Uq() {
        return SC.q4Ey(this.__wbg_ptr) >>> 0
      }
      yq() {
        return SC.ErtZ(this.__wbg_ptr) >>> 0
      }
      Wq(ss, Cs, ts, ks) {
        const os = SC.R1AG(this.__wbg_ptr, ss, Cs, ts, ks);
        if (os[1]) throw fC(os[0])
      }
      iq() {
        return SC.RORL(this.__wbg_ptr) >>> 0
      }
      rq() {
        return SC.x99z(this.__wbg_ptr) >>> 0
      }
      Zq(ss, Cs, ts, ks) {
        SC.Wv9L(this.__wbg_ptr, ss, Cs, ts, ks)
      }
      Qq(ss) {
        SC.uXBR(this.__wbg_ptr, ss)
      }
      Iq(ss) {
        const Cs = xC(ss, SC.sxNx),
          ts = uC;
        SC.z4U7(this.__wbg_ptr, Cs, ts)
      }
      dq(ss, Cs, ts, ks, os) {
        const Es = xC(Cs, SC.sxNx),
          Ps = uC,
          Os = pC(ts, SC.sxNx),
          zs = uC,
          hs = DC(ks, SC.sxNx),
          ps = uC,
          xs = SC.vd4f(this.__wbg_ptr, ss, Es, Ps, Os, zs, hs, ps, os);
        if (xs[1]) throw fC(xs[0])
      }
      Yq(ss, Cs, ts, ks) {
        const os = xC(ss, SC.sxNx),
          Es = uC,
          Ps = pC(Cs, SC.sxNx),
          Os = uC,
          zs = DC(ts, SC.sxNx),
          hs = uC,
          ps = xC(ks, SC.sxNx),
          xs = uC,
          Ds = SC.SYFx(this.__wbg_ptr, os, Es, Ps, Os, zs, hs, ps, xs);
        if (Ds[1]) throw fC(Ds[0])
      }
      jq(ss) {
        const Cs = xC(ss, SC.sxNx),
          ts = uC,
          ks = SC.pEO0(this.__wbg_ptr, Cs, ts);
        if (ks[1]) throw fC(ks[0])
      }
      sf() {
        return SC.SNnw(this.__wbg_ptr) >>> 0
      }
      Cf(ss) {
        const Cs = SC.H1PH(this.__wbg_ptr, ss);
        if (Cs[2]) throw fC(Cs[1]);
        return Cs[0] >>> 0
      }
      steer() {
        return SC.g4xe(this.__wbg_ptr) >>> 0
      }
      tf() {
        const ss = SC.ZU7P(this.__wbg_ptr);
        var Cs = Qs(ss[0], ss[1]).slice();
        return SC.hWDM(ss[0], 8 * ss[1], 8), Cs
      }
      kf() {
        return SC.Hrou(this.__wbg_ptr) >>> 0
      }
      Eq() {
        const ss = SC.iTzg(this.__wbg_ptr);
        var Cs, ts, ks = (Cs = ss[0], ts = ss[1], Cs >>>= 0, (null !== Ns && 0 !== Ns.byteLength || (Ns = new Int32Array(SC.memory.buffer)), Ns).subarray(Cs / 4, Cs / 4 + ts)).slice();
        return SC.hWDM(ss[0], 4 * ss[1], 4), ks
      }
    }
    Symbol.dispose && (Os.prototype[Symbol.dispose] = Os.prototype.free);
    class zs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Us.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        SC.VCGx(ss, 0)
      }
      Jx(ss) {
        const Cs = pC(ss, SC.sxNx),
          ts = uC,
          ks = SC.nfUN(this.__wbg_ptr, Cs, ts);
        if (ks[1]) throw fC(ks[0])
      }
      Ef() {
        return SC.oTKP(this.__wbg_ptr) >>> 0
      }
      Pf() {
        return SC.Zk2w(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = SC.yMxf();
        return this.__wbg_ptr = ss, Us.register(this, this.__wbg_ptr, this), this
      }
      run(ss, Cs) {
        Zs(ss, Os);
        const ts = SC.yefM(this.__wbg_ptr, ss.__wbg_ptr, Cs);
        if (ts[2]) throw fC(ts[1]);
        return ts[0] >>> 0
      }
      zf(ss) {
        const Cs = pC(ss, SC.sxNx),
          ts = uC;
        SC.YWmG(this.__wbg_ptr, Cs, ts)
      }
      hf(ss) {
        const Cs = pC(ss, SC.sxNx),
          ts = uC;
        SC.zw0e(this.__wbg_ptr, Cs, ts)
      }
    }
    Symbol.dispose && (zs.prototype[Symbol.dispose] = zs.prototype.free);
    class hs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ys.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        SC.w2Cd(ss, 0)
      }
      xf(ss, Cs) {
        const ts = xC(ss, SC.sxNx),
          ks = uC;
        return SC.A7jW(this.__wbg_ptr, ts, ks, Cs) >>> 0
      }
      Df(ss, Cs, ts) {
        Zs(ss, Os);
        const ks = xC(ts, SC.sxNx),
          os = uC,
          Es = SC.FL09(this.__wbg_ptr, ss.__wbg_ptr, Cs, ks, os);
        if (Es[2]) throw fC(Es[1]);
        return Es[0] >>> 0
      }
      pf(ss) {
        return SC.tGxM(this.__wbg_ptr, ss) >>> 0
      }
      constructor() {
        const ss = SC.oB01();
        return this.__wbg_ptr = ss, ys.register(this, this.__wbg_ptr, this), this
      }
      scan(ss, Cs) {
        Zs(ss, Os);
        const ts = SC.DuYu(this.__wbg_ptr, ss.__wbg_ptr, Cs);
        if (ts[2]) throw fC(ts[1]);
        return ts[0] >>> 0
      }
      Hf(ss) {
        const Cs = xC(ss, SC.sxNx),
          ts = uC;
        SC.b1Fd(this.__wbg_ptr, Cs, ts)
      }
      ff() {
        return SC.vrex(this.__wbg_ptr) >>> 0
      }
      qf() {
        return SC.BRtU(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (hs.prototype[Symbol.dispose] = hs.prototype.free);
    class ps {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ws.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        SC.X8H1(ss, 0)
      }
      Mf(ss) {
        const Cs = SC.L8qZ(this.__wbg_ptr, ss);
        if (Cs[2]) throw fC(Cs[1]);
        return Cs[0] >>> 0
      }
      compute(ss, Cs, ts, ks) {
        var os = zC(ks) ? 0 : qC(ks, SC.sxNx, SC.VMrR),
          Es = uC;
        const Ps = SC.hQsB(this.__wbg_ptr, ss, zC(Cs) ? Number.MAX_SAFE_INTEGER : Cs | 0, ts, os, Es);
        if (Ps[2]) throw fC(Ps[1]);
        return Ps[0] >>> 0
      }
      Xf(ss) {
        const Cs = qC(ss, SC.sxNx, SC.VMrR),
          ts = uC;
        SC.InHs(this.__wbg_ptr, Cs, ts)
      }
      Af() {
        return SC.hMyh(this.__wbg_ptr)
      }
      Sf(ss) {
        return SC.SchM(this.__wbg_ptr, ss) >>> 0
      }
      uf() {
        return SC.BPJJ(this.__wbg_ptr) >>> 0
      }
      vf() {
        return SC.IIBq(this.__wbg_ptr) >>> 0
      }
      lf(ss, Cs) {
        const ts = SC.l57H(this.__wbg_ptr, ss, Cs);
        if (ts[1]) throw fC(ts[0])
      }
      Vf() {
        return SC.XpfJ(this.__wbg_ptr) >>> 0
      }
      Gf() {
        return SC.Haeh(this.__wbg_ptr) >>> 0
      }
      af() {
        return SC.aws3(this.__wbg_ptr) >>> 0
      }
      wf(ss, Cs, ts) {
        const ks = pC(ss, SC.sxNx),
          os = uC,
          Es = pC(Cs, SC.sxNx),
          Ps = uC,
          Os = SC.umqs(this.__wbg_ptr, ks, os, Es, Ps, ts);
        if (Os[1]) throw fC(Os[0])
      }
      Bf() {
        return SC.Q21w(this.__wbg_ptr) >>> 0
      }
      mesh(ss, Cs, ts, ks, os) {
        const Es = SC.Cbaf(this.__wbg_ptr, ss, Cs, ts, ks, os);
        if (Es[2]) throw fC(Es[1]);
        return Es[0] >>> 0
      }
      constructor(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As) {
        const Ss = hC(ss, SC.sxNx),
          us = uC,
          ns = DC(Cs, SC.sxNx),
          vs = uC,
          ls = pC(ts, SC.sxNx),
          Vs = uC,
          Gs = xC(ks, SC.sxNx),
          as = uC,
          Fs = xC(os, SC.sxNx),
          Bs = uC,
          bs = pC(Es, SC.sxNx),
          cs = uC,
          Ks = pC(Ps, SC.sxNx),
          Rs = uC,
          Ls = DC(Os, SC.sxNx),
          gs = uC,
          Us = DC(zs, SC.sxNx),
          ys = uC,
          is = xC(hs, SC.sxNx),
          rs = uC;
        var Zs = zC(ps) ? 0 : hC(ps, SC.sxNx),
          Qs = uC;
        const Is = pC(xs, SC.sxNx),
          Ys = uC,
          ds = xC(Ds, SC.sxNx),
          es = uC;
        var Ns = zC(qs) ? 0 : xC(qs, SC.sxNx),
          ms = uC,
          sC = zC(fs) ? 0 : xC(fs, SC.sxNx),
          CC = uC;
        const tC = DC(Hs, SC.sxNx),
          kC = uC,
          oC = SC.B1kE(Ss, us, ns, vs, ls, Vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs, Ls, gs, Us, ys, is, rs, Zs, Qs, Is, Ys, ds, es, Ns, ms, sC, CC, tC, kC, Ts, Ms, ws, Xs, As);
        if (oC[2]) throw fC(oC[1]);
        return this.__wbg_ptr = oC[0], Ws.register(this, this.__wbg_ptr, this), this
      }
      Ff(ss, Cs) {
        const ts = pC(ss, SC.sxNx),
          ks = uC,
          os = SC.Hqk3(this.__wbg_ptr, ts, ks, Cs);
        if (os[3]) throw fC(os[2]);
        var Es = Ys(os[0], os[1]).slice();
        return SC.hWDM(os[0], 1 * os[1], 1), Es
      }
      bf(ss) {
        SC.Rg3k(this.__wbg_ptr, zC(ss) ? 16777215 : ss)
      }
      Kf(ss) {
        return SC.Nu34(this.__wbg_ptr, ss) >>> 0
      }
      Lf() {
        return SC.A7oy(this.__wbg_ptr) >>> 0
      }
      Rf() {
        const ss = SC.seW0(this.__wbg_ptr);
        if (ss[2]) throw fC(ss[1]);
        return 0 !== ss[0]
      }
      gf() {
        return SC.Dkza(this.__wbg_ptr) >>> 0
      }
      Uf() {
        return SC.GDOG(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (ps.prototype[Symbol.dispose] = ps.prototype.free);
    class xs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, is.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        SC.Rguk(ss, 0)
      }
      compute(ss, Cs, ts, ks) {
        var os = zC(ks) ? 0 : qC(ks, SC.sxNx, SC.VMrR),
          Es = uC;
        const Ps = SC.frXz(this.__wbg_ptr, ss, zC(Cs) ? Number.MAX_SAFE_INTEGER : Cs | 0, ts, os, Es);
        if (Ps[2]) throw fC(Ps[1]);
        return Ps[0] >>> 0
      }
      Xf(ss) {
        const Cs = qC(ss, SC.sxNx, SC.VMrR),
          ts = uC;
        SC.UZbU(this.__wbg_ptr, Cs, ts)
      }
      Gf() {
        return SC.RcHd(this.__wbg_ptr) >>> 0
      }
      af() {
        return SC.hXT3(this.__wbg_ptr) >>> 0
      }
      yf(ss) {
        const Cs = SC.X2Pw(this.__wbg_ptr, ss);
        if (Cs[2]) throw fC(Cs[1]);
        return Cs[0] >>> 0
      }
      constructor(ss, Cs, ts, ks, os, Es) {
        const Ps = hC(ss, SC.sxNx),
          Os = uC,
          zs = DC(Cs, SC.sxNx),
          hs = uC,
          ps = pC(ts, SC.sxNx),
          xs = uC,
          Ds = xC(ks, SC.sxNx),
          qs = uC,
          fs = SC.ccJx(Ps, Os, zs, hs, ps, xs, Ds, qs, os, Es);
        if (fs[2]) throw fC(fs[1]);
        return this.__wbg_ptr = fs[0], is.register(this, this.__wbg_ptr, this), this
      }
      Lf() {
        return SC.wTuF(this.__wbg_ptr) >>> 0
      }
      Rf() {
        const ss = SC.hUgj(this.__wbg_ptr);
        if (ss[2]) throw fC(ss[1]);
        return 0 !== ss[0]
      }
      gf() {
        return SC.UZl4(this.__wbg_ptr) >>> 0
      }
    }

    function Ds() {
      const ss = SC.yG3g();
      var Cs = Is(ss[0], ss[1]).slice();
      return SC.hWDM(ss[0], 4 * ss[1], 4), Cs
    }

    function qs(ss, Cs) {
      let ts, ks;
      try {
        const os = hC(ss, SC.sxNx),
          Es = uC,
          Ps = qC(Cs, SC.sxNx, SC.VMrR),
          Os = uC,
          zs = SC.bJw1(os, Es, Ps, Os);
        return ts = zs[0], ks = zs[1], ms(zs[0], zs[1])
      } finally {
        SC.hWDM(ts, ks, 1)
      }
    }

    function fs() {
      const ss = SC.daNT();
      var Cs = Is(ss[0], ss[1]).slice();
      return SC.hWDM(ss[0], 4 * ss[1], 4), Cs
    }

    function Hs(ss) {
      return 0 !== SC.oPfG(ss)
    }

    function Ts(ss, Cs) {
      const ts = qC(ss, SC.sxNx, SC.VMrR),
        ks = uC,
        os = SC.tEbC(ts, ks, Cs);
      if (os[1]) throw fC(os[0])
    }

    function Ms() {
      SC.MWPE()
    }

    function ws() {
      return SC.yN2P() >>> 0
    }

    function Xs(ss) {
      return 0 !== SC.MFAR(ss)
    }

    function As(ss) {
      return 0 !== SC.ITOx(ss)
    }

    function Ss(ss) {
      SC.mM4U(ss)
    }

    function us() {
      return SC.kZ2R() >>> 0
    }

    function ns() {
      return SC.QtSs() >>> 0
    }

    function vs() {
      return 0 !== SC.Np3t()
    }

    function ls() {
      const ss = SC.etux();
      var Cs = Is(ss[0], ss[1]).slice();
      return SC.hWDM(ss[0], 4 * ss[1], 4), Cs
    }

    function Vs() {
      const ss = SC.lq4P();
      var Cs = Is(ss[0], ss[1]).slice();
      return SC.hWDM(ss[0], 4 * ss[1], 4), Cs
    }

    function Gs() {
      const ss = SC.FpYY();
      var Cs = Is(ss[0], ss[1]).slice();
      return SC.hWDM(ss[0], 4 * ss[1], 4), Cs
    }

    function as() {
      return SC.zXTw() >>> 0
    }

    function Fs() {
      SC.QUuk()
    }

    function Bs() {
      let ss, Cs;
      try {
        const ts = SC.OwMw();
        return ss = ts[0], Cs = ts[1], ms(ts[0], ts[1])
      } finally {
        SC.hWDM(ss, Cs, 1)
      }
    }

    function bs(ss) {
      SC.MgI6(rs(ss))
    }

    function cs() {
      return {
        __proto__: null,
        D9AQ: {
          __proto__: null,
          ZHc0: function(ss, Cs) {
            return rs(Error(ms(ss, Cs)))
          },
          QtG9: function(ss, Cs) {
            throw new Error(ms(ss, Cs))
          },
          FRLZ: function(ss) {
            EC(ss).call()
          },
          XNHT: function(ss, Cs) {
            console.error(ms(ss, Cs))
          },
          owoq: function() {
            return performance.now()
          },
          TdTM: function(ss) {
            fC(ss)
          }
        }
      }
    }
    Symbol.dispose && (xs.prototype[Symbol.dispose] = xs.prototype.free);
    const Ks = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => SC.JiGB(ss, 1))),
      Rs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => SC.ghCi(ss, 1))),
      Ls = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => SC.JO9W(ss, 1))),
      gs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => SC.LNbE(ss, 1))),
      Us = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => SC.VCGx(ss, 1))),
      ys = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => SC.w2Cd(ss, 1))),
      Ws = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => SC.X8H1(ss, 1))),
      is = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => SC.Rguk(ss, 1)));

    function rs(ss) {
      OC === PC.length && PC.push(PC.length + 1);
      const Cs = OC;
      return OC = PC[Cs], PC[Cs] = ss, Cs
    }

    function Zs(ss, Cs) {
      if (!(ss instanceof Cs)) throw new Error(`expected instance of ${Cs.name}`)
    }

    function Qs(ss, Cs) {
      return ss >>>= 0, es().subarray(ss / 8, ss / 8 + Cs)
    }

    function Is(ss, Cs) {
      return ss >>>= 0, tC().subarray(ss / 4, ss / 4 + Cs)
    }

    function Ys(ss, Cs) {
      return ss >>>= 0, oC().subarray(ss / 1, ss / 1 + Cs)
    }
    let ds = null;

    function es() {
      return null !== ds && 0 !== ds.byteLength || (ds = new Float64Array(SC.memory.buffer)), ds
    }
    let Ns = null;

    function ms(ss, Cs) {
      return function(ss, Cs) {
        MC += Cs, MC >= TC && (HC = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), HC.decode(), MC = Cs);
        return HC.decode(oC().subarray(ss, ss + Cs))
      }(ss >>> 0, Cs)
    }
    let sC = null;
    let CC = null;

    function tC() {
      return null !== CC && 0 !== CC.byteLength || (CC = new Uint32Array(SC.memory.buffer)), CC
    }
    let kC = null;

    function oC() {
      return null !== kC && 0 !== kC.byteLength || (kC = new Uint8Array(SC.memory.buffer)), kC
    }

    function EC(ss) {
      return PC[ss]
    }
    let PC = new Array(1024).fill(void 0);
    PC.push(void 0, null, !0, !1);
    let OC = PC.length;

    function zC(ss) {
      return void 0 === ss || null === ss
    }

    function hC(ss, Cs) {
      const ts = Cs(2 * ss.length, 2) >>> 0;
      return (null !== sC && 0 !== sC.byteLength || (sC = new Uint16Array(SC.memory.buffer)), sC).set(ss, ts / 2), uC = ss.length, ts
    }

    function pC(ss, Cs) {
      const ts = Cs(4 * ss.length, 4) >>> 0;
      return tC().set(ss, ts / 4), uC = ss.length, ts
    }

    function xC(ss, Cs) {
      const ts = Cs(1 * ss.length, 1) >>> 0;
      return oC().set(ss, ts / 1), uC = ss.length, ts
    }

    function DC(ss, Cs) {
      const ts = Cs(8 * ss.length, 8) >>> 0;
      return es().set(ss, ts / 8), uC = ss.length, ts
    }

    function qC(ss, Cs, ts) {
      if (void 0 === ts) {
        const ts = wC.encode(ss),
          ks = Cs(ts.length, 1) >>> 0;
        return oC().subarray(ks, ks + ts.length).set(ts), uC = ts.length, ks
      }
      let ks = ss.length,
        os = Cs(ks, 1) >>> 0;
      const Es = oC();
      let Ps = 0;
      for (; Ps < ks; Ps++) {
        const Cs = ss.charCodeAt(Ps);
        if (Cs > 127) break;
        Es[os + Ps] = Cs
      }
      if (Ps !== ks) {
        0 !== Ps && (ss = ss.slice(Ps)), os = ts(os, ks, ks = Ps + 3 * ss.length, 1) >>> 0;
        const Cs = oC().subarray(os + Ps, os + ks);
        Ps += wC.encodeInto(ss, Cs).written, os = ts(os, ks, Ps, 1) >>> 0
      }
      return uC = Ps, os
    }

    function fC(ss) {
      const Cs = EC(ss);
      return function(ss) {
        ss < 1028 || (PC[ss] = OC, OC = ss)
      }(ss), Cs
    }
    let HC = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    HC.decode();
    const TC = 2146435072;
    let MC = 0;
    const wC = new TextEncoder;
    "encodeInto" in wC || (wC.encodeInto = function(ss, Cs) {
      const ts = wC.encode(ss);
      return Cs.set(ts), {
        read: ss.length,
        written: ts.length
      }
    });
    let XC, AC, SC, uC = 0;

    function nC(ss, Cs) {
      return AC = ss, SC = ss.exports, XC = Cs, ds = null, Ns = null, sC = null, CC = null, kC = null, SC.g8hj(), SC
    }

    function vC(ss) {
      if (void 0 !== SC) return SC;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Cs = cs();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return nC(new WebAssembly.Instance(ss, Cs), ss)
    }
    async function lC(ss) {
      if (void 0 !== SC) return SC;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Cs = cs();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: ts,
        module: ks
      } = await async function(ss, Cs) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, Cs)
          } catch (ts) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw ts;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", ts)
          }
          const ks = await ss.arrayBuffer();
          return await WebAssembly.instantiate(ks, Cs)
        } {
          const ts = await WebAssembly.instantiate(ss, Cs);
          return ts instanceof WebAssembly.Instance ? {
            instance: ts,
            module: ss
          } : ts
        }
      }(await ss, Cs);
      return nC(ts, ks)
    }
  },
  38826: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      c: () => Os,
      e: () => zs
    });
    var ks = ts(38835),
      os = ts(2822),
      Es = ts(38844);
    const Ps = {
      name: os.c,
      url: () => new ts.U(ts(38865)),
      init: ks.default,
      bindings: ks
    };

    function Os() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps,
        Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps,
        ts = arguments.length > 2 ? arguments[2] : void 0;
      return (0, Es.p)(ss, Cs, ts)
    }

    function zs(ss) {
      return (0, os.L)((() => ss), ks, Ps)
    }
  },
  38821: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return new Error(`${ss}: ${Cs instanceof Error?`${Cs.name}: ${Cs.message}`:String(Cs)}`, {
        cause: Cs
      })
    }
    ts.d(Cs, {
      e: () => ks
    })
  },
  38815: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      d: () => zs
    });
    var ks = ts(2829),
      os = ts(8556),
      Es = ts(38821);

    function Ps() {
      return new URL(new ts.U(ts(38823)).href, globalThis.location?.href).href
    }
    let Os = null;

    function zs() {
      return Os ??= (async () => (0, ks.I)(new URL(Ps()), (0, os.d)("bloxd_wasm_textures")))().catch((ss => {
        throw (0, Es.e)((0, ks.N)(ss), ss)
      })), Os
    }
  },
  38802: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      h: () => Es,
      k: () => zs,
      m: () => Ps,
      p: () => os
    });
    const ks = /^alloc_failed (\d+) bytes$/;

    function os(ss, Cs) {
      return Es(ss, Cs) ? `trap=alloc_failed ${Cs} bytes` : `trap=${ss}`
    }

    function Es(ss, Cs) {
      return "unreachable" === ss && Cs > 0
    }

    function Ps(ss, Cs, ts) {
      const ks = function(ss) {
        return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recursion/i.test(ss.message) ? "stack_overflow" : "js_error"
      }(ss);
      if ("unreachable" !== ks) return {
        kind: ks,
        panic: null,
        refusedBytes: 0
      };
      const os = Cs(),
        Es = ts();
      return {
        kind: ks,
        panic: Es > 0 ? null : os,
        refusedBytes: Es
      }
    }
    const Os = 300;

    function zs(ss) {
      return ss.replace(/\s*\n\s*/g, " / ").slice(0, Os)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);