export const id = 329;
export const ids = [329];
export const modules = {
  43995: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => mD,
      D: () => YD,
      F: () => ED,
      I: () => AD,
      M: () => RD,
      N: () => iD,
      P: () => ND,
      S: () => MD,
      T: () => TD,
      X: () => OD,
      _: () => lD,
      ab: () => KD,
      e: () => QD,
      h: () => oD,
      l: () => VD,
      n: () => XD,
      p: () => bD,
      r: () => aD,
      v: () => ZD,
      w: () => HD
    });
    var kD = FD(1812),
      sD = FD(22),
      UD = FD(1564),
      xD = FD(4121),
      dD = FD(7563),
      uD = FD(7532),
      pD = FD(6197);
    let zD, jD = !1,
      tD = !1,
      eD = !1,
      yD = !1;
    const hD = 1300,
      rD = 3e3;
    let GD = 0,
      BD = !1,
      LD = !1,
      SD = 0;
    const fD = 2;
    let nD = !1,
      qD = !1,
      ID = !1;
    const cD = new Set,
      CD = new Set;

    function ZD() {
      return jD
    }

    function VD() {
      return LD
    }

    function bD() {
      return ID
    }

    function TD() {
      return (0, UD.B)() && !ID
    }

    function iD(DD) {
      let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (DD !== ID) {
        ID = DD;
        for (const DD of [...CD]) DD(ID);
        JD && lD()
      }
    }

    function mD(DD) {
      return CD.add(DD), () => {
        CD.delete(DD)
      }
    }

    function KD() {
      (0, dD.h)(xD.w.Menu, (0, UD.B)() ? 0 : xD.w.Menu)
    }

    function ED() {
      LD = !1, SD = 0, KD(), lD()
    }

    function YD(DD) {
      return cD.add(DD), () => {
        cD.delete(DD)
      }
    }

    function MD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      tD = !1, DD !== jD && (jD = DD, yD = !1, clearTimeout(zD), eD = !jD && nD, jD ? (BD = !1, LD = !1, SD = 0) : TD() && !nD && (LD = !0), nD = !1, jD && !TD() && WD(), DJ(JD), eD && lD())
    }

    function ND(DD) {
      qD = DD
    }

    function aD() {
      return qD
    }

    function RD(DD) {
      DD !== BD && (BD = DD, DD || lD())
    }

    function HD() {
      tD = !1, yD || !0 !== (0, pD.j)() || (yD = !0, clearTimeout(zD), zD = setTimeout(gD, hD))
    }

    function oD() {
      return (!tD || performance.now() - GD > rD) && (tD = (0, uD.I)().lockPointer(), GD = performance.now()), tD
    }

    function gD() {
      vD() && PD() && oD()
    }

    function vD() {
      return TD() && !jD && !BD && !qD && !(0, kD.j)()
    }

    function PD() {
      return eD && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, pD.e)()
    }

    function lD() {
      TD() ? vD() && !LD && PD() && oD() : jD && !nD && WD()
    }

    function OD() {
      LD ? (0, pD.h)() ? wD() : SD = fD : lD()
    }

    function QD() {
      SD > 0 && 0 === --SD && wD()
    }

    function XD() {
      SD = 0
    }

    function wD() {
      vD() && !0 === (0, pD.j)() && oD()
    }

    function WD() {
      nD = !0, (0, uD.I)().unlockPointer()
    }

    function AD() {
      tD = !1, eD = !1, yD = !1, clearTimeout(zD), BD = !1, qD = !1, LD = !1, SD = 0, nD = !1;
      const DD = jD;
      jD = !1, DD && DJ(performance.now())
    }

    function DJ(DD) {
      for (const JD of [...cD]) JD(jD, DD);
      sD.h.zj("pointerLockUpdate", jD)
    }
  },
  42593: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD,
      e: () => dD,
      h: () => jD,
      k: () => pD,
      o: () => xD,
      q: () => zD,
      t: () => uD
    });
    let kD = null,
      sD = null,
      UD = null;

    function xD(DD) {
      kD = DD
    }

    function dD() {
      return kD
    }

    function uD(DD) {
      sD = DD
    }

    function pD() {
      return sD
    }

    function zD(DD) {
      UD = DD
    }

    function jD() {
      return UD
    }

    function tD() {
      var DD, JD;
      return !0 === (null === (DD = sD) || void 0 === DD || null === (JD = DD.currentViewer) || void 0 === JD ? void 0 : JD.inPlayback)
    }
  },
  43835: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => cD,
      E: () => qD,
      F: () => bD,
      J: () => SD,
      K: () => fD,
      N: () => rD,
      P: () => CD,
      R: () => iD,
      S: () => yD,
      U: () => YD,
      Y: () => BD,
      _: () => GD,
      ab: () => LD,
      cb: () => nD,
      d: () => sD,
      e: () => KD,
      f: () => mD,
      j: () => TD,
      k: () => eD,
      l: () => hD,
      n: () => VD,
      q: () => ID,
      u: () => ED,
      x: () => ZD
    });
    var kD = FD(3816);
    const sD = {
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

    function UD(DD, JD) {
      return !ArrayBuffer.isView(DD) || DD instanceof DataView ? Array.isArray(DD) ? DD.map((DD => JD(DD))) : DD : Array.from(DD, (DD => JD(DD)))
    }

    function xD(DD) {
      if ("string" !== typeof DD) return DD;
      for (let JD = 0; JD < DD.length; JD++) {
        const FD = DD.charCodeAt(JD);
        if (FD >= 55296 && FD <= 57343) return uD.decode(dD.encode(DD))
      }
      return DD
    }
    const dD = new TextEncoder,
      uD = new TextDecoder;

    function pD(DD) {
      return DD
    }
    let zD;

    function jD(DD) {
      return null === DD || "object" !== typeof DD ? DD : [xD(DD.policy), xD(DD.Vz)]
    }

    function tD(DD) {
      return null === DD || "object" !== typeof DD ? DD : [UD(DD.Ys, pD), UD(DD.mu, pD)]
    }

    function eD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.au), xD(JD.Ru)];
      var JD
    }

    function yD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [JD.id, JD.Ix];
      var JD
    }

    function hD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [JD.Ps, xD(JD.ls), JD.Os, xD(JD.ws), JD.FU, JD.kU, JD.Hu, xD(JD.ou), xD(JD.gu)];
      var JD
    }

    function rD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.Nz, pD), JD.az];
      var JD
    }

    function GD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.Xp, (DD => xD(DD))), xD(JD.wp), JD.Wp];
      var JD
    }

    function BD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.dz, pD), xD(JD.uz), xD(JD.pz), JD.zz];
      var JD
    }

    function LD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.BD), xD(JD.LD)];
      var JD
    }

    function SD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Qp)];
      var JD
    }

    function fD(DD) {
      return xD(DD)
    }

    function nD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.oz), xD(JD.gz), xD(JD.policy), xD(JD.Vz), UD(JD.vz, (DD => xD(DD)))];
      var JD
    }

    function qD(DD) {
      return jD(DD)
    }

    function ID(DD) {
      return jD(DD)
    }

    function cD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Ap)];
      var JD
    }

    function CD(DD) {
      return DD
    }

    function ZD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Yz), xD(JD.Mz)];
      var JD
    }

    function VD(DD) {
      return xD(DD)
    }

    function bD(DD) {
      return tD(DD)
    }

    function TD(DD) {
      return tD(DD)
    }

    function iD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.bz)];
      var JD
    }

    function mD(DD) {
      return (zD ??= (0, kD.g)().map((DD => DD.name)), zD).map((JD => {
        return "string" === typeof(FD = DD[JD]) ? xD(FD) : UD(FD, pD);
        var FD
      }))
    }

    function KD(DD) {
      return xD(DD)
    }

    function ED(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Uz), xD(JD.xz)];
      var JD
    }

    function YD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [JD.Eu, JD.Yu, JD.Mu];
      var JD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);