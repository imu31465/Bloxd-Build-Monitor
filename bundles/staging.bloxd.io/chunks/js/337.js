export const id = 337;
export const ids = [337];
export const modules = {
  44058: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => xk,
      E: () => kR,
      I: () => ik,
      K: () => Zk,
      L: () => vk,
      O: () => Nk,
      R: () => Hk,
      U: () => gk,
      Y: () => hk,
      Z: () => Xk,
      b: () => ek,
      c: () => sk,
      d: () => zk,
      h: () => Wk,
      l: () => Fk,
      o: () => fk,
      r: () => pk,
      v: () => Vk,
      x: () => tk,
      z: () => Jk
    });
    var rk = jk(1888),
      Yk = jk(29),
      Qk = jk(1650),
      wk = jk(4281),
      Tk = jk(7683),
      ck = jk(7786),
      yk = jk(6451);
    let Uk, Ak = !1,
      Ck = !1,
      Ek = !1,
      Gk = !1;
    const Lk = 1300,
      Dk = 3e3;
    let bk = 0,
      Bk = !1,
      Ik = !1,
      dk = 0;
    const lk = 2;
    let Sk = !1,
      qk = !1,
      nk = !1;
    const Kk = new Set,
      ak = new Set;

    function pk() {
      return Ak
    }

    function zk() {
      return Ik
    }

    function Fk() {
      return nk
    }

    function Hk() {
      return (0, Qk.A)() && !nk
    }

    function Zk(kk) {
      let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (kk !== nk) {
        nk = kk;
        for (const kk of [...ak]) kk(nk);
        Rk && hk()
      }
    }

    function tk(kk) {
      return ak.add(kk), () => {
        ak.delete(kk)
      }
    }

    function Xk() {
      (0, Tk.e)(wk.w.Menu, (0, Qk.A)() ? 0 : wk.w.Menu)
    }

    function xk() {
      Ik = !1, dk = 0, Xk(), hk()
    }

    function Jk(kk) {
      return Kk.add(kk), () => {
        Kk.delete(kk)
      }
    }

    function Nk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      Ck = !1, kk !== Ak && (Ak = kk, Gk = !1, clearTimeout(Uk), Ek = !Ak && Sk, Ak ? (Bk = !1, Ik = !1, dk = 0) : Hk() && !Sk && (Ik = !0), Sk = !1, Ak && !Hk() && Mk(), RR(Rk), Ek && hk())
    }

    function vk(kk) {
      qk = kk
    }

    function fk() {
      return qk
    }

    function ik(kk) {
      kk !== Bk && (Bk = kk, kk || hk())
    }

    function Vk() {
      Ck = !1, Gk || !0 !== (0, yk.f)() || (Gk = !0, clearTimeout(Uk), Uk = setTimeout(uk, Lk))
    }

    function sk() {
      return (!Ck || performance.now() - bk > Dk) && (Ck = (0, ck.L)().lockPointer(), bk = performance.now()), Ck
    }

    function uk() {
      Pk() && mk() && sk()
    }

    function Pk() {
      return Hk() && !Ak && !Bk && !qk && !(0, rk.l)()
    }

    function mk() {
      return Ek && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, yk.d)()
    }

    function hk() {
      Hk() ? Pk() && !Ik && mk() && sk() : Ak && !Sk && Mk()
    }

    function gk() {
      Ik ? (0, yk.e)() ? Ok() : dk = lk : hk()
    }

    function ek() {
      dk > 0 && 0 === --dk && Ok()
    }

    function Wk() {
      dk = 0
    }

    function Ok() {
      Pk() && !0 === (0, yk.f)() && sk()
    }

    function Mk() {
      Sk = !0, (0, ck.L)().unlockPointer()
    }

    function kR() {
      Ck = !1, Ek = !1, Gk = !1, clearTimeout(Uk), Bk = !1, qk = !1, Ik = !1, dk = 0, Sk = !1;
      const kk = Ak;
      Ak = !1, kk && RR(performance.now())
    }

    function RR(kk) {
      for (const Rk of [...Kk]) Rk(Ak, kk);
      Yk.l.EA("pointerLockUpdate", Ak)
    }
  },
  42742: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => Ak,
      e: () => Lk,
      i: () => Dk,
      l: () => bk,
      n: () => Uk,
      r: () => Gk,
      t: () => Ck,
      w: () => yk,
      y: () => Ek
    });
    var rk = jk(41349);
    const Yk = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Qk = null,
      wk = null,
      Tk = null,
      ck = Yk;

    function yk(kk) {
      Qk = kk
    }

    function Uk() {
      return Qk
    }

    function Ak(kk) {
      wk = kk, ck = null === kk ? Yk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk
    }

    function Ck() {
      return wk
    }

    function Ek(kk) {
      Tk = kk
    }

    function Gk() {
      return Tk
    }

    function Lk() {
      var kk, Rk;
      return !0 === (null === (kk = wk) || void 0 === kk || null === (Rk = kk.currentViewer) || void 0 === Rk ? void 0 : Rk.inPlayback)
    }

    function Dk(kk, Rk, jk) {
      let Yk = "off";
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.recording) ? Yk = "rec" : Rk ? Yk = "busy" : !0 === (null === kk || void 0 === kk ? void 0 : kk.clipping) && (Yk = "clip"), "off" === Yk && 0 === jk ? null : {
        recState: Yk,
        recorderMiB: Math.round(jk / rk.d)
      }
    }

    function bk() {
      var kk, Rk;
      return Dk(null !== (kk = null === (Rk = wk) || void 0 === Rk ? void 0 : Rk.recorder.current) && void 0 !== kk ? kk : null, ck.busy(), ck.memoryBytes())
    }
  },
  43867: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => dk,
      E: () => lk,
      G: () => Dk,
      J: () => ak,
      M: () => Zk,
      Q: () => Gk,
      R: () => Nk,
      S: () => Bk,
      T: () => bk,
      V: () => Ik,
      Z: () => Sk,
      c: () => Yk,
      e: () => Xk,
      f: () => tk,
      h: () => Hk,
      j: () => Ek,
      k: () => Lk,
      m: () => zk,
      p: () => Jk,
      q: () => nk,
      s: () => xk,
      t: () => pk,
      w: () => Kk,
      y: () => qk,
      z: () => Fk
    });
    var rk = jk(3959);
    const Yk = {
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

    function Qk(kk, Rk) {
      return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => Rk(kk))) : kk : Array.from(kk, (kk => Rk(kk)))
    }

    function wk(kk) {
      if ("string" !== typeof kk) return kk;
      for (let Rk = 0; Rk < kk.length; Rk++) {
        const jk = kk.charCodeAt(Rk);
        if (jk >= 55296 && jk <= 57343) return ck.decode(Tk.encode(kk))
      }
      return kk
    }
    const Tk = new TextEncoder,
      ck = new TextDecoder;

    function yk(kk) {
      return kk
    }
    let Uk;

    function Ak(kk) {
      return null === kk || "object" !== typeof kk ? kk : [wk(kk.policy), wk(kk.jw)]
    }

    function Ck(kk) {
      return null === kk || "object" !== typeof kk ? kk : [Qk(kk.BR, yk), Qk(kk.Cw, yk)]
    }

    function Ek(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.TT), wk(Rk.cT)];
      var Rk
    }

    function Gk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.id, Rk.accepted];
      var Rk
    }

    function Lk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.HY, wk(Rk.ZY), Rk.oY, wk(Rk.xY), Rk.fY, Rk.iY, Rk.dT, wk(Rk.lT), wk(Rk.ST)];
      var Rk
    }

    function Dk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.QT, yk), Rk.wT];
      var Rk
    }

    function bk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.rA, (kk => wk(kk))), wk(Rk.YA), Rk.QA];
      var Rk
    }

    function Bk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.vT, yk), wk(Rk.fT), wk(Rk.iT), Rk.VT];
      var Rk
    }

    function Ik(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.lj), wk(Rk.Sj)];
      var Rk
    }

    function dk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.UA)];
      var Rk
    }

    function lk(kk) {
      return wk(kk)
    }

    function Sk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.Yw), wk(Rk.Qw), wk(Rk.policy), wk(Rk.jw), Qk(Rk.ww, (kk => wk(kk)))];
      var Rk
    }

    function qk(kk) {
      return Ak(kk)
    }

    function nk(kk) {
      return Ak(kk)
    }

    function Kk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.dU)];
      var Rk
    }

    function ak(kk) {
      return kk
    }

    function pk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.AA), wk(Rk.CA)];
      var Rk
    }

    function zk(kk) {
      return wk(kk)
    }

    function Fk(kk) {
      return Ck(kk)
    }

    function Hk(kk) {
      return Ck(kk)
    }

    function Zk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.pU)];
      var Rk
    }

    function tk(kk) {
      return (Uk ??= (0, rk.e)().map((kk => kk.name)), Uk).map((Rk => {
        return "string" === typeof(jk = kk[Rk]) ? wk(jk) : Qk(jk, yk);
        var jk
      }))
    }

    function Xk(kk) {
      return wk(kk)
    }

    function xk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.Rc), wk(Rk.jc)];
      var Rk
    }

    function Jk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.lU), Rk.accepted, Rk.SU];
      var Rk
    }

    function Nk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.eU, Rk.WU, Rk.OU];
      var Rk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);