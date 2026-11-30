export const id = 222;
export const ids = [221, 222];
export const modules = {
  35538: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      CAPPED_COUNTS_VISIT_CAP: () => Ds,
      reportCappedWasmFailure: () => Fs,
      reportUncappedWasmFailure: () => ls,
      reportWasmCrash: () => ws,
      reportWasmFailure: () => Ks
    });
    var Ts = fs(1949);

    function ws(ss) {
      (0, Ts.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const Ds = Ts.MAX_ERRORS_PER_VISIT - 4;

    function Ks(ss, Qs, fs, ws) {
      (0, Ts.reportClientError)(ss, Qs, fs, !1, Ts.MAX_ERRORS_PER_VISIT, {
        context: ws
      })
    }

    function ls(ss, Qs, fs, ws) {
      (0, Ts.reportClientError)(ss, Qs, fs, !1, 1 / 0, {
        context: ws
      })
    }

    function Fs(ss, Qs, fs, ws) {
      (0, Ts.reportClientError)(ss, Qs, fs, !1, Ds, {
        context: ws
      })
    }
  },
  37896: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Cs,
      g: () => Zs,
      j: () => Ls,
      l: () => ks
    });
    var Ts = fs(37918),
      ws = fs(2454),
      Ds = fs(37939),
      Ks = fs(2457),
      ls = fs(35538),
      Fs = fs(1974),
      vs = fs(4195),
      Us = fs(4689),
      Hs = fs(4680),
      as = fs(37898),
      Bs = fs(1949),
      Os = fs(37903),
      As = fs(37912),
      Ms = fs(2449);
    let ys = !1;
    const es = 40;
    var ns = fs(322),
      Ns = fs(5092);
    const cs = "bloxdWasmFailureReported";

    function Gs() {
      return "undefined" === typeof WebAssembly
    }

    function Cs() {
      return (0, Ts.e)()
    }

    function ks() {
      if (Gs()) return "this browser has no WebAssembly";
      const ss = (0, ws.t)();
      return "compile" === ss || "instantiate" === ss ? `the core wasm didn't load here (${(0,ws.k)()})` : null
    }
    async function hs(ss) {
      return await (0, ns.o)(), await (0, Ds.d)(Ds.c, void 0, ss)
    }

    function Zs() {
      Gs() || (0, Ns.f)((() => {
        hs()
      }))
    }

    function Ls() {
      if (Gs()) return async () => ((0, vs.k)("unsupported", 0), ds("unsupported", "This browser has no WebAssembly"), !1);
      const ss = {
        reloadFailedDownload: !0
      };
      return hs(ss), async () => {
        var Qs;
        const fs = performance.now();
        await hs(ss);
        const Ts = (performance.now() - fs) / 1e3;
        if ((0, ws.V)()) return (0, vs.k)("ready", Ts), ys || (ys = !0, (0, ws.$)((() => {
          if ("call" !== (0, ws.t)()) return;
          const ss = (0, ws.q)(),
            Qs = (0, as.k)(ss, ws.H, ws.mb),
            fs = (0, ws.B)().buffer.byteLength,
            Ts = (0, as.f)(Qs.kind, Qs.refusedBytes),
            Ds = Ts ? "alloc_failed" : Qs.kind,
            Ks = (0, Os.f)(fs),
            ls = Ts ? `_r${Math.floor(Math.log2(Qs.refusedBytes))}` : "",
            Fs = (0, Ms.e)();
          null === Fs && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const vs = new Error((0, As.b)(ss, fs, Qs));
          if (ss instanceof Error && void 0 !== ss.stack) {
            const Qs = ss.stack.split("\n"),
              fs = Qs.length > es ? [...Qs.slice(0, es / 2), ...Qs.slice(-es / 2)] : Qs;
            vs.stack = fs.join("\n")
          }(0, Bs.reportClientError)("wasm_load", vs, `wasm_call_${Ds}_${null!==Fs&&void 0!==Fs?Fs:"unnamed"}_m${Ks}${ls}`)
        }))), (0, Ks.T)(Ds.c.url()) && (0, Fs.b)((() => {
          (0, ls.reportCappedWasmFailure)("wasm_load", Us.b.message, Us.b.code)
        })), !0;
        const ns = Hs.c[null !== (Qs = (0, ws.t)()) && void 0 !== Qs ? Qs : "call"];
        return (0, vs.k)(ns, Ts), ds(ns, (0, ws.k)()), !1
      }
    }

    function ds(ss, Qs) {
      (0, Hs.g)(cs, `Bloxd wasm ${ss}, so the game can't start: ${Qs}`, Qs, ss)
    }
  },
  37912: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      d: () => vs,
      h: () => Ks,
      j: () => Hs
    });
    var Ts = fs(37898),
      ws = fs(8);
    const Ds = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Ks(ss) {
      if (ss instanceof WebAssembly.RuntimeError) return !0;
      const Qs = ss instanceof Error ? ss.stack : void 0;
      return "string" === typeof Qs && Ds.test(Qs)
    }

    function ls(ss, Qs, fs) {
      var ws;
      const Ks = ss instanceof Error ? ss.name : "thrown",
        ls = (ss instanceof Error && null !== (ws = ss.stack) && void 0 !== ws ? ws : "").split("\n").filter((ss => Ds.test(ss))).slice(0, 8).map((ss => ss.trim())),
        Fs = null === Qs ? "wasm memory unknown" : `wasm memory ${Math.round(Qs/2**20)} MB`,
        vs = null === fs.panic ? "" : `, panic: ${(0,Ts.g)(fs.panic)}`,
        Us = `${Ks}: ${ss instanceof Error?ss.message:String(ss)}`;
      return `${(0,Ts.n)(fs.kind,fs.refusedBytes)} ${Us} (${Fs})${vs}${ls.length>0?` | ${ls.join(" < ")}`:""}`
    }
    const Fs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function vs(ss) {
      var Qs;
      let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ss instanceof Error) || !Fs.test(ss.message)) return {};
      if (!("detached" in fs)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, ws.O)(null === (Qs = (0, ws.H)(fs, "detached")) || void 0 === Qs ? void 0 : Qs.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Us = 500;

    function Hs(ss) {
      let Qs = "[object Object]";
      try {
        Qs = String(ss)
      } catch {}
      if ("[object Object]" !== Qs) return Qs;
      try {
        var fs, Ts;
        return null !== (fs = null === (Ts = JSON.stringify(ss)) || void 0 === Ts ? void 0 : Ts.slice(0, Us)) && void 0 !== fs ? fs : Qs
      } catch {
        return Qs
      }
    }
  },
  37954: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bloxd_wasm_bg.5847f32cf6c910314df1.wasm"
  },
  37930: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bloxd_wasm_textures_bg.a17b2294aeb132d4324c.wasm"
  },
  37944: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      fs: () => Ts,
      EnvelopeKind: () => ws,
      ns: () => Ds,
      PhysicsEngine: () => Ks,
      HQ: () => ls,
      XQ: () => Fs,
      PQ: () => vs,
      xf: () => Us,
      BT: () => Hs,
      LT: () => as,
      sw: () => Bs,
      FD: () => Os,
      HD: () => As,
      ll: () => Ms,
      default: () => kQ,
      initSync: () => CQ,
      OF: () => ys,
      MH: () => es,
      LH: () => ns,
      JH: () => Ns,
      rH: () => cs,
      uH: () => Gs,
      IH: () => Cs,
      pH: () => ks,
      xH: () => hs,
      qH: () => Zs,
      mH: () => Ls,
      iH: () => ds,
      VH: () => ts,
      EH: () => rs,
      zH: () => us
    });
    class Ts {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ps.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        cQ.VYj1(ss, 0)
      }
      YH() {
        const ss = cQ.aEUZ(this.__wbg_ptr);
        if (ss[2]) throw OQ(ss[1]);
        return ss[0] >>> 0
      }
      gH() {
        return cQ.aSNP(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = cQ.hv2O();
        return this.__wbg_ptr = ss, ps.register(this, this.__wbg_ptr, this), this
      }
      bH() {
        return cQ.SKaM(this.__wbg_ptr) >>> 0
      }
      WH(ss) {
        const Qs = cQ.QZ6W(this.__wbg_ptr, ss);
        if (Qs[2]) throw OQ(Qs[1]);
        return Qs[0] >>> 0
      }
      XH(ss) {
        const Qs = cQ.xOdM(this.__wbg_ptr, ss);
        if (Qs[2]) throw OQ(Qs[1]);
        return Qs[0] >>> 0
      }
    }
    Symbol.dispose && (Ts.prototype[Symbol.dispose] = Ts.prototype.free);
    const ws = Object.freeze({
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
    class Ds {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, xs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        cQ.CuPc(ss, 0)
      }
      oH(ss, Qs) {
        const fs = cQ.Sf9z(this.__wbg_ptr, ss, Qs);
        if (fs[2]) throw OQ(fs[1]);
        return fs[0] >>> 0
      }
      SH(ss) {
        const Qs = cQ.HXIg(this.__wbg_ptr, ss);
        if (Qs[2]) throw OQ(Qs[1]);
        return Qs[0] >>> 0
      }
      sa() {
        cQ.pKfs(this.__wbg_ptr)
      }
      static Qa() {
        return cQ.wCUa() >>> 0
      }
      fa() {
        return cQ.dint(this.__wbg_ptr) >>> 0
      }
      Ta() {
        const ss = cQ.gQcc(this.__wbg_ptr);
        return 0 === ss[0] ? void 0 : ss[1]
      }
      Da() {
        return cQ.t5Ww(this.__wbg_ptr) >>> 0
      }
      Ka() {
        return cQ.kIMU(this.__wbg_ptr) >>> 0
      }
      static PH() {
        return cQ.mw3E() >>> 0
      }
      constructor() {
        const ss = cQ.UcMt();
        return this.__wbg_ptr = ss, xs.register(this, this.__wbg_ptr, this), this
      }
      la() {
        return cQ.VHLy(this.__wbg_ptr) >>> 0
      }
      Fa() {
        return cQ.Ayl8(this.__wbg_ptr) >>> 0
      }
      va() {
        return cQ.G2GM(this.__wbg_ptr) >>> 0
      }
      RH(ss) {
        return cQ.n0xL(this.__wbg_ptr, ss) >>> 0
      }
      reserve(ss, Qs) {
        const fs = cQ.Hwg9(this.__wbg_ptr, ss, Qs);
        if (fs[1]) throw OQ(fs[0])
      }
      aa(ss, Qs) {
        const fs = UQ(ss, cQ.hed0),
          Ts = GQ;
        cQ.SwfM(this.__wbg_ptr, fs, Ts, Qs)
      }
      text() {
        let ss, Qs;
        try {
          const fs = cQ.reFI(this.__wbg_ptr);
          return ss = fs[0], Qs = fs[1], Ss(fs[0], fs[1])
        } finally {
          cQ.v2F7(ss, Qs, 1)
        }
      }
    }
    Symbol.dispose && (Ds.prototype[Symbol.dispose] = Ds.prototype.free);
    class Ks {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, qs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        cQ.qU0K(ss, 0)
      }
      Oa(ss, Qs) {
        gs(Qs, Ts);
        const fs = cQ.J01A(this.__wbg_ptr, ss, Qs.__wbg_ptr);
        if (fs[2]) throw OQ(fs[1]);
        return fs[0] >>> 0
      }
      Aa() {
        const ss = cQ.IEKP(this.__wbg_ptr);
        if (ss[1]) throw OQ(ss[0])
      }
      na(ss, Qs, fs, Ts, ws, Ds, Ks, Fs, vs, Us, Hs) {
        gs(ss, ls);
        const as = cQ.Owln(this.__wbg_ptr, ss.__wbg_ptr, Qs, fs, Ts, ws, Ds, Ks, Fs, vs, Us, Hs);
        if (as[2]) throw OQ(as[1]);
        return as[0]
      }
      Na() {
        const ss = cQ.HLKx(this.__wbg_ptr);
        var Qs = bs(ss[0], ss[1]).slice();
        return cQ.v2F7(ss[0], 8 * ss[1], 8), Qs
      }
      ca() {
        return cQ.rkzt(this.__wbg_ptr) >>> 0
      }
      Ga() {
        return cQ.Ls83(this.__wbg_ptr) >>> 0
      }
      ja() {
        return cQ.sqpX(this.__wbg_ptr) >>> 0
      }
      constructor(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        const Fs = cQ.r6IC(ss, Qs, fs, Ts, ws, Ds, Ks, ls);
        if (Fs[2]) throw OQ(Fs[1]);
        return this.__wbg_ptr = Fs[0], qs.register(this, this.__wbg_ptr, this), this
      }
      ha(ss) {
        gs(ss, Ts);
        const Qs = cQ.AVfl(this.__wbg_ptr, ss.__wbg_ptr);
        if (Qs[2]) throw OQ(Qs[1]);
        return Qs[0] >>> 0
      }
      Za(ss) {
        const Qs = cQ.wAg5(this.__wbg_ptr, ss);
        if (Qs[1]) throw OQ(Qs[0])
      }
      La() {
        return cQ.tyL2(this.__wbg_ptr) >>> 0
      }
      resume(ss, Qs) {
        gs(ss, ls), gs(Qs, Ts);
        const fs = cQ.bGjv(this.__wbg_ptr, ss.__wbg_ptr, Qs.__wbg_ptr);
        if (fs[2]) throw OQ(fs[1]);
        return fs[0] >>> 0
      }
      Ia(ss) {
        const Qs = cQ.OCS8(this.__wbg_ptr, ss);
        if (Qs[1]) throw OQ(Qs[0])
      }
      ma(ss, Qs) {
        gs(Qs, Ts);
        const fs = cQ.forj(this.__wbg_ptr, ss, Qs.__wbg_ptr);
        if (fs[1]) throw OQ(fs[0])
      }
      Ea(ss) {
        const Qs = aQ(ss, cQ.hed0),
          fs = GQ,
          Ts = cQ.FLZt(this.__wbg_ptr, Qs, fs);
        if (Ts[1]) throw OQ(Ts[0])
      }
      ya(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = cQ.YaD5(this.__wbg_ptr, ss, Qs, fs, Ts, ws, Ds);
        if (Ks[1]) throw OQ(Ks[0])
      }
      ea(ss, Qs, fs, Ts) {
        const ws = UQ(ss, cQ.hed0),
          Ds = GQ,
          Ks = aQ(Qs, cQ.hed0),
          ls = GQ,
          Fs = aQ(fs, cQ.hed0),
          vs = GQ,
          Us = aQ(Ts, cQ.hed0),
          Hs = GQ,
          as = cQ.eu72(this.__wbg_ptr, ws, Ds, Ks, ls, Fs, vs, Us, Hs);
        if (as[1]) throw OQ(as[0])
      }
      Ya(ss, Qs) {
        gs(Qs, Ts);
        const fs = cQ.VaTc(this.__wbg_ptr, ss, Qs.__wbg_ptr);
        if (fs[1]) throw OQ(fs[0])
      }
      ka(ss, Qs, fs) {
        const Ts = cQ.rXs8(this.__wbg_ptr, ss, Qs, fs);
        if (Ts[1]) throw OQ(Ts[0])
      }
      ba(ss, Qs, fs, Ts, ws, Ds, Ks, Fs, vs, Us) {
        gs(ss, ls);
        return cQ.T2Jy(this.__wbg_ptr, ss.__wbg_ptr, Qs, fs, Ts, ws, Ds, Ks, Fs, vs, Us)
      }
    }
    Symbol.dispose && (Ks.prototype[Symbol.dispose] = Ks.prototype.free);
    class ls {
      static __wrap(ss) {
        const Qs = Object.create(ls.prototype);
        return Qs.__wbg_ptr = ss, ms.register(Qs, Qs.__wbg_ptr, Qs), Qs
      }
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ms.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        cQ.dOhA(ss, 0)
      }
      Xa(ss) {
        const Qs = cQ.aM5I(this.__wbg_ptr, ss);
        if (Qs[2]) throw OQ(Qs[1]);
        return Qs[0] >>> 0
      }
      Ra(ss, Qs, fs) {
        return cQ.UMMm(this.__wbg_ptr, ss, Qs, fs)
      }
      Pa(ss, Qs, fs) {
        return cQ.Gtnx(this.__wbg_ptr, ss, Qs, fs) >>> 0
      }
      oa(ss, Qs, fs, Ts) {
        return 0 !== cQ.q0kl(this.__wbg_ptr, ss, Qs, fs, Ts)
      }
      Sa() {
        cQ.w77k(this.__wbg_ptr)
      }
      sB(ss) {
        const Qs = cQ.So8B(this.__wbg_ptr, ss);
        if (Qs[3]) throw OQ(Qs[2]);
        var fs = Xs(Qs[0], Qs[1]).slice();
        return cQ.v2F7(Qs[0], 1 * Qs[1], 1), fs
      }
      evict(ss, Qs) {
        return cQ.QW6T(this.__wbg_ptr, ss, Qs) >>> 0
      }
      QB() {
        cQ.zqRX(this.__wbg_ptr)
      }
      fB(ss, Qs, fs) {
        cQ.Do4j(this.__wbg_ptr, ss, Qs, fs)
      }
      TB(ss) {
        const Qs = cQ.JkGv(this.__wbg_ptr, ss);
        if (Qs[1]) throw OQ(Qs[0])
      }
      wB() {
        return cQ.wl8f(this.__wbg_ptr) >>> 0
      }
      DB() {
        return cQ.xK0p(this.__wbg_ptr) >>> 0
      }
      lB(ss, Qs, fs) {
        cQ.Qoud(this.__wbg_ptr, ss, Qs, fs)
      }
      FB(ss, Qs, fs) {
        cQ.KcEi(this.__wbg_ptr, ss, Qs, fs)
      }
      vB() {
        return cQ.DGRm(this.__wbg_ptr) >>> 0
      }
      UB() {
        return cQ.ZnKR(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = cQ.VlP6();
        return this.__wbg_ptr = ss, ms.register(this, this.__wbg_ptr, this), this
      }
      static HB() {
        const ss = cQ.L3m5();
        return ls.__wrap(ss)
      }
      aB() {
        return cQ.D4fH(this.__wbg_ptr) >>> 0
      }
      BB() {
        return cQ.OWjp(this.__wbg_ptr) >>> 0
      }
      OB(ss, Qs, fs, Ts) {
        const ws = cQ.d7Y4(this.__wbg_ptr, ss, Qs, fs, Ts);
        if (ws[1]) throw OQ(ws[0])
      }
      AB() {
        return cQ.rL0O(this.__wbg_ptr) >>> 0
      }
      yB() {
        return cQ.ns1V(this.__wbg_ptr) >>> 0
      }
      eB(ss, Qs, fs, Ts) {
        cQ.DkCK(this.__wbg_ptr, ss, Qs, fs, Ts)
      }
      nB(ss) {
        cQ.pdnO(this.__wbg_ptr, ss)
      }
      cB(ss, Qs, fs, Ts, ws) {
        const Ds = HQ(Qs, cQ.hed0),
          Ks = GQ,
          ls = UQ(fs, cQ.hed0),
          Fs = GQ,
          vs = aQ(Ts, cQ.hed0),
          Us = GQ,
          Hs = cQ.Yaz7(this.__wbg_ptr, ss, Ds, Ks, ls, Fs, vs, Us, ws);
        if (Hs[1]) throw OQ(Hs[0])
      }
      NB(ss, Qs, fs, Ts) {
        const ws = HQ(ss, cQ.hed0),
          Ds = GQ,
          Ks = UQ(Qs, cQ.hed0),
          ls = GQ,
          Fs = aQ(fs, cQ.hed0),
          vs = GQ,
          Us = HQ(Ts, cQ.hed0),
          Hs = GQ,
          as = cQ.SOZb(this.__wbg_ptr, ws, Ds, Ks, ls, Fs, vs, Us, Hs);
        if (as[1]) throw OQ(as[0])
      }
      hB(ss) {
        const Qs = HQ(ss, cQ.hed0),
          fs = GQ,
          Ts = cQ.zknn(this.__wbg_ptr, Qs, fs);
        if (Ts[1]) throw OQ(Ts[0])
      }
      ZB() {
        return cQ.NKhD(this.__wbg_ptr) >>> 0
      }
      LB(ss) {
        const Qs = cQ.unA4(this.__wbg_ptr, ss);
        if (Qs[2]) throw OQ(Qs[1]);
        return Qs[0] >>> 0
      }
      steer() {
        return cQ.j5YB(this.__wbg_ptr) >>> 0
      }
      dB() {
        const ss = cQ.hrLB(this.__wbg_ptr);
        var Qs = bs(ss[0], ss[1]).slice();
        return cQ.v2F7(ss[0], 8 * ss[1], 8), Qs
      }
      tB() {
        return cQ.LOBS(this.__wbg_ptr) >>> 0
      }
      Ja() {
        const ss = cQ.hoP7(this.__wbg_ptr);
        var Qs, fs, Ts = (Qs = ss[0], fs = ss[1], Qs >>>= 0, (null !== os && 0 !== os.byteLength || (os = new Int32Array(cQ.memory.buffer)), os).subarray(Qs / 4, Qs / 4 + fs)).slice();
        return cQ.v2F7(ss[0], 4 * ss[1], 4), Ts
      }
    }
    Symbol.dispose && (ls.prototype[Symbol.dispose] = ls.prototype.free);
    class Fs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, is.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        cQ.tQVe(ss, 0)
      }
      AH(ss) {
        const Qs = UQ(ss, cQ.hed0),
          fs = GQ,
          Ts = cQ.R0AB(this.__wbg_ptr, Qs, fs);
        if (Ts[1]) throw OQ(Ts[0])
      }
      JB() {
        return cQ.Cdf2(this.__wbg_ptr) >>> 0
      }
      rB() {
        return cQ.dDgg(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ss = cQ.epe2();
        return this.__wbg_ptr = ss, is.register(this, this.__wbg_ptr, this), this
      }
      run(ss, Qs) {
        gs(ss, ls);
        const fs = cQ.FrJY(this.__wbg_ptr, ss.__wbg_ptr, Qs);
        if (fs[2]) throw OQ(fs[1]);
        return fs[0] >>> 0
      }
      uB(ss) {
        const Qs = UQ(ss, cQ.hed0),
          fs = GQ;
        cQ.eXN7(this.__wbg_ptr, Qs, fs)
      }
      IB(ss) {
        const Qs = UQ(ss, cQ.hed0),
          fs = GQ;
        cQ.gxqV(this.__wbg_ptr, Qs, fs)
      }
    }
    Symbol.dispose && (Fs.prototype[Symbol.dispose] = Fs.prototype.free);
    class vs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Vs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        cQ.YpF2(ss, 0)
      }
      xB(ss, Qs) {
        const fs = HQ(ss, cQ.hed0),
          Ts = GQ;
        return cQ.nSBv(this.__wbg_ptr, fs, Ts, Qs) >>> 0
      }
      qB(ss, Qs, fs) {
        gs(ss, ls);
        const Ts = HQ(fs, cQ.hed0),
          ws = GQ,
          Ds = cQ.xKvo(this.__wbg_ptr, ss.__wbg_ptr, Qs, Ts, ws);
        if (Ds[2]) throw OQ(Ds[1]);
        return Ds[0] >>> 0
      }
      pB(ss) {
        return cQ.n332(this.__wbg_ptr, ss) >>> 0
      }
      constructor() {
        const ss = cQ.BYI0();
        return this.__wbg_ptr = ss, Vs.register(this, this.__wbg_ptr, this), this
      }
      scan(ss, Qs) {
        gs(ss, ls);
        const fs = cQ.g4Cl(this.__wbg_ptr, ss.__wbg_ptr, Qs);
        if (fs[2]) throw OQ(fs[1]);
        return fs[0] >>> 0
      }
      VB(ss) {
        const Qs = HQ(ss, cQ.hed0),
          fs = GQ;
        cQ.Udt0(this.__wbg_ptr, Qs, fs)
      }
      iB() {
        return cQ.quVE(this.__wbg_ptr) >>> 0
      }
      mB() {
        return cQ.a5FU(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (vs.prototype[Symbol.dispose] = vs.prototype.free);
    class Us {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Es.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        cQ.ZcwZ(ss, 0)
      }
      zB(ss) {
        const Qs = cQ.DewR(this.__wbg_ptr, ss);
        if (Qs[2]) throw OQ(Qs[1]);
        return Qs[0] >>> 0
      }
      compute(ss, Qs, fs, Ts) {
        var ws = FQ(Ts) ? 0 : BQ(Ts, cQ.hed0, cQ.wQeK),
          Ds = GQ;
        const Ks = cQ.MUUf(this.__wbg_ptr, ss, FQ(Qs) ? Number.MAX_SAFE_INTEGER : Qs | 0, fs, ws, Ds);
        if (Ks[2]) throw OQ(Ks[1]);
        return Ks[0] >>> 0
      }
      gB(ss) {
        const Qs = BQ(ss, cQ.hed0, cQ.wQeK),
          fs = GQ;
        cQ.jTMm(this.__wbg_ptr, Qs, fs)
      }
      bB() {
        return cQ.RQ2v(this.__wbg_ptr)
      }
      WB(ss) {
        return cQ.iapl(this.__wbg_ptr, ss) >>> 0
      }
      XB() {
        return cQ.pMYr(this.__wbg_ptr) >>> 0
      }
      RB() {
        return cQ.Czz4(this.__wbg_ptr) >>> 0
      }
      PB(ss, Qs) {
        const fs = cQ.rF4M(this.__wbg_ptr, ss, Qs);
        if (fs[1]) throw OQ(fs[0])
      }
      oB() {
        return cQ.TpU5(this.__wbg_ptr) >>> 0
      }
      SB() {
        return cQ.l5EU(this.__wbg_ptr) >>> 0
      }
      sO() {
        return cQ.z1t6(this.__wbg_ptr) >>> 0
      }
      YB(ss, Qs, fs) {
        const Ts = UQ(ss, cQ.hed0),
          ws = GQ,
          Ds = UQ(Qs, cQ.hed0),
          Ks = GQ,
          ls = cQ.usz5(this.__wbg_ptr, Ts, ws, Ds, Ks, fs);
        if (ls[1]) throw OQ(ls[0])
      }
      fO() {
        return cQ.QqIZ(this.__wbg_ptr) >>> 0
      }
      mesh(ss, Qs, fs, Ts, ws) {
        const Ds = cQ.uIUj(this.__wbg_ptr, ss, Qs, fs, Ts, ws);
        if (Ds[2]) throw OQ(Ds[1]);
        return Ds[0] >>> 0
      }
      constructor(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys, es, ns, Ns) {
        const cs = vQ(ss, cQ.hed0),
          Gs = GQ,
          Cs = aQ(Qs, cQ.hed0),
          ks = GQ,
          hs = UQ(fs, cQ.hed0),
          Zs = GQ,
          Ls = HQ(Ts, cQ.hed0),
          ds = GQ,
          ts = HQ(ws, cQ.hed0),
          rs = GQ,
          us = UQ(Ds, cQ.hed0),
          Is = GQ,
          ps = UQ(Ks, cQ.hed0),
          xs = GQ,
          qs = aQ(ls, cQ.hed0),
          ms = GQ,
          is = aQ(Fs, cQ.hed0),
          Vs = GQ,
          zs = HQ(vs, cQ.hed0),
          Ys = GQ;
        var gs = FQ(Us) ? 0 : vQ(Us, cQ.hed0),
          bs = GQ;
        const Ws = UQ(Hs, cQ.hed0),
          Xs = GQ,
          Rs = HQ(as, cQ.hed0),
          Ps = GQ;
        var os = FQ(Bs) ? 0 : HQ(Bs, cQ.hed0),
          Ss = GQ,
          sQ = FQ(Os) ? 0 : HQ(Os, cQ.hed0),
          QQ = GQ;
        const fQ = aQ(As, cQ.hed0),
          TQ = GQ,
          wQ = cQ.OOGI(cs, Gs, Cs, ks, hs, Zs, Ls, ds, ts, rs, us, Is, ps, xs, qs, ms, is, Vs, zs, Ys, gs, bs, Ws, Xs, Rs, Ps, os, Ss, sQ, QQ, fQ, TQ, Ms, ys, es, ns, Ns);
        if (wQ[2]) throw OQ(wQ[1]);
        return this.__wbg_ptr = wQ[0], Es.register(this, this.__wbg_ptr, this), this
      }
      QO(ss, Qs) {
        const fs = UQ(ss, cQ.hed0),
          Ts = GQ,
          ws = cQ.gww1(this.__wbg_ptr, fs, Ts, Qs);
        if (ws[3]) throw OQ(ws[2]);
        var Ds = Xs(ws[0], ws[1]).slice();
        return cQ.v2F7(ws[0], 1 * ws[1], 1), Ds
      }
      TO(ss) {
        cQ.O37b(this.__wbg_ptr, FQ(ss) ? 16777215 : ss)
      }
      wO(ss) {
        return cQ.gOh3(this.__wbg_ptr, ss) >>> 0
      }
      KO() {
        return cQ.zcuo(this.__wbg_ptr) >>> 0
      }
      DO() {
        const ss = cQ.vkOB(this.__wbg_ptr);
        if (ss[2]) throw OQ(ss[1]);
        return 0 !== ss[0]
      }
      lO() {
        return cQ.mFvK(this.__wbg_ptr) >>> 0
      }
      FO() {
        return cQ.IltT(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Us.prototype[Symbol.dispose] = Us.prototype.free);
    class Hs {
      __destroy_into_raw() {
        const ss = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zs.unregister(this), ss
      }
      free() {
        const ss = this.__destroy_into_raw();
        cQ.TpEd(ss, 0)
      }
      compute(ss, Qs, fs, Ts) {
        var ws = FQ(Ts) ? 0 : BQ(Ts, cQ.hed0, cQ.wQeK),
          Ds = GQ;
        const Ks = cQ.TZEN(this.__wbg_ptr, ss, FQ(Qs) ? Number.MAX_SAFE_INTEGER : Qs | 0, fs, ws, Ds);
        if (Ks[2]) throw OQ(Ks[1]);
        return Ks[0] >>> 0
      }
      gB(ss) {
        const Qs = BQ(ss, cQ.hed0, cQ.wQeK),
          fs = GQ;
        cQ.TEJG(this.__wbg_ptr, Qs, fs)
      }
      SB() {
        return cQ.E3pD(this.__wbg_ptr) >>> 0
      }
      sO() {
        return cQ.NoR7(this.__wbg_ptr) >>> 0
      }
      vO(ss) {
        const Qs = cQ.Dhhf(this.__wbg_ptr, ss);
        if (Qs[2]) throw OQ(Qs[1]);
        return Qs[0] >>> 0
      }
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = vQ(ss, cQ.hed0),
          ls = GQ,
          Fs = aQ(Qs, cQ.hed0),
          vs = GQ,
          Us = UQ(fs, cQ.hed0),
          Hs = GQ,
          as = HQ(Ts, cQ.hed0),
          Bs = GQ,
          Os = cQ.zV4s(Ks, ls, Fs, vs, Us, Hs, as, Bs, ws, Ds);
        if (Os[2]) throw OQ(Os[1]);
        return this.__wbg_ptr = Os[0], zs.register(this, this.__wbg_ptr, this), this
      }
      KO() {
        return cQ.JkXB(this.__wbg_ptr) >>> 0
      }
      DO() {
        const ss = cQ.cHGK(this.__wbg_ptr);
        if (ss[2]) throw OQ(ss[1]);
        return 0 !== ss[0]
      }
      lO() {
        return cQ.hMB9(this.__wbg_ptr) >>> 0
      }
    }

    function as() {
      const ss = cQ.tbYx();
      var Qs = Ws(ss[0], ss[1]).slice();
      return cQ.v2F7(ss[0], 4 * ss[1], 4), Qs
    }

    function Bs(ss, Qs) {
      let fs, Ts;
      try {
        const ws = vQ(ss, cQ.hed0),
          Ds = GQ,
          Ks = BQ(Qs, cQ.hed0, cQ.wQeK),
          ls = GQ,
          Fs = cQ.hTNf(ws, Ds, Ks, ls);
        return fs = Fs[0], Ts = Fs[1], Ss(Fs[0], Fs[1])
      } finally {
        cQ.v2F7(fs, Ts, 1)
      }
    }

    function Os() {
      const ss = cQ.TinO();
      var Qs = Ws(ss[0], ss[1]).slice();
      return cQ.v2F7(ss[0], 4 * ss[1], 4), Qs
    }

    function As(ss) {
      return 0 !== cQ.blD2(ss)
    }

    function Ms(ss, Qs) {
      const fs = BQ(ss, cQ.hed0, cQ.wQeK),
        Ts = GQ,
        ws = cQ.XDGp(fs, Ts, Qs);
      if (ws[1]) throw OQ(ws[0])
    }

    function ys() {
      cQ.qHfs()
    }

    function es() {
      return cQ.dZ9r() >>> 0
    }

    function ns(ss) {
      return 0 !== cQ.vdDb(ss)
    }

    function Ns(ss) {
      return 0 !== cQ.Cm4a(ss)
    }

    function cs(ss) {
      cQ.TwfZ(ss)
    }

    function Gs() {
      return cQ.yCkx() >>> 0
    }

    function Cs() {
      return cQ.Pj9J() >>> 0
    }

    function ks() {
      return 0 !== cQ.aYHP()
    }

    function hs() {
      const ss = cQ.USmD();
      var Qs = Ws(ss[0], ss[1]).slice();
      return cQ.v2F7(ss[0], 4 * ss[1], 4), Qs
    }

    function Zs() {
      const ss = cQ.Awyo();
      var Qs = Ws(ss[0], ss[1]).slice();
      return cQ.v2F7(ss[0], 4 * ss[1], 4), Qs
    }

    function Ls() {
      const ss = cQ.hmUR();
      var Qs = Ws(ss[0], ss[1]).slice();
      return cQ.v2F7(ss[0], 4 * ss[1], 4), Qs
    }

    function ds() {
      return cQ.QPtq() >>> 0
    }

    function ts() {
      cQ.ZiRN()
    }

    function rs() {
      let ss, Qs;
      try {
        const fs = cQ.uQTH();
        return ss = fs[0], Qs = fs[1], Ss(fs[0], fs[1])
      } finally {
        cQ.v2F7(ss, Qs, 1)
      }
    }

    function us(ss) {
      cQ.xl7F(Ys(ss))
    }

    function Is() {
      return {
        __proto__: null,
        tG8q: {
          __proto__: null,
          HEJ7: function(ss, Qs) {
            return Ys(Error(Ss(ss, Qs)))
          },
          Fn9a: function(ss, Qs) {
            throw new Error(Ss(ss, Qs))
          },
          Fn7i: function(ss) {
            DQ(ss).call()
          },
          NoRV: function(ss, Qs) {
            console.error(Ss(ss, Qs))
          },
          qm6Z: function() {
            return performance.now()
          },
          FzBI: function(ss) {
            OQ(ss)
          }
        }
      }
    }
    Symbol.dispose && (Hs.prototype[Symbol.dispose] = Hs.prototype.free);
    const ps = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => cQ.VYj1(ss, 1))),
      xs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => cQ.CuPc(ss, 1))),
      qs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => cQ.qU0K(ss, 1))),
      ms = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => cQ.dOhA(ss, 1))),
      is = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => cQ.tQVe(ss, 1))),
      Vs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => cQ.YpF2(ss, 1))),
      Es = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => cQ.ZcwZ(ss, 1))),
      zs = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ss => cQ.TpEd(ss, 1)));

    function Ys(ss) {
      lQ === KQ.length && KQ.push(KQ.length + 1);
      const Qs = lQ;
      return lQ = KQ[Qs], KQ[Qs] = ss, Qs
    }

    function gs(ss, Qs) {
      if (!(ss instanceof Qs)) throw new Error(`expected instance of ${Qs.name}`)
    }

    function bs(ss, Qs) {
      return ss >>>= 0, Ps().subarray(ss / 8, ss / 8 + Qs)
    }

    function Ws(ss, Qs) {
      return ss >>>= 0, fQ().subarray(ss / 4, ss / 4 + Qs)
    }

    function Xs(ss, Qs) {
      return ss >>>= 0, wQ().subarray(ss / 1, ss / 1 + Qs)
    }
    let Rs = null;

    function Ps() {
      return null !== Rs && 0 !== Rs.byteLength || (Rs = new Float64Array(cQ.memory.buffer)), Rs
    }
    let os = null;

    function Ss(ss, Qs) {
      return function(ss, Qs) {
        yQ += Qs, yQ >= MQ && (AQ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), AQ.decode(), yQ = Qs);
        return AQ.decode(wQ().subarray(ss, ss + Qs))
      }(ss >>> 0, Qs)
    }
    let sQ = null;
    let QQ = null;

    function fQ() {
      return null !== QQ && 0 !== QQ.byteLength || (QQ = new Uint32Array(cQ.memory.buffer)), QQ
    }
    let TQ = null;

    function wQ() {
      return null !== TQ && 0 !== TQ.byteLength || (TQ = new Uint8Array(cQ.memory.buffer)), TQ
    }

    function DQ(ss) {
      return KQ[ss]
    }
    let KQ = new Array(1024).fill(void 0);
    KQ.push(void 0, null, !0, !1);
    let lQ = KQ.length;

    function FQ(ss) {
      return void 0 === ss || null === ss
    }

    function vQ(ss, Qs) {
      const fs = Qs(2 * ss.length, 2) >>> 0;
      return (null !== sQ && 0 !== sQ.byteLength || (sQ = new Uint16Array(cQ.memory.buffer)), sQ).set(ss, fs / 2), GQ = ss.length, fs
    }

    function UQ(ss, Qs) {
      const fs = Qs(4 * ss.length, 4) >>> 0;
      return fQ().set(ss, fs / 4), GQ = ss.length, fs
    }

    function HQ(ss, Qs) {
      const fs = Qs(1 * ss.length, 1) >>> 0;
      return wQ().set(ss, fs / 1), GQ = ss.length, fs
    }

    function aQ(ss, Qs) {
      const fs = Qs(8 * ss.length, 8) >>> 0;
      return Ps().set(ss, fs / 8), GQ = ss.length, fs
    }

    function BQ(ss, Qs, fs) {
      if (void 0 === fs) {
        const fs = eQ.encode(ss),
          Ts = Qs(fs.length, 1) >>> 0;
        return wQ().subarray(Ts, Ts + fs.length).set(fs), GQ = fs.length, Ts
      }
      let Ts = ss.length,
        ws = Qs(Ts, 1) >>> 0;
      const Ds = wQ();
      let Ks = 0;
      for (; Ks < Ts; Ks++) {
        const Qs = ss.charCodeAt(Ks);
        if (Qs > 127) break;
        Ds[ws + Ks] = Qs
      }
      if (Ks !== Ts) {
        0 !== Ks && (ss = ss.slice(Ks)), ws = fs(ws, Ts, Ts = Ks + 3 * ss.length, 1) >>> 0;
        const Qs = wQ().subarray(ws + Ks, ws + Ts);
        Ks += eQ.encodeInto(ss, Qs).written, ws = fs(ws, Ts, Ks, 1) >>> 0
      }
      return GQ = Ks, ws
    }

    function OQ(ss) {
      const Qs = DQ(ss);
      return function(ss) {
        ss < 1028 || (KQ[ss] = lQ, lQ = ss)
      }(ss), Qs
    }
    let AQ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    AQ.decode();
    const MQ = 2146435072;
    let yQ = 0;
    const eQ = new TextEncoder;
    "encodeInto" in eQ || (eQ.encodeInto = function(ss, Qs) {
      const fs = eQ.encode(ss);
      return Qs.set(fs), {
        read: ss.length,
        written: fs.length
      }
    });
    let nQ, NQ, cQ, GQ = 0;

    function jQ(ss, Qs) {
      return NQ = ss, cQ = ss.exports, nQ = Qs, Rs = null, os = null, sQ = null, QQ = null, TQ = null, cQ.xKY8(), cQ
    }

    function CQ(ss) {
      if (void 0 !== cQ) return cQ;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module: ss
      } = ss) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qs = Is();
      ss instanceof WebAssembly.Module || (ss = new WebAssembly.Module(ss));
      return jQ(new WebAssembly.Instance(ss, Qs), ss)
    }
    async function kQ(ss) {
      if (void 0 !== cQ) return cQ;
      void 0 !== ss && (Object.getPrototypeOf(ss) === Object.prototype ? ({
        module_or_path: ss
      } = ss) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Qs = Is();
      ("string" === typeof ss || "function" === typeof Request && ss instanceof Request || "function" === typeof URL && ss instanceof URL) && (ss = fetch(ss));
      const {
        instance: fs,
        module: Ts
      } = await async function(ss, Qs) {
        if ("function" === typeof Response && ss instanceof Response) {
          if (!ss.ok) throw new Error(`failed to fetch Wasm: ${ss.status} ${ss.statusText} fetching '${ss.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ss, Qs)
          } catch (fs) {
            if (! function(ss) {
                switch (ss) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ss.type) || "application/wasm" === ss.headers.get("Content-Type")) throw fs;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", fs)
          }
          const Ts = await ss.arrayBuffer();
          return await WebAssembly.instantiate(Ts, Qs)
        } {
          const fs = await WebAssembly.instantiate(ss, Qs);
          return fs instanceof WebAssembly.Instance ? {
            instance: fs,
            module: ss
          } : fs
        }
      }(await ss, Qs);
      return jQ(fs, Ts)
    }
  },
  37939: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      d: () => ls,
      f: () => Fs
    });
    var Ts = fs(37944),
      ws = fs(2454),
      Ds = fs(37948);
    const Ks = {
      name: ws.e,
      url: () => new fs.U(fs(37954)),
      init: Ts.default,
      bindings: Ts
    };

    function ls() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks,
        Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks,
        fs = arguments.length > 2 ? arguments[2] : void 0;
      return (0, Ds.p)(ss, Qs, fs)
    }

    function Fs(ss) {
      return (0, ws.O)((() => ss), Ts, Ks)
    }
  },
  37927: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return new Error(`${ss}: ${Qs instanceof Error?`${Qs.name}: ${Qs.message}`:String(Qs)}`, {
        cause: Qs
      })
    }
    fs.d(Qs, {
      c: () => Ts
    })
  },
  37918: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks,
      e: () => Fs
    });
    var Ts = fs(2457),
      ws = fs(7785),
      Ds = fs(37927);

    function Ks() {
      return new URL(new fs.U(fs(37930)).href, globalThis.location?.href).href
    }
    let ls = null;

    function Fs() {
      return ls ??= (async () => (0, Ts.F)(new URL(Ks()), (0, ws.c)("bloxd_wasm_textures")))().catch((ss => {
        throw (0, Ds.c)((0, Ts.N)(ss), ss)
      })), ls
    }
  },
  37898: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      f: () => Ds,
      g: () => Fs,
      k: () => Ks,
      n: () => ws
    });
    const Ts = /^alloc_failed (\d+) bytes$/;

    function ws(ss, Qs) {
      return Ds(ss, Qs) ? `trap=alloc_failed ${Qs} bytes` : `trap=${ss}`
    }

    function Ds(ss, Qs) {
      return "unreachable" === ss && Qs > 0
    }

    function Ks(ss, Qs, fs) {
      const Ts = function(ss) {
        return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recursion/i.test(ss.message) ? "stack_overflow" : "js_error"
      }(ss);
      if ("unreachable" !== Ts) return {
        kind: Ts,
        panic: null,
        refusedBytes: 0
      };
      const ws = Qs(),
        Ds = fs();
      return {
        kind: Ts,
        panic: Ds > 0 ? null : ws,
        refusedBytes: Ds
      }
    }
    const ls = 300;

    function Fs(ss) {
      return ss.replace(/\s*\n\s*/g, " / ").slice(0, ls)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);