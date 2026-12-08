export const id = 240;
export const ids = [239, 240];
export const modules = {
  36878: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CAPPED_COUNTS_VISIT_CAP: () => sP,
      reportCappedWasmFailure: () => lP,
      reportUncappedWasmFailure: () => GP,
      reportWasmCrash: () => fP,
      reportWasmFailure: () => SP
    });
    var AP = RP(2216);

    function fP(PP) {
      (0, AP.reportClientError)("wasm_load", PP.message, PP.code)
    }
    const sP = AP.MAX_ERRORS_PER_VISIT - 4;

    function SP(PP, JP, RP, fP) {
      (0, AP.reportClientError)(PP, JP, RP, !1, AP.MAX_ERRORS_PER_VISIT, {
        context: fP
      })
    }

    function GP(PP, JP, RP, fP) {
      (0, AP.reportClientError)(PP, JP, RP, !1, 1 / 0, {
        context: fP
      })
    }

    function lP(PP, JP, RP, fP) {
      (0, AP.reportClientError)(PP, JP, RP, !1, sP, {
        context: fP
      })
    }
  },
  39397: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => TP,
      g: () => YP,
      k: () => iP,
      o: () => hP
    });
    var AP = RP(39420),
      fP = RP(3038),
      sP = RP(39440),
      SP = RP(3042),
      GP = RP(36878),
      lP = RP(2231),
      wP = RP(5140),
      IP = RP(5390),
      gP = RP(5386),
      jP = RP(39405),
      vP = RP(2216),
      yP = RP(39411),
      zP = RP(39415),
      pP = RP(3030);
    let xP = !1;
    const LP = 40;
    var HP = RP(1020),
      ZP = RP(5724);
    const nP = "bloxdWasmFailureReported";

    function DP() {
      return "undefined" === typeof WebAssembly
    }

    function TP() {
      return (0, AP.d)()
    }

    function hP() {
      if (DP()) return "this browser has no WebAssembly";
      const PP = (0, fP.o)();
      return "compile" === PP || "instantiate" === PP ? `the core wasm didn't load here (${(0,fP.i)()})` : null
    }
    async function aP(PP) {
      return await (0, HP.m)(), await (0, sP.h)(sP.e, void 0, PP)
    }

    function YP() {
      DP() || (0, ZP.i)((() => {
        aP()
      }))
    }

    function iP() {
      if (DP()) return async () => ((0, wP.h)("unsupported", 0), WP("unsupported", "This browser has no WebAssembly"), !1);
      const PP = {
        reloadFailedDownload: !0
      };
      return aP(PP), async () => {
        var JP;
        const RP = performance.now();
        await aP(PP);
        const AP = (performance.now() - RP) / 1e3;
        if ((0, fP.T)()) return (0, wP.h)("ready", AP), xP || (xP = !0, (0, fP.Y)((() => {
          if ("call" !== (0, fP.o)()) return;
          const PP = (0, fP.l)(),
            JP = (0, jP.k)(PP, fP.H, fP.fb),
            RP = (0, fP.w)().buffer.byteLength,
            AP = (0, jP.g)(JP.kind, JP.refusedBytes),
            sP = AP ? "alloc_failed" : JP.kind,
            SP = (0, yP.k)(RP),
            GP = AP ? `_r${Math.floor(Math.log2(JP.refusedBytes))}` : "",
            lP = (0, pP.e)();
          null === lP && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const wP = new Error((0, zP.d)(PP, RP, JP));
          if (PP instanceof Error && void 0 !== PP.stack) {
            const JP = PP.stack.split("\n"),
              RP = JP.length > LP ? [...JP.slice(0, LP / 2), ...JP.slice(-LP / 2)] : JP;
            wP.stack = RP.join("\n")
          }(0, vP.reportClientError)("wasm_load", wP, `wasm_call_${sP}_${null!==lP&&void 0!==lP?lP:"unnamed"}_m${SP}${GP}`)
        }))), (0, SP.K)(sP.e.url()) && (0, lP.d)((() => {
          (0, GP.reportCappedWasmFailure)("wasm_load", IP.e.message, IP.e.code)
        })), !0;
        const HP = gP.c[null !== (JP = (0, fP.o)()) && void 0 !== JP ? JP : "call"];
        return (0, wP.h)(HP, AP), WP(HP, (0, fP.i)()), !1
      }
    }

    function WP(PP, JP) {
      (0, gP.h)(nP, `Bloxd wasm ${PP}, so the game can't start: ${JP}`, JP, PP)
    }
  },
  39415: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      e: () => wP,
      h: () => SP,
      j: () => gP
    });
    var AP = RP(39405),
      fP = RP(5);
    const sP = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function SP(PP) {
      if (PP instanceof WebAssembly.RuntimeError) return !0;
      const JP = PP instanceof Error ? PP.stack : void 0;
      return "string" === typeof JP && sP.test(JP)
    }

    function GP(PP, JP, RP) {
      var fP;
      const SP = PP instanceof Error ? PP.name : "thrown",
        GP = (PP instanceof Error && null !== (fP = PP.stack) && void 0 !== fP ? fP : "").split("\n").filter((PP => sP.test(PP))).slice(0, 8).map((PP => PP.trim())),
        lP = null === JP ? "wasm memory unknown" : `wasm memory ${Math.round(JP/2**20)} MB`,
        wP = null === RP.panic ? "" : `, panic: ${(0,AP.i)(RP.panic)}`,
        IP = `${SP}: ${PP instanceof Error?PP.message:String(PP)}`;
      return `${(0,AP.o)(RP.kind,RP.refusedBytes)} ${IP} (${lP})${wP}${GP.length>0?` | ${GP.join(" < ")}`:""}`
    }
    const lP = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function wP(PP) {
      var JP;
      let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(PP instanceof Error) || !lP.test(PP.message)) return {};
      if (!("detached" in RP)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, fP.U)(null === (JP = (0, fP.O)(RP, "detached")) || void 0 === JP ? void 0 : JP.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const IP = 500;

    function gP(PP) {
      let JP = "[object Object]";
      try {
        JP = String(PP)
      } catch {}
      if ("[object Object]" !== JP) return JP;
      try {
        var RP, AP;
        return null !== (RP = null === (AP = JSON.stringify(PP)) || void 0 === AP ? void 0 : AP.slice(0, IP)) && void 0 !== RP ? RP : JP
      } catch {
        return JP
      }
    }
  },
  39459: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bloxd_wasm_bg.844d6f4518ad22c45527.wasm"
  },
  39437: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bloxd_wasm_textures_bg.fc1ceb04f866b7e9246f.wasm"
  },
  39442: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      VP: () => AP,
      EnvelopeKind: () => fP,
      SR: () => sP,
      PhysicsEngine: () => SP,
      TR: () => GP,
      fA: () => lP,
      xf: () => wP,
      fs: () => IP,
      ns: () => gP,
      PS: () => jP,
      AS: () => vP,
      IS: () => yP,
      US: () => zP,
      ES: () => pP,
      default: () => TJ,
      initSync: () => DJ,
      BG: () => xP,
      EG: () => LP,
      ll: () => HP,
      sw: () => ZP,
      wg: () => nP,
      eg: () => DP,
      Kg: () => TP,
      Bg: () => hP,
      Qg: () => aP,
      Cg: () => YP,
      Mg: () => iP,
      Ug: () => WP,
      tg: () => mP,
      bg: () => OP,
      Vg: () => rP
    });
    class AP {
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, oP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        HJ.bOUx(PP, 0)
      }
      Eg() {
        const PP = HJ.ZIQu(this.__wbg_ptr);
        if (PP[2]) throw jJ(PP[1]);
        return PP[0] >>> 0
      }
      capacity() {
        return HJ.eI1H(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const PP = HJ.ebRW();
        return this.__wbg_ptr = PP, oP.register(this, this.__wbg_ptr, this), this
      }
      ug() {
        return HJ.dsnF(this.__wbg_ptr) >>> 0
      }
      Pj(PP) {
        const JP = HJ.EXkt(this.__wbg_ptr, PP);
        if (JP[2]) throw jJ(JP[1]);
        return JP[0] >>> 0
      }
      Jj(PP) {
        const JP = HJ.mv6f(this.__wbg_ptr, PP);
        if (JP[2]) throw jJ(JP[1]);
        return JP[0] >>> 0
      }
    }
    Symbol.dispose && (AP.prototype[Symbol.dispose] = AP.prototype.free);
    const fP = Object.freeze({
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
    class sP {
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, NP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        HJ.ZhOL(PP, 0)
      }
      fj(PP, JP) {
        const RP = HJ.VRZJ(this.__wbg_ptr, PP, JP);
        if (RP[2]) throw jJ(RP[1]);
        return RP[0] >>> 0
      }
      sj(PP) {
        const JP = HJ.Km7e(this.__wbg_ptr, PP);
        if (JP[2]) throw jJ(JP[1]);
        return JP[0] >>> 0
      }
      Sj() {
        HJ.uQpL(this.__wbg_ptr)
      }
      static Gj() {
        return HJ.iA04() >>> 0
      }
      lj() {
        return HJ.GUBF(this.__wbg_ptr) >>> 0
      }
      wj() {
        const PP = HJ.A1XJ(this.__wbg_ptr);
        return 0 === PP[0] ? void 0 : PP[1]
      }
      Ij() {
        return HJ.XccO(this.__wbg_ptr) >>> 0
      }
      gj() {
        return HJ.c76K(this.__wbg_ptr) >>> 0
      }
      static Aj() {
        return HJ.C337() >>> 0
      }
      constructor() {
        const PP = HJ.PK8D();
        return this.__wbg_ptr = PP, NP.register(this, this.__wbg_ptr, this), this
      }
      jj() {
        return HJ.airm(this.__wbg_ptr) >>> 0
      }
      vj() {
        return HJ.aBgX(this.__wbg_ptr) >>> 0
      }
      yj() {
        return HJ.ppuI(this.__wbg_ptr) >>> 0
      }
      Rj(PP) {
        return HJ.KlUx(this.__wbg_ptr, PP) >>> 0
      }
      reserve(PP, JP) {
        const RP = HJ.lT6e(this.__wbg_ptr, PP, JP);
        if (RP[1]) throw jJ(RP[0])
      }
      xj(PP, JP) {
        const RP = lJ(PP, HJ.DLws),
          AP = ZJ;
        HJ.XWN3(this.__wbg_ptr, RP, AP, JP)
      }
      text() {
        let PP, JP;
        try {
          const RP = HJ.qKEH(this.__wbg_ptr);
          return PP = RP[0], JP = RP[1], VP(RP[0], RP[1])
        } finally {
          HJ.SjbY(PP, JP, 1)
        }
      }
    }
    Symbol.dispose && (sP.prototype[Symbol.dispose] = sP.prototype.free);
    class SP {
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, cP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        HJ.hHb7(PP, 0)
      }
      Hj(PP, JP) {
        BP(JP, AP);
        const RP = HJ.J12N(this.__wbg_ptr, PP, JP.__wbg_ptr);
        if (RP[2]) throw jJ(RP[1]);
        return RP[0] >>> 0
      }
      Zj() {
        const PP = HJ.fAdi(this.__wbg_ptr);
        if (PP[1]) throw jJ(PP[0])
      }
      hj(PP, JP, RP, AP, fP, sP, SP, lP, wP, IP, gP) {
        BP(PP, GP);
        const jP = HJ.fflb(this.__wbg_ptr, PP.__wbg_ptr, JP, RP, AP, fP, sP, SP, lP, wP, IP, gP);
        if (jP[2]) throw jJ(jP[1]);
        return jP[0]
      }
      aj() {
        const PP = HJ.E0RO(this.__wbg_ptr);
        var JP = QP(PP[0], PP[1]).slice();
        return HJ.SjbY(PP[0], 8 * PP[1], 8), JP
      }
      Yj() {
        return HJ.pBIA(this.__wbg_ptr) >>> 0
      }
      ij() {
        return HJ.plwz(this.__wbg_ptr) >>> 0
      }
      Wj() {
        return HJ.SZcK(this.__wbg_ptr) >>> 0
      }
      constructor(PP, JP, RP, AP, fP, sP, SP, GP) {
        const lP = HJ.S5VR(PP, JP, RP, AP, fP, sP, SP, GP);
        if (lP[2]) throw jJ(lP[1]);
        return this.__wbg_ptr = lP[0], cP.register(this, this.__wbg_ptr, this), this
      }
      rj(PP) {
        BP(PP, AP);
        const JP = HJ.DGAc(this.__wbg_ptr, PP.__wbg_ptr);
        if (JP[2]) throw jJ(JP[1]);
        return JP[0] >>> 0
      }
      Xj(PP) {
        const JP = HJ.Vmgy(this.__wbg_ptr, PP);
        if (JP[1]) throw jJ(JP[0])
      }
      oj() {
        return HJ.p1QH(this.__wbg_ptr) >>> 0
      }
      resume(PP, JP) {
        BP(PP, GP), BP(JP, AP);
        const RP = HJ.gbKd(this.__wbg_ptr, PP.__wbg_ptr, JP.__wbg_ptr);
        if (RP[2]) throw jJ(RP[1]);
        return RP[0] >>> 0
      }
      ej(PP) {
        const JP = HJ.PHek(this.__wbg_ptr, PP);
        if (JP[1]) throw jJ(JP[0])
      }
      Qj(PP, JP) {
        BP(JP, AP);
        const RP = HJ.yPDM(this.__wbg_ptr, PP, JP.__wbg_ptr);
        if (RP[1]) throw jJ(RP[0])
      }
      Uj(PP) {
        const JP = IJ(PP, HJ.DLws),
          RP = ZJ,
          AP = HJ.iZE6(this.__wbg_ptr, JP, RP);
        if (AP[1]) throw jJ(AP[0])
      }
      Dj(PP, JP, RP, AP, fP, sP) {
        const SP = HJ.Ec1I(this.__wbg_ptr, PP, JP, RP, AP, fP, sP);
        if (SP[1]) throw jJ(SP[0])
      }
      Tj(PP, JP, RP, AP) {
        const fP = lJ(PP, HJ.DLws),
          sP = ZJ,
          SP = IJ(JP, HJ.DLws),
          GP = ZJ,
          lP = IJ(RP, HJ.DLws),
          wP = ZJ,
          IP = IJ(AP, HJ.DLws),
          gP = ZJ,
          jP = HJ.i7Xh(this.__wbg_ptr, fP, sP, SP, GP, lP, wP, IP, gP);
        if (jP[1]) throw jJ(jP[0])
      }
      bj(PP, JP) {
        BP(JP, AP);
        const RP = HJ.qvlc(this.__wbg_ptr, PP, JP.__wbg_ptr);
        if (RP[1]) throw jJ(RP[0])
      }
      Oj(PP, JP, RP) {
        const AP = HJ.bdZF(this.__wbg_ptr, PP, JP, RP);
        if (AP[1]) throw jJ(AP[0])
      }
      Ej(PP, JP, RP, AP, fP, sP, SP, lP, wP, IP) {
        BP(PP, GP);
        return HJ.klec(this.__wbg_ptr, PP.__wbg_ptr, JP, RP, AP, fP, sP, SP, lP, wP, IP)
      }
    }
    Symbol.dispose && (SP.prototype[Symbol.dispose] = SP.prototype.free);
    class GP {
      static __wrap(PP) {
        const JP = Object.create(GP.prototype);
        return JP.__wbg_ptr = PP, FP.register(JP, JP.__wbg_ptr, JP), JP
      }
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, FP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        HJ.JKeH(PP, 0)
      }
      Pv(PP) {
        const JP = HJ.hxTU(this.__wbg_ptr, PP);
        if (JP[2]) throw jJ(JP[1]);
        return JP[0] >>> 0
      }
      Jv(PP, JP, RP) {
        return HJ.LVAh(this.__wbg_ptr, PP, JP, RP)
      }
      Rv(PP, JP, RP) {
        return HJ.Tnu9(this.__wbg_ptr, PP, JP, RP) >>> 0
      }
      Av(PP, JP, RP, AP) {
        return 0 !== HJ.Qk9x(this.__wbg_ptr, PP, JP, RP, AP)
      }
      fv() {
        HJ.wfZG(this.__wbg_ptr)
      }
      sv(PP) {
        const JP = HJ.jbk3(this.__wbg_ptr, PP);
        if (JP[3]) throw jJ(JP[2]);
        var RP = MP(JP[0], JP[1]).slice();
        return HJ.SjbY(JP[0], 1 * JP[1], 1), RP
      }
      evict(PP, JP) {
        return HJ.zsQc(this.__wbg_ptr, PP, JP) >>> 0
      }
      Sv() {
        HJ.AHt2(this.__wbg_ptr)
      }
      Gv(PP, JP, RP) {
        HJ.L4a9(this.__wbg_ptr, PP, JP, RP)
      }
      lv(PP) {
        const JP = HJ.LLVQ(this.__wbg_ptr, PP);
        if (JP[1]) throw jJ(JP[0])
      }
      wv() {
        return HJ.K3Ko(this.__wbg_ptr) >>> 0
      }
      Iv() {
        return HJ.R2lq(this.__wbg_ptr) >>> 0
      }
      gv(PP, JP, RP) {
        HJ.KuJb(this.__wbg_ptr, PP, JP, RP)
      }
      jv(PP, JP, RP) {
        HJ.bJ1R(this.__wbg_ptr, PP, JP, RP)
      }
      vv() {
        return HJ.GfHu(this.__wbg_ptr) >>> 0
      }
      yv() {
        return HJ.mZbE(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const PP = HJ.F1UR();
        return this.__wbg_ptr = PP, FP.register(this, this.__wbg_ptr, this), this
      }
      static zv() {
        const PP = HJ.YeCL();
        return GP.__wrap(PP)
      }
      pv() {
        return HJ.rxol(this.__wbg_ptr) >>> 0
      }
      xv() {
        return HJ.wqNK(this.__wbg_ptr) >>> 0
      }
      Lv(PP, JP, RP, AP) {
        const fP = HJ.kWbQ(this.__wbg_ptr, PP, JP, RP, AP);
        if (fP[1]) throw jJ(fP[0])
      }
      Hv() {
        return HJ.PNbj(this.__wbg_ptr) >>> 0
      }
      Zv() {
        return HJ.fqOy(this.__wbg_ptr) >>> 0
      }
      nv(PP, JP, RP, AP) {
        HJ.A5Rq(this.__wbg_ptr, PP, JP, RP, AP)
      }
      Dv(PP) {
        HJ.wjYM(this.__wbg_ptr, PP)
      }
      hv(PP) {
        const JP = wJ(PP, HJ.DLws),
          RP = ZJ;
        HJ.vHdF(this.__wbg_ptr, JP, RP)
      }
      Yv(PP, JP, RP, AP, fP) {
        const sP = wJ(JP, HJ.DLws),
          SP = ZJ,
          GP = lJ(RP, HJ.DLws),
          lP = ZJ,
          wP = IJ(AP, HJ.DLws),
          IP = ZJ,
          gP = HJ.nvt7(this.__wbg_ptr, PP, sP, SP, GP, lP, wP, IP, fP);
        if (gP[1]) throw jJ(gP[0])
      }
      av(PP, JP, RP, AP) {
        const fP = wJ(PP, HJ.DLws),
          sP = ZJ,
          SP = lJ(JP, HJ.DLws),
          GP = ZJ,
          lP = IJ(RP, HJ.DLws),
          wP = ZJ,
          IP = wJ(AP, HJ.DLws),
          gP = ZJ,
          jP = HJ.PvFT(this.__wbg_ptr, fP, sP, SP, GP, lP, wP, IP, gP);
        if (jP[1]) throw jJ(jP[0])
      }
      Ov(PP) {
        const JP = wJ(PP, HJ.DLws),
          RP = ZJ,
          AP = HJ.eFr4(this.__wbg_ptr, JP, RP);
        if (AP[1]) throw jJ(AP[0])
      }
      rv() {
        return HJ.o9h4(this.__wbg_ptr) >>> 0
      }
      Xv(PP) {
        const JP = HJ.vwRU(this.__wbg_ptr, PP);
        if (JP[2]) throw jJ(JP[1]);
        return JP[0] >>> 0
      }
      steer() {
        return HJ.lXJf(this.__wbg_ptr) >>> 0
      }
      ov() {
        const PP = HJ.XdI8(this.__wbg_ptr);
        var JP = QP(PP[0], PP[1]).slice();
        return HJ.SjbY(PP[0], 8 * PP[1], 8), JP
      }
      Nv() {
        return HJ.PE9y(this.__wbg_ptr) >>> 0
      }
      Fj() {
        const PP = HJ.KHMU(this.__wbg_ptr);
        var JP, RP, AP = (JP = PP[0], RP = PP[1], JP >>>= 0, (null !== bP && 0 !== bP.byteLength || (bP = new Int32Array(HJ.memory.buffer)), bP).subarray(JP / 4, JP / 4 + RP)).slice();
        return HJ.SjbY(PP[0], 4 * PP[1], 4), AP
      }
    }
    Symbol.dispose && (GP.prototype[Symbol.dispose] = GP.prototype.free);
    class lP {
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, kP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        HJ.qc26(PP, 0)
      }
      Yg(PP) {
        const JP = lJ(PP, HJ.DLws),
          RP = ZJ,
          AP = HJ.tcak(this.__wbg_ptr, JP, RP);
        if (AP[1]) throw jJ(AP[0])
      }
      cv() {
        return HJ.Lvrb(this.__wbg_ptr) >>> 0
      }
      Fv() {
        return HJ.gh9X(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const PP = HJ.VycB();
        return this.__wbg_ptr = PP, kP.register(this, this.__wbg_ptr, this), this
      }
      run(PP, JP) {
        BP(PP, GP);
        const RP = HJ.O7MC(this.__wbg_ptr, PP.__wbg_ptr, JP);
        if (RP[2]) throw jJ(RP[1]);
        return RP[0] >>> 0
      }
      kv(PP) {
        const JP = lJ(PP, HJ.DLws),
          RP = ZJ;
        HJ.C4Fa(this.__wbg_ptr, JP, RP)
      }
      qv(PP) {
        const JP = lJ(PP, HJ.DLws),
          RP = ZJ;
        HJ.M4nv(this.__wbg_ptr, JP, RP)
      }
    }
    Symbol.dispose && (lP.prototype[Symbol.dispose] = lP.prototype.free);
    class wP {
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, qP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        HJ.D3lp(PP, 0)
      }
      Kv(PP, JP) {
        const RP = wJ(PP, HJ.DLws),
          AP = ZJ;
        return HJ.Doxt(this.__wbg_ptr, RP, AP, JP) >>> 0
      }
      Bv(PP, JP, RP) {
        BP(PP, GP);
        const AP = wJ(RP, HJ.DLws),
          fP = ZJ,
          sP = HJ.OcyF(this.__wbg_ptr, PP.__wbg_ptr, JP, AP, fP);
        if (sP[2]) throw jJ(sP[1]);
        return sP[0] >>> 0
      }
      ev(PP) {
        return HJ.vAXz(this.__wbg_ptr, PP) >>> 0
      }
      constructor() {
        const PP = HJ.tvGC();
        return this.__wbg_ptr = PP, qP.register(this, this.__wbg_ptr, this), this
      }
      scan(PP, JP) {
        BP(PP, GP);
        const RP = HJ.SsMB(this.__wbg_ptr, PP.__wbg_ptr, JP);
        if (RP[2]) throw jJ(RP[1]);
        return RP[0] >>> 0
      }
      Mv(PP) {
        const JP = wJ(PP, HJ.DLws),
          RP = ZJ;
        HJ.peEE(this.__wbg_ptr, JP, RP)
      }
      Cv() {
        return HJ.Axal(this.__wbg_ptr) >>> 0
      }
      Qv() {
        return HJ.pPGi(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (wP.prototype[Symbol.dispose] = wP.prototype.free);
    class IP {
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, eP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        HJ.fBou(PP, 0)
      }
      tv(PP) {
        const JP = HJ.eFLh(this.__wbg_ptr, PP);
        if (JP[2]) throw jJ(JP[1]);
        return JP[0] >>> 0
      }
      compute(PP, JP, RP, AP) {
        var fP = SJ(AP) ? 0 : gJ(AP, HJ.DLws, HJ.nwTq),
          sP = ZJ;
        const SP = HJ.Zcc9(this.__wbg_ptr, PP, SJ(JP) ? Number.MAX_SAFE_INTEGER : JP | 0, RP, fP, sP);
        if (SP[2]) throw jJ(SP[1]);
        return SP[0] >>> 0
      }
      Vv(PP) {
        const JP = gJ(PP, HJ.DLws, HJ.nwTq),
          RP = ZJ;
        HJ.lU6r(this.__wbg_ptr, JP, RP)
      }
      Ev() {
        return HJ.Owhs(this.__wbg_ptr)
      }
      Py(PP) {
        return HJ.F4JS(this.__wbg_ptr, PP) >>> 0
      }
      Jy() {
        return HJ.Eih4(this.__wbg_ptr) >>> 0
      }
      Ry() {
        return HJ.n9Ws(this.__wbg_ptr) >>> 0
      }
      Ay(PP, JP) {
        const RP = HJ.jssi(this.__wbg_ptr, PP, JP);
        if (RP[1]) throw jJ(RP[0])
      }
      sy() {
        return HJ.RQdu(this.__wbg_ptr) >>> 0
      }
      Sy() {
        return HJ.cSxg(this.__wbg_ptr) >>> 0
      }
      Gy() {
        return HJ.Tmui(this.__wbg_ptr) >>> 0
      }
      bv(PP, JP, RP) {
        const AP = lJ(PP, HJ.DLws),
          fP = ZJ,
          sP = lJ(JP, HJ.DLws),
          SP = ZJ,
          GP = HJ.epvh(this.__wbg_ptr, AP, fP, sP, SP, RP);
        if (GP[1]) throw jJ(GP[0])
      }
      wy() {
        return HJ.LDS6(this.__wbg_ptr) >>> 0
      }
      mesh(PP, JP, RP, AP, fP) {
        const sP = HJ.baiI(this.__wbg_ptr, PP, JP, RP, AP, fP);
        if (sP[2]) throw jJ(sP[1]);
        return sP[0] >>> 0
      }
      constructor(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP) {
        const nP = GJ(PP, HJ.DLws),
          DP = ZJ,
          TP = IJ(JP, HJ.DLws),
          hP = ZJ,
          aP = lJ(RP, HJ.DLws),
          YP = ZJ,
          iP = wJ(AP, HJ.DLws),
          WP = ZJ,
          mP = wJ(fP, HJ.DLws),
          OP = ZJ,
          rP = lJ(sP, HJ.DLws),
          XP = ZJ,
          oP = lJ(SP, HJ.DLws),
          NP = ZJ,
          cP = IJ(GP, HJ.DLws),
          FP = ZJ,
          kP = IJ(lP, HJ.DLws),
          qP = ZJ,
          dP = wJ(wP, HJ.DLws),
          KP = ZJ;
        var BP = SJ(IP) ? 0 : GJ(IP, HJ.DLws),
          QP = ZJ;
        const CP = lJ(gP, HJ.DLws),
          MP = ZJ,
          UP = wJ(jP, HJ.DLws),
          tP = ZJ;
        var bP = SJ(vP) ? 0 : wJ(vP, HJ.DLws),
          VP = ZJ,
          EP = SJ(yP) ? 0 : wJ(yP, HJ.DLws),
          uP = ZJ;
        const PJ = IJ(zP, HJ.DLws),
          JJ = ZJ,
          RJ = HJ.vA7k(nP, DP, TP, hP, aP, YP, iP, WP, mP, OP, rP, XP, oP, NP, cP, FP, kP, qP, dP, KP, BP, QP, CP, MP, UP, tP, bP, VP, EP, uP, PJ, JJ, pP, xP, LP, HP, ZP);
        if (RJ[2]) throw jJ(RJ[1]);
        return this.__wbg_ptr = RJ[0], eP.register(this, this.__wbg_ptr, this), this
      }
      ly(PP, JP) {
        const RP = lJ(PP, HJ.DLws),
          AP = ZJ,
          fP = HJ.rGzV(this.__wbg_ptr, RP, AP, JP);
        if (fP[3]) throw jJ(fP[2]);
        var sP = MP(fP[0], fP[1]).slice();
        return HJ.SjbY(fP[0], 1 * fP[1], 1), sP
      }
      Iy(PP) {
        HJ.q51h(this.__wbg_ptr, SJ(PP) ? 16777215 : PP)
      }
      gy(PP) {
        return HJ.cbNs(this.__wbg_ptr, PP) >>> 0
      }
      vy() {
        return HJ.ILue(this.__wbg_ptr) >>> 0
      }
      jy() {
        const PP = HJ.GEsy(this.__wbg_ptr);
        if (PP[2]) throw jJ(PP[1]);
        return 0 !== PP[0]
      }
      yy() {
        return HJ.kC8z(this.__wbg_ptr) >>> 0
      }
      zy() {
        return HJ.XFNg(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (IP.prototype[Symbol.dispose] = IP.prototype.free);
    class gP {
      __destroy_into_raw() {
        const PP = this.__wbg_ptr;
        return this.__wbg_ptr = 0, dP.unregister(this), PP
      }
      free() {
        const PP = this.__destroy_into_raw();
        HJ.TQoe(PP, 0)
      }
      compute(PP, JP, RP, AP) {
        var fP = SJ(AP) ? 0 : gJ(AP, HJ.DLws, HJ.nwTq),
          sP = ZJ;
        const SP = HJ.lqVH(this.__wbg_ptr, PP, SJ(JP) ? Number.MAX_SAFE_INTEGER : JP | 0, RP, fP, sP);
        if (SP[2]) throw jJ(SP[1]);
        return SP[0] >>> 0
      }
      Vv(PP) {
        const JP = gJ(PP, HJ.DLws, HJ.nwTq),
          RP = ZJ;
        HJ.JOdy(this.__wbg_ptr, JP, RP)
      }
      Sy() {
        return HJ.r0eR(this.__wbg_ptr) >>> 0
      }
      Gy() {
        return HJ.jKHq(this.__wbg_ptr) >>> 0
      }
      py(PP) {
        const JP = HJ.cEEa(this.__wbg_ptr, PP);
        if (JP[2]) throw jJ(JP[1]);
        return JP[0] >>> 0
      }
      constructor(PP, JP, RP, AP, fP, sP) {
        const SP = GJ(PP, HJ.DLws),
          GP = ZJ,
          lP = IJ(JP, HJ.DLws),
          wP = ZJ,
          IP = lJ(RP, HJ.DLws),
          gP = ZJ,
          jP = wJ(AP, HJ.DLws),
          vP = ZJ,
          yP = HJ.DK2l(SP, GP, lP, wP, IP, gP, jP, vP, fP, sP);
        if (yP[2]) throw jJ(yP[1]);
        return this.__wbg_ptr = yP[0], dP.register(this, this.__wbg_ptr, this), this
      }
      vy() {
        return HJ.VyRD(this.__wbg_ptr) >>> 0
      }
      jy() {
        const PP = HJ.T4pg(this.__wbg_ptr);
        if (PP[2]) throw jJ(PP[1]);
        return 0 !== PP[0]
      }
      yy() {
        return HJ.NmGS(this.__wbg_ptr) >>> 0
      }
    }

    function jP() {
      const PP = HJ.tBtT();
      var JP = CP(PP[0], PP[1]).slice();
      return HJ.SjbY(PP[0], 4 * PP[1], 4), JP
    }

    function vP(PP, JP) {
      let RP, AP;
      try {
        const fP = GJ(PP, HJ.DLws),
          sP = ZJ,
          SP = gJ(JP, HJ.DLws, HJ.nwTq),
          GP = ZJ,
          lP = HJ.wbLX(fP, sP, SP, GP);
        return RP = lP[0], AP = lP[1], VP(lP[0], lP[1])
      } finally {
        HJ.SjbY(RP, AP, 1)
      }
    }

    function yP() {
      const PP = HJ.s5W4();
      var JP = CP(PP[0], PP[1]).slice();
      return HJ.SjbY(PP[0], 4 * PP[1], 4), JP
    }

    function zP(PP) {
      return 0 !== HJ.WjTR(PP)
    }

    function pP(PP, JP) {
      const RP = gJ(PP, HJ.DLws, HJ.nwTq),
        AP = ZJ,
        fP = HJ.tubX(RP, AP, JP);
      if (fP[1]) throw jJ(fP[0])
    }

    function xP() {
      HJ.MqZx()
    }

    function LP() {
      return HJ.yBpR() >>> 0
    }

    function HP(PP) {
      return 0 !== HJ.Q9zW(PP)
    }

    function ZP(PP) {
      return 0 !== HJ.C8iv(PP)
    }

    function nP(PP) {
      HJ.qX1K(PP)
    }

    function DP() {
      return HJ.Dprl() >>> 0
    }

    function TP() {
      return HJ.qsdN() >>> 0
    }

    function hP() {
      return 0 !== HJ.kPhG()
    }

    function aP() {
      const PP = HJ.ouTe();
      var JP = CP(PP[0], PP[1]).slice();
      return HJ.SjbY(PP[0], 4 * PP[1], 4), JP
    }

    function YP() {
      const PP = HJ.urEM();
      var JP = CP(PP[0], PP[1]).slice();
      return HJ.SjbY(PP[0], 4 * PP[1], 4), JP
    }

    function iP() {
      const PP = HJ.r4rn();
      var JP = CP(PP[0], PP[1]).slice();
      return HJ.SjbY(PP[0], 4 * PP[1], 4), JP
    }

    function WP() {
      return HJ.yHfl() >>> 0
    }

    function mP() {
      HJ.jstL()
    }

    function OP() {
      let PP, JP;
      try {
        const RP = HJ.KAwE();
        return PP = RP[0], JP = RP[1], VP(RP[0], RP[1])
      } finally {
        HJ.SjbY(PP, JP, 1)
      }
    }

    function rP(PP) {
      HJ.PEeN(KP(PP))
    }

    function XP() {
      return {
        __proto__: null,
        UtTB: {
          __proto__: null,
          YKAm: function(PP, JP) {
            return KP(Error(VP(PP, JP)))
          },
          Pn8N: function(PP, JP) {
            throw new Error(VP(PP, JP))
          },
          YpY9: function(PP) {
            AJ(PP).call()
          },
          gj4D: function(PP, JP) {
            console.error(VP(PP, JP))
          },
          PQKx: function() {
            return performance.now()
          },
          cWi6: function(PP) {
            jJ(PP)
          }
        }
      }
    }
    Symbol.dispose && (gP.prototype[Symbol.dispose] = gP.prototype.free);
    const oP = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((PP => HJ.bOUx(PP, 1))),
      NP = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((PP => HJ.ZhOL(PP, 1))),
      cP = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((PP => HJ.hHb7(PP, 1))),
      FP = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((PP => HJ.JKeH(PP, 1))),
      kP = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((PP => HJ.qc26(PP, 1))),
      qP = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((PP => HJ.D3lp(PP, 1))),
      eP = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((PP => HJ.fBou(PP, 1))),
      dP = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((PP => HJ.TQoe(PP, 1)));

    function KP(PP) {
      sJ === fJ.length && fJ.push(fJ.length + 1);
      const JP = sJ;
      return sJ = fJ[JP], fJ[JP] = PP, JP
    }

    function BP(PP, JP) {
      if (!(PP instanceof JP)) throw new Error(`expected instance of ${JP.name}`)
    }

    function QP(PP, JP) {
      return PP >>>= 0, tP().subarray(PP / 8, PP / 8 + JP)
    }

    function CP(PP, JP) {
      return PP >>>= 0, PJ().subarray(PP / 4, PP / 4 + JP)
    }

    function MP(PP, JP) {
      return PP >>>= 0, RJ().subarray(PP / 1, PP / 1 + JP)
    }
    let UP = null;

    function tP() {
      return null !== UP && 0 !== UP.byteLength || (UP = new Float64Array(HJ.memory.buffer)), UP
    }
    let bP = null;

    function VP(PP, JP) {
      return function(PP, JP) {
        zJ += JP, zJ >= yJ && (vJ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), vJ.decode(), zJ = JP);
        return vJ.decode(RJ().subarray(PP, PP + JP))
      }(PP >>> 0, JP)
    }
    let EP = null;
    let uP = null;

    function PJ() {
      return null !== uP && 0 !== uP.byteLength || (uP = new Uint32Array(HJ.memory.buffer)), uP
    }
    let JJ = null;

    function RJ() {
      return null !== JJ && 0 !== JJ.byteLength || (JJ = new Uint8Array(HJ.memory.buffer)), JJ
    }

    function AJ(PP) {
      return fJ[PP]
    }
    let fJ = new Array(1024).fill(void 0);
    fJ.push(void 0, null, !0, !1);
    let sJ = fJ.length;

    function SJ(PP) {
      return void 0 === PP || null === PP
    }

    function GJ(PP, JP) {
      const RP = JP(2 * PP.length, 2) >>> 0;
      return (null !== EP && 0 !== EP.byteLength || (EP = new Uint16Array(HJ.memory.buffer)), EP).set(PP, RP / 2), ZJ = PP.length, RP
    }

    function lJ(PP, JP) {
      const RP = JP(4 * PP.length, 4) >>> 0;
      return PJ().set(PP, RP / 4), ZJ = PP.length, RP
    }

    function wJ(PP, JP) {
      const RP = JP(1 * PP.length, 1) >>> 0;
      return RJ().set(PP, RP / 1), ZJ = PP.length, RP
    }

    function IJ(PP, JP) {
      const RP = JP(8 * PP.length, 8) >>> 0;
      return tP().set(PP, RP / 8), ZJ = PP.length, RP
    }

    function gJ(PP, JP, RP) {
      if (void 0 === RP) {
        const RP = pJ.encode(PP),
          AP = JP(RP.length, 1) >>> 0;
        return RJ().subarray(AP, AP + RP.length).set(RP), ZJ = RP.length, AP
      }
      let AP = PP.length,
        fP = JP(AP, 1) >>> 0;
      const sP = RJ();
      let SP = 0;
      for (; SP < AP; SP++) {
        const JP = PP.charCodeAt(SP);
        if (JP > 127) break;
        sP[fP + SP] = JP
      }
      if (SP !== AP) {
        0 !== SP && (PP = PP.slice(SP)), fP = RP(fP, AP, AP = SP + 3 * PP.length, 1) >>> 0;
        const JP = RJ().subarray(fP + SP, fP + AP);
        SP += pJ.encodeInto(PP, JP).written, fP = RP(fP, AP, SP, 1) >>> 0
      }
      return ZJ = SP, fP
    }

    function jJ(PP) {
      const JP = AJ(PP);
      return function(PP) {
        PP < 1028 || (fJ[PP] = sJ, sJ = PP)
      }(PP), JP
    }
    let vJ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    vJ.decode();
    const yJ = 2146435072;
    let zJ = 0;
    const pJ = new TextEncoder;
    "encodeInto" in pJ || (pJ.encodeInto = function(PP, JP) {
      const RP = pJ.encode(PP);
      return JP.set(RP), {
        read: PP.length,
        written: RP.length
      }
    });
    let xJ, LJ, HJ, ZJ = 0;

    function nJ(PP, JP) {
      return LJ = PP, HJ = PP.exports, xJ = JP, UP = null, bP = null, EP = null, uP = null, JJ = null, HJ.jXt6(), HJ
    }

    function DJ(PP) {
      if (void 0 !== HJ) return HJ;
      void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
        module: PP
      } = PP) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const JP = XP();
      PP instanceof WebAssembly.Module || (PP = new WebAssembly.Module(PP));
      return nJ(new WebAssembly.Instance(PP, JP), PP)
    }
    async function TJ(PP) {
      if (void 0 !== HJ) return HJ;
      void 0 !== PP && (Object.getPrototypeOf(PP) === Object.prototype ? ({
        module_or_path: PP
      } = PP) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const JP = XP();
      ("string" === typeof PP || "function" === typeof Request && PP instanceof Request || "function" === typeof URL && PP instanceof URL) && (PP = fetch(PP));
      const {
        instance: RP,
        module: AP
      } = await async function(PP, JP) {
        if ("function" === typeof Response && PP instanceof Response) {
          if (!PP.ok) throw new Error(`failed to fetch Wasm: ${PP.status} ${PP.statusText} fetching '${PP.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(PP, JP)
          } catch (RP) {
            if (! function(PP) {
                switch (PP) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(PP.type) || "application/wasm" === PP.headers.get("Content-Type")) throw RP;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", RP)
          }
          const AP = await PP.arrayBuffer();
          return await WebAssembly.instantiate(AP, JP)
        } {
          const RP = await WebAssembly.instantiate(PP, JP);
          return RP instanceof WebAssembly.Instance ? {
            instance: RP,
            module: PP
          } : RP
        }
      }(await PP, JP);
      return nJ(RP, AP)
    }
  },
  39440: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      h: () => GP,
      l: () => lP
    });
    var AP = RP(39442),
      fP = RP(3038),
      sP = RP(39445);
    const SP = {
      name: fP.d,
      url: () => new RP.U(RP(39459)),
      init: AP.default,
      bindings: AP
    };

    function GP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP,
        JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP,
        RP = arguments.length > 2 ? arguments[2] : void 0;
      return (0, sP.l)(PP, JP, RP)
    }

    function lP(PP) {
      return (0, fP.K)((() => PP), AP, SP)
    }
  },
  39435: (PP, JP, RP) => {
    function AP(PP, JP) {
      return new Error(`${PP}: ${JP instanceof Error?`${JP.name}: ${JP.message}`:String(JP)}`, {
        cause: JP
      })
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  39420: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      d: () => wP
    });
    var AP = RP(3042),
      fP = RP(39427),
      sP = RP(8724),
      SP = RP(39435);

    function GP() {
      return new URL(new RP.U(RP(39437)).href, globalThis.location?.href).href
    }
    let lP = null;

    function wP() {
      return lP ??= (async () => (0, fP.c)((() => (0, AP.F)(new URL(GP()), (0, sP.e)("bloxd_wasm_textures", "optional")))))().catch((PP => {
        throw (0, SP.d)((0, AP.H)(PP), PP)
      })), lP
    }
  },
  39405: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      g: () => sP,
      i: () => lP,
      k: () => SP,
      o: () => fP
    });
    const AP = /^alloc_failed (\d+) bytes$/;

    function fP(PP, JP) {
      return sP(PP, JP) ? `trap=alloc_failed ${JP} bytes` : `trap=${PP}`
    }

    function sP(PP, JP) {
      return "unreachable" === PP && JP > 0
    }

    function SP(PP, JP, RP) {
      const AP = function(PP) {
        return PP instanceof WebAssembly.RuntimeError ? /unreachable/i.test(PP.message) ? "unreachable" : /out of bounds/i.test(PP.message) ? "out_of_bounds" : "runtime_error" : (PP instanceof RangeError || PP instanceof Error && "InternalError" === PP.name) && /call stack|recursion/i.test(PP.message) ? "stack_overflow" : "js_error"
      }(PP);
      if ("unreachable" !== AP) return {
        kind: AP,
        panic: null,
        refusedBytes: 0
      };
      const fP = JP(),
        sP = RP();
      return {
        kind: AP,
        panic: sP > 0 ? null : fP,
        refusedBytes: sP
      }
    }
    const GP = 300;

    function lP(PP) {
      return PP.replace(/\s*\n\s*/g, " / ").slice(0, GP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);