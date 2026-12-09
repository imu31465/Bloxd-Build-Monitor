export const id = 240;
export const ids = [239, 240];
export const modules = {
  36900: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CAPPED_COUNTS_VISIT_CAP: () => ae,
      reportCappedWasmFailure: () => Ye,
      reportUncappedWasmFailure: () => ne,
      reportWasmCrash: () => Me,
      reportWasmFailure: () => Re
    });
    var le = je(2174);

    function Me(ee) {
      (0, le.reportClientError)("wasm_load", ee.message, ee.code)
    }
    const ae = le.MAX_ERRORS_PER_VISIT - 4;

    function Re(ee, Qe, je, Me) {
      (0, le.reportClientError)(ee, Qe, je, !1, le.MAX_ERRORS_PER_VISIT, {
        context: Me
      })
    }

    function ne(ee, Qe, je, Me) {
      (0, le.reportClientError)(ee, Qe, je, !1, 1 / 0, {
        context: Me
      })
    }

    function Ye(ee, Qe, je, Me) {
      (0, le.reportClientError)(ee, Qe, je, !1, ae, {
        context: Me
      })
    }
  },
  39311: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => he,
      d: () => ge,
      h: () => te,
      j: () => Ge
    });
    var le = je(39337),
      Me = je(2999),
      ae = je(39360),
      Re = je(3003),
      ne = je(36900),
      Ye = je(2201),
      re = je(5141),
      oe = je(5376),
      Ke = je(5372),
      ie = je(39320),
      Ae = je(2174),
      we = je(39329),
      fe = je(39333),
      Ne = je(2990);
    let Pe = !1;
    const me = 40;
    var pe = je(976),
      ce = je(5695);
    const ve = "bloxdWasmFailureReported";

    function Se() {
      return "undefined" === typeof WebAssembly
    }

    function he() {
      return (0, le.f)()
    }

    function Ge() {
      if (Se()) return "this browser has no WebAssembly";
      const ee = (0, Me.w)();
      return "compile" === ee || "instantiate" === ee ? `the core wasm didn't load here (${(0,Me.l)()})` : null
    }
    async function Fe(ee) {
      return await (0, pe.o)(), await (0, ae.f)(ae.c, void 0, ee)
    }

    function ge() {
      Se() || (0, ce.g)((() => {
        Fe()
      }))
    }

    function te() {
      if (Se()) return async () => ((0, re.g)("unsupported", 0), Be("unsupported", "This browser has no WebAssembly"), !1);
      const ee = {
        reloadFailedDownload: !0
      };
      return Fe(ee), async () => {
        var Qe;
        const je = performance.now();
        await Fe(ee);
        const le = (performance.now() - je) / 1e3;
        if ((0, Me.R)()) return (0, re.g)("ready", le), Pe || (Pe = !0, (0, Me.W)((() => {
          if ("call" !== (0, Me.w)()) return;
          const ee = (0, Me.s)(),
            Qe = (0, ie.n)(ee, Me.G, Me.gb),
            je = (0, Me.z)().buffer.byteLength,
            le = (0, ie.g)(Qe.kind, Qe.refusedBytes),
            ae = le ? "alloc_failed" : Qe.kind,
            Re = (0, we.g)(je),
            ne = le ? `_r${Math.floor(Math.log2(Qe.refusedBytes))}` : "",
            Ye = (0, Ne.e)();
          null === Ye && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const re = new Error((0, fe.b)(ee, je, Qe));
          if (ee instanceof Error && void 0 !== ee.stack) {
            const Qe = ee.stack.split("\n"),
              je = Qe.length > me ? [...Qe.slice(0, me / 2), ...Qe.slice(-me / 2)] : Qe;
            re.stack = je.join("\n")
          }(0, Ae.reportClientError)("wasm_load", re, `wasm_call_${ae}_${null!==Ye&&void 0!==Ye?Ye:"unnamed"}_m${Re}${ne}`)
        }))), (0, Re.N)(ae.c.url()) && (0, Ye.c)((() => {
          (0, ne.reportCappedWasmFailure)("wasm_load", oe.d.message, oe.d.code)
        })), !0;
        const pe = Ke.b[null !== (Qe = (0, Me.w)()) && void 0 !== Qe ? Qe : "call"];
        return (0, re.g)(pe, le), Be(pe, (0, Me.l)()), !1
      }
    }

    function Be(ee, Qe) {
      (0, Ke.g)(ve, `Bloxd wasm ${ee}, so the game can't start: ${Qe}`, Qe, ee)
    }
  },
  39333: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne,
      c: () => re,
      g: () => Re,
      h: () => Ke
    });
    var le = je(39320),
      Me = je(10);
    const ae = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Re(ee) {
      if (ee instanceof WebAssembly.RuntimeError) return !0;
      const Qe = ee instanceof Error ? ee.stack : void 0;
      return "string" === typeof Qe && ae.test(Qe)
    }

    function ne(ee, Qe, je) {
      var Me;
      const Re = ee instanceof Error ? ee.name : "thrown",
        ne = (ee instanceof Error && null !== (Me = ee.stack) && void 0 !== Me ? Me : "").split("\n").filter((ee => ae.test(ee))).slice(0, 8).map((ee => ee.trim())),
        Ye = null === Qe ? "wasm memory unknown" : `wasm memory ${Math.round(Qe/2**20)} MB`,
        re = null === je.panic ? "" : `, panic: ${(0,le.k)(je.panic)}`,
        oe = `${Re}: ${ee instanceof Error?ee.message:String(ee)}`;
      return `${(0,le.r)(je.kind,je.refusedBytes)} ${oe} (${Ye})${re}${ne.length>0?` | ${ne.join(" < ")}`:""}`
    }
    const Ye = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function re(ee) {
      var Qe;
      let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ee instanceof Error) || !Ye.test(ee.message)) return {};
      if (!("detached" in je)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Me.N)(null === (Qe = (0, Me.G)(je, "detached")) || void 0 === Qe ? void 0 : Qe.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const oe = 500;

    function Ke(ee) {
      let Qe = "[object Object]";
      try {
        Qe = String(ee)
      } catch {}
      if ("[object Object]" !== Qe) return Qe;
      try {
        var je, le;
        return null !== (je = null === (le = JSON.stringify(ee)) || void 0 === le ? void 0 : le.slice(0, oe)) && void 0 !== je ? je : Qe
      } catch {
        return Qe
      }
    }
  },
  39390: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bloxd_wasm_bg.5f8c972450ecfb7d4d0f.wasm"
  },
  39351: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bloxd_wasm_textures_bg.e8403857af5c55d0a0c2.wasm"
  },
  39368: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      le: () => le,
      EnvelopeKind: () => Me,
      ve: () => ae,
      PhysicsEngine: () => Re,
      PQ: () => ne,
      HQ: () => Ye,
      XQ: () => re,
      ll: () => oe,
      Za: () => Ke,
      SR: () => ie,
      TR: () => Ae,
      en: () => we,
      Or: () => fe,
      Lo: () => Ne,
      default: () => hQ,
      initSync: () => SQ,
      Do: () => Pe,
      kK: () => me,
      XK: () => pe,
      xK: () => ce,
      EK: () => ve,
      VK: () => Se,
      uK: () => he,
      ZK: () => Ge,
      DK: () => Fe,
      Qi: () => ge,
      ji: () => te,
      li: () => Be,
      Mi: () => ze,
      ai: () => Le,
      Ri: () => Te
    });
    class le {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, qe.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        pQ.IXXM(ee, 0)
      }
      ni() {
        const ee = pQ.UGOk(this.__wbg_ptr);
        if (ee[2]) throw iQ(ee[1]);
        return ee[0] >>> 0
      }
      capacity() {
        return pQ.W8kN(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ee = pQ.UFPf();
        return this.__wbg_ptr = ee, qe.register(this, this.__wbg_ptr, this), this
      }
      Yi() {
        return pQ.FcUi(this.__wbg_ptr) >>> 0
      }
      ri(ee) {
        const Qe = pQ.bFVh(this.__wbg_ptr, ee);
        if (Qe[2]) throw iQ(Qe[1]);
        return Qe[0] >>> 0
      }
      oi(ee) {
        const Qe = pQ.BE1m(this.__wbg_ptr, ee);
        if (Qe[2]) throw iQ(Qe[1]);
        return Qe[0] >>> 0
      }
    }
    Symbol.dispose && (le.prototype[Symbol.dispose] = le.prototype.free);
    const Me = Object.freeze({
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
    class ae {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Je.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        pQ.RDC6(ee, 0)
      }
      Ai(ee, Qe) {
        const je = pQ.sV1c(this.__wbg_ptr, ee, Qe);
        if (je[2]) throw iQ(je[1]);
        return je[0] >>> 0
      }
      Ni(ee) {
        const Qe = pQ.Ffy0(this.__wbg_ptr, ee);
        if (Qe[2]) throw iQ(Qe[1]);
        return Qe[0] >>> 0
      }
      Pi() {
        pQ.U4Qa(this.__wbg_ptr)
      }
      static mi() {
        return pQ.yjlF() >>> 0
      }
      Si() {
        return pQ.Ms4F(this.__wbg_ptr) >>> 0
      }
      Gi() {
        const ee = pQ.LNp0(this.__wbg_ptr);
        return 0 === ee[0] ? void 0 : ee[1]
      }
      Fi() {
        return pQ.naTi(this.__wbg_ptr) >>> 0
      }
      gi() {
        return pQ.G91X(this.__wbg_ptr) >>> 0
      }
      static ii() {
        return pQ.rdUM() >>> 0
      }
      constructor() {
        const ee = pQ.VNJd();
        return this.__wbg_ptr = ee, Je.register(this, this.__wbg_ptr, this), this
      }
      Bi() {
        return pQ.Fpjf(this.__wbg_ptr) >>> 0
      }
      zi() {
        return pQ.OhGS(this.__wbg_ptr) >>> 0
      }
      Li() {
        return pQ.oXMY(this.__wbg_ptr) >>> 0
      }
      Ki(ee) {
        return pQ.bivW(this.__wbg_ptr, ee) >>> 0
      }
      reserve(ee, Qe) {
        const je = pQ.Yhad(this.__wbg_ptr, ee, Qe);
        if (je[1]) throw iQ(je[0])
      }
      qi(ee, Qe) {
        const je = YQ(ee, pQ.RFlu),
          le = cQ;
        pQ.EBJb(this.__wbg_ptr, je, le, Qe)
      }
      text() {
        let ee, Qe;
        try {
          const je = pQ.t0bS(this.__wbg_ptr);
          return ee = je[0], Qe = je[1], ue(je[0], je[1])
        } finally {
          pQ.ZXXT(ee, Qe, 1)
        }
      }
    }
    Symbol.dispose && (ae.prototype[Symbol.dispose] = ae.prototype.free);
    class Re {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, We.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        pQ.nXKn(ee, 0)
      }
      Wi(ee, Qe) {
        de(Qe, le);
        const je = pQ.Hyyy(this.__wbg_ptr, ee, Qe.__wbg_ptr);
        if (je[2]) throw iQ(je[1]);
        return je[0] >>> 0
      }
      Ci() {
        const ee = pQ.uw6X(this.__wbg_ptr);
        if (ee[1]) throw iQ(ee[0])
      }
      si(ee, Qe, je, le, Me, ae, Re, Ye, re, oe, Ke) {
        de(ee, ne);
        const ie = pQ.eINa(this.__wbg_ptr, ee.__wbg_ptr, Qe, je, le, Me, ae, Re, Ye, re, oe, Ke);
        if (ie[2]) throw iQ(ie[1]);
        return ie[0]
      }
      bi() {
        const ee = pQ.u2qZ(this.__wbg_ptr);
        var Qe = ke(ee[0], ee[1]).slice();
        return pQ.ZXXT(ee[0], 8 * ee[1], 8), Qe
      }
      ki() {
        return pQ.xbF9(this.__wbg_ptr) >>> 0
      }
      Oi() {
        return pQ.hp2A(this.__wbg_ptr) >>> 0
      }
      Xi() {
        return pQ.Gj7G(this.__wbg_ptr) >>> 0
      }
      constructor(ee, Qe, je, le, Me, ae, Re, ne) {
        const Ye = pQ.n5Gw(ee, Qe, je, le, Me, ae, Re, ne);
        if (Ye[2]) throw iQ(Ye[1]);
        return this.__wbg_ptr = Ye[0], We.register(this, this.__wbg_ptr, this), this
      }
      Vi(ee) {
        de(ee, le);
        const Qe = pQ.vh9m(this.__wbg_ptr, ee.__wbg_ptr);
        if (Qe[2]) throw iQ(Qe[1]);
        return Qe[0] >>> 0
      }
      ui(ee) {
        const Qe = pQ.BLu4(this.__wbg_ptr, ee);
        if (Qe[1]) throw iQ(Qe[0])
      }
      Zi() {
        return pQ.f0XN(this.__wbg_ptr) >>> 0
      }
      resume(ee, Qe) {
        de(ee, ne), de(Qe, le);
        const je = pQ.Maw0(this.__wbg_ptr, ee.__wbg_ptr, Qe.__wbg_ptr);
        if (je[2]) throw iQ(je[1]);
        return je[0] >>> 0
      }
      lA(ee) {
        const Qe = pQ.xLzw(this.__wbg_ptr, ee);
        if (Qe[1]) throw iQ(Qe[0])
      }
      RA(ee, Qe) {
        de(Qe, le);
        const je = pQ.O4m6(this.__wbg_ptr, ee, Qe.__wbg_ptr);
        if (je[1]) throw iQ(je[0])
      }
      rA(ee) {
        const Qe = oQ(ee, pQ.RFlu),
          je = cQ,
          le = pQ.o33h(this.__wbg_ptr, Qe, je);
        if (le[1]) throw iQ(le[0])
      }
      Ii(ee, Qe, je, le, Me, ae) {
        const Re = pQ.soLd(this.__wbg_ptr, ee, Qe, je, le, Me, ae);
        if (Re[1]) throw iQ(Re[0])
      }
      Hi(ee, Qe, je, le) {
        const Me = YQ(ee, pQ.RFlu),
          ae = cQ,
          Re = oQ(Qe, pQ.RFlu),
          ne = cQ,
          Ye = oQ(je, pQ.RFlu),
          re = cQ,
          oe = oQ(le, pQ.RFlu),
          Ke = cQ,
          ie = pQ.xLZS(this.__wbg_ptr, Me, ae, Re, ne, Ye, re, oe, Ke);
        if (ie[1]) throw iQ(ie[0])
      }
      KA(ee, Qe) {
        de(Qe, le);
        const je = pQ.ZOTx(this.__wbg_ptr, ee, Qe.__wbg_ptr);
        if (je[1]) throw iQ(je[0])
      }
      Ei(ee, Qe, je) {
        const le = pQ.hltp(this.__wbg_ptr, ee, Qe, je);
        if (le[1]) throw iQ(le[0])
      }
      AA(ee, Qe, je, le, Me, ae, Re, Ye, re, oe) {
        de(ee, ne);
        return pQ.R3zs(this.__wbg_ptr, ee.__wbg_ptr, Qe, je, le, Me, ae, Re, Ye, re, oe)
      }
    }
    Symbol.dispose && (Re.prototype[Symbol.dispose] = Re.prototype.free);
    class ne {
      static __wrap(ee) {
        const Qe = Object.create(ne.prototype);
        return Qe.__wbg_ptr = ee, Ce.register(Qe, Qe.__wbg_ptr, Qe), Qe
      }
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ce.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        pQ.Xqxh(ee, 0)
      }
      fA(ee) {
        const Qe = pQ.czGM(this.__wbg_ptr, ee);
        if (Qe[2]) throw iQ(Qe[1]);
        return Qe[0] >>> 0
      }
      NA(ee, Qe, je) {
        return pQ.xML5(this.__wbg_ptr, ee, Qe, je)
      }
      PA(ee, Qe, je) {
        return pQ.Ibjy(this.__wbg_ptr, ee, Qe, je) >>> 0
      }
      mA(ee, Qe, je, le) {
        return 0 !== pQ.WUnY(this.__wbg_ptr, ee, Qe, je, le)
      }
      pA() {
        pQ.oASR(this.__wbg_ptr)
      }
      cA(ee) {
        const Qe = pQ.Ybkc(this.__wbg_ptr, ee);
        if (Qe[3]) throw iQ(Qe[2]);
        var je = Xe(Qe[0], Qe[1]).slice();
        return pQ.ZXXT(Qe[0], 1 * Qe[1], 1), je
      }
      evict(ee, Qe) {
        return pQ.Kk2a(this.__wbg_ptr, ee, Qe) >>> 0
      }
      vA() {
        pQ.GCYh(this.__wbg_ptr)
      }
      SA(ee, Qe, je) {
        pQ.dc7H(this.__wbg_ptr, ee, Qe, je)
      }
      hA(ee) {
        const Qe = pQ.doAq(this.__wbg_ptr, ee);
        if (Qe[1]) throw iQ(Qe[0])
      }
      FA() {
        return pQ.mNCT(this.__wbg_ptr) >>> 0
      }
      gA() {
        return pQ.q5iO(this.__wbg_ptr) >>> 0
      }
      tA(ee, Qe, je) {
        pQ.keJT(this.__wbg_ptr, ee, Qe, je)
      }
      BA(ee, Qe, je) {
        pQ.WOHE(this.__wbg_ptr, ee, Qe, je)
      }
      zA() {
        return pQ.xp7q(this.__wbg_ptr) >>> 0
      }
      LA() {
        return pQ.Ic1D(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ee = pQ.FxuG();
        return this.__wbg_ptr = ee, Ce.register(this, this.__wbg_ptr, this), this
      }
      static TA() {
        const ee = pQ.VynR();
        return ne.__wrap(ee)
      }
      UA() {
        return pQ.IMXm(this.__wbg_ptr) >>> 0
      }
      qA() {
        return pQ.uc6w(this.__wbg_ptr) >>> 0
      }
      JA(ee, Qe, je, le) {
        const Me = pQ.OXlE(this.__wbg_ptr, ee, Qe, je, le);
        if (Me[1]) throw iQ(Me[0])
      }
      WA() {
        return pQ.fpEM(this.__wbg_ptr) >>> 0
      }
      CA() {
        return pQ.BWmH(this.__wbg_ptr) >>> 0
      }
      yA(ee, Qe, je, le) {
        pQ.Z63d(this.__wbg_ptr, ee, Qe, je, le)
      }
      IA(ee) {
        pQ.iAD2(this.__wbg_ptr, ee)
      }
      sA(ee) {
        const Qe = rQ(ee, pQ.RFlu),
          je = cQ;
        pQ.PmL7(this.__wbg_ptr, Qe, je)
      }
      dA(ee, Qe, je, le, Me) {
        const ae = rQ(Qe, pQ.RFlu),
          Re = cQ,
          ne = YQ(je, pQ.RFlu),
          Ye = cQ,
          re = oQ(le, pQ.RFlu),
          oe = cQ,
          Ke = pQ.Mdgd(this.__wbg_ptr, ee, ae, Re, ne, Ye, re, oe, Me);
        if (Ke[1]) throw iQ(Ke[0])
      }
      bA(ee, Qe, je, le) {
        const Me = rQ(ee, pQ.RFlu),
          ae = cQ,
          Re = YQ(Qe, pQ.RFlu),
          ne = cQ,
          Ye = oQ(je, pQ.RFlu),
          re = cQ,
          oe = rQ(le, pQ.RFlu),
          Ke = cQ,
          ie = pQ.PU4x(this.__wbg_ptr, Me, ae, Re, ne, Ye, re, oe, Ke);
        if (ie[1]) throw iQ(ie[0])
      }
      xA(ee) {
        const Qe = rQ(ee, pQ.RFlu),
          je = cQ,
          le = pQ.Mca6(this.__wbg_ptr, Qe, je);
        if (le[1]) throw iQ(le[0])
      }
      EA() {
        return pQ.uW21(this.__wbg_ptr) >>> 0
      }
      VA(ee) {
        const Qe = pQ.wZAi(this.__wbg_ptr, ee);
        if (Qe[2]) throw iQ(Qe[1]);
        return Qe[0] >>> 0
      }
      steer() {
        return pQ.ixQO(this.__wbg_ptr) >>> 0
      }
      uA() {
        const ee = pQ.loJi(this.__wbg_ptr);
        var Qe = ke(ee[0], ee[1]).slice();
        return pQ.ZXXT(ee[0], 8 * ee[1], 8), Qe
      }
      ZA() {
        return pQ.RX3s(this.__wbg_ptr) >>> 0
      }
      eA() {
        const ee = pQ.HHnW(this.__wbg_ptr);
        var Qe, je, le = (Qe = ee[0], je = ee[1], Qe >>>= 0, (null !== Ve && 0 !== Ve.byteLength || (Ve = new Int32Array(pQ.memory.buffer)), Ve).subarray(Qe / 4, Qe / 4 + je)).slice();
        return pQ.ZXXT(ee[0], 4 * ee[1], 4), le
      }
    }
    Symbol.dispose && (ne.prototype[Symbol.dispose] = ne.prototype.free);
    class Ye {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ye.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        pQ.yZtS(ee, 0)
      }
      zK(ee) {
        const Qe = YQ(ee, pQ.RFlu),
          je = cQ,
          le = pQ.Tx6v(this.__wbg_ptr, Qe, je);
        if (le[1]) throw iQ(le[0])
      }
      DA() {
        return pQ.klRN(this.__wbg_ptr) >>> 0
      }
      ew() {
        return pQ.xwOB(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ee = pQ.G3ng();
        return this.__wbg_ptr = ee, ye.register(this, this.__wbg_ptr, this), this
      }
      run(ee, Qe) {
        de(ee, ne);
        const je = pQ.aMzo(this.__wbg_ptr, ee.__wbg_ptr, Qe);
        if (je[2]) throw iQ(je[1]);
        return je[0] >>> 0
      }
      Qw(ee) {
        const Qe = YQ(ee, pQ.RFlu),
          je = cQ;
        pQ.vwDq(this.__wbg_ptr, Qe, je)
      }
      jw(ee) {
        const Qe = YQ(ee, pQ.RFlu),
          je = cQ;
        pQ.WXc8(this.__wbg_ptr, Qe, je)
      }
    }
    Symbol.dispose && (Ye.prototype[Symbol.dispose] = Ye.prototype.free);
    class re {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ie.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        pQ.RcKb(ee, 0)
      }
      Mw(ee, Qe) {
        const je = rQ(ee, pQ.RFlu),
          le = cQ;
        return pQ.znZj(this.__wbg_ptr, je, le, Qe) >>> 0
      }
      aw(ee, Qe, je) {
        de(ee, ne);
        const le = rQ(je, pQ.RFlu),
          Me = cQ,
          ae = pQ.zmDC(this.__wbg_ptr, ee.__wbg_ptr, Qe, le, Me);
        if (ae[2]) throw iQ(ae[1]);
        return ae[0] >>> 0
      }
      lw(ee) {
        return pQ.yBON(this.__wbg_ptr, ee) >>> 0
      }
      constructor() {
        const ee = pQ.hqGo();
        return this.__wbg_ptr = ee, Ie.register(this, this.__wbg_ptr, this), this
      }
      scan(ee, Qe) {
        de(ee, ne);
        const je = pQ.BH7G(this.__wbg_ptr, ee.__wbg_ptr, Qe);
        if (je[2]) throw iQ(je[1]);
        return je[0] >>> 0
      }
      Yw(ee) {
        const Qe = rQ(ee, pQ.RFlu),
          je = cQ;
        pQ.HvjN(this.__wbg_ptr, Qe, je)
      }
      nw() {
        return pQ.lJez(this.__wbg_ptr) >>> 0
      }
      Rw() {
        return pQ.KuGD(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (re.prototype[Symbol.dispose] = re.prototype.free);
    class oe {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, He.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        pQ.tlgK(ee, 0)
      }
      ow(ee) {
        const Qe = pQ.pu7C(this.__wbg_ptr, ee);
        if (Qe[2]) throw iQ(Qe[1]);
        return Qe[0] >>> 0
      }
      compute(ee, Qe, je, le) {
        var Me = RQ(le) ? 0 : KQ(le, pQ.RFlu, pQ.Sh5g),
          ae = cQ;
        const Re = pQ.Hfpl(this.__wbg_ptr, ee, RQ(Qe) ? Number.MAX_SAFE_INTEGER : Qe | 0, je, Me, ae);
        if (Re[2]) throw iQ(Re[1]);
        return Re[0] >>> 0
      }
      iw(ee) {
        const Qe = KQ(ee, pQ.RFlu, pQ.Sh5g),
          je = cQ;
        pQ.cGGx(this.__wbg_ptr, Qe, je)
      }
      Aw() {
        return pQ.DkgP(this.__wbg_ptr)
      }
      ww(ee) {
        return pQ.YEK5(this.__wbg_ptr, ee) >>> 0
      }
      fw() {
        return pQ.dnmr(this.__wbg_ptr) >>> 0
      }
      Nw() {
        return pQ.qD7d(this.__wbg_ptr) >>> 0
      }
      Pw(ee, Qe) {
        const je = pQ.mXiG(this.__wbg_ptr, ee, Qe);
        if (je[1]) throw iQ(je[0])
      }
      mw() {
        return pQ.qJaX(this.__wbg_ptr) >>> 0
      }
      pw() {
        return pQ.t0TV(this.__wbg_ptr) >>> 0
      }
      Sw() {
        return pQ.eIWT(this.__wbg_ptr) >>> 0
      }
      Kw(ee, Qe, je) {
        const le = YQ(ee, pQ.RFlu),
          Me = cQ,
          ae = YQ(Qe, pQ.RFlu),
          Re = cQ,
          ne = pQ.by63(this.__wbg_ptr, le, Me, ae, Re, je);
        if (ne[1]) throw iQ(ne[0])
      }
      Gw() {
        return pQ.gxiy(this.__wbg_ptr) >>> 0
      }
      mesh(ee, Qe, je, le, Me) {
        const ae = pQ.igJ1(this.__wbg_ptr, ee, Qe, je, le, Me);
        if (ae[2]) throw iQ(ae[1]);
        return ae[0] >>> 0
      }
      constructor(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe, me, pe, ce) {
        const ve = nQ(ee, pQ.RFlu),
          Se = cQ,
          he = oQ(Qe, pQ.RFlu),
          Ge = cQ,
          Fe = YQ(je, pQ.RFlu),
          ge = cQ,
          te = rQ(le, pQ.RFlu),
          Be = cQ,
          ze = rQ(Me, pQ.RFlu),
          Le = cQ,
          Te = YQ(ae, pQ.RFlu),
          Ue = cQ,
          qe = YQ(Re, pQ.RFlu),
          Je = cQ,
          We = oQ(ne, pQ.RFlu),
          Ce = cQ,
          ye = oQ(Ye, pQ.RFlu),
          Ie = cQ,
          se = rQ(re, pQ.RFlu),
          be = cQ;
        var de = RQ(oe) ? 0 : nQ(oe, pQ.RFlu),
          ke = cQ;
        const Oe = YQ(Ke, pQ.RFlu),
          Xe = cQ,
          xe = rQ(ie, pQ.RFlu),
          Ee = cQ;
        var Ve = RQ(Ae) ? 0 : rQ(Ae, pQ.RFlu),
          ue = cQ,
          Ze = RQ(we) ? 0 : rQ(we, pQ.RFlu),
          De = cQ;
        const eQ = oQ(fe, pQ.RFlu),
          QQ = cQ,
          jQ = pQ.jJUR(ve, Se, he, Ge, Fe, ge, te, Be, ze, Le, Te, Ue, qe, Je, We, Ce, ye, Ie, se, be, de, ke, Oe, Xe, xe, Ee, Ve, ue, Ze, De, eQ, QQ, Ne, Pe, me, pe, ce);
        if (jQ[2]) throw iQ(jQ[1]);
        return this.__wbg_ptr = jQ[0], He.register(this, this.__wbg_ptr, this), this
      }
      hw(ee, Qe) {
        const je = YQ(ee, pQ.RFlu),
          le = cQ,
          Me = pQ.QeOL(this.__wbg_ptr, je, le, Qe);
        if (Me[3]) throw iQ(Me[2]);
        var ae = Xe(Me[0], Me[1]).slice();
        return pQ.ZXXT(Me[0], 1 * Me[1], 1), ae
      }
      Fw(ee) {
        pQ.HAyS(this.__wbg_ptr, RQ(ee) ? 16777215 : ee)
      }
      gw(ee) {
        return pQ.hyy6(this.__wbg_ptr, ee) >>> 0
      }
      Bw() {
        return pQ.R5Kr(this.__wbg_ptr) >>> 0
      }
      tw() {
        const ee = pQ.oYPL(this.__wbg_ptr);
        if (ee[2]) throw iQ(ee[1]);
        return 0 !== ee[0]
      }
      zw() {
        return pQ.spWP(this.__wbg_ptr) >>> 0
      }
      Lw() {
        return pQ.Cxdk(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (oe.prototype[Symbol.dispose] = oe.prototype.free);
    class Ke {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, se.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        pQ.Oe5G(ee, 0)
      }
      compute(ee, Qe, je, le) {
        var Me = RQ(le) ? 0 : KQ(le, pQ.RFlu, pQ.Sh5g),
          ae = cQ;
        const Re = pQ.O6VL(this.__wbg_ptr, ee, RQ(Qe) ? Number.MAX_SAFE_INTEGER : Qe | 0, je, Me, ae);
        if (Re[2]) throw iQ(Re[1]);
        return Re[0] >>> 0
      }
      iw(ee) {
        const Qe = KQ(ee, pQ.RFlu, pQ.Sh5g),
          je = cQ;
        pQ.C8nL(this.__wbg_ptr, Qe, je)
      }
      pw() {
        return pQ.dLJ9(this.__wbg_ptr) >>> 0
      }
      Sw() {
        return pQ.EHj3(this.__wbg_ptr) >>> 0
      }
      Tw(ee) {
        const Qe = pQ.eFVB(this.__wbg_ptr, ee);
        if (Qe[2]) throw iQ(Qe[1]);
        return Qe[0] >>> 0
      }
      constructor(ee, Qe, je, le, Me, ae) {
        const Re = nQ(ee, pQ.RFlu),
          ne = cQ,
          Ye = oQ(Qe, pQ.RFlu),
          re = cQ,
          oe = YQ(je, pQ.RFlu),
          Ke = cQ,
          ie = rQ(le, pQ.RFlu),
          Ae = cQ,
          we = pQ.ZZw6(Re, ne, Ye, re, oe, Ke, ie, Ae, Me, ae);
        if (we[2]) throw iQ(we[1]);
        return this.__wbg_ptr = we[0], se.register(this, this.__wbg_ptr, this), this
      }
      Bw() {
        return pQ.UJOy(this.__wbg_ptr) >>> 0
      }
      tw() {
        const ee = pQ.iAjS(this.__wbg_ptr);
        if (ee[2]) throw iQ(ee[1]);
        return 0 !== ee[0]
      }
      zw() {
        return pQ.WFoG(this.__wbg_ptr) >>> 0
      }
    }

    function ie() {
      const ee = pQ.kxXV();
      var Qe = Oe(ee[0], ee[1]).slice();
      return pQ.ZXXT(ee[0], 4 * ee[1], 4), Qe
    }

    function Ae(ee, Qe) {
      let je, le;
      try {
        const Me = nQ(ee, pQ.RFlu),
          ae = cQ,
          Re = KQ(Qe, pQ.RFlu, pQ.Sh5g),
          ne = cQ,
          Ye = pQ.eF6I(Me, ae, Re, ne);
        return je = Ye[0], le = Ye[1], ue(Ye[0], Ye[1])
      } finally {
        pQ.ZXXT(je, le, 1)
      }
    }

    function we() {
      const ee = pQ.F42u();
      var Qe = Oe(ee[0], ee[1]).slice();
      return pQ.ZXXT(ee[0], 4 * ee[1], 4), Qe
    }

    function fe(ee) {
      return 0 !== pQ.NPpP(ee)
    }

    function Ne(ee, Qe) {
      const je = KQ(ee, pQ.RFlu, pQ.Sh5g),
        le = cQ,
        Me = pQ.lNM3(je, le, Qe);
      if (Me[1]) throw iQ(Me[0])
    }

    function Pe() {
      pQ.mWce()
    }

    function me() {
      return pQ.myOt() >>> 0
    }

    function pe(ee) {
      return 0 !== pQ.TSHR(ee)
    }

    function ce(ee) {
      return 0 !== pQ.y2an(ee)
    }

    function ve(ee) {
      pQ.DUOi(ee)
    }

    function Se() {
      return pQ.tDhk() >>> 0
    }

    function he() {
      return pQ.bi3D() >>> 0
    }

    function Ge() {
      return 0 !== pQ.X06Y()
    }

    function Fe() {
      const ee = pQ.tuUN();
      var Qe = Oe(ee[0], ee[1]).slice();
      return pQ.ZXXT(ee[0], 4 * ee[1], 4), Qe
    }

    function ge() {
      const ee = pQ.sIw1();
      var Qe = Oe(ee[0], ee[1]).slice();
      return pQ.ZXXT(ee[0], 4 * ee[1], 4), Qe
    }

    function te() {
      const ee = pQ.nZBF();
      var Qe = Oe(ee[0], ee[1]).slice();
      return pQ.ZXXT(ee[0], 4 * ee[1], 4), Qe
    }

    function Be() {
      return pQ.DApH() >>> 0
    }

    function ze() {
      pQ.xQPH()
    }

    function Le() {
      let ee, Qe;
      try {
        const je = pQ.MX5P();
        return ee = je[0], Qe = je[1], ue(je[0], je[1])
      } finally {
        pQ.ZXXT(ee, Qe, 1)
      }
    }

    function Te(ee) {
      pQ.nN3v(be(ee))
    }

    function Ue() {
      return {
        __proto__: null,
        yqR7: {
          __proto__: null,
          kHWM: function(ee, Qe) {
            return be(Error(ue(ee, Qe)))
          },
          XKJH: function(ee, Qe) {
            throw new Error(ue(ee, Qe))
          },
          TB4u: function(ee) {
            lQ(ee).call()
          },
          kLWu: function(ee, Qe) {
            console.error(ue(ee, Qe))
          },
          QUva: function() {
            return performance.now()
          },
          FyOJ: function(ee) {
            iQ(ee)
          }
        }
      }
    }
    Symbol.dispose && (Ke.prototype[Symbol.dispose] = Ke.prototype.free);
    const qe = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => pQ.IXXM(ee, 1))),
      Je = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => pQ.RDC6(ee, 1))),
      We = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => pQ.nXKn(ee, 1))),
      Ce = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => pQ.Xqxh(ee, 1))),
      ye = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => pQ.yZtS(ee, 1))),
      Ie = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => pQ.RcKb(ee, 1))),
      He = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => pQ.tlgK(ee, 1))),
      se = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => pQ.Oe5G(ee, 1)));

    function be(ee) {
      aQ === MQ.length && MQ.push(MQ.length + 1);
      const Qe = aQ;
      return aQ = MQ[Qe], MQ[Qe] = ee, Qe
    }

    function de(ee, Qe) {
      if (!(ee instanceof Qe)) throw new Error(`expected instance of ${Qe.name}`)
    }

    function ke(ee, Qe) {
      return ee >>>= 0, Ee().subarray(ee / 8, ee / 8 + Qe)
    }

    function Oe(ee, Qe) {
      return ee >>>= 0, eQ().subarray(ee / 4, ee / 4 + Qe)
    }

    function Xe(ee, Qe) {
      return ee >>>= 0, jQ().subarray(ee / 1, ee / 1 + Qe)
    }
    let xe = null;

    function Ee() {
      return null !== xe && 0 !== xe.byteLength || (xe = new Float64Array(pQ.memory.buffer)), xe
    }
    let Ve = null;

    function ue(ee, Qe) {
      return function(ee, Qe) {
        fQ += Qe, fQ >= wQ && (AQ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), AQ.decode(), fQ = Qe);
        return AQ.decode(jQ().subarray(ee, ee + Qe))
      }(ee >>> 0, Qe)
    }
    let Ze = null;
    let De = null;

    function eQ() {
      return null !== De && 0 !== De.byteLength || (De = new Uint32Array(pQ.memory.buffer)), De
    }
    let QQ = null;

    function jQ() {
      return null !== QQ && 0 !== QQ.byteLength || (QQ = new Uint8Array(pQ.memory.buffer)), QQ
    }

    function lQ(ee) {
      return MQ[ee]
    }
    let MQ = new Array(1024).fill(void 0);
    MQ.push(void 0, null, !0, !1);
    let aQ = MQ.length;

    function RQ(ee) {
      return void 0 === ee || null === ee
    }

    function nQ(ee, Qe) {
      const je = Qe(2 * ee.length, 2) >>> 0;
      return (null !== Ze && 0 !== Ze.byteLength || (Ze = new Uint16Array(pQ.memory.buffer)), Ze).set(ee, je / 2), cQ = ee.length, je
    }

    function YQ(ee, Qe) {
      const je = Qe(4 * ee.length, 4) >>> 0;
      return eQ().set(ee, je / 4), cQ = ee.length, je
    }

    function rQ(ee, Qe) {
      const je = Qe(1 * ee.length, 1) >>> 0;
      return jQ().set(ee, je / 1), cQ = ee.length, je
    }

    function oQ(ee, Qe) {
      const je = Qe(8 * ee.length, 8) >>> 0;
      return Ee().set(ee, je / 8), cQ = ee.length, je
    }

    function KQ(ee, Qe, je) {
      if (void 0 === je) {
        const je = NQ.encode(ee),
          le = Qe(je.length, 1) >>> 0;
        return jQ().subarray(le, le + je.length).set(je), cQ = je.length, le
      }
      let le = ee.length,
        Me = Qe(le, 1) >>> 0;
      const ae = jQ();
      let Re = 0;
      for (; Re < le; Re++) {
        const Qe = ee.charCodeAt(Re);
        if (Qe > 127) break;
        ae[Me + Re] = Qe
      }
      if (Re !== le) {
        0 !== Re && (ee = ee.slice(Re)), Me = je(Me, le, le = Re + 3 * ee.length, 1) >>> 0;
        const Qe = jQ().subarray(Me + Re, Me + le);
        Re += NQ.encodeInto(ee, Qe).written, Me = je(Me, le, Re, 1) >>> 0
      }
      return cQ = Re, Me
    }

    function iQ(ee) {
      const Qe = lQ(ee);
      return function(ee) {
        ee < 1028 || (MQ[ee] = aQ, aQ = ee)
      }(ee), Qe
    }
    let AQ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    AQ.decode();
    const wQ = 2146435072;
    let fQ = 0;
    const NQ = new TextEncoder;
    "encodeInto" in NQ || (NQ.encodeInto = function(ee, Qe) {
      const je = NQ.encode(ee);
      return Qe.set(je), {
        read: ee.length,
        written: je.length
      }
    });
    let PQ, mQ, pQ, cQ = 0;

    function vQ(ee, Qe) {
      return mQ = ee, pQ = ee.exports, PQ = Qe, xe = null, Ve = null, Ze = null, De = null, QQ = null, pQ.yV4Q(), pQ
    }

    function SQ(ee) {
      if (void 0 !== pQ) return pQ;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qe = Ue();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return vQ(new WebAssembly.Instance(ee, Qe), ee)
    }
    async function hQ(ee) {
      if (void 0 !== pQ) return pQ;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Qe = Ue();
      ("string" === typeof ee || "function" === typeof Request && ee instanceof Request || "function" === typeof URL && ee instanceof URL) && (ee = fetch(ee));
      const {
        instance: je,
        module: le
      } = await async function(ee, Qe) {
        if ("function" === typeof Response && ee instanceof Response) {
          if (!ee.ok) throw new Error(`failed to fetch Wasm: ${ee.status} ${ee.statusText} fetching '${ee.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ee, Qe)
          } catch (je) {
            if (! function(ee) {
                switch (ee) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ee.type) || "application/wasm" === ee.headers.get("Content-Type")) throw je;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", je)
          }
          const le = await ee.arrayBuffer();
          return await WebAssembly.instantiate(le, Qe)
        } {
          const je = await WebAssembly.instantiate(ee, Qe);
          return je instanceof WebAssembly.Instance ? {
            instance: je,
            module: ee
          } : je
        }
      }(await ee, Qe);
      return vQ(je, le)
    }
  },
  39360: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => ne,
      h: () => Ye
    });
    var le = je(39368),
      Me = je(2999),
      ae = je(39373);
    const Re = {
      name: Me.e,
      url: () => new je.U(je(39390)),
      init: le.default,
      bindings: le
    };

    function ne() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re,
        Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re,
        je = arguments.length > 2 ? arguments[2] : void 0;
      return (0, ae.j)(ee, Qe, je)
    }

    function Ye(ee) {
      return (0, Me.L)((() => ee), le, Re)
    }
  },
  39349: (ee, Qe, je) => {
    function le(ee, Qe) {
      return new Error(`${ee}: ${Qe instanceof Error?`${Qe.name}: ${Qe.message}`:String(Qe)}`, {
        cause: Qe
      })
    }
    je.d(Qe, {
      c: () => le
    })
  },
  39337: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      f: () => re
    });
    var le = je(3003),
      Me = je(39341),
      ae = je(8658),
      Re = je(39349);

    function ne() {
      return new URL(new je.U(je(39351)).href, globalThis.location?.href).href
    }
    let Ye = null;

    function re() {
      return Ye ??= (async () => (0, Me.b)((() => (0, le.F)(new URL(ne()), (0, ae.e)("bloxd_wasm_textures", "optional")))))().catch((ee => {
        throw (0, Re.c)((0, le.I)(ee), ee)
      })), Ye
    }
  },
  39320: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      g: () => ae,
      k: () => Ye,
      n: () => Re,
      r: () => Me
    });
    const le = /^alloc_failed (\d+) bytes$/;

    function Me(ee, Qe) {
      return ae(ee, Qe) ? `trap=alloc_failed ${Qe} bytes` : `trap=${ee}`
    }

    function ae(ee, Qe) {
      return "unreachable" === ee && Qe > 0
    }

    function Re(ee, Qe, je) {
      const le = function(ee) {
        return ee instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ee.message) ? "unreachable" : /out of bounds/i.test(ee.message) ? "out_of_bounds" : "runtime_error" : (ee instanceof RangeError || ee instanceof Error && "InternalError" === ee.name) && /call stack|recursion/i.test(ee.message) ? "stack_overflow" : "js_error"
      }(ee);
      if ("unreachable" !== le) return {
        kind: le,
        panic: null,
        refusedBytes: 0
      };
      const Me = Qe(),
        ae = je();
      return {
        kind: le,
        panic: ae > 0 ? null : Me,
        refusedBytes: ae
      }
    }
    const ne = 300;

    function Ye(ee) {
      return ee.replace(/\s*\n\s*/g, " / ").slice(0, ne)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);