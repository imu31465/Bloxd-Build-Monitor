export const id = 231;
export const ids = [230, 231];
export const modules = {
  35920: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CAPPED_COUNTS_VISIT_CAP: () => Ee,
      reportCappedWasmFailure: () => Fe,
      reportUncappedWasmFailure: () => Qe,
      reportWasmCrash: () => fe,
      reportWasmFailure: () => Ne
    });
    var Be = Pe(2070);

    function fe(ee) {
      (0, Be.reportClientError)("wasm_load", ee.message, ee.code)
    }
    const Ee = Be.MAX_ERRORS_PER_VISIT - 4;

    function Ne(ee, Me, Pe, fe) {
      (0, Be.reportClientError)(ee, Me, Pe, !1, Be.MAX_ERRORS_PER_VISIT, {
        context: fe
      })
    }

    function Qe(ee, Me, Pe, fe) {
      (0, Be.reportClientError)(ee, Me, Pe, !1, 1 / 0, {
        context: fe
      })
    }

    function Fe(ee, Me, Pe, fe) {
      (0, Be.reportClientError)(ee, Me, Pe, !1, Ee, {
        context: fe
      })
    }
  },
  38341: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => De,
      d: () => ne,
      g: () => Ae,
      j: () => be
    });
    var Be = Pe(38368),
      fe = Pe(2610),
      Ee = Pe(38378),
      Ne = Pe(2614),
      Qe = Pe(35920),
      Fe = Pe(2099),
      ge = Pe(4193),
      Ue = Pe(4680),
      Ke = Pe(4672),
      ke = Pe(38350),
      ie = Pe(2070),
      de = Pe(38356),
      me = Pe(38361),
      Oe = Pe(2604);
    let Re = !1;
    const ue = 40;
    var Ze = Pe(322),
      Se = Pe(5015);
    const re = "bloxdWasmFailureReported";

    function Ie() {
      return "undefined" === typeof WebAssembly
    }

    function De() {
      return (0, Be.g)()
    }

    function be() {
      if (Ie()) return "this browser has no WebAssembly";
      const ee = (0, fe.o)();
      return "compile" === ee || "instantiate" === ee ? `the core wasm didn't load here (${(0,fe.i)()})` : null
    }
    async function ve(ee) {
      return await (0, Ze.l)(), await (0, Ee.i)(Ee.e, void 0, ee)
    }

    function ne() {
      Ie() || (0, Se.d)((() => {
        ve()
      }))
    }

    function Ae() {
      if (Ie()) return async () => ((0, ge.i)("unsupported", 0), ae("unsupported", "This browser has no WebAssembly"), !1);
      const ee = {
        reloadFailedDownload: !0
      };
      return ve(ee), async () => {
        var Me;
        const Pe = performance.now();
        await ve(ee);
        const Be = (performance.now() - Pe) / 1e3;
        if ((0, fe.V)()) return (0, ge.i)("ready", Be), Re || (Re = !0, (0, fe.Z)((() => {
          if ("call" !== (0, fe.o)()) return;
          const ee = (0, fe.m)(),
            Me = (0, ke.h)(ee, fe.G, fe.gb),
            Pe = (0, fe.v)().buffer.byteLength,
            Be = (0, ke.e)(Me.kind, Me.refusedBytes),
            Ee = Be ? "alloc_failed" : Me.kind,
            Ne = (0, de.g)(Pe),
            Qe = Be ? `_r${Math.floor(Math.log2(Me.refusedBytes))}` : "",
            Fe = (0, Oe.d)();
          null === Fe && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const ge = new Error((0, me.e)(ee, Pe, Me));
          if (ee instanceof Error && void 0 !== ee.stack) {
            const Me = ee.stack.split("\n"),
              Pe = Me.length > ue ? [...Me.slice(0, ue / 2), ...Me.slice(-ue / 2)] : Me;
            ge.stack = Pe.join("\n")
          }(0, ie.reportClientError)("wasm_load", ge, `wasm_call_${Ee}_${null!==Fe&&void 0!==Fe?Fe:"unnamed"}_m${Ne}${Qe}`)
        }))), (0, Ne.I)(Ee.e.url()) && (0, Fe.c)((() => {
          (0, Qe.reportCappedWasmFailure)("wasm_load", Ue.e.message, Ue.e.code)
        })), !0;
        const Ze = Ke.b[null !== (Me = (0, fe.o)()) && void 0 !== Me ? Me : "call"];
        return (0, ge.i)(Ze, Be), ae(Ze, (0, fe.i)()), !1
      }
    }

    function ae(ee, Me) {
      (0, Ke.e)(re, `Bloxd wasm ${ee}, so the game can't start: ${Me}`, Me, ee)
    }
  },
  38361: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      f: () => ge,
      i: () => Ne,
      k: () => Ke
    });
    var Be = Pe(38350),
      fe = Pe(11);
    const Ee = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Ne(ee) {
      if (ee instanceof WebAssembly.RuntimeError) return !0;
      const Me = ee instanceof Error ? ee.stack : void 0;
      return "string" === typeof Me && Ee.test(Me)
    }

    function Qe(ee, Me, Pe) {
      var fe;
      const Ne = ee instanceof Error ? ee.name : "thrown",
        Qe = (ee instanceof Error && null !== (fe = ee.stack) && void 0 !== fe ? fe : "").split("\n").filter((ee => Ee.test(ee))).slice(0, 8).map((ee => ee.trim())),
        Fe = null === Me ? "wasm memory unknown" : `wasm memory ${Math.round(Me/2**20)} MB`,
        ge = null === Pe.panic ? "" : `, panic: ${(0,Be.g)(Pe.panic)}`,
        Ue = `${Ne}: ${ee instanceof Error?ee.message:String(ee)}`;
      return `${(0,Be.k)(Pe.kind,Pe.refusedBytes)} ${Ue} (${Fe})${ge}${Qe.length>0?` | ${Qe.join(" < ")}`:""}`
    }
    const Fe = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function ge(ee) {
      var Me;
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ee instanceof Error) || !Fe.test(ee.message)) return {};
      if (!("detached" in Pe)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, fe.Z)(null === (Me = (0, fe.R)(Pe, "detached")) || void 0 === Me ? void 0 : Me.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Ue = 500;

    function Ke(ee) {
      let Me = "[object Object]";
      try {
        Me = String(ee)
      } catch {}
      if ("[object Object]" !== Me) return Me;
      try {
        var Pe, Be;
        return null !== (Pe = null === (Be = JSON.stringify(ee)) || void 0 === Be ? void 0 : Be.slice(0, Ue)) && void 0 !== Pe ? Pe : Me
      } catch {
        return Me
      }
    }
  },
  38398: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bloxd_wasm_bg.b9879a362853ff1babb3.wasm"
  },
  38376: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bloxd_wasm_textures_bg.8525c5462c6e511efbc4.wasm"
  },
  38384: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      ve: () => Be,
      EnvelopeKind: () => fe,
      le: () => Ee,
      PhysicsEngine: () => Ne,
      VP: () => Qe,
      xf: () => Fe,
      BE: () => ge,
      HE: () => Ue,
      IN: () => Ke,
      AN: () => ke,
      PQ: () => ie,
      XQ: () => de,
      HQ: () => me,
      OF: () => Oe,
      default: () => DM,
      initSync: () => IM,
      eg: () => Re,
      wg: () => ue,
      AK: () => Ze,
      aK: () => Se,
      oK: () => re,
      wK: () => Ie,
      JK: () => De,
      XK: () => be,
      lK: () => ve,
      GK: () => ne,
      VK: () => Ae,
      yK: () => ae,
      LK: () => oe,
      CK: () => we,
      WK: () => Je
    });
    class Be {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, le.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        ZM.arGW(ee, 0)
      }
      YK() {
        const ee = ZM.oClG(this.__wbg_ptr);
        if (ee[2]) throw kM(ee[1]);
        return ee[0] >>> 0
      }
      TK() {
        return ZM.rjA5(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ee = ZM.XGTt();
        return this.__wbg_ptr = ee, le.register(this, this.__wbg_ptr, this), this
      }
      xK() {
        return ZM.QGL7(this.__wbg_ptr) >>> 0
      }
      HK(ee) {
        const Me = ZM.g8Tz(this.__wbg_ptr, ee);
        if (Me[2]) throw kM(Me[1]);
        return Me[0] >>> 0
      }
      qK(ee) {
        const Me = ZM.bZ1x(this.__wbg_ptr, ee);
        if (Me[2]) throw kM(Me[1]);
        return Me[0] >>> 0
      }
    }
    Symbol.dispose && (Be.prototype[Symbol.dispose] = Be.prototype.free);
    const fe = Object.freeze({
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
    class Ee {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ge.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        ZM.RLUA(ee, 0)
      }
      cK(ee, Me) {
        const Pe = ZM.lQ6M(this.__wbg_ptr, ee, Me);
        if (Pe[2]) throw kM(Pe[1]);
        return Pe[0] >>> 0
      }
      jK(ee) {
        const Me = ZM.FL1V(this.__wbg_ptr, ee);
        if (Me[2]) throw kM(Me[1]);
        return Me[0] >>> 0
      }
      sK() {
        ZM.rVY9(this.__wbg_ptr)
      }
      static hK() {
        return ZM.GoL8() >>> 0
      }
      tK() {
        return ZM.i67Y(this.__wbg_ptr) >>> 0
      }
      Mk() {
        const ee = ZM.RQNc(this.__wbg_ptr);
        return 0 === ee[0] ? void 0 : ee[1]
      }
      Pk() {
        return ZM.dKF0(this.__wbg_ptr) >>> 0
      }
      Bk() {
        return ZM.rl9h(this.__wbg_ptr) >>> 0
      }
      static pK() {
        return ZM.fo7O() >>> 0
      }
      constructor() {
        const ee = ZM.PUh2();
        return this.__wbg_ptr = ee, Ge.register(this, this.__wbg_ptr, this), this
      }
      fk() {
        return ZM.Jd7t(this.__wbg_ptr) >>> 0
      }
      Ek() {
        return ZM.A6tg(this.__wbg_ptr) >>> 0
      }
      Nk() {
        return ZM.HU6a(this.__wbg_ptr) >>> 0
      }
      zK(ee) {
        return ZM.ixWX(this.__wbg_ptr, ee) >>> 0
      }
      reserve(ee, Me) {
        const Pe = ZM.HzpJ(this.__wbg_ptr, ee, Me);
        if (Pe[1]) throw kM(Pe[0])
      }
      gk(ee, Me) {
        const Pe = FM(ee, ZM.cPq9),
          Be = SM;
        ZM.UohZ(this.__wbg_ptr, Pe, Be, Me)
      }
      text() {
        let ee, Me;
        try {
          const Pe = ZM.ZZOj(this.__wbg_ptr);
          return ee = Pe[0], Me = Pe[1], se(Pe[0], Pe[1])
        } finally {
          ZM.wUqu(ee, Me, 1)
        }
      }
    }
    Symbol.dispose && (Ee.prototype[Symbol.dispose] = Ee.prototype.free);
    class Ne {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ve.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        ZM.FWZD(ee, 0)
      }
      Kk(ee, Me) {
        xe(Me, Be);
        const Pe = ZM.YqEj(this.__wbg_ptr, ee, Me.__wbg_ptr);
        if (Pe[2]) throw kM(Pe[1]);
        return Pe[0] >>> 0
      }
      kk() {
        const ee = ZM.FNX1(this.__wbg_ptr);
        if (ee[1]) throw kM(ee[0])
      }
      Rk(ee, Me, Pe, Be, fe, Ee, Ne, Fe, ge, Ue, Ke) {
        xe(ee, Qe);
        const ke = ZM.cCPC(this.__wbg_ptr, ee.__wbg_ptr, Me, Pe, Be, fe, Ee, Ne, Fe, ge, Ue, Ke);
        if (ke[2]) throw kM(ke[1]);
        return ke[0]
      }
      uk() {
        const ee = ZM.BHMv(this.__wbg_ptr);
        var Me = He(ee[0], ee[1]).slice();
        return ZM.wUqu(ee[0], 8 * ee[1], 8), Me
      }
      Zk() {
        return ZM.I0QC(this.__wbg_ptr) >>> 0
      }
      Sk() {
        return ZM.gl6Q(this.__wbg_ptr) >>> 0
      }
      rk() {
        return ZM.ZpKV(this.__wbg_ptr) >>> 0
      }
      constructor(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        const Fe = ZM.bBHf(ee, Me, Pe, Be, fe, Ee, Ne, Qe);
        if (Fe[2]) throw kM(Fe[1]);
        return this.__wbg_ptr = Fe[0], Ve.register(this, this.__wbg_ptr, this), this
      }
      bk(ee) {
        xe(ee, Be);
        const Me = ZM.oij7(this.__wbg_ptr, ee.__wbg_ptr);
        if (Me[2]) throw kM(Me[1]);
        return Me[0] >>> 0
      }
      vk(ee) {
        const Me = ZM.pErv(this.__wbg_ptr, ee);
        if (Me[1]) throw kM(Me[0])
      }
      nk() {
        return ZM.Zpe5(this.__wbg_ptr) >>> 0
      }
      resume(ee, Me) {
        xe(ee, Qe), xe(Me, Be);
        const Pe = ZM.JIh8(this.__wbg_ptr, ee.__wbg_ptr, Me.__wbg_ptr);
        if (Pe[2]) throw kM(Pe[1]);
        return Pe[0] >>> 0
      }
      Xk(ee) {
        const Me = ZM.CY0w(this.__wbg_ptr, ee);
        if (Me[1]) throw kM(Me[0])
      }
      Vk(ee, Me) {
        xe(Me, Be);
        const Pe = ZM.iC5H(this.__wbg_ptr, ee, Me.__wbg_ptr);
        if (Pe[1]) throw kM(Pe[0])
      }
      Ck(ee) {
        const Me = UM(ee, ZM.cPq9),
          Pe = SM,
          Be = ZM.L6AJ(this.__wbg_ptr, Me, Pe);
        if (Be[1]) throw kM(Be[0])
      }
      mk(ee, Me, Pe, Be, fe, Ee) {
        const Ne = ZM.GADO(this.__wbg_ptr, ee, Me, Pe, Be, fe, Ee);
        if (Ne[1]) throw kM(Ne[0])
      }
      Ok(ee, Me, Pe, Be) {
        const fe = FM(ee, ZM.cPq9),
          Ee = SM,
          Ne = UM(Me, ZM.cPq9),
          Qe = SM,
          Fe = UM(Pe, ZM.cPq9),
          ge = SM,
          Ue = UM(Be, ZM.cPq9),
          Ke = SM,
          ke = ZM.VYSu(this.__wbg_ptr, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke);
        if (ke[1]) throw kM(ke[0])
      }
      Yk(ee, Me) {
        xe(Me, Be);
        const Pe = ZM.qsVD(this.__wbg_ptr, ee, Me.__wbg_ptr);
        if (Pe[1]) throw kM(Pe[0])
      }
      Dk(ee, Me, Pe) {
        const Be = ZM.ntVq(this.__wbg_ptr, ee, Me, Pe);
        if (Be[1]) throw kM(Be[0])
      }
      xk(ee, Me, Pe, Be, fe, Ee, Ne, Fe, ge, Ue) {
        xe(ee, Qe);
        return ZM.qFNZ(this.__wbg_ptr, ee.__wbg_ptr, Me, Pe, Be, fe, Ee, Ne, Fe, ge, Ue)
      }
    }
    Symbol.dispose && (Ne.prototype[Symbol.dispose] = Ne.prototype.free);
    class Qe {
      static __wrap(ee) {
        const Me = Object.create(Qe.prototype);
        return Me.__wbg_ptr = ee, ye.register(Me, Me.__wbg_ptr, Me), Me
      }
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ye.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        ZM.bats(ee, 0)
      }
      qk(ee) {
        const Me = ZM.EyzJ(this.__wbg_ptr, ee);
        if (Me[2]) throw kM(Me[1]);
        return Me[0] >>> 0
      }
      zk(ee, Me, Pe) {
        return ZM.zVnS(this.__wbg_ptr, ee, Me, Pe)
      }
      jk(ee, Me, Pe) {
        return ZM.bMFJ(this.__wbg_ptr, ee, Me, Pe) >>> 0
      }
      sk(ee, Me, Pe, Be) {
        return 0 !== ZM.oIfq(this.__wbg_ptr, ee, Me, Pe, Be)
      }
      hk() {
        ZM.NjgR(this.__wbg_ptr)
      }
      tk(ee) {
        const Me = ZM.ePZ6(this.__wbg_ptr, ee);
        if (Me[3]) throw kM(Me[2]);
        var Pe = ze(Me[0], Me[1]).slice();
        return ZM.wUqu(Me[0], 1 * Me[1], 1), Pe
      }
      evict(ee, Me) {
        return ZM.gND9(this.__wbg_ptr, ee, Me) >>> 0
      }
      Mi() {
        ZM.hdXp(this.__wbg_ptr)
      }
      Pi(ee, Me, Pe) {
        ZM.teYD(this.__wbg_ptr, ee, Me, Pe)
      }
      Bi(ee) {
        const Me = ZM.gfeF(this.__wbg_ptr, ee);
        if (Me[1]) throw kM(Me[0])
      }
      Ei() {
        return ZM.AdNk(this.__wbg_ptr) >>> 0
      }
      Ni() {
        return ZM.IDNN(this.__wbg_ptr) >>> 0
      }
      Qi(ee, Me, Pe) {
        ZM.wosS(this.__wbg_ptr, ee, Me, Pe)
      }
      Fi(ee, Me, Pe) {
        ZM.HpgT(this.__wbg_ptr, ee, Me, Pe)
      }
      gi() {
        return ZM.hrUw(this.__wbg_ptr) >>> 0
      }
      Ui() {
        return ZM.tTzZ(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ee = ZM.EBen();
        return this.__wbg_ptr = ee, ye.register(this, this.__wbg_ptr, this), this
      }
      static Ki() {
        const ee = ZM.an4A();
        return Qe.__wrap(ee)
      }
      ki() {
        return ZM.JB0W(this.__wbg_ptr) >>> 0
      }
      ii() {
        return ZM.uH2A(this.__wbg_ptr) >>> 0
      }
      mi(ee, Me, Pe, Be) {
        const fe = ZM.ONiw(this.__wbg_ptr, ee, Me, Pe, Be);
        if (fe[1]) throw kM(fe[0])
      }
      Oi() {
        return ZM.aJ3U(this.__wbg_ptr) >>> 0
      }
      Ri() {
        return ZM.LyrQ(this.__wbg_ptr) >>> 0
      }
      ui(ee, Me, Pe, Be) {
        ZM.fqPj(this.__wbg_ptr, ee, Me, Pe, Be)
      }
      Zi(ee) {
        ZM.TMR6(this.__wbg_ptr, ee)
      }
      ri(ee) {
        const Me = gM(ee, ZM.cPq9),
          Pe = SM;
        ZM.Z2X0(this.__wbg_ptr, Me, Pe)
      }
      Di(ee, Me, Pe, Be, fe) {
        const Ee = gM(Me, ZM.cPq9),
          Ne = SM,
          Qe = FM(Pe, ZM.cPq9),
          Fe = SM,
          ge = UM(Be, ZM.cPq9),
          Ue = SM,
          Ke = ZM.uPze(this.__wbg_ptr, ee, Ee, Ne, Qe, Fe, ge, Ue, fe);
        if (Ke[1]) throw kM(Ke[0])
      }
      Ii(ee, Me, Pe, Be) {
        const fe = gM(ee, ZM.cPq9),
          Ee = SM,
          Ne = FM(Me, ZM.cPq9),
          Qe = SM,
          Fe = UM(Pe, ZM.cPq9),
          ge = SM,
          Ue = gM(Be, ZM.cPq9),
          Ke = SM,
          ke = ZM.IMTK(this.__wbg_ptr, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke);
        if (ke[1]) throw kM(ke[0])
      }
      ai(ee) {
        const Me = gM(ee, ZM.cPq9),
          Pe = SM,
          Be = ZM.E6VQ(this.__wbg_ptr, Me, Pe);
        if (Be[1]) throw kM(Be[0])
      }
      oi() {
        return ZM.sqiK(this.__wbg_ptr) >>> 0
      }
      Ji(ee) {
        const Me = ZM.tLod(this.__wbg_ptr, ee);
        if (Me[2]) throw kM(Me[1]);
        return Me[0] >>> 0
      }
      steer() {
        return ZM.vqWt(this.__wbg_ptr) >>> 0
      }
      Xi() {
        const ee = ZM.GRJd(this.__wbg_ptr);
        var Me = He(ee[0], ee[1]).slice();
        return ZM.wUqu(ee[0], 8 * ee[1], 8), Me
      }
      li() {
        return ZM.PsRh(this.__wbg_ptr) >>> 0
      }
      ak() {
        const ee = ZM.Pej4(this.__wbg_ptr);
        var Me, Pe, Be = (Me = ee[0], Pe = ee[1], Me >>>= 0, (null !== je && 0 !== je.byteLength || (je = new Int32Array(ZM.memory.buffer)), je).subarray(Me / 4, Me / 4 + Pe)).slice();
        return ZM.wUqu(ee[0], 4 * ee[1], 4), Be
      }
    }
    Symbol.dispose && (Qe.prototype[Symbol.dispose] = Qe.prototype.free);
    class Fe {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Le.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        ZM.AANt(ee, 0)
      }
      kK(ee) {
        const Me = FM(ee, ZM.cPq9),
          Pe = SM,
          Be = ZM.cpbQ(this.__wbg_ptr, Me, Pe);
        if (Be[1]) throw kM(Be[0])
      }
      Gi() {
        return ZM.Fzca(this.__wbg_ptr) >>> 0
      }
      Vi() {
        return ZM.X9yV(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const ee = ZM.Lrkl();
        return this.__wbg_ptr = ee, Le.register(this, this.__wbg_ptr, this), this
      }
      run(ee, Me) {
        xe(ee, Qe);
        const Pe = ZM.Jomp(this.__wbg_ptr, ee.__wbg_ptr, Me);
        if (Pe[2]) throw kM(Pe[1]);
        return Pe[0] >>> 0
      }
      yi(ee) {
        const Me = FM(ee, ZM.cPq9),
          Pe = SM;
        ZM.cSHU(this.__wbg_ptr, Me, Pe)
      }
      Li(ee) {
        const Me = FM(ee, ZM.cPq9),
          Pe = SM;
        ZM.MFc5(this.__wbg_ptr, Me, Pe)
      }
    }
    Symbol.dispose && (Fe.prototype[Symbol.dispose] = Fe.prototype.free);
    class ge {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ce.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        ZM.os4T(ee, 0)
      }
      Wi(ee, Me) {
        const Pe = gM(ee, ZM.cPq9),
          Be = SM;
        return ZM.VKob(this.__wbg_ptr, Pe, Be, Me) >>> 0
      }
      Yi(ee, Me, Pe) {
        xe(ee, Qe);
        const Be = gM(Pe, ZM.cPq9),
          fe = SM,
          Ee = ZM.nI9t(this.__wbg_ptr, ee.__wbg_ptr, Me, Be, fe);
        if (Ee[2]) throw kM(Ee[1]);
        return Ee[0] >>> 0
      }
      Ci(ee) {
        return ZM.svs9(this.__wbg_ptr, ee) >>> 0
      }
      constructor() {
        const ee = ZM.VwBZ();
        return this.__wbg_ptr = ee, Ce.register(this, this.__wbg_ptr, this), this
      }
      scan(ee, Me) {
        xe(ee, Qe);
        const Pe = ZM.BkUq(this.__wbg_ptr, ee.__wbg_ptr, Me);
        if (Pe[2]) throw kM(Pe[1]);
        return Pe[0] >>> 0
      }
      Hi(ee) {
        const Me = gM(ee, ZM.cPq9),
          Pe = SM;
        ZM.GvGV(this.__wbg_ptr, Me, Pe)
      }
      xi() {
        return ZM.rING(this.__wbg_ptr) >>> 0
      }
      Ti() {
        return ZM.Kaf4(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (ge.prototype[Symbol.dispose] = ge.prototype.free);
    class Ue {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, We.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        ZM.jpjq(ee, 0)
      }
      zi(ee) {
        const Me = ZM.EGc1(this.__wbg_ptr, ee);
        if (Me[2]) throw kM(Me[1]);
        return Me[0] >>> 0
      }
      compute(ee, Me, Pe, Be) {
        var fe = NM(Be) ? 0 : KM(Be, ZM.cPq9, ZM.lPH2),
          Ee = SM;
        const Ne = ZM.T6CR(this.__wbg_ptr, ee, NM(Me) ? Number.MAX_SAFE_INTEGER : Me | 0, Pe, fe, Ee);
        if (Ne[2]) throw kM(Ne[1]);
        return Ne[0] >>> 0
      }
      si(ee) {
        const Me = KM(ee, ZM.cPq9, ZM.lPH2),
          Pe = SM;
        ZM.tXTw(this.__wbg_ptr, Me, Pe)
      }
      Md() {
        return ZM.MZYL(this.__wbg_ptr)
      }
      Pd(ee) {
        return ZM.Hzwe(this.__wbg_ptr, ee) >>> 0
      }
      Bd() {
        return ZM.N79q(this.__wbg_ptr) >>> 0
      }
      fd() {
        return ZM.Vfyc(this.__wbg_ptr) >>> 0
      }
      Ed(ee, Me) {
        const Pe = ZM.iLaL(this.__wbg_ptr, ee, Me);
        if (Pe[1]) throw kM(Pe[0])
      }
      Nd() {
        return ZM.kQVn(this.__wbg_ptr) >>> 0
      }
      Qd() {
        return ZM.Ja0C(this.__wbg_ptr) >>> 0
      }
      Fd() {
        return ZM.MKSP(this.__wbg_ptr) >>> 0
      }
      ji(ee, Me, Pe) {
        const Be = FM(ee, ZM.cPq9),
          fe = SM,
          Ee = FM(Me, ZM.cPq9),
          Ne = SM,
          Qe = ZM.xtVp(this.__wbg_ptr, Be, fe, Ee, Ne, Pe);
        if (Qe[1]) throw kM(Qe[0])
      }
      Kd() {
        return ZM.F9kz(this.__wbg_ptr) >>> 0
      }
      mesh(ee, Me, Pe, Be, fe) {
        const Ee = ZM.XhNC(this.__wbg_ptr, ee, Me, Pe, Be, fe);
        if (Ee[2]) throw kM(Ee[1]);
        return Ee[0] >>> 0
      }
      constructor(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze, Se) {
        const re = QM(ee, ZM.cPq9),
          Ie = SM,
          De = UM(Me, ZM.cPq9),
          be = SM,
          ve = FM(Pe, ZM.cPq9),
          ne = SM,
          Ae = gM(Be, ZM.cPq9),
          ae = SM,
          oe = gM(fe, ZM.cPq9),
          we = SM,
          Je = FM(Ee, ZM.cPq9),
          Xe = SM,
          le = FM(Ne, ZM.cPq9),
          Ge = SM,
          Ve = UM(Qe, ZM.cPq9),
          ye = SM,
          Le = UM(Fe, ZM.cPq9),
          Ce = SM,
          Ye = gM(ge, ZM.cPq9),
          Te = SM;
        var xe = NM(Ue) ? 0 : QM(Ue, ZM.cPq9),
          He = SM;
        const qe = FM(Ke, ZM.cPq9),
          ze = SM,
          pe = gM(ke, ZM.cPq9),
          ce = SM;
        var je = NM(ie) ? 0 : gM(ie, ZM.cPq9),
          se = SM,
          he = NM(de) ? 0 : gM(de, ZM.cPq9),
          te = SM;
        const eM = UM(me, ZM.cPq9),
          MM = SM,
          PM = ZM.Gawg(re, Ie, De, be, ve, ne, Ae, ae, oe, we, Je, Xe, le, Ge, Ve, ye, Le, Ce, Ye, Te, xe, He, qe, ze, pe, ce, je, se, he, te, eM, MM, Oe, Re, ue, Ze, Se);
        if (PM[2]) throw kM(PM[1]);
        return this.__wbg_ptr = PM[0], We.register(this, this.__wbg_ptr, this), this
      }
      Ud(ee, Me) {
        const Pe = FM(ee, ZM.cPq9),
          Be = SM,
          fe = ZM.rwpf(this.__wbg_ptr, Pe, Be, Me);
        if (fe[3]) throw kM(fe[2]);
        var Ee = ze(fe[0], fe[1]).slice();
        return ZM.wUqu(fe[0], 1 * fe[1], 1), Ee
      }
      kd(ee) {
        ZM.XrTB(this.__wbg_ptr, NM(ee) ? 16777215 : ee)
      }
      dd(ee) {
        return ZM.yGTy(this.__wbg_ptr, ee) >>> 0
      }
      Rd() {
        return ZM.UzbS(this.__wbg_ptr) >>> 0
      }
      Od() {
        const ee = ZM.tYZz(this.__wbg_ptr);
        if (ee[2]) throw kM(ee[1]);
        return 0 !== ee[0]
      }
      ud() {
        return ZM.XV58(this.__wbg_ptr) >>> 0
      }
      Zd() {
        return ZM.c8Aa(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Ue.prototype[Symbol.dispose] = Ue.prototype.free);
    class Ke {
      __destroy_into_raw() {
        const ee = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ye.unregister(this), ee
      }
      free() {
        const ee = this.__destroy_into_raw();
        ZM.wGsq(ee, 0)
      }
      compute(ee, Me, Pe, Be) {
        var fe = NM(Be) ? 0 : KM(Be, ZM.cPq9, ZM.lPH2),
          Ee = SM;
        const Ne = ZM.qLRe(this.__wbg_ptr, ee, NM(Me) ? Number.MAX_SAFE_INTEGER : Me | 0, Pe, fe, Ee);
        if (Ne[2]) throw kM(Ne[1]);
        return Ne[0] >>> 0
      }
      si(ee) {
        const Me = KM(ee, ZM.cPq9, ZM.lPH2),
          Pe = SM;
        ZM.TneU(this.__wbg_ptr, Me, Pe)
      }
      Qd() {
        return ZM.jeqd(this.__wbg_ptr) >>> 0
      }
      Fd() {
        return ZM.cnXc(this.__wbg_ptr) >>> 0
      }
      Sd(ee) {
        const Me = ZM.yfCm(this.__wbg_ptr, ee);
        if (Me[2]) throw kM(Me[1]);
        return Me[0] >>> 0
      }
      constructor(ee, Me, Pe, Be, fe, Ee) {
        const Ne = QM(ee, ZM.cPq9),
          Qe = SM,
          Fe = UM(Me, ZM.cPq9),
          ge = SM,
          Ue = FM(Pe, ZM.cPq9),
          Ke = SM,
          ke = gM(Be, ZM.cPq9),
          ie = SM,
          de = ZM.mR3R(Ne, Qe, Fe, ge, Ue, Ke, ke, ie, fe, Ee);
        if (de[2]) throw kM(de[1]);
        return this.__wbg_ptr = de[0], Ye.register(this, this.__wbg_ptr, this), this
      }
      Rd() {
        return ZM.R5kQ(this.__wbg_ptr) >>> 0
      }
      Od() {
        const ee = ZM.E1LI(this.__wbg_ptr);
        if (ee[2]) throw kM(ee[1]);
        return 0 !== ee[0]
      }
      ud() {
        return ZM.rzeI(this.__wbg_ptr) >>> 0
      }
    }

    function ke() {
      const ee = ZM.iz9i();
      var Me = qe(ee[0], ee[1]).slice();
      return ZM.wUqu(ee[0], 4 * ee[1], 4), Me
    }

    function ie(ee, Me) {
      let Pe, Be;
      try {
        const fe = QM(ee, ZM.cPq9),
          Ee = SM,
          Ne = KM(Me, ZM.cPq9, ZM.lPH2),
          Qe = SM,
          Fe = ZM.ldez(fe, Ee, Ne, Qe);
        return Pe = Fe[0], Be = Fe[1], se(Fe[0], Fe[1])
      } finally {
        ZM.wUqu(Pe, Be, 1)
      }
    }

    function de() {
      const ee = ZM.yiAW();
      var Me = qe(ee[0], ee[1]).slice();
      return ZM.wUqu(ee[0], 4 * ee[1], 4), Me
    }

    function me(ee) {
      return 0 !== ZM.Y78p(ee)
    }

    function Oe(ee, Me) {
      const Pe = KM(ee, ZM.cPq9, ZM.lPH2),
        Be = SM,
        fe = ZM.FlCP(Pe, Be, Me);
      if (fe[1]) throw kM(fe[0])
    }

    function Re() {
      ZM.OWJ7()
    }

    function ue() {
      return ZM.Pc8t() >>> 0
    }

    function Ze(ee) {
      return 0 !== ZM.cwTX(ee)
    }

    function Se(ee) {
      return 0 !== ZM.NwPu(ee)
    }

    function re(ee) {
      ZM.mx5Q(ee)
    }

    function Ie() {
      return ZM.EGTk() >>> 0
    }

    function De() {
      return ZM.D8fM() >>> 0
    }

    function be() {
      return 0 !== ZM.k8fX()
    }

    function ve() {
      const ee = ZM.vEuT();
      var Me = qe(ee[0], ee[1]).slice();
      return ZM.wUqu(ee[0], 4 * ee[1], 4), Me
    }

    function ne() {
      const ee = ZM.Ivqj();
      var Me = qe(ee[0], ee[1]).slice();
      return ZM.wUqu(ee[0], 4 * ee[1], 4), Me
    }

    function Ae() {
      const ee = ZM.MAJk();
      var Me = qe(ee[0], ee[1]).slice();
      return ZM.wUqu(ee[0], 4 * ee[1], 4), Me
    }

    function ae() {
      return ZM.g3Tb() >>> 0
    }

    function oe() {
      ZM.p405()
    }

    function we() {
      let ee, Me;
      try {
        const Pe = ZM.Q3ZW();
        return ee = Pe[0], Me = Pe[1], se(Pe[0], Pe[1])
      } finally {
        ZM.wUqu(ee, Me, 1)
      }
    }

    function Je(ee) {
      ZM.HrhL(Te(ee))
    }

    function Xe() {
      return {
        __proto__: null,
        dvgI: {
          __proto__: null,
          YvU4: function(ee, Me) {
            return Te(Error(se(ee, Me)))
          },
          WBjH: function(ee, Me) {
            throw new Error(se(ee, Me))
          },
          s3Za: function(ee) {
            BM(ee).call()
          },
          Wfqz: function(ee, Me) {
            console.error(se(ee, Me))
          },
          oQEO: function() {
            return performance.now()
          },
          sHnQ: function(ee) {
            kM(ee)
          }
        }
      }
    }
    Symbol.dispose && (Ke.prototype[Symbol.dispose] = Ke.prototype.free);
    const le = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => ZM.arGW(ee, 1))),
      Ge = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => ZM.RLUA(ee, 1))),
      Ve = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => ZM.FWZD(ee, 1))),
      ye = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => ZM.bats(ee, 1))),
      Le = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => ZM.AANt(ee, 1))),
      Ce = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => ZM.os4T(ee, 1))),
      We = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => ZM.jpjq(ee, 1))),
      Ye = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((ee => ZM.wGsq(ee, 1)));

    function Te(ee) {
      EM === fM.length && fM.push(fM.length + 1);
      const Me = EM;
      return EM = fM[Me], fM[Me] = ee, Me
    }

    function xe(ee, Me) {
      if (!(ee instanceof Me)) throw new Error(`expected instance of ${Me.name}`)
    }

    function He(ee, Me) {
      return ee >>>= 0, ce().subarray(ee / 8, ee / 8 + Me)
    }

    function qe(ee, Me) {
      return ee >>>= 0, eM().subarray(ee / 4, ee / 4 + Me)
    }

    function ze(ee, Me) {
      return ee >>>= 0, PM().subarray(ee / 1, ee / 1 + Me)
    }
    let pe = null;

    function ce() {
      return null !== pe && 0 !== pe.byteLength || (pe = new Float64Array(ZM.memory.buffer)), pe
    }
    let je = null;

    function se(ee, Me) {
      return function(ee, Me) {
        mM += Me, mM >= dM && (iM = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), iM.decode(), mM = Me);
        return iM.decode(PM().subarray(ee, ee + Me))
      }(ee >>> 0, Me)
    }
    let he = null;
    let te = null;

    function eM() {
      return null !== te && 0 !== te.byteLength || (te = new Uint32Array(ZM.memory.buffer)), te
    }
    let MM = null;

    function PM() {
      return null !== MM && 0 !== MM.byteLength || (MM = new Uint8Array(ZM.memory.buffer)), MM
    }

    function BM(ee) {
      return fM[ee]
    }
    let fM = new Array(1024).fill(void 0);
    fM.push(void 0, null, !0, !1);
    let EM = fM.length;

    function NM(ee) {
      return void 0 === ee || null === ee
    }

    function QM(ee, Me) {
      const Pe = Me(2 * ee.length, 2) >>> 0;
      return (null !== he && 0 !== he.byteLength || (he = new Uint16Array(ZM.memory.buffer)), he).set(ee, Pe / 2), SM = ee.length, Pe
    }

    function FM(ee, Me) {
      const Pe = Me(4 * ee.length, 4) >>> 0;
      return eM().set(ee, Pe / 4), SM = ee.length, Pe
    }

    function gM(ee, Me) {
      const Pe = Me(1 * ee.length, 1) >>> 0;
      return PM().set(ee, Pe / 1), SM = ee.length, Pe
    }

    function UM(ee, Me) {
      const Pe = Me(8 * ee.length, 8) >>> 0;
      return ce().set(ee, Pe / 8), SM = ee.length, Pe
    }

    function KM(ee, Me, Pe) {
      if (void 0 === Pe) {
        const Pe = OM.encode(ee),
          Be = Me(Pe.length, 1) >>> 0;
        return PM().subarray(Be, Be + Pe.length).set(Pe), SM = Pe.length, Be
      }
      let Be = ee.length,
        fe = Me(Be, 1) >>> 0;
      const Ee = PM();
      let Ne = 0;
      for (; Ne < Be; Ne++) {
        const Me = ee.charCodeAt(Ne);
        if (Me > 127) break;
        Ee[fe + Ne] = Me
      }
      if (Ne !== Be) {
        0 !== Ne && (ee = ee.slice(Ne)), fe = Pe(fe, Be, Be = Ne + 3 * ee.length, 1) >>> 0;
        const Me = PM().subarray(fe + Ne, fe + Be);
        Ne += OM.encodeInto(ee, Me).written, fe = Pe(fe, Be, Ne, 1) >>> 0
      }
      return SM = Ne, fe
    }

    function kM(ee) {
      const Me = BM(ee);
      return function(ee) {
        ee < 1028 || (fM[ee] = EM, EM = ee)
      }(ee), Me
    }
    let iM = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    iM.decode();
    const dM = 2146435072;
    let mM = 0;
    const OM = new TextEncoder;
    "encodeInto" in OM || (OM.encodeInto = function(ee, Me) {
      const Pe = OM.encode(ee);
      return Me.set(Pe), {
        read: ee.length,
        written: Pe.length
      }
    });
    let RM, uM, ZM, SM = 0;

    function rM(ee, Me) {
      return uM = ee, ZM = ee.exports, RM = Me, pe = null, je = null, he = null, te = null, MM = null, ZM.mj7q(), ZM
    }

    function IM(ee) {
      if (void 0 !== ZM) return ZM;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module: ee
      } = ee) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Me = Xe();
      ee instanceof WebAssembly.Module || (ee = new WebAssembly.Module(ee));
      return rM(new WebAssembly.Instance(ee, Me), ee)
    }
    async function DM(ee) {
      if (void 0 !== ZM) return ZM;
      void 0 !== ee && (Object.getPrototypeOf(ee) === Object.prototype ? ({
        module_or_path: ee
      } = ee) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Me = Xe();
      ("string" === typeof ee || "function" === typeof Request && ee instanceof Request || "function" === typeof URL && ee instanceof URL) && (ee = fetch(ee));
      const {
        instance: Pe,
        module: Be
      } = await async function(ee, Me) {
        if ("function" === typeof Response && ee instanceof Response) {
          if (!ee.ok) throw new Error(`failed to fetch Wasm: ${ee.status} ${ee.statusText} fetching '${ee.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ee, Me)
          } catch (Pe) {
            if (! function(ee) {
                switch (ee) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ee.type) || "application/wasm" === ee.headers.get("Content-Type")) throw Pe;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Pe)
          }
          const Be = await ee.arrayBuffer();
          return await WebAssembly.instantiate(Be, Me)
        } {
          const Pe = await WebAssembly.instantiate(ee, Me);
          return Pe instanceof WebAssembly.Instance ? {
            instance: Pe,
            module: ee
          } : Pe
        }
      }(await ee, Me);
      return rM(Pe, Be)
    }
  },
  38378: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      i: () => Qe,
      l: () => Fe
    });
    var Be = Pe(38384),
      fe = Pe(2610),
      Ee = Pe(38390);
    const Ne = {
      name: fe.b,
      url: () => new Pe.U(Pe(38398)),
      init: Be.default,
      bindings: Be
    };

    function Qe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne,
        Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ne,
        Pe = arguments.length > 2 ? arguments[2] : void 0;
      return (0, Ee.n)(ee, Me, Pe)
    }

    function Fe(ee) {
      return (0, fe.M)((() => ee), Be, Ne)
    }
  },
  38373: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return new Error(`${ee}: ${Me instanceof Error?`${Me.name}: ${Me.message}`:String(Me)}`, {
        cause: Me
      })
    }
    Pe.d(Me, {
      b: () => Be
    })
  },
  38368: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      g: () => Fe
    });
    var Be = Pe(2614),
      fe = Pe(7834),
      Ee = Pe(38373);

    function Ne() {
      return new URL(new Pe.U(Pe(38376)).href, globalThis.location?.href).href
    }
    let Qe = null;

    function Fe() {
      return Qe ??= (async () => (0, Be.B)(new URL(Ne()), (0, fe.d)("bloxd_wasm_textures")))().catch((ee => {
        throw (0, Ee.b)((0, Be.F)(ee), ee)
      })), Qe
    }
  },
  38350: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      e: () => Ee,
      g: () => Fe,
      h: () => Ne,
      k: () => fe
    });
    const Be = /^alloc_failed (\d+) bytes$/;

    function fe(ee, Me) {
      return Ee(ee, Me) ? `trap=alloc_failed ${Me} bytes` : `trap=${ee}`
    }

    function Ee(ee, Me) {
      return "unreachable" === ee && Me > 0
    }

    function Ne(ee, Me, Pe) {
      const Be = function(ee) {
        return ee instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ee.message) ? "unreachable" : /out of bounds/i.test(ee.message) ? "out_of_bounds" : "runtime_error" : (ee instanceof RangeError || ee instanceof Error && "InternalError" === ee.name) && /call stack|recursion/i.test(ee.message) ? "stack_overflow" : "js_error"
      }(ee);
      if ("unreachable" !== Be) return {
        kind: Be,
        panic: null,
        refusedBytes: 0
      };
      const fe = Me(),
        Ee = Pe();
      return {
        kind: Be,
        panic: Ee > 0 ? null : fe,
        refusedBytes: Ee
      }
    }
    const Qe = 300;

    function Fe(ee) {
      return ee.replace(/\s*\n\s*/g, " / ").slice(0, Qe)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);