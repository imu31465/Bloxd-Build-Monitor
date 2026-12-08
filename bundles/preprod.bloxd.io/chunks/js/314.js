export const id = 314;
export const ids = [314];
export const modules = {
  43800: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => KR
    });
    const AP = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var fP = RP(71),
      sP = RP(3902),
      SP = RP(1337),
      GP = RP.n(SP),
      lP = RP(16),
      wP = RP(1725),
      IP = RP(36),
      gP = RP(1442),
      jP = RP(40220),
      vP = RP(1781),
      yP = RP(23);
    var zP = RP(42472),
      pP = RP(42465);
    const xP = 2 * Math.PI * 17;

    function LP(PP, JP, RP) {
      const {
        santaMarketMinX: AP,
        santaMarketMinZ: fP,
        santaMarketSize: sP
      } = PP;
      return (0, pP.c)(JP, RP, {
        mapMinX: AP,
        mapMaxX: AP + sP,
        mapMinZ: fP,
        mapMaxZ: fP + sP
      })
    }

    function HP(PP) {
      const JP = 100 / 3;
      return [PP % 3 * JP, Math.floor(PP / 3) * JP]
    }

    function ZP(PP, JP, RP) {
      return function(PP, JP, RP, AP, fP) {
        const sP = RP / 3,
          SP = PP => Math.min(2, Math.max(0, Math.floor(PP / sP)));
        return 3 * SP(fP - JP) + 2 - SP(AP - PP)
      }(PP.santaMarketMinX, PP.santaMarketMinZ, PP.santaMarketSize, JP, RP)
    }
    const nP = "secretSantaDistrictEntered",
      DP = "data-here";
    class TP {
      constructor() {
        this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
      }
      reset() {
        this.here = -1, this.bannerAt = [], this.setBanner(null)
      }
      unbind() {
        this.drawnHere = -1, this.drawnCell = null
      }
      getBanner() {
        return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
      }
      update(PP, JP, RP, AP, fP) {
        const sP = performance.now(),
          SP = 100 / PP.santaMarketSize,
          GP = 4 + .008 * Math.min(1e3, sP - this.lastAt),
          lP = Math.hypot(JP - this.lastLeft, RP - this.lastTop) > GP * SP;
        this.lastLeft = JP, this.lastTop = RP, this.lastAt = sP;
        const wP = lP ? -1 : this.here,
          IP = function(PP, JP, RP, AP, fP) {
            if (PP >= 0) {
              const JP = 100 / 3,
                [sP, SP] = HP(PP);
              if (RP >= sP - fP && RP <= sP + JP + fP && AP >= SP - fP && AP <= SP + JP + fP) return PP
            }
            return JP
          }(wP, AP, JP, RP, 1.5 * SP);
        if (IP !== this.here) {
          var gP, jP;
          this.here = IP;
          const JP = PP.santaMarketDistricts[IP];
          wP >= 0 && sP - (null !== (gP = this.bannerAt[IP]) && void 0 !== gP ? gP : -1 / 0) >= 8e3 ? (this.bannerAt[IP] = sP, this.bannerSeq++, this.setBanner({
            key: JP,
            seq: this.bannerSeq,
            at: sP
          })) : (null === (jP = this.getBanner()) || void 0 === jP ? void 0 : jP.key) !== JP && this.setBanner(null)
        }
        var vP, yP;
        this.here !== this.drawnHere && (null === (vP = this.drawnCell) || void 0 === vP || vP.removeAttribute(DP), this.drawnCell = fP.querySelector(`[data-district="${this.here}"]`), null === (yP = this.drawnCell) || void 0 === yP || yP.setAttribute(DP, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(PP) {
        null === PP && null === this.banner || (this.banner = PP, yP.m.lg(nP, PP))
      }
    }
    const hP = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      aP = ["blend", "clues", "bells", "tree", "coal"],
      YP = "secretSantaGiftedTipNext";
    const iP = "secretSantaTipChanged";
    class WP {
      constructor() {
        this.shown = null, this.count = 0, this.Xf = null, this.hideTimer = null
      }
      Xg(PP) {
        this.clearTimers(), this.Xf = setTimeout((() => {
          var JP;
          this.Xf = null;
          const {
            tip: RP,
            next: AP
          } = function(PP, JP) {
            if ("caught" === PP || "coaled" === PP) return {
              tip: PP,
              next: JP
            };
            const RP = JP % aP.length;
            return {
              tip: aP[RP],
              next: RP + 1
            }
          }(PP, null !== (JP = IP.h.getItem(YP)) && void 0 !== JP ? JP : 0);
          "gifted" === PP && IP.h.setItem(YP, AP), this.showNow(RP)
        }), 700)
      }
      show(PP) {
        this.clearTimers(), this.showNow(PP)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(PP) {
        this.set({
          tip: PP,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(PP) {
        PP !== this.shown && (this.shown = PP, yP.m.lg(iP, PP))
      }
      clearTimers() {
        this.Xf && (clearTimeout(this.Xf), this.Xf = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class mP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = PP, this.minSpanMs = JP, this.element = null, this.animation = null
      }
      bind(PP, JP, RP) {
        this.element = PP, this.run(JP, RP)
      }
      run(PP) {
        var JP;
        let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (JP = this.animation) || void 0 === JP || JP.cancel(), this.animation = null, !this.element || null === PP) return;
        const AP = Math.max(1, RP, this.minSpanMs),
          fP = AP - RP,
          sP = PP => Math.max(0, Math.min(1, PP / AP));
        this.animation = this.element.animate([this.at(sP(Math.max(0, PP) + fP)), this.at(sP(fP))], {
          duration: Math.max(1, PP),
          fill: "forwards"
        })
      }
    }

    function OP() {
      return new mP((PP => ({
        opacity: .5 + .5 * PP
      })), 5e3)
    }
    class rP {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(PP, JP, RP) {
        var AP, fP;
        this.forgetOldRoundTrips(PP);
        const sP = PP - this.lastPressAt;
        if (this.lastPressAt = PP, sP < this.quietMs() || this.awaitingTimedOut(PP) || "idle" !== this.state || RP || PP < this.cooldownUntil || null === JP) return 0;
        const SP = Math.max(0, JP.awaySpeed) * ((null !== (AP = this.averageRoundTrip) && void 0 !== AP ? AP : 300) / 1e3);
        return JP.distance + SP > 5 ? 0 : (this.state = "predicted", this.predictedAt = PP, 500 + (null !== (fP = this.averageRoundTrip) && void 0 !== fP ? fP : 0))
      }
      Xg(PP, JP, RP) {
        const AP = JP > 0 || !RP,
          fP = "predicted" === this.state;
        return RP && (this.cooldownUntil = PP + 1e3), AP && fP ? this.learnRoundTrip(PP, PP - this.predictedAt) : AP && this.awaitingTimedOut(PP) && (this.timedOutPressAt = null), JP > 0 ? (this.state = "confirmed", fP ? null : {
          kind: "start",
          ms: JP
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: RP
        })
      }
      expired(PP) {
        var JP;
        return !("predicted" !== this.state || PP - this.predictedAt < 1200 + (null !== (JP = this.averageRoundTrip) && void 0 !== JP ? JP : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(PP, PP - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var PP;
        const JP = this.recentRoundTrips.reduce(((PP, JP) => {
          let {
            ms: RP
          } = JP;
          return Math.max(PP, RP)
        }), null !== (PP = this.averageRoundTrip) && void 0 !== PP ? PP : 0);
        return Math.max(300, JP > 0 ? 1.5 * JP + 300 : 1e3)
      }
      awaitingTimedOut(PP) {
        return null !== this.timedOutPressAt && PP - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(PP) {
        for (; this.recentRoundTrips.length > 0 && PP - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(PP, JP) {
        const RP = Math.min(2e3, Math.max(0, JP));
        this.averageRoundTrip = null === this.averageRoundTrip ? RP : this.averageRoundTrip + .3 * (RP - this.averageRoundTrip), this.recentRoundTrips.push({
          at: PP,
          ms: RP
        })
      }
    }
    const XP = "secretSantaHudChanged",
      oP = "SecretSantaHudShown",
      NP = "SecretSantaMatchOrFinish",
      cP = "SecretSantaNaughtyLock",
      FP = ["Wrapping", "Naughty", "Cancelled"],
      kP = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0,
        rush: !1,
        rushBannerAt: 0
      };
    class qP {
      constructor(PP) {
        this.onWrapStart = PP, this.view = kP, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new mP((PP => ({
          strokeDashoffset: 1 - PP
        }))), this.targetGlow = OP(), this.circleFade = OP(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new rP, this.district = new TP, this.tips = new WP, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = PP => {
          this.map = PP, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = PP => {
          this.arrow = PP, this.drawnArrow = ""
        }, this.bindCountdown = PP => {
          this.countdown.bind(PP, this.hintMsLeft())
        }, this.bindTargetGlow = PP => {
          this.targetGlow.bind(PP, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = PP => {
          this.circleFade.bind(PP, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = PP => {
          var JP;
          this.stopRing(), this.ring = PP, this.ringFill = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".SecretSantaRingFill")) && void 0 !== JP ? JP : null;
          const RP = this.view.naughtyEndsAt - performance.now();
          PP && RP > 0 && this.runRing("Naughty", RP)
        }, this.bindFlash = PP => {
          var JP;
          null === (JP = this.flashAnimation) || void 0 === JP || JP.cancel(), this.flashAnimation = null, this.flash = PP
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(PP) {
        this.district.reset(), this.tips.clear(), this.lg({
          ...this.view,
          market: PP,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(PP) {
        PP !== this.view.bells && this.lg({
          ...this.view,
          bells: PP
        })
      }
      receiveHint(PP) {
        const JP = this.view.hint,
          RP = eP(this.view.nextHintAt, performance.now() + PP.santaHintNextInMs, 1e3),
          AP = RP > this.view.nextHintAt,
          fP = !JP || JP.santaHintContract !== PP.santaHintContract || JP.santaHintDistrict !== PP.santaHintDistrict || JP.santaHintCircleX !== PP.santaHintCircleX || JP.santaHintCircleZ !== PP.santaHintCircleZ,
          sP = "hunting" === PP.santaHintState && (AP || fP) ? this.view.pulse + 1 : this.view.pulse;
        sP !== this.view.pulse && (this.targetFreshAt = performance.now()), this.lg({
          ...this.view,
          hint: PP,
          nextHintAt: RP,
          pulse: sP
        }), this.restartCountdown()
      }
      receiveStatus(PP) {
        var JP, RP;
        const AP = performance.now(),
          fP = eP(this.view.endsAt, AP + PP.santaStatusMsLeft),
          sP = PP.santaStatusNaughtyMs > 0 ? eP(this.view.naughtyEndsAt, AP + PP.santaStatusNaughtyMs) : 0,
          SP = 0 !== sP && 0 === this.view.naughtyEndsAt,
          GP = null !== (JP = PP.santaStatusTreeLitInMs) && void 0 !== JP ? JP : null,
          lP = null === GP ? 0 : eP(this.view.treeLitAt, AP + GP),
          wP = !0 === PP.santaStatusRush,
          IP = wP && 0 === this.view.rushBannerAt ? AP : this.view.rushBannerAt;
        this.lg({
          ...this.view,
          status: PP,
          endsAt: fP,
          naughtyEndsAt: sP,
          treeLitAt: lP,
          rush: wP,
          rushBannerAt: IP,
          shown: PP.santaStatusMsLeft > 0
        }), this.scheduleEnd(fP - AP), SP ? this.runRing("Naughty", PP.santaStatusNaughtyMs) : 0 === sP && null !== (RP = this.ring) && void 0 !== RP && RP.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(PP, JP) {
        if (!this.view.shown) return;
        const RP = this.wrap.press(PP, JP, this.view.naughtyEndsAt > PP);
        RP > 0 && this.startWrapRing(Math.max(1, RP - (performance.now() - PP)))
      }
      receiveWrap(PP, JP) {
        const RP = this.wrap.Xg(performance.now(), PP, JP);
        "start" === (null === RP || void 0 === RP ? void 0 : RP.kind) ? this.startWrapRing(RP.ms): "end" === (null === RP || void 0 === RP ? void 0 : RP.kind) && this.endWrapRing(RP.done)
      }
      snowBlink() {
        var PP, JP, RP;
        null === (PP = this.flashAnimation) || void 0 === PP || PP.cancel();
        this.flashAnimation = null !== (JP = null === (RP = this.flash) || void 0 === RP ? void 0 : RP.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== JP ? JP : null
      }
      frame(PP, JP) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: RP,
          hint: AP
        } = this.view;
        if (!this.view.shown || !RP || !JP || !this.arrow || !this.map) return;
        const [fP, sP] = LP(RP, JP[0], JP[2]), SP = Math.min(100, Math.max(0, fP)), GP = Math.min(100, Math.max(0, sP)), lP = Math.min(95, Math.max(5, SP)), wP = Math.min(95, Math.max(5, GP)), IP = Math.round(180 * function(PP) {
          return PP - zP.d
        }(PP) / Math.PI), gP = `${lP.toFixed(1)}% ${wP.toFixed(1)}% ${IP}`;
        gP !== this.drawnArrow && (this.drawnArrow = gP, this.arrow.style.left = `${lP.toFixed(1)}%`, this.arrow.style.top = `${wP.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${IP}deg)`), this.district.update(RP, SP, GP, ZP(RP, JP[0], JP[2]), this.map);
        const jP = "hunting" === (null === AP || void 0 === AP ? void 0 : AP.santaHintState) ? AP : null,
          vP = null !== jP && function(PP, JP) {
            let [RP, , AP] = JP;
            const {
              santaHintCircleX: fP,
              santaHintCircleZ: sP,
              santaHintCircleR: SP
            } = PP;
            return null !== fP && null !== sP && SP > 0 && Math.hypot(RP - fP, AP - sP) <= SP
          }(jP, JP);
        vP !== this.drawnInCircle && (this.drawnInCircle = vP, this.map.toggleAttribute("data-in-circle", vP))
      }
      dispose() {
        var PP;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(NP), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (PP = this.flashAnimation) || void 0 === PP || PP.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(oP, cP), this.view = kP
      }
      lg(PP) {
        this.view = PP, document.body.classList.toggle(oP, PP.shown), document.body.classList.toggle(cP, PP.shown && 0 !== PP.naughtyEndsAt), PP.shown && (this.clearFinishEnd(), document.body.classList.add(NP)), yP.m.lg(XP, PP, !0)
      }
      scheduleEnd(PP) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.lg({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(NP)
          }), 13e3)
        }), PP)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var PP;
        return "hunting" === (null === (PP = this.view.hint) || void 0 === PP ? void 0 : PP.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const PP = this.hintMsLeft();
        this.countdown.run(PP), this.targetGlow.run(PP, this.targetFadeMs()), this.circleFade.run(PP, this.targetFadeMs())
      }
      runRing(PP, JP) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(PP);
        const [RP, AP] = "Wrapping" === PP ? [xP, 0] : [0, xP], fP = [{
          strokeDashoffset: RP
        }, {
          strokeDashoffset: AP
        }], sP = this.ringFill.animate(fP, {
          duration: JP,
          fill: "forwards"
        });
        this.ringAnimation = sP, "Naughty" === PP && (sP.onfinish = () => {
          this.ringAnimation === sP && this.stopRing()
        })
      }
      startWrapRing(PP) {
        this.runRing("Wrapping", PP), this.onWrapStart()
      }
      endWrapRing(PP) {
        const JP = this.ring;
        if (null === JP || void 0 === JP || !JP.classList.contains("Wrapping")) return;
        var RP, AP;
        PP ? null === (RP = this.ringAnimation) || void 0 === RP || RP.finish() : null === (AP = this.ringAnimation) || void 0 === AP || AP.pause();
        JP.classList.toggle("Cancelled", !PP);
        const fP = JP.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: PP ? 1.6 : .8
        }], {
          duration: PP ? 350 : 300,
          easing: PP ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = fP, fP.onfinish = () => {
          this.ringEndAnimation === fP && this.stopRing()
        }
      }
      stopRing() {
        var PP, JP, RP;
        null === (PP = this.ringAnimation) || void 0 === PP || PP.cancel(), null === (JP = this.ringEndAnimation) || void 0 === JP || JP.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (RP = this.ring) || void 0 === RP || RP.classList.remove(...FP)
      }
    }

    function eP(PP, JP) {
      return 0 === PP || JP - PP > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? JP : Math.min(PP, JP)
    }
    var dP = RP(1536);
    const KP = "secretSantaControlsShown",
      BP = (0, fP.memo)((function(PP) {
        let {
          controller: JP
        } = PP;
        const {
          isTouchScreen: RP
        } = (0, lP.q)(["isTouchScreen"]), AP = (0, wP.s)(), {
          t: sP
        } = (0, gP.A)(), SP = (0, vP.l)(XP, JP.getView()).shown, yP = (0, jP.m)(), [zP] = (0, fP.useState)((() => {
          var PP;
          return null !== (PP = IP.h.getItem(KP)) && void 0 !== PP ? PP : 0
        })), [pP, xP] = (0, fP.useState)(zP >= 2), [LP, HP] = (0, fP.useState)(!1), ZP = (0, fP.useRef)(!1), nP = RP && !AP, DP = !pP && LP && SP && !nP;
        return (0, fP.useEffect)((() => {
          if (!SP || LP || pP) return;
          const PP = setTimeout((() => {
            HP(!0)
          }), 16500);
          return () => {
            clearTimeout(PP)
          }
        }), [SP, LP, pP]), (0, fP.useEffect)((() => {
          !DP || yP || ZP.current || (ZP.current = !0, IP.h.setItem(KP, zP + 1))
        }), [DP, yP, zP]), (0, fP.useEffect)((() => {
          !pP && LP && SP && nP && (JP.tips.show("give"), IP.h.setItem(KP, zP + 1), xP(!0))
        }), [pP, LP, SP, nP, JP, zP]), (0, jP.q)(DP ? "secretSanta" : null, yP, (() => {
          xP(!0)
        })), DP ? (0, dP.jsxs)("div", {
          className: GP()("ControlsTutorialDiv", {
            Covered: yP
          }),
          children: [(0, dP.jsx)(jP.i, {}), (0, dP.jsx)(jP.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, dP.jsx)(jP.e, {
            header: sP("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), AP && (0, dP.jsx)(jP.e, {
            header: sP("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var QP = RP(93),
      CP = RP(1706),
      MP = RP(40460),
      UP = RP(5573);

    function tP() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const bP = (0, fP.memo)((function(PP) {
      let {
        controller: JP,
        aim: RP
      } = PP;
      const AP = (0, vP.l)(XP, JP.getView()).shown,
        {
          clientEscMenuOptions: sP
        } = (0, lP.q)(["clientEscMenuOptions"]),
        SP = sP.touchActionButtons ? MP.i.Context : MP.i.Primary,
        [GP, wP] = (0, fP.useState)(tP);
      return (0, vP.h)(UP.e, (() => {
        wP(tP())
      })), AP && null !== GP && void 0 !== GP && GP.isConnected ? (0, QP.createPortal)((0, dP.jsx)(VP, {
        aim: RP,
        slot: SP
      }, SP), GP) : null
    }));

    function VP(PP) {
      let {
        aim: JP,
        slot: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)();
      return (0, dP.jsx)(MP.e, {
        ref: JP.bindKey,
        slot: RP,
        className: "SecretSantaGiveKey",
        label: AP("secretSantaHud:giveKey"),
        ...(0, MP.o)((PP => {
          PP && JP.press()
        })),
        children: (0, dP.jsx)(CP.b, {
          name: "gift"
        })
      })
    }
    var EP = RP(898);

    function uP(PP, JP, RP) {
      const AP = RP[0] - PP[0],
        fP = RP[2] - PP[2],
        sP = Math.hypot(JP[0], JP[2]);
      let SP = PP[1];
      const GP = sP > 0 ? (AP * JP[0] + fP * JP[2]) / sP : 0;
      GP > 0 && (SP += JP[1] / sP * GP), SP = Math.max(RP[1], Math.min(RP[1] + 1.8, SP));
      const lP = [AP, SP - PP[1], fP],
        wP = Math.hypot(lP[0], lP[1], lP[2]),
        IP = Math.hypot(JP[0], JP[1], JP[2]);
      if (0 === wP || 0 === IP) return 0;
      const gP = (lP[0] * JP[0] + lP[1] * JP[1] + lP[2] * JP[2]) / (wP * IP);
      return 180 * Math.acos(Math.max(-1, Math.min(1, gP))) / Math.PI
    }
    const PJ = [1, .82, .3],
      JJ = EP.d.nx * EP.d.playerEyeToHeightRatio;
    class RJ {
      constructor(PP, JP) {
        this.api = PP, this.give = JP, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = PP => {
          this.key = PP, this.shownCheckedAt = -1 / 0, PP || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(PP, JP, RP) {
        this.refreshShown();
        const AP = this.shown && JP && !RP ? this.pv(PP, JP) : null;
        this.setPicked(AP), null !== AP && this.drawRing(AP)
      }
      press() {
        const PP = performance.now();
        null === this.picked || PP - this.lastSentAt < 300 || (this.lastSentAt = PP, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const PP = performance.now();
        if (PP - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = PP;
          const JP = this.key;
          this.setShown(null !== JP && null !== JP.offsetParent && "visible" === getComputedStyle(JP).visibility)
        }
      }
      setShown(PP) {
        PP !== this.shown && (this.shown = PP, document.body.classList.toggle("SecretSantaGiveKeyOn", PP))
      }
      pv(PP, JP) {
        const {
          api: RP,
          drawn: AP,
          eye: fP
        } = this;
        return fP[0] = JP[0], fP[1] = JP[1] + JJ, fP[2] = JP[2], this.candidates.length = 0, RP.forEachEntity((sP => {
            if (RP.isLocalPlayer(sP) || !RP.isEntityInteractable(sP) || !RP.isEntityDrawn(sP) || !RP.readDrawnPosition(sP, AP)) return;
            const SP = Math.hypot(AP[0] - JP[0], AP[1] - JP[1], AP[2] - JP[2]);
            if (SP > 5 || uP(fP, PP.cameraDirection, AP) > 90) return;
            const GP = this.feet[this.candidates.length] ??= [0, 0, 0];
            GP[0] = AP[0], GP[1] = AP[1], GP[2] = AP[2], this.candidates.push({
              id: sP,
              feet: GP,
              distance: SP
            })
          })),
          function(PP, JP, RP, AP) {
            var fP, sP;
            let SP = null,
              GP = 1 / 0;
            for (const lP of RP) {
              const RP = uP(PP, JP, lP.feet);
              RP > 20 || (RP < GP || RP === GP && null !== SP && lP.distance < SP.distance) && AP(lP) && (SP = lP, GP = RP)
            }
            return null !== (fP = null === (sP = SP) || void 0 === sP ? void 0 : sP.id) && void 0 !== fP ? fP : null
          }(PP.cameraPosition, PP.cameraDirection, this.candidates, (PP => this.canSee(fP, PP.feet)))
      }
      canSee(PP, JP) {
        const {
          api: RP
        } = this, AP = JP[0] - PP[0], fP = JP[1] + 1.2 - PP[1], sP = JP[2] - PP[2], SP = Math.ceil(Math.hypot(AP, fP, sP) / .25);
        for (let GP = 1; GP < SP; GP++) {
          const JP = GP / SP;
          if (RP.isSolidToPlayerBlockId(RP.getBlockId(Math.floor(PP[0] + AP * JP), Math.floor(PP[1] + fP * JP), Math.floor(PP[2] + sP * JP)))) return !1
        }
        return !0
      }
      setPicked(PP) {
        var JP, RP;
        PP !== this.picked && (this.picked = PP, null === (JP = this.key) || void 0 === JP || null === (RP = JP.firstElementChild) || void 0 === RP || RP.classList.toggle("Lit", null !== PP), null === PP && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(PP) {
        const {
          anchor: JP
        } = this;
        if (!this.api.readDrawnPosition(PP, JP)) return;
        JP[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const PP = [],
            JP = [];
          for (let RP = 0; RP < 40; RP++) {
            const AP = RP / 40 * Math.PI * 2,
              [fP, sP] = [Math.cos(AP), Math.sin(AP)];
            PP.push(.48 * fP, 0, .48 * sP, .66 * fP, 0, .66 * sP);
            const [SP, GP] = [2 * RP, 2 * RP + 1], [lP, wP] = [(RP + 1) % 40 * 2, (RP + 1) % 40 * 2 + 1];
            JP.push(SP, GP, wP, SP, wP, lP, SP, wP, GP, SP, lP, wP)
          }
          return {
            positions: PP,
            indices: JP
          }
        }(), {
          rgb: PJ,
          alpha: .9
        }, JP));
        const RP = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = RP, this.ringScale[2] = RP, this.api.setGameMesh(this.ring, {
          anchor: JP,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var AJ = RP(40473),
      fJ = RP(37305),
      sJ = RP(1348),
      SJ = RP(40511);
    const GJ = (0, fP.memo)((function(PP) {
      let {
        controller: JP,
        naughtyEndsAt: RP
      } = PP;
      return (0, dP.jsxs)("div", {
        ref: JP.bindRing,
        className: "SecretSantaRing",
        children: [(0, dP.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, dP.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, dP.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: xP,
              strokeDashoffset: xP
            }
          })]
        }), RP > 0 && (0, dP.jsx)(lJ, {
          endsAt: RP
        })]
      })
    }));

    function lJ(PP) {
      let {
        endsAt: JP
      } = PP;
      const {
        t: RP
      } = (0, gP.A)(), AP = (0, SJ.g)(JP);
      return AP <= 0 ? null : (0, dP.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, dP.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, dP.jsx)(CP.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", RP("secretSantaHud:naughty")]
        }), (0, dP.jsx)("span", {
          children: RP("secretSantaHud:naughtyWait", {
            seconds: AP
          })
        })]
      })
    }
    const wJ = "user-magnifying-glass",
      IJ = "eyes",
      gJ = "tree-christmas",
      jJ = {
        gingerbreadLane: "gingerbread-man",
        toyRow: "teddy-bear",
        iceRink: "ice-skate",
        carousel: "horse-saddle",
        greatTree: "tree-christmas",
        cocoaCorner: "mug-hot",
        lanternWalk: "lamp-street",
        marketGate: "archway",
        santasGrotto: "hat-santa"
      };

    function vJ(PP) {
      return PP && jJ[PP] || "snowflake"
    }
    const yJ = "SecretSantaDistrictBanner",
      zJ = {
        animationDuration: "2200ms"
      },
      pJ = (0, fP.memo)((function(PP) {
        let {
          controller: JP
        } = PP;
        const {
          t: RP
        } = (0, gP.A)(), AP = (0, vP.l)(nP, JP.district.getBanner());
        return AP ? (0, dP.jsxs)("div", {
          className: GP()(yJ, `District-${AP.key}`),
          style: zJ,
          children: [(0, dP.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, dP.jsx)(CP.b, {
              name: vJ(AP.key)
            })
          }), RP(`secretSantaHud:district_${AP.key}`)]
        }, AP.seq) : null
      }));
    var xJ = RP(2460),
      LJ = RP(1500);
    const HJ = "\x01",
      ZJ = "\x02";

    function nJ(PP) {
      let {
        scarf: JP,
        className: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)();
      return (0, dP.jsxs)("span", {
        className: GP()("SecretSantaScarf", `Scarf-${JP}`, RP),
        children: [(0, dP.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), AP(`secretSantaHud:scarfName_${JP}`)]
      })
    }
    const DJ = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAk8SURBVHic7Z1Nb9vIAYbf4YclU4zpRLFjbeKVYzh11zHQ7B6qukAXbQ7r+rC3bPsL+h/aX9D/sJcCBXrLPdhDN4cAXaTApls08TbobgI32cSxE9tSLIWSSE4PHiYkTUnUx3y41gsEgWjSM5qH83Jm+JoExpIqIrsC/ciyrJJpmlcJIauU0k8AlAA8p5TeIoT8rVqtfi27jv1KeQC2ba/our4CoEIIWaOUXgJQjuyyBWAfwD1K6c1arXZLYnX7liG7Akk5jnMWwCKl9ANCyC8ArIcNTilNO6Qc/pwQsu04zs5J6glKAEixlhVCSDnDoVFdA1CjlH4LYAygl9KshVKaqdGdoo65BRNzCya++8bFD9+3wx99TAj5N4CbAFyuX2BEEgZgAGuJaW7BRGnBRLFkwDqjvd1eLBlRAACwbtv24uHh4SaXLzJiCQHgOM4NABUAn2W1FuuMhmLJQImd6Z1ULOkwTAKv/RZimfWsMQAcNf7vAWwA+LjnvhFrcYp69jLOa3j13I9uqjAbUl5cATiOc4NSukwI6dj4naylH50r6UkA67Zt/+kk2BDvHlAhhPwquiGrtWRR4AOUHtnQf+I/mj8pNsQbQGzS9OEvLcz/aGKoX+i1KZpvArRbAfw2BdEAwyQoxnvB9EmxocH6fHbNRT9M2v0XRwOg5QY4PPCw96KF6ss23LoPn110wwHUudKxa8a6bdsrg1ddjJSYiCUV+EDL9dFuUbTcoPvO9Ohfmg1pmnZZdRvi3QMyy2tT1Gs+Dl62sb/TQr3m9278iEIbimgawEc86jpKSQPQy1r6+l3sEOd83IY0TVu3LKs0qjrzkFAAgU/h1n283j9q9Nf7HppvAtDsJ3q6mA0lrwOU0kuGYSjdC3gD2I5+ePHfdt/W0o/yFkHBiX2lsuo2xBUApTR2Adx54nEs6+j/C+/HxxWq2xDvHnCP3TABANRrAZqN/j0+k7rYkGmaV/kUOry4AvA87x4h5Gl0W/WV3/mAESjNhgghq1wLHUJcATQajeeU0q+i2/a2+QEIbah4vBd8wpbDlZOIUdBdAAfhh1fbfnTpeLTqAADAShAESs6KuQPwfX8TwJPoNp69ABQoOBryVixvUCaEKDka4g6ALQl/Ed0mwoaSF2NCyIaKNiRqIibchpLDUVVtSAiANBuqvuIzGQM625Cu68v8Ch1MQgAwGxI+GkqZE1QA5LkVPICErQVRSu9EP/O+ECNlcQ7AuuM4Sk3KhAEghHwbnRV7bYpXnCGEiYmIypTSD/gV2r+EAahWqw9kjIaScwKWSVLGhkQuR7tCbYgp7ValSjYk9H5Amg1xWxuinW0IwGU+hfYvoQCYDUlfG2KJCSUk+pakC+DL6AauF2KmqfPHvqYyiQnh94SDINiM2lCzQVGvcZqURWwooTC4JV3CAWiatpmMivC8U4bOiQklbEg4gGq1uk8pjf0ZEU8bUj24JSWWQim9p4INseCWVEkBkGZD1ZccF+cUDm5JAcBsKDYcFZGYUDG4JTOaqERiQnZwSxqAtMQE7zmBisEtaQAajcbzIAhii3OnMbglOx2thA3JDG5JBTAObkkGMA5uybcgCE9MpE/KpCUmpAMQHtyCWsEt6QBOe3BLOgCmUxvcUgKAKvlRTdNOJ4A0G+KZnOuyRH1ddGJCCQBMd6MfRAS3UkZDa6ITEyoBeCw6uOWclx/cUgbAaQ1uKQPgtAa3VAIgNj/aJbgl0oaUApBmQzWOi3M9bEiIlAIAwCWExEZDIoJbKTa0JioxoRoA+L7/UHRiwjmenBMW3FIOwGkLbikFwLbtFUrpz5P3CP6fg1tSn5jlOM4igEX2yOIKgLXEg7mBiA0VpjicL12euCXiwX9CAViWVdJ1fZEtel0PGzzLk3P3tn0+AJhkPfiPK4CwwXVdX46c4fPsy2VSIW9itTyLhfdtPI0vmI5MlAKEHH/+KCFkzbKsUqPReM6l4FEDSHk+9BqAeUpp5gYHgMryRVwtz2C1PIPLc+8O/XzzJWqtN6Os8pHou7Wh2GZKr5qm+YXjOF9RSu+wieKjarW6P6qih3qBQ9jg7E9+Or1goadWyzNYXZh92+iddPuHTXy9+3iYKncU0Y5a4x+3XdSrHYe9W4SQp2yQcJctIA4FpF8Aedu2F1mq+CNN09YHafDLc9NYLc/gp8sXuzZ4UjtvavjzwzsZ9hxA5AjCs+89PPpXK+tRW4SQpyxgdi8IgseHh4eP+nl0fiYAlmWVDMO4QQjZALAyaIMfneGzKOQHf2Tx55tf8rEh1gtyXh7WyyLub+3i8fZBhqNi2gKwSSm95XnezSzXjp4Apqamlgghf2AZymtZajE7XWBn+HtDN3hSvG1o3i7iN4s/AwDU3Tbub+3g7w+f4f7WLnYO6ll/1TfsnTZ/rNVq33XbsetFmGUmN3o1ftjgoYfPTheyVrRvzdvnuAFIjoYLeROV5YuoLF8EAOwc1HF/axcPtnZ7AQnbasOyrK49oSsATdPOMtuJNX44NLxankFl+T2uDZ7UkjOHnG6g6XNYnugxHZmdLuD6dAHXf7IAMCB3Hz5jQHZQd2Nv8rhGCNnQNO2vAAYGMMU8HwAwPzOF3/36Q/z4UhGmkf0FC6PWkjOHB3tPM+w5gPpIw8xOF/Bp5Qo+rVxB3W3hn49e4C+37+PZ3mG4ywprw47qBSAffbFO3jRwtpDDi/1DEEKQmzCQN3XkTEMokCvOBW4AzpiTmfaruy3UGk3U6i5qjSY8PwABYOjx4K+maV1vbw48EaOUwm224TaPup2ua8iZBnIMSKIiI9WobWjJuYB5u4glZw7ORDqAZttDrd5EteGiVm+i2R5N2SObCft+gIbfQoONgHkD+e3SGpp+O8Oe3TU7OYWcfnyUxqvBk+K2FpQEYhr6OyATBjQy3FsUZye7Wmvf8vwgZil1N/NkbCgJWw1tez7ano9DNoeKApnMjW6e0I/2Xr8R3uBJSbsfkASSMw3kJt5ZFg+FZ3iV/a+ClHmFSbPtxXw2ZxqYzBlDjbDCkUp4pqsoZQAkFQWSdcibNjRUXcoCiCo55A2BTE4YaLht7L1unJgGT+pEAEgqCuTJblV2dYaSUqmI06gxAMkaA5CsMQDJGgOQrDEAyRoDkKwxAMkaA5CsMQDJGgOQrDEAyfofoqWWANz8mskAAAAASUVORK5CYII=",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function TJ(PP) {
      let {
        hat: JP,
        className: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)();
      return (0, dP.jsxs)("span", {
        className: GP()("SecretSantaHat", `Hat-${JP}`, RP),
        children: [(0, dP.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: DJ[JP],
          alt: "",
          draggable: !1
        }), AP(`secretSantaHud:hatName_${JP}`)]
      })
    }

    function hJ(PP) {
      let {
        scarf: JP,
        hat: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)();
      return (0, dP.jsx)(dP.Fragment, {
        children: aJ(AP("secretSantaHud:lookName", {
          scarf: HJ,
          hat: ZJ
        }), (0, dP.jsx)(nJ, {
          scarf: JP
        }), (0, dP.jsx)(TJ, {
          hat: RP
        }))
      })
    }

    function aJ(PP) {
      for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
      const sP = [];
      return PP.split(HJ).forEach(((PP, JP) => {
        JP > 0 && sP.push(RP[0]), PP.split(ZJ).forEach(((PP, JP) => {
          JP > 0 && sP.push(RP[1]), sP.push(PP)
        }))
      })), sP.map(((PP, JP) => (0, dP.jsx)(fP.Fragment, {
        children: PP
      }, JP)))
    }
    const YJ = {
        circle: {
          icon: wJ,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: wJ,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: gJ,
          text: "secretSantaHud:targetLit"
        }
      },
      iJ = (0, fP.memo)((function(PP) {
        var JP, RP, AP;
        let {
          controller: sP,
          market: SP,
          hint: lP,
          nextHintAt: wP,
          pulse: IP,
          rush: jP
        } = PP;
        const {
          t: vP
        } = (0, gP.A)(), yP = (0, xJ.l)("hiddenPlayerNames"), zP = null !== (JP = null === lP || void 0 === lP ? void 0 : lP.santaHintState) && void 0 !== JP ? JP : "none", pP = null !== (RP = null === lP || void 0 === lP ? void 0 : lP.santaHintTargetName) && void 0 !== RP ? RP : null, xP = null !== pP && (0, dP.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, LJ.h)(pP, yP)
        }), LP = "hunting" === zP && null !== lP, HP = LP && !0 === lP.santaHintTreeLit, ZP = function(PP, JP) {
          const [RP, AP] = (0, fP.useState)(null);
          JP && (null === RP || void 0 === RP ? void 0 : RP.contract) !== PP && AP({
            contract: PP,
            until: performance.now() + 1e4
          });
          const sP = (null === RP || void 0 === RP ? void 0 : RP.contract) === PP ? RP.until : 0,
            SP = (0, SJ.g)(sP);
          0 !== sP && 0 === SP && AP({
            contract: PP,
            until: 0
          });
          return JP && SP > 0
        }(null !== (AP = null === lP || void 0 === lP ? void 0 : lP.santaHintContract) && void 0 !== AP ? AP : 0, LP && lP.santaHintCircleR > 0 && !HP && !jP), nP = LP && !0 === lP.santaHintCatchUp;
        let DP, TP = `${zP}-${null!==pP&&void 0!==pP?pP:""}`;
        if (lP && "none" !== zP && xP)
          if ("lost" === zP) DP = (0, dP.jsxs)(dP.Fragment, {
            children: [(0, dP.jsx)(CP.b, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", aJ(vP("secretSantaHud:lostLine", {
              name: HJ
            }), xP)]
          });
          else if (null !== lP.santaHintScarf) {
          var hP, aP;
          TP += `-scarf-${lP.santaHintScarf}-${null!==(hP=lP.santaHintHat)&&void 0!==hP?hP:""}`, DP = aJ(vP("secretSantaHud:lookingFor", {
            name: HJ,
            clue: ZJ
          }), xP, (0, dP.jsx)(mJ, {
            scarf: lP.santaHintScarf,
            hat: null !== (aP = lP.santaHintHat) && void 0 !== aP ? aP : null
          }))
        } else {
          const PP = null === SP || void 0 === SP ? void 0 : SP.santaMarketDistricts[lP.santaHintDistrict];
          TP += `-district-${null!==PP&&void 0!==PP?PP:"?"}`, DP = aJ(vP("secretSantaHud:findIn", {
            name: HJ,
            district: ZJ
          }), xP, (0, dP.jsxs)("span", {
            className: GP()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== PP && `District-${PP}`),
            children: [(0, dP.jsx)(CP.b, {
              name: vJ(PP)
            }), " ", void 0 !== PP ? vP(`secretSantaHud:district_${PP}`) : "?"]
          }))
        } else DP = vP("secretSantaHud:finding");
        const [YP, iP] = (0, fP.useState)({
          key: TP,
          pulse: IP
        });
        YP.key !== TP && iP({
          key: TP,
          pulse: IP
        });
        const WP = YP.key === TP && IP !== YP.pulse;
        return (0, dP.jsxs)("div", {
          className: GP()("SecretSantaTarget", `State-${zP}`),
          children: [DP, "hunting" === zP && (0, dP.jsxs)(dP.Fragment, {
            children: [(0, dP.jsx)(WJ, {
              controller: sP,
              nextHintAt: wP,
              note: HP ? "lit" : ZP ? nP ? "catchUp" : "circle" : null
            }), WP && (0, dP.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, IP)]
          })]
        }, TP)
      }));

    function WJ(PP) {
      let {
        controller: JP,
        nextHintAt: RP,
        note: AP
      } = PP;
      const {
        t: sP
      } = (0, gP.A)(), SP = (0, SJ.g)(RP), [GP, lP] = (0, fP.useState)(null), [wP, IP] = (0, fP.useState)(null);
      (0, fP.useLayoutEffect)((() => {
        if (!GP) return;
        const PP = () => {
          const PP = GP.offsetWidth,
            JP = GP.offsetHeight;
          IP((RP => RP && RP.width === PP && RP.height === JP ? RP : {
            width: PP,
            height: JP
          }))
        };
        PP();
        const JP = new ResizeObserver(PP);
        return JP.observe(GP), () => {
          JP.disconnect()
        }
      }), [GP]);
      return (0, dP.jsxs)(dP.Fragment, {
        children: [(0, dP.jsx)("div", {
          ref: lP,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: wP && wP.width > 8 && wP.height > 8 && (0, dP.jsx)("svg", {
            viewBox: `0 0 ${wP.width} ${wP.height}`,
            children: (0, dP.jsx)("path", {
              ref: JP.bindCountdown,
              d: `M${wP.width/2} 2H${wP.width-2}V${wP.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === AP ? (0, dP.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, dP.jsx)(CP.b, {
            name: "arrows-rotate"
          }), " ", sP("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, SP)
          })]
        }) : (0, dP.jsx)(OJ, {
          kind: AP
        }, AP)]
      })
    }

    function mJ(PP) {
      let {
        scarf: JP,
        hat: RP
      } = PP;
      return (0, dP.jsxs)(dP.Fragment, {
        children: [(0, dP.jsx)(nJ, {
          scarf: JP,
          className: "SecretSantaClueChip"
        }), null !== RP && (0, dP.jsxs)(dP.Fragment, {
          children: [(0, dP.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, dP.jsx)(TJ, {
            hat: RP,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function OJ(PP) {
      let {
        kind: JP
      } = PP;
      const {
        t: RP
      } = (0, gP.A)(), {
        icon: AP,
        text: fP
      } = YJ[JP];
      return (0, dP.jsxs)("div", {
        className: GP()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${JP}`),
        children: [(0, dP.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, dP.jsx)(CP.b, {
            name: AP
          })
        }), " ", RP(fP)]
      })
    }
    const rJ = "SecretSantaTip",
      XJ = (0, fP.memo)((function(PP) {
        let {
          controller: JP
        } = PP;
        const {
          t: RP
        } = (0, gP.A)(), AP = (0, vP.l)(iP, JP.tips.getShown());
        return AP ? (0, dP.jsxs)("div", {
          className: rJ,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, dP.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, dP.jsx)(CP.b, {
              name: hP[AP.tip]
            })
          }), (0, dP.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, dP.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, dP.jsx)(CP.b, {
                name: "lightbulb"
              }), " ", RP("secretSantaHud:tipTitle")]
            }), (0, dP.jsx)("span", {
              className: "SecretSantaTipLine",
              children: RP(`secretSantaHud:tip_${AP.tip}`)
            })]
          })]
        }, AP.id) : null
      })),
      oJ = "SecretSantaRushBanner",
      NJ = {
        animationDuration: "4500ms"
      },
      cJ = (0, fP.memo)((function(PP) {
        let {
          shownAt: JP
        } = PP;
        const {
          t: RP
        } = (0, gP.A)(), AP = (0, SJ.g)(0 === JP ? 0 : JP + 4500);
        return 0 === JP || 0 === AP ? null : (0, dP.jsxs)("div", {
          className: oJ,
          style: NJ,
          children: [(0, dP.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, dP.jsx)(CP.b, {
              name: "bells"
            })
          }), (0, dP.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, dP.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: RP("secretSantaHud:rushTitle")
            }), (0, dP.jsx)("span", {
              className: "SecretSantaRushLine",
              children: RP("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function FJ(PP) {
      let {
        litAt: JP,
        hunters: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)(), fP = (0, SJ.g)(JP);
      return (0, dP.jsxs)("span", {
        className: GP()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: fP <= 0
        }),
        children: [(0, dP.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, dP.jsx)(CP.b, {
            name: gJ
          })
        }), " ", fP > 0 ? AP("secretSantaHud:treeLightsOn", {
          seconds: fP
        }) : AP(RP > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function kJ(PP) {
      let {
        on: JP
      } = PP;
      return (0, dP.jsx)("span", {
        className: GP()("SecretSantaTreeLightString", {
          On: JP
        }),
        "aria-hidden": "true"
      })
    }
    const qJ = (0, fP.memo)((function(PP) {
      var JP, RP;
      let {
        controller: fP,
        market: sP,
        hint: SP,
        pulse: lP,
        treeLightsOn: wP,
        santaDistricts: IP
      } = PP;
      const {
        t: jP
      } = (0, gP.A)(), vP = null !== (JP = null === SP || void 0 === SP ? void 0 : SP.santaHintState) && void 0 !== JP ? JP : "none", yP = "hunting" === vP && SP ? SP.santaHintDistrict : -1, zP = null !== (RP = null === sP || void 0 === sP ? void 0 : sP.santaMarketDistricts) && void 0 !== RP ? RP : AP, pP = "hunting" === vP && sP && SP ? function(PP, JP) {
        const {
          santaHintCircleX: RP,
          santaHintCircleZ: AP,
          santaHintCircleR: fP,
          santaHintContract: sP
        } = JP;
        if (null === RP || null === AP || fP <= 0) return null;
        const [SP, GP] = LP(PP, RP, AP), lP = 200 * fP / PP.santaMarketSize, wP = dJ(SP), IP = Math.sqrt(Math.max(0, (lP / 2) ** 2 - (wP - SP) ** 2)), gP = dJ(GP - IP >= 9 ? GP - IP : GP + IP);
        return {
          left: SP,
          top: GP,
          size: lP,
          contract: sP,
          badgeLeft: wP,
          badgeTop: gP
        }
      }(sP, SP) : null;
      return (0, dP.jsxs)("div", {
        ref: fP.bindMap,
        className: GP()("SecretSantaMinimap", `State-${vP}`, {
          WithCircle: null !== pP
        }),
        children: [(0, dP.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, dP.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: zP.map(((PP, JP) => (0, dP.jsxs)("div", {
            className: GP()("SecretSantaDistrict", `District-${PP}`, {
              Target: JP === yP
            }),
            "data-district": JP,
            children: [(0, dP.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, dP.jsx)(CP.b, {
                name: vJ(PP)
              })
            }), (0, dP.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: jP(`secretSantaHud:district_${PP}`)
            }), "greatTree" === PP && (0, dP.jsx)(kJ, {
              on: wP
            })]
          }, PP)))
        }), yP >= 0 && (0, dP.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: eJ(yP),
          children: [(0, dP.jsx)("div", {
            ref: fP.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, dP.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, lP)]
        }), IP.map((PP => (0, dP.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: eJ(PP),
          "aria-label": jP("secretSantaHud:santaArea"),
          children: (0, dP.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, dP.jsx)(CP.b, {
              name: IJ
            })
          })
        }, PP))), pP && (0, dP.jsxs)("div", {
          ref: fP.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, dP.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${pP.left}%`,
              top: `${pP.top}%`,
              width: `${pP.size}%`,
              height: `${pP.size}%`
            }
          }, pP.contract), (0, dP.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${pP.badgeLeft}%`,
              top: `${pP.badgeTop}%`
            },
            children: (0, dP.jsx)(CP.b, {
              name: wJ
            })
          }, `badge-${pP.contract}`)]
        }), (0, dP.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, dP.jsx)("div", {
            ref: fP.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, dP.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, dP.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, dP.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, dP.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === vP && (0, dP.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, dP.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, dP.jsx)(CP.b, {
              name: "snowflake"
            })
          }), (0, dP.jsx)("span", {
            className: "SmallTextBold",
            children: jP("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function eJ(PP) {
      const [JP, RP] = HP(PP);
      return {
        left: `${JP}%`,
        top: `${RP}%`
      }
    }

    function dJ(PP) {
      return Math.min(91, Math.max(9, PP))
    }

    function KJ(PP) {
      let {
        bells: JP
      } = PP;
      return (0, dP.jsx)("div", {
        className: GP()("SecretSantaFrost", `Bells-${JP}`),
        "aria-hidden": "true",
        children: (0, dP.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function BJ(PP) {
      let {
        bells: JP
      } = PP;
      const {
        t: RP
      } = (0, gP.A)();
      return (0, dP.jsxs)("span", {
        className: GP()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${JP}`),
        children: [(0, dP.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, dP.jsx)(CP.b, {
            name: "bell"
          })
        }), " ", RP(2 === JP ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const QJ = [],
      CJ = [yJ, oJ, rJ];

    function MJ(PP) {
      var JP, RP;
      let {
        controller: AP
      } = PP;
      const fP = (0, vP.l)(XP, AP.getView());
      return (0, dP.jsxs)(dP.Fragment, {
        children: [fP.shown && (0, dP.jsx)(KJ, {
          bells: fP.bells
        }), (0, dP.jsx)("div", {
          ref: AP.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, dP.jsx)(GJ, {
          controller: AP,
          naughtyEndsAt: fP.naughtyEndsAt
        }), fP.shown && (0, dP.jsxs)(dP.Fragment, {
          children: [(0, dP.jsx)(uJ, {
            controller: AP,
            status: fP.status,
            endsAt: fP.endsAt,
            bells: fP.bells,
            treeLitAt: fP.treeLitAt,
            rush: fP.rush,
            rushBannerAt: fP.rushBannerAt
          }), (0, dP.jsx)(UJ, {
            controller: AP,
            market: fP.market,
            hint: fP.hint,
            pulse: fP.pulse,
            treeLightsOn: 0 !== fP.treeLitAt,
            rush: fP.rush,
            santaDistricts: null !== (JP = null === (RP = fP.status) || void 0 === RP ? void 0 : RP.santaStatusSantaDistricts) && void 0 !== JP ? JP : QJ
          }), (0, dP.jsx)(AJ.f, {
            children: (0, dP.jsx)(iJ, {
              controller: AP,
              market: fP.market,
              hint: fP.hint,
              nextHintAt: fP.nextHintAt,
              pulse: fP.pulse,
              rush: fP.rush
            })
          })]
        })]
      })
    }

    function UJ(PP) {
      let {
        controller: JP,
        market: RP,
        hint: AP,
        pulse: sP,
        treeLightsOn: SP,
        rush: lP,
        santaDistricts: wP
      } = PP;
      const {
        t: IP
      } = (0, gP.A)(), [jP, vP] = (0, fP.useState)(null);
      (0, UP.n)(jP, tJ);
      const yP = lP ? wP : QJ;
      return (0, dP.jsx)("div", {
        ref: vP,
        className: GP()("SecretSantaMapPanel", {
          WithLegendRoom: lP
        }),
        children: (0, dP.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, dP.jsx)(qJ, {
            controller: JP,
            market: RP,
            hint: AP,
            pulse: sP,
            treeLightsOn: SP,
            santaDistricts: yP
          }), lP && (0, dP.jsxs)("div", {
            className: GP()("SecretSantaMapLegend", {
              Empty: 0 === yP.length
            }),
            children: [(0, dP.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, dP.jsx)(CP.b, {
                name: IJ
              })
            }), (0, dP.jsx)("span", {
              children: IP("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function tJ(PP) {
      const JP = () => {
        const JP = PP.getBoundingClientRect();
        let RP = 0;
        for (const PP of EJ()) PP.left < JP.right && PP.right > JP.left && (RP = Math.max(RP, PP.bottom));
        const AP = (0, UP.j)(JP.left, JP.right, RP);
        bJ(PP, "--ss-map-top", RP + 6), bJ(PP, "--ss-map-bottom", null === AP ? null : (0, UP.h)(PP) - AP + 6)
      };
      JP();
      const RP = VJ(JP);
      return {
        layout: JP,
        clear: () => {
          RP(), PP.style.removeProperty("--ss-map-top"), PP.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function bJ(PP, JP, RP) {
      const AP = null === RP ? "" : `${Math.ceil(RP)}px`;
      PP.style.getPropertyValue(JP) !== AP && PP.style.setProperty(JP, AP)
    }

    function VJ(PP) {
      const JP = document.querySelector(`.${fJ.l}`),
        RP = new ResizeObserver(PP);
      for (const sP of [document.querySelector(`.${fJ.h}`), JP]) sP && RP.observe(sP);
      const AP = new MutationObserver(PP),
        fP = null === JP || void 0 === JP ? void 0 : JP.querySelector(".TopRightElementsRight");
      return fP && AP.observe(fP, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        RP.disconnect(), AP.disconnect()
      }
    }

    function EJ() {
      const PP = `.${fJ.l}`,
        JP = document.querySelectorAll(`.${fJ.h}, ${PP} .TopRightIcon:not(.TopRightTray *), ${PP} .CondensedSocialBarInner`);
      return Array.from(JP, (PP => PP.getBoundingClientRect())).filter((PP => PP.width > 0 && PP.height > 0))
    }
    const uJ = (0, fP.memo)((function(PP) {
      let {
        controller: JP,
        status: RP,
        endsAt: AP,
        bells: sP,
        treeLitAt: SP,
        rush: GP,
        rushBannerAt: lP
      } = PP;
      const {
        t: wP
      } = (0, gP.A)(), [IP, jP] = (0, fP.useState)(null);
      return function(PP) {
        (0, fP.useLayoutEffect)((() => {
          if (!PP) return;
          const JP = document.documentElement;
          let RP = 0,
            AP = window.innerWidth;
          const fP = () => {
              PP.style.removeProperty("top");
              const AP = EJ(),
                fP = Array.from(PP.children).filter((PP => PP instanceof HTMLElement && !CJ.some((JP => PP.classList.contains(JP))))),
                sP = PP.getBoundingClientRect(),
                SP = fP.map((PP => {
                  const JP = sP.left + PP.offsetLeft,
                    RP = sP.top + PP.offsetTop;
                  return {
                    left: JP,
                    right: JP + PP.offsetWidth,
                    top: RP,
                    bottom: RP + PP.offsetHeight
                  }
                }));
              let GP = 0;
              for (let PP = 0; PP < AP.length; PP++) {
                let PP = GP;
                for (const JP of SP)
                  for (const RP of AP) {
                    JP.left < RP.right + fJ.e && JP.right > RP.left - fJ.e && JP.top + GP < RP.bottom + 4 && JP.bottom + GP > RP.top && (PP = Math.max(PP, Math.ceil(RP.bottom + 4 - JP.top)))
                  }
                if (PP === GP) break;
                GP = PP
              }
              GP > 0 && (PP.style.top = `${PP.getBoundingClientRect().top+GP}px`);
              const lP = Math.max(0, ...SP.map((PP => PP.bottom - sP.top)));
              (0, sJ.m)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (RP = Math.max(RP, Math.ceil(PP.getBoundingClientRect().top + lP)), JP.style.setProperty("--ss-top-bar-bottom", `${RP}px`))
            },
            sP = () => {
              window.innerWidth !== AP && (AP = window.innerWidth, RP = 0), fP()
            };
          fP();
          const SP = new ResizeObserver(fP);
          SP.observe(PP);
          const GP = VJ(fP),
            lP = new MutationObserver((PP => {
              PP.some((PP => {
                const JP = PP.target instanceof Element ? PP.target : PP.target.parentElement;
                return !(null !== JP && void 0 !== JP && JP.closest(".SecretSantaClock"))
              })) && fP()
            }));
          lP.observe(PP, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const wP = new MutationObserver((PP => {
              PP.some((PP => PP.target instanceof Element && PP.target.classList.contains("Chat"))) && fP()
            })),
            IP = document.querySelector(".TopLeftElements");
          return IP && wP.observe(IP, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", sP), () => {
            SP.disconnect(), GP(), lP.disconnect(), wP.disconnect(), window.removeEventListener("resize", sP), JP.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [PP])
      }(IP), (0, dP.jsxs)("div", {
        ref: jP,
        className: "SecretSantaTop",
        children: [(0, dP.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, dP.jsx)(PR, {
            endsAt: AP,
            rush: GP
          }), RP && (0, dP.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, dP.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, dP.jsx)(CP.b, {
                name: "star"
              }), " ", RP.santaStatusPoints]
            }, RP.santaStatusPoints), (0, dP.jsx)("span", {
              className: "SecretSantaRank",
              children: wP("secretSantaHud:rank", {
                rank: RP.santaStatusRank,
                players: RP.santaStatusPlayers
              })
            })]
          })]
        }), RP && (0, dP.jsx)(JR, {
          status: RP,
          bells: sP,
          treeLitAt: SP
        }), (0, dP.jsx)(pJ, {
          controller: JP
        }), (0, dP.jsx)(cJ, {
          shownAt: lP
        }), (0, dP.jsx)(XJ, {
          controller: JP
        })]
      })
    }));

    function PR(PP) {
      let {
        endsAt: JP,
        rush: RP
      } = PP;
      const AP = (0, SJ.g)(JP);
      return 0 === JP ? (0, dP.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, dP.jsxs)("span", {
        className: GP()("SecretSantaClock", {
          Rush: RP,
          Urgent: AP <= 30
        }),
        children: [(0, dP.jsx)(CP.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, dP.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, SJ.b)(AP)
        }, RP ? AP : void 0)]
      })
    }
    const JR = (0, fP.memo)((function(PP) {
      let {
        status: JP,
        bells: RP,
        treeLitAt: AP
      } = PP;
      const {
        t: fP
      } = (0, gP.A)(), sP = Math.min(2, Math.max(0, JP.santaStatusHunters)), SP = JP.santaStatusScarf, GP = (0, dP.jsx)(hJ, {
        scarf: SP,
        hat: JP.santaStatusHat
      });
      let lP = (0, dP.jsx)("span", {
        children: aJ(fP("secretSantaHud:youWearLook", {
          look: HJ
        }), GP)
      });
      if (JP.santaStatusKnown) {
        const PP = JP.santaStatusHatKnown ? aJ(fP("secretSantaHud:spottedLook", {
          look: HJ
        }), GP) : aJ(fP("secretSantaHud:spottedScarf", {
          scarf: HJ
        }), (0, dP.jsx)(nJ, {
          scarf: SP
        }));
        lP = (0, dP.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, dP.jsx)(CP.b, {
            name: "eye"
          }), " ", PP]
        })
      }
      let wP = null;
      return 0 !== AP ? wP = (0, dP.jsx)(FJ, {
        litAt: AP,
        hunters: sP
      }) : 0 !== RP ? wP = (0, dP.jsx)(BJ, {
        bells: RP
      }) : sP > 0 && (wP = (0, dP.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, dP.jsx)(CP.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", fP(1 === sP ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, dP.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [wP, lP]
      }, sP)
    }));
    var RR = RP(3587);
    const AR = [226, 36, 52],
      fR = [246, 250, 255],
      sR = [168, 214, 255],
      SR = [24, 24, 28],
      GR = [44, 44, 50],
      lR = [112, 112, 122],
      wR = [255, 112, 36];

    function IR(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [PP[0], PP[1], PP[2], RP],
        maxColor: [JP[0], JP[1], JP[2], RP]
      }, {
        timeFraction: 1,
        minColor: [PP[0], PP[1], PP[2], 0],
        maxColor: [JP[0], JP[1], JP[2], 0]
      }]
    }

    function gR(PP, JP, RP) {
      let [AP, fP, sP] = PP;
      return {
        pos1: [AP - JP, fP, sP - JP],
        pos2: [AP + JP, fP + RP, sP + JP]
      }
    }

    function jR(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const RP = .45 * JP;
      return [{
        texture: "square_particle",
        ...gR(PP, RP, 1.4 * JP),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * JP,
        maxSize: .34 * JP,
        manualEmitCount: Math.round(26 * JP),
        gravity: [0, .6, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }, {
          timeFraction: 1,
          factor: .2,
          factor2: .3
        }],
        colorGradients: IR(GR, lR, .95),
        hideDist: 48,
        blendMode: RR.g.Standard
      }, {
        texture: "square_particle",
        ...gR(PP, .6 * RP, 1.2 * JP),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * JP),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [SR[0], SR[1], SR[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [SR[0], SR[1], SR[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: RR.g.Standard
      }, {
        texture: "glint",
        ...gR(PP, .7 * RP, 1.2 * JP),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * JP),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: IR(wR, AR),
        hideDist: 48,
        blendMode: RR.g.Add
      }]
    }

    function vR(PP, JP) {
      return {
        texture: "glint",
        ...gR(PP, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: JP,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: IR(fR, sR),
        hideDist: 16,
        blendMode: RR.g.Add
      }
    }
    var yR = RP(115);
    const zR = "harp_pling",
      pR = "cloth1",
      xR = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      LR = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      HR = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      ZR = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      nR = "keysJingle",
      DR = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      TR = [.6, 1.35],
      hR = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function aR(PP, JP) {
      return 1 === JP ? PP : {
        ...PP,
        manualEmitCount: Math.max(1, Math.round(PP.manualEmitCount * JP))
      }
    }
    class YR {
      constructor(PP, JP) {
        this.api = PP, this.localPlayerId = JP, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, yR.isMobile)() ? .6 : 1, PP.preloadSounds([zR, nR, pR])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(PP) {
        const JP = this.hint;
        this.hint = PP, "none" !== PP.santaHintState && (JP && JP.santaHintContract === PP.santaHintContract ? null === JP.santaHintScarf && null !== PP.santaHintScarf ? this.play(LR) : null === JP.santaHintHat && null !== PP.santaHintHat && this.play(HR) : this.play(xR))
      }
      receiveStatus(PP) {
        (PP.santaStatusKnown && !this.spotted || PP.santaStatusHatKnown && !this.hatSpotted) && this.play(ZR), this.spotted = PP.santaStatusKnown, this.hatSpotted = PP.santaStatusHatKnown;
        const JP = !0 === PP.santaStatusRush;
        if (JP !== this.rush) {
          if (this.rush = JP, JP) {
            const [PP, JP] = TR;
            this.api.playSound(this.localPlayerId, nR, PP, JP), this.play(hR)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, pR, .5, 1.2)
      }
      setBells(PP) {
        this.bells = PP;
        const JP = DR[PP],
          [RP, AP] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((PP, fP) => {
          var sP;
          const [SP, GP] = null !== (sP = JP[fP]) && void 0 !== sP ? sP : [0, 1], lP = Math.min(1, SP * RP), wP = GP * AP;
          var IP;
          (0 === lP && PP.target > 0 && PP.sound && this.stopLater(PP), PP.target = lP, lP > 0 && wP !== PP.rate) && (PP.rate = wP, null === (IP = PP.sound) || void 0 === IP || IP.rate(wP))
        }))
      }
      receiveFx(PP) {
        let {
          santaFxKind: JP,
          santaFxAt: RP
        } = PP;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === JP) RP && this.burst(jR(RP));
          else if ("toTunnel" === JP) this.later(300, (() => {
          const [PP, JP, RP] = this.ahead();
          this.burst([vR([PP, JP - 1, RP], 36)])
        }));
        else {
          const [PP, JP, RP] = this.ahead();
          this.burst(jR([PP, JP - .6, RP], .8))
        }
      }
      frame(PP) {
        const {
          cameraPosition: JP,
          cameraDirection: RP
        } = PP;
        this.camera[0] = JP[0], this.camera[1] = JP[1], this.camera[2] = JP[2], this.look[0] = RP[0], this.look[1] = RP[1], this.look[2] = RP[2];
        const AP = performance.now(),
          fP = Math.min(.1, (AP - (this.lastFrameAt || AP)) / 1e3);
        this.lastFrameAt = AP;
        for (const SP of this.layers) {
          if (0 === SP.volume && 0 === SP.target && !SP.sound) continue;
          SP.target > 0 && !SP.sound && (SP.sound = this.api.playSound(this.localPlayerId, nR, 0, SP.rate, void 0, !0));
          const PP = (SP.target > SP.volume ? 3 : 1.2) * fP;
          var sP;
          if (SP.volume = SP.target > SP.volume ? Math.min(SP.target, SP.volume + PP) : Math.max(SP.target, SP.volume - PP), SP.volume <= 0 && 0 === SP.target) this.silence(SP);
          else null === (sP = SP.sound) || void 0 === sP || sP.setRelativeVolume(SP.volume)
        }
      }
      dispose() {
        for (const PP of this.timers) window.clearTimeout(PP);
        this.timers.clear();
        for (const PP of this.layers) PP.target = 0, this.silence(PP)
      }
      silence(PP) {
        var JP;
        null === (JP = PP.sound) || void 0 === JP || JP.stop(), PP.sound = null, PP.volume = 0
      }
      stopLater(PP) {
        const JP = PP.sound,
          RP = window.setTimeout((() => {
            this.timers.delete(RP), PP.sound === JP && 0 === PP.target && this.silence(PP)
          }), PP.volume / 1.2 * 1e3 + 150);
        this.timers.add(RP)
      }
      ahead() {
        const [PP, JP, RP] = this.camera, [AP, fP, sP] = this.look;
        return [PP + 1.8 * AP, JP + 1.8 * fP - .35, RP + 1.8 * sP]
      }
      later(PP, JP) {
        const RP = window.setTimeout((() => {
          this.timers.delete(RP), JP()
        }), PP);
        this.timers.add(RP)
      }
      play(PP) {
        for (const [JP, RP, AP] of PP) 0 === JP ? this.api.playSound(this.localPlayerId, zR, RP, AP) : this.later(JP, (() => {
          this.api.playSound(this.localPlayerId, zR, RP, AP)
        }))
      }
      burst(PP) {
        for (const JP of PP) this.api.playParticleEffect(aR(JP, this.particleShare))
      }
    }
    class iR {
      constructor(PP) {
        this.api = PP, this.wait = null
      }
      Xg(PP) {
        const JP = performance.now();
        this.wait = {
          min: PP.santaFlyoverMin,
          max: PP.santaFlyoverMax,
          start: PP.santaFlyoverStart,
          until: JP + PP.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: JP
        }
      }
      frame(PP) {
        const JP = this.wait;
        if (!JP) return;
        const RP = performance.now(),
          AP = RP - JP.lastFrameAt;
        JP.lastFrameAt = RP, RP > JP.until ? this.wait = null : null !== JP.loadedAt ? (JP.settledFrames = AP <= 60 ? JP.settledFrames + 1 : 0, JP.settledFrames >= 6 && RP - JP.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : PP && this.isLoaded(JP, PP) && (JP.loadedAt = RP)
      }
      isLoaded(PP, JP) {
        let {
          min: RP,
          max: AP,
          start: fP
        } = PP;
        if (JP[0] < RP[0] || JP[0] > AP[0] || JP[2] < RP[2] || JP[2] > AP[2]) return !1;
        const sP = EP.d.hg,
          SP = PP => PP.map((PP => Math.floor(PP / sP))),
          GP = [SP(JP), SP(fP)],
          [lP, wP] = [SP(RP), SP(AP)];
        for (let IP = lP[0]; IP <= wP[0]; IP++)
          for (let PP = lP[1]; PP <= wP[1]; PP++)
            for (let JP = lP[2]; JP <= wP[2]; JP++) {
              if (GP.some((RP => {
                  let [AP, fP, sP] = RP;
                  return (IP - AP) ** 2 + (PP - fP) ** 2 + (JP - sP) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(IP * sP, PP * sP, JP * sP)) return !1
            }
        return !0
      }
    }
    var WR = RP(42932),
      mR = RP(1554);
    class OR {
      constructor(PP) {
        this.api = PP, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.xg()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.xg()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.xg()
      }
      resend() {
        this.sent = null, this.xg()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      xg() {
        var PP, JP, RP;
        const AP = (0, mR.U)().gameRender(),
          fP = null !== (PP = null === AP || void 0 === AP ? void 0 : AP.backing) && void 0 !== PP ? PP : null === AP || void 0 === AP ? void 0 : AP.canvas,
          sP = null !== (JP = null === fP || void 0 === fP ? void 0 : fP.width) && void 0 !== JP ? JP : 0,
          SP = null !== (RP = null === fP || void 0 === fP ? void 0 : fP.height) && void 0 !== RP ? RP : 0;
        if (sP <= 0 || SP <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const GP = window.innerWidth / window.innerHeight,
          lP = (0, WR.i)(sP, SP),
          wP = this.sent;
        if (wP && Math.abs(GP / wP.aspect - 1) < .02 && Math.abs(lP / wP.tagScale - 1) < .02) return;
        this.sent = {
          aspect: GP,
          tagScale: lP
        };
        const IP = {
          santaViewAspect: GP,
          santaTagScale: lP
        };
        this.api.sendMessageToServer("secretSantaView", IP)
      }
    }
    var rR = RP(43668),
      XR = RP(43673),
      oR = RP(40312);
    const NR = [{
        icon: "user-secret",
        title: "secretSantaHud:introHideTitle",
        line: "secretSantaHud:introHide"
      }, {
        icon: "gift",
        title: "secretSantaHud:introFindTitle",
        line: "secretSantaHud:introFind"
      }, {
        icon: "eyes",
        title: "secretSantaHud:introWatchTitle",
        line: "secretSantaHud:introWatch",
        points: 100
      }],
      cR = (0, fP.memo)((function() {
        const {
          t: PP
        } = (0, gP.A)();
        return (0, dP.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [NR.map((JP => {
            let {
              icon: RP,
              title: AP,
              line: fP,
              points: sP
            } = JP;
            return (0, dP.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, dP.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, dP.jsx)(CP.b, {
                  name: RP
                })
              }), (0, dP.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, dP.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: PP(AP)
                }), (0, dP.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: PP(fP, {
                    points: sP
                  })
                })]
              })]
            }, AP)
          })), (0, dP.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, dP.jsx)(CP.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, dP.jsx)("span", {
              children: PP("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      FR = "secretSantaIntroShown";
    class kR {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = PP => {
          this.element = PP, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(PP) {
        this.armedUntil = performance.now() + PP + 3e3
      }
      close() {
        const PP = performance.now();
        this.closable(PP) && this.fadeOut(PP, 1)
      }
      frame(PP) {
        const JP = performance.now(),
          RP = this.snowAlpha(JP);
        if ("off" === this.stage) {
          if (!(RP >= 1 && (!PP || JP < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", JP)
        }
        const AP = Math.min(1, (JP - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (RP >= 1) return void this.draw(AP);
          if (!(JP < this.armedUntil)) return RP > 0 ? void this.draw(AP * RP) : (this.setStage("off", JP), void this.draw(0));
          this.armedUntil = 0, this.startIntro(JP, AP)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(JP)), this.snowCleared ||= RP <= 0, !(JP >= this.introUntil || this.snowCleared && RP > 0)) return void this.draw(AP);
          this.fadeOut(JP, this.drawn)
        }
        const fP = this.outFrom * (1 - (JP - this.stageAt) / 200);
        fP <= 0 && this.setStage("off", JP), this.draw(Math.max(0, fP))
      }
      closable(PP) {
        return "intro" === this.stage && PP - this.stageAt >= 1e3
      }
      setStage(PP, JP) {
        this.stage = PP, this.stageAt = JP, this.drawClosable(!1)
      }
      startIntro(PP, JP) {
        const RP = this.introCount();
        IP.h.setItem(FR, RP + 1), this.introUntil = PP + (RP < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", PP), this.stageAt = PP - 300 * JP
      }
      fadeOut(PP, JP) {
        this.outFrom = Math.max(0, JP), this.setStage("out", PP)
      }
      introCount() {
        var PP;
        return null !== (PP = IP.h.getItem(FR)) && void 0 !== PP ? PP : 0
      }
      snowAlpha(PP) {
        var JP, RP, AP, fP;
        (null === (JP = this.fade) || void 0 === JP || !JP.isConnected) && PP - this.fadeLookedAt >= 250 && (this.fadeLookedAt = PP, this.fade = document.querySelector(`[${oR.b}]`));
        const sP = null === (RP = this.fade) || void 0 === RP ? void 0 : RP.style;
        if (!sP || "none" === sP.display) return 0;
        const SP = null !== (AP = null === (fP = sP.backgroundColor.match(/\d+/g)) || void 0 === fP ? void 0 : fP.slice(0, 3).map(Number)) && void 0 !== AP ? AP : [];
        return 3 === SP.length && SP.every((PP => PP >= 200)) && Number(sP.opacity) || 0
      }
      draw(PP) {
        const JP = Math.round(100 * PP) / 100;
        this.element && JP !== this.drawn && (this.drawn = JP, this.element.style.opacity = String(JP), this.element.style.display = JP > 0 ? "flex" : "none")
      }
      drawClosable(PP) {
        this.element && PP !== this.drawnClosable && (this.drawnClosable = PP, this.element.classList.toggle("Closable", PP))
      }
    }
    const qR = (0, fP.memo)((function(PP) {
        let {
          controller: JP
        } = PP;
        const {
          t: RP
        } = (0, gP.A)(), {
          isTouchScreen: AP
        } = (0, lP.q)(["isTouchScreen"]), sP = (0, wP.s)();
        return (0, fP.useEffect)((() => {
          const PP = () => {
            JP.close()
          };
          return window.addEventListener("pointerdown", PP, !0), () => {
            window.removeEventListener("pointerdown", PP, !0)
          }
        }), [JP]), (0, dP.jsx)("div", {
          ref: JP.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, dP.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, dP.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, dP.jsx)(CP.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), RP("secretSantaHud:titleName")]
            }), (0, dP.jsx)(cR, {}), !sP && (0, dP.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, dP.jsx)(CP.b, {
                name: AP ? "hand-back-point-up" : "computer-mouse"
              }), RP(AP ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      eR = "SecretSantaMode";

    function dR(PP) {
      document.body.classList.toggle("SecretSantaPodium", PP)
    }
    const KR = function(PP, JP, RP, AP) {
      let {
        localPlayerId: SP
      } = AP;
      const GP = new qP((() => {
          var PP;
          null === (PP = jP) || void 0 === PP || PP.wrapStarted()
        })),
        lP = new kR,
        wP = [0, 0, 0];
      let IP = null,
        gP = null,
        jP = null,
        vP = null,
        yP = null,
        zP = null,
        pP = null,
        xP = null;
      const LP = PP => {
          IP && null !== PP && PP !== SP && !xP && (xP = {
            target: PP,
            at: performance.now(),
            first: null
          })
        },
        HP = (PP, JP) => {
          xP = null, GP.pressGift(PP.at, JP)
        },
        ZP = (PP, JP, RP) => {
          const AP = [0, 0, 0];
          RP && PP.readDrawnPosition(JP.target, AP) ? JP.first ? HP(JP, function(PP, JP, RP, AP) {
            const fP = RP[0] - PP[0],
              sP = RP[1] - PP[1],
              SP = RP[2] - PP[2],
              GP = Math.hypot(fP, sP, SP);
            return 0 === GP || AP <= 0 ? {
              distance: GP,
              awaySpeed: 0
            } : {
              distance: GP,
              awaySpeed: (fP * (RP[0] - JP[0]) + sP * (RP[1] - JP[1]) + SP * (RP[2] - JP[2])) / GP / AP
            }
          }(RP, JP.first.pos, AP, (performance.now() - JP.first.at) / 1e3)) : JP.first = {
            pos: AP,
            at: performance.now()
          } : HP(JP, null)
        };
      return {
        onCreate: PP => {
          IP = PP, document.body.classList.add(eR), jP = new YR(PP, SP), vP = new rR.b(PP, XR.f), yP = new iR(PP), zP = new OR(PP);
          const JP = new RJ(PP, (JP => {
            const RP = {
              santaGiveTarget: JP
            };
            PP.sendMessageToServer("secretSantaGive", RP), LP(JP)
          }));
          pP = JP, gP = (0, sP.R)((0, fP.createElement)(fP.Fragment, null, (0, fP.createElement)(MJ, {
            controller: GP
          }), (0, fP.createElement)(bP, {
            controller: GP,
            aim: JP
          }), (0, fP.createElement)(BP, {
            controller: GP
          }), (0, fP.createElement)(qR, {
            controller: lP
          })))
        },
        onClose: () => {
          var PP, JP, RP, AP, fP;
          document.body.classList.remove(eR), dR(!1), null === (PP = gP) || void 0 === PP || PP(), gP = null, GP.dispose(), null === (JP = jP) || void 0 === JP || JP.dispose(), jP = null, null === (RP = vP) || void 0 === RP || RP.dispose(), vP = null, yP = null, null === (AP = zP) || void 0 === AP || AP.dispose(), zP = null, null === (fP = pP) || void 0 === fP || fP.dispose(), pP = null, IP = null
        },
        onPlayerAltAction: (PP, JP, RP, AP, fP, sP) => {
          LP(sP)
        },
        onPlayerAttackEntity: (PP, JP) => {
          LP(JP)
        },
        onAfterRender: (PP, JP) => {
          var RP, AP, fP, sP, gP;
          const zP = null !== (RP = IP) && void 0 !== RP && RP.readDrawnPosition(SP, wP) ? wP : null;
          xP && IP && ZP(IP, xP, zP), null === (AP = pP) || void 0 === AP || AP.frame(JP, zP, GP.getView().naughtyEndsAt > performance.now()), GP.frame(JP.cameraHeading, zP), null === (fP = jP) || void 0 === fP || fP.frame(JP), null === (sP = vP) || void 0 === sP || sP.onAfterRender(JP.cameraPosition), null === (gP = yP) || void 0 === gP || gP.frame(zP), lP.frame(GP.getView().shown)
        },
        onReceivedMessageFromServer: (PP, JP) => {
          var RP;
          if ("secretSantaHint" === PP) GP.receiveHint(JP), null === (RP = jP) || void 0 === RP || RP.receiveHint(JP);
          else if ("secretSantaStatus" === PP) {
            var AP;
            GP.receiveStatus(JP), null === (AP = jP) || void 0 === AP || AP.receiveStatus(JP)
          } else if ("secretSantaWrap" === PP) {
            xP && HP(xP, null);
            const {
              santaWrapMs: PP,
              santaWrapDone: RP
            } = JP;
            GP.receiveWrap(PP, RP)
          } else if ("secretSantaMarket" === PP) {
            var fP;
            null === (fP = jP) || void 0 === fP || fP.reset(), GP.receiveMarket(JP)
          } else if ("secretSantaBells" === PP) {
            var sP;
            const {
              santaBellsLevel: PP
            } = JP;
            GP.receiveBells(PP), null === (sP = jP) || void 0 === sP || sP.setBells(PP)
          } else if ("secretSantaFx" === PP) {
            var SP;
            const PP = JP;
            "toTunnel" === PP.santaFxKind && GP.snowBlink(), null === (SP = jP) || void 0 === SP || SP.receiveFx(PP)
          } else if ("secretSantaTip" === PP) GP.tips.Xg(JP.santaTipMoment);
          else if ("secretSantaFlyover" === PP) {
            var wP, gP;
            if (null === (wP = yP) || void 0 === wP || wP.Xg(JP), lP.receiveFlyover(JP.santaFlyoverWaitMs), lP.isFirstMatches()) null === (gP = IP) || void 0 === gP || gP.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === PP) {
            const {
              santaPodiumShown: PP
            } = JP;
            var vP;
            if (dR(PP), !PP) null === (vP = zP) || void 0 === vP || vP.resend()
          }
        }
      }
    }
  },
  42932: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      i: () => sP
    });
    const AP = 1400,
      fP = .45;

    function sP(PP, JP) {
      const RP = Math.max(PP, JP);
      return RP < AP ? Math.pow(AP / RP, fP) : 1
    }
    const SP = .9;

    function GP(PP, JP, RP, AP, fP, sP) {
      if (!(fP > 0 && fP < sP && JP > 0)) return PP;
      const GP = 2 * RP * AP * (fP / sP);
      return GP > 0 ? Math.min(PP, SP * GP / JP) : PP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);