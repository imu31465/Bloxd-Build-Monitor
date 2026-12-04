export const id = 237;
export const ids = [236, 237];
export const modules = {
  36240: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CAPPED_COUNTS_VISIT_CAP: () => Ys,
      reportCappedWasmFailure: () => vs,
      reportUncappedWasmFailure: () => gs,
      reportWasmCrash: () => as,
      reportWasmFailure: () => bs
    });
    var Ps = qs(2168);

    function as(ss) {
      (0, Ps.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const Ys = Ps.MAX_ERRORS_PER_VISIT - 4;

    function bs(ss, Ms, qs, as) {
      (0, Ps.reportClientError)(ss, Ms, qs, !1, Ps.MAX_ERRORS_PER_VISIT, {
        context: as
      })
    }

    function gs(ss, Ms, qs, as) {
      (0, Ps.reportClientError)(ss, Ms, qs, !1, 1 / 0, {
        context: as
      })
    }

    function vs(ss, Ms, qs, as) {
      (0, Ps.reportClientError)(ss, Ms, qs, !1, Ys, {
        context: as
      })
    }
  },
  38648: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ws,
      e: () => Ss,
      f: () => ps,
      j: () => Es
    });
    var Ps = qs(38664),
      as = qs(2794),
      Ys = qs(38682),
      bs = qs(2797),
      gs = qs(36240),
      vs = qs(2191),
      Fs = qs(4617),
      zs = qs(5075),
      Xs = qs(5069),
      ds = qs(38657),
      os = qs(2168),
      Bs = qs(38660),
      Os = qs(38662),
      is = qs(2788);
    let Ds = !1;
    const ts = 40;
    var Gs = qs(1003),
      Zs = qs(5384);
    const Us = "bloxdWasmFailureReported";

    function Qs() {
      return "undefined" === typeof WebAssembly
    }

    function Ws() {
      return (0, Ps.f)()
    }

    function Es() {
      if (Qs()) return "this browser has no WebAssembly";
      const ss = (0, as.t)();
      return "compile" === ss || "instantiate" === ss ? `the core wasm didn't load here (${(0,as.k)()})` : null
    }
    async function cs(ss) {
      return await (0, Gs.r)(), await (0, Ys.g)(Ys.d, void 0, ss)
    }

    function Ss() {
      Qs() || (0, Zs.h)((() => {
        cs()
      }))
    }

    function ps() {
      if (Qs()) return async () => ((0, Fs.h)("unsupported", 0), Hs("unsupported", "This browser has no WebAssembly"), !1);
      const ss = {
        reloadFailedDownload: !0
      };
      return cs(ss), async () => {
        var Ms;
        const qs = performance.now();
        await cs(ss);
        const Ps = (performance.now() - qs) / 1e3;
        if ((0, as.T)()) return (0, Fs.h)("ready", Ps), Ds || (Ds = !0, (0, as.Z)((() => {
          if ("call" !== (0, as.t)()) return;
          const ss = (0, as.q)(),
            Ms = (0, ds.l)(ss, as.H, as.gb),
            qs = (0, as.A)().buffer.byteLength,
            Ps = (0, ds.e)(Ms.kind, Ms.refusedBytes),
            Ys = Ps ? "alloc_failed" : Ms.kind,
            bs = (0, Bs.i)(qs),
            gs = Ps ? `_r${Math.floor(Math.log2(Ms.refusedBytes))}` : "",
            vs = (0, is.d)();
          null === vs && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const Fs = new Error((0, Os.c)(ss, qs, Ms));
          if (ss instanceof Error && void 0 !== ss.stack) {
            const Ms = ss.stack.split("\n"),
              qs = Ms.length > ts ? [...Ms.slice(0, ts / 2), ...Ms.slice(-ts / 2)] : Ms;
            Fs.stack = qs.join("\n")
          }(0, os.reportClientError)("wasm_load", Fs, `wasm_call_${Ys}_${null!==vs&&void 0!==vs?vs:"unnamed"}_m${bs}${gs}`)
        }))), (0, bs.L)(Ys.d.url()) && (0, vs.d)((() => {
          (0, gs.reportCappedWasmFailure)("wasm_load", zs.d.message, zs.d.code)
        })), !0;
        const Gs = Xs.d[null !== (Ms = (0, as.t)()) && void 0 !== Ms ? Ms : "call"];
        return (0, Fs.h)(Gs, Ps), Hs(Gs, (0, as.k)()), !1
      }
    }

    function Hs(ss, Ms) {
      (0, Xs.g)(Us, `Bloxd wasm ${ss}, so the game can't start: ${Ms}`, Ms, ss)
    }
  },
  38662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => Fs,
      h: () => bs,
      l: () => Xs
    });
    var Ps = qs(38657),
      as = qs(9);
    const Ys = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function bs(ss) {
      if (ss instanceof WebAssembly.RuntimeError) return !0;
      const Ms = ss instanceof Error ? ss.stack : void 0;
      return "string" === typeof Ms && Ys.test(Ms)
    }

    function gs(ss, Ms, qs) {
      var as;
      const bs = ss instanceof Error ? ss.name : "thrown",
        gs = (ss instanceof Error && null !== (as = ss.stack) && void 0 !== as ? as : "").split("\n").filter((ss => Ys.test(ss))).slice(0, 8).map((ss => ss.trim())),
        vs = null === Ms ? "wasm memory unknown" : `wasm memory ${Math.round(Ms/2**20)} MB`,
        Fs = null === qs.panic ? "" : `, panic: ${(0,Ps.h)(qs.panic)}`,
        zs = `${bs}: ${ss instanceof Error?ss.message:String(ss)}`;
      return `${(0,Ps.o)(qs.kind,qs.refusedBytes)} ${zs} (${vs})${Fs}${gs.length>0?` | ${gs.join(" < ")}`:""}`
    }
    const vs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Fs(ss) {
      var Ms;
      let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ss instanceof Error) || !vs.test(ss.message)) return {};
      if (!("detached" in qs)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, as.W)(null === (Ms = (0, as.O)(qs, "detached")) || void 0 === Ms ? void 0 : Ms.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const zs = 500;

    function Xs(ss) {
      let Ms = "[object Object]";
      try {
        Ms = String(ss)
      } catch {}
      if ("[object Object]" !== Ms) return Ms;
      try {
        var qs, Ps;
        return null !== (qs = null === (Ps = JSON.stringify(ss)) || void 0 === Ps ? void 0 : Ps.slice(0, zs)) && void 0 !== qs ? qs : Ms
      } catch {
        return Ms
      }
    }
  },
  38711: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bloxd_wasm_bg.df4ef86b860d387f91b3.wasm"
  },
  38673: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bloxd_wasm_textures_bg.180e09169c163a697094.wasm"
  },
  38687: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      ns: () => Ps,
      EnvelopeKind: () => as,
      fs: () => Ys,
      PhysicsEngine: () => bs,
      pq: () => gs,
      VP: () => vs,
      Za: () => Fs,
      eg: () => zs,
      wg: () => Xs,
      OF: () => ds,
      UX: () => os,
      QX: () => Bs,
      WX: () => Os,
      EX: () => is,
      default: () => EM,
      initSync: () => WM,
      cX: () => Ds,
      SX: () => ts,
      pX: () => Gs,
      HX: () => Zs,
      KX: () => Us,
      IX: () => Qs,
      kX: () => Ws,
      xX: () => Es,
      LX: () => cs,
      TX: () => Ss,
      lX: () => ps,
      AX: () => Hs,
      fX: () => Ks,
      RX: () => ns,
      yX: () => Is
    });
    class Ps {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, xs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ZM.CD53(ss, 0)
      }
      CX() {
        const ss = ZM.HmFm(this.__wbg_ptr);
        if (ss[2]) throw BM(ss[1]);
        return ss[0] >>> 0
      }
      capacity() {
        return ZM.JRxF(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = ZM.gD6X();
        return this.__wbg_ptr = ss, xs.register(this, this.__wbg_ptr, this), this
      }
      eX() {
        return ZM.Q7eG(this.__wbg_ptr) >>> 0
      }
      hX(ss) {
        const Ms = ZM.PXMu(this.__wbg_ptr, ss);
        if (Ms[2]) throw BM(Ms[1]);
        return Ms[0] >>> 0
      }
      NX(ss) {
        const Ms = ZM.dGNF(this.__wbg_ptr, ss);
        if (Ms[2]) throw BM(Ms[1]);
        return Ms[0] >>> 0
      }
    }
    Symbol.dispose && (Ps.prototype[Symbol.dispose] = Ps.prototype.free);
    const as = Object.freeze({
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
    class Ys {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ls.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ZM.xFoW(ss, 0)
      }
      wX(ss, Ms) {
        const qs = ZM.Iuzo(this.__wbg_ptr, ss, Ms);
        if (qs[2]) throw BM(qs[1]);
        return qs[0] >>> 0
      }
      rX(ss) {
        const Ms = ZM.ff1x(this.__wbg_ptr, ss);
        if (Ms[2]) throw BM(Ms[1]);
        return Ms[0] >>> 0
      }
      jX() {
        ZM.dTsE(this.__wbg_ptr)
      }
      static mX() {
        return ZM.bdCY() >>> 0
      }
      sd() {
        return ZM.z7Bg(this.__wbg_ptr) >>> 0
      }
      Md() {
        const ss = ZM.F6Fg(this.__wbg_ptr);
        return 0 === ss[0] ? void 0 : ss[1]
      }
      qd() {
        return ZM.Now9(this.__wbg_ptr) >>> 0
      }
      Pd() {
        return ZM.omln(this.__wbg_ptr) >>> 0
      }
      static VX() {
        return ZM.TSgF() >>> 0
      }
      constructor() {
        const ss = ZM.TKfh();
        return this.__wbg_ptr = ss, Ls.register(this, this.__wbg_ptr, this), this
      }
      Yd() {
        return ZM.i6DZ(this.__wbg_ptr) >>> 0
      }
      bd() {
        return ZM.qkWt(this.__wbg_ptr) >>> 0
      }
      vd() {
        return ZM.Ham2(this.__wbg_ptr) >>> 0
      }
      uX(ss) {
        return ZM.L5nI(this.__wbg_ptr, ss) >>> 0
      }
      reserve(ss, Ms) {
        const qs = ZM.fdsL(this.__wbg_ptr, ss, Ms);
        if (qs[1]) throw BM(qs[0])
      }
      Xd(ss, Ms) {
        const qs = zM(ss, ZM.A96r),
          Ps = UM;
        ZM.W3Wi(this.__wbg_ptr, qs, Ps, Ms)
      }
      text() {
        let ss, Ms;
        try {
          const qs = ZM.cQHj(this.__wbg_ptr);
          return ss = qs[0], Ms = qs[1], ms(qs[0], qs[1])
        } finally {
          ZM.vvJO(ss, Ms, 1)
        }
      }
    }
    Symbol.dispose && (Ys.prototype[Symbol.dispose] = Ys.prototype.free);
    class bs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ts.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ZM.E37M(ss, 0)
      }
      od(ss, Ms) {
        es(Ms, Ps);
        const qs = ZM.gVFV(this.__wbg_ptr, ss, Ms.__wbg_ptr);
        if (qs[2]) throw BM(qs[1]);
        return qs[0] >>> 0
      }
      Bd() {
        const ss = ZM.cUUf(this.__wbg_ptr);
        if (ss[1]) throw BM(ss[0])
      }
      td(ss, Ms, qs, Ps, as, Ys, bs, vs, Fs, zs, Xs) {
        es(ss, gs);
        const ds = ZM.MeUo(this.__wbg_ptr, ss.__wbg_ptr, Ms, qs, Ps, as, Ys, bs, vs, Fs, zs, Xs);
        if (ds[2]) throw BM(ds[1]);
        return ds[0]
      }
      Gd() {
        const ss = ZM.yVMV(this.__wbg_ptr);
        var Ms = hs(ss[0], ss[1]).slice();
        return ZM.vvJO(ss[0], 8 * ss[1], 8), Ms
      }
      Zd() {
        return ZM.bbQZ(this.__wbg_ptr) >>> 0
      }
      Ud() {
        return ZM.jIHN(this.__wbg_ptr) >>> 0
      }
      Qd() {
        return ZM.odkO(this.__wbg_ptr) >>> 0
      }
      constructor(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        const vs = ZM.SjIx(ss, Ms, qs, Ps, as, Ys, bs, gs);
        if (vs[2]) throw BM(vs[1]);
        return this.__wbg_ptr = vs[0], Ts.register(this, this.__wbg_ptr, this), this
      }
      Sd(ss) {
        es(ss, Ps);
        const Ms = ZM.dRZp(this.__wbg_ptr, ss.__wbg_ptr);
        if (Ms[2]) throw BM(Ms[1]);
        return Ms[0] >>> 0
      }
      pd(ss) {
        const Ms = ZM.uezo(this.__wbg_ptr, ss);
        if (Ms[1]) throw BM(Ms[0])
      }
      Hd() {
        return ZM.WWaZ(this.__wbg_ptr) >>> 0
      }
      resume(ss, Ms) {
        es(ss, gs), es(Ms, Ps);
        const qs = ZM.gzWC(this.__wbg_ptr, ss.__wbg_ptr, Ms.__wbg_ptr);
        if (qs[2]) throw BM(qs[1]);
        return qs[0] >>> 0
      }
      Ld(ss) {
        const Ms = ZM.H6Dx(this.__wbg_ptr, ss);
        if (Ms[1]) throw BM(Ms[0])
      }
      Ad(ss, Ms) {
        es(Ms, Ps);
        const qs = ZM.H4qV(this.__wbg_ptr, ss, Ms.__wbg_ptr);
        if (qs[1]) throw BM(qs[0])
      }
      yd(ss) {
        const Ms = dM(ss, ZM.A96r),
          qs = UM,
          Ps = ZM.dprY(this.__wbg_ptr, Ms, qs);
        if (Ps[1]) throw BM(Ps[0])
      }
      Jd(ss, Ms, qs, Ps, as, Ys) {
        const bs = ZM.oeK8(this.__wbg_ptr, ss, Ms, qs, Ps, as, Ys);
        if (bs[1]) throw BM(bs[0])
      }
      Dd(ss, Ms, qs, Ps) {
        const as = zM(ss, ZM.A96r),
          Ys = UM,
          bs = dM(Ms, ZM.A96r),
          gs = UM,
          vs = dM(qs, ZM.A96r),
          Fs = UM,
          zs = dM(Ps, ZM.A96r),
          Xs = UM,
          ds = ZM.Qlj5(this.__wbg_ptr, as, Ys, bs, gs, vs, Fs, zs, Xs);
        if (ds[1]) throw BM(ds[0])
      }
      hd(ss, Ms) {
        es(Ms, Ps);
        const qs = ZM.tWpQ(this.__wbg_ptr, ss, Ms.__wbg_ptr);
        if (qs[1]) throw BM(qs[0])
      }
      Ed(ss, Ms, qs) {
        const Ps = ZM.b5kr(this.__wbg_ptr, ss, Ms, qs);
        if (Ps[1]) throw BM(Ps[0])
      }
      ud(ss, Ms, qs, Ps, as, Ys, bs, vs, Fs, zs) {
        es(ss, gs);
        return ZM.MpH0(this.__wbg_ptr, ss.__wbg_ptr, Ms, qs, Ps, as, Ys, bs, vs, Fs, zs)
      }
    }
    Symbol.dispose && (bs.prototype[Symbol.dispose] = bs.prototype.free);
    class gs {
      static __wrap(ss) {
        const Ms = Object.create(gs.prototype);
        return Ms.__wbg_ptr = ss, ls.register(Ms, Ms.__wbg_ptr, Ms), Ms
      }
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ls.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ZM.egqh(ss, 0)
      }
      wd(ss) {
        const Ms = ZM.XEuo(this.__wbg_ptr, ss);
        if (Ms[2]) throw BM(Ms[1]);
        return Ms[0] >>> 0
      }
      rd(ss, Ms, qs) {
        return ZM.IX4N(this.__wbg_ptr, ss, Ms, qs)
      }
      jd(ss, Ms, qs) {
        return ZM.F8ry(this.__wbg_ptr, ss, Ms, qs) >>> 0
      }
      Mo(ss, Ms, qs, Ps) {
        return 0 !== ZM.Sv8Z(this.__wbg_ptr, ss, Ms, qs, Ps)
      }
      qo() {
        ZM.en7g(this.__wbg_ptr)
      }
      Po(ss) {
        const Ms = ZM.JZte(this.__wbg_ptr, ss);
        if (Ms[3]) throw BM(Ms[2]);
        var qs = us(Ms[0], Ms[1]).slice();
        return ZM.vvJO(Ms[0], 1 * Ms[1], 1), qs
      }
      evict(ss, Ms) {
        return ZM.VpxX(this.__wbg_ptr, ss, Ms) >>> 0
      }
      ao() {
        ZM.aBSJ(this.__wbg_ptr)
      }
      Yo(ss, Ms, qs) {
        ZM.sFw1(this.__wbg_ptr, ss, Ms, qs)
      }
      bo(ss) {
        const Ms = ZM.oiQt(this.__wbg_ptr, ss);
        if (Ms[1]) throw BM(Ms[0])
      }
      vo() {
        return ZM.rNez(this.__wbg_ptr) >>> 0
      }
      Fo() {
        return ZM.aD3p(this.__wbg_ptr) >>> 0
      }
      zo(ss, Ms, qs) {
        ZM.WxgV(this.__wbg_ptr, ss, Ms, qs)
      }
      Xo(ss, Ms, qs) {
        ZM.GMWT(this.__wbg_ptr, ss, Ms, qs)
      }
      oo() {
        return ZM.VUhT(this.__wbg_ptr) >>> 0
      }
      Bo() {
        return ZM.exCj(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = ZM.I6EE();
        return this.__wbg_ptr = ss, ls.register(this, this.__wbg_ptr, this), this
      }
      static Oo() {
        const ss = ZM.sm8o();
        return gs.__wrap(ss)
      }
      Jo() {
        return ZM.g7NO(this.__wbg_ptr) >>> 0
      }
      Do() {
        return ZM.rghW(this.__wbg_ptr) >>> 0
      }
      Go(ss, Ms, qs, Ps) {
        const as = ZM.pU4o(this.__wbg_ptr, ss, Ms, qs, Ps);
        if (as[1]) throw BM(as[0])
      }
      Zo() {
        return ZM.fQyC(this.__wbg_ptr) >>> 0
      }
      Uo() {
        return ZM.CzjH(this.__wbg_ptr) >>> 0
      }
      Qo(ss, Ms, qs, Ps) {
        ZM.iWZ5(this.__wbg_ptr, ss, Ms, qs, Ps)
      }
      Wo(ss) {
        ZM.yKjn(this.__wbg_ptr, ss)
      }
      po(ss) {
        const Ms = XM(ss, ZM.A96r),
          qs = UM;
        ZM.VqFY(this.__wbg_ptr, Ms, qs)
      }
      Ko(ss, Ms, qs, Ps, as) {
        const Ys = XM(Ms, ZM.A96r),
          bs = UM,
          gs = zM(qs, ZM.A96r),
          vs = UM,
          Fs = dM(Ps, ZM.A96r),
          zs = UM,
          Xs = ZM.YUdF(this.__wbg_ptr, ss, Ys, bs, gs, vs, Fs, zs, as);
        if (Xs[1]) throw BM(Xs[0])
      }
      Ho(ss, Ms, qs, Ps) {
        const as = XM(ss, ZM.A96r),
          Ys = UM,
          bs = zM(Ms, ZM.A96r),
          gs = UM,
          vs = dM(qs, ZM.A96r),
          Fs = UM,
          zs = XM(Ps, ZM.A96r),
          Xs = UM,
          ds = ZM.pylx(this.__wbg_ptr, as, Ys, bs, gs, vs, Fs, zs, Xs);
        if (ds[1]) throw BM(ds[0])
      }
      Lo(ss) {
        const Ms = XM(ss, ZM.A96r),
          qs = UM,
          Ps = ZM.JwqD(this.__wbg_ptr, Ms, qs);
        if (Ps[1]) throw BM(Ps[0])
      }
      Ao() {
        return ZM.Ah4M(this.__wbg_ptr) >>> 0
      }
      fo(ss) {
        const Ms = ZM.TK2X(this.__wbg_ptr, ss);
        if (Ms[2]) throw BM(Ms[1]);
        return Ms[0] >>> 0
      }
      steer() {
        return ZM.vVxk(this.__wbg_ptr) >>> 0
      }
      Ro() {
        const ss = ZM.DRJE(this.__wbg_ptr);
        var Ms = hs(ss[0], ss[1]).slice();
        return ZM.vvJO(ss[0], 8 * ss[1], 8), Ms
      }
      yo() {
        return ZM.SHxA(this.__wbg_ptr) >>> 0
      }
      Id() {
        const ss = ZM.eDG4(this.__wbg_ptr);
        var Ms, qs, Ps = (Ms = ss[0], qs = ss[1], Ms >>>= 0, (null !== rs && 0 !== rs.byteLength || (rs = new Int32Array(ZM.memory.buffer)), rs).subarray(Ms / 4, Ms / 4 + qs)).slice();
        return ZM.vvJO(ss[0], 4 * ss[1], 4), Ps
      }
    }
    Symbol.dispose && (gs.prototype[Symbol.dispose] = gs.prototype.free);
    class vs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, As.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ZM.xbf6(ss, 0)
      }
      vX(ss) {
        const Ms = zM(ss, ZM.A96r),
          qs = UM,
          Ps = ZM.bngR(this.__wbg_ptr, Ms, qs);
        if (Ps[1]) throw BM(Ps[0])
      }
      Co() {
        return ZM.oUCI(this.__wbg_ptr) >>> 0
      }
      eo() {
        return ZM.pjdA(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = ZM.v501();
        return this.__wbg_ptr = ss, As.register(this, this.__wbg_ptr, this), this
      }
      run(ss, Ms) {
        es(ss, gs);
        const qs = ZM.TdA9(this.__wbg_ptr, ss.__wbg_ptr, Ms);
        if (qs[2]) throw BM(qs[1]);
        return qs[0] >>> 0
      }
      ho(ss) {
        const Ms = zM(ss, ZM.A96r),
          qs = UM;
        ZM.oqXg(this.__wbg_ptr, Ms, qs)
      }
      uo(ss) {
        const Ms = zM(ss, ZM.A96r),
          qs = UM;
        ZM.xVka(this.__wbg_ptr, Ms, qs)
      }
    }
    Symbol.dispose && (vs.prototype[Symbol.dispose] = vs.prototype.free);
    class Fs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, fs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ZM.vafB(ss, 0)
      }
      wo(ss, Ms) {
        const qs = XM(ss, ZM.A96r),
          Ps = UM;
        return ZM.qfNu(this.__wbg_ptr, qs, Ps, Ms) >>> 0
      }
      ro(ss, Ms, qs) {
        es(ss, gs);
        const Ps = XM(qs, ZM.A96r),
          as = UM,
          Ys = ZM.lW0M(this.__wbg_ptr, ss.__wbg_ptr, Ms, Ps, as);
        if (Ys[2]) throw BM(Ys[1]);
        return Ys[0] >>> 0
      }
      Vo(ss) {
        return ZM.lulk(this.__wbg_ptr, ss) >>> 0
      }
      constructor() {
        const ss = ZM.gOmh();
        return this.__wbg_ptr = ss, fs.register(this, this.__wbg_ptr, this), this
      }
      scan(ss, Ms) {
        es(ss, gs);
        const qs = ZM.PC8t(this.__wbg_ptr, ss.__wbg_ptr, Ms);
        if (qs[2]) throw BM(qs[1]);
        return qs[0] >>> 0
      }
      qB(ss) {
        const Ms = XM(ss, ZM.A96r),
          qs = UM;
        ZM.JkTB(this.__wbg_ptr, Ms, qs)
      }
      sB() {
        return ZM.H3Fu(this.__wbg_ptr) >>> 0
      }
      jo() {
        return ZM.EcV8(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Fs.prototype[Symbol.dispose] = Fs.prototype.free);
    class zs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Rs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ZM.Cn2u(ss, 0)
      }
      aB(ss) {
        const Ms = ZM.cpzr(this.__wbg_ptr, ss);
        if (Ms[2]) throw BM(Ms[1]);
        return Ms[0] >>> 0
      }
      compute(ss, Ms, qs, Ps) {
        var as = vM(Ps) ? 0 : oM(Ps, ZM.A96r, ZM.MU2x),
          Ys = UM;
        const bs = ZM.g2v0(this.__wbg_ptr, ss, vM(Ms) ? Number.MAX_SAFE_INTEGER : Ms | 0, qs, as, Ys);
        if (bs[2]) throw BM(bs[1]);
        return bs[0] >>> 0
      }
      bB(ss) {
        const Ms = oM(ss, ZM.A96r, ZM.MU2x),
          qs = UM;
        ZM.egg7(this.__wbg_ptr, Ms, qs)
      }
      gB() {
        return ZM.EpWe(this.__wbg_ptr)
      }
      vB(ss) {
        return ZM.F9DI(this.__wbg_ptr, ss) >>> 0
      }
      FB() {
        return ZM.Gwva(this.__wbg_ptr) >>> 0
      }
      zB() {
        return ZM.G9QH(this.__wbg_ptr) >>> 0
      }
      XB(ss, Ms) {
        const qs = ZM.WQpb(this.__wbg_ptr, ss, Ms);
        if (qs[1]) throw BM(qs[0])
      }
      dB() {
        return ZM.VNDI(this.__wbg_ptr) >>> 0
      }
      oB() {
        return ZM.WTIx(this.__wbg_ptr) >>> 0
      }
      BB() {
        return ZM.PuHp(this.__wbg_ptr) >>> 0
      }
      YB(ss, Ms, qs) {
        const Ps = zM(ss, ZM.A96r),
          as = UM,
          Ys = zM(Ms, ZM.A96r),
          bs = UM,
          gs = ZM.Ky4Z(this.__wbg_ptr, Ps, as, Ys, bs, qs);
        if (gs[1]) throw BM(gs[0])
      }
      JB() {
        return ZM.c2xQ(this.__wbg_ptr) >>> 0
      }
      mesh(ss, Ms, qs, Ps, as) {
        const Ys = ZM.dyYV(this.__wbg_ptr, ss, Ms, qs, Ps, as);
        if (Ys[2]) throw BM(Ys[1]);
        return Ys[0] >>> 0
      }
      constructor(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs) {
        const Us = FM(ss, ZM.A96r),
          Qs = UM,
          Ws = dM(Ms, ZM.A96r),
          Es = UM,
          cs = zM(qs, ZM.A96r),
          Ss = UM,
          ps = XM(Ps, ZM.A96r),
          Hs = UM,
          Ks = XM(as, ZM.A96r),
          ns = UM,
          Is = zM(Ys, ZM.A96r),
          ks = UM,
          xs = zM(bs, ZM.A96r),
          Ls = UM,
          Ts = dM(gs, ZM.A96r),
          ls = UM,
          As = dM(vs, ZM.A96r),
          fs = UM,
          ys = XM(Fs, ZM.A96r),
          Cs = UM;
        var es = vM(zs) ? 0 : FM(zs, ZM.A96r),
          hs = UM;
        const Ns = zM(Xs, ZM.A96r),
          us = UM,
          Vs = XM(ds, ZM.A96r),
          ws = UM;
        var rs = vM(os) ? 0 : XM(os, ZM.A96r),
          ms = UM,
          sM = vM(Bs) ? 0 : XM(Bs, ZM.A96r),
          MM = UM;
        const qM = dM(Os, ZM.A96r),
          PM = UM,
          aM = ZM.dwPN(Us, Qs, Ws, Es, cs, Ss, ps, Hs, Ks, ns, Is, ks, xs, Ls, Ts, ls, As, fs, ys, Cs, es, hs, Ns, us, Vs, ws, rs, ms, sM, MM, qM, PM, is, Ds, ts, Gs, Zs);
        if (aM[2]) throw BM(aM[1]);
        return this.__wbg_ptr = aM[0], Rs.register(this, this.__wbg_ptr, this), this
      }
      OB(ss, Ms) {
        const qs = zM(ss, ZM.A96r),
          Ps = UM,
          as = ZM.Exe0(this.__wbg_ptr, qs, Ps, Ms);
        if (as[3]) throw BM(as[2]);
        var Ys = us(as[0], as[1]).slice();
        return ZM.vvJO(as[0], 1 * as[1], 1), Ys
      }
      iB(ss) {
        ZM.sVVb(this.__wbg_ptr, vM(ss) ? 16777215 : ss)
      }
      DB(ss) {
        return ZM.Ut9O(this.__wbg_ptr, ss) >>> 0
      }
      GB() {
        return ZM.HpyE(this.__wbg_ptr) >>> 0
      }
      tB() {
        const ss = ZM.cPmY(this.__wbg_ptr);
        if (ss[2]) throw BM(ss[1]);
        return 0 !== ss[0]
      }
      ZB() {
        return ZM.CHsk(this.__wbg_ptr) >>> 0
      }
      UB() {
        return ZM.SHDX(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (zs.prototype[Symbol.dispose] = zs.prototype.free);
    class Xs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ys.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        ZM.pPst(ss, 0)
      }
      compute(ss, Ms, qs, Ps) {
        var as = vM(Ps) ? 0 : oM(Ps, ZM.A96r, ZM.MU2x),
          Ys = UM;
        const bs = ZM.JIe0(this.__wbg_ptr, ss, vM(Ms) ? Number.MAX_SAFE_INTEGER : Ms | 0, qs, as, Ys);
        if (bs[2]) throw BM(bs[1]);
        return bs[0] >>> 0
      }
      bB(ss) {
        const Ms = oM(ss, ZM.A96r, ZM.MU2x),
          qs = UM;
        ZM.YXKR(this.__wbg_ptr, Ms, qs)
      }
      oB() {
        return ZM.X7IF(this.__wbg_ptr) >>> 0
      }
      BB() {
        return ZM.NOpL(this.__wbg_ptr) >>> 0
      }
      QB(ss) {
        const Ms = ZM.mCz7(this.__wbg_ptr, ss);
        if (Ms[2]) throw BM(Ms[1]);
        return Ms[0] >>> 0
      }
      constructor(ss, Ms, qs, Ps, as, Ys) {
        const bs = FM(ss, ZM.A96r),
          gs = UM,
          vs = dM(Ms, ZM.A96r),
          Fs = UM,
          zs = zM(qs, ZM.A96r),
          Xs = UM,
          ds = XM(Ps, ZM.A96r),
          os = UM,
          Bs = ZM.nxt2(bs, gs, vs, Fs, zs, Xs, ds, os, as, Ys);
        if (Bs[2]) throw BM(Bs[1]);
        return this.__wbg_ptr = Bs[0], ys.register(this, this.__wbg_ptr, this), this
      }
      GB() {
        return ZM.CTpO(this.__wbg_ptr) >>> 0
      }
      tB() {
        const ss = ZM.xijU(this.__wbg_ptr);
        if (ss[2]) throw BM(ss[1]);
        return 0 !== ss[0]
      }
      ZB() {
        return ZM.JhZk(this.__wbg_ptr) >>> 0
      }
    }

    function ds() {
      const ss = ZM.P3T7();
      var Ms = Ns(ss[0], ss[1]).slice();
      return ZM.vvJO(ss[0], 4 * ss[1], 4), Ms
    }

    function os(ss, Ms) {
      let qs, Ps;
      try {
        const as = FM(ss, ZM.A96r),
          Ys = UM,
          bs = oM(Ms, ZM.A96r, ZM.MU2x),
          gs = UM,
          vs = ZM.WSj0(as, Ys, bs, gs);
        return qs = vs[0], Ps = vs[1], ms(vs[0], vs[1])
      } finally {
        ZM.vvJO(qs, Ps, 1)
      }
    }

    function Bs() {
      const ss = ZM.EnFs();
      var Ms = Ns(ss[0], ss[1]).slice();
      return ZM.vvJO(ss[0], 4 * ss[1], 4), Ms
    }

    function Os(ss) {
      return 0 !== ZM.i3Ja(ss)
    }

    function is(ss, Ms) {
      const qs = oM(ss, ZM.A96r, ZM.MU2x),
        Ps = UM,
        as = ZM.DomK(qs, Ps, Ms);
      if (as[1]) throw BM(as[0])
    }

    function Ds() {
      ZM.TY70()
    }

    function ts() {
      return ZM.Ukck() >>> 0
    }

    function Gs(ss) {
      return 0 !== ZM.zjhN(ss)
    }

    function Zs(ss) {
      return 0 !== ZM.GUs6(ss)
    }

    function Us(ss) {
      ZM.V8rm(ss)
    }

    function Qs() {
      return ZM.h3oT() >>> 0
    }

    function Ws() {
      return ZM.jVRI() >>> 0
    }

    function Es() {
      return 0 !== ZM.DJsw()
    }

    function cs() {
      const ss = ZM.AMEP();
      var Ms = Ns(ss[0], ss[1]).slice();
      return ZM.vvJO(ss[0], 4 * ss[1], 4), Ms
    }

    function Ss() {
      const ss = ZM.xFKJ();
      var Ms = Ns(ss[0], ss[1]).slice();
      return ZM.vvJO(ss[0], 4 * ss[1], 4), Ms
    }

    function ps() {
      const ss = ZM.xbY1();
      var Ms = Ns(ss[0], ss[1]).slice();
      return ZM.vvJO(ss[0], 4 * ss[1], 4), Ms
    }

    function Hs() {
      return ZM.SOyI() >>> 0
    }

    function Ks() {
      ZM.yHM9()
    }

    function ns() {
      let ss, Ms;
      try {
        const qs = ZM.lHYK();
        return ss = qs[0], Ms = qs[1], ms(qs[0], qs[1])
      } finally {
        ZM.vvJO(ss, Ms, 1)
      }
    }

    function Is(ss) {
      ZM.MKMg(Cs(ss))
    }

    function ks() {
      return {
        __proto__: null,
        ZJx7: {
          __proto__: null,
          fWcO: function(ss, Ms) {
            return Cs(Error(ms(ss, Ms)))
          },
          h3Fy: function(ss, Ms) {
            throw new Error(ms(ss, Ms))
          },
          Kw6A: function(ss) {
            YM(ss).call()
          },
          Oacs: function(ss, Ms) {
            console.error(ms(ss, Ms))
          },
          ZNj0: function() {
            return performance.now()
          },
          Q9yB: function(ss) {
            BM(ss)
          }
        }
      }
    }
    Symbol.dispose && (Xs.prototype[Symbol.dispose] = Xs.prototype.free);
    const xs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => ZM.CD53(ss, 1))),
      Ls = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => ZM.xFoW(ss, 1))),
      Ts = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => ZM.E37M(ss, 1))),
      ls = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => ZM.egqh(ss, 1))),
      As = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => ZM.xbf6(ss, 1))),
      fs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => ZM.vafB(ss, 1))),
      Rs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => ZM.Cn2u(ss, 1))),
      ys = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => ZM.pPst(ss, 1)));

    function Cs(ss) {
      gM === bM.length && bM.push(bM.length + 1);
      const Ms = gM;
      return gM = bM[Ms], bM[Ms] = ss, Ms
    }

    function es(ss, Ms) {
      if (!(ss instanceof Ms)) throw new Error(`expected instance of ${Ms.name}`)
    }

    function hs(ss, Ms) {
      return ss >>>= 0, ws().subarray(ss / 8, ss / 8 + Ms)
    }

    function Ns(ss, Ms) {
      return ss >>>= 0, qM().subarray(ss / 4, ss / 4 + Ms)
    }

    function us(ss, Ms) {
      return ss >>>= 0, aM().subarray(ss / 1, ss / 1 + Ms)
    }
    let Vs = null;

    function ws() {
      return null !== Vs && 0 !== Vs.byteLength || (Vs = new Float64Array(ZM.memory.buffer)), Vs
    }
    let rs = null;

    function ms(ss, Ms) {
      return function(ss, Ms) {
        iM += Ms, iM >= JM && (OM = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), OM.decode(), iM = Ms);
        return OM.decode(aM().subarray(ss, ss + Ms))
      }(ss >>> 0, Ms)
    }
    let sM = null;
    let MM = null;

    function qM() {
      return null !== MM && 0 !== MM.byteLength || (MM = new Uint32Array(ZM.memory.buffer)), MM
    }
    let PM = null;

    function aM() {
      return null !== PM && 0 !== PM.byteLength || (PM = new Uint8Array(ZM.memory.buffer)), PM
    }

    function YM(ss) {
      return bM[ss]
    }
    let bM = new Array(1024).fill(void 0);
    bM.push(void 0, null, !0, !1);
    let gM = bM.length;

    function vM(ss) {
      return void 0 === ss || null === ss
    }

    function FM(ss, Ms) {
      const qs = Ms(2 * ss.length, 2) >>> 0;
      return (null !== sM && 0 !== sM.byteLength || (sM = new Uint16Array(ZM.memory.buffer)), sM).set(ss, qs / 2), UM = ss.length, qs
    }

    function zM(ss, Ms) {
      const qs = Ms(4 * ss.length, 4) >>> 0;
      return qM().set(ss, qs / 4), UM = ss.length, qs
    }

    function XM(ss, Ms) {
      const qs = Ms(1 * ss.length, 1) >>> 0;
      return aM().set(ss, qs / 1), UM = ss.length, qs
    }

    function dM(ss, Ms) {
      const qs = Ms(8 * ss.length, 8) >>> 0;
      return ws().set(ss, qs / 8), UM = ss.length, qs
    }

    function oM(ss, Ms, qs) {
      if (void 0 === qs) {
        const qs = DM.encode(ss),
          Ps = Ms(qs.length, 1) >>> 0;
        return aM().subarray(Ps, Ps + qs.length).set(qs), UM = qs.length, Ps
      }
      let Ps = ss.length,
        as = Ms(Ps, 1) >>> 0;
      const Ys = aM();
      let bs = 0;
      for (; bs < Ps; bs++) {
        const Ms = ss.charCodeAt(bs);
        if (Ms > 127) break;
        Ys[as + bs] = Ms
      }
      if (bs !== Ps) {
        0 !== bs && (ss = ss.slice(bs)), as = qs(as, Ps, Ps = bs + 3 * ss.length, 1) >>> 0;
        const Ms = aM().subarray(as + bs, as + Ps);
        bs += DM.encodeInto(ss, Ms).written, as = qs(as, Ps, bs, 1) >>> 0
      }
      return UM = bs, as
    }

    function BM(ss) {
      const Ms = YM(ss);
      return function(ss) {
        ss < 1028 || (bM[ss] = gM, gM = ss)
      }(ss), Ms
    }
    let OM = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    OM.decode();
    const JM = 2146435072;
    let iM = 0;
    const DM = new TextEncoder;
    "encodeInto" in DM || (DM.encodeInto = function(ss, Ms) {
      const qs = DM.encode(ss);
      return Ms.set(qs), {
        read: ss.length,
        written: qs.length
      }
    });
    let tM, GM, ZM, UM = 0;

    function QM(ss, Ms) {
      return GM = ss, ZM = ss.exports, tM = Ms, Vs = null, rs = null, sM = null, MM = null, PM = null, ZM.Km8J(), ZM
    }

    function WM(ss) {
      if (void 0 !== ZM) return ZM;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Ms = ks();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return QM(new WebAssembly.Instance(ss, Ms), ss)
    }
    async function EM(ss) {
      if (void 0 !== ZM) return ZM;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Ms = ks();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: qs,
        module: Ps
      } = await async function(ss, Ms) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, Ms)
          } catch (qs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw qs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", qs)
          }
          const Ps = await ss.arrayBuffer();
          return await WebAssembly.instantiate(Ps, Ms)
        } {
          const qs = await WebAssembly.instantiate(ss, Ms);
          return qs instanceof WebAssembly.Instance ? {
            instance: qs,
            module: ss
          } : qs
        }
      }(await ss, Ms);
      return QM(qs, Ps)
    }
  },
  38682: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => gs,
      j: () => vs
    });
    var Ps = qs(38687),
      as = qs(2794),
      Ys = qs(38691);
    const bs = {
      name: as.e,
      url: () => new qs.U(qs(38711)),
      init: Ps.default,
      bindings: Ps
    };

    function gs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs,
        Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs,
        qs = arguments.length > 2 ? arguments[2] : void 0;
      return (0, Ys.i)(ss, Ms, qs)
    }

    function vs(ss) {
      return (0, as.K)((() => ss), Ps, bs)
    }
  },
  38666: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return new Error(`${ss}: ${Ms instanceof Error?`${Ms.name}: ${Ms.message}`:String(Ms)}`, {
        cause: Ms
      })
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  38664: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      f: () => vs
    });
    var Ps = qs(2797),
      as = qs(8334),
      Ys = qs(38666);

    function bs() {
      return new URL(new qs.U(qs(38673)).href, globalThis.location?.href).href
    }
    let gs = null;

    function vs() {
      return gs ??= (async () => (0, Ps.E)(new URL(bs()), (0, as.c)("bloxd_wasm_textures")))().catch((ss => {
        throw (0, Ys.b)((0, Ps.I)(ss), ss)
      })), gs
    }
  },
  38657: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      e: () => Ys,
      h: () => vs,
      l: () => bs,
      o: () => as
    });
    const Ps = /^alloc_failed (\d+) bytes$/;

    function as(ss, Ms) {
      return Ys(ss, Ms) ? `trap=alloc_failed ${Ms} bytes` : `trap=${ss}`
    }

    function Ys(ss, Ms) {
      return "unreachable" === ss && Ms > 0
    }

    function bs(ss, Ms, qs) {
      const Ps = function(ss) {
        return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recursion/i.test(ss.message) ? "stack_overflow" : "js_error"
      }(ss);
      if ("unreachable" !== Ps) return {
        kind: Ps,
        panic: null,
        refusedBytes: 0
      };
      const as = Ms(),
        Ys = qs();
      return {
        kind: Ps,
        panic: Ys > 0 ? null : as,
        refusedBytes: Ys
      }
    }
    const gs = 300;

    function vs(ss) {
      return ss.replace(/\s*\n\s*/g, " / ").slice(0, gs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);