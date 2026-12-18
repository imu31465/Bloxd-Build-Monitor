export const id = 337;
export const ids = [337];
export const modules = {
  43870: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      C: () => be,
      F: () => oe,
      H: () => ve,
      J: () => Ee,
      M: () => we,
      P: () => Je,
      T: () => Ie,
      X: () => fe,
      _: () => Ae,
      b: () => ie,
      c: () => Ge,
      d: () => ke,
      e: () => Oe,
      h: () => De,
      l: () => Te,
      m: () => We,
      q: () => ge,
      r: () => pe,
      v: () => Ue,
      z: () => ne
    });
    var Me = Ne(1889),
      qe = Ne(29),
      ye = Ne(1663),
      Ye = Ne(4223),
      te = Ne(7721),
      le = Ne(7832),
      se = Ne(6456);
    let Qe, xe = !1,
      Re = !1,
      Le = !1,
      me = !1;
    const he = 1300,
      ue = 3e3;
    let He = 0,
      Xe = !1,
      de = !1,
      Ve = 0;
    const Fe = 2;
    let Se = !1,
      Ze = !1,
      je = !1;
    const Ke = new Set,
      ze = new Set;

    function We() {
      return xe
    }

    function ke() {
      return de
    }

    function De() {
      return je
    }

    function Je() {
      return (0, ye.E)() && !je
    }

    function ve(ee) {
      let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ee !== je) {
        je = ee;
        for (const ee of [...ze]) ee(je);
        Pe && fe()
      }
    }

    function pe(ee) {
      return ze.add(ee), () => {
        ze.delete(ee)
      }
    }

    function Ae() {
      (0, te.i)(Ye.u.Menu, (0, ye.E)() ? 0 : Ye.u.Menu)
    }

    function ne() {
      de = !1, Ve = 0, Ae(), fe()
    }

    function Ue(ee) {
      return Ke.add(ee), () => {
        Ke.delete(ee)
      }
    }

    function we(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      Re = !1, ee !== xe && (xe = ee, me = !1, clearTimeout(Qe), Le = !xe && Se, xe ? (Xe = !1, de = !1, Ve = 0) : Je() && !Se && (de = !0), Se = !1, xe && !Je() && ae(), eP(Pe), Le && fe())
    }

    function Ee(ee) {
      Ze = ee
    }

    function Te() {
      return Ze
    }

    function oe(ee) {
      ee !== Xe && (Xe = ee, ee || fe())
    }

    function ge() {
      Re = !1, me || !0 !== (0, se.i)() || (me = !0, clearTimeout(Qe), Qe = setTimeout(re, he))
    }

    function Ge() {
      return (!Re || performance.now() - He > ue) && (Re = (0, le.E)().lockPointer(), He = performance.now()), Re
    }

    function re() {
      Be() && Ce() && Ge()
    }

    function Be() {
      return Je() && !xe && !Xe && !Ze && !(0, Me.j)()
    }

    function Ce() {
      return Le && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, se.d)()
    }

    function fe() {
      Je() ? Be() && !de && Ce() && Ge() : xe && !Se && ae()
    }

    function Ie() {
      de ? (0, se.g)() ? ce() : Ve = Fe : fe()
    }

    function ie() {
      Ve > 0 && 0 === --Ve && ce()
    }

    function Oe() {
      Ve = 0
    }

    function ce() {
      Be() && !0 === (0, se.i)() && Ge()
    }

    function ae() {
      Se = !0, (0, le.E)().unlockPointer()
    }

    function be() {
      Re = !1, Le = !1, me = !1, clearTimeout(Qe), Xe = !1, Ze = !1, de = !1, Ve = 0, Se = !1;
      const ee = xe;
      xe = !1, ee && eP(performance.now())
    }

    function eP(ee) {
      for (const Pe of [...Ke]) Pe(xe, ee);
      qe.l.Dx("pointerLockUpdate", xe)
    }
  },
  42504: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => he,
      e: () => ue,
      i: () => He,
      m: () => Qe,
      o: () => me,
      p: () => Re,
      q: () => se,
      r: () => Le,
      v: () => xe
    });
    var Me = Ne(41098);
    const qe = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let ye = null,
      Ye = null,
      te = null,
      le = qe;

    function se(ee) {
      ye = ee
    }

    function Qe() {
      return ye
    }

    function xe(ee) {
      Ye = ee, le = null === ee ? qe : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe
    }

    function Re() {
      return Ye
    }

    function Le(ee) {
      te = ee
    }

    function me() {
      return te
    }

    function he() {
      var ee, Pe;
      return !0 === (null === (ee = Ye) || void 0 === ee || null === (Pe = ee.currentViewer) || void 0 === Pe ? void 0 : Pe.inPlayback)
    }

    function ue(ee, Pe, Ne) {
      let qe = "off";
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.recording) ? qe = "rec" : Pe ? qe = "busy" : !0 === (null === ee || void 0 === ee ? void 0 : ee.clipping) && (qe = "clip"), "off" === qe && 0 === Ne ? null : {
        recState: qe,
        recorderMiB: Math.round(Ne / Me.d)
      }
    }

    function He() {
      var ee, Pe;
      return ue(null !== (ee = null === (Pe = Ye) || void 0 === Pe ? void 0 : Pe.recorder.current) && void 0 !== ee ? ee : null, le.busy(), le.memoryBytes())
    }
  },
  43677: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      $: () => He,
      B: () => Ke,
      D: () => Ze,
      F: () => De,
      G: () => Ve,
      I: () => Fe,
      L: () => ue,
      O: () => ze,
      R: () => ve,
      U: () => me,
      V: () => we,
      Y: () => Xe,
      ab: () => de,
      db: () => Se,
      e: () => qe,
      h: () => Ae,
      i: () => pe,
      m: () => Je,
      o: () => Le,
      q: () => he,
      r: () => ke,
      s: () => Ue,
      t: () => je,
      w: () => ne,
      x: () => We
    });
    var Me = Ne(3928);
    const qe = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      CreatorPurchaseAnswer: 99,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function ye(ee, Pe) {
      return !ArrayBuffer.isView(ee) || ee instanceof DataView ? Array.isArray(ee) ? ee.map((ee => Pe(ee))) : ee : Array.from(ee, (ee => Pe(ee)))
    }

    function Ye(ee) {
      if ("string" !== typeof ee) return ee;
      for (let Pe = 0; Pe < ee.length; Pe++) {
        const Ne = ee.charCodeAt(Pe);
        if (Ne >= 55296 && Ne <= 57343) return le.decode(te.encode(ee))
      }
      return ee
    }
    const te = new TextEncoder,
      le = new TextDecoder;

    function se(ee) {
      return ee
    }
    let Qe;

    function xe(ee) {
      return null === ee || "object" !== typeof ee ? ee : [Ye(ee.policy), Ye(ee.sY)]
    }

    function Re(ee) {
      return null === ee || "object" !== typeof ee ? ee : [ye(ee.jP, se), ye(ee.XY, se)]
    }

    function Le(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.Rt), Ye(Pe.Lt)];
      var Pe
    }

    function me(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.id, Pe.accepted];
      var Pe
    }

    function he(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.Aq, Ye(Pe.nq), Pe.Uq, Ye(Pe.Tq), Pe.rq, Pe.Bq, Pe.jt, Ye(Pe.Kt), Ye(Pe.zt)];
      var Pe
    }

    function ue(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Qt, se), Pe.xt];
      var Pe
    }

    function He(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Xx, (ee => Ye(ee))), Ye(Pe.Vx), Pe.Fx];
      var Pe
    }

    function Xe(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Ct, se), Ye(Pe.ft), Ye(Pe.Ot), Pe.ct];
      var Pe
    }

    function de(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.KN), Ye(Pe.zN)];
      var Pe
    }

    function Ve(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.zx)];
      var Pe
    }

    function Fe(ee) {
      return Ye(ee)
    }

    function Se(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.xY), Ye(Pe.RY), Ye(Pe.policy), Ye(Pe.sY), ye(Pe.LY, (ee => Ye(ee)))];
      var Pe
    }

    function Ze(ee) {
      return xe(ee)
    }

    function je(ee) {
      return xe(ee)
    }

    function Ke(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.vQ)];
      var Pe
    }

    function ze(ee) {
      return ee
    }

    function We(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.Wx), Ye(Pe.kx)];
      var Pe
    }

    function ke(ee) {
      return Ye(ee)
    }

    function De(ee) {
      return Re(ee)
    }

    function Je(ee) {
      return Re(ee)
    }

    function ve(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.TQ)];
      var Pe
    }

    function pe(ee) {
      return (Qe ??= (0, Me.g)().map((ee => ee.name)), Qe).map((Pe => {
        return "string" === typeof(Ne = ee[Pe]) ? Ye(Ne) : ye(Ne, se);
        var Ne
      }))
    }

    function Ae(ee) {
      return Ye(ee)
    }

    function ne(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.xl), Ye(Pe.Rl)];
      var Pe
    }

    function Ue(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.pQ), Pe.accepted, Pe.AQ];
      var Pe
    }

    function we(ee) {
      return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.Qx, Pe.Rx, Pe.Lx];
      var Pe
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);