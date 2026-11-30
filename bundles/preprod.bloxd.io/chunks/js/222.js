export const id = 222;
export const ids = [221, 222];
export const modules = {
  35644: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CAPPED_COUNTS_VISIT_CAP: () => PC,
      reportCappedWasmFailure: () => LC,
      reportUncappedWasmFailure: () => KC,
      reportWasmCrash: () => aC,
      reportWasmFailure: () => AC
    });
    var oC = lC(2033);

    function aC(CC) {
      (0, oC.reportClientError)("wasm_load", CC.message, CC.code)
    }
    const PC = oC.MAX_ERRORS_PER_VISIT - 4;

    function AC(CC, DC, lC, aC) {
      (0, oC.reportClientError)(CC, DC, lC, !1, oC.MAX_ERRORS_PER_VISIT, {
        context: aC
      })
    }

    function KC(CC, DC, lC, aC) {
      (0, oC.reportClientError)(CC, DC, lC, !1, 1 / 0, {
        context: aC
      })
    }

    function LC(CC, DC, lC, aC) {
      (0, oC.reportClientError)(CC, DC, lC, !1, PC, {
        context: aC
      })
    }
  },
  37975: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => wC,
      f: () => SC,
      j: () => BC,
      k: () => uC
    });
    var oC = lC(37992),
      aC = lC(2567),
      PC = lC(38010),
      AC = lC(2571),
      KC = lC(35644),
      LC = lC(2055),
      vC = lC(4194),
      bC = lC(4682),
      cC = lC(4676),
      hC = lC(37977),
      kC = lC(2033),
      QC = lC(37981),
      rC = lC(37988),
      yC = lC(2558);
    let iC = !1;
    const XC = 40;
    var RC = lC(346),
      EC = lC(5096);
    const xC = "bloxdWasmFailureReported";

    function nC() {
      return "undefined" === typeof WebAssembly
    }

    function wC() {
      return (0, oC.g)()
    }

    function uC() {
      if (nC()) return "this browser has no WebAssembly";
      const CC = (0, aC.r)();
      return "compile" === CC || "instantiate" === CC ? `the core wasm didn't load here (${(0,aC.j)()})` : null
    }
    async function jC(CC) {
      return await (0, RC.o)(), await (0, PC.f)(PC.e, void 0, CC)
    }

    function SC() {
      nC() || (0, EC.g)((() => {
        jC()
      }))
    }

    function BC() {
      if (nC()) return async () => ((0, vC.k)("unsupported", 0), sC("unsupported", "This browser has no WebAssembly"), !1);
      const CC = {
        reloadFailedDownload: !0
      };
      return jC(CC), async () => {
        var DC;
        const lC = performance.now();
        await jC(CC);
        const oC = (performance.now() - lC) / 1e3;
        if ((0, aC.U)()) return (0, vC.k)("ready", oC), iC || (iC = !0, (0, aC.Z)((() => {
          if ("call" !== (0, aC.r)()) return;
          const CC = (0, aC.p)(),
            DC = (0, hC.k)(CC, aC.G, aC.lb),
            lC = (0, aC.v)().buffer.byteLength,
            oC = (0, hC.e)(DC.kind, DC.refusedBytes),
            PC = oC ? "alloc_failed" : DC.kind,
            AC = (0, QC.i)(lC),
            KC = oC ? `_r${Math.floor(Math.log2(DC.refusedBytes))}` : "",
            LC = (0, yC.b)();
          null === LC && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const vC = new Error((0, rC.d)(CC, lC, DC));
          if (CC instanceof Error && void 0 !== CC.stack) {
            const DC = CC.stack.split("\n"),
              lC = DC.length > XC ? [...DC.slice(0, XC / 2), ...DC.slice(-XC / 2)] : DC;
            vC.stack = lC.join("\n")
          }(0, kC.reportClientError)("wasm_load", vC, `wasm_call_${PC}_${null!==LC&&void 0!==LC?LC:"unnamed"}_m${AC}${KC}`)
        }))), (0, AC.Y)(PC.e.url()) && (0, LC.e)((() => {
          (0, KC.reportCappedWasmFailure)("wasm_load", bC.b.message, bC.b.code)
        })), !0;
        const RC = cC.d[null !== (DC = (0, aC.r)()) && void 0 !== DC ? DC : "call"];
        return (0, vC.k)(RC, oC), sC(RC, (0, aC.j)()), !1
      }
    }

    function sC(CC, DC) {
      (0, cC.f)(xC, `Bloxd wasm ${CC}, so the game can't start: ${DC}`, DC, CC)
    }
  },
  37988: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      f: () => vC,
      j: () => AC,
      l: () => cC
    });
    var oC = lC(37977),
      aC = lC(9);
    const PC = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function AC(CC) {
      if (CC instanceof WebAssembly.RuntimeError) return !0;
      const DC = CC instanceof Error ? CC.stack : void 0;
      return "string" === typeof DC && PC.test(DC)
    }

    function KC(CC, DC, lC) {
      var aC;
      const AC = CC instanceof Error ? CC.name : "thrown",
        KC = (CC instanceof Error && null !== (aC = CC.stack) && void 0 !== aC ? aC : "").split("\n").filter((CC => PC.test(CC))).slice(0, 8).map((CC => CC.trim())),
        LC = null === DC ? "wasm memory unknown" : `wasm memory ${Math.round(DC/2**20)} MB`,
        vC = null === lC.panic ? "" : `, panic: ${(0,oC.h)(lC.panic)}`,
        bC = `${AC}: ${CC instanceof Error?CC.message:String(CC)}`;
      return `${(0,oC.l)(lC.kind,lC.refusedBytes)} ${bC} (${LC})${vC}${KC.length>0?` | ${KC.join(" < ")}`:""}`
    }
    const LC = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function vC(CC) {
      var DC;
      let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(CC instanceof Error) || !LC.test(CC.message)) return {};
      if (!("detached" in lC)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, aC.U)(null === (DC = (0, aC.O)(lC, "detached")) || void 0 === DC ? void 0 : DC.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const bC = 500;

    function cC(CC) {
      let DC = "[object Object]";
      try {
        DC = String(CC)
      } catch {}
      if ("[object Object]" !== DC) return DC;
      try {
        var lC, oC;
        return null !== (lC = null === (oC = JSON.stringify(CC)) || void 0 === oC ? void 0 : oC.slice(0, bC)) && void 0 !== lC ? lC : DC
      } catch {
        return DC
      }
    }
  },
  38021: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bloxd_wasm_bg.261e76e0d0e05e285715.wasm"
  },
  38006: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bloxd_wasm_textures_bg.c4bc19e13ebd3b200257.wasm"
  },
  38014: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      AC: () => oC,
      EnvelopeKind: () => aC,
      LC: () => PC,
      PhysicsEngine: () => AC,
      EC: () => KC,
      FD: () => LC,
      HD: () => vC,
      ll: () => bC,
      Do: () => cC,
      Lo: () => hC,
      Za: () => kC,
      VP: () => QC,
      fA: () => rC,
      SL: () => yC,
      default: () => wD,
      initSync: () => nD,
      ac: () => iC,
      cc: () => XC,
      Uc: () => RC,
      Tc: () => EC,
      dc: () => xC,
      Mc: () => nC,
      Ic: () => wC,
      ec: () => uC,
      qc: () => jC,
      tc: () => SC,
      Fc: () => BC,
      Jc: () => sC,
      Oc: () => ZC,
      Vc: () => UC,
      Hc: () => TC
    });
    class oC {
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, MC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        RD.hArL(CC, 0)
      }
      Wc() {
        const CC = RD.esB8(this.__wbg_ptr);
        if (CC[2]) throw hD(CC[1]);
        return CC[0] >>> 0
      }
      mc() {
        return RD.b2g4(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const CC = RD.RTkB();
        return this.__wbg_ptr = CC, MC.register(this, this.__wbg_ptr, this), this
      }
      fc() {
        return RD.xExk(this.__wbg_ptr) >>> 0
      }
      Gc(CC) {
        const DC = RD.QzUD(this.__wbg_ptr, CC);
        if (DC[2]) throw hD(DC[1]);
        return DC[0] >>> 0
      }
      gc(CC) {
        const DC = RD.Wz9Z(this.__wbg_ptr, CC);
        if (DC[2]) throw hD(DC[1]);
        return DC[0] >>> 0
      }
    }
    Symbol.dispose && (oC.prototype[Symbol.dispose] = oC.prototype.free);
    const aC = Object.freeze({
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
    class PC {
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, IC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        RD.UNp0(CC, 0)
      }
      Nc(CC, DC) {
        const lC = RD.rL3S(this.__wbg_ptr, CC, DC);
        if (lC[2]) throw hD(lC[1]);
        return lC[0] >>> 0
      }
      Ch(CC) {
        const DC = RD.BXzh(this.__wbg_ptr, CC);
        if (DC[2]) throw hD(DC[1]);
        return DC[0] >>> 0
      }
      Dh() {
        RD.VkgL(this.__wbg_ptr)
      }
      static oh() {
        return RD.nY4b() >>> 0
      }
      ah() {
        return RD.zapv(this.__wbg_ptr) >>> 0
      }
      Ph() {
        const CC = RD.Ixy1(this.__wbg_ptr);
        return 0 === CC[0] ? void 0 : CC[1]
      }
      Ah() {
        return RD.OsIc(this.__wbg_ptr) >>> 0
      }
      Kh() {
        return RD.Qth6(this.__wbg_ptr) >>> 0
      }
      static Yc() {
        return RD.EcRa() >>> 0
      }
      constructor() {
        const CC = RD.H7dK();
        return this.__wbg_ptr = CC, IC.register(this, this.__wbg_ptr, this), this
      }
      Lh() {
        return RD.AMrY(this.__wbg_ptr) >>> 0
      }
      bh() {
        return RD.hPBW(this.__wbg_ptr) >>> 0
      }
      hh() {
        return RD.KlwA(this.__wbg_ptr) >>> 0
      }
      zc(CC) {
        return RD.XwIQ(this.__wbg_ptr, CC) >>> 0
      }
      reserve(CC, DC) {
        const lC = RD.p4AH(this.__wbg_ptr, CC, DC);
        if (lC[1]) throw hD(lC[0])
      }
      rh(CC, DC) {
        const lC = LD(CC, RD.S42K),
          oC = ED;
        RD.Efrn(this.__wbg_ptr, lC, oC, DC)
      }
      text() {
        let CC, DC;
        try {
          const lC = RD.j7JA(this.__wbg_ptr);
          return CC = lC[0], DC = lC[1], YC(lC[0], lC[1])
        } finally {
          RD.atmY(CC, DC, 1)
        }
      }
    }
    Symbol.dispose && (PC.prototype[Symbol.dispose] = PC.prototype.free);
    class AC {
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, eC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        RD.QQWS(CC, 0)
      }
      ih(CC, DC) {
        HC(DC, oC);
        const lC = RD.v8GC(this.__wbg_ptr, CC, DC.__wbg_ptr);
        if (lC[2]) throw hD(lC[1]);
        return lC[0] >>> 0
      }
      Xh() {
        const CC = RD.WefF(this.__wbg_ptr);
        if (CC[1]) throw hD(CC[0])
      }
      nh(CC, DC, lC, oC, aC, PC, AC, LC, vC, bC, cC) {
        HC(CC, KC);
        const hC = RD.QbMI(this.__wbg_ptr, CC.__wbg_ptr, DC, lC, oC, aC, PC, AC, LC, vC, bC, cC);
        if (hC[2]) throw hD(hC[1]);
        return hC[0]
      }
      uh() {
        const CC = RD.XfQc(this.__wbg_ptr);
        var DC = WC(CC[0], CC[1]).slice();
        return RD.atmY(CC[0], 8 * CC[1], 8), DC
      }
      jh() {
        return RD.ERjz(this.__wbg_ptr) >>> 0
      }
      Sh() {
        return RD.F4O3(this.__wbg_ptr) >>> 0
      }
      Bh() {
        return RD.E9rh(this.__wbg_ptr) >>> 0
      }
      constructor(CC, DC, lC, oC, aC, PC, AC, KC) {
        const LC = RD.ySIk(CC, DC, lC, oC, aC, PC, AC, KC);
        if (LC[2]) throw hD(LC[1]);
        return this.__wbg_ptr = LC[0], eC.register(this, this.__wbg_ptr, this), this
      }
      Uh(CC) {
        HC(CC, oC);
        const DC = RD.Nurk(this.__wbg_ptr, CC.__wbg_ptr);
        if (DC[2]) throw hD(DC[1]);
        return DC[0] >>> 0
      }
      Th(CC) {
        const DC = RD.an1W(this.__wbg_ptr, CC);
        if (DC[1]) throw hD(DC[0])
      }
      dh() {
        return RD.Fcvd(this.__wbg_ptr) >>> 0
      }
      resume(CC, DC) {
        HC(CC, KC), HC(DC, oC);
        const lC = RD.vIg8(this.__wbg_ptr, CC.__wbg_ptr, DC.__wbg_ptr);
        if (lC[2]) throw hD(lC[1]);
        return lC[0] >>> 0
      }
      Fh(CC) {
        const DC = RD.GTWH(this.__wbg_ptr, CC);
        if (DC[1]) throw hD(DC[0])
      }
      Vh(CC, DC) {
        HC(DC, oC);
        const lC = RD.ybuf(this.__wbg_ptr, CC, DC.__wbg_ptr);
        if (lC[1]) throw hD(lC[0])
      }
      mh(CC) {
        const DC = bD(CC, RD.S42K),
          lC = ED,
          oC = RD.fbWa(this.__wbg_ptr, DC, lC);
        if (oC[1]) throw hD(oC[0])
      }
      Eh(CC, DC, lC, oC, aC, PC) {
        const AC = RD.afDH(this.__wbg_ptr, CC, DC, lC, oC, aC, PC);
        if (AC[1]) throw hD(AC[0])
      }
      xh(CC, DC, lC, oC) {
        const aC = LD(CC, RD.S42K),
          PC = ED,
          AC = bD(DC, RD.S42K),
          KC = ED,
          LC = bD(lC, RD.S42K),
          vC = ED,
          bC = bD(oC, RD.S42K),
          cC = ED,
          hC = RD.nWv5(this.__wbg_ptr, aC, PC, AC, KC, LC, vC, bC, cC);
        if (hC[1]) throw hD(hC[0])
      }
      Gh(CC, DC) {
        HC(DC, oC);
        const lC = RD.KGYa(this.__wbg_ptr, CC, DC.__wbg_ptr);
        if (lC[1]) throw hD(lC[0])
      }
      Zh(CC, DC, lC) {
        const oC = RD.SuqE(this.__wbg_ptr, CC, DC, lC);
        if (oC[1]) throw hD(oC[0])
      }
      zh(CC, DC, lC, oC, aC, PC, AC, LC, vC, bC) {
        HC(CC, KC);
        return RD.XUMi(this.__wbg_ptr, CC.__wbg_ptr, DC, lC, oC, aC, PC, AC, LC, vC, bC)
      }
    }
    Symbol.dispose && (AC.prototype[Symbol.dispose] = AC.prototype.free);
    class KC {
      static __wrap(CC) {
        const DC = Object.create(KC.prototype);
        return DC.__wbg_ptr = CC, qC.register(DC, DC.__wbg_ptr, DC), DC
      }
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, qC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        RD.xeRp(CC, 0)
      }
      Nh(CC) {
        const DC = RD.Y3ir(this.__wbg_ptr, CC);
        if (DC[2]) throw hD(DC[1]);
        return DC[0] >>> 0
      }
      ph(CC, DC, lC) {
        return RD.qSgm(this.__wbg_ptr, CC, DC, lC)
      }
      Ck(CC, DC, lC) {
        return RD.rnQ3(this.__wbg_ptr, CC, DC, lC) >>> 0
      }
      Dk(CC, DC, lC, oC) {
        return 0 !== RD.ENlx(this.__wbg_ptr, CC, DC, lC, oC)
      }
      lk() {
        RD.SIca(this.__wbg_ptr)
      }
      ak(CC) {
        const DC = RD.c1lv(this.__wbg_ptr, CC);
        if (DC[3]) throw hD(DC[2]);
        var lC = fC(DC[0], DC[1]).slice();
        return RD.atmY(DC[0], 1 * DC[1], 1), lC
      }
      evict(CC, DC) {
        return RD.BMMS(this.__wbg_ptr, CC, DC) >>> 0
      }
      Pk() {
        RD.STnI(this.__wbg_ptr)
      }
      Ak(CC, DC, lC) {
        RD.mbUQ(this.__wbg_ptr, CC, DC, lC)
      }
      Kk(CC) {
        const DC = RD.rccZ(this.__wbg_ptr, CC);
        if (DC[1]) throw hD(DC[0])
      }
      Lk() {
        return RD.JFE7(this.__wbg_ptr) >>> 0
      }
      vk() {
        return RD.vf48(this.__wbg_ptr) >>> 0
      }
      bk(CC, DC, lC) {
        RD.ddu9(this.__wbg_ptr, CC, DC, lC)
      }
      hk(CC, DC, lC) {
        RD.wksF(this.__wbg_ptr, CC, DC, lC)
      }
      kk() {
        return RD.l88F(this.__wbg_ptr) >>> 0
      }
      Qk() {
        return RD.epYm(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const CC = RD.Y2Xg();
        return this.__wbg_ptr = CC, qC.register(this, this.__wbg_ptr, this), this
      }
      static rk() {
        const CC = RD.yojP();
        return KC.__wrap(CC)
      }
      yk() {
        return RD.tpRy(this.__wbg_ptr) >>> 0
      }
      ik() {
        return RD.VrnB(this.__wbg_ptr) >>> 0
      }
      Xk(CC, DC, lC, oC) {
        const aC = RD.Birq(this.__wbg_ptr, CC, DC, lC, oC);
        if (aC[1]) throw hD(aC[0])
      }
      Rk() {
        return RD.oJl6(this.__wbg_ptr) >>> 0
      }
      Ek() {
        return RD.l8Qd(this.__wbg_ptr) >>> 0
      }
      xk(CC, DC, lC, oC) {
        RD.InR9(this.__wbg_ptr, CC, DC, lC, oC)
      }
      nk(CC) {
        RD.EuFe(this.__wbg_ptr, CC)
      }
      uk(CC, DC, lC, oC, aC) {
        const PC = vD(DC, RD.S42K),
          AC = ED,
          KC = LD(lC, RD.S42K),
          LC = ED,
          vC = bD(oC, RD.S42K),
          bC = ED,
          cC = RD.otae(this.__wbg_ptr, CC, PC, AC, KC, LC, vC, bC, aC);
        if (cC[1]) throw hD(cC[0])
      }
      wk(CC, DC, lC, oC) {
        const aC = vD(CC, RD.S42K),
          PC = ED,
          AC = LD(DC, RD.S42K),
          KC = ED,
          LC = bD(lC, RD.S42K),
          vC = ED,
          bC = vD(oC, RD.S42K),
          cC = ED,
          hC = RD.HPZo(this.__wbg_ptr, aC, PC, AC, KC, LC, vC, bC, cC);
        if (hC[1]) throw hD(hC[0])
      }
      Zk(CC) {
        const DC = vD(CC, RD.S42K),
          lC = ED,
          oC = RD.GiM7(this.__wbg_ptr, DC, lC);
        if (oC[1]) throw hD(oC[0])
      }
      Uk() {
        return RD.hS8J(this.__wbg_ptr) >>> 0
      }
      Tk(CC) {
        const DC = RD.OKcg(this.__wbg_ptr, CC);
        if (DC[2]) throw hD(DC[1]);
        return DC[0] >>> 0
      }
      steer() {
        return RD.Gu2b(this.__wbg_ptr) >>> 0
      }
      Mk() {
        const CC = RD.qpup(this.__wbg_ptr);
        var DC = WC(CC[0], CC[1]).slice();
        return RD.atmY(CC[0], 8 * CC[1], 8), DC
      }
      Ik() {
        return RD.R7pG(this.__wbg_ptr) >>> 0
      }
      Ih() {
        const CC = RD.vWfe(this.__wbg_ptr);
        var DC, lC, oC = (DC = CC[0], lC = CC[1], DC >>>= 0, (null !== zC && 0 !== zC.byteLength || (zC = new Int32Array(RD.memory.buffer)), zC).subarray(DC / 4, DC / 4 + lC)).slice();
        return RD.atmY(CC[0], 4 * CC[1], 4), oC
      }
    }
    Symbol.dispose && (KC.prototype[Symbol.dispose] = KC.prototype.free);
    class LC {
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, tC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        RD.YwNi(CC, 0)
      }
      rc(CC) {
        const DC = LD(CC, RD.S42K),
          lC = ED,
          oC = RD.qCl7(this.__wbg_ptr, DC, lC);
        if (oC[1]) throw hD(oC[0])
      }
      qk() {
        return RD.wbb8(this.__wbg_ptr) >>> 0
      }
      tk() {
        return RD.vN2E(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const CC = RD.TrdJ();
        return this.__wbg_ptr = CC, tC.register(this, this.__wbg_ptr, this), this
      }
      run(CC, DC) {
        HC(CC, KC);
        const lC = RD.MMYg(this.__wbg_ptr, CC.__wbg_ptr, DC);
        if (lC[2]) throw hD(lC[1]);
        return lC[0] >>> 0
      }
      Fk(CC) {
        const DC = LD(CC, RD.S42K),
          lC = ED;
        RD.nxOl(this.__wbg_ptr, DC, lC)
      }
      Jk(CC) {
        const DC = LD(CC, RD.S42K),
          lC = ED;
        RD.WgbL(this.__wbg_ptr, DC, lC)
      }
    }
    Symbol.dispose && (LC.prototype[Symbol.dispose] = LC.prototype.free);
    class vC {
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, FC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        RD.GH9M(CC, 0)
      }
      Vk(CC, DC) {
        const lC = vD(CC, RD.S42K),
          oC = ED;
        return RD.awxQ(this.__wbg_ptr, lC, oC, DC) >>> 0
      }
      Hk(CC, DC, lC) {
        HC(CC, KC);
        const oC = vD(lC, RD.S42K),
          aC = ED,
          PC = RD.kqol(this.__wbg_ptr, CC.__wbg_ptr, DC, oC, aC);
        if (PC[2]) throw hD(PC[1]);
        return PC[0] >>> 0
      }
      Ok(CC) {
        return RD.k62B(this.__wbg_ptr, CC) >>> 0
      }
      constructor() {
        const CC = RD.sUEv();
        return this.__wbg_ptr = CC, FC.register(this, this.__wbg_ptr, this), this
      }
      scan(CC, DC) {
        HC(CC, KC);
        const lC = RD.NDob(this.__wbg_ptr, CC.__wbg_ptr, DC);
        if (lC[2]) throw hD(lC[1]);
        return lC[0] >>> 0
      }
      fk(CC) {
        const DC = vD(CC, RD.S42K),
          lC = ED;
        RD.fF12(this.__wbg_ptr, DC, lC)
      }
      mk() {
        return RD.Xq2e(this.__wbg_ptr) >>> 0
      }
      Wk() {
        return RD.u7n2(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (vC.prototype[Symbol.dispose] = vC.prototype.free);
    class bC {
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, JC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        RD.Fkkd(CC, 0)
      }
      gk(CC) {
        const DC = RD.qnzs(this.__wbg_ptr, CC);
        if (DC[2]) throw hD(DC[1]);
        return DC[0] >>> 0
      }
      compute(CC, DC, lC, oC) {
        var aC = AD(oC) ? 0 : cD(oC, RD.S42K, RD.W0eV),
          PC = ED;
        const AC = RD.yNwH(this.__wbg_ptr, CC, AD(DC) ? Number.MAX_SAFE_INTEGER : DC | 0, lC, aC, PC);
        if (AC[2]) throw hD(AC[1]);
        return AC[0] >>> 0
      }
      Yk(CC) {
        const DC = cD(CC, RD.S42K, RD.W0eV),
          lC = ED;
        RD.i2Dv(this.__wbg_ptr, DC, lC)
      }
      Nk() {
        return RD.SmiN(this.__wbg_ptr)
      }
      CQ(CC) {
        return RD.qsbi(this.__wbg_ptr, CC) >>> 0
      }
      DQ() {
        return RD.IZe2(this.__wbg_ptr) >>> 0
      }
      lQ() {
        return RD.J4q8(this.__wbg_ptr) >>> 0
      }
      oQ(CC, DC) {
        const lC = RD.NM4C(this.__wbg_ptr, CC, DC);
        if (lC[1]) throw hD(lC[0])
      }
      aQ() {
        return RD.tinj(this.__wbg_ptr) >>> 0
      }
      PQ() {
        return RD.AzZi(this.__wbg_ptr) >>> 0
      }
      AQ() {
        return RD.Fcsr(this.__wbg_ptr) >>> 0
      }
      zk(CC, DC, lC) {
        const oC = LD(CC, RD.S42K),
          aC = ED,
          PC = LD(DC, RD.S42K),
          AC = ED,
          KC = RD.GXpM(this.__wbg_ptr, oC, aC, PC, AC, lC);
        if (KC[1]) throw hD(KC[0])
      }
      LQ() {
        return RD.IWJE(this.__wbg_ptr) >>> 0
      }
      mesh(CC, DC, lC, oC, aC) {
        const PC = RD.ZVg0(this.__wbg_ptr, CC, DC, lC, oC, aC);
        if (PC[2]) throw hD(PC[1]);
        return PC[0] >>> 0
      }
      constructor(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC, EC) {
        const xC = KD(CC, RD.S42K),
          nC = ED,
          wC = bD(DC, RD.S42K),
          uC = ED,
          jC = LD(lC, RD.S42K),
          SC = ED,
          BC = vD(oC, RD.S42K),
          sC = ED,
          ZC = vD(aC, RD.S42K),
          UC = ED,
          TC = LD(PC, RD.S42K),
          dC = ED,
          MC = LD(AC, RD.S42K),
          IC = ED,
          eC = bD(KC, RD.S42K),
          qC = ED,
          tC = bD(LC, RD.S42K),
          FC = ED,
          OC = vD(vC, RD.S42K),
          VC = ED;
        var HC = AD(bC) ? 0 : KD(bC, RD.S42K),
          WC = ED;
        const mC = LD(cC, RD.S42K),
          fC = ED,
          GC = vD(hC, RD.S42K),
          gC = ED;
        var zC = AD(kC) ? 0 : vD(kC, RD.S42K),
          YC = ED,
          NC = AD(QC) ? 0 : vD(QC, RD.S42K),
          pC = ED;
        const CD = bD(rC, RD.S42K),
          DD = ED,
          lD = RD.HsHm(xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC, dC, MC, IC, eC, qC, tC, FC, OC, VC, HC, WC, mC, fC, GC, gC, zC, YC, NC, pC, CD, DD, yC, iC, XC, RC, EC);
        if (lD[2]) throw hD(lD[1]);
        return this.__wbg_ptr = lD[0], JC.register(this, this.__wbg_ptr, this), this
      }
      KQ(CC, DC) {
        const lC = LD(CC, RD.S42K),
          oC = ED,
          aC = RD.acLB(this.__wbg_ptr, lC, oC, DC);
        if (aC[3]) throw hD(aC[2]);
        var PC = fC(aC[0], aC[1]).slice();
        return RD.atmY(aC[0], 1 * aC[1], 1), PC
      }
      vQ(CC) {
        RD.BpK3(this.__wbg_ptr, AD(CC) ? 16777215 : CC)
      }
      bQ(CC) {
        return RD.N77h(this.__wbg_ptr, CC) >>> 0
      }
      hQ() {
        return RD.uX0q(this.__wbg_ptr) >>> 0
      }
      cQ() {
        const CC = RD.DTqM(this.__wbg_ptr);
        if (CC[2]) throw hD(CC[1]);
        return 0 !== CC[0]
      }
      kQ() {
        return RD.fFGx(this.__wbg_ptr) >>> 0
      }
      QQ() {
        return RD.Ldfv(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (bC.prototype[Symbol.dispose] = bC.prototype.free);
    class cC {
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, OC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        RD.oIXr(CC, 0)
      }
      compute(CC, DC, lC, oC) {
        var aC = AD(oC) ? 0 : cD(oC, RD.S42K, RD.W0eV),
          PC = ED;
        const AC = RD.QuX8(this.__wbg_ptr, CC, AD(DC) ? Number.MAX_SAFE_INTEGER : DC | 0, lC, aC, PC);
        if (AC[2]) throw hD(AC[1]);
        return AC[0] >>> 0
      }
      Yk(CC) {
        const DC = cD(CC, RD.S42K, RD.W0eV),
          lC = ED;
        RD.CPRa(this.__wbg_ptr, DC, lC)
      }
      PQ() {
        return RD.vv7x(this.__wbg_ptr) >>> 0
      }
      AQ() {
        return RD.Ttu1(this.__wbg_ptr) >>> 0
      }
      rQ(CC) {
        const DC = RD.iGbX(this.__wbg_ptr, CC);
        if (DC[2]) throw hD(DC[1]);
        return DC[0] >>> 0
      }
      constructor(CC, DC, lC, oC, aC, PC) {
        const AC = KD(CC, RD.S42K),
          KC = ED,
          LC = bD(DC, RD.S42K),
          vC = ED,
          bC = LD(lC, RD.S42K),
          cC = ED,
          hC = vD(oC, RD.S42K),
          kC = ED,
          QC = RD.SeDD(AC, KC, LC, vC, bC, cC, hC, kC, aC, PC);
        if (QC[2]) throw hD(QC[1]);
        return this.__wbg_ptr = QC[0], OC.register(this, this.__wbg_ptr, this), this
      }
      hQ() {
        return RD.K47X(this.__wbg_ptr) >>> 0
      }
      cQ() {
        const CC = RD.O4OJ(this.__wbg_ptr);
        if (CC[2]) throw hD(CC[1]);
        return 0 !== CC[0]
      }
      kQ() {
        return RD.IStT(this.__wbg_ptr) >>> 0
      }
    }

    function hC() {
      const CC = RD.pWNS();
      var DC = mC(CC[0], CC[1]).slice();
      return RD.atmY(CC[0], 4 * CC[1], 4), DC
    }

    function kC(CC, DC) {
      let lC, oC;
      try {
        const aC = KD(CC, RD.S42K),
          PC = ED,
          AC = cD(DC, RD.S42K, RD.W0eV),
          KC = ED,
          LC = RD.CSXZ(aC, PC, AC, KC);
        return lC = LC[0], oC = LC[1], YC(LC[0], LC[1])
      } finally {
        RD.atmY(lC, oC, 1)
      }
    }

    function QC() {
      const CC = RD.QR9x();
      var DC = mC(CC[0], CC[1]).slice();
      return RD.atmY(CC[0], 4 * CC[1], 4), DC
    }

    function rC(CC) {
      return 0 !== RD.mcKM(CC)
    }

    function yC(CC, DC) {
      const lC = cD(CC, RD.S42K, RD.W0eV),
        oC = ED,
        aC = RD.eAb4(lC, oC, DC);
      if (aC[1]) throw hD(aC[0])
    }

    function iC() {
      RD.Kvua()
    }

    function XC() {
      return RD.FBC8() >>> 0
    }

    function RC(CC) {
      return 0 !== RD.kXPO(CC)
    }

    function EC(CC) {
      return 0 !== RD.vvIy(CC)
    }

    function xC(CC) {
      RD.glTe(CC)
    }

    function nC() {
      return RD.FGCZ() >>> 0
    }

    function wC() {
      return RD.CG5b() >>> 0
    }

    function uC() {
      return 0 !== RD.YHyo()
    }

    function jC() {
      const CC = RD.perN();
      var DC = mC(CC[0], CC[1]).slice();
      return RD.atmY(CC[0], 4 * CC[1], 4), DC
    }

    function SC() {
      const CC = RD.jlhf();
      var DC = mC(CC[0], CC[1]).slice();
      return RD.atmY(CC[0], 4 * CC[1], 4), DC
    }

    function BC() {
      const CC = RD.Oe7M();
      var DC = mC(CC[0], CC[1]).slice();
      return RD.atmY(CC[0], 4 * CC[1], 4), DC
    }

    function sC() {
      return RD.ehVM() >>> 0
    }

    function ZC() {
      RD.T4pb()
    }

    function UC() {
      let CC, DC;
      try {
        const lC = RD.YwbV();
        return CC = lC[0], DC = lC[1], YC(lC[0], lC[1])
      } finally {
        RD.atmY(CC, DC, 1)
      }
    }

    function TC(CC) {
      RD.i0k8(VC(CC))
    }

    function dC() {
      return {
        __proto__: null,
        DCWH: {
          __proto__: null,
          bugY: function(CC, DC) {
            return VC(Error(YC(CC, DC)))
          },
          cBcU: function(CC, DC) {
            throw new Error(YC(CC, DC))
          },
          F3c4: function(CC) {
            oD(CC).call()
          },
          lmU0: function(CC, DC) {
            console.error(YC(CC, DC))
          },
          YBxy: function() {
            return performance.now()
          },
          vyXW: function(CC) {
            hD(CC)
          }
        }
      }
    }
    Symbol.dispose && (cC.prototype[Symbol.dispose] = cC.prototype.free);
    const MC = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((CC => RD.hArL(CC, 1))),
      IC = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((CC => RD.UNp0(CC, 1))),
      eC = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((CC => RD.QQWS(CC, 1))),
      qC = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((CC => RD.xeRp(CC, 1))),
      tC = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((CC => RD.YwNi(CC, 1))),
      FC = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((CC => RD.GH9M(CC, 1))),
      JC = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((CC => RD.Fkkd(CC, 1))),
      OC = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((CC => RD.oIXr(CC, 1)));

    function VC(CC) {
      PD === aD.length && aD.push(aD.length + 1);
      const DC = PD;
      return PD = aD[DC], aD[DC] = CC, DC
    }

    function HC(CC, DC) {
      if (!(CC instanceof DC)) throw new Error(`expected instance of ${DC.name}`)
    }

    function WC(CC, DC) {
      return CC >>>= 0, gC().subarray(CC / 8, CC / 8 + DC)
    }

    function mC(CC, DC) {
      return CC >>>= 0, CD().subarray(CC / 4, CC / 4 + DC)
    }

    function fC(CC, DC) {
      return CC >>>= 0, lD().subarray(CC / 1, CC / 1 + DC)
    }
    let GC = null;

    function gC() {
      return null !== GC && 0 !== GC.byteLength || (GC = new Float64Array(RD.memory.buffer)), GC
    }
    let zC = null;

    function YC(CC, DC) {
      return function(CC, DC) {
        rD += DC, rD >= QD && (kD = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), kD.decode(), rD = DC);
        return kD.decode(lD().subarray(CC, CC + DC))
      }(CC >>> 0, DC)
    }
    let NC = null;
    let pC = null;

    function CD() {
      return null !== pC && 0 !== pC.byteLength || (pC = new Uint32Array(RD.memory.buffer)), pC
    }
    let DD = null;

    function lD() {
      return null !== DD && 0 !== DD.byteLength || (DD = new Uint8Array(RD.memory.buffer)), DD
    }

    function oD(CC) {
      return aD[CC]
    }
    let aD = new Array(1024).fill(void 0);
    aD.push(void 0, null, !0, !1);
    let PD = aD.length;

    function AD(CC) {
      return void 0 === CC || null === CC
    }

    function KD(CC, DC) {
      const lC = DC(2 * CC.length, 2) >>> 0;
      return (null !== NC && 0 !== NC.byteLength || (NC = new Uint16Array(RD.memory.buffer)), NC).set(CC, lC / 2), ED = CC.length, lC
    }

    function LD(CC, DC) {
      const lC = DC(4 * CC.length, 4) >>> 0;
      return CD().set(CC, lC / 4), ED = CC.length, lC
    }

    function vD(CC, DC) {
      const lC = DC(1 * CC.length, 1) >>> 0;
      return lD().set(CC, lC / 1), ED = CC.length, lC
    }

    function bD(CC, DC) {
      const lC = DC(8 * CC.length, 8) >>> 0;
      return gC().set(CC, lC / 8), ED = CC.length, lC
    }

    function cD(CC, DC, lC) {
      if (void 0 === lC) {
        const lC = yD.encode(CC),
          oC = DC(lC.length, 1) >>> 0;
        return lD().subarray(oC, oC + lC.length).set(lC), ED = lC.length, oC
      }
      let oC = CC.length,
        aC = DC(oC, 1) >>> 0;
      const PC = lD();
      let AC = 0;
      for (; AC < oC; AC++) {
        const DC = CC.charCodeAt(AC);
        if (DC > 127) break;
        PC[aC + AC] = DC
      }
      if (AC !== oC) {
        0 !== AC && (CC = CC.slice(AC)), aC = lC(aC, oC, oC = AC + 3 * CC.length, 1) >>> 0;
        const DC = lD().subarray(aC + AC, aC + oC);
        AC += yD.encodeInto(CC, DC).written, aC = lC(aC, oC, AC, 1) >>> 0
      }
      return ED = AC, aC
    }

    function hD(CC) {
      const DC = oD(CC);
      return function(CC) {
        CC < 1028 || (aD[CC] = PD, PD = CC)
      }(CC), DC
    }
    let kD = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    kD.decode();
    const QD = 2146435072;
    let rD = 0;
    const yD = new TextEncoder;
    "encodeInto" in yD || (yD.encodeInto = function(CC, DC) {
      const lC = yD.encode(CC);
      return DC.set(lC), {
        read: CC.length,
        written: lC.length
      }
    });
    let iD, XD, RD, ED = 0;

    function xD(CC, DC) {
      return XD = CC, RD = CC.exports, iD = DC, GC = null, zC = null, NC = null, pC = null, DD = null, RD.d52V(), RD
    }

    function nD(CC) {
      if (void 0 !== RD) return RD;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module: CC
      } = CC) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const DC = dC();
      CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
      return xD(new WebAssembly.Instance(CC, DC), CC)
    }
    async function wD(CC) {
      if (void 0 !== RD) return RD;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module_or_path: CC
      } = CC) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const DC = dC();
      ("string" === typeof CC || "function" === typeof Request && CC instanceof Request || "function" === typeof URL && CC instanceof URL) && (CC = fetch(CC));
      const {
        instance: lC,
        module: oC
      } = await async function(CC, DC) {
        if ("function" === typeof Response && CC instanceof Response) {
          if (!CC.ok) throw new Error(`failed to fetch Wasm: ${CC.status} ${CC.statusText} fetching '${CC.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(CC, DC)
          } catch (lC) {
            if (! function(CC) {
                switch (CC) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(CC.type) || "application/wasm" === CC.headers.get("Content-Type")) throw lC;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", lC)
          }
          const oC = await CC.arrayBuffer();
          return await WebAssembly.instantiate(oC, DC)
        } {
          const lC = await WebAssembly.instantiate(CC, DC);
          return lC instanceof WebAssembly.Instance ? {
            instance: lC,
            module: CC
          } : lC
        }
      }(await CC, DC);
      return xD(lC, oC)
    }
  },
  38010: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      f: () => KC,
      g: () => LC
    });
    var oC = lC(38014),
      aC = lC(2567),
      PC = lC(38019);
    const AC = {
      name: aC.c,
      url: () => new lC.U(lC(38021)),
      init: oC.default,
      bindings: oC
    };

    function KC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC,
        DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AC,
        lC = arguments.length > 2 ? arguments[2] : void 0;
      return (0, PC.k)(CC, DC, lC)
    }

    function LC(CC) {
      return (0, aC.M)((() => CC), oC, AC)
    }
  },
  38001: (CC, DC, lC) => {
    function oC(CC, DC) {
      return new Error(`${CC}: ${DC instanceof Error?`${DC.name}: ${DC.message}`:String(DC)}`, {
        cause: DC
      })
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  37992: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      g: () => LC
    });
    var oC = lC(2571),
      aC = lC(7854),
      PC = lC(38001);

    function AC() {
      return new URL(new lC.U(lC(38006)).href, globalThis.location?.href).href
    }
    let KC = null;

    function LC() {
      return KC ??= (async () => (0, oC.O)(new URL(AC()), (0, aC.c)("bloxd_wasm_textures")))().catch((CC => {
        throw (0, PC.d)((0, oC.U)(CC), CC)
      })), KC
    }
  },
  37977: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC,
      e: () => PC,
      h: () => LC,
      k: () => AC,
      l: () => aC
    });
    const oC = /^alloc_failed (\d+) bytes$/;

    function aC(CC, DC) {
      return PC(CC, DC) ? `trap=alloc_failed ${DC} bytes` : `trap=${CC}`
    }

    function PC(CC, DC) {
      return "unreachable" === CC && DC > 0
    }

    function AC(CC, DC, lC) {
      const oC = function(CC) {
        return CC instanceof WebAssembly.RuntimeError ? /unreachable/i.test(CC.message) ? "unreachable" : /out of bounds/i.test(CC.message) ? "out_of_bounds" : "runtime_error" : (CC instanceof RangeError || CC instanceof Error && "InternalError" === CC.name) && /call stack|recursion/i.test(CC.message) ? "stack_overflow" : "js_error"
      }(CC);
      if ("unreachable" !== oC) return {
        kind: oC,
        panic: null,
        refusedBytes: 0
      };
      const aC = DC(),
        PC = lC();
      return {
        kind: oC,
        panic: PC > 0 ? null : aC,
        refusedBytes: PC
      }
    }
    const KC = 300;

    function LC(CC) {
      return CC.replace(/\s*\n\s*/g, " / ").slice(0, KC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);