export const id = 337;
export const ids = [337];
export const modules = {
  43962: (OO, DO, MO) => {
    MO.d(DO, {
      C: () => cO,
      F: () => WO,
      I: () => lO,
      L: () => NO,
      O: () => nO,
      S: () => rO,
      U: () => YO,
      X: () => qO,
      Y: () => dO,
      ab: () => iO,
      bb: () => oO,
      e: () => vO,
      eb: () => tO,
      gb: () => fO,
      h: () => JO,
      l: () => eO,
      p: () => VO,
      t: () => yO,
      w: () => hO,
      z: () => jO
    });
    var TO = MO(1856),
      SO = MO(18),
      HO = MO(1609),
      IO = MO(4205),
      uO = MO(7615),
      kO = MO(7725),
      aO = MO(6378);
    let QO, LO = !1,
      gO = !1,
      zO = !1,
      EO = !1;
    const PO = 1300,
      xO = 3e3;
    let XO = 0,
      pO = !1,
      wO = !1,
      CO = 0;
    const ZO = 2;
    let KO = !1,
      UO = !1,
      sO = !1;
    const AO = new Set,
      RO = new Set;

    function jO() {
      return LO
    }

    function eO() {
      return wO
    }

    function yO() {
      return sO
    }

    function iO() {
      return (0, HO.t)() && !sO
    }

    function YO(OO) {
      let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (OO !== sO) {
        sO = OO;
        for (const OO of [...RO]) OO(sO);
        DO && tO()
      }
    }

    function WO(OO) {
      return RO.add(OO), () => {
        RO.delete(OO)
      }
    }

    function fO() {
      (0, uO.k)(IO.w.Menu, (0, HO.t)() ? 0 : IO.w.Menu)
    }

    function NO() {
      wO = !1, CO = 0, fO(), tO()
    }

    function lO(OO) {
      return AO.add(OO), () => {
        AO.delete(OO)
      }
    }

    function dO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      gO = !1, OO !== LO && (LO = OO, EO = !1, clearTimeout(QO), zO = !LO && KO, LO ? (pO = !1, wO = !1, CO = 0) : iO() && !KO && (wO = !0), KO = !1, LO && !iO() && GO(), OD(DO), zO && tO())
    }

    function qO(OO) {
      UO = OO
    }

    function hO() {
      return UO
    }

    function rO(OO) {
      OO !== pO && (pO = OO, OO || tO())
    }

    function cO() {
      gO = !1, EO || !0 !== (0, aO.l)() || (EO = !0, clearTimeout(QO), QO = setTimeout(BO, PO))
    }

    function JO() {
      return (!gO || performance.now() - XO > xO) && (gO = (0, kO.F)().lockPointer(), XO = performance.now()), gO
    }

    function BO() {
      mO() && FO() && JO()
    }

    function mO() {
      return iO() && !LO && !pO && !UO && !(0, TO.m)()
    }

    function FO() {
      return zO && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, aO.d)()
    }

    function tO() {
      iO() ? mO() && !wO && FO() && JO() : LO && !KO && GO()
    }

    function oO() {
      wO ? (0, aO.h)() ? bO() : CO = ZO : tO()
    }

    function vO() {
      CO > 0 && 0 === --CO && bO()
    }

    function VO() {
      CO = 0
    }

    function bO() {
      mO() && !0 === (0, aO.l)() && JO()
    }

    function GO() {
      KO = !0, (0, kO.F)().unlockPointer()
    }

    function nO() {
      gO = !1, zO = !1, EO = !1, clearTimeout(QO), pO = !1, UO = !1, wO = !1, CO = 0, KO = !1;
      const OO = LO;
      LO = !1, OO && OD(performance.now())
    }

    function OD(OO) {
      for (const DO of [...AO]) DO(LO, OO);
      SO.k.kL("pointerLockUpdate", LO)
    }
  },
  42557: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PO,
      c: () => xO,
      f: () => XO,
      j: () => QO,
      l: () => EO,
      p: () => gO,
      s: () => aO,
      u: () => zO,
      x: () => LO
    });
    var TO = MO(41160);
    const SO = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let HO = null,
      IO = null,
      uO = null,
      kO = SO;

    function aO(OO) {
      HO = OO
    }

    function QO() {
      return HO
    }

    function LO(OO) {
      IO = OO, kO = null === OO ? SO : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO
    }

    function gO() {
      return IO
    }

    function zO(OO) {
      uO = OO
    }

    function EO() {
      return uO
    }

    function PO() {
      var OO, DO;
      return !0 === (null === (OO = IO) || void 0 === OO || null === (DO = OO.currentViewer) || void 0 === DO ? void 0 : DO.inPlayback)
    }

    function xO(OO, DO, MO) {
      let SO = "off";
      return !0 === (null === OO || void 0 === OO ? void 0 : OO.recording) ? SO = "rec" : DO ? SO = "busy" : !0 === (null === OO || void 0 === OO ? void 0 : OO.clipping) && (SO = "clip"), "off" === SO && 0 === MO ? null : {
        recState: SO,
        recorderMiB: Math.round(MO / TO.d)
      }
    }

    function XO() {
      var OO, DO;
      return xO(null !== (OO = null === (DO = IO) || void 0 === DO ? void 0 : DO.recorder.current) && void 0 !== OO ? OO : null, kO.busy(), kO.memoryBytes())
    }
  },
  43789: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => NO,
      C: () => jO,
      F: () => AO,
      J: () => UO,
      K: () => yO,
      N: () => CO,
      O: () => ZO,
      R: () => xO,
      V: () => RO,
      Z: () => YO,
      _: () => EO,
      ab: () => dO,
      bb: () => pO,
      cb: () => XO,
      d: () => SO,
      eb: () => wO,
      f: () => fO,
      fb: () => KO,
      g: () => WO,
      h: () => iO,
      l: () => zO,
      n: () => PO,
      r: () => eO,
      v: () => lO,
      x: () => sO
    });
    var TO = MO(3881);
    const SO = {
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

    function HO(OO, DO) {
      return !ArrayBuffer.isView(OO) || OO instanceof DataView ? Array.isArray(OO) ? OO.map((OO => DO(OO))) : OO : Array.from(OO, (OO => DO(OO)))
    }

    function IO(OO) {
      if ("string" !== typeof OO) return OO;
      for (let DO = 0; DO < OO.length; DO++) {
        const MO = OO.charCodeAt(DO);
        if (MO >= 55296 && MO <= 57343) return kO.decode(uO.encode(OO))
      }
      return OO
    }
    const uO = new TextEncoder,
      kO = new TextDecoder;

    function aO(OO) {
      return OO
    }
    let QO;

    function LO(OO) {
      return null === OO || "object" !== typeof OO ? OO : [IO(OO.policy), IO(OO.Ku)]
    }

    function gO(OO) {
      return null === OO || "object" !== typeof OO ? OO : [HO(OO.WM, aO), HO(OO.AI, aO)]
    }

    function zO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.xu), IO(DO.Xu)];
      var DO
    }

    function EO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [DO.id, DO.accepted];
      var DO
    }

    function PO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [DO.sT, IO(DO.AT), DO.RT, IO(DO.yT), DO.fT, DO.NT, DO.sQ, IO(DO.AQ), IO(DO.RQ)];
      var DO
    }

    function xO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [HO(DO.lQ, aO), DO.dQ];
      var DO
    }

    function XO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [HO(DO.XI, (OO => IO(OO))), IO(DO.pI), DO.wI];
      var DO
    }

    function pO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [HO(DO.Su, aO), IO(DO.Hu), IO(DO.Iu), DO.uu];
      var DO
    }

    function wO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.lD), IO(DO.dD)];
      var DO
    }

    function CO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.sa)];
      var DO
    }

    function ZO(OO) {
      return IO(OO)
    }

    function KO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.ta), IO(DO.oa), IO(DO.policy), IO(DO.Ku), HO(DO.va, (OO => IO(OO)))];
      var DO
    }

    function UO(OO) {
      return LO(OO)
    }

    function sO(OO) {
      return LO(OO)
    }

    function AO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.QQ)];
      var DO
    }

    function RO(OO) {
      return OO
    }

    function jO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.YI), IO(DO.WI)];
      var DO
    }

    function eO(OO) {
      return IO(OO)
    }

    function yO(OO) {
      return gO(OO)
    }

    function iO(OO) {
      return gO(OO)
    }

    function YO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.ha)];
      var DO
    }

    function WO(OO) {
      return (QO ??= (0, TO.g)().map((OO => OO.name)), QO).map((DO => {
        return "string" === typeof(MO = OO[DO]) ? IO(MO) : HO(MO, aO);
        var MO
      }))
    }

    function fO(OO) {
      return IO(OO)
    }

    function NO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.gQ), IO(DO.zQ)];
      var DO
    }

    function lO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.rI), DO.accepted, DO.cI];
      var DO
    }

    function dO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [DO.dI, DO.qI, DO.hI];
      var DO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);