export const id = 237;
export const ids = [236, 237];
export const modules = {
  36235: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CAPPED_COUNTS_VISIT_CAP: () => AF,
      reportCappedWasmFailure: () => bF,
      reportUncappedWasmFailure: () => iF,
      reportWasmCrash: () => sF,
      reportWasmFailure: () => uF
    });
    var KF = IF(2065);

    function sF(FF) {
      (0, KF.reportClientError)("wasm_load", FF.message, FF.code)
    }
    const AF = KF.MAX_ERRORS_PER_VISIT - 4;

    function uF(FF, cF, IF, sF) {
      (0, KF.reportClientError)(FF, cF, IF, !1, KF.MAX_ERRORS_PER_VISIT, {
        context: sF
      })
    }

    function iF(FF, cF, IF, sF) {
      (0, KF.reportClientError)(FF, cF, IF, !1, 1 / 0, {
        context: sF
      })
    }

    function bF(FF, cF, IF, sF) {
      (0, KF.reportClientError)(FF, cF, IF, !1, AF, {
        context: sF
      })
    }
  },
  38732: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => fF,
      e: () => DF,
      f: () => LF,
      i: () => MF
    });
    var KF = IF(38750),
      sF = IF(2727),
      AF = IF(38758),
      uF = IF(2729),
      iF = IF(36235),
      bF = IF(2090),
      oF = IF(4589),
      rF = IF(5039),
      GF = IF(5033),
      kF = IF(38735),
      QF = IF(2065),
      YF = IF(38743),
      zF = IF(38748),
      BF = IF(2721);
    let JF = !1;
    const SF = 40;
    var VF = IF(980),
      tF = IF(5349);
    const RF = "bloxdWasmFailureReported";

    function pF() {
      return "undefined" === typeof WebAssembly
    }

    function fF() {
      return (0, KF.f)()
    }

    function MF() {
      if (pF()) return "this browser has no WebAssembly";
      const FF = (0, sF.p)();
      return "compile" === FF || "instantiate" === FF ? `the core wasm didn't load here (${(0,sF.j)()})` : null
    }
    async function eF(FF) {
      return await (0, VF.n)(), await (0, AF.e)(AF.d, void 0, FF)
    }

    function DF() {
      pF() || (0, tF.e)((() => {
        eF()
      }))
    }

    function LF() {
      if (pF()) return async () => ((0, oF.i)("unsupported", 0), CF("unsupported", "This browser has no WebAssembly"), !1);
      const FF = {
        reloadFailedDownload: !0
      };
      return eF(FF), async () => {
        var cF;
        const IF = performance.now();
        await eF(FF);
        const KF = (performance.now() - IF) / 1e3;
        if ((0, sF.R)()) return (0, oF.i)("ready", KF), JF || (JF = !0, (0, sF.U)((() => {
          if ("call" !== (0, sF.p)()) return;
          const FF = (0, sF.n)(),
            cF = (0, kF.m)(FF, sF.F, sF.eb),
            IF = (0, sF.s)().buffer.byteLength,
            KF = (0, kF.h)(cF.kind, cF.refusedBytes),
            AF = KF ? "alloc_failed" : cF.kind,
            uF = (0, YF.k)(IF),
            iF = KF ? `_r${Math.floor(Math.log2(cF.refusedBytes))}` : "",
            bF = (0, BF.b)();
          null === bF && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const oF = new Error((0, zF.e)(FF, IF, cF));
          if (FF instanceof Error && void 0 !== FF.stack) {
            const cF = FF.stack.split("\n"),
              IF = cF.length > SF ? [...cF.slice(0, SF / 2), ...cF.slice(-SF / 2)] : cF;
            oF.stack = IF.join("\n")
          }(0, QF.reportClientError)("wasm_load", oF, `wasm_call_${AF}_${null!==bF&&void 0!==bF?bF:"unnamed"}_m${uF}${iF}`)
        }))), (0, uF.M)(AF.d.url()) && (0, bF.c)((() => {
          (0, iF.reportCappedWasmFailure)("wasm_load", rF.c.message, rF.c.code)
        })), !0;
        const VF = GF.e[null !== (cF = (0, sF.p)()) && void 0 !== cF ? cF : "call"];
        return (0, oF.i)(VF, KF), CF(VF, (0, sF.j)()), !1
      }
    }

    function CF(FF, cF) {
      (0, GF.k)(RF, `Bloxd wasm ${FF}, so the game can't start: ${cF}`, cF, FF)
    }
  },
  38748: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => oF,
      k: () => uF,
      n: () => GF
    });
    var KF = IF(38735),
      sF = IF(13);
    const AF = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function uF(FF) {
      if (FF instanceof WebAssembly.RuntimeError) return !0;
      const cF = FF instanceof Error ? FF.stack : void 0;
      return "string" === typeof cF && AF.test(cF)
    }

    function iF(FF, cF, IF) {
      var sF;
      const uF = FF instanceof Error ? FF.name : "thrown",
        iF = (FF instanceof Error && null !== (sF = FF.stack) && void 0 !== sF ? sF : "").split("\n").filter((FF => AF.test(FF))).slice(0, 8).map((FF => FF.trim())),
        bF = null === cF ? "wasm memory unknown" : `wasm memory ${Math.round(cF/2**20)} MB`,
        oF = null === IF.panic ? "" : `, panic: ${(0,KF.l)(IF.panic)}`,
        rF = `${uF}: ${FF instanceof Error?FF.message:String(FF)}`;
      return `${(0,KF.n)(IF.kind,IF.refusedBytes)} ${rF} (${bF})${oF}${iF.length>0?` | ${iF.join(" < ")}`:""}`
    }
    const bF = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function oF(FF) {
      var cF;
      let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(FF instanceof Error) || !bF.test(FF.message)) return {};
      if (!("detached" in IF)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, sF.X)(null === (cF = (0, sF.P)(IF, "detached")) || void 0 === cF ? void 0 : cF.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const rF = 500;

    function GF(FF) {
      let cF = "[object Object]";
      try {
        cF = String(FF)
      } catch {}
      if ("[object Object]" !== cF) return cF;
      try {
        var IF, KF;
        return null !== (IF = null === (KF = JSON.stringify(FF)) || void 0 === KF ? void 0 : KF.slice(0, rF)) && void 0 !== IF ? IF : cF
      } catch {
        return cF
      }
    }
  },
  38779: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bloxd_wasm_bg.e5fd1217d1a537f70ec7.wasm"
  },
  38756: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bloxd_wasm_textures_bg.c720cb5d3b0f2e2d6d65.wasm"
  },
  38762: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      OF: () => KF,
      EnvelopeKind: () => sF,
      cc: () => AF,
      PhysicsEngine: () => uF,
      ec: () => iF,
      ac: () => bF,
      fs: () => oF,
      ns: () => rF,
      fA: () => GF,
      Nu: () => kF,
      Do: () => QF,
      Lo: () => YF,
      Or: () => zF,
      BG: () => BF,
      default: () => fc,
      initSync: () => pc,
      wG: () => JF,
      EG: () => SF,
      gG: () => VF,
      WG: () => tF,
      vG: () => RF,
      Fk: () => pF,
      Ik: () => fF,
      Kk: () => MF,
      sk: () => eF,
      Ak: () => DF,
      uk: () => LF,
      ik: () => CF,
      bk: () => xF,
      rk: () => aF,
      Gk: () => qF
    });
    class KF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, TF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Vc.zaLP(FF, 0)
      }
      kk() {
        const FF = Vc.anJY(this.__wbg_ptr);
        if (FF[2]) throw kc(FF[1]);
        return FF[0] >>> 0
      }
      capacity() {
        return Vc.NMCK(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const FF = Vc.h2V1();
        return this.__wbg_ptr = FF, TF.register(this, this.__wbg_ptr, this), this
      }
      Qk() {
        return Vc.EQm6(this.__wbg_ptr) >>> 0
      }
      Yk(FF) {
        const cF = Vc.Qh3f(this.__wbg_ptr, FF);
        if (cF[2]) throw kc(cF[1]);
        return cF[0] >>> 0
      }
      zk(FF) {
        const cF = Vc.bSMg(this.__wbg_ptr, FF);
        if (cF[2]) throw kc(cF[1]);
        return cF[0] >>> 0
      }
    }
    Symbol.dispose && (KF.prototype[Symbol.dispose] = KF.prototype.free);
    const sF = Object.freeze({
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
    class AF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, dF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Vc.pjvt(FF, 0)
      }
      Sk(FF, cF) {
        const IF = Vc.SmL0(this.__wbg_ptr, FF, cF);
        if (IF[2]) throw kc(IF[1]);
        return IF[0] >>> 0
      }
      Vk(FF) {
        const cF = Vc.QIr4(this.__wbg_ptr, FF);
        if (cF[2]) throw kc(cF[1]);
        return cF[0] >>> 0
      }
      tk() {
        Vc.oel5(this.__wbg_ptr)
      }
      static Rk() {
        return Vc.lxPc() >>> 0
      }
      fk() {
        return Vc.OYSF(this.__wbg_ptr) >>> 0
      }
      Mk() {
        const FF = Vc.vPlI(this.__wbg_ptr);
        return 0 === FF[0] ? void 0 : FF[1]
      }
      Dk() {
        return Vc.U4QC(this.__wbg_ptr) >>> 0
      }
      Lk() {
        return Vc.t8x6(this.__wbg_ptr) >>> 0
      }
      static Jk() {
        return Vc.dl8S() >>> 0
      }
      constructor() {
        const FF = Vc.gXZj();
        return this.__wbg_ptr = FF, dF.register(this, this.__wbg_ptr, this), this
      }
      Ck() {
        return Vc.jydn(this.__wbg_ptr) >>> 0
      }
      xk() {
        return Vc.GxZ6(this.__wbg_ptr) >>> 0
      }
      ak() {
        return Vc.n1Ws(this.__wbg_ptr) >>> 0
      }
      Bk(FF) {
        return Vc.rG66(this.__wbg_ptr, FF) >>> 0
      }
      reserve(FF, cF) {
        const IF = Vc.ulRN(this.__wbg_ptr, FF, cF);
        if (IF[1]) throw kc(IF[0])
      }
      Tk(FF, cF) {
        const IF = bc(FF, Vc.ezFh),
          KF = tc;
        Vc.uTcP(this.__wbg_ptr, IF, KF, cF)
      }
      text() {
        let FF, cF;
        try {
          const IF = Vc.w76E(this.__wbg_ptr);
          return FF = IF[0], cF = IF[1], gF(IF[0], IF[1])
        } finally {
          Vc.EEGx(FF, cF, 1)
        }
      }
    }
    Symbol.dispose && (AF.prototype[Symbol.dispose] = AF.prototype.free);
    class uF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, XF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Vc.APjy(FF, 0)
      }
      yk(FF, cF) {
        mF(cF, KF);
        const IF = Vc.p3R9(this.__wbg_ptr, FF, cF.__wbg_ptr);
        if (IF[2]) throw kc(IF[1]);
        return IF[0] >>> 0
      }
      lk() {
        const FF = Vc.vZWm(this.__wbg_ptr);
        if (FF[1]) throw kc(FF[0])
      }
      hk(FF, cF, IF, KF, sF, AF, uF, bF, oF, rF, GF) {
        mF(FF, iF);
        const kF = Vc.rpyZ(this.__wbg_ptr, FF.__wbg_ptr, cF, IF, KF, sF, AF, uF, bF, oF, rF, GF);
        if (kF[2]) throw kc(kF[1]);
        return kF[0]
      }
      mk() {
        const FF = Vc.B9ed(this.__wbg_ptr);
        var cF = nF(FF[0], FF[1]).slice();
        return Vc.EEGx(FF[0], 8 * FF[1], 8), cF
      }
      nk() {
        return Vc.qTpc(this.__wbg_ptr) >>> 0
      }
      Zk() {
        return Vc.M75L(this.__wbg_ptr) >>> 0
      }
      jk() {
        return Vc.AMB0(this.__wbg_ptr) >>> 0
      }
      constructor(FF, cF, IF, KF, sF, AF, uF, iF) {
        const bF = Vc.ZQXn(FF, cF, IF, KF, sF, AF, uF, iF);
        if (bF[2]) throw kc(bF[1]);
        return this.__wbg_ptr = bF[0], XF.register(this, this.__wbg_ptr, this), this
      }
      Ek(FF) {
        mF(FF, KF);
        const cF = Vc.HEUr(this.__wbg_ptr, FF.__wbg_ptr);
        if (cF[2]) throw kc(cF[1]);
        return cF[0] >>> 0
      }
      gk(FF) {
        const cF = Vc.WcJz(this.__wbg_ptr, FF);
        if (cF[1]) throw kc(cF[0])
      }
      Wk() {
        return Vc.swLv(this.__wbg_ptr) >>> 0
      }
      resume(FF, cF) {
        mF(FF, iF), mF(cF, KF);
        const IF = Vc.Gl3A(this.__wbg_ptr, FF.__wbg_ptr, cF.__wbg_ptr);
        if (IF[2]) throw kc(IF[1]);
        return IF[0] >>> 0
      }
      KQ(FF) {
        const cF = Vc.EdLe(this.__wbg_ptr, FF);
        if (cF[1]) throw kc(cF[0])
      }
      uQ(FF, cF) {
        mF(cF, KF);
        const IF = Vc.pARG(this.__wbg_ptr, FF, cF.__wbg_ptr);
        if (IF[1]) throw kc(IF[0])
      }
      oQ(FF) {
        const cF = rc(FF, Vc.ezFh),
          IF = tc,
          KF = Vc.wr9v(this.__wbg_ptr, cF, IF);
        if (KF[1]) throw kc(KF[0])
      }
      Ok(FF, cF, IF, KF, sF, AF) {
        const uF = Vc.yNDt(this.__wbg_ptr, FF, cF, IF, KF, sF, AF);
        if (uF[1]) throw kc(uF[0])
      }
      Uk(FF, cF, IF, KF) {
        const sF = bc(FF, Vc.ezFh),
          AF = tc,
          uF = rc(cF, Vc.ezFh),
          iF = tc,
          bF = rc(IF, Vc.ezFh),
          oF = tc,
          rF = rc(KF, Vc.ezFh),
          GF = tc,
          kF = Vc.NQqr(this.__wbg_ptr, sF, AF, uF, iF, bF, oF, rF, GF);
        if (kF[1]) throw kc(kF[0])
      }
      GQ(FF, cF) {
        mF(cF, KF);
        const IF = Vc.BX6L(this.__wbg_ptr, FF, cF.__wbg_ptr);
        if (IF[1]) throw kc(IF[0])
      }
      wk(FF, cF, IF) {
        const KF = Vc.R5H6(this.__wbg_ptr, FF, cF, IF);
        if (KF[1]) throw kc(KF[0])
      }
      QQ(FF, cF, IF, KF, sF, AF, uF, bF, oF, rF) {
        mF(FF, iF);
        return Vc.HaTC(this.__wbg_ptr, FF.__wbg_ptr, cF, IF, KF, sF, AF, uF, bF, oF, rF)
      }
    }
    Symbol.dispose && (uF.prototype[Symbol.dispose] = uF.prototype.free);
    class iF {
      static __wrap(FF) {
        const cF = Object.create(iF.prototype);
        return cF.__wbg_ptr = FF, yF.register(cF, cF.__wbg_ptr, cF), cF
      }
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, yF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Vc.bEzB(FF, 0)
      }
      zQ(FF) {
        const cF = Vc.bYPM(this.__wbg_ptr, FF);
        if (cF[2]) throw kc(cF[1]);
        return cF[0] >>> 0
      }
      BQ(FF, cF, IF) {
        return Vc.NqzX(this.__wbg_ptr, FF, cF, IF)
      }
      JQ(FF, cF, IF) {
        return Vc.AhSP(this.__wbg_ptr, FF, cF, IF) >>> 0
      }
      SQ(FF, cF, IF, KF) {
        return 0 !== Vc.DJ5N(this.__wbg_ptr, FF, cF, IF, KF)
      }
      VQ() {
        Vc.wy7e(this.__wbg_ptr)
      }
      tQ(FF) {
        const cF = Vc.Wgat(this.__wbg_ptr, FF);
        if (cF[3]) throw kc(cF[2]);
        var IF = jF(cF[0], cF[1]).slice();
        return Vc.EEGx(cF[0], 1 * cF[1], 1), IF
      }
      evict(FF, cF) {
        return Vc.ucZP(this.__wbg_ptr, FF, cF) >>> 0
      }
      RQ() {
        Vc.QrzQ(this.__wbg_ptr)
      }
      pQ(FF, cF, IF) {
        Vc.nJVP(this.__wbg_ptr, FF, cF, IF)
      }
      fQ(FF) {
        const cF = Vc.Iv5Q(this.__wbg_ptr, FF);
        if (cF[1]) throw kc(cF[0])
      }
      MQ() {
        return Vc.D7iV(this.__wbg_ptr) >>> 0
      }
      eQ() {
        return Vc.Gd27(this.__wbg_ptr) >>> 0
      }
      DQ(FF, cF, IF) {
        Vc.flEg(this.__wbg_ptr, FF, cF, IF)
      }
      LQ(FF, cF, IF) {
        Vc.zwCY(this.__wbg_ptr, FF, cF, IF)
      }
      CQ() {
        return Vc.QCW3(this.__wbg_ptr) >>> 0
      }
      xQ() {
        return Vc.uJ8G(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const FF = Vc.tOtB();
        return this.__wbg_ptr = FF, yF.register(this, this.__wbg_ptr, this), this
      }
      static aQ() {
        const FF = Vc.rEjM();
        return iF.__wrap(FF)
      }
      qQ() {
        return Vc.j39x(this.__wbg_ptr) >>> 0
      }
      PQ() {
        return Vc.KRLg(this.__wbg_ptr) >>> 0
      }
      TQ(FF, cF, IF, KF) {
        const sF = Vc.tggq(this.__wbg_ptr, FF, cF, IF, KF);
        if (sF[1]) throw kc(sF[0])
      }
      dQ() {
        return Vc.oHoz(this.__wbg_ptr) >>> 0
      }
      XQ() {
        return Vc.y1xP(this.__wbg_ptr) >>> 0
      }
      yQ(FF, cF, IF, KF) {
        Vc.T95z(this.__wbg_ptr, FF, cF, IF, KF)
      }
      lQ(FF) {
        Vc.Bg63(this.__wbg_ptr, FF)
      }
      OQ(FF) {
        const cF = oc(FF, Vc.ezFh),
          IF = tc;
        Vc.ngzl(this.__wbg_ptr, cF, IF)
      }
      hQ(FF, cF, IF, KF, sF) {
        const AF = oc(cF, Vc.ezFh),
          uF = tc,
          iF = bc(IF, Vc.ezFh),
          bF = tc,
          oF = rc(KF, Vc.ezFh),
          rF = tc,
          GF = Vc.ItSW(this.__wbg_ptr, FF, AF, uF, iF, bF, oF, rF, sF);
        if (GF[1]) throw kc(GF[0])
      }
      UQ(FF, cF, IF, KF) {
        const sF = oc(FF, Vc.ezFh),
          AF = tc,
          uF = bc(cF, Vc.ezFh),
          iF = tc,
          bF = rc(IF, Vc.ezFh),
          oF = tc,
          rF = oc(KF, Vc.ezFh),
          GF = tc,
          kF = Vc.klcQ(this.__wbg_ptr, sF, AF, uF, iF, bF, oF, rF, GF);
        if (kF[1]) throw kc(kF[0])
      }
      jQ(FF) {
        const cF = oc(FF, Vc.ezFh),
          IF = tc,
          KF = Vc.hhYi(this.__wbg_ptr, cF, IF);
        if (KF[1]) throw kc(KF[0])
      }
      NQ() {
        return Vc.uxM4(this.__wbg_ptr) >>> 0
      }
      wQ(FF) {
        const cF = Vc.nMmL(this.__wbg_ptr, FF);
        if (cF[2]) throw kc(cF[1]);
        return cF[0] >>> 0
      }
      steer() {
        return Vc.pcYT(this.__wbg_ptr) >>> 0
      }
      EQ() {
        const FF = Vc.LBR4(this.__wbg_ptr);
        var cF = nF(FF[0], FF[1]).slice();
        return Vc.EEGx(FF[0], 8 * FF[1], 8), cF
      }
      gQ() {
        return Vc.NgCb(this.__wbg_ptr) >>> 0
      }
      FQ() {
        const FF = Vc.HdPj(this.__wbg_ptr);
        var cF, IF, KF = (cF = FF[0], IF = FF[1], cF >>>= 0, (null !== EF && 0 !== EF.byteLength || (EF = new Int32Array(Vc.memory.buffer)), EF).subarray(cF / 4, cF / 4 + IF)).slice();
        return Vc.EEGx(FF[0], 4 * FF[1], 4), KF
      }
    }
    Symbol.dispose && (iF.prototype[Symbol.dispose] = iF.prototype.free);
    class bF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, lF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Vc.xAdI(FF, 0)
      }
      TG(FF) {
        const cF = bc(FF, Vc.ezFh),
          IF = tc,
          KF = Vc.qmui(this.__wbg_ptr, cF, IF);
        if (KF[1]) throw kc(KF[0])
      }
      WQ() {
        return Vc.aCFP(this.__wbg_ptr) >>> 0
      }
      vQ() {
        return Vc.EBxq(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const FF = Vc.goaz();
        return this.__wbg_ptr = FF, lF.register(this, this.__wbg_ptr, this), this
      }
      run(FF, cF) {
        mF(FF, iF);
        const IF = Vc.f9sJ(this.__wbg_ptr, FF.__wbg_ptr, cF);
        if (IF[2]) throw kc(IF[1]);
        return IF[0] >>> 0
      }
      FY(FF) {
        const cF = bc(FF, Vc.ezFh),
          IF = tc;
        Vc.LTuw(this.__wbg_ptr, cF, IF)
      }
      cY(FF) {
        const cF = bc(FF, Vc.ezFh),
          IF = tc;
        Vc.YeTM(this.__wbg_ptr, cF, IF)
      }
    }
    Symbol.dispose && (bF.prototype[Symbol.dispose] = bF.prototype.free);
    class oF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, HF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Vc.qjUx(FF, 0)
      }
      KY(FF, cF) {
        const IF = oc(FF, Vc.ezFh),
          KF = tc;
        return Vc.Pc1A(this.__wbg_ptr, IF, KF, cF) >>> 0
      }
      sY(FF, cF, IF) {
        mF(FF, iF);
        const KF = oc(IF, Vc.ezFh),
          sF = tc,
          AF = Vc.U3f4(this.__wbg_ptr, FF.__wbg_ptr, cF, KF, sF);
        if (AF[2]) throw kc(AF[1]);
        return AF[0] >>> 0
      }
      IY(FF) {
        return Vc.IdCr(this.__wbg_ptr, FF) >>> 0
      }
      constructor() {
        const FF = Vc.YQzA();
        return this.__wbg_ptr = FF, HF.register(this, this.__wbg_ptr, this), this
      }
      scan(FF, cF) {
        mF(FF, iF);
        const IF = Vc.TrQe(this.__wbg_ptr, FF.__wbg_ptr, cF);
        if (IF[2]) throw kc(IF[1]);
        return IF[0] >>> 0
      }
      iY(FF) {
        const cF = oc(FF, Vc.ezFh),
          IF = tc;
        Vc.VWoD(this.__wbg_ptr, cF, IF)
      }
      uY() {
        return Vc.yd2Q(this.__wbg_ptr) >>> 0
      }
      AY() {
        return Vc.w0vt(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (oF.prototype[Symbol.dispose] = oF.prototype.free);
    class rF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, OF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Vc.cUkw(FF, 0)
      }
      oY(FF) {
        const cF = Vc.GPJV(this.__wbg_ptr, FF);
        if (cF[2]) throw kc(cF[1]);
        return cF[0] >>> 0
      }
      compute(FF, cF, IF, KF) {
        var sF = uc(KF) ? 0 : Gc(KF, Vc.ezFh, Vc.YMTL),
          AF = tc;
        const uF = Vc.mV4D(this.__wbg_ptr, FF, uc(cF) ? Number.MAX_SAFE_INTEGER : cF | 0, IF, sF, AF);
        if (uF[2]) throw kc(uF[1]);
        return uF[0] >>> 0
      }
      GY(FF) {
        const cF = Gc(FF, Vc.ezFh, Vc.YMTL),
          IF = tc;
        Vc.a1UB(this.__wbg_ptr, cF, IF)
      }
      kY() {
        return Vc.X3ej(this.__wbg_ptr)
      }
      QY(FF) {
        return Vc.qzV8(this.__wbg_ptr, FF) >>> 0
      }
      YY() {
        return Vc.MBcn(this.__wbg_ptr) >>> 0
      }
      zY() {
        return Vc.Qn5u(this.__wbg_ptr) >>> 0
      }
      BY(FF, cF) {
        const IF = Vc.lroV(this.__wbg_ptr, FF, cF);
        if (IF[1]) throw kc(IF[0])
      }
      JY() {
        return Vc.PwLJ(this.__wbg_ptr) >>> 0
      }
      SY() {
        return Vc.UCBZ(this.__wbg_ptr) >>> 0
      }
      VY() {
        return Vc.URLj(this.__wbg_ptr) >>> 0
      }
      rY(FF, cF, IF) {
        const KF = bc(FF, Vc.ezFh),
          sF = tc,
          AF = bc(cF, Vc.ezFh),
          uF = tc,
          iF = Vc.GipT(this.__wbg_ptr, KF, sF, AF, uF, IF);
        if (iF[1]) throw kc(iF[0])
      }
      RY() {
        return Vc.oM06(this.__wbg_ptr) >>> 0
      }
      mesh(FF, cF, IF, KF, sF) {
        const AF = Vc.rjXv(this.__wbg_ptr, FF, cF, IF, KF, sF);
        if (AF[2]) throw kc(AF[1]);
        return AF[0] >>> 0
      }
      constructor(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF) {
        const RF = ic(FF, Vc.ezFh),
          pF = tc,
          fF = rc(cF, Vc.ezFh),
          MF = tc,
          eF = bc(IF, Vc.ezFh),
          DF = tc,
          LF = oc(KF, Vc.ezFh),
          CF = tc,
          xF = oc(sF, Vc.ezFh),
          aF = tc,
          qF = bc(AF, Vc.ezFh),
          PF = tc,
          TF = bc(uF, Vc.ezFh),
          dF = tc,
          XF = rc(iF, Vc.ezFh),
          yF = tc,
          lF = rc(bF, Vc.ezFh),
          HF = tc,
          UF = oc(oF, Vc.ezFh),
          hF = tc;
        var mF = uc(rF) ? 0 : ic(rF, Vc.ezFh),
          nF = tc;
        const ZF = bc(GF, Vc.ezFh),
          jF = tc,
          NF = oc(kF, Vc.ezFh),
          wF = tc;
        var EF = uc(QF) ? 0 : oc(QF, Vc.ezFh),
          gF = tc,
          WF = uc(YF) ? 0 : oc(YF, Vc.ezFh),
          vF = tc;
        const Fc = rc(zF, Vc.ezFh),
          cc = tc,
          Ic = Vc.ajiQ(RF, pF, fF, MF, eF, DF, LF, CF, xF, aF, qF, PF, TF, dF, XF, yF, lF, HF, UF, hF, mF, nF, ZF, jF, NF, wF, EF, gF, WF, vF, Fc, cc, BF, JF, SF, VF, tF);
        if (Ic[2]) throw kc(Ic[1]);
        return this.__wbg_ptr = Ic[0], OF.register(this, this.__wbg_ptr, this), this
      }
      tY(FF, cF) {
        const IF = bc(FF, Vc.ezFh),
          KF = tc,
          sF = Vc.pWY1(this.__wbg_ptr, IF, KF, cF);
        if (sF[3]) throw kc(sF[2]);
        var AF = jF(sF[0], sF[1]).slice();
        return Vc.EEGx(sF[0], 1 * sF[1], 1), AF
      }
      pY(FF) {
        Vc.bEtI(this.__wbg_ptr, uc(FF) ? 16777215 : FF)
      }
      fY(FF) {
        return Vc.QUeq(this.__wbg_ptr, FF) >>> 0
      }
      eY() {
        return Vc.ePxG(this.__wbg_ptr) >>> 0
      }
      MY() {
        const FF = Vc.RTPc(this.__wbg_ptr);
        if (FF[2]) throw kc(FF[1]);
        return 0 !== FF[0]
      }
      DY() {
        return Vc.aQlG(this.__wbg_ptr) >>> 0
      }
      LY() {
        return Vc.kZ1s(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (rF.prototype[Symbol.dispose] = rF.prototype.free);
    class GF {
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, UF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        Vc.s4Mg(FF, 0)
      }
      compute(FF, cF, IF, KF) {
        var sF = uc(KF) ? 0 : Gc(KF, Vc.ezFh, Vc.YMTL),
          AF = tc;
        const uF = Vc.cMyZ(this.__wbg_ptr, FF, uc(cF) ? Number.MAX_SAFE_INTEGER : cF | 0, IF, sF, AF);
        if (uF[2]) throw kc(uF[1]);
        return uF[0] >>> 0
      }
      GY(FF) {
        const cF = Gc(FF, Vc.ezFh, Vc.YMTL),
          IF = tc;
        Vc.cJ67(this.__wbg_ptr, cF, IF)
      }
      SY() {
        return Vc.CMJD(this.__wbg_ptr) >>> 0
      }
      VY() {
        return Vc.qJeN(this.__wbg_ptr) >>> 0
      }
      CY(FF) {
        const cF = Vc.K8Tj(this.__wbg_ptr, FF);
        if (cF[2]) throw kc(cF[1]);
        return cF[0] >>> 0
      }
      constructor(FF, cF, IF, KF, sF, AF) {
        const uF = ic(FF, Vc.ezFh),
          iF = tc,
          bF = rc(cF, Vc.ezFh),
          oF = tc,
          rF = bc(IF, Vc.ezFh),
          GF = tc,
          kF = oc(KF, Vc.ezFh),
          QF = tc,
          YF = Vc.vyEk(uF, iF, bF, oF, rF, GF, kF, QF, sF, AF);
        if (YF[2]) throw kc(YF[1]);
        return this.__wbg_ptr = YF[0], UF.register(this, this.__wbg_ptr, this), this
      }
      eY() {
        return Vc.TXK8(this.__wbg_ptr) >>> 0
      }
      MY() {
        const FF = Vc.cbL2(this.__wbg_ptr);
        if (FF[2]) throw kc(FF[1]);
        return 0 !== FF[0]
      }
      DY() {
        return Vc.wc61(this.__wbg_ptr) >>> 0
      }
    }

    function kF() {
      const FF = Vc.z8dO();
      var cF = ZF(FF[0], FF[1]).slice();
      return Vc.EEGx(FF[0], 4 * FF[1], 4), cF
    }

    function QF(FF, cF) {
      let IF, KF;
      try {
        const sF = ic(FF, Vc.ezFh),
          AF = tc,
          uF = Gc(cF, Vc.ezFh, Vc.YMTL),
          iF = tc,
          bF = Vc.D47h(sF, AF, uF, iF);
        return IF = bF[0], KF = bF[1], gF(bF[0], bF[1])
      } finally {
        Vc.EEGx(IF, KF, 1)
      }
    }

    function YF() {
      const FF = Vc.QBSm();
      var cF = ZF(FF[0], FF[1]).slice();
      return Vc.EEGx(FF[0], 4 * FF[1], 4), cF
    }

    function zF(FF) {
      return 0 !== Vc.pfRl(FF)
    }

    function BF(FF, cF) {
      const IF = Gc(FF, Vc.ezFh, Vc.YMTL),
        KF = tc,
        sF = Vc.hJHd(IF, KF, cF);
      if (sF[1]) throw kc(sF[0])
    }

    function JF() {
      Vc.kkXf()
    }

    function SF() {
      return Vc.Zqlh() >>> 0
    }

    function VF(FF) {
      return 0 !== Vc.nmr7(FF)
    }

    function tF(FF) {
      return 0 !== Vc.EII9(FF)
    }

    function RF(FF) {
      Vc.v8JO(FF)
    }

    function pF() {
      return Vc.hWFX() >>> 0
    }

    function fF() {
      return Vc.r3KO() >>> 0
    }

    function MF() {
      return 0 !== Vc.uQXH()
    }

    function eF() {
      const FF = Vc.Z5i3();
      var cF = ZF(FF[0], FF[1]).slice();
      return Vc.EEGx(FF[0], 4 * FF[1], 4), cF
    }

    function DF() {
      const FF = Vc.cd5s();
      var cF = ZF(FF[0], FF[1]).slice();
      return Vc.EEGx(FF[0], 4 * FF[1], 4), cF
    }

    function LF() {
      const FF = Vc.wqDj();
      var cF = ZF(FF[0], FF[1]).slice();
      return Vc.EEGx(FF[0], 4 * FF[1], 4), cF
    }

    function CF() {
      return Vc.qlUl() >>> 0
    }

    function xF() {
      Vc.WbGG()
    }

    function aF() {
      let FF, cF;
      try {
        const IF = Vc.kpCk();
        return FF = IF[0], cF = IF[1], gF(IF[0], IF[1])
      } finally {
        Vc.EEGx(FF, cF, 1)
      }
    }

    function qF(FF) {
      Vc.SwCN(hF(FF))
    }

    function PF() {
      return {
        __proto__: null,
        kfZm: {
          __proto__: null,
          pnw6: function(FF, cF) {
            return hF(Error(gF(FF, cF)))
          },
          I2kn: function(FF, cF) {
            throw new Error(gF(FF, cF))
          },
          Gc1e: function(FF) {
            Kc(FF).call()
          },
          Rm3n: function(FF, cF) {
            console.error(gF(FF, cF))
          },
          aPcZ: function() {
            return performance.now()
          },
          sGj3: function(FF) {
            kc(FF)
          }
        }
      }
    }
    Symbol.dispose && (GF.prototype[Symbol.dispose] = GF.prototype.free);
    const TF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Vc.zaLP(FF, 1))),
      dF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Vc.pjvt(FF, 1))),
      XF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Vc.APjy(FF, 1))),
      yF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Vc.bEzB(FF, 1))),
      lF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Vc.xAdI(FF, 1))),
      HF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Vc.qjUx(FF, 1))),
      OF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Vc.cUkw(FF, 1))),
      UF = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((FF => Vc.s4Mg(FF, 1)));

    function hF(FF) {
      Ac === sc.length && sc.push(sc.length + 1);
      const cF = Ac;
      return Ac = sc[cF], sc[cF] = FF, cF
    }

    function mF(FF, cF) {
      if (!(FF instanceof cF)) throw new Error(`expected instance of ${cF.name}`)
    }

    function nF(FF, cF) {
      return FF >>>= 0, wF().subarray(FF / 8, FF / 8 + cF)
    }

    function ZF(FF, cF) {
      return FF >>>= 0, Fc().subarray(FF / 4, FF / 4 + cF)
    }

    function jF(FF, cF) {
      return FF >>>= 0, Ic().subarray(FF / 1, FF / 1 + cF)
    }
    let NF = null;

    function wF() {
      return null !== NF && 0 !== NF.byteLength || (NF = new Float64Array(Vc.memory.buffer)), NF
    }
    let EF = null;

    function gF(FF, cF) {
      return function(FF, cF) {
        zc += cF, zc >= Yc && (Qc = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Qc.decode(), zc = cF);
        return Qc.decode(Ic().subarray(FF, FF + cF))
      }(FF >>> 0, cF)
    }
    let WF = null;
    let vF = null;

    function Fc() {
      return null !== vF && 0 !== vF.byteLength || (vF = new Uint32Array(Vc.memory.buffer)), vF
    }
    let cc = null;

    function Ic() {
      return null !== cc && 0 !== cc.byteLength || (cc = new Uint8Array(Vc.memory.buffer)), cc
    }

    function Kc(FF) {
      return sc[FF]
    }
    let sc = new Array(1024).fill(void 0);
    sc.push(void 0, null, !0, !1);
    let Ac = sc.length;

    function uc(FF) {
      return void 0 === FF || null === FF
    }

    function ic(FF, cF) {
      const IF = cF(2 * FF.length, 2) >>> 0;
      return (null !== WF && 0 !== WF.byteLength || (WF = new Uint16Array(Vc.memory.buffer)), WF).set(FF, IF / 2), tc = FF.length, IF
    }

    function bc(FF, cF) {
      const IF = cF(4 * FF.length, 4) >>> 0;
      return Fc().set(FF, IF / 4), tc = FF.length, IF
    }

    function oc(FF, cF) {
      const IF = cF(1 * FF.length, 1) >>> 0;
      return Ic().set(FF, IF / 1), tc = FF.length, IF
    }

    function rc(FF, cF) {
      const IF = cF(8 * FF.length, 8) >>> 0;
      return wF().set(FF, IF / 8), tc = FF.length, IF
    }

    function Gc(FF, cF, IF) {
      if (void 0 === IF) {
        const IF = Bc.encode(FF),
          KF = cF(IF.length, 1) >>> 0;
        return Ic().subarray(KF, KF + IF.length).set(IF), tc = IF.length, KF
      }
      let KF = FF.length,
        sF = cF(KF, 1) >>> 0;
      const AF = Ic();
      let uF = 0;
      for (; uF < KF; uF++) {
        const cF = FF.charCodeAt(uF);
        if (cF > 127) break;
        AF[sF + uF] = cF
      }
      if (uF !== KF) {
        0 !== uF && (FF = FF.slice(uF)), sF = IF(sF, KF, KF = uF + 3 * FF.length, 1) >>> 0;
        const cF = Ic().subarray(sF + uF, sF + KF);
        uF += Bc.encodeInto(FF, cF).written, sF = IF(sF, KF, uF, 1) >>> 0
      }
      return tc = uF, sF
    }

    function kc(FF) {
      const cF = Kc(FF);
      return function(FF) {
        FF < 1028 || (sc[FF] = Ac, Ac = FF)
      }(FF), cF
    }
    let Qc = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Qc.decode();
    const Yc = 2146435072;
    let zc = 0;
    const Bc = new TextEncoder;
    "encodeInto" in Bc || (Bc.encodeInto = function(FF, cF) {
      const IF = Bc.encode(FF);
      return cF.set(IF), {
        read: FF.length,
        written: IF.length
      }
    });
    let Jc, Sc, Vc, tc = 0;

    function Rc(FF, cF) {
      return Sc = FF, Vc = FF.exports, Jc = cF, NF = null, EF = null, WF = null, vF = null, cc = null, Vc.BerK(), Vc
    }

    function pc(FF) {
      if (void 0 !== Vc) return Vc;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const cF = PF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return Rc(new WebAssembly.Instance(FF, cF), FF)
    }
    async function fc(FF) {
      if (void 0 !== Vc) return Vc;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const cF = PF();
      ("string" === typeof FF || "function" === typeof Request && FF instanceof Request || "function" === typeof URL && FF instanceof URL) && (FF = fetch(FF));
      const {
        instance: IF,
        module: KF
      } = await async function(FF, cF) {
        if ("function" === typeof Response && FF instanceof Response) {
          if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(FF, cF)
          } catch (IF) {
            if (! function(FF) {
                switch (FF) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(FF.type) || "application/wasm" === FF.headers.get("Content-Type")) throw IF;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", IF)
          }
          const KF = await FF.arrayBuffer();
          return await WebAssembly.instantiate(KF, cF)
        } {
          const IF = await WebAssembly.instantiate(FF, cF);
          return IF instanceof WebAssembly.Instance ? {
            instance: IF,
            module: FF
          } : IF
        }
      }(await FF, cF);
      return Rc(IF, KF)
    }
  },
  38758: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      e: () => iF,
      f: () => bF
    });
    var KF = IF(38762),
      sF = IF(2727),
      AF = IF(38770);
    const uF = {
      name: sF.c,
      url: () => new IF.U(IF(38779)),
      init: KF.default,
      bindings: KF
    };

    function iF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF,
        cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF,
        IF = arguments.length > 2 ? arguments[2] : void 0;
      return (0, AF.q)(FF, cF, IF)
    }

    function bF(FF) {
      return (0, sF.J)((() => FF), KF, uF)
    }
  },
  38752: (FF, cF, IF) => {
    function KF(FF, cF) {
      return new Error(`${FF}: ${cF instanceof Error?`${cF.name}: ${cF.message}`:String(cF)}`, {
        cause: cF
      })
    }
    IF.d(cF, {
      d: () => KF
    })
  },
  38750: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      f: () => bF
    });
    var KF = IF(2729),
      sF = IF(8427),
      AF = IF(38752);

    function uF() {
      return new URL(new IF.U(IF(38756)).href, globalThis.location?.href).href
    }
    let iF = null;

    function bF() {
      return iF ??= (async () => (0, KF.E)(new URL(uF()), (0, sF.d)("bloxd_wasm_textures")))().catch((FF => {
        throw (0, AF.d)((0, KF.H)(FF), FF)
      })), iF
    }
  },
  38735: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF,
      h: () => AF,
      l: () => bF,
      m: () => uF,
      n: () => sF
    });
    const KF = /^alloc_failed (\d+) bytes$/;

    function sF(FF, cF) {
      return AF(FF, cF) ? `trap=alloc_failed ${cF} bytes` : `trap=${FF}`
    }

    function AF(FF, cF) {
      return "unreachable" === FF && cF > 0
    }

    function uF(FF, cF, IF) {
      const KF = function(FF) {
        return FF instanceof WebAssembly.RuntimeError ? /unreachable/i.test(FF.message) ? "unreachable" : /out of bounds/i.test(FF.message) ? "out_of_bounds" : "runtime_error" : (FF instanceof RangeError || FF instanceof Error && "InternalError" === FF.name) && /call stack|recursion/i.test(FF.message) ? "stack_overflow" : "js_error"
      }(FF);
      if ("unreachable" !== KF) return {
        kind: KF,
        panic: null,
        refusedBytes: 0
      };
      const sF = cF(),
        AF = IF();
      return {
        kind: KF,
        panic: AF > 0 ? null : sF,
        refusedBytes: AF
      }
    }
    const iF = 300;

    function bF(FF) {
      return FF.replace(/\s*\n\s*/g, " / ").slice(0, iF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);