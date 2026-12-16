export const id = 335;
export const ids = [335];
export const modules = {
  44377: (II, JI, iI) => {
    iI.d(JI, {
      B: () => WI,
      D: () => oI,
      G: () => jI,
      I: () => BI,
      K: () => SI,
      N: () => bI,
      R: () => sI,
      V: () => fI,
      W: () => VI,
      _: () => QI,
      bb: () => RI,
      c: () => UI,
      f: () => dI,
      fb: () => GI,
      j: () => NI,
      k: () => lI,
      o: () => AI,
      q: () => tI,
      u: () => FI,
      x: () => TI
    });
    var pI = iI(1928),
      rI = iI(19),
      mI = iI(1680),
      EI = iI(4343),
      gI = iI(7724),
      wI = iI(7844),
      MI = iI(6477);
    let uI, xI = !1,
      kI = !1,
      eI = !1,
      PI = !1;
    const DI = 1300,
      LI = 3e3;
    let XI = 0,
      HI = !1,
      qI = !1,
      hI = 0;
    const ZI = 2;
    let KI = !1,
      yI = !1,
      cI = !1;
    const nI = new Set,
      CI = new Set;

    function FI() {
      return xI
    }

    function NI() {
      return qI
    }

    function AI() {
      return cI
    }

    function VI() {
      return (0, mI.y)() && !cI
    }

    function bI(II) {
      let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (II !== cI) {
        cI = II;
        for (const II of [...CI]) II(cI);
        JI && RI()
      }
    }

    function WI(II) {
      return CI.add(II), () => {
        CI.delete(II)
      }
    }

    function GI() {
      (0, gI.i)(EI.t.Menu, (0, mI.y)() ? 0 : EI.t.Menu)
    }

    function jI() {
      qI = !1, hI = 0, GI(), RI()
    }

    function oI(II) {
      return nI.add(II), () => {
        nI.delete(II)
      }
    }

    function fI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      kI = !1, II !== xI && (xI = II, PI = !1, clearTimeout(uI), eI = !xI && KI, xI ? (HI = !1, qI = !1, hI = 0) : VI() && !KI && (qI = !0), KI = !1, xI && !VI() && zI(), IJ(JI), eI && RI())
    }

    function sI(II) {
      yI = II
    }

    function tI() {
      return yI
    }

    function SI(II) {
      II !== HI && (HI = II, II || RI())
    }

    function TI() {
      kI = !1, PI || !0 !== (0, MI.j)() || (PI = !0, clearTimeout(uI), uI = setTimeout(aI, DI))
    }

    function dI() {
      return (!kI || performance.now() - XI > LI) && (kI = (0, wI.J)().lockPointer(), XI = performance.now()), kI
    }

    function aI() {
      OI() && YI() && dI()
    }

    function OI() {
      return VI() && !xI && !HI && !yI && !(0, pI.l)()
    }

    function YI() {
      return eI && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, MI.e)()
    }

    function RI() {
      VI() ? OI() && !qI && YI() && dI() : xI && !KI && zI()
    }

    function QI() {
      qI ? (0, MI.g)() ? vI() : hI = ZI : RI()
    }

    function UI() {
      hI > 0 && 0 === --hI && vI()
    }

    function lI() {
      hI = 0
    }

    function vI() {
      OI() && !0 === (0, MI.j)() && dI()
    }

    function zI() {
      KI = !0, (0, wI.J)().unlockPointer()
    }

    function BI() {
      kI = !1, eI = !1, PI = !1, clearTimeout(uI), HI = !1, yI = !1, qI = !1, hI = 0, KI = !1;
      const II = xI;
      xI = !1, II && IJ(performance.now())
    }

    function IJ(II) {
      for (const JI of [...nI]) JI(xI, II);
      rI.p.Mx("pointerLockUpdate", xI)
    }
  },
  42936: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI,
      f: () => gI,
      i: () => xI,
      k: () => MI,
      o: () => EI,
      q: () => uI,
      u: () => wI
    });
    let pI = null,
      rI = null,
      mI = null;

    function EI(II) {
      pI = II
    }

    function gI() {
      return pI
    }

    function wI(II) {
      rI = II
    }

    function MI() {
      return rI
    }

    function uI(II) {
      mI = II
    }

    function xI() {
      return mI
    }

    function kI() {
      var II, JI;
      return !0 === (null === (II = rI) || void 0 === II || null === (JI = II.currentViewer) || void 0 === JI ? void 0 : JI.inPlayback)
    }
  },
  44191: (II, JI, iI) => {
    iI.d(JI, {
      A: () => FI,
      E: () => nI,
      F: () => yI,
      J: () => AI,
      K: () => hI,
      N: () => ZI,
      O: () => LI,
      Q: () => CI,
      T: () => bI,
      U: () => PI,
      V: () => oI,
      Z: () => HI,
      ab: () => XI,
      c: () => rI,
      db: () => qI,
      g: () => GI,
      hb: () => KI,
      j: () => WI,
      n: () => VI,
      o: () => eI,
      p: () => DI,
      r: () => NI,
      u: () => cI,
      x: () => jI
    });
    var pI = iI(3996);
    const rI = {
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
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function mI(II, JI) {
      return !ArrayBuffer.isView(II) || II instanceof DataView ? Array.isArray(II) ? II.map((II => JI(II))) : II : Array.from(II, (II => JI(II)))
    }

    function EI(II) {
      if ("string" !== typeof II) return II;
      for (let JI = 0; JI < II.length; JI++) {
        const iI = II.charCodeAt(JI);
        if (iI >= 55296 && iI <= 57343) return wI.decode(gI.encode(II))
      }
      return II
    }
    const gI = new TextEncoder,
      wI = new TextDecoder;

    function MI(II) {
      return II
    }
    let uI;

    function xI(II) {
      return null === II || "object" !== typeof II ? II : [EI(II.policy), EI(II.SE)]
    }

    function kI(II) {
      return null === II || "object" !== typeof II ? II : [mI(II.LI, MI), mI(II.mu, MI)]
    }

    function eI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.ME), EI(JI.uE)];
      var JI
    }

    function PI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [JI.id, JI.Rg];
      var JI
    }

    function DI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [JI.yp, EI(JI.cp), JI.np, EI(JI.Np), JI.Wp, JI.Gp, JI.Sg, EI(JI.Tg), EI(JI.dg)];
      var JI
    }

    function LI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [mI(JI.LE, MI), JI.XE];
      var JI
    }

    function XI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [mI(JI.EE, (II => EI(II))), EI(JI.gE), JI.wE];
      var JI
    }

    function HI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [mI(JI.WE, MI), EI(JI.GE), EI(JI.jE), JI.oE];
      var JI
    }

    function qI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.EI), EI(JI.gI)];
      var JI
    }

    function hI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.ag)];
      var JI
    }

    function ZI(II) {
      return EI(II)
    }

    function KI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.xu), EI(JI.ku), EI(JI.policy), EI(JI.SE), mI(JI.eu, (II => EI(II)))];
      var JI
    }

    function yI(II) {
      return xI(II)
    }

    function cI(II) {
      return xI(II)
    }

    function nI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.Qg)];
      var JI
    }

    function CI(II) {
      return II
    }

    function FI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.Hg), EI(JI.qg)];
      var JI
    }

    function NI(II) {
      return EI(II)
    }

    function AI(II) {
      return kI(II)
    }

    function VI(II) {
      return kI(II)
    }

    function bI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.ru)];
      var JI
    }

    function WI(II) {
      return (uI ??= (0, pI.h)().map((II => II.name)), uI).map((JI => {
        return "string" === typeof(iI = II[JI]) ? EI(iI) : mI(iI, MI);
        var iI
      }))
    }

    function GI(II) {
      return EI(II)
    }

    function jI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.KE), EI(JI.yE)];
      var JI
    }

    function oI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [JI.Cg, JI.Fg, JI.Ng];
      var JI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);