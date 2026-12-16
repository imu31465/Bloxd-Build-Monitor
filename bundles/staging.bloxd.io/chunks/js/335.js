export const id = 335;
export const ids = [335];
export const modules = {
  43840: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => kw,
      B: () => iw,
      D: () => wP,
      G: () => Cw,
      J: () => zw,
      N: () => Gw,
      O: () => xw,
      R: () => Bw,
      T: () => rw,
      W: () => Vw,
      X: () => Sw,
      b: () => Iw,
      d: () => Rw,
      h: () => mw,
      l: () => Xw,
      n: () => fw,
      p: () => vw,
      s: () => Mw,
      u: () => yw,
      y: () => Yw
    });
    var Fw = Uw(1869),
      Dw = Uw(25),
      uw = Uw(1632),
      jw = Uw(4302),
      pw = Uw(7651),
      ow = Uw(7761),
      Lw = Uw(6358);
    let Kw, tw = !1,
      ew = !1,
      Qw = !1,
      hw = !1;
    const Ew = 1300,
      Zw = 3e3;
    let gw = 0,
      Ww = !1,
      nw = !1,
      sw = 0;
    const aw = 2;
    let Aw = !1,
      lw = !1,
      dw = !1;
    const Hw = new Set,
      qw = new Set;

    function Mw() {
      return tw
    }

    function mw() {
      return nw
    }

    function fw() {
      return dw
    }

    function Bw() {
      return (0, uw.A)() && !dw
    }

    function zw(ww) {
      let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ww !== dw) {
        dw = ww;
        for (const ww of [...qw]) ww(dw);
        Pw && Vw()
      }
    }

    function Yw(ww) {
      return qw.add(ww), () => {
        qw.delete(ww)
      }
    }

    function Sw() {
      (0, pw.f)(jw.z.Menu, (0, uw.A)() ? 0 : jw.z.Menu)
    }

    function iw() {
      nw = !1, sw = 0, Sw(), Vw()
    }

    function kw(ww) {
      return Hw.add(ww), () => {
        Hw.delete(ww)
      }
    }

    function xw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      ew = !1, ww !== tw && (tw = ww, hw = !1, clearTimeout(Kw), Qw = !tw && Aw, tw ? (Ww = !1, nw = !1, sw = 0) : Bw() && !Aw && (nw = !0), Aw = !1, tw && !Bw() && bw(), PP(Pw), Qw && Vw())
    }

    function Gw(ww) {
      lw = ww
    }

    function vw() {
      return lw
    }

    function Cw(ww) {
      ww !== Ww && (Ww = ww, ww || Vw())
    }

    function yw() {
      ew = !1, hw || !0 !== (0, Lw.h)() || (hw = !0, clearTimeout(Kw), Kw = setTimeout(Ow, Ew))
    }

    function Rw() {
      return (!ew || performance.now() - gw > Zw) && (ew = (0, ow.E)().lockPointer(), gw = performance.now()), ew
    }

    function Ow() {
      Tw() && Jw() && Rw()
    }

    function Tw() {
      return Bw() && !tw && !Ww && !lw && !(0, Fw.j)()
    }

    function Jw() {
      return Qw && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Lw.d)()
    }

    function Vw() {
      Bw() ? Tw() && !nw && Jw() && Rw() : tw && !Aw && bw()
    }

    function rw() {
      nw ? (0, Lw.e)() ? Nw() : sw = aw : Vw()
    }

    function Iw() {
      sw > 0 && 0 === --sw && Nw()
    }

    function Xw() {
      sw = 0
    }

    function Nw() {
      Tw() && !0 === (0, Lw.h)() && Rw()
    }

    function bw() {
      Aw = !0, (0, ow.E)().unlockPointer()
    }

    function wP() {
      ew = !1, Qw = !1, hw = !1, clearTimeout(Kw), Ww = !1, lw = !1, nw = !1, sw = 0, Aw = !1;
      const ww = tw;
      tw = !1, ww && PP(performance.now())
    }

    function PP(ww) {
      for (const Pw of [...Hw]) Pw(tw, ww);
      Dw.l.Kt("pointerLockUpdate", tw)
    }
  },
  42466: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ew,
      g: () => pw,
      k: () => tw,
      m: () => Lw,
      q: () => jw,
      r: () => Kw,
      u: () => ow
    });
    let Fw = null,
      Dw = null,
      uw = null;

    function jw(ww) {
      Fw = ww
    }

    function pw() {
      return Fw
    }

    function ow(ww) {
      Dw = ww
    }

    function Lw() {
      return Dw
    }

    function Kw(ww) {
      uw = ww
    }

    function tw() {
      return uw
    }

    function ew() {
      var ww, Pw;
      return !0 === (null === (ww = Dw) || void 0 === ww || null === (Pw = ww.currentViewer) || void 0 === Pw ? void 0 : Pw.inPlayback)
    }
  },
  43668: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      $: () => gw,
      B: () => lw,
      E: () => fw,
      G: () => sw,
      K: () => aw,
      M: () => Zw,
      O: () => qw,
      R: () => zw,
      U: () => hw,
      Y: () => kw,
      _: () => Ww,
      b: () => Dw,
      bb: () => nw,
      db: () => Aw,
      e: () => Sw,
      i: () => Yw,
      k: () => Bw,
      l: () => Qw,
      o: () => Ew,
      q: () => mw,
      t: () => dw,
      v: () => iw,
      x: () => Mw,
      z: () => Hw
    });
    var Fw = Uw(3976);
    const Dw = {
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

    function uw(ww, Pw) {
      return !ArrayBuffer.isView(ww) || ww instanceof DataView ? Array.isArray(ww) ? ww.map((ww => Pw(ww))) : ww : Array.from(ww, (ww => Pw(ww)))
    }

    function jw(ww) {
      if ("string" !== typeof ww) return ww;
      for (let Pw = 0; Pw < ww.length; Pw++) {
        const Uw = ww.charCodeAt(Pw);
        if (Uw >= 55296 && Uw <= 57343) return ow.decode(pw.encode(ww))
      }
      return ww
    }
    const pw = new TextEncoder,
      ow = new TextDecoder;

    function Lw(ww) {
      return ww
    }
    let Kw;

    function tw(ww) {
      return null === ww || "object" !== typeof ww ? ww : [jw(ww.policy), jw(ww.zj)]
    }

    function ew(ww) {
      return null === ww || "object" !== typeof ww ? ww : [uw(ww.Ew, Lw), uw(ww.pK, Lw)]
    }

    function Qw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.Uj), jw(Pw.Fj)];
      var Pw
    }

    function hw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [Pw.id, Pw.Gp];
      var Pw
    }

    function Ew(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [Pw.sF, jw(Pw.aF), Pw.AF, jw(Pw.HF), Pw.fF, Pw.BF, Pw.Bp, jw(Pw.zp), jw(Pw.Yp)];
      var Pw
    }

    function Zw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [uw(Pw.Lj, Lw), Pw.Kj];
      var Pw
    }

    function gw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [uw(Pw.bu, (ww => jw(ww))), jw(Pw.wj), Pw.Pj];
      var Pw
    }

    function Ww(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [uw(Pw.dj, Lw), jw(Pw.Hj), jw(Pw.qj), Pw.Mj];
      var Pw
    }

    function nw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.jw), jw(Pw.pw)];
      var Pw
    }

    function sw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.Sp)];
      var Pw
    }

    function aw(ww) {
      return jw(ww)
    }

    function Aw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.QK), jw(Pw.hK), jw(Pw.policy), jw(Pw.zj), uw(Pw.EK, (ww => jw(ww)))];
      var Pw
    }

    function lw(ww) {
      return tw(ww)
    }

    function dw(ww) {
      return tw(ww)
    }

    function Hw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.vp)];
      var Pw
    }

    function qw(ww) {
      return ww
    }

    function Mw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.Lp), jw(Pw.Kp)];
      var Pw
    }

    function mw(ww) {
      return jw(ww)
    }

    function fw(ww) {
      return ew(ww)
    }

    function Bw(ww) {
      return ew(ww)
    }

    function zw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.jK)];
      var Pw
    }

    function Yw(ww) {
      return (Kw ??= (0, Fw.g)().map((ww => ww.name)), Kw).map((Pw => {
        return "string" === typeof(Uw = ww[Pw]) ? jw(Uw) : uw(Uw, Lw);
        var Uw
      }))
    }

    function Sw(ww) {
      return jw(ww)
    }

    function iw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.hj), jw(Pw.Ej)];
      var Pw
    }

    function kw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [Pw.gp, Pw.Wp, Pw.np];
      var Pw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);