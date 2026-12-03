export const id = 306;
export const ids = [306];
export const modules = {
  42954: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => hs
    });
    const WI = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var QI = sI(73),
      TI = sI(3878),
      eI = sI(1368),
      gI = sI.n(eI),
      MI = sI(30),
      OI = sI(1766),
      lI = sI(43),
      AI = sI(1468),
      cI = sI(39640),
      zI = sI(1825),
      JI = sI(35);
    var qI = sI(41733),
      XI = sI(41725);
    const wI = 2 * Math.PI * 17;

    function EI(II, RI, sI) {
      const {
        santaMarketMinX: WI,
        santaMarketMinZ: QI,
        santaMarketSize: TI
      } = II;
      return (0, XI.c)(RI, sI, {
        mapMinX: WI,
        mapMaxX: WI + TI,
        mapMinZ: QI,
        mapMaxZ: QI + TI
      })
    }

    function kI(II) {
      const RI = 100 / 3;
      return [II % 3 * RI, Math.floor(II / 3) * RI]
    }

    function bI(II, RI, sI) {
      return function(II, RI, sI, WI, QI) {
        const TI = sI / 3,
          eI = II => Math.min(2, Math.max(0, Math.floor(II / TI)));
        return 3 * eI(QI - RI) + 2 - eI(WI - II)
      }(II.santaMarketMinX, II.santaMarketMinZ, II.santaMarketSize, RI, sI)
    }
    const xI = "secretSantaDistrictEntered",
      SI = "data-here";
    class HI {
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
      update(II, RI, sI, WI, QI) {
        const TI = performance.now(),
          eI = 100 / II.santaMarketSize,
          gI = 4 + .008 * Math.min(1e3, TI - this.lastAt),
          MI = Math.hypot(RI - this.lastLeft, sI - this.lastTop) > gI * eI;
        this.lastLeft = RI, this.lastTop = sI, this.lastAt = TI;
        const OI = MI ? -1 : this.here,
          lI = function(II, RI, sI, WI, QI) {
            if (II >= 0) {
              const RI = 100 / 3,
                [TI, eI] = kI(II);
              if (sI >= TI - QI && sI <= TI + RI + QI && WI >= eI - QI && WI <= eI + RI + QI) return II
            }
            return RI
          }(OI, WI, RI, sI, 1.5 * eI);
        if (lI !== this.here) {
          var AI, cI;
          this.here = lI;
          const RI = II.santaMarketDistricts[lI];
          OI >= 0 && TI - (null !== (AI = this.bannerAt[lI]) && void 0 !== AI ? AI : -1 / 0) >= 8e3 ? (this.bannerAt[lI] = TI, this.bannerSeq++, this.setBanner({
            key: RI,
            seq: this.bannerSeq,
            at: TI
          })) : (null === (cI = this.getBanner()) || void 0 === cI ? void 0 : cI.key) !== RI && this.setBanner(null)
        }
        var zI, JI;
        this.here !== this.drawnHere && (null === (zI = this.drawnCell) || void 0 === zI || zI.removeAttribute(SI), this.drawnCell = QI.querySelector(`[data-district="${this.here}"]`), null === (JI = this.drawnCell) || void 0 === JI || JI.setAttribute(SI, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(II) {
        null === II && null === this.banner || (this.banner = II, JI.m.QA(xI, II))
      }
    }
    const pI = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      vI = ["blend", "clues", "bells", "tree", "coal"],
      KI = "secretSantaGiftedTipNext";
    const rI = "secretSantaTipChanged";
    class dI {
      constructor() {
        this.shown = null, this.count = 0, this.cQ = null, this.hideTimer = null
      }
      rA(II) {
        this.clearTimers(), this.cQ = setTimeout((() => {
          var RI;
          this.cQ = null;
          const {
            tip: sI,
            next: WI
          } = function(II, RI) {
            if ("caught" === II || "coaled" === II) return {
              tip: II,
              next: RI
            };
            const sI = RI % vI.length;
            return {
              tip: vI[sI],
              next: sI + 1
            }
          }(II, null !== (RI = lI.j.getItem(KI)) && void 0 !== RI ? RI : 0);
          "gifted" === II && lI.j.setItem(KI, WI), this.showNow(sI)
        }), 700)
      }
      show(II) {
        this.clearTimers(), this.showNow(II)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(II) {
        this.set({
          tip: II,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(II) {
        II !== this.shown && (this.shown = II, JI.m.QA(rI, II))
      }
      clearTimers() {
        this.cQ && (clearTimeout(this.cQ), this.cQ = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class jI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = II, this.minSpanMs = RI, this.element = null, this.animation = null
      }
      bind(II, RI, sI) {
        this.element = II, this.run(RI, sI)
      }
      run(II) {
        var RI;
        let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (RI = this.animation) || void 0 === RI || RI.cancel(), this.animation = null, !this.element || null === II) return;
        const WI = Math.max(1, sI, this.minSpanMs),
          QI = WI - sI,
          TI = II => Math.max(0, Math.min(1, II / WI));
        this.animation = this.element.animate([this.at(TI(Math.max(0, II) + QI)), this.at(TI(QI))], {
          duration: Math.max(1, II),
          fill: "forwards"
        })
      }
    }

    function nI() {
      return new jI((II => ({
        opacity: .5 + .5 * II
      })), 5e3)
    }
    class ZI {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(II, RI, sI) {
        var WI, QI;
        this.forgetOldRoundTrips(II);
        const TI = II - this.lastPressAt;
        if (this.lastPressAt = II, TI < this.quietMs() || this.awaitingTimedOut(II) || "idle" !== this.state || sI || II < this.cooldownUntil || null === RI) return 0;
        const eI = Math.max(0, RI.awaySpeed) * ((null !== (WI = this.averageRoundTrip) && void 0 !== WI ? WI : 300) / 1e3);
        return RI.distance + eI > 5 ? 0 : (this.state = "predicted", this.predictedAt = II, 500 + (null !== (QI = this.averageRoundTrip) && void 0 !== QI ? QI : 0))
      }
      rA(II, RI, sI) {
        const WI = RI > 0 || !sI,
          QI = "predicted" === this.state;
        return sI && (this.cooldownUntil = II + 1e3), WI && QI ? this.learnRoundTrip(II, II - this.predictedAt) : WI && this.awaitingTimedOut(II) && (this.timedOutPressAt = null), RI > 0 ? (this.state = "confirmed", QI ? null : {
          kind: "start",
          ms: RI
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: sI
        })
      }
      expired(II) {
        var RI;
        return !("predicted" !== this.state || II - this.predictedAt < 1200 + (null !== (RI = this.averageRoundTrip) && void 0 !== RI ? RI : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(II, II - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var II;
        const RI = this.recentRoundTrips.reduce(((II, RI) => {
          let {
            ms: sI
          } = RI;
          return Math.max(II, sI)
        }), null !== (II = this.averageRoundTrip) && void 0 !== II ? II : 0);
        return Math.max(300, RI > 0 ? 1.5 * RI + 300 : 1e3)
      }
      awaitingTimedOut(II) {
        return null !== this.timedOutPressAt && II - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(II) {
        for (; this.recentRoundTrips.length > 0 && II - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(II, RI) {
        const sI = Math.min(2e3, Math.max(0, RI));
        this.averageRoundTrip = null === this.averageRoundTrip ? sI : this.averageRoundTrip + .3 * (sI - this.averageRoundTrip), this.recentRoundTrips.push({
          at: II,
          ms: sI
        })
      }
    }
    const LI = "secretSantaHudChanged",
      CI = "SecretSantaHudShown",
      FI = "SecretSantaMatchOrFinish",
      iI = "SecretSantaNaughtyLock",
      mI = ["Wrapping", "Naughty", "Cancelled"],
      VI = {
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
    class DI {
      constructor(II) {
        this.onWrapStart = II, this.view = VI, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new jI((II => ({
          strokeDashoffset: 1 - II
        }))), this.targetGlow = nI(), this.circleFade = nI(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new ZI, this.district = new HI, this.tips = new dI, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = II => {
          this.map = II, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = II => {
          this.arrow = II, this.drawnArrow = ""
        }, this.bindCountdown = II => {
          this.countdown.bind(II, this.hintMsLeft())
        }, this.bindTargetGlow = II => {
          this.targetGlow.bind(II, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = II => {
          this.circleFade.bind(II, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = II => {
          var RI;
          this.stopRing(), this.ring = II, this.ringFill = null !== (RI = null === II || void 0 === II ? void 0 : II.querySelector(".SecretSantaRingFill")) && void 0 !== RI ? RI : null;
          const sI = this.view.naughtyEndsAt - performance.now();
          II && sI > 0 && this.runRing("Naughty", sI)
        }, this.bindFlash = II => {
          var RI;
          null === (RI = this.flashAnimation) || void 0 === RI || RI.cancel(), this.flashAnimation = null, this.flash = II
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(II) {
        this.district.reset(), this.tips.clear(), this.QA({
          ...this.view,
          market: II,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(II) {
        II !== this.view.bells && this.QA({
          ...this.view,
          bells: II
        })
      }
      receiveHint(II) {
        const RI = this.view.hint,
          sI = BI(this.view.nextHintAt, performance.now() + II.santaHintNextInMs, 1e3),
          WI = sI > this.view.nextHintAt,
          QI = !RI || RI.santaHintContract !== II.santaHintContract || RI.santaHintDistrict !== II.santaHintDistrict || RI.santaHintCircleX !== II.santaHintCircleX || RI.santaHintCircleZ !== II.santaHintCircleZ,
          TI = "hunting" === II.santaHintState && (WI || QI) ? this.view.pulse + 1 : this.view.pulse;
        TI !== this.view.pulse && (this.targetFreshAt = performance.now()), this.QA({
          ...this.view,
          hint: II,
          nextHintAt: sI,
          pulse: TI
        }), this.restartCountdown()
      }
      receiveStatus(II) {
        var RI, sI;
        const WI = performance.now(),
          QI = BI(this.view.endsAt, WI + II.santaStatusMsLeft),
          TI = II.santaStatusNaughtyMs > 0 ? BI(this.view.naughtyEndsAt, WI + II.santaStatusNaughtyMs) : 0,
          eI = 0 !== TI && 0 === this.view.naughtyEndsAt,
          gI = null !== (RI = II.santaStatusTreeLitInMs) && void 0 !== RI ? RI : null,
          MI = null === gI ? 0 : BI(this.view.treeLitAt, WI + gI),
          OI = !0 === II.santaStatusRush,
          lI = OI && 0 === this.view.rushBannerAt ? WI : this.view.rushBannerAt;
        this.QA({
          ...this.view,
          status: II,
          endsAt: QI,
          naughtyEndsAt: TI,
          treeLitAt: MI,
          rush: OI,
          rushBannerAt: lI,
          shown: II.santaStatusMsLeft > 0
        }), this.scheduleEnd(QI - WI), eI ? this.runRing("Naughty", II.santaStatusNaughtyMs) : 0 === TI && null !== (sI = this.ring) && void 0 !== sI && sI.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(II, RI) {
        if (!this.view.shown) return;
        const sI = this.wrap.press(II, RI, this.view.naughtyEndsAt > II);
        sI > 0 && this.startWrapRing(Math.max(1, sI - (performance.now() - II)))
      }
      receiveWrap(II, RI) {
        const sI = this.wrap.rA(performance.now(), II, RI);
        "start" === (null === sI || void 0 === sI ? void 0 : sI.kind) ? this.startWrapRing(sI.ms): "end" === (null === sI || void 0 === sI ? void 0 : sI.kind) && this.endWrapRing(sI.done)
      }
      snowBlink() {
        var II, RI, sI;
        null === (II = this.flashAnimation) || void 0 === II || II.cancel();
        this.flashAnimation = null !== (RI = null === (sI = this.flash) || void 0 === sI ? void 0 : sI.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== RI ? RI : null
      }
      frame(II, RI) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: sI,
          hint: WI
        } = this.view;
        if (!this.view.shown || !sI || !RI || !this.arrow || !this.map) return;
        const [QI, TI] = EI(sI, RI[0], RI[2]), eI = Math.min(100, Math.max(0, QI)), gI = Math.min(100, Math.max(0, TI)), MI = Math.min(95, Math.max(5, eI)), OI = Math.min(95, Math.max(5, gI)), lI = Math.round(180 * function(II) {
          return II - qI.f
        }(II) / Math.PI), AI = `${MI.toFixed(1)}% ${OI.toFixed(1)}% ${lI}`;
        AI !== this.drawnArrow && (this.drawnArrow = AI, this.arrow.style.left = `${MI.toFixed(1)}%`, this.arrow.style.top = `${OI.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${lI}deg)`), this.district.update(sI, eI, gI, bI(sI, RI[0], RI[2]), this.map);
        const cI = "hunting" === (null === WI || void 0 === WI ? void 0 : WI.santaHintState) ? WI : null,
          zI = null !== cI && function(II, RI) {
            let [sI, , WI] = RI;
            const {
              santaHintCircleX: QI,
              santaHintCircleZ: TI,
              santaHintCircleR: eI
            } = II;
            return null !== QI && null !== TI && eI > 0 && Math.hypot(sI - QI, WI - TI) <= eI
          }(cI, RI);
        zI !== this.drawnInCircle && (this.drawnInCircle = zI, this.map.toggleAttribute("data-in-circle", zI))
      }
      dispose() {
        var II;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(FI), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (II = this.flashAnimation) || void 0 === II || II.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(CI, iI), this.view = VI
      }
      QA(II) {
        this.view = II, document.body.classList.toggle(CI, II.shown), document.body.classList.toggle(iI, II.shown && 0 !== II.naughtyEndsAt), II.shown && (this.clearFinishEnd(), document.body.classList.add(FI)), JI.m.QA(LI, II, !0)
      }
      scheduleEnd(II) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.QA({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(FI)
          }), 13e3)
        }), II)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var II;
        return "hunting" === (null === (II = this.view.hint) || void 0 === II ? void 0 : II.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const II = this.hintMsLeft();
        this.countdown.run(II), this.targetGlow.run(II, this.targetFadeMs()), this.circleFade.run(II, this.targetFadeMs())
      }
      runRing(II, RI) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(II);
        const [sI, WI] = "Wrapping" === II ? [wI, 0] : [0, wI], QI = [{
          strokeDashoffset: sI
        }, {
          strokeDashoffset: WI
        }], TI = this.ringFill.animate(QI, {
          duration: RI,
          fill: "forwards"
        });
        this.ringAnimation = TI, "Naughty" === II && (TI.onfinish = () => {
          this.ringAnimation === TI && this.stopRing()
        })
      }
      startWrapRing(II) {
        this.runRing("Wrapping", II), this.onWrapStart()
      }
      endWrapRing(II) {
        const RI = this.ring;
        if (null === RI || void 0 === RI || !RI.classList.contains("Wrapping")) return;
        var sI, WI;
        II ? null === (sI = this.ringAnimation) || void 0 === sI || sI.finish() : null === (WI = this.ringAnimation) || void 0 === WI || WI.pause();
        RI.classList.toggle("Cancelled", !II);
        const QI = RI.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: II ? 1.6 : .8
        }], {
          duration: II ? 350 : 300,
          easing: II ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = QI, QI.onfinish = () => {
          this.ringEndAnimation === QI && this.stopRing()
        }
      }
      stopRing() {
        var II, RI, sI;
        null === (II = this.ringAnimation) || void 0 === II || II.cancel(), null === (RI = this.ringEndAnimation) || void 0 === RI || RI.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (sI = this.ring) || void 0 === sI || sI.classList.remove(...mI)
      }
    }

    function BI(II, RI) {
      return 0 === II || RI - II > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? RI : Math.min(II, RI)
    }
    var tI = sI(1575);
    const fI = "secretSantaControlsShown",
      YI = (0, QI.memo)((function(II) {
        let {
          controller: RI
        } = II;
        const {
          isTouchScreen: sI
        } = (0, MI.n)(["isTouchScreen"]), WI = (0, OI.v)(), {
          t: TI
        } = (0, AI.H)(), eI = (0, zI.i)(LI, RI.getView()).shown, JI = (0, cI.j)(), [qI] = (0, QI.useState)((() => {
          var II;
          return null !== (II = lI.j.getItem(fI)) && void 0 !== II ? II : 0
        })), [XI, wI] = (0, QI.useState)(qI >= 2), [EI, kI] = (0, QI.useState)(!1), bI = (0, QI.useRef)(!1), xI = sI && !WI, SI = !XI && EI && eI && !xI;
        return (0, QI.useEffect)((() => {
          if (!eI || EI || XI) return;
          const II = setTimeout((() => {
            kI(!0)
          }), 16500);
          return () => {
            clearTimeout(II)
          }
        }), [eI, EI, XI]), (0, QI.useEffect)((() => {
          !SI || JI || bI.current || (bI.current = !0, lI.j.setItem(fI, qI + 1))
        }), [SI, JI, qI]), (0, QI.useEffect)((() => {
          !XI && EI && eI && xI && (RI.tips.show("give"), lI.j.setItem(fI, qI + 1), wI(!0))
        }), [XI, EI, eI, xI, RI, qI]), (0, cI.m)(SI ? "secretSanta" : null, JI, (() => {
          wI(!0)
        })), SI ? (0, tI.jsxs)("div", {
          className: gI()("ControlsTutorialDiv", {
            Covered: JI
          }),
          children: [(0, tI.jsx)(cI.h, {}), (0, tI.jsx)(cI.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, tI.jsx)(cI.c, {
            header: TI("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), WI && (0, tI.jsx)(cI.c, {
            header: TI("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var UI = sI(95),
      GI = sI(1747),
      uI = sI(39755),
      NI = sI(5343);

    function aI() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const oI = (0, QI.memo)((function(II) {
      let {
        controller: RI,
        aim: sI
      } = II;
      const WI = (0, zI.i)(LI, RI.getView()).shown,
        {
          clientEscMenuOptions: TI
        } = (0, MI.n)(["clientEscMenuOptions"]),
        eI = TI.touchActionButtons ? uI.d.Context : uI.d.Primary,
        [gI, OI] = (0, QI.useState)(aI);
      return (0, zI.g)(NI.c, (() => {
        OI(aI())
      })), WI && null !== gI && void 0 !== gI && gI.isConnected ? (0, UI.createPortal)((0, tI.jsx)(PI, {
        aim: sI,
        slot: eI
      }, eI), gI) : null
    }));

    function PI(II) {
      let {
        aim: RI,
        slot: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)();
      return (0, tI.jsx)(uI.b, {
        ref: RI.bindKey,
        slot: sI,
        className: "SecretSantaGiveKey",
        label: WI("secretSantaHud:giveKey"),
        ...(0, uI.f)((II => {
          II && RI.press()
        })),
        children: (0, tI.jsx)(GI.b, {
          name: "gift"
        })
      })
    }
    var yI = sI(237);

    function hI(II, RI, sI) {
      const WI = sI[0] - II[0],
        QI = sI[2] - II[2],
        TI = Math.hypot(RI[0], RI[2]);
      let eI = II[1];
      const gI = TI > 0 ? (WI * RI[0] + QI * RI[2]) / TI : 0;
      gI > 0 && (eI += RI[1] / TI * gI), eI = Math.max(sI[1], Math.min(sI[1] + 1.8, eI));
      const MI = [WI, eI - II[1], QI],
        OI = Math.hypot(MI[0], MI[1], MI[2]),
        lI = Math.hypot(RI[0], RI[1], RI[2]);
      if (0 === OI || 0 === lI) return 0;
      const AI = (MI[0] * RI[0] + MI[1] * RI[1] + MI[2] * RI[2]) / (OI * lI);
      return 180 * Math.acos(Math.max(-1, Math.min(1, AI))) / Math.PI
    }
    const IR = [1, .82, .3],
      RR = yI.i.gw * yI.i.playerEyeToHeightRatio;
    class sR {
      constructor(II, RI) {
        this.api = II, this.give = RI, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = II => {
          this.key = II, this.shownCheckedAt = -1 / 0, II || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(II, RI, sI) {
        this.refreshShown();
        const WI = this.shown && RI && !sI ? this.qz(II, RI) : null;
        this.setPicked(WI), null !== WI && this.drawRing(WI)
      }
      press() {
        const II = performance.now();
        null === this.picked || II - this.lastSentAt < 300 || (this.lastSentAt = II, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const II = performance.now();
        if (II - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = II;
          const RI = this.key;
          this.setShown(null !== RI && null !== RI.offsetParent && "visible" === getComputedStyle(RI).visibility)
        }
      }
      setShown(II) {
        II !== this.shown && (this.shown = II, document.body.classList.toggle("SecretSantaGiveKeyOn", II))
      }
      qz(II, RI) {
        const {
          api: sI,
          drawn: WI,
          eye: QI
        } = this;
        return QI[0] = RI[0], QI[1] = RI[1] + RR, QI[2] = RI[2], this.candidates.length = 0, sI.forEachEntity((TI => {
            if (sI.isLocalPlayer(TI) || !sI.isEntityInteractable(TI) || !sI.isEntityDrawn(TI) || !sI.readDrawnPosition(TI, WI)) return;
            const eI = Math.hypot(WI[0] - RI[0], WI[1] - RI[1], WI[2] - RI[2]);
            if (eI > 5 || hI(QI, II.cameraDirection, WI) > 90) return;
            const gI = this.feet[this.candidates.length] ??= [0, 0, 0];
            gI[0] = WI[0], gI[1] = WI[1], gI[2] = WI[2], this.candidates.push({
              id: TI,
              feet: gI,
              distance: eI
            })
          })),
          function(II, RI, sI, WI) {
            var QI, TI;
            let eI = null,
              gI = 1 / 0;
            for (const MI of sI) {
              const sI = hI(II, RI, MI.feet);
              sI > 20 || (sI < gI || sI === gI && null !== eI && MI.distance < eI.distance) && WI(MI) && (eI = MI, gI = sI)
            }
            return null !== (QI = null === (TI = eI) || void 0 === TI ? void 0 : TI.id) && void 0 !== QI ? QI : null
          }(II.cameraPosition, II.cameraDirection, this.candidates, (II => this.canSee(QI, II.feet)))
      }
      canSee(II, RI) {
        const {
          api: sI
        } = this, WI = RI[0] - II[0], QI = RI[1] + 1.2 - II[1], TI = RI[2] - II[2], eI = Math.ceil(Math.hypot(WI, QI, TI) / .25);
        for (let gI = 1; gI < eI; gI++) {
          const RI = gI / eI;
          if (sI.isSolidToPlayerBlockId(sI.getBlockId(Math.floor(II[0] + WI * RI), Math.floor(II[1] + QI * RI), Math.floor(II[2] + TI * RI)))) return !1
        }
        return !0
      }
      setPicked(II) {
        var RI, sI;
        II !== this.picked && (this.picked = II, null === (RI = this.key) || void 0 === RI || null === (sI = RI.firstElementChild) || void 0 === sI || sI.classList.toggle("Lit", null !== II), null === II && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(II) {
        const {
          anchor: RI
        } = this;
        if (!this.api.readDrawnPosition(II, RI)) return;
        RI[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const II = [],
            RI = [];
          for (let sI = 0; sI < 40; sI++) {
            const WI = sI / 40 * Math.PI * 2,
              [QI, TI] = [Math.cos(WI), Math.sin(WI)];
            II.push(.48 * QI, 0, .48 * TI, .66 * QI, 0, .66 * TI);
            const [eI, gI] = [2 * sI, 2 * sI + 1], [MI, OI] = [(sI + 1) % 40 * 2, (sI + 1) % 40 * 2 + 1];
            RI.push(eI, gI, OI, eI, OI, MI, eI, OI, gI, eI, MI, OI)
          }
          return {
            positions: II,
            indices: RI
          }
        }(), {
          rgb: IR,
          alpha: .9
        }, RI));
        const sI = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = sI, this.ringScale[2] = sI, this.api.setGameMesh(this.ring, {
          anchor: RI,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var WR = sI(39761),
      QR = sI(36787),
      TR = sI(1379),
      eR = sI(39796);
    const gR = (0, QI.memo)((function(II) {
      let {
        controller: RI,
        naughtyEndsAt: sI
      } = II;
      return (0, tI.jsxs)("div", {
        ref: RI.bindRing,
        className: "SecretSantaRing",
        children: [(0, tI.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, tI.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, tI.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: wI,
              strokeDashoffset: wI
            }
          })]
        }), sI > 0 && (0, tI.jsx)(MR, {
          endsAt: sI
        })]
      })
    }));

    function MR(II) {
      let {
        endsAt: RI
      } = II;
      const {
        t: sI
      } = (0, AI.H)(), WI = (0, eR.k)(RI);
      return WI <= 0 ? null : (0, tI.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, tI.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, tI.jsx)(GI.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", sI("secretSantaHud:naughty")]
        }), (0, tI.jsx)("span", {
          children: sI("secretSantaHud:naughtyWait", {
            seconds: WI
          })
        })]
      })
    }
    const OR = "user-magnifying-glass",
      lR = "eyes",
      AR = "tree-christmas",
      cR = {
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

    function zR(II) {
      return II && cR[II] || "snowflake"
    }
    const JR = "SecretSantaDistrictBanner",
      qR = {
        animationDuration: "2200ms"
      },
      XR = (0, QI.memo)((function(II) {
        let {
          controller: RI
        } = II;
        const {
          t: sI
        } = (0, AI.H)(), WI = (0, zI.i)(xI, RI.district.getBanner());
        return WI ? (0, tI.jsxs)("div", {
          className: gI()(JR, `District-${WI.key}`),
          style: qR,
          children: [(0, tI.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, tI.jsx)(GI.b, {
              name: zR(WI.key)
            })
          }), sI(`secretSantaHud:district_${WI.key}`)]
        }, WI.seq) : null
      }));
    var wR = sI(2488),
      ER = sI(1535);
    const kR = "\x01",
      bR = "\x02";

    function xR(II) {
      let {
        scarf: RI,
        className: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)();
      return (0, tI.jsxs)("span", {
        className: gI()("SecretSantaScarf", `Scarf-${RI}`, sI),
        children: [(0, tI.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), WI(`secretSantaHud:scarfName_${RI}`)]
      })
    }
    const SR = {
      santa: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA2OSURBVHic7Z1bbBzVGcf/55y57Xq943ucG5vENAbbQAiBkNL0SlNoUVSgfWh5KJXSQiUqtfBUtUKteIOXPvSlQuoTKq3UQtVWbR8IhXBJTANKIEmJUpLYuRhix85u1rtz5nb6sJes13udmd1ZE/8kP3jGO3P2/Od833++c2YMrBIqJOwGeEDTdf0BADuFEAOEkDkAkwDOJJPJd8NuXLOsKAF0Xe8F8BiAzwMYA5DI75oC8KIQ4kAqlfpnyM1sihUjQCwWG2OMPQXgTgC3VPmzAwCeXEkjgYXdgEbQdf1eSunTAPaUXPWVSADYwBj7t2VZ6TY20TOdLoCm6/r3AfwYwL0AtMKOCCV4ON6FCCW4aDulnxlkjK3VNO0NzrkRSquboGMFiEaja7u6un5FCLkfwO7Sfb2MYl9vN0ZVGROaguPcwlVXFHZrACQAKuf8MAA7lC/QIB0pgK7rdzDGngHwlfJ4P6HJ2NfbjT6JFrdt0xQcMUwYoijCGgBKJBJxDMM40ubmN0WnCaDpuv5NAE8D+DqAntKde2IRPBSPQiZLvYNMCEYUGUe5CbuoARIAejVNO885P92+r9AcHSOAruu9mqY9AeCRvM0sEqEE+3q7sSOiVP18N6PophTHuVW6OQFgQJblI6Zpzraw+Z7pCAFisdgYpfSXAO4DcFfpvnUyw4/6urFOrt/UdTIDAcFH5pKwP0gp3cgYe6sTnVHoAtSymDsiCvb1diNCG79dGVEkzNgOLtluYZMGoEuSpEHDMF7rtKQcpgB1LeaeWMTTgUcVGSfNJc6ohxBiq6raxzl/M6D2B0IoAjRqMb0iE4KbVBmHjSVJ+QYAiqZpac75CX/fIDjaLkCzFtMrEUpwgyzhcNYs3ZwAMKxp2gec8xnfJwmAdgrgyWL6oY9R9DFWyRl1TLmiLQL4tZh+WCczLDhuxXJFPB5/NZPJmNU/3XpaLkBQFtMP1coVjuNEwi5XtPSbx+Pxb1BKfx6UxfTDNk3BoSwvTcpr8kk5GWZSbpUAWjwef5wQ8sOgLaZXZEIwWrlcsSYajX5kGMZ0WxuUJ3ABChYTwLfKQ04QFtMP1coVQog1YZUrAhWgu7v7HkmSngPwQHnICdJi+mGdzGAIgWlraVKmlPYyxv7TbmcUlACarusPEkJ+Vh5yAGBvdxR7A7aYfhhV5UrlCkmSpA3tLlf4FiAaja6NRqOP17KY21pkMf1QoVyxBgBXVVXjnL/Trnb4EiAWi41JkvSLahbzp/1xDEmh1/sqIhOChCwtS8qEkJiqqrOc81PtaIfn3qllMXd3qXi0J9YxIaca3YxWLFcQQja0q1zhRYC6FvNLXVrtI3QQfYwiQihOmuGUK5oSoJbFXCczPNoTC81i+iGhSKGVKxoWoJ7F/F5PLHSL6YewyhUNCaDr+rdXisX0QxjliroCxOPx+wkhT64ki+mVWuUKRVFOmaZ5Luhz1hRA1/U78rNWj5Ru73SL6Ydq5QpCyLCqqu9wzueDPF/NHtQ07R4AT5VOnqwUi+mHauUKQshA0OWKmlmTEBIrTbg7Igr2dkeDOndHs7c7ihFFKt3UA+BOWZafKM+Dfqg5AlRVvRHAzsIIuOy4GFNlxNjKdTvNMK4qlcoVIshyRb0QFCGE3JNfUQAHwJzj4FZVAfsUh6AC7ShX1BSAc76gqmoPgK2FUTDvuBikFMOyhOtAA3QzikHGcNRYWq6glM5RSo/6zQf1bIwty/ICpfRGAOOFjdO2g3FFQtd1EoqGJFapXDHMGPuEc/6en2PX9ZGmac5qmtYL4NbCKOBCwM21AJHrQISM40I4Ls7aDrLXlsD3AGCapp30U7RryMhrmnaGELI2n5ABALOOixGZIUop5DZNrIfBguXgomlBANApxakyayqEuMw5n/RaqmhIAM65oaqqTQgZKU3IKVcgITEolEL6lCUEVwAXTQvz9rV+7aYEaVdgvqReRAgZUFX1tNeE3PCtLOf8YnlCXnBdbJQZFABRxvBpGQjcFbjALWRcd9m+tRLFh5aDknGwxk9CbqaWUDEhn7dd3K7JMF2BCKUr3hklbQcXuYVc0FkOIwQSyX3vEjwn5KaKOdUSMiHAOonBFljRSfmSaWPWsqt0/TWGGMW07QaSkJuuplVLyKOKlD8YgbrCYpErgCnDxFXXaeCvcwSVkJsWoFZCHlUkmEJAJhTSChEh47iYMsyqIacaQSVkT/XkWgk5TikM14VGaceXK0otpheCSMheC/pVE/J2LTcnzIVAtEOTciWL6YUgErLnGZVaCXmDxCAAmEIg2mFJuZbF9ILfhOxrSqtWQlYJgSPQUc6onsX0ip+E7EuAagn5vO3g1vzyFFsIMEJCL1c0ajG94Cch+57UrZSQM0LgqiuKM0qGK0JLyl4sphcqJWRCyDRj7ESthBzErLrNGDvNGLulNCHPOi5USrA2P3Gfdd22lyu8WkwvVEnIGwG8VOu5g0CCcyaTmQHwbP6NVUVez3Ccz682EwDmLRtu6/sCADBn2ZjmJpw2dH6BcUVC/9J8l5Akqea6ncCyYzKZfFcIsUyEv6YNzDq5q8ISAkm7taHAFcAFbmHOav9zd6ZYJvaVep8JdGEP5/yUqqqx0tUUDoAZ28GoIkEiBLYQLStXcFdgmpvIBmQxm+Gy4+IviybSS4f4Kcdx/lgrBAW+sopz/n4kErkFQDS/igAZITDv5EoVyF8pQZcrChazNT6nNsdNG69kTZSN7StCiN85jlPzLS2tWNpmU0qPMsZuArC5sIZmwXVhCoFNcsEZBVeumOEW5uz2d70pBN4yLLxvLgt3VwC8DeC5dDpd8+nLlqwttCwrLcvy/yilNwP4TGH7jOMizgiGWO60lvA3h2C5AucMC4shhZz9Wavc9QDABwD2W5b1k3qdj1Y+qG2a5mw0Gj0nhBgpXV133naxSZbQRQlcH+WKjOPiXAvuahthynbwStYqj/cAcEAI8UIqlXrGsqy6CRitflLeMIxpTdMW87mgmJTPWg7G1VxSdgTgAtBo4yLMWTZmfFQx/XDIsDBpWMviPYBXhRC/TqVSL7R0PqAJtFgstjXviLKEkIFCUuZC4Kx1rVxhNViuKFQxr7TYylbCFAJ/y5iYWn7uDwDsB/BsKpV6vdnjBuoF8y/m2AxgOyFkV9n7nZcxrsjY06UWfx+UpaoicFfgPDdhLffaLWfGdvFK1qzk8w8AeNOyrN/kb0abxpcAuq5vAbCFEDIhhNgJYFedVwsv48H+GDa51xqzRpGXlSuStoNLpt3Wu9oCx00bhwyr0q4DQojnCSFvJ5NJz6/FbEqAaDS6ljG2hVI6BuDLXjp8qKcLE4lBjCcGMZEYxFBPF46+PInkhdxzDzIh6Jeloggz3ELSCSfkHMhalUJOOVMADgJ41XXdE47jnG5mNNQUoNDhjLHRkit8Y/nbrmrRpcmYSAwVO3zz8PKP2tzCu394C/xqFgAQoRQxRnGBWzBE+y2mPhDHh5qC109/jMXKV381rgA4B+AgIWTScZyT9QRZJkA+jm8nhOz20uEAsHN0fc0Or0R6LoWjL0/C4TkDkXXdUOL9xps3YuwLY5DzBuHMx1dwbGoWx6dmMXnyQrOHKwoihHjDdd330un0kof9lgjQ29u723Xd+wBsA/DZRjt+IjGIiU3XrnKvzJ3+BCf+kZtKFQDSTnuj/vjnx7H59s01/6YgxrGzl3BsquG32xTujI9QSv+1sLDwRmFHUYD8ex8eE0JsK38ispzNwz2YSAzirtH1vjq8Ep/89wJO7n8fAGC6oi0hSFZl7Hp4F+KD8aY/e2xqFu+cvIBjU7M483Hde68DhJAjtm3/tjASigLouv4DAN8F8MXyTxU6PHeFD6FLa+3T8KXhaNFxW+Z+9IE4+jb0Y+vdW4shxw+LhoVjU5dyI6S6IK8B+H0ymXweZQK8WOpqto8MY88dW9rS4ZUoiMCN4FYwRONR9K/vR/+G3E8k3trXphUE+fvkqdJwNQXgYDKZ/A7y/+igwHCppfzc+Aas74shY5hwXBeqzKDKUvk5WkZsII7bHtyJoy9Pwsp6uwGTVRnDW4bb1uEFUhmO1KKBZIbDdRxMJAZKBUgAOFP4pW6PcssGL5ldUmUJEVWCKkuQW/ygdlGElyZxJcvrBiJZlZdc4V5iuhcWDROpDMf81SxSi83915SmL+lSQQghUBUJWn50tEKQ2EActz20E4f/fAhpY/lLS/rX92N4ZDiUDk8tGkhlOGzHe4j0FVOEEDC4BSP/WH9BkIiSGyFSQAuyYgNx7Hj4bhz800HEBuLFK7x/Q38gx68Ht2ykFjnmr2Z8d3g5gQb1ckEYo1BlqZg//AgSG4jjq49/LcDWVqfQ4cmMgdQiXxKCg6alWdVxXGQcE5l8WGSMIqLIOUEUCbRDVu7ajlsMKfNXsy3t8HLaZ2vygqSzHOlcyQeyxK6NkDYKUtrhqQzHYoXc0i7aKkA5lu3Asp2iIKosQVWklljeUmvYrFNpJaEKUE4ly+tVkE7t8HI6SoBymrG8QVrDdtLRApRSzfJeTi6uqA4vZ8UIUE5BkPn8JM5KpTMeXbmOWRUgZFYFCJlVAUJmVYCQWRUgZFYFCJlVAUJmVYCQWRUgZFYFCJlVAUJmVYCQ+T9SqbruBWaY5QAAAABJRU5ErkJggg==",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function HR(II) {
      let {
        hat: RI,
        className: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)();
      return (0, tI.jsxs)("span", {
        className: gI()("SecretSantaHat", `Hat-${RI}`, sI),
        children: [(0, tI.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: SR[RI],
          alt: "",
          draggable: !1
        }), WI(`secretSantaHud:hatName_${RI}`)]
      })
    }

    function pR(II) {
      let {
        scarf: RI,
        hat: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)();
      return (0, tI.jsx)(tI.Fragment, {
        children: vR(WI("secretSantaHud:lookName", {
          scarf: kR,
          hat: bR
        }), (0, tI.jsx)(xR, {
          scarf: RI
        }), (0, tI.jsx)(HR, {
          hat: sI
        }))
      })
    }

    function vR(II) {
      for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
      const TI = [];
      return II.split(kR).forEach(((II, RI) => {
        RI > 0 && TI.push(sI[0]), II.split(bR).forEach(((II, RI) => {
          RI > 0 && TI.push(sI[1]), TI.push(II)
        }))
      })), TI.map(((II, RI) => (0, tI.jsx)(QI.Fragment, {
        children: II
      }, RI)))
    }
    const KR = {
        circle: {
          icon: OR,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: OR,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: AR,
          text: "secretSantaHud:targetLit"
        }
      },
      rR = (0, QI.memo)((function(II) {
        var RI, sI, WI;
        let {
          controller: TI,
          market: eI,
          hint: MI,
          nextHintAt: OI,
          pulse: lI,
          rush: cI
        } = II;
        const {
          t: zI
        } = (0, AI.H)(), JI = (0, wR.g)("hiddenPlayerNames"), qI = null !== (RI = null === MI || void 0 === MI ? void 0 : MI.santaHintState) && void 0 !== RI ? RI : "none", XI = null !== (sI = null === MI || void 0 === MI ? void 0 : MI.santaHintTargetName) && void 0 !== sI ? sI : null, wI = null !== XI && (0, tI.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, ER.e)(XI, JI)
        }), EI = "hunting" === qI && null !== MI, kI = EI && !0 === MI.santaHintTreeLit, bI = function(II, RI) {
          const [sI, WI] = (0, QI.useState)(null);
          RI && (null === sI || void 0 === sI ? void 0 : sI.contract) !== II && WI({
            contract: II,
            until: performance.now() + 1e4
          });
          const TI = (null === sI || void 0 === sI ? void 0 : sI.contract) === II ? sI.until : 0,
            eI = (0, eR.k)(TI);
          0 !== TI && 0 === eI && WI({
            contract: II,
            until: 0
          });
          return RI && eI > 0
        }(null !== (WI = null === MI || void 0 === MI ? void 0 : MI.santaHintContract) && void 0 !== WI ? WI : 0, EI && MI.santaHintCircleR > 0 && !kI && !cI), xI = EI && !0 === MI.santaHintCatchUp;
        let SI, HI = `${qI}-${null!==XI&&void 0!==XI?XI:""}`;
        if (MI && "none" !== qI && wI)
          if ("lost" === qI) SI = (0, tI.jsxs)(tI.Fragment, {
            children: [(0, tI.jsx)(GI.b, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", vR(zI("secretSantaHud:lostLine", {
              name: kR
            }), wI)]
          });
          else if (null !== MI.santaHintScarf) {
          var pI, vI;
          HI += `-scarf-${MI.santaHintScarf}-${null!==(pI=MI.santaHintHat)&&void 0!==pI?pI:""}`, SI = vR(zI("secretSantaHud:lookingFor", {
            name: kR,
            clue: bR
          }), wI, (0, tI.jsx)(jR, {
            scarf: MI.santaHintScarf,
            hat: null !== (vI = MI.santaHintHat) && void 0 !== vI ? vI : null
          }))
        } else {
          const II = null === eI || void 0 === eI ? void 0 : eI.santaMarketDistricts[MI.santaHintDistrict];
          HI += `-district-${null!==II&&void 0!==II?II:"?"}`, SI = vR(zI("secretSantaHud:findIn", {
            name: kR,
            district: bR
          }), wI, (0, tI.jsxs)("span", {
            className: gI()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== II && `District-${II}`),
            children: [(0, tI.jsx)(GI.b, {
              name: zR(II)
            }), " ", void 0 !== II ? zI(`secretSantaHud:district_${II}`) : "?"]
          }))
        } else SI = zI("secretSantaHud:finding");
        const [KI, rI] = (0, QI.useState)({
          key: HI,
          pulse: lI
        });
        KI.key !== HI && rI({
          key: HI,
          pulse: lI
        });
        const dI = KI.key === HI && lI !== KI.pulse;
        return (0, tI.jsxs)("div", {
          className: gI()("SecretSantaTarget", `State-${qI}`),
          children: [SI, "hunting" === qI && (0, tI.jsxs)(tI.Fragment, {
            children: [(0, tI.jsx)(dR, {
              controller: TI,
              nextHintAt: OI,
              note: kI ? "lit" : bI ? xI ? "catchUp" : "circle" : null
            }), dI && (0, tI.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, lI)]
          })]
        }, HI)
      }));

    function dR(II) {
      let {
        controller: RI,
        nextHintAt: sI,
        note: WI
      } = II;
      const {
        t: TI
      } = (0, AI.H)(), eI = (0, eR.k)(sI), [gI, MI] = (0, QI.useState)(null), [OI, lI] = (0, QI.useState)(null);
      (0, QI.useLayoutEffect)((() => {
        if (!gI) return;
        const II = () => {
          const II = gI.offsetWidth,
            RI = gI.offsetHeight;
          lI((sI => sI && sI.width === II && sI.height === RI ? sI : {
            width: II,
            height: RI
          }))
        };
        II();
        const RI = new ResizeObserver(II);
        return RI.observe(gI), () => {
          RI.disconnect()
        }
      }), [gI]);
      return (0, tI.jsxs)(tI.Fragment, {
        children: [(0, tI.jsx)("div", {
          ref: MI,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: OI && OI.width > 8 && OI.height > 8 && (0, tI.jsx)("svg", {
            viewBox: `0 0 ${OI.width} ${OI.height}`,
            children: (0, tI.jsx)("path", {
              ref: RI.bindCountdown,
              d: `M${OI.width/2} 2H${OI.width-2}V${OI.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === WI ? (0, tI.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, tI.jsx)(GI.b, {
            name: "arrows-rotate"
          }), " ", TI("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, eI)
          })]
        }) : (0, tI.jsx)(nR, {
          kind: WI
        }, WI)]
      })
    }

    function jR(II) {
      let {
        scarf: RI,
        hat: sI
      } = II;
      return (0, tI.jsxs)(tI.Fragment, {
        children: [(0, tI.jsx)(xR, {
          scarf: RI,
          className: "SecretSantaClueChip"
        }), null !== sI && (0, tI.jsxs)(tI.Fragment, {
          children: [(0, tI.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, tI.jsx)(HR, {
            hat: sI,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function nR(II) {
      let {
        kind: RI
      } = II;
      const {
        t: sI
      } = (0, AI.H)(), {
        icon: WI,
        text: QI
      } = KR[RI];
      return (0, tI.jsxs)("div", {
        className: gI()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${RI}`),
        children: [(0, tI.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, tI.jsx)(GI.b, {
            name: WI
          })
        }), " ", sI(QI)]
      })
    }
    const ZR = "SecretSantaTip",
      LR = (0, QI.memo)((function(II) {
        let {
          controller: RI
        } = II;
        const {
          t: sI
        } = (0, AI.H)(), WI = (0, zI.i)(rI, RI.tips.getShown());
        return WI ? (0, tI.jsxs)("div", {
          className: ZR,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, tI.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, tI.jsx)(GI.b, {
              name: pI[WI.tip]
            })
          }), (0, tI.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, tI.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, tI.jsx)(GI.b, {
                name: "lightbulb"
              }), " ", sI("secretSantaHud:tipTitle")]
            }), (0, tI.jsx)("span", {
              className: "SecretSantaTipLine",
              children: sI(`secretSantaHud:tip_${WI.tip}`)
            })]
          })]
        }, WI.id) : null
      })),
      CR = "SecretSantaRushBanner",
      FR = {
        animationDuration: "4500ms"
      },
      iR = (0, QI.memo)((function(II) {
        let {
          shownAt: RI
        } = II;
        const {
          t: sI
        } = (0, AI.H)(), WI = (0, eR.k)(0 === RI ? 0 : RI + 4500);
        return 0 === RI || 0 === WI ? null : (0, tI.jsxs)("div", {
          className: CR,
          style: FR,
          children: [(0, tI.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, tI.jsx)(GI.b, {
              name: "bells"
            })
          }), (0, tI.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, tI.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: sI("secretSantaHud:rushTitle")
            }), (0, tI.jsx)("span", {
              className: "SecretSantaRushLine",
              children: sI("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function mR(II) {
      let {
        litAt: RI,
        hunters: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)(), QI = (0, eR.k)(RI);
      return (0, tI.jsxs)("span", {
        className: gI()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: QI <= 0
        }),
        children: [(0, tI.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, tI.jsx)(GI.b, {
            name: AR
          })
        }), " ", QI > 0 ? WI("secretSantaHud:treeLightsOn", {
          seconds: QI
        }) : WI(sI > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function VR(II) {
      let {
        on: RI
      } = II;
      return (0, tI.jsx)("span", {
        className: gI()("SecretSantaTreeLightString", {
          On: RI
        }),
        "aria-hidden": "true"
      })
    }
    const DR = (0, QI.memo)((function(II) {
      var RI, sI;
      let {
        controller: QI,
        market: TI,
        hint: eI,
        pulse: MI,
        treeLightsOn: OI,
        santaDistricts: lI
      } = II;
      const {
        t: cI
      } = (0, AI.H)(), zI = null !== (RI = null === eI || void 0 === eI ? void 0 : eI.santaHintState) && void 0 !== RI ? RI : "none", JI = "hunting" === zI && eI ? eI.santaHintDistrict : -1, qI = null !== (sI = null === TI || void 0 === TI ? void 0 : TI.santaMarketDistricts) && void 0 !== sI ? sI : WI, XI = "hunting" === zI && TI && eI ? function(II, RI) {
        const {
          santaHintCircleX: sI,
          santaHintCircleZ: WI,
          santaHintCircleR: QI,
          santaHintContract: TI
        } = RI;
        if (null === sI || null === WI || QI <= 0) return null;
        const [eI, gI] = EI(II, sI, WI), MI = 200 * QI / II.santaMarketSize, OI = tR(eI), lI = Math.sqrt(Math.max(0, (MI / 2) ** 2 - (OI - eI) ** 2)), AI = tR(gI - lI >= 9 ? gI - lI : gI + lI);
        return {
          left: eI,
          top: gI,
          size: MI,
          contract: TI,
          badgeLeft: OI,
          badgeTop: AI
        }
      }(TI, eI) : null;
      return (0, tI.jsxs)("div", {
        ref: QI.bindMap,
        className: gI()("SecretSantaMinimap", `State-${zI}`, {
          WithCircle: null !== XI
        }),
        children: [(0, tI.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, tI.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: qI.map(((II, RI) => (0, tI.jsxs)("div", {
            className: gI()("SecretSantaDistrict", `District-${II}`, {
              Target: RI === JI
            }),
            "data-district": RI,
            children: [(0, tI.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, tI.jsx)(GI.b, {
                name: zR(II)
              })
            }), (0, tI.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: cI(`secretSantaHud:district_${II}`)
            }), "greatTree" === II && (0, tI.jsx)(VR, {
              on: OI
            })]
          }, II)))
        }), JI >= 0 && (0, tI.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: BR(JI),
          children: [(0, tI.jsx)("div", {
            ref: QI.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, tI.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, MI)]
        }), lI.map((II => (0, tI.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: BR(II),
          "aria-label": cI("secretSantaHud:santaArea"),
          children: (0, tI.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, tI.jsx)(GI.b, {
              name: lR
            })
          })
        }, II))), XI && (0, tI.jsxs)("div", {
          ref: QI.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, tI.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${XI.left}%`,
              top: `${XI.top}%`,
              width: `${XI.size}%`,
              height: `${XI.size}%`
            }
          }, XI.contract), (0, tI.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${XI.badgeLeft}%`,
              top: `${XI.badgeTop}%`
            },
            children: (0, tI.jsx)(GI.b, {
              name: OR
            })
          }, `badge-${XI.contract}`)]
        }), (0, tI.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, tI.jsx)("div", {
            ref: QI.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, tI.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, tI.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, tI.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, tI.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === zI && (0, tI.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, tI.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, tI.jsx)(GI.b, {
              name: "snowflake"
            })
          }), (0, tI.jsx)("span", {
            className: "SmallTextBold",
            children: cI("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function BR(II) {
      const [RI, sI] = kI(II);
      return {
        left: `${RI}%`,
        top: `${sI}%`
      }
    }

    function tR(II) {
      return Math.min(91, Math.max(9, II))
    }

    function fR(II) {
      let {
        bells: RI
      } = II;
      return (0, tI.jsx)("div", {
        className: gI()("SecretSantaFrost", `Bells-${RI}`),
        "aria-hidden": "true",
        children: (0, tI.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function YR(II) {
      let {
        bells: RI
      } = II;
      const {
        t: sI
      } = (0, AI.H)();
      return (0, tI.jsxs)("span", {
        className: gI()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${RI}`),
        children: [(0, tI.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, tI.jsx)(GI.b, {
            name: "bell"
          })
        }), " ", sI(2 === RI ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const UR = [],
      GR = [JR, CR, ZR];

    function uR(II) {
      var RI, sI;
      let {
        controller: WI
      } = II;
      const QI = (0, zI.i)(LI, WI.getView());
      return (0, tI.jsxs)(tI.Fragment, {
        children: [QI.shown && (0, tI.jsx)(fR, {
          bells: QI.bells
        }), (0, tI.jsx)("div", {
          ref: WI.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, tI.jsx)(gR, {
          controller: WI,
          naughtyEndsAt: QI.naughtyEndsAt
        }), QI.shown && (0, tI.jsxs)(tI.Fragment, {
          children: [(0, tI.jsx)(hR, {
            controller: WI,
            status: QI.status,
            endsAt: QI.endsAt,
            bells: QI.bells,
            treeLitAt: QI.treeLitAt,
            rush: QI.rush,
            rushBannerAt: QI.rushBannerAt
          }), (0, tI.jsx)(NR, {
            controller: WI,
            market: QI.market,
            hint: QI.hint,
            pulse: QI.pulse,
            treeLightsOn: 0 !== QI.treeLitAt,
            rush: QI.rush,
            santaDistricts: null !== (RI = null === (sI = QI.status) || void 0 === sI ? void 0 : sI.santaStatusSantaDistricts) && void 0 !== RI ? RI : UR
          }), (0, tI.jsx)(WR.d, {
            children: (0, tI.jsx)(rR, {
              controller: WI,
              market: QI.market,
              hint: QI.hint,
              nextHintAt: QI.nextHintAt,
              pulse: QI.pulse,
              rush: QI.rush
            })
          })]
        })]
      })
    }

    function NR(II) {
      let {
        controller: RI,
        market: sI,
        hint: WI,
        pulse: TI,
        treeLightsOn: eI,
        rush: MI,
        santaDistricts: OI
      } = II;
      const {
        t: lI
      } = (0, AI.H)(), [cI, zI] = (0, QI.useState)(null);
      (0, NI.i)(cI, aR);
      const JI = MI ? OI : UR;
      return (0, tI.jsx)("div", {
        ref: zI,
        className: gI()("SecretSantaMapPanel", {
          WithLegendRoom: MI
        }),
        children: (0, tI.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, tI.jsx)(DR, {
            controller: RI,
            market: sI,
            hint: WI,
            pulse: TI,
            treeLightsOn: eI,
            santaDistricts: JI
          }), MI && (0, tI.jsxs)("div", {
            className: gI()("SecretSantaMapLegend", {
              Empty: 0 === JI.length
            }),
            children: [(0, tI.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, tI.jsx)(GI.b, {
                name: lR
              })
            }), (0, tI.jsx)("span", {
              children: lI("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function aR(II) {
      const RI = () => {
        const RI = II.getBoundingClientRect();
        let sI = 0;
        for (const II of yR()) II.left < RI.right && II.right > RI.left && (sI = Math.max(sI, II.bottom));
        const WI = (0, NI.g)(RI.left, RI.right, sI);
        oR(II, "--ss-map-top", sI + 6), oR(II, "--ss-map-bottom", null === WI ? null : (0, NI.d)(II) - WI + 6)
      };
      RI();
      const sI = PR(RI);
      return {
        layout: RI,
        clear: () => {
          sI(), II.style.removeProperty("--ss-map-top"), II.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function oR(II, RI, sI) {
      const WI = null === sI ? "" : `${Math.ceil(sI)}px`;
      II.style.getPropertyValue(RI) !== WI && II.style.setProperty(RI, WI)
    }

    function PR(II) {
      const RI = document.querySelector(`.${QR.i}`),
        sI = new ResizeObserver(II);
      for (const TI of [document.querySelector(`.${QR.f}`), RI]) TI && sI.observe(TI);
      const WI = new MutationObserver(II),
        QI = null === RI || void 0 === RI ? void 0 : RI.querySelector(".TopRightElementsRight");
      return QI && WI.observe(QI, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        sI.disconnect(), WI.disconnect()
      }
    }

    function yR() {
      const II = `.${QR.i}`,
        RI = document.querySelectorAll(`.${QR.f}, ${II} .TopRightIcon:not(.TopRightTray *), ${II} .CondensedSocialBarInner`);
      return Array.from(RI, (II => II.getBoundingClientRect())).filter((II => II.width > 0 && II.height > 0))
    }
    const hR = (0, QI.memo)((function(II) {
      let {
        controller: RI,
        status: sI,
        endsAt: WI,
        bells: TI,
        treeLitAt: eI,
        rush: gI,
        rushBannerAt: MI
      } = II;
      const {
        t: OI
      } = (0, AI.H)(), [lI, cI] = (0, QI.useState)(null);
      return function(II) {
        (0, QI.useLayoutEffect)((() => {
          if (!II) return;
          const RI = document.documentElement;
          let sI = 0,
            WI = window.innerWidth;
          const QI = () => {
              II.style.removeProperty("top");
              const WI = yR(),
                QI = Array.from(II.children).filter((II => II instanceof HTMLElement && !GR.some((RI => II.classList.contains(RI))))),
                TI = II.getBoundingClientRect(),
                eI = QI.map((II => {
                  const RI = TI.left + II.offsetLeft,
                    sI = TI.top + II.offsetTop;
                  return {
                    left: RI,
                    right: RI + II.offsetWidth,
                    top: sI,
                    bottom: sI + II.offsetHeight
                  }
                }));
              let gI = 0;
              for (let II = 0; II < WI.length; II++) {
                let II = gI;
                for (const RI of eI)
                  for (const sI of WI) {
                    RI.left < sI.right + QR.d && RI.right > sI.left - QR.d && RI.top + gI < sI.bottom + 4 && RI.bottom + gI > sI.top && (II = Math.max(II, Math.ceil(sI.bottom + 4 - RI.top)))
                  }
                if (II === gI) break;
                gI = II
              }
              gI > 0 && (II.style.top = `${II.getBoundingClientRect().top+gI}px`);
              const MI = Math.max(0, ...eI.map((II => II.bottom - TI.top)));
              (0, TR.e)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (sI = Math.max(sI, Math.ceil(II.getBoundingClientRect().top + MI)), RI.style.setProperty("--ss-top-bar-bottom", `${sI}px`))
            },
            TI = () => {
              window.innerWidth !== WI && (WI = window.innerWidth, sI = 0), QI()
            };
          QI();
          const eI = new ResizeObserver(QI);
          eI.observe(II);
          const gI = PR(QI),
            MI = new MutationObserver((II => {
              II.some((II => {
                const RI = II.target instanceof Element ? II.target : II.target.parentElement;
                return !(null !== RI && void 0 !== RI && RI.closest(".SecretSantaClock"))
              })) && QI()
            }));
          MI.observe(II, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const OI = new MutationObserver((II => {
              II.some((II => II.target instanceof Element && II.target.classList.contains("Chat"))) && QI()
            })),
            lI = document.querySelector(".TopLeftElements");
          return lI && OI.observe(lI, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", TI), () => {
            eI.disconnect(), gI(), MI.disconnect(), OI.disconnect(), window.removeEventListener("resize", TI), RI.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [II])
      }(lI), (0, tI.jsxs)("div", {
        ref: cI,
        className: "SecretSantaTop",
        children: [(0, tI.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, tI.jsx)(Is, {
            endsAt: WI,
            rush: gI
          }), sI && (0, tI.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, tI.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, tI.jsx)(GI.b, {
                name: "star"
              }), " ", sI.santaStatusPoints]
            }, sI.santaStatusPoints), (0, tI.jsx)("span", {
              className: "SecretSantaRank",
              children: OI("secretSantaHud:rank", {
                rank: sI.santaStatusRank,
                players: sI.santaStatusPlayers
              })
            })]
          })]
        }), sI && (0, tI.jsx)(Rs, {
          status: sI,
          bells: TI,
          treeLitAt: eI
        }), (0, tI.jsx)(XR, {
          controller: RI
        }), (0, tI.jsx)(iR, {
          shownAt: MI
        }), (0, tI.jsx)(LR, {
          controller: RI
        })]
      })
    }));

    function Is(II) {
      let {
        endsAt: RI,
        rush: sI
      } = II;
      const WI = (0, eR.k)(RI);
      return 0 === RI ? (0, tI.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, tI.jsxs)("span", {
        className: gI()("SecretSantaClock", {
          Rush: sI,
          Urgent: WI <= 30
        }),
        children: [(0, tI.jsx)(GI.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, tI.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, eR.e)(WI)
        }, sI ? WI : void 0)]
      })
    }
    const Rs = (0, QI.memo)((function(II) {
      let {
        status: RI,
        bells: sI,
        treeLitAt: WI
      } = II;
      const {
        t: QI
      } = (0, AI.H)(), TI = Math.min(2, Math.max(0, RI.santaStatusHunters)), eI = RI.santaStatusScarf, gI = (0, tI.jsx)(pR, {
        scarf: eI,
        hat: RI.santaStatusHat
      });
      let MI = (0, tI.jsx)("span", {
        children: vR(QI("secretSantaHud:youWearLook", {
          look: kR
        }), gI)
      });
      if (RI.santaStatusKnown) {
        const II = RI.santaStatusHatKnown ? vR(QI("secretSantaHud:spottedLook", {
          look: kR
        }), gI) : vR(QI("secretSantaHud:spottedScarf", {
          scarf: kR
        }), (0, tI.jsx)(xR, {
          scarf: eI
        }));
        MI = (0, tI.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, tI.jsx)(GI.b, {
            name: "eye"
          }), " ", II]
        })
      }
      let OI = null;
      return 0 !== WI ? OI = (0, tI.jsx)(mR, {
        litAt: WI,
        hunters: TI
      }) : 0 !== sI ? OI = (0, tI.jsx)(YR, {
        bells: sI
      }) : TI > 0 && (OI = (0, tI.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, tI.jsx)(GI.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", QI(1 === TI ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, tI.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [OI, MI]
      }, TI)
    }));
    var ss = sI(3432);
    const Ws = [226, 36, 52],
      Qs = [246, 250, 255],
      Ts = [168, 214, 255],
      es = [24, 24, 28],
      gs = [44, 44, 50],
      Ms = [112, 112, 122],
      Os = [255, 112, 36];

    function ls(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [II[0], II[1], II[2], sI],
        maxColor: [RI[0], RI[1], RI[2], sI]
      }, {
        timeFraction: 1,
        minColor: [II[0], II[1], II[2], 0],
        maxColor: [RI[0], RI[1], RI[2], 0]
      }]
    }

    function As(II, RI, sI) {
      let [WI, QI, TI] = II;
      return {
        pos1: [WI - RI, QI, TI - RI],
        pos2: [WI + RI, QI + sI, TI + RI]
      }
    }

    function cs(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const sI = .45 * RI;
      return [{
        texture: "square_particle",
        ...As(II, sI, 1.4 * RI),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * RI,
        maxSize: .34 * RI,
        manualEmitCount: Math.round(26 * RI),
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
        colorGradients: ls(gs, Ms, .95),
        hideDist: 48,
        blendMode: ss.i.Standard
      }, {
        texture: "square_particle",
        ...As(II, .6 * sI, 1.2 * RI),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * RI),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [es[0], es[1], es[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [es[0], es[1], es[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: ss.i.Standard
      }, {
        texture: "glint",
        ...As(II, .7 * sI, 1.2 * RI),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * RI),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: ls(Os, Ws),
        hideDist: 48,
        blendMode: ss.i.Add
      }]
    }

    function zs(II, RI) {
      return {
        texture: "glint",
        ...As(II, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: RI,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: ls(Qs, Ts),
        hideDist: 16,
        blendMode: ss.i.Add
      }
    }
    var qs = sI(117);
    const Xs = "harp_pling",
      ws = "cloth1",
      Es = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      ks = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      bs = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      xs = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Ss = "keysJingle",
      Hs = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      ps = [.6, 1.35],
      vs = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Ks(II, RI) {
      return 1 === RI ? II : {
        ...II,
        manualEmitCount: Math.max(1, Math.round(II.manualEmitCount * RI))
      }
    }
    class rs {
      constructor(II, RI) {
        this.api = II, this.localPlayerId = RI, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, qs.isMobile)() ? .6 : 1, II.preloadSounds([Xs, Ss, ws])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(II) {
        const RI = this.hint;
        this.hint = II, "none" !== II.santaHintState && (RI && RI.santaHintContract === II.santaHintContract ? null === RI.santaHintScarf && null !== II.santaHintScarf ? this.play(ks) : null === RI.santaHintHat && null !== II.santaHintHat && this.play(bs) : this.play(Es))
      }
      receiveStatus(II) {
        (II.santaStatusKnown && !this.spotted || II.santaStatusHatKnown && !this.hatSpotted) && this.play(xs), this.spotted = II.santaStatusKnown, this.hatSpotted = II.santaStatusHatKnown;
        const RI = !0 === II.santaStatusRush;
        if (RI !== this.rush) {
          if (this.rush = RI, RI) {
            const [II, RI] = ps;
            this.api.playSound(this.localPlayerId, Ss, II, RI), this.play(vs)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, ws, .5, 1.2)
      }
      setBells(II) {
        this.bells = II;
        const RI = Hs[II],
          [sI, WI] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((II, QI) => {
          var TI;
          const [eI, gI] = null !== (TI = RI[QI]) && void 0 !== TI ? TI : [0, 1], MI = Math.min(1, eI * sI), OI = gI * WI;
          var lI;
          (0 === MI && II.target > 0 && II.sound && this.stopLater(II), II.target = MI, MI > 0 && OI !== II.rate) && (II.rate = OI, null === (lI = II.sound) || void 0 === lI || lI.rate(OI))
        }))
      }
      receiveFx(II) {
        let {
          santaFxKind: RI,
          santaFxAt: sI
        } = II;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === RI) sI && this.burst(cs(sI));
          else if ("toTunnel" === RI) this.later(300, (() => {
          const [II, RI, sI] = this.ahead();
          this.burst([zs([II, RI - 1, sI], 36)])
        }));
        else {
          const [II, RI, sI] = this.ahead();
          this.burst(cs([II, RI - .6, sI], .8))
        }
      }
      frame(II) {
        const {
          cameraPosition: RI,
          cameraDirection: sI
        } = II;
        this.camera[0] = RI[0], this.camera[1] = RI[1], this.camera[2] = RI[2], this.look[0] = sI[0], this.look[1] = sI[1], this.look[2] = sI[2];
        const WI = performance.now(),
          QI = Math.min(.1, (WI - (this.lastFrameAt || WI)) / 1e3);
        this.lastFrameAt = WI;
        for (const eI of this.layers) {
          if (0 === eI.volume && 0 === eI.target && !eI.sound) continue;
          eI.target > 0 && !eI.sound && (eI.sound = this.api.playSound(this.localPlayerId, Ss, 0, eI.rate, void 0, !0));
          const II = (eI.target > eI.volume ? 3 : 1.2) * QI;
          var TI;
          if (eI.volume = eI.target > eI.volume ? Math.min(eI.target, eI.volume + II) : Math.max(eI.target, eI.volume - II), eI.volume <= 0 && 0 === eI.target) this.silence(eI);
          else null === (TI = eI.sound) || void 0 === TI || TI.setRelativeVolume(eI.volume)
        }
      }
      dispose() {
        for (const II of this.timers) window.clearTimeout(II);
        this.timers.clear();
        for (const II of this.layers) II.target = 0, this.silence(II)
      }
      silence(II) {
        var RI;
        null === (RI = II.sound) || void 0 === RI || RI.stop(), II.sound = null, II.volume = 0
      }
      stopLater(II) {
        const RI = II.sound,
          sI = window.setTimeout((() => {
            this.timers.delete(sI), II.sound === RI && 0 === II.target && this.silence(II)
          }), II.volume / 1.2 * 1e3 + 150);
        this.timers.add(sI)
      }
      ahead() {
        const [II, RI, sI] = this.camera, [WI, QI, TI] = this.look;
        return [II + 1.8 * WI, RI + 1.8 * QI - .35, sI + 1.8 * TI]
      }
      later(II, RI) {
        const sI = window.setTimeout((() => {
          this.timers.delete(sI), RI()
        }), II);
        this.timers.add(sI)
      }
      play(II) {
        for (const [RI, sI, WI] of II) 0 === RI ? this.api.playSound(this.localPlayerId, Xs, sI, WI) : this.later(RI, (() => {
          this.api.playSound(this.localPlayerId, Xs, sI, WI)
        }))
      }
      burst(II) {
        for (const RI of II) this.api.playParticleEffect(Ks(RI, this.particleShare))
      }
    }
    class ds {
      constructor(II) {
        this.api = II, this.wait = null
      }
      rA(II) {
        const RI = performance.now();
        this.wait = {
          min: II.santaFlyoverMin,
          max: II.santaFlyoverMax,
          start: II.santaFlyoverStart,
          until: RI + II.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: RI
        }
      }
      frame(II) {
        const RI = this.wait;
        if (!RI) return;
        const sI = performance.now(),
          WI = sI - RI.lastFrameAt;
        RI.lastFrameAt = sI, sI > RI.until ? this.wait = null : null !== RI.loadedAt ? (RI.settledFrames = WI <= 60 ? RI.settledFrames + 1 : 0, RI.settledFrames >= 6 && sI - RI.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : II && this.isLoaded(RI, II) && (RI.loadedAt = sI)
      }
      isLoaded(II, RI) {
        let {
          min: sI,
          max: WI,
          start: QI
        } = II;
        if (RI[0] < sI[0] || RI[0] > WI[0] || RI[2] < sI[2] || RI[2] > WI[2]) return !1;
        const TI = yI.i.kA,
          eI = II => II.map((II => Math.floor(II / TI))),
          gI = [eI(RI), eI(QI)],
          [MI, OI] = [eI(sI), eI(WI)];
        for (let lI = MI[0]; lI <= OI[0]; lI++)
          for (let II = MI[1]; II <= OI[1]; II++)
            for (let RI = MI[2]; RI <= OI[2]; RI++) {
              if (gI.some((sI => {
                  let [WI, QI, TI] = sI;
                  return (lI - WI) ** 2 + (II - QI) ** 2 + (RI - TI) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(lI * TI, II * TI, RI * TI)) return !1
            }
        return !0
      }
    }
    var ns = sI(42115),
      Zs = sI(1605);
    class Ls {
      constructor(II) {
        this.api = II, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.cA()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.cA()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.cA()
      }
      resend() {
        this.sent = null, this.cA()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      cA() {
        var II, RI, sI;
        const WI = (0, Zs.ab)().gameRender(),
          QI = null !== (II = null === (RI = null !== (sI = null === WI || void 0 === WI ? void 0 : WI.backing) && void 0 !== sI ? sI : null === WI || void 0 === WI ? void 0 : WI.canvas) || void 0 === RI ? void 0 : RI.width) && void 0 !== II ? II : 0;
        if (QI <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const TI = window.innerWidth / window.innerHeight,
          eI = (0, ns.c)(QI),
          gI = this.sent;
        if (gI && Math.abs(TI / gI.aspect - 1) < .02 && Math.abs(eI / gI.tagScale - 1) < .02) return;
        this.sent = {
          aspect: TI,
          tagScale: eI
        };
        const MI = {
          santaViewAspect: TI,
          santaTagScale: eI
        };
        this.api.sendMessageToServer("secretSantaView", MI)
      }
    }
    var Cs = sI(42371);
    const Fs = [20, 9, 20],
      is = [8, 12],
      ms = .3,
      Vs = [.05, .13],
      Ds = {
        kind: "smokePuff"
      },
      Bs = [245, 250, 255],
      ts = {
        capacity: 900,
        perS: 80
      },
      fs = {
        capacity: 360,
        perS: 34
      };
    class Ys {
      constructor(II) {
        this.api = II, this.tier = (0, qs.isMobile)() ? fs : ts, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(II) {
        const RI = performance.now(),
          sI = 0 === this.lastMs ? 0 : Math.min(RI - this.lastMs, 250) / 1e3;
        if (this.lastMs = RI, !this.api.particlesEnabled()) return void this.dispose();
        const WI = Math.hypot(II[0] - this.last[0], II[1] - this.last[1], II[2] - this.last[2]) > 20;
        if (this.last[0] = II[0], this.last[1] = II[1], this.last[2] = II[2], WI && this.dispose(), (WI || RI >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = RI + 250, this.roofed = this.hasRoof(II)), this.roofed) return void(this.budget = 0);
        const QI = this.at;
        let TI;
        QI[0] = II[0], QI[1] = II[1] + 7, QI[2] = II[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * sI, this.tier.perS / 4), TI = Math.floor(this.budget), this.budget -= TI) : (this.system = this.api.createParticles(this.opts(), {
          pos: QI,
          half: Fs
        }), TI = Math.floor(this.tier.capacity / 2)), TI > 0 && (this.system.moveTo(QI, Fs), this.system.emit(TI))
      }
      dispose() {
        var II;
        null === (II = this.system) || void 0 === II || II.dispose(), this.system = null
      }
      hasRoof(II) {
        let [RI, sI, WI] = II;
        const QI = Math.floor(RI),
          TI = Math.floor(WI);
        let eI = 0;
        for (let gI = Math.floor(sI) + 1; gI <= Math.floor(sI) + 16; gI++)
          if (eI = this.api.isSolidToPlayerBlockId(this.api.getBlockId(QI, gI, TI)) ? eI + 1 : 0, eI >= 4) return !0;
        return !1
      }
      opts() {
        const [II, RI, sI] = Bs;
        return {
          texture: Ds,
          capacity: this.tier.capacity,
          minLifeTime: is[0] / Cs.c,
          maxLifeTime: is[1] / Cs.c,
          minEmitPower: 1.1 * Cs.c * .8,
          maxEmitPower: 1.1 * Cs.c * 1.2,
          minSize: Vs[0],
          maxSize: Vs[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [ms, -1, ms],
          colorGradients: [{
            timeFraction: 0,
            minColor: [II, RI, sI, 0]
          }, {
            timeFraction: .12,
            minColor: [II, RI, sI, .9]
          }, {
            timeFraction: .85,
            minColor: [II, RI, sI, .9]
          }, {
            timeFraction: 1,
            minColor: [II, RI, sI, 0]
          }],
          blendMode: ss.i.Standard
        }
      }
    }
    var Us = sI(39729);
    const Gs = [{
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
      us = (0, QI.memo)((function() {
        const {
          t: II
        } = (0, AI.H)();
        return (0, tI.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Gs.map((RI => {
            let {
              icon: sI,
              title: WI,
              line: QI,
              points: TI
            } = RI;
            return (0, tI.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, tI.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, tI.jsx)(GI.b, {
                  name: sI
                })
              }), (0, tI.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, tI.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: II(WI)
                }), (0, tI.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: II(QI, {
                    points: TI
                  })
                })]
              })]
            }, WI)
          })), (0, tI.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, tI.jsx)(GI.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, tI.jsx)("span", {
              children: II("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Ns = "secretSantaIntroShown";
    class as {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = II => {
          this.element = II, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(II) {
        this.armedUntil = performance.now() + II + 3e3
      }
      close() {
        const II = performance.now();
        this.closable(II) && this.fadeOut(II, 1)
      }
      frame(II) {
        const RI = performance.now(),
          sI = this.snowAlpha(RI);
        if ("off" === this.stage) {
          if (!(sI >= 1 && (!II || RI < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", RI)
        }
        const WI = Math.min(1, (RI - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (sI >= 1) return void this.draw(WI);
          if (!(RI < this.armedUntil)) return sI > 0 ? void this.draw(WI * sI) : (this.setStage("off", RI), void this.draw(0));
          this.armedUntil = 0, this.startIntro(RI, WI)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(RI)), this.snowCleared ||= sI <= 0, !(RI >= this.introUntil || this.snowCleared && sI > 0)) return void this.draw(WI);
          this.fadeOut(RI, this.drawn)
        }
        const QI = this.outFrom * (1 - (RI - this.stageAt) / 200);
        QI <= 0 && this.setStage("off", RI), this.draw(Math.max(0, QI))
      }
      closable(II) {
        return "intro" === this.stage && II - this.stageAt >= 1e3
      }
      setStage(II, RI) {
        this.stage = II, this.stageAt = RI, this.drawClosable(!1)
      }
      startIntro(II, RI) {
        const sI = this.introCount();
        lI.j.setItem(Ns, sI + 1), this.introUntil = II + (sI < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", II), this.stageAt = II - 300 * RI
      }
      fadeOut(II, RI) {
        this.outFrom = Math.max(0, RI), this.setStage("out", II)
      }
      introCount() {
        var II;
        return null !== (II = lI.j.getItem(Ns)) && void 0 !== II ? II : 0
      }
      snowAlpha(II) {
        var RI, sI, WI, QI;
        (null === (RI = this.fade) || void 0 === RI || !RI.isConnected) && II - this.fadeLookedAt >= 250 && (this.fadeLookedAt = II, this.fade = document.querySelector(`[${Us.e}]`));
        const TI = null === (sI = this.fade) || void 0 === sI ? void 0 : sI.style;
        if (!TI || "none" === TI.display) return 0;
        const eI = null !== (WI = null === (QI = TI.backgroundColor.match(/\d+/g)) || void 0 === QI ? void 0 : QI.slice(0, 3).map(Number)) && void 0 !== WI ? WI : [];
        return 3 === eI.length && eI.every((II => II >= 200)) && Number(TI.opacity) || 0
      }
      draw(II) {
        const RI = Math.round(100 * II) / 100;
        this.element && RI !== this.drawn && (this.drawn = RI, this.element.style.opacity = String(RI), this.element.style.display = RI > 0 ? "flex" : "none")
      }
      drawClosable(II) {
        this.element && II !== this.drawnClosable && (this.drawnClosable = II, this.element.classList.toggle("Closable", II))
      }
    }
    const os = (0, QI.memo)((function(II) {
        let {
          controller: RI
        } = II;
        const {
          t: sI
        } = (0, AI.H)(), {
          isTouchScreen: WI
        } = (0, MI.n)(["isTouchScreen"]), TI = (0, OI.v)();
        return (0, QI.useEffect)((() => {
          const II = () => {
            RI.close()
          };
          return window.addEventListener("pointerdown", II, !0), () => {
            window.removeEventListener("pointerdown", II, !0)
          }
        }), [RI]), (0, tI.jsx)("div", {
          ref: RI.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, tI.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, tI.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, tI.jsx)(GI.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), sI("secretSantaHud:titleName")]
            }), (0, tI.jsx)(us, {}), !TI && (0, tI.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, tI.jsx)(GI.b, {
                name: WI ? "hand-back-point-up" : "computer-mouse"
              }), sI(WI ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Ps = "SecretSantaMode";

    function ys(II) {
      document.body.classList.toggle("SecretSantaPodium", II)
    }
    const hs = function(II, RI, sI, WI) {
      let {
        localPlayerId: eI
      } = WI;
      const gI = new DI((() => {
          var II;
          null === (II = cI) || void 0 === II || II.wrapStarted()
        })),
        MI = new as,
        OI = [0, 0, 0];
      let lI = null,
        AI = null,
        cI = null,
        zI = null,
        JI = null,
        qI = null,
        XI = null,
        wI = null;
      const EI = II => {
          lI && null !== II && II !== eI && !wI && (wI = {
            target: II,
            at: performance.now(),
            first: null
          })
        },
        kI = (II, RI) => {
          wI = null, gI.pressGift(II.at, RI)
        },
        bI = (II, RI, sI) => {
          const WI = [0, 0, 0];
          sI && II.readDrawnPosition(RI.target, WI) ? RI.first ? kI(RI, function(II, RI, sI, WI) {
            const QI = sI[0] - II[0],
              TI = sI[1] - II[1],
              eI = sI[2] - II[2],
              gI = Math.hypot(QI, TI, eI);
            return 0 === gI || WI <= 0 ? {
              distance: gI,
              awaySpeed: 0
            } : {
              distance: gI,
              awaySpeed: (QI * (sI[0] - RI[0]) + TI * (sI[1] - RI[1]) + eI * (sI[2] - RI[2])) / gI / WI
            }
          }(sI, RI.first.pos, WI, (performance.now() - RI.first.at) / 1e3)) : RI.first = {
            pos: WI,
            at: performance.now()
          } : kI(RI, null)
        };
      return {
        onCreate: II => {
          lI = II, document.body.classList.add(Ps), cI = new rs(II, eI), zI = new Ys(II), JI = new ds(II), qI = new Ls(II);
          const RI = new sR(II, (RI => {
            const sI = {
              santaGiveTarget: RI
            };
            II.sendMessageToServer("secretSantaGive", sI), EI(RI)
          }));
          XI = RI, AI = (0, TI.N)((0, QI.createElement)(QI.Fragment, null, (0, QI.createElement)(uR, {
            controller: gI
          }), (0, QI.createElement)(oI, {
            controller: gI,
            aim: RI
          }), (0, QI.createElement)(YI, {
            controller: gI
          }), (0, QI.createElement)(os, {
            controller: MI
          })))
        },
        onClose: () => {
          var II, RI, sI, WI, QI;
          document.body.classList.remove(Ps), ys(!1), null === (II = AI) || void 0 === II || II(), AI = null, gI.dispose(), null === (RI = cI) || void 0 === RI || RI.dispose(), cI = null, null === (sI = zI) || void 0 === sI || sI.dispose(), zI = null, JI = null, null === (WI = qI) || void 0 === WI || WI.dispose(), qI = null, null === (QI = XI) || void 0 === QI || QI.dispose(), XI = null, lI = null
        },
        onPlayerAltAction: (II, RI, sI, WI, QI, TI) => {
          EI(TI)
        },
        onPlayerAttackEntity: (II, RI) => {
          EI(RI)
        },
        onAfterRender: (II, RI) => {
          var sI, WI, QI, TI, AI;
          const qI = null !== (sI = lI) && void 0 !== sI && sI.readDrawnPosition(eI, OI) ? OI : null;
          wI && lI && bI(lI, wI, qI), null === (WI = XI) || void 0 === WI || WI.frame(RI, qI, gI.getView().naughtyEndsAt > performance.now()), gI.frame(RI.cameraHeading, qI), null === (QI = cI) || void 0 === QI || QI.frame(RI), null === (TI = zI) || void 0 === TI || TI.onAfterRender(RI.cameraPosition), null === (AI = JI) || void 0 === AI || AI.frame(qI), MI.frame(gI.getView().shown)
        },
        onReceivedMessageFromServer: (II, RI) => {
          var sI;
          if ("secretSantaHint" === II) gI.receiveHint(RI), null === (sI = cI) || void 0 === sI || sI.receiveHint(RI);
          else if ("secretSantaStatus" === II) {
            var WI;
            gI.receiveStatus(RI), null === (WI = cI) || void 0 === WI || WI.receiveStatus(RI)
          } else if ("secretSantaWrap" === II) {
            wI && kI(wI, null);
            const {
              santaWrapMs: II,
              santaWrapDone: sI
            } = RI;
            gI.receiveWrap(II, sI)
          } else if ("secretSantaMarket" === II) {
            var QI;
            null === (QI = cI) || void 0 === QI || QI.reset(), gI.receiveMarket(RI)
          } else if ("secretSantaBells" === II) {
            var TI;
            const {
              santaBellsLevel: II
            } = RI;
            gI.receiveBells(II), null === (TI = cI) || void 0 === TI || TI.setBells(II)
          } else if ("secretSantaFx" === II) {
            var eI;
            const II = RI;
            "toTunnel" === II.santaFxKind && gI.snowBlink(), null === (eI = cI) || void 0 === eI || eI.receiveFx(II)
          } else if ("secretSantaTip" === II) gI.tips.rA(RI.santaTipMoment);
          else if ("secretSantaFlyover" === II) {
            var OI, AI;
            if (null === (OI = JI) || void 0 === OI || OI.rA(RI), MI.receiveFlyover(RI.santaFlyoverWaitMs), MI.isFirstMatches()) null === (AI = lI) || void 0 === AI || AI.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === II) {
            const {
              santaPodiumShown: II
            } = RI;
            var zI;
            if (ys(II), !II) null === (zI = qI) || void 0 === zI || zI.resend()
          }
        }
      }
    }
  },
  42371: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      d: () => TI
    });
    const WI = 1 / .6,
      QI = {
        kind: "smokePuff"
      };
    class TI {
      constructor(II, RI, sI) {
        this.style = II, this.capacity = RI, this.half = sI, this.particles = null, this.lastFrame = -1
      }
      emit(II, RI, sI) {
        let TI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return sI !== this.lastFrame && (this.lastFrame = sI, this.particles || (this.particles = II.createParticles(function(II, RI) {
          const [
            [sI, TI, eI],
            [gI, MI, OI]
          ] = II.colours;
          return {
            texture: II.soft ? QI : "square_particle",
            capacity: RI,
            minLifeTime: II.life[0] / WI,
            maxLifeTime: II.life[1] / WI,
            minEmitPower: II.power[0] * WI,
            maxEmitPower: II.power[1] * WI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * WI * WI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [sI, TI, eI, II.alpha],
              maxColor: [gI, MI, OI, II.alpha]
            }, {
              timeFraction: 1,
              minColor: [sI, TI, eI, 0],
              maxColor: [gI, MI, OI, 0]
            }],
            blendMode: II.blendMode
          }
        }(this.style, this.capacity), {
          pos: RI,
          half: this.half
        })), this.particles.moveTo(RI, this.half), this.particles.emit(TI), !0)
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null
      }
    }
  },
  42115: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    const WI = 1400,
      QI = .45;

    function TI(II) {
      return II < WI ? Math.pow(WI / II, QI) : 1
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);