export const id = 337;
export const ids = [337];
export const modules = {
  44302: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => IU,
      F: () => dU,
      J: () => iU,
      M: () => ZU,
      O: () => VU,
      P: () => hU,
      R: () => BU,
      S: () => bU,
      U: () => sU,
      V: () => YU,
      d: () => MU,
      h: () => QU,
      j: () => oU,
      m: () => xU,
      o: () => EU,
      p: () => yU,
      q: () => XU,
      u: () => gU,
      v: () => rU,
      x: () => GU
    });
    var nU = eU(1908),
      FU = eU(22),
      OU = eU(1666),
      pU = eU(4301),
      KU = eU(7849),
      TU = eU(7950),
      wU = eU(6590);
    let qU, uU = !1,
      AU = !1,
      lU = !1,
      JU = !1;
    const WU = 1300,
      aU = 3e3;
    let zU = 0,
      fU = !1,
      tU = !1,
      HU = 0;
    const DU = 2;
    let RU = !1,
      LU = !1,
      SU = !1;
    const cU = new Set,
      NU = new Set;

    function XU() {
      return uU
    }

    function oU() {
      return tU
    }

    function EU() {
      return SU
    }

    function BU() {
      return (0, OU.C)() && !SU
    }

    function ZU(UU) {
      let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (UU !== SU) {
        SU = UU;
        for (const UU of [...NU]) UU(SU);
        jU && sU()
      }
    }

    function rU(UU) {
      return NU.add(UU), () => {
        NU.delete(UU)
      }
    }

    function YU() {
      (0, KU.g)(pU.x.Menu, (0, OU.C)() ? 0 : pU.x.Menu)
    }

    function IU() {
      tU = !1, HU = 0, YU(), sU()
    }

    function GU(UU) {
      return cU.add(UU), () => {
        cU.delete(UU)
      }
    }

    function hU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      AU = !1, UU !== uU && (uU = UU, JU = !1, clearTimeout(qU), lU = !uU && RU, uU ? (fU = !1, tU = !1, HU = 0) : BU() && !RU && (tU = !0), RU = !1, uU && !BU() && PU(), Uj(jU), lU && sU())
    }

    function VU(UU) {
      LU = UU
    }

    function yU() {
      return LU
    }

    function iU(UU) {
      UU !== fU && (fU = UU, UU || sU())
    }

    function gU() {
      AU = !1, JU || !0 !== (0, wU.h)() || (JU = !0, clearTimeout(qU), qU = setTimeout(CU, WU))
    }

    function QU() {
      return (!AU || performance.now() - zU > aU) && (AU = (0, TU.J)().lockPointer(), zU = performance.now()), AU
    }

    function CU() {
      mU() && kU() && QU()
    }

    function mU() {
      return BU() && !uU && !fU && !LU && !(0, nU.m)()
    }

    function kU() {
      return lU && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, wU.d)()
    }

    function sU() {
      BU() ? mU() && !tU && kU() && QU() : uU && !RU && PU()
    }

    function bU() {
      tU ? (0, wU.g)() ? vU() : HU = DU : sU()
    }

    function MU() {
      HU > 0 && 0 === --HU && vU()
    }

    function xU() {
      HU = 0
    }

    function vU() {
      mU() && !0 === (0, wU.h)() && QU()
    }

    function PU() {
      RU = !0, (0, TU.J)().unlockPointer()
    }

    function dU() {
      AU = !1, lU = !1, JU = !1, clearTimeout(qU), fU = !1, LU = !1, tU = !1, HU = 0, RU = !1;
      const UU = uU;
      uU = !1, UU && Uj(performance.now())
    }

    function Uj(UU) {
      for (const jU of [...cU]) jU(uU, UU);
      FU.m.Au("pointerLockUpdate", uU)
    }
  },
  42910: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => WU,
      g: () => aU,
      j: () => zU,
      m: () => qU,
      p: () => JU,
      q: () => AU,
      s: () => wU,
      v: () => lU,
      x: () => uU
    });
    var nU = eU(41587);
    const FU = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let OU = null,
      pU = null,
      KU = null,
      TU = FU;

    function wU(UU) {
      OU = UU
    }

    function qU() {
      return OU
    }

    function uU(UU) {
      pU = UU, TU = null === UU ? FU : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU
    }

    function AU() {
      return pU
    }

    function lU(UU) {
      KU = UU
    }

    function JU() {
      return KU
    }

    function WU() {
      var UU, jU;
      return !0 === (null === (UU = pU) || void 0 === UU || null === (jU = UU.currentViewer) || void 0 === jU ? void 0 : jU.inPlayback)
    }

    function aU(UU, jU, eU) {
      let FU = "off";
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.recording) ? FU = "rec" : jU ? FU = "busy" : !0 === (null === UU || void 0 === UU ? void 0 : UU.clipping) && (FU = "clip"), "off" === FU && 0 === eU ? null : {
        recState: FU,
        recorderMiB: Math.round(eU / nU.g)
      }
    }

    function zU() {
      var UU, jU;
      return aU(null !== (UU = null === (jU = pU) || void 0 === jU ? void 0 : jU.recorder.current) && void 0 !== UU ? UU : null, TU.busy(), TU.memoryBytes())
    }
  },
  44141: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => SU,
      F: () => IU,
      J: () => XU,
      L: () => cU,
      P: () => LU,
      S: () => EU,
      T: () => HU,
      V: () => DU,
      W: () => aU,
      _: () => NU,
      ab: () => ZU,
      b: () => FU,
      d: () => YU,
      db: () => JU,
      g: () => rU,
      hb: () => hU,
      ib: () => fU,
      k: () => BU,
      lb: () => zU,
      n: () => lU,
      ob: () => tU,
      pb: () => RU,
      r: () => WU,
      v: () => oU,
      y: () => GU
    });
    var nU = eU(3965);
    const FU = {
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

    function OU(UU, jU) {
      return !ArrayBuffer.isView(UU) || UU instanceof DataView ? Array.isArray(UU) ? UU.map((UU => jU(UU))) : UU : Array.from(UU, (UU => jU(UU)))
    }

    function pU(UU) {
      if ("string" !== typeof UU) return UU;
      for (let jU = 0; jU < UU.length; jU++) {
        const eU = UU.charCodeAt(jU);
        if (eU >= 55296 && eU <= 57343) return TU.decode(KU.encode(UU))
      }
      return UU
    }
    const KU = new TextEncoder,
      TU = new TextDecoder;

    function wU(UU) {
      return UU
    }
    let qU;

    function uU(UU) {
      return null === UU || "object" !== typeof UU ? UU : [pU(UU.policy), pU(UU.XK)]
    }

    function AU(UU) {
      return null === UU || "object" !== typeof UU ? UU : [OU(UU.Be, wU), OU(UU.Xp, wU)]
    }

    function lU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.DK), pU(jU.RK)];
      var jU
    }

    function JU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [jU.id, jU.accepted];
      var jU
    }

    function WU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [jU.Zn, pU(jU.rn), jU.Yn, pU(jU.Vn), jU.Cn, jU.mn, jU.Eq, pU(jU.Bq), pU(jU.Zq)];
      var jU
    }

    function aU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [OU(jU.gq, wU), jU.Qq];
      var jU
    }

    function zU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [OU(jU.tp, (UU => pU(UU))), pU(jU.Hp), jU.Dp];
      var jU
    }

    function fU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [OU(jU.wK, wU), pU(jU.qK), pU(jU.uK), jU.AK];
      var jU
    }

    function tU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.Zj), pU(jU.rj)];
      var jU
    }

    function HU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.Ew)];
      var jU
    }

    function DU(UU) {
      return pU(UU)
    }

    function RU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.Uq), pU(jU.jq), pU(jU.policy), pU(jU.XK), OU(jU.eq, (UU => pU(UU)))];
      var jU
    }

    function LU(UU) {
      return uU(UU)
    }

    function SU(UU) {
      return uU(UU)
    }

    function cU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.zq)];
      var jU
    }

    function NU(UU) {
      return UU
    }

    function XU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.Ip), pU(jU.Gp)];
      var jU
    }

    function oU(UU) {
      return pU(UU)
    }

    function EU(UU) {
      return AU(UU)
    }

    function BU(UU) {
      return AU(UU)
    }

    function ZU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.mw)];
      var jU
    }

    function rU(UU) {
      return (qU ??= (0, nU.e)().map((UU => UU.name)), qU).map((jU => {
        return "string" === typeof(eU = UU[jU]) ? pU(eU) : OU(eU, wU);
        var eU
      }))
    }

    function YU(UU) {
      return pU(UU)
    }

    function IU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.tq), pU(jU.Hq)];
      var jU
    }

    function GU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.mp), jU.accepted, jU.kp];
      var jU
    }

    function hU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [jU.gp, jU.Qp, jU.Cp];
      var jU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);