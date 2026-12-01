export const id = 231;
export const ids = [230, 231];
export const modules = {
  35847: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CAPPED_COUNTS_VISIT_CAP: () => vF,
      reportCappedWasmFailure: () => KF,
      reportUncappedWasmFailure: () => tF,
      reportWasmCrash: () => oF,
      reportWasmFailure: () => WF
    });
    var HF = pF(2038);

    function oF(FF) {
      (0, HF.reportClientError)("wasm_load", FF.message, FF.code)
    }
    const vF = HF.MAX_ERRORS_PER_VISIT - 4;

    function WF(FF, jF, pF, oF) {
      (0, HF.reportClientError)(FF, jF, pF, !1, HF.MAX_ERRORS_PER_VISIT, {
        context: oF
      })
    }

    function tF(FF, jF, pF, oF) {
      (0, HF.reportClientError)(FF, jF, pF, !1, 1 / 0, {
        context: oF
      })
    }

    function KF(FF, jF, pF, oF) {
      (0, HF.reportClientError)(FF, jF, pF, !1, vF, {
        context: oF
      })
    }
  },
  38242: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => OF,
      d: () => QF,
      f: () => mF,
      g: () => YF
    });
    var HF = pF(38257),
      oF = pF(2530),
      vF = pF(38277),
      WF = pF(2533),
      tF = pF(35847),
      KF = pF(2055),
      zF = pF(4256),
      CF = pF(4777),
      qF = pF(4769),
      gF = pF(38247),
      iF = pF(2038),
      lF = pF(38251),
      sF = pF(38253),
      ZF = pF(2528);
    let yF = !1;
    const JF = 40;
    var RF = pF(317),
      DF = pF(5174);
    const hF = "bloxdWasmFailureReported";

    function bF() {
      return "undefined" === typeof WebAssembly
    }

    function OF() {
      return (0, HF.f)()
    }

    function YF() {
      if (bF()) return "this browser has no WebAssembly";
      const FF = (0, oF.p)();
      return "compile" === FF || "instantiate" === FF ? `the core wasm didn't load here (${(0,oF.j)()})` : null
    }
    async function XF(FF) {
      return await (0, RF.n)(), await (0, vF.i)(vF.e, void 0, FF)
    }

    function QF() {
      bF() || (0, DF.e)((() => {
        XF()
      }))
    }

    function mF() {
      if (bF()) return async () => ((0, zF.l)("unsupported", 0), IF("unsupported", "This browser has no WebAssembly"), !1);
      const FF = {
        reloadFailedDownload: !0
      };
      return XF(FF), async () => {
        var jF;
        const pF = performance.now();
        await XF(FF);
        const HF = (performance.now() - pF) / 1e3;
        if ((0, oF.S)()) return (0, zF.l)("ready", HF), yF || (yF = !0, (0, oF.Y)((() => {
          if ("call" !== (0, oF.p)()) return;
          const FF = (0, oF.n)(),
            jF = (0, gF.m)(FF, oF.E, oF.kb),
            pF = (0, oF.t)().buffer.byteLength,
            HF = (0, gF.g)(jF.kind, jF.refusedBytes),
            vF = HF ? "alloc_failed" : jF.kind,
            WF = (0, lF.h)(pF),
            tF = HF ? `_r${Math.floor(Math.log2(jF.refusedBytes))}` : "",
            KF = (0, ZF.d)();
          null === KF && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const zF = new Error((0, sF.e)(FF, pF, jF));
          if (FF instanceof Error && void 0 !== FF.stack) {
            const jF = FF.stack.split("\n"),
              pF = jF.length > JF ? [...jF.slice(0, JF / 2), ...jF.slice(-JF / 2)] : jF;
            zF.stack = pF.join("\n")
          }(0, iF.reportClientError)("wasm_load", zF, `wasm_call_${vF}_${null!==KF&&void 0!==KF?KF:"unnamed"}_m${WF}${tF}`)
        }))), (0, WF.U)(vF.e.url()) && (0, KF.c)((() => {
          (0, tF.reportCappedWasmFailure)("wasm_load", CF.c.message, CF.c.code)
        })), !0;
        const RF = qF.b[null !== (jF = (0, oF.p)()) && void 0 !== jF ? jF : "call"];
        return (0, zF.l)(RF, HF), IF(RF, (0, oF.j)()), !1
      }
    }

    function IF(FF, jF) {
      (0, qF.i)(hF, `Bloxd wasm ${FF}, so the game can't start: ${jF}`, jF, FF)
    }
  },
  38253: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      g: () => zF,
      k: () => WF,
      l: () => qF
    });
    var HF = pF(38247),
      oF = pF(4);
    const vF = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function WF(FF) {
      if (FF instanceof WebAssembly.RuntimeError) return !0;
      const jF = FF instanceof Error ? FF.stack : void 0;
      return "string" === typeof jF && vF.test(jF)
    }

    function tF(FF, jF, pF) {
      var oF;
      const WF = FF instanceof Error ? FF.name : "thrown",
        tF = (FF instanceof Error && null !== (oF = FF.stack) && void 0 !== oF ? oF : "").split("\n").filter((FF => vF.test(FF))).slice(0, 8).map((FF => FF.trim())),
        KF = null === jF ? "wasm memory unknown" : `wasm memory ${Math.round(jF/2**20)} MB`,
        zF = null === pF.panic ? "" : `, panic: ${(0,HF.j)(pF.panic)}`,
        CF = `${WF}: ${FF instanceof Error?FF.message:String(FF)}`;
      return `${(0,HF.q)(pF.kind,pF.refusedBytes)} ${CF} (${KF})${zF}${tF.length>0?` | ${tF.join(" < ")}`:""}`
    }
    const KF = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function zF(FF) {
      var jF;
      let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(FF instanceof Error) || !KF.test(FF.message)) return {};
      if (!("detached" in pF)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, oF.P)(null === (jF = (0, oF.H)(pF, "detached")) || void 0 === jF ? void 0 : jF.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const CF = 500;

    function qF(FF) {
      let jF = "[object Object]";
      try {
        jF = String(FF)
      } catch {}
      if ("[object Object]" !== jF) return jF;
      try {
        var pF, HF;
        return null !== (pF = null === (HF = JSON.stringify(FF)) || void 0 === HF ? void 0 : HF.slice(0, CF)) && void 0 !== pF ? pF : jF
      } catch {
        return jF
      }
    }
  },
  38294: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bloxd_wasm_bg.6bf9cec4e2184b7506bb.wasm"
  },
  38270: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bloxd_wasm_textures_bg.857244675ac349962c69.wasm"
  },
  38283: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      OF: () => HF,
      EnvelopeKind: () => oF,
      ip: () => vF,
      PhysicsEngine: () => WF,
      MH: () => tF,
      LH: () => KF,
      Do: () => zF,
      Lo: () => CF,
      qt: () => qF,
      LC: () => gF,
      EC: () => iF,
      AC: () => lF,
      pq: () => sF,
      aq: () => ZF,
      default: () => Oj,
      initSync: () => bj,
      Vq: () => yF,
      Eq: () => JF,
      dq: () => RF,
      nq: () => DF,
      Bq: () => hF,
      Aq: () => bF,
      Uq: () => OF,
      eq: () => YF,
      Gq: () => XF,
      Sq: () => QF,
      wq: () => mF,
      cq: () => IF,
      uq: () => MF,
      rq: () => TF,
      kq: () => LF
    });
    class HF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, fF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Rj.D5kF(FF, 0)
      }
      Pq() {
        const FF = Rj.PHNw(this.__wbg_ptr);
        if (FF[2]) throw gj(FF[1]);
        return FF[0] >>> 0
      }
      Nq() {
        return Rj.MX5r(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const FF = Rj.JKSM();
        return this.__wbg_ptr = FF, fF.register(this, this.__wbg_ptr, this), this
      }
      Fg() {
        return Rj.jXE1(this.__wbg_ptr) >>> 0
      }
      jg(FF) {
        const jF = Rj.TE3f(this.__wbg_ptr, FF);
        if (jF[2]) throw gj(jF[1]);
        return jF[0] >>> 0
      }
      Hg(FF) {
        const jF = Rj.to5X(this.__wbg_ptr, FF);
        if (jF[2]) throw gj(jF[1]);
        return jF[0] >>> 0
      }
    }
    Symbol.dispose && (HF.prototype[Symbol.dispose] = HF.prototype.free);
    const oF = Object.freeze({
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
    class vF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, aF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Rj.azpb(FF, 0)
      }
      Wg(FF, jF) {
        const pF = Rj.FlF8(this.__wbg_ptr, FF, jF);
        if (pF[2]) throw gj(pF[1]);
        return pF[0] >>> 0
      }
      tg(FF) {
        const jF = Rj.ay5B(this.__wbg_ptr, FF);
        if (jF[2]) throw gj(jF[1]);
        return jF[0] >>> 0
      }
      Kg() {
        Rj.W4qB(this.__wbg_ptr)
      }
      static zg() {
        return Rj.HP1D() >>> 0
      }
      Cg() {
        return Rj.TrwG(this.__wbg_ptr) >>> 0
      }
      qg() {
        const FF = Rj.D2wM(this.__wbg_ptr);
        return 0 === FF[0] ? void 0 : FF[1]
      }
      gg() {
        return Rj.WW8N(this.__wbg_ptr) >>> 0
      }
      ig() {
        return Rj.WUs5(this.__wbg_ptr) >>> 0
      }
      static vg() {
        return Rj.GKr7() >>> 0
      }
      constructor() {
        const FF = Rj.b7DB();
        return this.__wbg_ptr = FF, aF.register(this, this.__wbg_ptr, this), this
      }
      lg() {
        return Rj.mDtp(this.__wbg_ptr) >>> 0
      }
      sg() {
        return Rj.sAyF(this.__wbg_ptr) >>> 0
      }
      Zg() {
        return Rj.t8gS(this.__wbg_ptr) >>> 0
      }
      og(FF) {
        return Rj.LM9F(this.__wbg_ptr, FF) >>> 0
      }
      reserve(FF, jF) {
        const pF = Rj.EZdR(this.__wbg_ptr, FF, jF);
        if (pF[1]) throw gj(pF[0])
      }
      Rg(FF, jF) {
        const pF = Kj(FF, Rj.NtkZ),
          HF = Dj;
        Rj.kugl(this.__wbg_ptr, pF, HF, jF)
      }
      text() {
        let FF, jF;
        try {
          const pF = Rj.HfPy(this.__wbg_ptr);
          return FF = pF[0], jF = pF[1], kF(pF[0], pF[1])
        } finally {
          Rj.i0Re(FF, jF, 1)
        }
      }
    }
    Symbol.dispose && (vF.prototype[Symbol.dispose] = vF.prototype.free);
    class WF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, VF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Rj.fvsz(FF, 0)
      }
      hg(FF, jF) {
        eF(jF, HF);
        const pF = Rj.c6SQ(this.__wbg_ptr, FF, jF.__wbg_ptr);
        if (pF[2]) throw gj(pF[1]);
        return pF[0] >>> 0
      }
      bg() {
        const FF = Rj.ZUdp(this.__wbg_ptr);
        if (FF[1]) throw gj(FF[0])
      }
      Qg(FF, jF, pF, HF, oF, vF, WF, KF, zF, CF, qF) {
        eF(FF, tF);
        const gF = Rj.CnFZ(this.__wbg_ptr, FF.__wbg_ptr, jF, pF, HF, oF, vF, WF, KF, zF, CF, qF);
        if (gF[2]) throw gj(gF[1]);
        return gF[0]
      }
      mg() {
        const FF = Rj.SOnb(this.__wbg_ptr);
        var jF = GF(FF[0], FF[1]).slice();
        return Rj.i0Re(FF[0], 8 * FF[1], 8), jF
      }
      Ig() {
        return Rj.UeGj(this.__wbg_ptr) >>> 0
      }
      Mg() {
        return Rj.Chd6(this.__wbg_ptr) >>> 0
      }
      Tg() {
        return Rj.uRHX(this.__wbg_ptr) >>> 0
      }
      constructor(FF, jF, pF, HF, oF, vF, WF, tF) {
        const KF = Rj.dw5s(FF, jF, pF, HF, oF, vF, WF, tF);
        if (KF[2]) throw gj(KF[1]);
        return this.__wbg_ptr = KF[0], VF.register(this, this.__wbg_ptr, this), this
      }
      fg(FF) {
        eF(FF, HF);
        const jF = Rj.nopl(this.__wbg_ptr, FF.__wbg_ptr);
        if (jF[2]) throw gj(jF[1]);
        return jF[0] >>> 0
      }
      ag(FF) {
        const jF = Rj.rHMG(this.__wbg_ptr, FF);
        if (jF[1]) throw gj(jF[0])
      }
      Vg() {
        return Rj.vsfc(this.__wbg_ptr) >>> 0
      }
      resume(FF, jF) {
        eF(FF, tF), eF(jF, HF);
        const pF = Rj.OhQE(this.__wbg_ptr, FF.__wbg_ptr, jF.__wbg_ptr);
        if (pF[2]) throw gj(pF[1]);
        return pF[0] >>> 0
      }
      Ug(FF) {
        const jF = Rj.Kf1i(this.__wbg_ptr, FF);
        if (jF[1]) throw gj(jF[0])
      }
      Sg(FF, jF) {
        eF(jF, HF);
        const pF = Rj.oOpE(this.__wbg_ptr, FF, jF.__wbg_ptr);
        if (pF[1]) throw gj(pF[0])
      }
      ug(FF) {
        const jF = Cj(FF, Rj.NtkZ),
          pF = Dj,
          HF = Rj.MzQD(this.__wbg_ptr, jF, pF);
        if (HF[1]) throw gj(HF[0])
      }
      Yg(FF, jF, pF, HF, oF, vF) {
        const WF = Rj.Brgt(this.__wbg_ptr, FF, jF, pF, HF, oF, vF);
        if (WF[1]) throw gj(WF[0])
      }
      Xg(FF, jF, pF, HF) {
        const oF = Kj(FF, Rj.NtkZ),
          vF = Dj,
          WF = Cj(jF, Rj.NtkZ),
          tF = Dj,
          KF = Cj(pF, Rj.NtkZ),
          zF = Dj,
          CF = Cj(HF, Rj.NtkZ),
          qF = Dj,
          gF = Rj.EBNC(this.__wbg_ptr, oF, vF, WF, tF, KF, zF, CF, qF);
        if (gF[1]) throw gj(gF[0])
      }
      kg(FF, jF) {
        eF(jF, HF);
        const pF = Rj.LT0x(this.__wbg_ptr, FF, jF.__wbg_ptr);
        if (pF[1]) throw gj(pF[0])
      }
      xg(FF, jF, pF) {
        const HF = Rj.oES8(this.__wbg_ptr, FF, jF, pF);
        if (HF[1]) throw gj(HF[0])
      }
      Ng(FF, jF, pF, HF, oF, vF, WF, KF, zF, CF) {
        eF(FF, tF);
        return Rj.anvG(this.__wbg_ptr, FF.__wbg_ptr, jF, pF, HF, oF, vF, WF, KF, zF, CF)
      }
    }
    Symbol.dispose && (WF.prototype[Symbol.dispose] = WF.prototype.free);
    class tF {
      static __wrap(FF) {
        const jF = Object.create(tF.prototype);
        return jF.__wbg_ptr = FF, EF.register(jF, jF.__wbg_ptr, jF), jF
      }
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, EF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Rj.FCbA(FF, 0)
      }
      ji(FF) {
        const jF = Rj.v4k0(this.__wbg_ptr, FF);
        if (jF[2]) throw gj(jF[1]);
        return jF[0] >>> 0
      }
      Hi(FF, jF, pF) {
        return Rj.S2Mb(this.__wbg_ptr, FF, jF, pF)
      }
      oi(FF, jF, pF) {
        return Rj.r9fR(this.__wbg_ptr, FF, jF, pF) >>> 0
      }
      Wi(FF, jF, pF, HF) {
        return 0 !== Rj.np02(this.__wbg_ptr, FF, jF, pF, HF)
      }
      Ki() {
        Rj.C3qb(this.__wbg_ptr)
      }
      zi(FF) {
        const jF = Rj.JR9T(this.__wbg_ptr, FF);
        if (jF[3]) throw gj(jF[2]);
        var pF = wF(jF[0], jF[1]).slice();
        return Rj.i0Re(jF[0], 1 * jF[1], 1), pF
      }
      evict(FF, jF) {
        return Rj.qJv4(this.__wbg_ptr, FF, jF) >>> 0
      }
      Ci() {
        Rj.Zf5y(this.__wbg_ptr)
      }
      qi(FF, jF, pF) {
        Rj.r1Gd(this.__wbg_ptr, FF, jF, pF)
      }
      gi(FF) {
        const jF = Rj.ocTR(this.__wbg_ptr, FF);
        if (jF[1]) throw gj(jF[0])
      }
      ii() {
        return Rj.mb2j(this.__wbg_ptr) >>> 0
      }
      li() {
        return Rj.lkxB(this.__wbg_ptr) >>> 0
      }
      si(FF, jF, pF) {
        Rj.wvWC(this.__wbg_ptr, FF, jF, pF)
      }
      Zi(FF, jF, pF) {
        Rj.nX0B(this.__wbg_ptr, FF, jF, pF)
      }
      yi() {
        return Rj.s7QL(this.__wbg_ptr) >>> 0
      }
      Ji() {
        return Rj.CkGW(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const FF = Rj.bz1X();
        return this.__wbg_ptr = FF, EF.register(this, this.__wbg_ptr, this), this
      }
      static Ri() {
        const FF = Rj.p9jt();
        return tF.__wrap(FF)
      }
      Di() {
        return Rj.qTPi(this.__wbg_ptr) >>> 0
      }
      bi() {
        return Rj.HZC8(this.__wbg_ptr) >>> 0
      }
      Oi(FF, jF, pF, HF) {
        const oF = Rj.llKd(this.__wbg_ptr, FF, jF, pF, HF);
        if (oF[1]) throw gj(oF[0])
      }
      Yi() {
        return Rj.Ee1W(this.__wbg_ptr) >>> 0
      }
      Xi() {
        return Rj.Ta9b(this.__wbg_ptr) >>> 0
      }
      Qi(FF, jF, pF, HF) {
        Rj.ZVHF(this.__wbg_ptr, FF, jF, pF, HF)
      }
      mi(FF) {
        Rj.FqQj(this.__wbg_ptr, FF)
      }
      Mi(FF) {
        const jF = zj(FF, Rj.NtkZ),
          pF = Dj;
        Rj.G41I(this.__wbg_ptr, jF, pF)
      }
      Li(FF, jF, pF, HF, oF) {
        const vF = zj(jF, Rj.NtkZ),
          WF = Dj,
          tF = Kj(pF, Rj.NtkZ),
          KF = Dj,
          zF = Cj(HF, Rj.NtkZ),
          CF = Dj,
          qF = Rj.lKV2(this.__wbg_ptr, FF, vF, WF, tF, KF, zF, CF, oF);
        if (qF[1]) throw gj(qF[0])
      }
      Ti(FF, jF, pF, HF) {
        const oF = zj(FF, Rj.NtkZ),
          vF = Dj,
          WF = Kj(jF, Rj.NtkZ),
          tF = Dj,
          KF = Cj(pF, Rj.NtkZ),
          zF = Dj,
          CF = zj(HF, Rj.NtkZ),
          qF = Dj,
          gF = Rj.Za3t(this.__wbg_ptr, oF, vF, WF, tF, KF, zF, CF, qF);
        if (gF[1]) throw gj(gF[0])
      }
      Ei(FF) {
        const jF = zj(FF, Rj.NtkZ),
          pF = Dj,
          HF = Rj.l49A(this.__wbg_ptr, jF, pF);
        if (HF[1]) throw gj(HF[0])
      }
      ni() {
        return Rj.V77x(this.__wbg_ptr) >>> 0
      }
      Bi(FF) {
        const jF = Rj.OE63(this.__wbg_ptr, FF);
        if (jF[2]) throw gj(jF[1]);
        return jF[0] >>> 0
      }
      steer() {
        return Rj.hyJ3(this.__wbg_ptr) >>> 0
      }
      Ai() {
        const FF = Rj.aEuF(this.__wbg_ptr);
        var jF = GF(FF[0], FF[1]).slice();
        return Rj.i0Re(FF[0], 8 * FF[1], 8), jF
      }
      Ui() {
        return Rj.Zcpv(this.__wbg_ptr) >>> 0
      }
      ng() {
        const FF = Rj.oMHb(this.__wbg_ptr);
        var jF, pF, HF = (jF = FF[0], pF = FF[1], jF >>>= 0, (null !== rF && 0 !== rF.byteLength || (rF = new Int32Array(Rj.memory.buffer)), rF).subarray(jF / 4, jF / 4 + pF)).slice();
        return Rj.i0Re(FF[0], 4 * FF[1], 4), HF
      }
    }
    Symbol.dispose && (tF.prototype[Symbol.dispose] = tF.prototype.free);
    class KF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, dF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Rj.Rb9K(FF, 0)
      }
      Dq(FF) {
        const jF = Kj(FF, Rj.NtkZ),
          pF = Dj,
          HF = Rj.d0Wf(this.__wbg_ptr, jF, pF);
        if (HF[1]) throw gj(HF[0])
      }
      Gi() {
        return Rj.wTzN(this.__wbg_ptr) >>> 0
      }
      Si() {
        return Rj.qSZU(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const FF = Rj.rexe();
        return this.__wbg_ptr = FF, dF.register(this, this.__wbg_ptr, this), this
      }
      run(FF, jF) {
        eF(FF, tF);
        const pF = Rj.Ns4k(this.__wbg_ptr, FF.__wbg_ptr, jF);
        if (pF[2]) throw gj(pF[1]);
        return pF[0] >>> 0
      }
      ui(FF) {
        const jF = Kj(FF, Rj.NtkZ),
          pF = Dj;
        Rj.JPyP(this.__wbg_ptr, jF, pF)
      }
      ri(FF) {
        const jF = Kj(FF, Rj.NtkZ),
          pF = Dj;
        Rj.Hn2R(this.__wbg_ptr, jF, pF)
      }
    }
    Symbol.dispose && (KF.prototype[Symbol.dispose] = KF.prototype.free);
    class zF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, nF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Rj.etBt(FF, 0)
      }
      Pi(FF, jF) {
        const pF = zj(FF, Rj.NtkZ),
          HF = Dj;
        return Rj.BI1z(this.__wbg_ptr, pF, HF, jF) >>> 0
      }
      Ni(FF, jF, pF) {
        eF(FF, tF);
        const HF = zj(pF, Rj.NtkZ),
          oF = Dj,
          vF = Rj.llsy(this.__wbg_ptr, FF.__wbg_ptr, jF, HF, oF);
        if (vF[2]) throw gj(vF[1]);
        return vF[0] >>> 0
      }
      ki(FF) {
        return Rj.Mq3w(this.__wbg_ptr, FF) >>> 0
      }
      constructor() {
        const FF = Rj.Tw0v();
        return this.__wbg_ptr = FF, nF.register(this, this.__wbg_ptr, this), this
      }
      scan(FF, jF) {
        eF(FF, tF);
        const pF = Rj.sb0J(this.__wbg_ptr, FF.__wbg_ptr, jF);
        if (pF[2]) throw gj(pF[1]);
        return pF[0] >>> 0
      }
      pl(FF) {
        const jF = zj(FF, Rj.NtkZ),
          pF = Dj;
        Rj.JgPS(this.__wbg_ptr, jF, pF)
      }
      jl() {
        return Rj.JFqD(this.__wbg_ptr) >>> 0
      }
      Fl() {
        return Rj.j7Zi(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (zF.prototype[Symbol.dispose] = zF.prototype.free);
    class CF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, BF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Rj.qEdx(FF, 0)
      }
      ol(FF) {
        const jF = Rj.DNmE(this.__wbg_ptr, FF);
        if (jF[2]) throw gj(jF[1]);
        return jF[0] >>> 0
      }
      compute(FF, jF, pF, HF) {
        var oF = Wj(HF) ? 0 : qj(HF, Rj.NtkZ, Rj.wCWt),
          vF = Dj;
        const WF = Rj.wVBN(this.__wbg_ptr, FF, Wj(jF) ? Number.MAX_SAFE_INTEGER : jF | 0, pF, oF, vF);
        if (WF[2]) throw gj(WF[1]);
        return WF[0] >>> 0
      }
      Wl(FF) {
        const jF = qj(FF, Rj.NtkZ, Rj.wCWt),
          pF = Dj;
        Rj.aJwV(this.__wbg_ptr, jF, pF)
      }
      tl() {
        return Rj.OyPl(this.__wbg_ptr)
      }
      Kl(FF) {
        return Rj.k54e(this.__wbg_ptr, FF) >>> 0
      }
      zl() {
        return Rj.DlGM(this.__wbg_ptr) >>> 0
      }
      Cl() {
        return Rj.HVR3(this.__wbg_ptr) >>> 0
      }
      ql(FF, jF) {
        const pF = Rj.sHYo(this.__wbg_ptr, FF, jF);
        if (pF[1]) throw gj(pF[0])
      }
      gl() {
        return Rj.m7HG(this.__wbg_ptr) >>> 0
      }
      il() {
        return Rj.TDPJ(this.__wbg_ptr) >>> 0
      }
      ll() {
        return Rj.PuDz(this.__wbg_ptr) >>> 0
      }
      vl(FF, jF, pF) {
        const HF = Kj(FF, Rj.NtkZ),
          oF = Dj,
          vF = Kj(jF, Rj.NtkZ),
          WF = Dj,
          tF = Rj.ViBE(this.__wbg_ptr, HF, oF, vF, WF, pF);
        if (tF[1]) throw gj(tF[0])
      }
      Zl() {
        return Rj.vTxP(this.__wbg_ptr) >>> 0
      }
      mesh(FF, jF, pF, HF, oF) {
        const vF = Rj.SmpX(this.__wbg_ptr, FF, jF, pF, HF, oF);
        if (vF[2]) throw gj(vF[1]);
        return vF[0] >>> 0
      }
      constructor(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF, DF) {
        const hF = tj(FF, Rj.NtkZ),
          bF = Dj,
          OF = Cj(jF, Rj.NtkZ),
          YF = Dj,
          XF = Kj(pF, Rj.NtkZ),
          QF = Dj,
          mF = zj(HF, Rj.NtkZ),
          IF = Dj,
          MF = zj(oF, Rj.NtkZ),
          TF = Dj,
          LF = Kj(vF, Rj.NtkZ),
          xF = Dj,
          fF = Kj(WF, Rj.NtkZ),
          aF = Dj,
          VF = Cj(tF, Rj.NtkZ),
          EF = Dj,
          dF = Cj(KF, Rj.NtkZ),
          nF = Dj,
          AF = zj(zF, Rj.NtkZ),
          UF = Dj;
        var eF = Wj(CF) ? 0 : tj(CF, Rj.NtkZ),
          GF = Dj;
        const SF = Kj(qF, Rj.NtkZ),
          wF = Dj,
          cF = zj(gF, Rj.NtkZ),
          uF = Dj;
        var rF = Wj(iF) ? 0 : zj(iF, Rj.NtkZ),
          kF = Dj,
          PF = Wj(lF) ? 0 : zj(lF, Rj.NtkZ),
          NF = Dj;
        const Fj = Cj(sF, Rj.NtkZ),
          jj = Dj,
          pj = Rj.PMkC(hF, bF, OF, YF, XF, QF, mF, IF, MF, TF, LF, xF, fF, aF, VF, EF, dF, nF, AF, UF, eF, GF, SF, wF, cF, uF, rF, kF, PF, NF, Fj, jj, ZF, yF, JF, RF, DF);
        if (pj[2]) throw gj(pj[1]);
        return this.__wbg_ptr = pj[0], BF.register(this, this.__wbg_ptr, this), this
      }
      sl(FF, jF) {
        const pF = Kj(FF, Rj.NtkZ),
          HF = Dj,
          oF = Rj.tFbr(this.__wbg_ptr, pF, HF, jF);
        if (oF[3]) throw gj(oF[2]);
        var vF = wF(oF[0], oF[1]).slice();
        return Rj.i0Re(oF[0], 1 * oF[1], 1), vF
      }
      yl(FF) {
        Rj.Jkw0(this.__wbg_ptr, Wj(FF) ? 16777215 : FF)
      }
      Jl(FF) {
        return Rj.XII1(this.__wbg_ptr, FF) >>> 0
      }
      Dl() {
        return Rj.gVgZ(this.__wbg_ptr) >>> 0
      }
      Rl() {
        const FF = Rj.xtbY(this.__wbg_ptr);
        if (FF[2]) throw gj(FF[1]);
        return 0 !== FF[0]
      }
      hl() {
        return Rj.yNc0(this.__wbg_ptr) >>> 0
      }
      bl() {
        return Rj.NiuS(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (CF.prototype[Symbol.dispose] = CF.prototype.free);
    class qF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, AF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Rj.lo7b(FF, 0)
      }
      compute(FF, jF, pF, HF) {
        var oF = Wj(HF) ? 0 : qj(HF, Rj.NtkZ, Rj.wCWt),
          vF = Dj;
        const WF = Rj.IPXM(this.__wbg_ptr, FF, Wj(jF) ? Number.MAX_SAFE_INTEGER : jF | 0, pF, oF, vF);
        if (WF[2]) throw gj(WF[1]);
        return WF[0] >>> 0
      }
      Wl(FF) {
        const jF = qj(FF, Rj.NtkZ, Rj.wCWt),
          pF = Dj;
        Rj.b0Pd(this.__wbg_ptr, jF, pF)
      }
      il() {
        return Rj.e0g6(this.__wbg_ptr) >>> 0
      }
      ll() {
        return Rj.fQL9(this.__wbg_ptr) >>> 0
      }
      Ol(FF) {
        const jF = Rj.ri6r(this.__wbg_ptr, FF);
        if (jF[2]) throw gj(jF[1]);
        return jF[0] >>> 0
      }
      constructor(FF, jF, pF, HF, oF, vF) {
        const WF = tj(FF, Rj.NtkZ),
          tF = Dj,
          KF = Cj(jF, Rj.NtkZ),
          zF = Dj,
          CF = Kj(pF, Rj.NtkZ),
          qF = Dj,
          gF = zj(HF, Rj.NtkZ),
          iF = Dj,
          lF = Rj.TZ7s(WF, tF, KF, zF, CF, qF, gF, iF, oF, vF);
        if (lF[2]) throw gj(lF[1]);
        return this.__wbg_ptr = lF[0], AF.register(this, this.__wbg_ptr, this), this
      }
      Dl() {
        return Rj.zeUN(this.__wbg_ptr) >>> 0
      }
      Rl() {
        const FF = Rj.OEsq(this.__wbg_ptr);
        if (FF[2]) throw gj(FF[1]);
        return 0 !== FF[0]
      }
      hl() {
        return Rj.vWb4(this.__wbg_ptr) >>> 0
      }
    }

    function gF() {
      const FF = Rj.tBNE();
      var jF = SF(FF[0], FF[1]).slice();
      return Rj.i0Re(FF[0], 4 * FF[1], 4), jF
    }

    function iF(FF, jF) {
      let pF, HF;
      try {
        const oF = tj(FF, Rj.NtkZ),
          vF = Dj,
          WF = qj(jF, Rj.NtkZ, Rj.wCWt),
          tF = Dj,
          KF = Rj.jtls(oF, vF, WF, tF);
        return pF = KF[0], HF = KF[1], kF(KF[0], KF[1])
      } finally {
        Rj.i0Re(pF, HF, 1)
      }
    }

    function lF() {
      const FF = Rj.sgy0();
      var jF = SF(FF[0], FF[1]).slice();
      return Rj.i0Re(FF[0], 4 * FF[1], 4), jF
    }

    function sF(FF) {
      return 0 !== Rj.o7Ju(FF)
    }

    function ZF(FF, jF) {
      const pF = qj(FF, Rj.NtkZ, Rj.wCWt),
        HF = Dj,
        oF = Rj.Z74T(pF, HF, jF);
      if (oF[1]) throw gj(oF[0])
    }

    function yF() {
      Rj.ITdn()
    }

    function JF() {
      return Rj.ua15() >>> 0
    }

    function RF(FF) {
      return 0 !== Rj.hMIN(FF)
    }

    function DF(FF) {
      return 0 !== Rj.MGIK(FF)
    }

    function hF(FF) {
      Rj.XUvx(FF)
    }

    function bF() {
      return Rj.CKJF() >>> 0
    }

    function OF() {
      return Rj.Hilk() >>> 0
    }

    function YF() {
      return 0 !== Rj.pqpv()
    }

    function XF() {
      const FF = Rj.VeGJ();
      var jF = SF(FF[0], FF[1]).slice();
      return Rj.i0Re(FF[0], 4 * FF[1], 4), jF
    }

    function QF() {
      const FF = Rj.t2LO();
      var jF = SF(FF[0], FF[1]).slice();
      return Rj.i0Re(FF[0], 4 * FF[1], 4), jF
    }

    function mF() {
      const FF = Rj.vrYc();
      var jF = SF(FF[0], FF[1]).slice();
      return Rj.i0Re(FF[0], 4 * FF[1], 4), jF
    }

    function IF() {
      return Rj.ybUD() >>> 0
    }

    function MF() {
      Rj.J2Ma()
    }

    function TF() {
      let FF, jF;
      try {
        const pF = Rj.aTXE();
        return FF = pF[0], jF = pF[1], kF(pF[0], pF[1])
      } finally {
        Rj.i0Re(FF, jF, 1)
      }
    }

    function LF(FF) {
      Rj.p0VS(UF(FF))
    }

    function xF() {
      return {
        __proto__: null,
        uk4R: {
          __proto__: null,
          gVf7: function(FF, jF) {
            return UF(Error(kF(FF, jF)))
          },
          peAF: function(FF, jF) {
            throw new Error(kF(FF, jF))
          },
          W2JS: function(FF) {
            Hj(FF).call()
          },
          U7xq: function(FF, jF) {
            console.error(kF(FF, jF))
          },
          GhN5: function() {
            return performance.now()
          },
          BdE9: function(FF) {
            gj(FF)
          }
        }
      }
    }
    Symbol.dispose && (qF.prototype[Symbol.dispose] = qF.prototype.free);
    const fF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Rj.D5kF(FF, 1))),
      aF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Rj.azpb(FF, 1))),
      VF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Rj.fvsz(FF, 1))),
      EF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Rj.FCbA(FF, 1))),
      dF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Rj.Rb9K(FF, 1))),
      nF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Rj.etBt(FF, 1))),
      BF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Rj.qEdx(FF, 1))),
      AF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Rj.lo7b(FF, 1)));

    function UF(FF) {
      vj === oj.length && oj.push(oj.length + 1);
      const jF = vj;
      return vj = oj[jF], oj[jF] = FF, jF
    }

    function eF(FF, jF) {
      if (!(FF instanceof jF)) throw new Error(`expected instance of ${jF.name}`)
    }

    function GF(FF, jF) {
      return FF >>>= 0, uF().subarray(FF / 8, FF / 8 + jF)
    }

    function SF(FF, jF) {
      return FF >>>= 0, Fj().subarray(FF / 4, FF / 4 + jF)
    }

    function wF(FF, jF) {
      return FF >>>= 0, pj().subarray(FF / 1, FF / 1 + jF)
    }
    let cF = null;

    function uF() {
      return null !== cF && 0 !== cF.byteLength || (cF = new Float64Array(Rj.memory.buffer)), cF
    }
    let rF = null;

    function kF(FF, jF) {
      return function(FF, jF) {
        sj += jF, sj >= lj && (ij = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ij.decode(), sj = jF);
        return ij.decode(pj().subarray(FF, FF + jF))
      }(FF >>> 0, jF)
    }
    let PF = null;
    let NF = null;

    function Fj() {
      return null !== NF && 0 !== NF.byteLength || (NF = new Uint32Array(Rj.memory.buffer)), NF
    }
    let jj = null;

    function pj() {
      return null !== jj && 0 !== jj.byteLength || (jj = new Uint8Array(Rj.memory.buffer)), jj
    }

    function Hj(FF) {
      return oj[FF]
    }
    let oj = new Array(1024).fill(void 0);
    oj.push(void 0, null, !0, !1);
    let vj = oj.length;

    function Wj(FF) {
      return void 0 === FF || null === FF
    }

    function tj(FF, jF) {
      const pF = jF(2 * FF.length, 2) >>> 0;
      return (null !== PF && 0 !== PF.byteLength || (PF = new Uint16Array(Rj.memory.buffer)), PF).set(FF, pF / 2), Dj = FF.length, pF
    }

    function Kj(FF, jF) {
      const pF = jF(4 * FF.length, 4) >>> 0;
      return Fj().set(FF, pF / 4), Dj = FF.length, pF
    }

    function zj(FF, jF) {
      const pF = jF(1 * FF.length, 1) >>> 0;
      return pj().set(FF, pF / 1), Dj = FF.length, pF
    }

    function Cj(FF, jF) {
      const pF = jF(8 * FF.length, 8) >>> 0;
      return uF().set(FF, pF / 8), Dj = FF.length, pF
    }

    function qj(FF, jF, pF) {
      if (void 0 === pF) {
        const pF = Zj.encode(FF),
          HF = jF(pF.length, 1) >>> 0;
        return pj().subarray(HF, HF + pF.length).set(pF), Dj = pF.length, HF
      }
      let HF = FF.length,
        oF = jF(HF, 1) >>> 0;
      const vF = pj();
      let WF = 0;
      for (; WF < HF; WF++) {
        const jF = FF.charCodeAt(WF);
        if (jF > 127) break;
        vF[oF + WF] = jF
      }
      if (WF !== HF) {
        0 !== WF && (FF = FF.slice(WF)), oF = pF(oF, HF, HF = WF + 3 * FF.length, 1) >>> 0;
        const jF = pj().subarray(oF + WF, oF + HF);
        WF += Zj.encodeInto(FF, jF).written, oF = pF(oF, HF, WF, 1) >>> 0
      }
      return Dj = WF, oF
    }

    function gj(FF) {
      const jF = Hj(FF);
      return function(FF) {
        FF < 1028 || (oj[FF] = vj, vj = FF)
      }(FF), jF
    }
    let ij = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ij.decode();
    const lj = 2146435072;
    let sj = 0;
    const Zj = new TextEncoder;
    "encodeInto" in Zj || (Zj.encodeInto = function(FF, jF) {
      const pF = Zj.encode(FF);
      return jF.set(pF), {
        read: FF.length,
        written: pF.length
      }
    });
    let yj, Jj, Rj, Dj = 0;

    function hj(FF, jF) {
      return Jj = FF, Rj = FF.exports, yj = jF, cF = null, rF = null, PF = null, NF = null, jj = null, Rj.WGeW(), Rj
    }

    function bj(FF) {
      if (void 0 !== Rj) return Rj;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jF = xF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return hj(new WebAssembly.Instance(FF, jF), FF)
    }
    async function Oj(FF) {
      if (void 0 !== Rj) return Rj;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jF = xF();
      ("string" === typeof FF || "function" === typeof Request && FF instanceof Request || "function" === typeof URL && FF instanceof URL) && (FF = fetch(FF));
      const {
        instance: pF,
        module: HF
      } = await async function(FF, jF) {
        if ("function" === typeof Response && FF instanceof Response) {
          if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(FF, jF)
          } catch (pF) {
            if (! function(FF) {
                switch (FF) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(FF.type) || "application/wasm" === FF.headers.get("Content-Type")) throw pF;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", pF)
          }
          const HF = await FF.arrayBuffer();
          return await WebAssembly.instantiate(HF, jF)
        } {
          const pF = await WebAssembly.instantiate(FF, jF);
          return pF instanceof WebAssembly.Instance ? {
            instance: pF,
            module: FF
          } : pF
        }
      }(await FF, jF);
      return hj(pF, HF)
    }
  },
  38277: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      i: () => tF,
      k: () => KF
    });
    var HF = pF(38283),
      oF = pF(2530),
      vF = pF(38291);
    const WF = {
      name: oF.c,
      url: () => new pF.U(pF(38294)),
      init: HF.default,
      bindings: HF
    };

    function tF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF,
        jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WF,
        pF = arguments.length > 2 ? arguments[2] : void 0;
      return (0, vF.r)(FF, jF, pF)
    }

    function KF(FF) {
      return (0, oF.J)((() => FF), HF, WF)
    }
  },
  38265: (FF, jF, pF) => {
    function HF(FF, jF) {
      return new Error(`${FF}: ${jF instanceof Error?`${jF.name}: ${jF.message}`:String(jF)}`, {
        cause: jF
      })
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  38257: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      f: () => KF
    });
    var HF = pF(2533),
      oF = pF(7963),
      vF = pF(38265);

    function WF() {
      return new URL(new pF.U(pF(38270)).href, globalThis.location?.href).href
    }
    let tF = null;

    function KF() {
      return tF ??= (async () => (0, HF.H)(new URL(WF()), (0, oF.e)("bloxd_wasm_textures")))().catch((FF => {
        throw (0, vF.d)((0, HF.M)(FF), FF)
      })), tF
    }
  },
  38247: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      g: () => vF,
      j: () => KF,
      m: () => WF,
      q: () => oF
    });
    const HF = /^alloc_failed (\d+) bytes$/;

    function oF(FF, jF) {
      return vF(FF, jF) ? `trap=alloc_failed ${jF} bytes` : `trap=${FF}`
    }

    function vF(FF, jF) {
      return "unreachable" === FF && jF > 0
    }

    function WF(FF, jF, pF) {
      const HF = function(FF) {
        return FF instanceof WebAssembly.RuntimeError ? /unreachable/i.test(FF.message) ? "unreachable" : /out of bounds/i.test(FF.message) ? "out_of_bounds" : "runtime_error" : (FF instanceof RangeError || FF instanceof Error && "InternalError" === FF.name) && /call stack|recursion/i.test(FF.message) ? "stack_overflow" : "js_error"
      }(FF);
      if ("unreachable" !== HF) return {
        kind: HF,
        panic: null,
        refusedBytes: 0
      };
      const oF = jF(),
        vF = pF();
      return {
        kind: HF,
        panic: vF > 0 ? null : oF,
        refusedBytes: vF
      }
    }
    const tF = 300;

    function KF(FF) {
      return FF.replace(/\s*\n\s*/g, " / ").slice(0, tF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);