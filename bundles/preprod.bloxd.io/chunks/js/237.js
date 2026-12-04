export const id = 237;
export const ids = [236, 237];
export const modules = {
  36458: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      CAPPED_COUNTS_VISIT_CAP: () => Gs,
      reportCappedWasmFailure: () => rs,
      reportUncappedWasmFailure: () => Xs,
      reportWasmCrash: () => Bs,
      reportWasmFailure: () => Ys
    });
    var fs = xs(2156);

    function Bs(ss) {
      (0, fs.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const Gs = fs.MAX_ERRORS_PER_VISIT - 4;

    function Ys(ss, ds, xs, Bs) {
      (0, fs.reportClientError)(ss, ds, xs, !1, fs.MAX_ERRORS_PER_VISIT, {
        context: Bs
      })
    }

    function Xs(ss, ds, xs, Bs) {
      (0, fs.reportClientError)(ss, ds, xs, !1, 1 / 0, {
        context: Bs
      })
    }

    function rs(ss, ds, xs, Bs) {
      (0, fs.reportClientError)(ss, ds, xs, !1, Gs, {
        context: Bs
      })
    }
  },
  38862: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Rs,
      f: () => Ws,
      i: () => cs,
      l: () => Ss
    });
    var fs = xs(38881),
      Bs = xs(2822),
      Gs = xs(38897),
      Ys = xs(2827),
      Xs = xs(36458),
      rs = xs(2176),
      Es = xs(4656),
      qs = xs(5115),
      Ns = xs(5106),
      Ks = xs(38865),
      ws = xs(2156),
      Ls = xs(38869),
      Vs = xs(38875),
      Fs = xs(2817);
    let is = !1;
    const Os = 40;
    var ps = xs(970),
      us = xs(5436);
    const gs = "bloxdWasmFailureReported";

    function es() {
      return "undefined" === typeof WebAssembly
    }

    function Rs() {
      return (0, fs.g)()
    }

    function Ss() {
      if (es()) return "this browser has no WebAssembly";
      const ss = (0, Bs.p)();
      return "compile" === ss || "instantiate" === ss ? `the core wasm didn't load here (${(0,Bs.g)()})` : null
    }
    async function bs(ss) {
      return await (0, ps.i)(), await (0, Gs.e)(Gs.c, void 0, ss)
    }

    function Ws() {
      es() || (0, us.h)((() => {
        bs()
      }))
    }

    function cs() {
      if (es()) return async () => ((0, Es.g)("unsupported", 0), Hs("unsupported", "This browser has no WebAssembly"), !1);
      const ss = {
        reloadFailedDownload: !0
      };
      return bs(ss), async () => {
        var ds;
        const xs = performance.now();
        await bs(ss);
        const fs = (performance.now() - xs) / 1e3;
        if ((0, Bs.W)()) return (0, Es.g)("ready", fs), is || (is = !0, (0, Bs.Z)((() => {
          if ("call" !== (0, Bs.p)()) return;
          const ss = (0, Bs.o)(),
            ds = (0, Ks.k)(ss, Bs.F, Bs.kb),
            xs = (0, Bs.v)().buffer.byteLength,
            fs = (0, Ks.i)(ds.kind, ds.refusedBytes),
            Gs = fs ? "alloc_failed" : ds.kind,
            Ys = (0, Ls.h)(xs),
            Xs = fs ? `_r${Math.floor(Math.log2(ds.refusedBytes))}` : "",
            rs = (0, Fs.b)();
          null === rs && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const Es = new Error((0, Vs.d)(ss, xs, ds));
          if (ss instanceof Error && void 0 !== ss.stack) {
            const ds = ss.stack.split("\n"),
              xs = ds.length > Os ? [...ds.slice(0, Os / 2), ...ds.slice(-Os / 2)] : ds;
            Es.stack = xs.join("\n")
          }(0, ws.reportClientError)("wasm_load", Es, `wasm_call_${Gs}_${null!==rs&&void 0!==rs?rs:"unnamed"}_m${Ys}${Xs}`)
        }))), (0, Ys.R)(Gs.c.url()) && (0, rs.e)((() => {
          (0, Xs.reportCappedWasmFailure)("wasm_load", qs.b.message, qs.b.code)
        })), !0;
        const ps = Ns.d[null !== (ds = (0, Bs.p)()) && void 0 !== ds ? ds : "call"];
        return (0, Es.g)(ps, fs), Hs(ps, (0, Bs.g)()), !1
      }
    }

    function Hs(ss, ds) {
      (0, Ns.i)(gs, `Bloxd wasm ${ss}, so the game can't start: ${ds}`, ds, ss)
    }
  },
  38875: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      e: () => Es,
      h: () => Ys,
      k: () => Ns
    });
    var fs = xs(38865),
      Bs = xs(8);
    const Gs = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Ys(ss) {
      if (ss instanceof WebAssembly.RuntimeError) return !0;
      const ds = ss instanceof Error ? ss.stack : void 0;
      return "string" === typeof ds && Gs.test(ds)
    }

    function Xs(ss, ds, xs) {
      var Bs;
      const Ys = ss instanceof Error ? ss.name : "thrown",
        Xs = (ss instanceof Error && null !== (Bs = ss.stack) && void 0 !== Bs ? Bs : "").split("\n").filter((ss => Gs.test(ss))).slice(0, 8).map((ss => ss.trim())),
        rs = null === ds ? "wasm memory unknown" : `wasm memory ${Math.round(ds/2**20)} MB`,
        Es = null === xs.panic ? "" : `, panic: ${(0,fs.j)(xs.panic)}`,
        qs = `${Ys}: ${ss instanceof Error?ss.message:String(ss)}`;
      return `${(0,fs.n)(xs.kind,xs.refusedBytes)} ${qs} (${rs})${Es}${Xs.length>0?` | ${Xs.join(" < ")}`:""}`
    }
    const rs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Es(ss) {
      var ds;
      let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ss instanceof Error) || !rs.test(ss.message)) return {};
      if (!("detached" in xs)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Bs.W)(null === (ds = (0, Bs.L)(xs, "detached")) || void 0 === ds ? void 0 : ds.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const qs = 500;

    function Ns(ss) {
      let ds = "[object Object]";
      try {
        ds = String(ss)
      } catch {}
      if ("[object Object]" !== ds) return ds;
      try {
        var xs, fs;
        return null !== (xs = null === (fs = JSON.stringify(ss)) || void 0 === fs ? void 0 : fs.slice(0, qs)) && void 0 !== xs ? xs : ds
      } catch {
        return ds
      }
    }
  },
  38920: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bloxd_wasm_bg.81d942ebdfac8b35a314.wasm"
  },
  38893: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bloxd_wasm_textures_bg.ceb8fa4cb04e45989d40.wasm"
  },
  38899: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      fs: () => fs,
      EnvelopeKind: () => Bs,
      ns: () => Gs,
      PhysicsEngine: () => Ys,
      td: () => Xs,
      sx: () => rs,
      tx: () => Es,
      xf: () => qs,
      BG: () => Ns,
      EG: () => Ks,
      Or: () => ws,
      BE: () => Ls,
      HE: () => Vs,
      IE: () => Fs,
      default: () => Rj,
      initSync: () => ej,
      QE: () => is,
      kE: () => Os,
      PE: () => ps,
      nE: () => us,
      ME: () => gs,
      tE: () => es,
      hE: () => Rs,
      DE: () => Ss,
      jq: () => bs,
      dq: () => Ws,
      xq: () => cs,
      fq: () => Hs,
      Jq: () => vs,
      Bq: () => Us,
      Gq: () => Ts
    });
    class fs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Zs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        pj.pNse(ss, 0)
      }
      Yq() {
        const ss = pj.NqwH(this.__wbg_ptr);
        if (ss[2]) throw Kj(ss[1]);
        return ss[0] >>> 0
      }
      capacity() {
        return pj.s0Pw(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = pj.O5gn();
        return this.__wbg_ptr = ss, Zs.register(this, this.__wbg_ptr, this), this
      }
      Xq() {
        return pj.gu42(this.__wbg_ptr) >>> 0
      }
      rq(ss) {
        const ds = pj.KB3Z(this.__wbg_ptr, ss);
        if (ds[2]) throw Kj(ds[1]);
        return ds[0] >>> 0
      }
      Eq(ss) {
        const ds = pj.BQ1Y(this.__wbg_ptr, ss);
        if (ds[2]) throw Kj(ds[1]);
        return ds[0] >>> 0
      }
    }
    Symbol.dispose && (fs.prototype[Symbol.dispose] = fs.prototype.free);
    const Bs = Object.freeze({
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
    class Gs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Cs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        pj.ahFo(ss, 0)
      }
      Kq(ss, ds) {
        const xs = pj.w3WY(this.__wbg_ptr, ss, ds);
        if (xs[2]) throw Kj(xs[1]);
        return xs[0] >>> 0
      }
      wq(ss) {
        const ds = pj.I2pC(this.__wbg_ptr, ss);
        if (ds[2]) throw Kj(ds[1]);
        return ds[0] >>> 0
      }
      Lq() {
        pj.RSzC(this.__wbg_ptr)
      }
      static Vq() {
        return pj.Z8Vw() >>> 0
      }
      Fq() {
        return pj.gAHh(this.__wbg_ptr) >>> 0
      }
      iq() {
        const ss = pj.tCyW(this.__wbg_ptr);
        return 0 === ss[0] ? void 0 : ss[1]
      }
      Oq() {
        return pj.otp5(this.__wbg_ptr) >>> 0
      }
      pq() {
        return pj.UBya(this.__wbg_ptr) >>> 0
      }
      static Nq() {
        return pj.M1Hu() >>> 0
      }
      constructor() {
        const ss = pj.eYhA();
        return this.__wbg_ptr = ss, Cs.register(this, this.__wbg_ptr, this), this
      }
      uq() {
        return pj.lNCw(this.__wbg_ptr) >>> 0
      }
      eq() {
        return pj.XtKA(this.__wbg_ptr) >>> 0
      }
      Rq() {
        return pj.M1Bs(this.__wbg_ptr) >>> 0
      }
      qq(ss) {
        return pj.Dqur(this.__wbg_ptr, ss) >>> 0
      }
      reserve(ss, ds) {
        const xs = pj.hBZx(this.__wbg_ptr, ss, ds);
        if (xs[1]) throw Kj(xs[0])
      }
      Wq(ss, ds) {
        const xs = rj(ss, pj.YhoZ),
          fs = uj;
        pj.hTOY(this.__wbg_ptr, xs, fs, ds)
      }
      text() {
        let ss, ds;
        try {
          const xs = pj.guWP(this.__wbg_ptr);
          return ss = xs[0], ds = xs[1], Ds(xs[0], xs[1])
        } finally {
          pj.PrUY(ss, ds, 1)
        }
      }
    }
    Symbol.dispose && (Gs.prototype[Symbol.dispose] = Gs.prototype.free);
    class Ys {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, As.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        pj.EeB4(ss, 0)
      }
      Hq(ss, ds) {
        Qs(ds, fs);
        const xs = pj.RFcN(this.__wbg_ptr, ss, ds.__wbg_ptr);
        if (xs[2]) throw Kj(xs[1]);
        return xs[0] >>> 0
      }
      vq() {
        const ss = pj.p6pI(this.__wbg_ptr);
        if (ss[1]) throw Kj(ss[0])
      }
      Zq(ss, ds, xs, fs, Bs, Gs, Ys, rs, Es, qs, Ns) {
        Qs(ss, Xs);
        const Ks = pj.jAV6(this.__wbg_ptr, ss.__wbg_ptr, ds, xs, fs, Bs, Gs, Ys, rs, Es, qs, Ns);
        if (Ks[2]) throw Kj(Ks[1]);
        return Ks[0]
      }
      Cq() {
        const ss = pj.RKX4(this.__wbg_ptr);
        var ds = ks(ss[0], ss[1]).slice();
        return pj.PrUY(ss[0], 8 * ss[1], 8), ds
      }
      Aq() {
        return pj.Bq3O(this.__wbg_ptr) >>> 0
      }
      zq() {
        return pj.XBUW(this.__wbg_ptr) >>> 0
      }
      aq() {
        return pj.G8p0(this.__wbg_ptr) >>> 0
      }
      constructor(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        const rs = pj.vegR(ss, ds, xs, fs, Bs, Gs, Ys, Xs);
        if (rs[2]) throw Kj(rs[1]);
        return this.__wbg_ptr = rs[0], As.register(this, this.__wbg_ptr, this), this
      }
      mq(ss) {
        Qs(ss, fs);
        const ds = pj.TgZk(this.__wbg_ptr, ss.__wbg_ptr);
        if (ds[2]) throw Kj(ds[1]);
        return ds[0] >>> 0
      }
      Iq(ss) {
        const ds = pj.X4aH(this.__wbg_ptr, ss);
        if (ds[1]) throw Kj(ds[0])
      }
      Qq() {
        return pj.KqY1(this.__wbg_ptr) >>> 0
      }
      resume(ss, ds) {
        Qs(ss, Xs), Qs(ds, fs);
        const xs = pj.JikQ(this.__wbg_ptr, ss.__wbg_ptr, ds.__wbg_ptr);
        if (xs[2]) throw Kj(xs[1]);
        return xs[0] >>> 0
      }
      tq(ss) {
        const ds = pj.qHQN(this.__wbg_ptr, ss);
        if (ds[1]) throw Kj(ds[0])
      }
      sN(ss, ds) {
        Qs(ds, fs);
        const xs = pj.jfRt(this.__wbg_ptr, ss, ds.__wbg_ptr);
        if (xs[1]) throw Kj(xs[0])
      }
      xN(ss) {
        const ds = qj(ss, pj.YhoZ),
          xs = uj,
          fs = pj.asmf(this.__wbg_ptr, ds, xs);
        if (fs[1]) throw Kj(fs[0])
      }
      Tq(ss, ds, xs, fs, Bs, Gs) {
        const Ys = pj.nuyD(this.__wbg_ptr, ss, ds, xs, fs, Bs, Gs);
        if (Ys[1]) throw Kj(Ys[0])
      }
      yq(ss, ds, xs, fs) {
        const Bs = rj(ss, pj.YhoZ),
          Gs = uj,
          Ys = qj(ds, pj.YhoZ),
          Xs = uj,
          rs = qj(xs, pj.YhoZ),
          Es = uj,
          qs = qj(fs, pj.YhoZ),
          Ns = uj,
          Ks = pj.NIDK(this.__wbg_ptr, Bs, Gs, Ys, Xs, rs, Es, qs, Ns);
        if (Ks[1]) throw Kj(Ks[0])
      }
      JN(ss, ds) {
        Qs(ds, fs);
        const xs = pj.B3Sb(this.__wbg_ptr, ss, ds.__wbg_ptr);
        if (xs[1]) throw Kj(xs[0])
      }
      oq(ss, ds, xs) {
        const fs = pj.j6yJ(this.__wbg_ptr, ss, ds, xs);
        if (fs[1]) throw Kj(fs[0])
      }
      GN(ss, ds, xs, fs, Bs, Gs, Ys, rs, Es, qs) {
        Qs(ss, Xs);
        return pj.d2KQ(this.__wbg_ptr, ss.__wbg_ptr, ds, xs, fs, Bs, Gs, Ys, rs, Es, qs)
      }
    }
    Symbol.dispose && (Ys.prototype[Symbol.dispose] = Ys.prototype.free);
    class Xs {
      static __wrap(ss) {
        const ds = Object.create(Xs.prototype);
        return ds.__wbg_ptr = ss, zs.register(ds, ds.__wbg_ptr, ds), ds
      }
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        pj.I0b7(ss, 0)
      }
      XN(ss) {
        const ds = pj.qIWc(this.__wbg_ptr, ss);
        if (ds[2]) throw Kj(ds[1]);
        return ds[0] >>> 0
      }
      rN(ss, ds, xs) {
        return pj.ayHP(this.__wbg_ptr, ss, ds, xs)
      }
      EN(ss, ds, xs) {
        return pj.MI9x(this.__wbg_ptr, ss, ds, xs) >>> 0
      }
      qN(ss, ds, xs, fs) {
        return 0 !== pj.nsnX(this.__wbg_ptr, ss, ds, xs, fs)
      }
      NN() {
        pj.lmKx(this.__wbg_ptr)
      }
      KN(ss) {
        const ds = pj.UpbT(this.__wbg_ptr, ss);
        if (ds[3]) throw Kj(ds[2]);
        var xs = ns(ds[0], ds[1]).slice();
        return pj.PrUY(ds[0], 1 * ds[1], 1), xs
      }
      evict(ss, ds) {
        return pj.zovC(this.__wbg_ptr, ss, ds) >>> 0
      }
      wN() {
        pj.NRC0(this.__wbg_ptr)
      }
      LN(ss, ds, xs) {
        pj.a3il(this.__wbg_ptr, ss, ds, xs)
      }
      VN(ss) {
        const ds = pj.FYAO(this.__wbg_ptr, ss);
        if (ds[1]) throw Kj(ds[0])
      }
      FN() {
        return pj.Zn8p(this.__wbg_ptr) >>> 0
      }
      iN() {
        return pj.ioxh(this.__wbg_ptr) >>> 0
      }
      ON(ss, ds, xs) {
        pj.XIrN(this.__wbg_ptr, ss, ds, xs)
      }
      pN(ss, ds, xs) {
        pj.LeGy(this.__wbg_ptr, ss, ds, xs)
      }
      uN() {
        return pj.x7oK(this.__wbg_ptr) >>> 0
      }
      gN() {
        return pj.Nrc6(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = pj.P370();
        return this.__wbg_ptr = ss, zs.register(this, this.__wbg_ptr, this), this
      }
      static eN() {
        const ss = pj.O3Qh();
        return Xs.__wrap(ss)
      }
      RN() {
        return pj.PxJx(this.__wbg_ptr) >>> 0
      }
      SN() {
        return pj.f1k3(this.__wbg_ptr) >>> 0
      }
      bN(ss, ds, xs, fs) {
        const Bs = pj.Vbfv(this.__wbg_ptr, ss, ds, xs, fs);
        if (Bs[1]) throw Kj(Bs[0])
      }
      WN() {
        return pj.GZo3(this.__wbg_ptr) >>> 0
      }
      cN() {
        return pj.Hspd(this.__wbg_ptr) >>> 0
      }
      HN(ss, ds, xs, fs) {
        pj.E47H(this.__wbg_ptr, ss, ds, xs, fs)
      }
      vN(ss) {
        pj.HJ9p(this.__wbg_ptr, ss)
      }
      TN(ss) {
        const ds = Ej(ss, pj.YhoZ),
          xs = uj;
        pj.DnU3(this.__wbg_ptr, ds, xs)
      }
      ZN(ss, ds, xs, fs, Bs) {
        const Gs = Ej(ds, pj.YhoZ),
          Ys = uj,
          Xs = rj(xs, pj.YhoZ),
          rs = uj,
          Es = qj(fs, pj.YhoZ),
          qs = uj,
          Ns = pj.dxwB(this.__wbg_ptr, ss, Gs, Ys, Xs, rs, Es, qs, Bs);
        if (Ns[1]) throw Kj(Ns[0])
      }
      yN(ss, ds, xs, fs) {
        const Bs = Ej(ss, pj.YhoZ),
          Gs = uj,
          Ys = rj(ds, pj.YhoZ),
          Xs = uj,
          rs = qj(xs, pj.YhoZ),
          Es = uj,
          qs = Ej(fs, pj.YhoZ),
          Ns = uj,
          Ks = pj.qbKA(this.__wbg_ptr, Bs, Gs, Ys, Xs, rs, Es, qs, Ns);
        if (Ks[1]) throw Kj(Ks[0])
      }
      aN(ss) {
        const ds = Ej(ss, pj.YhoZ),
          xs = uj,
          fs = pj.R2T5(this.__wbg_ptr, ds, xs);
        if (fs[1]) throw Kj(fs[0])
      }
      lN() {
        return pj.TVL1(this.__wbg_ptr) >>> 0
      }
      oN(ss) {
        const ds = pj.Tb1A(this.__wbg_ptr, ss);
        if (ds[2]) throw Kj(ds[1]);
        return ds[0] >>> 0
      }
      steer() {
        return pj.dipj(this.__wbg_ptr) >>> 0
      }
      mN() {
        const ss = pj.nl6Q(this.__wbg_ptr);
        var ds = ks(ss[0], ss[1]).slice();
        return pj.PrUY(ss[0], 8 * ss[1], 8), ds
      }
      IN() {
        return pj.Vdm1(this.__wbg_ptr) >>> 0
      }
      Pq() {
        const ss = pj.wbZ7(this.__wbg_ptr);
        var ds, xs, fs = (ds = ss[0], xs = ss[1], ds >>>= 0, (null !== hs && 0 !== hs.byteLength || (hs = new Int32Array(pj.memory.buffer)), hs).subarray(ds / 4, ds / 4 + xs)).slice();
        return pj.PrUY(ss[0], 4 * ss[1], 4), fs
      }
    }
    Symbol.dispose && (Xs.prototype[Symbol.dispose] = Xs.prototype.free);
    class rs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, as.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        pj.Ga3i(ss, 0)
      }
      WE(ss) {
        const ds = rj(ss, pj.YhoZ),
          xs = uj,
          fs = pj.M5EQ(this.__wbg_ptr, ds, xs);
        if (fs[1]) throw Kj(fs[0])
      }
      QN() {
        return pj.Wrs6(this.__wbg_ptr) >>> 0
      }
      kN() {
        return pj.JmeA(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = pj.PgMJ();
        return this.__wbg_ptr = ss, as.register(this, this.__wbg_ptr, this), this
      }
      run(ss, ds) {
        Qs(ss, Xs);
        const xs = pj.ahIQ(this.__wbg_ptr, ss.__wbg_ptr, ds);
        if (xs[2]) throw Kj(xs[1]);
        return xs[0] >>> 0
      }
      PN(ss) {
        const ds = rj(ss, pj.YhoZ),
          xs = uj;
        pj.bQcf(this.__wbg_ptr, ds, xs)
      }
      nN(ss) {
        const ds = rj(ss, pj.YhoZ),
          xs = uj;
        pj.aBg0(this.__wbg_ptr, ds, xs)
      }
    }
    Symbol.dispose && (rs.prototype[Symbol.dispose] = rs.prototype.free);
    class Es {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ls.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        pj.Iqbb(ss, 0)
      }
      tN(ss, ds) {
        const xs = Ej(ss, pj.YhoZ),
          fs = uj;
        return pj.M9S5(this.__wbg_ptr, xs, fs, ds) >>> 0
      }
      hN(ss, ds, xs) {
        Qs(ss, Xs);
        const fs = Ej(xs, pj.YhoZ),
          Bs = uj,
          Gs = pj.iv6s(this.__wbg_ptr, ss.__wbg_ptr, ds, fs, Bs);
        if (Gs[2]) throw Kj(Gs[1]);
        return Gs[0] >>> 0
      }
      MN(ss) {
        return pj.roY0(this.__wbg_ptr, ss) >>> 0
      }
      constructor() {
        const ss = pj.GJt8();
        return this.__wbg_ptr = ss, ls.register(this, this.__wbg_ptr, this), this
      }
      scan(ss, ds) {
        Qs(ss, Xs);
        const xs = pj.uQlV(this.__wbg_ptr, ss.__wbg_ptr, ds);
        if (xs[2]) throw Kj(xs[1]);
        return xs[0] >>> 0
      }
      jK(ss) {
        const ds = Ej(ss, pj.YhoZ),
          xs = uj;
        pj.GEhy(this.__wbg_ptr, ds, xs)
      }
      sK() {
        return pj.NE0F(this.__wbg_ptr) >>> 0
      }
      DN() {
        return pj.bw09(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Es.prototype[Symbol.dispose] = Es.prototype.free);
    class qs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, os.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        pj.UYGZ(ss, 0)
      }
      xK(ss) {
        const ds = pj.rF5t(this.__wbg_ptr, ss);
        if (ds[2]) throw Kj(ds[1]);
        return ds[0] >>> 0
      }
      compute(ss, ds, xs, fs) {
        var Bs = Yj(fs) ? 0 : Nj(fs, pj.YhoZ, pj.JPnO),
          Gs = uj;
        const Ys = pj.LUcK(this.__wbg_ptr, ss, Yj(ds) ? Number.MAX_SAFE_INTEGER : ds | 0, xs, Bs, Gs);
        if (Ys[2]) throw Kj(Ys[1]);
        return Ys[0] >>> 0
      }
      JK(ss) {
        const ds = Nj(ss, pj.YhoZ, pj.JPnO),
          xs = uj;
        pj.riGy(this.__wbg_ptr, ds, xs)
      }
      BK() {
        return pj.PcrD(this.__wbg_ptr)
      }
      GK(ss) {
        return pj.FVXT(this.__wbg_ptr, ss) >>> 0
      }
      YK() {
        return pj.B7Jx(this.__wbg_ptr) >>> 0
      }
      XK() {
        return pj.lAwY(this.__wbg_ptr) >>> 0
      }
      rK(ss, ds) {
        const xs = pj.Vfym(this.__wbg_ptr, ss, ds);
        if (xs[1]) throw Kj(xs[0])
      }
      EK() {
        return pj.Xupw(this.__wbg_ptr) >>> 0
      }
      qK() {
        return pj.v2s8(this.__wbg_ptr) >>> 0
      }
      NK() {
        return pj.zJ6T(this.__wbg_ptr) >>> 0
      }
      fK(ss, ds, xs) {
        const fs = rj(ss, pj.YhoZ),
          Bs = uj,
          Gs = rj(ds, pj.YhoZ),
          Ys = uj,
          Xs = pj.QWzu(this.__wbg_ptr, fs, Bs, Gs, Ys, xs);
        if (Xs[1]) throw Kj(Xs[0])
      }
      wK() {
        return pj.pV2A(this.__wbg_ptr) >>> 0
      }
      mesh(ss, ds, xs, fs, Bs) {
        const Gs = pj.Cp2B(this.__wbg_ptr, ss, ds, xs, fs, Bs);
        if (Gs[2]) throw Kj(Gs[1]);
        return Gs[0] >>> 0
      }
      constructor(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us) {
        const gs = Xj(ss, pj.YhoZ),
          es = uj,
          Rs = qj(ds, pj.YhoZ),
          Ss = uj,
          bs = rj(xs, pj.YhoZ),
          Ws = uj,
          cs = Ej(fs, pj.YhoZ),
          Hs = uj,
          vs = Ej(Bs, pj.YhoZ),
          Us = uj,
          Ts = rj(Gs, pj.YhoZ),
          ys = uj,
          Zs = rj(Ys, pj.YhoZ),
          Cs = uj,
          As = qj(Xs, pj.YhoZ),
          zs = uj,
          as = qj(rs, pj.YhoZ),
          ls = uj,
          ms = Ej(Es, pj.YhoZ),
          Is = uj;
        var Qs = Yj(qs) ? 0 : Xj(qs, pj.YhoZ),
          ks = uj;
        const Ps = rj(Ns, pj.YhoZ),
          ns = uj,
          Ms = Ej(Ks, pj.YhoZ),
          ts = uj;
        var hs = Yj(ws) ? 0 : Ej(ws, pj.YhoZ),
          Ds = uj,
          sj = Yj(Ls) ? 0 : Ej(Ls, pj.YhoZ),
          jj = uj;
        const dj = qj(Vs, pj.YhoZ),
          xj = uj,
          fj = pj.YfQD(gs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, Ts, ys, Zs, Cs, As, zs, as, ls, ms, Is, Qs, ks, Ps, ns, Ms, ts, hs, Ds, sj, jj, dj, xj, Fs, is, Os, ps, us);
        if (fj[2]) throw Kj(fj[1]);
        return this.__wbg_ptr = fj[0], os.register(this, this.__wbg_ptr, this), this
      }
      KK(ss, ds) {
        const xs = rj(ss, pj.YhoZ),
          fs = uj,
          Bs = pj.Mua9(this.__wbg_ptr, xs, fs, ds);
        if (Bs[3]) throw Kj(Bs[2]);
        var Gs = ns(Bs[0], Bs[1]).slice();
        return pj.PrUY(Bs[0], 1 * Bs[1], 1), Gs
      }
      LK(ss) {
        pj.U7cF(this.__wbg_ptr, Yj(ss) ? 16777215 : ss)
      }
      VK(ss) {
        return pj.UzzF(this.__wbg_ptr, ss) >>> 0
      }
      iK() {
        return pj.z0Nm(this.__wbg_ptr) >>> 0
      }
      FK() {
        const ss = pj.OKEY(this.__wbg_ptr);
        if (ss[2]) throw Kj(ss[1]);
        return 0 !== ss[0]
      }
      pK() {
        return pj.dU8T(this.__wbg_ptr) >>> 0
      }
      uK() {
        return pj.jEMO(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (qs.prototype[Symbol.dispose] = qs.prototype.free);
    class Ns {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ms.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        pj.bAGr(ss, 0)
      }
      compute(ss, ds, xs, fs) {
        var Bs = Yj(fs) ? 0 : Nj(fs, pj.YhoZ, pj.JPnO),
          Gs = uj;
        const Ys = pj.aS1R(this.__wbg_ptr, ss, Yj(ds) ? Number.MAX_SAFE_INTEGER : ds | 0, xs, Bs, Gs);
        if (Ys[2]) throw Kj(Ys[1]);
        return Ys[0] >>> 0
      }
      JK(ss) {
        const ds = Nj(ss, pj.YhoZ, pj.JPnO),
          xs = uj;
        pj.jVVk(this.__wbg_ptr, ds, xs)
      }
      qK() {
        return pj.xAfF(this.__wbg_ptr) >>> 0
      }
      NK() {
        return pj.yqHn(this.__wbg_ptr) >>> 0
      }
      gK(ss) {
        const ds = pj.AQOQ(this.__wbg_ptr, ss);
        if (ds[2]) throw Kj(ds[1]);
        return ds[0] >>> 0
      }
      constructor(ss, ds, xs, fs, Bs, Gs) {
        const Ys = Xj(ss, pj.YhoZ),
          Xs = uj,
          rs = qj(ds, pj.YhoZ),
          Es = uj,
          qs = rj(xs, pj.YhoZ),
          Ns = uj,
          Ks = Ej(fs, pj.YhoZ),
          ws = uj,
          Ls = pj.KFZB(Ys, Xs, rs, Es, qs, Ns, Ks, ws, Bs, Gs);
        if (Ls[2]) throw Kj(Ls[1]);
        return this.__wbg_ptr = Ls[0], ms.register(this, this.__wbg_ptr, this), this
      }
      iK() {
        return pj.p7Eg(this.__wbg_ptr) >>> 0
      }
      FK() {
        const ss = pj.SVHX(this.__wbg_ptr);
        if (ss[2]) throw Kj(ss[1]);
        return 0 !== ss[0]
      }
      pK() {
        return pj.zRGW(this.__wbg_ptr) >>> 0
      }
    }

    function Ks() {
      const ss = pj.HHXJ();
      var ds = Ps(ss[0], ss[1]).slice();
      return pj.PrUY(ss[0], 4 * ss[1], 4), ds
    }

    function ws(ss, ds) {
      let xs, fs;
      try {
        const Bs = Xj(ss, pj.YhoZ),
          Gs = uj,
          Ys = Nj(ds, pj.YhoZ, pj.JPnO),
          Xs = uj,
          rs = pj.C7C1(Bs, Gs, Ys, Xs);
        return xs = rs[0], fs = rs[1], Ds(rs[0], rs[1])
      } finally {
        pj.PrUY(xs, fs, 1)
      }
    }

    function Ls() {
      const ss = pj.uqLv();
      var ds = Ps(ss[0], ss[1]).slice();
      return pj.PrUY(ss[0], 4 * ss[1], 4), ds
    }

    function Vs(ss) {
      return 0 !== pj.JLzV(ss)
    }

    function Fs(ss, ds) {
      const xs = Nj(ss, pj.YhoZ, pj.JPnO),
        fs = uj,
        Bs = pj.NQce(xs, fs, ds);
      if (Bs[1]) throw Kj(Bs[0])
    }

    function is() {
      pj.n9wh()
    }

    function Os() {
      return pj.NMWn() >>> 0
    }

    function ps(ss) {
      return 0 !== pj.wpzg(ss)
    }

    function us(ss) {
      return 0 !== pj.Lj4z(ss)
    }

    function gs(ss) {
      pj.tuPq(ss)
    }

    function es() {
      return pj.lya3() >>> 0
    }

    function Rs() {
      return pj.M9pG() >>> 0
    }

    function Ss() {
      return 0 !== pj.AEiy()
    }

    function bs() {
      const ss = pj.QjsE();
      var ds = Ps(ss[0], ss[1]).slice();
      return pj.PrUY(ss[0], 4 * ss[1], 4), ds
    }

    function Ws() {
      const ss = pj.Oh7x();
      var ds = Ps(ss[0], ss[1]).slice();
      return pj.PrUY(ss[0], 4 * ss[1], 4), ds
    }

    function cs() {
      const ss = pj.knYu();
      var ds = Ps(ss[0], ss[1]).slice();
      return pj.PrUY(ss[0], 4 * ss[1], 4), ds
    }

    function Hs() {
      return pj.FjRq() >>> 0
    }

    function vs() {
      pj.REfV()
    }

    function Us() {
      let ss, ds;
      try {
        const xs = pj.PsFm();
        return ss = xs[0], ds = xs[1], Ds(xs[0], xs[1])
      } finally {
        pj.PrUY(ss, ds, 1)
      }
    }

    function Ts(ss) {
      pj.MKKp(Is(ss))
    }

    function ys() {
      return {
        __proto__: null,
        AAEq: {
          __proto__: null,
          S7X9: function(ss, ds) {
            return Is(Error(Ds(ss, ds)))
          },
          aVPa: function(ss, ds) {
            throw new Error(Ds(ss, ds))
          },
          FcdR: function(ss) {
            Jj(ss).call()
          },
          DuMy: function(ss, ds) {
            console.error(Ds(ss, ds))
          },
          QnKp: function() {
            return performance.now()
          },
          g8gO: function(ss) {
            Kj(ss)
          }
        }
      }
    }
    Symbol.dispose && (Ns.prototype[Symbol.dispose] = Ns.prototype.free);
    const Zs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => pj.pNse(ss, 1))),
      Cs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => pj.ahFo(ss, 1))),
      As = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => pj.EeB4(ss, 1))),
      zs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => pj.I0b7(ss, 1))),
      as = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => pj.Ga3i(ss, 1))),
      ls = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => pj.Iqbb(ss, 1))),
      os = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => pj.UYGZ(ss, 1))),
      ms = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => pj.bAGr(ss, 1)));

    function Is(ss) {
      Gj === Bj.length && Bj.push(Bj.length + 1);
      const ds = Gj;
      return Gj = Bj[ds], Bj[ds] = ss, ds
    }

    function Qs(ss, ds) {
      if (!(ss instanceof ds)) throw new Error(`expected instance of ${ds.name}`)
    }

    function ks(ss, ds) {
      return ss >>>= 0, ts().subarray(ss / 8, ss / 8 + ds)
    }

    function Ps(ss, ds) {
      return ss >>>= 0, dj().subarray(ss / 4, ss / 4 + ds)
    }

    function ns(ss, ds) {
      return ss >>>= 0, fj().subarray(ss / 1, ss / 1 + ds)
    }
    let Ms = null;

    function ts() {
      return null !== Ms && 0 !== Ms.byteLength || (Ms = new Float64Array(pj.memory.buffer)), Ms
    }
    let hs = null;

    function Ds(ss, ds) {
      return function(ss, ds) {
        Vj += ds, Vj >= Lj && (wj = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), wj.decode(), Vj = ds);
        return wj.decode(fj().subarray(ss, ss + ds))
      }(ss >>> 0, ds)
    }
    let sj = null;
    let jj = null;

    function dj() {
      return null !== jj && 0 !== jj.byteLength || (jj = new Uint32Array(pj.memory.buffer)), jj
    }
    let xj = null;

    function fj() {
      return null !== xj && 0 !== xj.byteLength || (xj = new Uint8Array(pj.memory.buffer)), xj
    }

    function Jj(ss) {
      return Bj[ss]
    }
    let Bj = new Array(1024).fill(void 0);
    Bj.push(void 0, null, !0, !1);
    let Gj = Bj.length;

    function Yj(ss) {
      return void 0 === ss || null === ss
    }

    function Xj(ss, ds) {
      const xs = ds(2 * ss.length, 2) >>> 0;
      return (null !== sj && 0 !== sj.byteLength || (sj = new Uint16Array(pj.memory.buffer)), sj).set(ss, xs / 2), uj = ss.length, xs
    }

    function rj(ss, ds) {
      const xs = ds(4 * ss.length, 4) >>> 0;
      return dj().set(ss, xs / 4), uj = ss.length, xs
    }

    function Ej(ss, ds) {
      const xs = ds(1 * ss.length, 1) >>> 0;
      return fj().set(ss, xs / 1), uj = ss.length, xs
    }

    function qj(ss, ds) {
      const xs = ds(8 * ss.length, 8) >>> 0;
      return ts().set(ss, xs / 8), uj = ss.length, xs
    }

    function Nj(ss, ds, xs) {
      if (void 0 === xs) {
        const xs = Fj.encode(ss),
          fs = ds(xs.length, 1) >>> 0;
        return fj().subarray(fs, fs + xs.length).set(xs), uj = xs.length, fs
      }
      let fs = ss.length,
        Bs = ds(fs, 1) >>> 0;
      const Gs = fj();
      let Ys = 0;
      for (; Ys < fs; Ys++) {
        const ds = ss.charCodeAt(Ys);
        if (ds > 127) break;
        Gs[Bs + Ys] = ds
      }
      if (Ys !== fs) {
        0 !== Ys && (ss = ss.slice(Ys)), Bs = xs(Bs, fs, fs = Ys + 3 * ss.length, 1) >>> 0;
        const ds = fj().subarray(Bs + Ys, Bs + fs);
        Ys += Fj.encodeInto(ss, ds).written, Bs = xs(Bs, fs, Ys, 1) >>> 0
      }
      return uj = Ys, Bs
    }

    function Kj(ss) {
      const ds = Jj(ss);
      return function(ss) {
        ss < 1028 || (Bj[ss] = Gj, Gj = ss)
      }(ss), ds
    }
    let wj = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    wj.decode();
    const Lj = 2146435072;
    let Vj = 0;
    const Fj = new TextEncoder;
    "encodeInto" in Fj || (Fj.encodeInto = function(ss, ds) {
      const xs = Fj.encode(ss);
      return ds.set(xs), {
        read: ss.length,
        written: xs.length
      }
    });
    let ij, Oj, pj, uj = 0;

    function gj(ss, ds) {
      return Oj = ss, pj = ss.exports, ij = ds, Ms = null, hs = null, sj = null, jj = null, xj = null, pj.qMjj(), pj
    }

    function ej(ss) {
      if (void 0 !== pj) return pj;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ds = ys();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return gj(new WebAssembly.Instance(ss, ds), ss)
    }
    async function Rj(ss) {
      if (void 0 !== pj) return pj;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ds = ys();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: xs,
        module: fs
      } = await async function(ss, ds) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, ds)
          } catch (xs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw xs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", xs)
          }
          const fs = await ss.arrayBuffer();
          return await WebAssembly.instantiate(fs, ds)
        } {
          const xs = await WebAssembly.instantiate(ss, ds);
          return xs instanceof WebAssembly.Instance ? {
            instance: xs,
            module: ss
          } : xs
        }
      }(await ss, ds);
      return gj(xs, fs)
    }
  },
  38897: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      e: () => Xs,
      f: () => rs
    });
    var fs = xs(38899),
      Bs = xs(2822),
      Gs = xs(38903);
    const Ys = {
      name: Bs.d,
      url: () => new xs.U(xs(38920)),
      init: fs.default,
      bindings: fs
    };

    function Xs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys,
        ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys,
        xs = arguments.length > 2 ? arguments[2] : void 0;
      return (0, Gs.t)(ss, ds, xs)
    }

    function rs(ss) {
      return (0, Bs.L)((() => ss), fs, Ys)
    }
  },
  38887: (ss, ds, xs) => {
    function fs(ss, ds) {
      return new Error(`${ss}: ${ds instanceof Error?`${ds.name}: ${ds.message}`:String(ds)}`, {
        cause: ds
      })
    }
    xs.d(ds, {
      b: () => fs
    })
  },
  38881: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => rs
    });
    var fs = xs(2827),
      Bs = xs(8398),
      Gs = xs(38887);

    function Ys() {
      return new URL(new xs.U(xs(38893)).href, globalThis.location?.href).href
    }
    let Xs = null;

    function rs() {
      return Xs ??= (async () => (0, fs.J)(new URL(Ys()), (0, Bs.e)("bloxd_wasm_textures")))().catch((ss => {
        throw (0, Gs.b)((0, fs.N)(ss), ss)
      })), Xs
    }
  },
  38865: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      i: () => Gs,
      j: () => rs,
      k: () => Ys,
      n: () => Bs
    });
    const fs = /^alloc_failed (\d+) bytes$/;

    function Bs(ss, ds) {
      return Gs(ss, ds) ? `trap=alloc_failed ${ds} bytes` : `trap=${ss}`
    }

    function Gs(ss, ds) {
      return "unreachable" === ss && ds > 0
    }

    function Ys(ss, ds, xs) {
      const fs = function(ss) {
        return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recursion/i.test(ss.message) ? "stack_overflow" : "js_error"
      }(ss);
      if ("unreachable" !== fs) return {
        kind: fs,
        panic: null,
        refusedBytes: 0
      };
      const Bs = ds(),
        Gs = xs();
      return {
        kind: fs,
        panic: Gs > 0 ? null : Bs,
        refusedBytes: Gs
      }
    }
    const Xs = 300;

    function rs(ss) {
      return ss.replace(/\s*\n\s*/g, " / ").slice(0, Xs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);