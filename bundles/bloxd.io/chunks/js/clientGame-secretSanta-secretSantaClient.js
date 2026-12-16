export const id = 31;
export const ids = [31];
export const modules = {
  39038: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(7082),
      rI = iI(7064);

    function mI(II) {
      let {
        children: JI,
        showing: iI,
        globallyUniqueKey: mI,
        alwaysMountChildren: EI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: wI = !1
      } = II;
      return (0, rI.e)(!0, iI, mI, wI), (0, pI.b)(gI, iI), iI || EI ? JI : null
    }
  },
  12428: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => wI,
      i: () => gI
    });
    iI(19);
    var pI = iI(2670),
      rI = iI(1946),
      mI = iI(1928);
    const EI = II => {
        var JI, iI;
        return (0, mI.l)() && null !== (JI = null === (iI = (0, rI.g)()) || void 0 === iI ? void 0 : iI.getGlyphForNoaAction(II)) && void 0 !== JI ? JI : null
      },
      gI = "controllerGlyph:",
      wI = II => II.startsWith(gI);
    mI.b, pI.h, pI.e
  },
  12267: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      g: () => rI
    });
    let pI = null;
    const rI = function(II) {
        const JI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pI = JI, () => {
          pI === JI && (pI = null)
        }
      },
      mI = () => {
        var II;
        return null !== (II = pI) && void 0 !== II && II.canCycle() ? pI.cycle : null
      }
  },
  67384: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => zi
    });
    const pI = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var rI = iI(66),
      mI = iI(4411),
      EI = iI(1427),
      gI = iI.n(EI),
      wI = iI(12),
      MI = iI(1928),
      uI = iI(32),
      xI = iI(1566),
      kI = iI(42251),
      eI = iI(2002),
      PI = iI(19);
    var DI = iI(67386),
      LI = iI(67393);
    const XI = 2 * Math.PI * 17;

    function HI(II, JI, iI) {
      const {
        santaMarketMinX: pI,
        santaMarketMinZ: rI,
        santaMarketSize: mI
      } = II;
      return (0, LI.c)(JI, iI, {
        mapMinX: pI,
        mapMaxX: pI + mI,
        mapMinZ: rI,
        mapMaxZ: rI + mI
      })
    }

    function qI(II) {
      const JI = 100 / 3;
      return [II % 3 * JI, Math.floor(II / 3) * JI]
    }

    function hI(II, JI, iI) {
      return function(II, JI, iI, pI, rI) {
        const mI = iI / 3,
          EI = II => Math.min(2, Math.max(0, Math.floor(II / mI)));
        return 3 * EI(rI - JI) + 2 - EI(pI - II)
      }(II.santaMarketMinX, II.santaMarketMinZ, II.santaMarketSize, JI, iI)
    }
    const ZI = "secretSantaDistrictEntered",
      KI = "data-here";
    class yI {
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
      update(II, JI, iI, pI, rI) {
        const mI = performance.now(),
          EI = 100 / II.santaMarketSize,
          gI = 4 + .008 * Math.min(1e3, mI - this.lastAt),
          wI = Math.hypot(JI - this.lastLeft, iI - this.lastTop) > gI * EI;
        this.lastLeft = JI, this.lastTop = iI, this.lastAt = mI;
        const MI = wI ? -1 : this.here,
          uI = function(II, JI, iI, pI, rI) {
            if (II >= 0) {
              const JI = 100 / 3,
                [mI, EI] = qI(II);
              if (iI >= mI - rI && iI <= mI + JI + rI && pI >= EI - rI && pI <= EI + JI + rI) return II
            }
            return JI
          }(MI, pI, JI, iI, 1.5 * EI);
        if (uI !== this.here) {
          var xI, kI, eI;
          this.here = uI;
          const JI = II.santaMarketDistricts[uI];
          MI >= 0 && mI - (null !== (xI = this.bannerAt[uI]) && void 0 !== xI ? xI : -1 / 0) >= 8e3 ? (this.bannerAt[uI] = mI, this.bannerSeq++, this.setBanner({
            key: JI,
            seq: this.bannerSeq,
            at: mI
          })) : (null !== (kI = null === (eI = this.getBanner()) || void 0 === eI ? void 0 : eI.key) && void 0 !== kI ? kI : JI) !== JI && this.setBanner(null)
        }
        var PI, DI;
        this.here !== this.drawnHere && (null === (PI = this.drawnCell) || void 0 === PI || PI.removeAttribute(KI), this.drawnCell = rI.querySelector(`[data-district="${this.here}"]`), null === (DI = this.drawnCell) || void 0 === DI || DI.setAttribute(KI, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(II) {
        null === II && null === this.banner || (this.banner = II, PI.p.Mx(ZI, II))
      }
    }

    function cI(II, JI) {
      if (!II || "none" === II.santaHintState || null === II.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === II.santaHintState) return {
        kind: "lost"
      };
      var iI;
      if (null !== II.santaHintScarf) return {
        kind: "look",
        scarf: II.santaHintScarf,
        hat: null !== (iI = II.santaHintHat) && void 0 !== iI ? iI : null
      };
      const pI = null === JI || void 0 === JI ? void 0 : JI.santaMarketDistricts[II.santaHintDistrict];
      return pI ? {
        kind: "district",
        district: pI
      } : {
        kind: "hunting"
      }
    }
    const nI = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift",
        naughty: "ban"
      },
      CI = ["blend", "clues", "bells", "tree", "coal"],
      FI = "secretSantaGiftedTipNext";
    const NI = "secretSantaTipChanged";
    class AI {
      constructor() {
        this.shown = null, this.count = 0, this.pp = null, this.hideTimer = null
      }
      jx(II) {
        this.clearTimers(), this.pp = setTimeout((() => {
          var JI;
          this.pp = null;
          const {
            tip: iI,
            next: pI
          } = function(II, JI) {
            if ("caught" === II || "coaled" === II) return {
              tip: II,
              next: JI
            };
            const iI = JI % CI.length;
            return {
              tip: CI[iI],
              next: iI + 1
            }
          }(II, null !== (JI = uI.g.getItem(FI)) && void 0 !== JI ? JI : 0);
          "gifted" === II && uI.g.setItem(FI, pI), this.showNow({
            tip: iI,
            id: ++this.count
          })
        }), 700)
      }
      show(II) {
        this.clearTimers(), this.showNow({
          tip: II,
          id: ++this.count
        })
      }
      showNaughty(II, JI) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: cI(II, JI)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(II) {
        this.set(II), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(II) {
        II !== this.shown && (this.shown = II, PI.p.Mx(NI, II))
      }
      clearTimers() {
        this.pp && (clearTimeout(this.pp), this.pp = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class VI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = II, this.minSpanMs = JI, this.element = null, this.animation = null
      }
      bind(II, JI, iI) {
        this.element = II, this.run(JI, iI)
      }
      run(II) {
        var JI;
        let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (JI = this.animation) || void 0 === JI || JI.cancel(), this.animation = null, !this.element || null === II) return;
        const pI = Math.max(1, iI, this.minSpanMs),
          rI = pI - iI,
          mI = II => Math.max(0, Math.min(1, II / pI));
        this.animation = this.element.animate([this.at(mI(Math.max(0, II) + rI)), this.at(mI(rI))], {
          duration: Math.max(1, II),
          fill: "forwards"
        })
      }
    }

    function bI() {
      return new VI((II => ({
        opacity: .5 + .5 * II
      })), 5e3)
    }
    class WI {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(II, JI, iI) {
        var pI, rI;
        this.forgetOldRoundTrips(II);
        const mI = II - this.lastPressAt;
        if (this.lastPressAt = II, mI < this.quietMs() || this.awaitingTimedOut(II) || "idle" !== this.state || iI || II < this.cooldownUntil || null === JI) return 0;
        const EI = Math.max(0, JI.awaySpeed) * ((null !== (pI = this.averageRoundTrip) && void 0 !== pI ? pI : 300) / 1e3);
        return JI.distance + EI > 5 ? 0 : (this.state = "predicted", this.predictedAt = II, 500 + (null !== (rI = this.averageRoundTrip) && void 0 !== rI ? rI : 0))
      }
      jx(II, JI, iI) {
        const pI = JI > 0 || !iI,
          rI = "predicted" === this.state;
        return iI && (this.cooldownUntil = II + 1e3), pI && rI ? this.learnRoundTrip(II, II - this.predictedAt) : pI && this.awaitingTimedOut(II) && (this.timedOutPressAt = null), JI > 0 ? (this.state = "confirmed", rI ? null : {
          kind: "start",
          ms: JI
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: iI
        })
      }
      expired(II) {
        var JI;
        return !("predicted" !== this.state || II - this.predictedAt < 1200 + (null !== (JI = this.averageRoundTrip) && void 0 !== JI ? JI : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(II, II - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var II;
        const JI = this.recentRoundTrips.reduce(((II, JI) => {
          let {
            ms: iI
          } = JI;
          return Math.max(II, iI)
        }), null !== (II = this.averageRoundTrip) && void 0 !== II ? II : 0);
        return Math.max(300, JI > 0 ? 1.5 * JI + 300 : 1e3)
      }
      awaitingTimedOut(II) {
        return null !== this.timedOutPressAt && II - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(II) {
        for (; this.recentRoundTrips.length > 0 && II - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(II, JI) {
        const iI = Math.min(2e3, Math.max(0, JI));
        this.averageRoundTrip = null === this.averageRoundTrip ? iI : this.averageRoundTrip + .3 * (iI - this.averageRoundTrip), this.recentRoundTrips.push({
          at: II,
          ms: iI
        })
      }
    }
    const GI = "secretSantaHudChanged",
      jI = "SecretSantaHudShown",
      oI = "SecretSantaMatchOrFinish",
      fI = "SecretSantaNaughtyLock",
      sI = ["Wrapping", "Naughty", "Cancelled"],
      tI = {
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
    class SI {
      constructor(II) {
        this.onWrapStart = II, this.view = tI, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new VI((II => ({
          strokeDashoffset: 1 - II
        }))), this.targetGlow = bI(), this.circleFade = bI(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new WI, this.district = new yI, this.tips = new AI, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = II => {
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
          var JI;
          this.stopRing(), this.ring = II, this.ringFill = null !== (JI = null === II || void 0 === II ? void 0 : II.querySelector(".SecretSantaRingFill")) && void 0 !== JI ? JI : null;
          const iI = this.view.naughtyEndsAt - performance.now();
          II && iI > 0 && this.runRing("Naughty", iI)
        }, this.bindFlash = II => {
          var JI;
          null === (JI = this.flashAnimation) || void 0 === JI || JI.cancel(), this.flashAnimation = null, this.flash = II
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(II) {
        this.district.reset(), this.tips.clear(), this.Mx({
          ...this.view,
          market: II,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(II) {
        II !== this.view.bells && this.Mx({
          ...this.view,
          bells: II
        })
      }
      receiveHint(II) {
        const JI = this.view.hint,
          iI = TI(this.view.nextHintAt, performance.now() + II.santaHintNextInMs, 1e3),
          pI = iI > this.view.nextHintAt,
          rI = !JI || JI.santaHintContract !== II.santaHintContract || JI.santaHintDistrict !== II.santaHintDistrict || JI.santaHintCircleX !== II.santaHintCircleX || JI.santaHintCircleZ !== II.santaHintCircleZ,
          mI = "hunting" === II.santaHintState && (pI || rI) ? this.view.pulse + 1 : this.view.pulse;
        mI !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Mx({
          ...this.view,
          hint: II,
          nextHintAt: iI,
          pulse: mI
        }), this.restartCountdown()
      }
      receiveStatus(II) {
        var JI, iI;
        const pI = performance.now(),
          rI = TI(this.view.endsAt, pI + II.santaStatusMsLeft),
          mI = II.santaStatusNaughtyMs > 0 ? TI(this.view.naughtyEndsAt, pI + II.santaStatusNaughtyMs) : 0,
          EI = 0 !== mI && 0 === this.view.naughtyEndsAt,
          gI = null !== (JI = II.santaStatusTreeLitInMs) && void 0 !== JI ? JI : null,
          wI = null === gI ? 0 : TI(this.view.treeLitAt, pI + gI),
          MI = !0 === II.santaStatusRush,
          uI = MI && 0 === this.view.rushBannerAt ? pI : this.view.rushBannerAt;
        this.Mx({
          ...this.view,
          status: II,
          endsAt: rI,
          naughtyEndsAt: mI,
          treeLitAt: wI,
          rush: MI,
          rushBannerAt: uI,
          shown: II.santaStatusMsLeft > 0
        }), this.scheduleEnd(rI - pI), EI ? (this.runRing("Naughty", II.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === mI && null !== (iI = this.ring) && void 0 !== iI && iI.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(II, JI) {
        if (!this.view.shown) return;
        const iI = this.wrap.press(II, JI, this.view.naughtyEndsAt > II);
        iI > 0 && this.startWrapRing(Math.max(1, iI - (performance.now() - II)))
      }
      receiveWrap(II, JI) {
        const iI = this.wrap.jx(performance.now(), II, JI);
        "start" === (null === iI || void 0 === iI ? void 0 : iI.kind) ? this.startWrapRing(iI.ms): "end" === (null === iI || void 0 === iI ? void 0 : iI.kind) && this.endWrapRing(iI.done)
      }
      snowBlink() {
        var II, JI, iI;
        null === (II = this.flashAnimation) || void 0 === II || II.cancel();
        this.flashAnimation = null !== (JI = null === (iI = this.flash) || void 0 === iI ? void 0 : iI.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== JI ? JI : null
      }
      frame(II, JI) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: iI,
          hint: pI
        } = this.view;
        if (!this.view.shown || !iI || !JI || !this.arrow || !this.map) return;
        const [rI, mI] = HI(iI, JI[0], JI[2]), EI = Math.min(100, Math.max(0, rI)), gI = Math.min(100, Math.max(0, mI)), wI = Math.min(95, Math.max(5, EI)), MI = Math.min(95, Math.max(5, gI)), uI = Math.round(180 * function(II) {
          return II - DI.f
        }(II) / Math.PI), xI = `${wI.toFixed(1)}% ${MI.toFixed(1)}% ${uI}`;
        xI !== this.drawnArrow && (this.drawnArrow = xI, this.arrow.style.left = `${wI.toFixed(1)}%`, this.arrow.style.top = `${MI.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${uI}deg)`), this.district.update(iI, EI, gI, hI(iI, JI[0], JI[2]), this.map);
        const kI = "hunting" === (null === pI || void 0 === pI ? void 0 : pI.santaHintState) ? pI : null,
          eI = null !== kI && function(II, JI) {
            let [iI, , pI] = JI;
            const {
              santaHintCircleX: rI,
              santaHintCircleZ: mI,
              santaHintCircleR: EI
            } = II;
            return null !== rI && null !== mI && EI > 0 && Math.hypot(iI - rI, pI - mI) <= EI
          }(kI, JI);
        eI !== this.drawnInCircle && (this.drawnInCircle = eI, this.map.toggleAttribute("data-in-circle", eI))
      }
      dispose() {
        var II;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(oI), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (II = this.flashAnimation) || void 0 === II || II.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(jI, fI), this.view = tI
      }
      Mx(II) {
        this.view = II, document.body.classList.toggle(jI, II.shown), document.body.classList.toggle(fI, II.shown && 0 !== II.naughtyEndsAt), II.shown && (this.clearFinishEnd(), document.body.classList.add(oI)), PI.p.Mx(GI, II, !0)
      }
      scheduleEnd(II) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Mx({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(oI)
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
      runRing(II, JI) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(II);
        const [iI, pI] = "Wrapping" === II ? [XI, 0] : [0, XI], rI = [{
          strokeDashoffset: iI
        }, {
          strokeDashoffset: pI
        }], mI = this.ringFill.animate(rI, {
          duration: JI,
          fill: "forwards"
        });
        this.ringAnimation = mI, "Naughty" === II && (mI.onfinish = () => {
          this.ringAnimation === mI && this.stopRing()
        })
      }
      startWrapRing(II) {
        this.runRing("Wrapping", II), this.onWrapStart()
      }
      endWrapRing(II) {
        const JI = this.ring;
        if (null === JI || void 0 === JI || !JI.classList.contains("Wrapping")) return;
        var iI, pI;
        II ? null === (iI = this.ringAnimation) || void 0 === iI || iI.finish() : null === (pI = this.ringAnimation) || void 0 === pI || pI.pause();
        JI.classList.toggle("Cancelled", !II);
        const rI = JI.animate([{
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
        this.ringEndAnimation = rI, rI.onfinish = () => {
          this.ringEndAnimation === rI && this.stopRing()
        }
      }
      stopRing() {
        var II, JI, iI;
        null === (II = this.ringAnimation) || void 0 === II || II.cancel(), null === (JI = this.ringEndAnimation) || void 0 === JI || JI.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (iI = this.ring) || void 0 === iI || iI.classList.remove(...sI)
      }
    }

    function TI(II, JI) {
      return 0 === II || JI - II > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? JI : Math.min(II, JI)
    }
    var dI = iI(1453);
    const aI = "secretSantaControlsShown",
      OI = (0, rI.memo)((function(II) {
        let {
          controller: JI
        } = II;
        const {
          isTouchScreen: iI
        } = (0, wI.o)(["isTouchScreen"]), pI = (0, MI.D)(), {
          t: mI
        } = (0, xI.D)(), EI = (0, eI.h)(GI, JI.getView()).shown, PI = (0, kI.l)(), [DI] = (0, rI.useState)((() => {
          var II;
          return null !== (II = uI.g.getItem(aI)) && void 0 !== II ? II : 0
        })), [LI, XI] = (0, rI.useState)(DI >= 2), [HI, qI] = (0, rI.useState)(!1), hI = (0, rI.useRef)(!1), ZI = iI && !pI, KI = !LI && HI && EI && !ZI;
        return (0, rI.useEffect)((() => {
          if (!EI || HI || LI) return;
          const II = setTimeout((() => {
            qI(!0)
          }), 16500);
          return () => {
            clearTimeout(II)
          }
        }), [EI, HI, LI]), (0, rI.useEffect)((() => {
          !KI || PI || hI.current || (hI.current = !0, uI.g.setItem(aI, DI + 1))
        }), [KI, PI, DI]), (0, rI.useEffect)((() => {
          !LI && HI && EI && ZI && (JI.tips.show("give"), uI.g.setItem(aI, DI + 1), XI(!0))
        }), [LI, HI, EI, ZI, JI, DI]), (0, kI.m)(KI ? "secretSanta" : null, PI, (() => {
          XI(!0)
        })), KI ? (0, dI.jsxs)("div", {
          className: gI()("ControlsTutorialDiv", {
            Covered: PI
          }),
          children: [(0, dI.jsx)(kI.i, {}), (0, dI.jsx)(kI.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, dI.jsx)(kI.d, {
            header: mI("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), pI && (0, dI.jsx)(kI.d, {
            header: mI("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var YI = iI(88),
      RI = iI(1908),
      QI = iI(42442),
      UI = iI(6446);

    function lI() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const vI = (0, rI.memo)((function(II) {
      let {
        controller: JI,
        aim: iI
      } = II;
      const pI = (0, eI.h)(GI, JI.getView()).shown,
        {
          clientEscMenuOptions: mI
        } = (0, wI.o)(["clientEscMenuOptions"]),
        EI = mI.touchActionButtons ? QI.f.Context : QI.f.Primary,
        [gI, MI] = (0, rI.useState)(lI);
      return (0, eI.d)(UI.e, (() => {
        MI(lI())
      })), pI && null !== gI && void 0 !== gI && gI.isConnected ? (0, YI.createPortal)((0, dI.jsx)(zI, {
        aim: iI,
        slot: EI
      }, EI), gI) : null
    }));

    function zI(II) {
      let {
        aim: JI,
        slot: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)();
      return (0, dI.jsx)(QI.e, {
        ref: JI.bindKey,
        slot: iI,
        className: "SecretSantaGiveKey",
        label: pI("secretSantaHud:giveKey"),
        ...(0, QI.k)((II => {
          II && JI.press()
        })),
        children: (0, dI.jsx)(RI.d, {
          name: "gift"
        })
      })
    }
    var BI = iI(955);

    function IJ(II, JI, iI) {
      const pI = iI[0] - II[0],
        rI = iI[2] - II[2],
        mI = Math.hypot(JI[0], JI[2]);
      let EI = II[1];
      const gI = mI > 0 ? (pI * JI[0] + rI * JI[2]) / mI : 0;
      gI > 0 && (EI += JI[1] / mI * gI), EI = Math.max(iI[1], Math.min(iI[1] + 1.8, EI));
      const wI = [pI, EI - II[1], rI],
        MI = Math.hypot(wI[0], wI[1], wI[2]),
        uI = Math.hypot(JI[0], JI[1], JI[2]);
      if (0 === MI || 0 === uI) return 0;
      const xI = (wI[0] * JI[0] + wI[1] * JI[1] + wI[2] * JI[2]) / (MI * uI);
      return 180 * Math.acos(Math.max(-1, Math.min(1, xI))) / Math.PI
    }
    const JJ = [1, .82, .3],
      iJ = BI.g.ue * BI.g.playerEyeToHeightRatio;
    class pJ {
      constructor(II, JI) {
        this.api = II, this.give = JI, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = II => {
          this.key = II, this.shownCheckedAt = -1 / 0, II || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(II, JI, iI) {
        this.refreshShown();
        const pI = this.shown && JI && !iI ? this.Le(II, JI) : null;
        this.setPicked(pI), null !== pI && this.drawRing(pI)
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
          const JI = this.key;
          this.setShown(null !== JI && null !== JI.offsetParent && "visible" === getComputedStyle(JI).visibility)
        }
      }
      setShown(II) {
        II !== this.shown && (this.shown = II, document.body.classList.toggle("SecretSantaGiveKeyOn", II))
      }
      Le(II, JI) {
        const {
          api: iI,
          drawn: pI,
          eye: rI
        } = this;
        return rI[0] = JI[0], rI[1] = JI[1] + iJ, rI[2] = JI[2], this.candidates.length = 0, iI.forEachEntity((mI => {
            if (iI.isLocalPlayer(mI) || !iI.isEntityInteractable(mI) || !iI.isEntityDrawn(mI) || !iI.readDrawnPosition(mI, pI)) return;
            const EI = Math.hypot(pI[0] - JI[0], pI[1] - JI[1], pI[2] - JI[2]);
            if (EI > 5 || IJ(rI, II.cameraDirection, pI) > 90) return;
            const gI = this.feet[this.candidates.length] ??= [0, 0, 0];
            gI[0] = pI[0], gI[1] = pI[1], gI[2] = pI[2], this.candidates.push({
              id: mI,
              feet: gI,
              distance: EI
            })
          })),
          function(II, JI, iI, pI) {
            var rI, mI;
            let EI = null,
              gI = 1 / 0;
            for (const wI of iI) {
              const iI = IJ(II, JI, wI.feet);
              iI > 20 || (iI < gI || iI === gI && null !== EI && wI.distance < EI.distance) && pI(wI) && (EI = wI, gI = iI)
            }
            return null !== (rI = null === (mI = EI) || void 0 === mI ? void 0 : mI.id) && void 0 !== rI ? rI : null
          }(II.cameraPosition, II.cameraDirection, this.candidates, (II => this.canSee(rI, II.feet)))
      }
      canSee(II, JI) {
        const {
          api: iI
        } = this, pI = JI[0] - II[0], rI = JI[1] + 1.2 - II[1], mI = JI[2] - II[2], EI = Math.ceil(Math.hypot(pI, rI, mI) / .25);
        for (let gI = 1; gI < EI; gI++) {
          const JI = gI / EI;
          if (iI.isSolidToPlayerBlockId(iI.getBlockId(Math.floor(II[0] + pI * JI), Math.floor(II[1] + rI * JI), Math.floor(II[2] + mI * JI)))) return !1
        }
        return !0
      }
      setPicked(II) {
        var JI, iI;
        II !== this.picked && (this.picked = II, null === (JI = this.key) || void 0 === JI || null === (iI = JI.firstElementChild) || void 0 === iI || iI.classList.toggle("Lit", null !== II), null === II && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(II) {
        const {
          anchor: JI
        } = this;
        if (!this.api.readDrawnPosition(II, JI)) return;
        JI[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const II = [],
            JI = [];
          for (let iI = 0; iI < 40; iI++) {
            const pI = iI / 40 * Math.PI * 2,
              [rI, mI] = [Math.cos(pI), Math.sin(pI)];
            II.push(.48 * rI, 0, .48 * mI, .66 * rI, 0, .66 * mI);
            const [EI, gI] = [2 * iI, 2 * iI + 1], [wI, MI] = [(iI + 1) % 40 * 2, (iI + 1) % 40 * 2 + 1];
            JI.push(EI, gI, MI, EI, MI, wI, EI, MI, gI, EI, wI, MI)
          }
          return {
            positions: II,
            indices: JI
          }
        }(), {
          rgb: JJ,
          alpha: .9
        }, JI));
        const iI = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = iI, this.ringScale[2] = iI, this.api.setGameMesh(this.ring, {
          anchor: JI,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var rJ = iI(42458),
      mJ = iI(42503),
      EJ = iI(1477),
      gJ = iI(1639),
      wJ = iI(42480);
    const MJ = (0, rI.memo)((function(II) {
      let {
        controller: JI,
        naughtyEndsAt: iI
      } = II;
      return (0, dI.jsxs)("div", {
        ref: JI.bindRing,
        className: "SecretSantaRing",
        children: [(0, dI.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, dI.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, dI.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: XI,
              strokeDashoffset: XI
            }
          })]
        }), iI > 0 && (0, dI.jsx)(uJ, {
          endsAt: iI
        })]
      })
    }));

    function uJ(II) {
      let {
        endsAt: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)(), pI = (0, wJ.i)(JI);
      return pI <= 0 ? null : (0, dI.jsxs)(gJ.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, dI.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, dI.jsx)(RI.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", iI("secretSantaHud:naughty")]
        }), (0, dI.jsx)("span", {
          children: iI("secretSantaHud:naughtyWait", {
            seconds: pI
          })
        })]
      })
    }
    const xJ = "user-magnifying-glass",
      kJ = "eyes",
      eJ = "tree-christmas",
      PJ = {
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

    function DJ(II) {
      return II && PJ[II] || "snowflake"
    }
    const LJ = "SecretSantaDistrictBanner",
      XJ = {
        animationDuration: "2200ms"
      },
      HJ = (0, rI.memo)((function(II) {
        let {
          controller: JI
        } = II;
        const {
          t: iI
        } = (0, xI.D)(), pI = (0, eI.h)(ZI, JI.district.getBanner()), [mI, EI] = (0, rI.useState)(null), wI = function(II) {
          const [JI, iI] = (0, rI.useState)(-1);
          return (0, rI.useEffect)((() => {
            if (!II) return;
            const {
              seq: JI,
              element: pI
            } = II, rI = () => {
              const II = null === pI.nextElementSibling;
              return II && iI(JI), II
            };
            if (rI() || !pI.parentElement) return;
            const mI = new MutationObserver((() => {
              rI() && mI.disconnect()
            }));
            return mI.observe(pI.parentElement, {
              childList: !0
            }), () => {
              mI.disconnect()
            }
          }), [II]), JI
        }(mI);
        return pI && pI.seq !== wI ? (0, dI.jsxs)(gJ.d, {
          level: 3,
          surface: "hud",
          className: gI()(LJ, `District-${pI.key}`),
          style: XJ,
          onAnimationEnd: II => {
            II.target === II.currentTarget && EI({
              seq: pI.seq,
              element: II.currentTarget
            })
          },
          children: [(0, dI.jsx)(gJ.d, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, dI.jsx)(RI.d, {
              name: DJ(pI.key)
            })
          }), iI(`secretSantaHud:district_${pI.key}`)]
        }, pI.seq) : null
      }));
    var qJ = iI(2734),
      hJ = iI(1622);
    const ZJ = "\x01",
      KJ = "\x02";

    function yJ(II) {
      let {
        scarf: JI,
        className: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)();
      return (0, dI.jsxs)("span", {
        className: gI()("SecretSantaScarf", `Scarf-${JI}`, iI),
        children: [(0, dI.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), pI(`secretSantaHud:scarfName_${JI}`)]
      })
    }
    const cJ = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function nJ(II) {
      let {
        hat: JI,
        className: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)();
      return (0, dI.jsxs)("span", {
        className: gI()("SecretSantaHat", `Hat-${JI}`, iI),
        children: [(0, dI.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: cJ[JI],
          alt: "",
          draggable: !1
        }), pI(`secretSantaHud:hatName_${JI}`)]
      })
    }

    function CJ(II) {
      let {
        district: JI,
        className: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)();
      return (0, dI.jsxs)("span", {
        className: gI()("SecretSantaDistrictName", void 0 !== JI && `District-${JI}`, iI),
        children: [(0, dI.jsx)(RI.d, {
          name: DJ(JI)
        }), " ", void 0 !== JI ? pI(`secretSantaHud:district_${JI}`) : "?"]
      })
    }

    function FJ(II) {
      let {
        scarf: JI,
        hat: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)();
      return (0, dI.jsx)(dI.Fragment, {
        children: NJ(pI("secretSantaHud:lookName", {
          scarf: ZJ,
          hat: KJ
        }), (0, dI.jsx)(yJ, {
          scarf: JI
        }), (0, dI.jsx)(nJ, {
          hat: iI
        }))
      })
    }

    function NJ(II) {
      for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
      const mI = [];
      return II.split(ZJ).forEach(((II, JI) => {
        JI > 0 && mI.push(iI[0]), II.split(KJ).forEach(((II, JI) => {
          JI > 0 && mI.push(iI[1]), mI.push(II)
        }))
      })), mI.map(((II, JI) => (0, dI.jsx)(rI.Fragment, {
        children: II
      }, JI)))
    }
    const AJ = {
        circle: {
          icon: xJ,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: xJ,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: eJ,
          text: "secretSantaHud:targetLit"
        }
      },
      VJ = (0, rI.memo)((function(II) {
        var JI, iI, pI;
        let {
          controller: mI,
          market: EI,
          hint: wI,
          nextHintAt: MI,
          pulse: uI,
          rush: kI
        } = II;
        const {
          t: eI
        } = (0, xI.D)(), PI = (0, qJ.n)("hiddenPlayerNames"), DI = null !== (JI = null === wI || void 0 === wI ? void 0 : wI.santaHintState) && void 0 !== JI ? JI : "none", LI = null !== (iI = null === wI || void 0 === wI ? void 0 : wI.santaHintTargetName) && void 0 !== iI ? iI : null, XI = null !== LI && (0, dI.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, hJ.d)(LI, PI)
        }), HI = "hunting" === DI && null !== wI, qI = HI && !0 === wI.santaHintTreeLit, hI = function(II, JI) {
          const [iI, pI] = (0, rI.useState)(null);
          JI && (null === iI || void 0 === iI ? void 0 : iI.contract) !== II && pI({
            contract: II,
            until: performance.now() + 1e4
          });
          const mI = (null === iI || void 0 === iI ? void 0 : iI.contract) === II ? iI.until : 0,
            EI = (0, wJ.i)(mI);
          0 !== mI && 0 === EI && pI({
            contract: II,
            until: 0
          });
          return JI && EI > 0
        }(null !== (pI = null === wI || void 0 === wI ? void 0 : wI.santaHintContract) && void 0 !== pI ? pI : 0, HI && wI.santaHintCircleR > 0 && !qI && !kI), ZI = HI && !0 === wI.santaHintCatchUp, KI = cI(wI, EI);
        let yI, nI = `${DI}-${null!==LI&&void 0!==LI?LI:""}`;
        if ("noGiftee" === KI.kind) yI = eI("secretSantaHud:finding");
        else if ("lost" === KI.kind) yI = (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)(RI.d, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", NJ(eI("secretSantaHud:lostLine", {
            name: ZJ
          }), XI)]
        });
        else if ("look" === KI.kind) {
          var CI;
          nI += `-scarf-${KI.scarf}-${null!==(CI=KI.hat)&&void 0!==CI?CI:""}`, yI = NJ(eI("secretSantaHud:lookingFor", {
            name: ZJ,
            clue: KJ
          }), XI, (0, dI.jsx)(WJ, {
            scarf: KI.scarf,
            hat: KI.hat
          }))
        } else {
          const II = "district" === KI.kind ? KI.district : void 0;
          nI += `-district-${null!==II&&void 0!==II?II:"?"}`, yI = NJ(eI("secretSantaHud:findIn", {
            name: ZJ,
            district: KJ
          }), XI, (0, dI.jsx)(CJ, {
            district: II,
            className: "SecretSantaClueChip"
          }))
        }
        const [FI, NI] = (0, rI.useState)({
          key: nI,
          pulse: uI
        });
        FI.key !== nI && NI({
          key: nI,
          pulse: uI
        });
        const AI = FI.key === nI && uI !== FI.pulse;
        return (0, dI.jsxs)(gJ.d, {
          level: 3,
          surface: "hud",
          className: gI()("SecretSantaTarget", `State-${DI}`),
          children: [yI, "hunting" === DI && (0, dI.jsxs)(dI.Fragment, {
            children: [(0, dI.jsx)(bJ, {
              controller: mI,
              nextHintAt: MI,
              note: qI ? "lit" : hI ? ZI ? "catchUp" : "circle" : null
            }), AI && (0, dI.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, uI)]
          })]
        }, nI)
      }));

    function bJ(II) {
      let {
        controller: JI,
        nextHintAt: iI,
        note: pI
      } = II;
      const {
        t: mI
      } = (0, xI.D)(), EI = (0, wJ.i)(iI), [gI, wI] = (0, rI.useState)(null), [MI, uI] = (0, rI.useState)(null);
      (0, rI.useLayoutEffect)((() => {
        if (!gI) return;
        const II = () => {
          const II = gI.offsetWidth,
            JI = gI.offsetHeight;
          uI((iI => iI && iI.width === II && iI.height === JI ? iI : {
            width: II,
            height: JI
          }))
        };
        II();
        const JI = new ResizeObserver(II);
        return JI.observe(gI), () => {
          JI.disconnect()
        }
      }), [gI]);
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)("div", {
          ref: wI,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: MI && MI.width > 8 && MI.height > 8 && (0, dI.jsx)("svg", {
            viewBox: `0 0 ${MI.width} ${MI.height}`,
            children: (0, dI.jsx)("path", {
              ref: JI.bindCountdown,
              d: `M${MI.width/2} 2H${MI.width-2}V${MI.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === pI ? (0, dI.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, dI.jsx)(RI.d, {
            name: "arrows-rotate"
          }), " ", mI("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, EI)
          })]
        }) : (0, dI.jsx)(GJ, {
          kind: pI
        }, pI)]
      })
    }

    function WJ(II) {
      let {
        scarf: JI,
        hat: iI
      } = II;
      return (0, dI.jsxs)(dI.Fragment, {
        children: [(0, dI.jsx)(yJ, {
          scarf: JI,
          className: "SecretSantaClueChip"
        }), null !== iI && (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, dI.jsx)(nJ, {
            hat: iI,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function GJ(II) {
      let {
        kind: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)(), {
        icon: pI,
        text: rI
      } = AJ[JI];
      return (0, dI.jsxs)("div", {
        className: gI()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${JI}`),
        children: [(0, dI.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, dI.jsx)(RI.d, {
            name: pI
          })
        }), " ", iI(rI)]
      })
    }
    const jJ = "SecretSantaTip",
      oJ = (0, rI.memo)((function(II) {
        let {
          controller: JI
        } = II;
        const {
          t: iI
        } = (0, xI.D)(), pI = (0, eI.h)(NI, JI.tips.getShown());
        return pI ? (0, dI.jsxs)(gJ.d, {
          level: 3,
          surface: "panel",
          className: gI()(jJ, {
            Naughty: "naughty" === pI.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, dI.jsx)(gJ.d, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, dI.jsx)(RI.d, {
              name: nI[pI.tip]
            })
          }), (0, dI.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === pI.tip ? (0, dI.jsxs)(dI.Fragment, {
              children: [(0, dI.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: iI("secretSantaHud:naughty")
              }), (0, dI.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, dI.jsx)(fJ, {
                  clue: pI.clue
                })
              }), (0, dI.jsx)("span", {
                className: "SecretSantaTipRule",
                children: iI("secretSantaHud:naughtyRule")
              })]
            }) : (0, dI.jsxs)(dI.Fragment, {
              children: [(0, dI.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, dI.jsx)(RI.d, {
                  name: "lightbulb"
                }), " ", iI("secretSantaHud:tipTitle")]
              }), (0, dI.jsx)("span", {
                className: "SecretSantaTipLine",
                children: iI(`secretSantaHud:tip_${pI.tip}`)
              })]
            })
          })]
        }, pI.id) : null
      }));

    function fJ(II) {
      let {
        clue: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)();
      switch (JI.kind) {
        case "look":
          return (0, dI.jsx)(dI.Fragment, {
            children: NJ(iI("secretSantaHud:naughtyLook", {
              clue: ZJ
            }), null === JI.hat ? (0, dI.jsx)(yJ, {
              scarf: JI.scarf
            }) : (0, dI.jsx)(FJ, {
              scarf: JI.scarf,
              hat: JI.hat
            }))
          });
        case "district":
          return (0, dI.jsx)(dI.Fragment, {
            children: NJ(iI("secretSantaHud:naughtyDistrict", {
              district: ZJ
            }), (0, dI.jsx)(CJ, {
              district: JI.district
            }))
          });
        case "hunting":
          return (0, dI.jsx)(dI.Fragment, {
            children: iI("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, dI.jsx)(dI.Fragment, {
            children: iI("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, dI.jsx)(dI.Fragment, {
            children: iI("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return JI
      }
    }
    var sJ = iI(2648);
    const tJ = "SecretSantaNextStep",
      SJ = (0, rI.memo)((function(II) {
        let {
          controller: JI
        } = II;
        const {
          status: iI,
          hint: pI,
          market: rI,
          bells: mI
        } = (0, eI.h)(GI, JI.getView()), EI = function(II, JI, iI, pI) {
          if (!0 !== (null === II || void 0 === II ? void 0 : II.santaStatusFirstMatch)) return null;
          if (0 !== pI) return {
            kind: "santaClose"
          };
          if ("lost" === (null === JI || void 0 === JI ? void 0 : JI.santaHintState)) return {
            kind: "lost"
          };
          if (!JI || "hunting" !== JI.santaHintState || null === JI.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== JI.santaHintScarf) return {
            kind: "look",
            scarf: JI.santaHintScarf
          };
          const rI = null === iI || void 0 === iI ? void 0 : iI.santaMarketDistricts[JI.santaHintDistrict];
          return rI ? {
            kind: "district",
            district: rI
          } : {
            kind: "blend"
          }
        }(iI, pI, rI, mI);
        return EI ? (0, dI.jsxs)(gJ.d, {
          level: 3,
          surface: "hud",
          className: gI()(tJ, {
            Danger: "santaClose" === EI.kind
          }),
          children: [(0, dI.jsx)(RI.d, {
            name: "santaClose" === EI.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, dI.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, dI.jsx)(TJ, {
              step: EI
            })
          })]
        }) : null
      }));

    function TJ(II) {
      let {
        step: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)(), {
        isTouchScreen: pI
      } = (0, wI.o)(["isTouchScreen"]), rI = (0, MI.D)();
      switch (JI.kind) {
        case "santaClose":
          return (0, dI.jsx)(dI.Fragment, {
            children: iI("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, dI.jsx)(dI.Fragment, {
            children: iI("secretSantaHud:stepLost")
          });
        case "district":
          return (0, dI.jsx)(dI.Fragment, {
            children: NJ(iI("secretSantaHud:stepDistrict", {
              district: ZJ
            }), (0, dI.jsxs)("span", {
              className: gI()("SecretSantaDistrictName", `District-${JI.district}`),
              children: [(0, dI.jsx)(RI.d, {
                name: DJ(JI.district)
              }), " ", iI(`secretSantaHud:district_${JI.district}`)]
            }))
          });
        case "look":
          return pI && !rI ? (0, dI.jsx)(dI.Fragment, {
            children: NJ(iI("secretSantaHud:stepLookTouch", {
              clue: ZJ,
              give: iI("secretSantaHud:giveKey")
            }), (0, dI.jsx)(yJ, {
              scarf: JI.scarf
            }))
          }) : (0, dI.jsx)(dI.Fragment, {
            children: NJ(iI("secretSantaHud:stepLookKey", {
              clue: ZJ,
              key: KJ
            }), (0, dI.jsx)(yJ, {
              scarf: JI.scarf
            }), (0, dI.jsx)(sJ.d, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, dI.jsx)(dI.Fragment, {
            children: iI("secretSantaHud:stepBlend")
          });
        default:
          return JI
      }
    }
    const dJ = "SecretSantaRushBanner",
      aJ = {
        animationDuration: "4500ms"
      },
      OJ = (0, rI.memo)((function(II) {
        let {
          shownAt: JI
        } = II;
        const {
          t: iI
        } = (0, xI.D)(), pI = (0, wJ.i)(0 === JI ? 0 : JI + 4500);
        return 0 === JI || 0 === pI ? null : (0, dI.jsxs)(gJ.d, {
          level: 3,
          className: dJ,
          style: aJ,
          children: [(0, dI.jsx)(gJ.d, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, dI.jsx)(RI.d, {
              name: "bells"
            })
          }), (0, dI.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, dI.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: iI("secretSantaHud:rushTitle")
            }), (0, dI.jsx)("span", {
              className: "SecretSantaRushLine",
              children: iI("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function YJ(II) {
      let {
        litAt: JI,
        hunters: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)(), rI = (0, wJ.i)(JI);
      return (0, dI.jsxs)("span", {
        className: gI()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: rI <= 0
        }),
        children: [(0, dI.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, dI.jsx)(RI.d, {
            name: eJ
          })
        }), " ", rI > 0 ? pI("secretSantaHud:treeLightsOn", {
          seconds: rI
        }) : pI(iI > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function RJ(II) {
      let {
        on: JI
      } = II;
      return (0, dI.jsx)("span", {
        className: gI()("SecretSantaTreeLightString", {
          On: JI
        }),
        "aria-hidden": "true"
      })
    }
    const QJ = (0, rI.memo)((function(II) {
      var JI, iI;
      let {
        controller: rI,
        market: mI,
        hint: EI,
        pulse: wI,
        treeLightsOn: MI,
        santaDistricts: uI
      } = II;
      const {
        t: kI
      } = (0, xI.D)(), eI = null !== (JI = null === EI || void 0 === EI ? void 0 : EI.santaHintState) && void 0 !== JI ? JI : "none", PI = "hunting" === eI && EI ? EI.santaHintDistrict : -1, DI = null !== (iI = null === mI || void 0 === mI ? void 0 : mI.santaMarketDistricts) && void 0 !== iI ? iI : pI, LI = "hunting" === eI && mI && EI ? function(II, JI) {
        const {
          santaHintCircleX: iI,
          santaHintCircleZ: pI,
          santaHintCircleR: rI,
          santaHintContract: mI
        } = JI;
        if (null === iI || null === pI || rI <= 0) return null;
        const [EI, gI] = HI(II, iI, pI), wI = 200 * rI / II.santaMarketSize, MI = lJ(EI), uI = Math.sqrt(Math.max(0, (wI / 2) ** 2 - (MI - EI) ** 2)), xI = lJ(gI - uI >= 9 ? gI - uI : gI + uI);
        return {
          left: EI,
          top: gI,
          size: wI,
          contract: mI,
          badgeLeft: MI,
          badgeTop: xI
        }
      }(mI, EI) : null;
      return (0, dI.jsxs)(gJ.d, {
        level: 3,
        ref: rI.bindMap,
        className: gI()("SecretSantaMinimap", `State-${eI}`, {
          WithCircle: null !== LI
        }),
        children: [(0, dI.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHic7V1pWBRX1n6h2ZqmEAJis8RBo7gjxDVuKBMXEBV1lKiAaMii0UkiLtmMJGYSY6JJZozESBRBTdSoqCiKhoi4oSKIOxpgDAIiyFI03c36/ei+RVV1VXU3Lvl+zPs8/VTXrbvfOveec8+5pyzy8otbwYOHhyc/CC4K4Oqd+5Lxsi9lwd3DyyCtqXmSOGL5mJOHWD78PB6nXe3pp/zbNzl5WRnk8D88VdB0LXwoirk3awBOZ6QLhp89k4lhw0cCgCgFmJonycucfE5npHPqwIYp+UilNycfdn7g9cv6jWsAAJ9GuAIDM5i4VnV0Ldw9vJB3IBQxm8rwyqNqeHy0xiADAAgKCRUssE5VxzxLTUmWrJyxPEleQvmIdVJQSCinDmzw8xHKQyq9WD7G6sNuS0b6ccgd7PF1LY23kiow7vW2uFY+PXrBRQFM3aXCYWsZFo4YgHheBuZgREAgFm8vR8KCboLPTc1TKE576iM2wObicesjp+yxFMAr90o44bLlH8TG2tsAG3/ahN1WVlB0oDB53HQAwI3reci+dAH9/V4E9PPXskWRaNE+wtlTJ+A3aAQnnpubG2L21KDZ/UOM9RyPhgWz0RAYxEljI3fk5MlGYkI8rK2tmOf88mzkjujT11cyXdcXugnWkYDfJnb6zn/zlkzLx43reTh7+hS2bVpnkIbk2aevL7y7vAA3qiOGDRwJu5cC0KdffyYPi4q61lYXBbBt5z4mMCBwLPbs2i5YaF5uDoa+6INHKhns5HacZ9VVVXh/8k0UfvQAR8dPhUatgZ3cTjSNWq1BZFQ0U2E5Lz9j5YmhPWn4aUdNmAWKchStl1ia/Xt3C8afERYO6KeyEQGBTLhVScl9uHT3REDgWLMqKtQwJ2dnfHGwFzC4F5wE4vDv5XI7ZqCNNdLcjmxvGoKjRw6aVC9+GrH4pJ15uTmcAbBkR2D/xODr54/zl/MB/Rs8Iyyc+anVGjg5O8PJ2Vk0jbkwNS2pi1qtearlscsxp44kHX/RtsjLL27t190TRWU0E8gnO0I+poKdXiytFGlLlVdaUoxhA3pj7bcbmbCy0lKs/3I1CktrTaqTWHmpKclo/f0Qgtf9BADISD8O1eFfTL5npxfrQ/4UJDgA/Ao7KBywIDpC9+BKDdC/g0AzYgCsY+6++i4OADBdQ6F1xjBY7DnLucrsO4pS2oywcPxj6ibs2jENYXP2Mdd54XIcTfcWTNPa2gILC0uUltw0SLdrxzTJ8hwUDvhoxTuorKzE6IvVODnICVMagQPWMHo/4vd7OD2mM3P/Usp15M8dhezrRZzyRAegtbWV2YrgDwLJwEHhgJmzIjjPdo28gLDMwYINclG0DYDQ29yy7QAs504xOgC/7n/D4Bnhx8+eyeSEE9IWYgtJXkLlEUZg4pf/waI+zzPhrb8fgsWYSbC3V6C+XoXW3w9BMfEVABC9txgzSdc+bS0mTo8UHADShhe6+wAArCpVbZ0GPau5d/tGRC14T7BzCMQ6f9fIC1h4WfesqLAAuz+aDTtrQ4F7MqZI5r8ixls0LQD4+o1j/hcVFoA+vxt21lY4mL3PIO6uHesMwggIF3Zw8SuQ2XdEaUkxnFUpSK9QYEyPMiZeVv1zGPL8H6L31+COgfrBn3vyOiayytCoNUiIW8Pp0wEDhwBCWxGnM9LR0dUZh/dsgr0lUN+iYJ7tLOuC2cpCTvxbI3ujZ+YN5p4MTFFhAXqXF+Efg6LgaGfPPJfLFVCrVdga8yoweIxgp2RfzEL5vl349X4IZFZyzjOZlRzNTWpE1KZANXgMU842ibhWK99j5mk+EhPiERkVjfkXyrHGRwtnVQoA4L+jP8RWdsTBwA2R+5qSYsx2rYVj1U7UOs/GlsFuAIs9tVcAUHAZEwKDARgREIgPl7yGDq66vQ9fP3/mGel8l4fzEXdiDFrUD4B589FT/9zlt8uo/HubgFNcXYPmsJfQxNp8AkWhiabRmrkFarVGdGEsrq5B8s+TQLHTAqAoCjRNI/GNQ+2Kywcpf8tgN5RXawEAW62nooO76Xs/Hdy9sDMbeKfiIuycgfkXyrFtdEc9d5SDYcNHIvXAz5g4w3BKNRgAinJEvwEj4eTsxAmnaRqpKclQXEgAACiQgLKaethZy3D4aioTb9TgZLgo2jpCtuscrFgUALkCVmrdvBcZFS3J8obOOiT6Vod3an9cPth16KIoRoex5m0oAkAHDy+g8SKgH0wCXz9/BIWEchZeNjgDQCrC7ny1WgMHhQNouhYjAgJxmhWf/uw9UB+tgYoVllTQGyuVfzL3YhSAzC1GG2XOW91eCuDDzdUR7ZMg2kAogIBMc2yUlOh0Blbkj0t3T85KTQYjMiqa4TwOTcvBpH2skQy4IFD8ec6dFAUYE/OfFQU8abApADyJHzxp2Kg+IDEhHh1dXQEAk/b5C8bRDYzwMykKEOv8AYOGoOzeFAw7sQM2Vtwq2lpbwbWDAjdsu8EbgHeXrsirqcGwavG4bn+fI9lGtVqDOTOnoLxaix7yUxwqbw/4FADevpeDwoEJNzoAQp3UqTIGD1zaWDvS+Z1OX8WDEf0AVsesfesVTseQTvGa9RYKCu4Ilpl9MQs4cxJnH80RfqsfqBGhTIGqS1cUFRZgqLYK26Ti1u4GRowXbWNkVDTmnryONT4dcO12Md7ssQ0/2M811jUMakqLMa9xP3PPpwCw2F0+TNKI1anqsPbzT1ghjgA+EY58SseHO3bogKHaKkz9/hfO3Ezm5aQ3xdlQPEMuiGDLYDfI7Dsi+34Art3OwDSX/3Ceu7k64trtYpRX1KJvD+FFukoRAncRCiBITUlu21UwRyXJZkdNQVFhAYqra0TXAJYAboABg4Zg+VIl1DzqAYuC8t24UxCf0thxf7jqyRGM+EhMiMdv3i9h2+iOGDBoCEpLPFHFi7M58RcolR4APOCpGC2YD1FbbhnsJrm+VbK4FqvSkmKMCxiCuPikdmmKjMFcLkit1iD7YhaWDFBj6te/iL7VSW++ypmC+JTGjmv95qtM3kKdIpfbIeRBDvbsyhFth1KpZP6fzjxptN2mbmNbEZGY3/lClSVSJxsWFhZQSUwlUlyQECKjopF9MQvF1TVGOJs2CjI1rjG5w5z2tacvhCA6BbErOyMsHJc+/Ro2rXcxf+TraAofAavtp5nr5rwfMXlVIhO/a9fusLmVhtcnvYuqKf3NooDEhHj06aNbyJ+VHKBWa9Cr2/OwuZWGyE2JGH+hEscGuzDXrcsjMXlVIhM/+2KWZNy9ASuwbXQfycEmMBgAsc04epA3Ko6fg1yuACgKYF95qKNrUVGjglyugNzDA8tntMkOxrggNtU9KzkgMioak76LR2iNChRFQaZo4FwB4Kcl05n49ytr4OnSQTQu4YLILCK0GUdg+mZc5k1oG5ugVqvQRNOwYl2FwI4LACu3HADM4ILwFChAamFc4uOEm3ebQNM0mlU0aNqGudbWa/Dq+r3wVury1wJYOSNQMC5YXFBHV1e0qB9Ib8YRnTCB6GbcyF7AkUuSHWYMVttP/6VckNTCuD6/GkESdS8tKQbgBYqimG0EMRAKCAoJxcr3YwAANRXFzGYcO73gZty/1m9mlNIMMm9KFmoyokaZtBeUlhqL3OsFqKMN1YwOlCMaWNOXr58/unadKRo3ZVlXo9XSUYDwM8reDokfR4Ou1+mB6zQN8PEU5vPBooDEhHjmBdaoe2HPru0GSnlmAIwtGA7Bg9Gw4zxqNfVopmnIWFdNYxOa6x8ycRWnr6ChqYmJ29CkI22Zph5VJSVwPnBFXykNVk69itE7F2Pic+cNyvzi81yOWnFcUCx69w3TTwKdOXFPndICsMW3X/UyUEeGzdknqF1j499/NiFAX8/mev20or9qG5twddqn+H5gR7x16SFetbiHKwe3CsbVNDYxFMCmuFY9M8PehoCpSnmyj5Gakox7+5I4GXg5dYBy1hu4fv0qRxFP4no5dYBl4GROOhK2IOgMRh66h3HVY0XthfhITUnGwtciER71Gid8e8JmbNycKCnLsF8yjVqD0FOpODp+qkntGzBoiEE9jMV9LJ2wGEXk37qFCcE63efRI4dgY2sD7y7CJF5UWADo52mSjqRxcnJGYOYxrB7xreDbL4Wy0lIo3d05YdVVVbC1k3MGTmrR1ag12EfvRc7CvihbfB9JAcGcOrPRSekhaEAmFFesL0QHoKJONwAuCtMG4HHBfvOqq3QCP9+O6FmhrLQUGfYZcGg2/yUwF3ylvL29jrt85ucD7OR2SB4VBLu/sOM1ag1WRtzGV7/2x/iq8YBFKoBnW5eQKdMAsQEwxR7ycfA4JoNPqvzVST1gJ//rXgICS/YNMUt8mp3//wXP+iVITIgXDLcgZ8T4nFB71gBTrJ3bg6eVb3vL4XNp5tYpLzcHyz9YBZi6BqjVGnR0dTXJbhLQVexvnf8majdprNJStqFi7KkxmFNeakoyXK+ek2zrkZhXmXt+3wiVJ6aS5ExBYujo6oqPVrwDzfUF8FZSyJmuxdzZ04zeV+dFMvcLoiOY5wP6eBvtyOb6hzgw2v+JXcXKU6s1SE1JxoA+3vBWUjj32QQsiI5ATVM+cz939jTR+zOrx3Pin1k9XrB95J5oxPp190S/7p6mTUEzwsKxaOBSTIzVnf54HLtJiNhOsjEjLBwHRvtjyklxBYk5aK5/KGqcS97+Nyf0hp29E8Z16YW7sra9mheaPJBdeQ/K5+XQNDSiW7Mn7sruo7xYgzpNg0H8bs2eaB0WIGobmpqSzLGzNdCIke1oxXNcved3p1ZAZq/b/0jlKXAy7BWcAx78e3787wJ3AtPFNVQAEHIkzUB/2h4UldFICR5ndDC/TDyMX9csxV3ZfSiaFLC1lsGruz1OpBegi9IFL3hT+OMGjUuV/8WokV64oa6CrbWVQPw/0OHgdUycHsnkLbUdbcnXiJHtaHtLFewtVcxBhA0hxzkJvZWxyJmuhbcyFo7fj5K8V27l7jMuStENjtQ0lBKsM749nma6UZUYQo6kiT4j3MmGd2cCAHx9lNA2NkHb2AwA8HBpM8XXNjbB04Vrms+P30XpgiVxujrn5ebA3lKF5xTN6OgqzO4arAEjAgJxLC0d5y/n4/zlfKaTSKelpiRDuTUI70y9iCtNJxA7ZBCuNJ3AytlXcflvs5krCf9i2Cic85gJb2UsUwYZTDHWjN1pNF2H42mH0KCtFo1rDGQwhUAocNE3u9udPx/rF+imW3Jy5vzlfBxLEz5jbTAAZDva18+fYwnBpoDh6xZB/uc8oxWxlclR2/AIzvffxv7h7zPhZDClWDd2p9F0HTIyMkXjGgMZTPaxIj4IBTwJEAqAfhB8/fwxaLju4CP/XIOlkHJh/962t4G8paTTACD+tXBom9XcX2MT99esRm3DIzjaPAdtsxpTz3zR1ljedCYE/rTxOJRABlNqyiMUYG9njd79nfFCb652jYSrrFSovykzCGfHJxTARkRUNHNGrKTkPvMT1Aew30zyf0PIcbydPhsAEL15O9YsGMXE0TarobBmW7/JGINdbbMaALB/+Pvw36tvbMpYo8JLSvA42CxdxQkjlDB2nGEDpSC1BhD8uGwW3tyQpjtmSunqpVZr0GW8K4cR+CxsEB6hEGv3XMTVO/dBUY5M36nVGsz8ZCbsZVpO3lKUZ/IhPcLKpaYko+o7Z5R3WwsbKys0NDWBktuBVmtgeycaNpZyaHvEwdHeFrX1WtjqB2b1zn5YG52PhsYm2L44WbIzSHlp6WfQydlQVqQoBwQEjISNrZNgejaKymiGpW2PxGpxKxe29rXY/NstzrPPwgbBdth8k/Lh74Ryjqn20+uDicIZIqTKnjaiN3P5aVqtQd21YFDWznC0fg62txcwXAHB/uHvg67XGoSLQWzhfFBejrHjTsLGdrX+YCD7JwxCAeZuYfj6+aO1px8AoKSkxOC54sLvJuUjxWxYVqq4pnJ8aNQa0POnG6wBfDS0qFGpLYG2pR4NLWqD5+w1QAqEXKWmDc21ctw9UQTNtXKgQqW7SkCKC2KjqLAA9lnpnJ/qShbznKa5hxjvPqzgxBUbEKmBN7oVYSe3A77bKkkBNlZWUPQ6gUptCYrqrkPb3XDE2VyQFAj1iXVaJzc3bM0ciON3RmFr5kDE7emFI7eDERfXWTA+TFwDigoL4KO9i8hNW3C//iZznfruUoBl4sKmhBdcXThxI374Cba3hMsiVBAUEorTGekoLSlGaUmx9GZcdVUVXrlwEu+o/o7fjuegCLpFOP61cFha3YNMJodlsxoymRxUlyTY+ureAEpuB9XNUNjK5JDJdMZSU7O+gPLyd3CgHLFlSgqcI+sl34yQI2lISz9jEE5RDvDwUKKkpIwTNm36LNG8jEnCarUGA/v3RsHxK6AoCrZWlswVAN7bfAQFhW2HEx9WVOCjXRdRUlKCzf+cwEkDAEVHNqDTmGgDZobtroBsRxilgHlDtfht7nosDOzFhLEpwFYmh7ZZjYamJiaMVmtgK+Naqe0f/j7cPbxAUY5YlDLW6GacGAX4+HQDTddxwoyxqMYoIDIqGvs2xELbqLOK0Da1MNfQ0FDEhE/BJ1G6Duvv64uzF64gdFg/UBTFiUumqCVxhwzax3brwHZXIKiQaTsr5ozxLeNx7sHbiEltY/3iXwuHrUwOuvERoB8EGysrzg8sQQy8NUBKDiCkyu808uZnZ+caDACMCGumrAHTFsWKPgvs3w1jFy6Fg4NuG9neXiFpFyQkB4i9cJZEIICeXZoQPBmqR8VMBCdnZ7h7eHE6bcnPu1CtjAdl/RwjiDU0NXF+bEGs2mOjoCQsBEK2/E4TevP5EKMEU9aAfRvEB8BcsCVhsDbj2CD9bjAF8TfjCEinBYWEYuv5cehe/Bne3XAMrk2d8V7cKbjdXY4PVngwVxJuU++Ab/cPQtm8tqOs5kjCxt58PoQoQYoCCNcV+f46xoBM29jMuWoamxAUEorY1WsQMe91nWWeRFxCAZcuZBndjDPQB9B0LT5c8hqCpszC2TOZ8PXzx4ywcHwXuJORhGGCbzg+2NvRUvvzYOkDbJauQvDLA5Gff9ekzmeDohwwdtwkFJXRJukDvpo7FH1nvCdpbMU215cyzPLr05XZumfbhv578y6AJ4wJKmRoupbj+WlGWDgO702ExdmMJ+LKhQym1ACwJe/HQVBIKCMJSznrIOVlX8xC+YNStP5+CJ1e0XnXq6NroTr8C3P4wq1jJ6gO/8I8Z8cfMGgIvpo7FMu26eyMSJkTgieDohwNdByCXBBFOXJYqNSUZHz88cdPTCWZ+OADox2XEjwOzfUP0fD1JxgXOLzd1wOj/SXXALncDqkpyRg8aBC8lRQajq1iVIzTJ72MhmOrGBXksrcXwOvOduZ++qSXoTn6MSf+mdXj8cslHYvMloApypH5T4TfShVgcezk+Vb+GTGhvSD2myimkqyvV4F6FI/aK50kVZLQv5liFCBlG/o4kCqPnIXm15WtXj1x/CheaqjGOVsnvPzyBMG2kXt++0RVkkQjVqeqE/Xfxq94no0TuldUIDJKN2Arz2bC9+EDAMDdRwH4zep5OGm3YmJtMBPfV1UnmScbRGghA/G0DcXkcjvU6et3Cfb4kvUi3qM6oYe+bb5+/rh88wZ8e/VGuT7sNtUJPVhtI2011ayH8ZootRtqDvieE/8HLvJyc/Dthh+Ze1GXZY9jnPtXG93+fwTbBF7wgMaTxP863hCikvAzr4kANGoNDj8a+tTy3o/9JsT8ayCokGkv+B0p5FdUDDVNizHh2H4cdjwCjVqDZf/QHWPKy81Bz4TvzarHpQtZ6JnwPWaEhaMVQJA6CNVVVdiP/YjI4OZvLsxpkykw6YBGdVU15IWn4DJyNscGkqZrsXLuBIzr0stA4BoZ+w0OfBaN8C93c4Qwmq5lwtlllJWW4mzDCJyL2Yci2Veg6VqO4FJURiP/9g2MHz2U4zO0rY5V+PyTD1FYWstJQ1BaUowl2//EuZh9+OrX/oxbZbTDL6qpYLePzVqzvSYKTkFsAUKj1uB62k58k3IBC6IjMP99W3grKXgrY9Gvuycyb5dwwkicft098U3KBU6Yt5JCv+7r8U3KBWxfwTUDUbq7I9DxEj7crFOs2Mu0iIn1Q4u2Fof8+6K5/iE+/tcUtLa2omfC91j29gLO9V+xH+CgXx801z/Ett3LcMi/L2Ji/dBc/xAxsX5w9/DCMJvTGPzFBEw4tt/APP1J26LyQVhrYpoyYOAQDBg4hEsBxNcnH8Rxa1x8294HETjY4XyhZKx3MtK2yjhh9/Yl4Ysjafgw9gsDv3QEM8LCERPrh3Wxucwbw/4+Ad+2hmDY8JGceOQ/ey9Io58y7HiC5tO2ReUr5okwxuGCZoSFi9qGaq5FoPV3LbMfkmfjBJzJxILoXNSpujFhvqo6RrLs9vJeHC9KwsOKCkauKO7kDc21CHje0Uo6tli7XLdjmpF+HI3Z+0AHBAJvz0PQlr2c/AiI71C231D2/8mrEo3aohJkX8zC9El7sWLKWTjYWSP0swPo/HAOSh5qkR9Lo0zbACe9zsNeZomc/m3efCPX/GyggWuXqwLoLXuIqwK7vkmwGJME6KU+Xz9/5OXm6N0VxzFh4EjSMQgKiTWQKez6JuGczesw/BJAG5avHYs3Zu3ErOmB+Gj/BvTr7omr3+k8efIPURDPJZmuV2Btw51VrW0t0ahtgVXMq4hc95OgfJN/+wY6Ln0V/hdHMp0OrEHoqn8C+n2ce9iB/MqbqNAuhKalBUcrH6Ho88F4c91dRK75mZMfGUyT/IaynfZBwFVBQ0MDAlAPROcKdqbOHET4axm6wWlbCPNyc/BSQzWAGKMOoF6buhEW2nLY2A7B2j06u0q+wMh+m4uraxCcYw17GXcA5JaWULe04IFvq6iE79OjN259tg57D8kQuuqfyL18SZACrFq0OAVA3dKCoR0c0eHjy0AHRyS+p9NHk4EgFCDlN5TxmsivDN9VQdtGXASnM6EfHGAd1OpvREg7BkCbpsnXzx8WCgcAERJpdFj3UzSmjVkKnyKdiwR3d3fYfD0P3hbAp5ajBNMeGdsoSgFDS6TNQ26//RYzbbh7eGHvIXcDCkBHoEtcMXwpR9B0Lbro00b26M3Jiz2dmeU3lIC9dUrTtTi2Za3eu3gUlr29juUp/Q5cXFxQWVnJCmu7urgkoLJyHZa9fZfzzMXFBe+GDAYkLORiXo1HYUGbNZqNrROuTf4AmVm3IFcJK2eCj0tRgGhRSE1JRlf94NB0Ld44Mg87w/Yy92HbQiGv/xoJC7qB0ne2u3h2BmuAkN9QAqNbEfv37sb4+cvxtXcyNs75E+dsyCeAXsew4SNRWWmBuPgknD1DA+A/qzR4Nmx4ErJ2jUbaVhkk7MGwef9CvDwwFkdS05B3eDem/fM9tNq6SW5jG6MAKUzKuYaiMhoU5YhNwVt1bzj9HqIOLEHW691xfv5SYAFXOUTTtfD18TL4bgFf/yBFeSa7rSQcDX9bGViHoBCa2c7lQrcI85+RvNQC3AzB2uXHUd9si38s+QFvPe+GVls3+PBInY/2UgAAHPLvi36p5wDWDHC2ZBFWnn4HfSvrce3YRcNESkrE7Q5lsLlJYLbXRGbhlFyExSwKRBZhfV6Q2HVdvnYs1sXm4tf1b+LyxSzJzic+g9S2GlGfQV7Bb4j6KQ0KCcUnq5ahHy/cp0dvlH71A966fEnSfJMPF0MnYhyY5TWRvXDyF2Ed1omEQ3IRFk+j48OHNPXGwU/azlkdzGQpwHsaWjlI+QxK2LMYWwclCg5AWWkpurg74qBfH9B0LXavMjx4cuvPcoMPWDwpCHpNFGLXNNcicOQLrYCbMdMpgJ9XRb+XBAUq+6x0KHNuiE4n5bXWgkKcT89eWLy9HPN6FKImM4lxtDdiqPjpGqW7O2bOnotJOxJQVEZj5idbDeKIfcLxScDoAQ0CviDWBtMpgJ+XGDdTXF2DQskFVdjdGUU5YvHAmxgzbDA2HtsMb6VuLibTmRhsbGxwyL8vbkW9JficbctpDqQkbwJBlSRYA6JRa5B9cAsyb5cIsps6NjTKgAWVeubikoB3QwYLHtQoKiyAY/4V9Cr8Q2JB9UP9EEO+ur/fi6irKMCZP9sGfd07t/FHQYGkHVJebg6Stv4ouhfGVyMKIf/2TTx6VAkLC0sE/30Y058G+nReXqKLMBm9/Ns3Ma5LL/y4vg82zpmJczZOHJaysnIu4uL9cPZMGwsKAA0NUSw2tO2Z14MiVFZG4eqdJYZ+6Vgwl6W8dCELy1Rp+G+lCrsb1fjl3/cQ820PAE1GKQB6LggiFACBswGGz2tR8MdduAt8Yxis7WgHhQPXaR/fayLbb+ieXdvh6+ePc7k5WDj0R5zb9LrAFsJ6QTZUt08UgzpVN04aB8VIABGgKOEGNWgbgHawlF+u+w/iUpIB50ew/iMfr/yzMzy76iy0ycaeFCblXMMtEQog/SIFdw8v0LXCbdKoNWhRVwg+M9lvqOZaBF5q0AoIT8YWYcNGiS/owITgSbgUd7NdQhX5DO6wF95F+s6tGB6wAmkZ2dj082xJCmhoaMAh/76YoZcD+OA72hODT89enPsVMYsxamjfJ/MRH/EdTGOLcNtGHfkciviCDly/fhWdp0VAfXiz+Mcb3LzB/5wbEfdHBATqhLe+XeDg2hU+PXpLUkB1VRV279yGXa2tuHrnvigbKraXI4WBg4fg/GXdlgTbbygbRjfjiPBEKCCY99k/ROcCiGU27Yjq0UHP7zsokpgwdhphoU7HgQWFhMLVSY76BkOFHd9nKDsdqT9feJNaA2zt5DibfQPff/89Jk6PfOJsKHmBJwSvEnwuqJRnb8b59OiFtMKb8Aw4YqB6HDevGS4uCQbqSG8lhQXRuXBxPxwH4AAAAvRJREFUcTEIC1z5KVxcEgxUknz8cmIFRgz1w8FTy5hrXVUpbD5+x0AdSa7eSgoxsX6wl2lx8NQyRh0pRQGRUdHIvXwJnePj0Fz/EOmTAmAv03KudrIm0fSmgvQp/4yYSUr5ESNH48tFMzF+/nKAp3o8tmUtxs9fLmgjmVZ4k0nDTndsy1qs3nZUlAsSU5KTD3nyfYYSbE/YLPpBTzFdANHe8ZX4fGSkG1/I2eB/k5mvlCdyheAACErCLCuCvNwclkteDVr1Tp2CQkKZtHm5OfDp0YujeyXp2HlJQcg2tLqqStTwS8ifqBjY7jPzcnMwM/esgSD2tFylsWUBk5Ty/MRDX/ThfOLwaaR5WuWRk58LJ1shc4wSXx0dxKQhatan0T4xpbwlPxL5PSmo1RqDjxg/K7CNpzRqDSYc01nIvd5zKTIndcbq/W37n+Z+I8dYeWxI+ooQWwMI2Gbi5PjS+HGBeFhRBUu5K+RyO8kB46chAp4pZwCE0hrzZjh1+kyDNOz8KMpR74q+7aM70E8xFgAunjkumJYNUgdiRSJWHjteRvpxJB3RfQayOL8Qe3YcBfinJG2mj0L00jmIXsr98BnpKMKiWso7YXr4QpMOUfDT8PM0N61UusioaNHywOJE3D28OJ1P0trJ7UTT8uMaa59QXcvvlWLjnSLY2LW9QBw5YI6XO3YU/onILs9DDBTlaPbXloTSmOwPTkmhX3ed8dfek3sQ//UO0aipKcnYe3IPpo+eYZavOTblP6n2CWFxeQXCPDrhxOfeeKAP4xzSA5ZgTNgtyKytmIbu2bWdEbLa2yg+9uzaDgeFg6B06SGwmeWiAG79V426OhoODsaNiDMz0jD0pYEm520O2LucQlOvOf2kZQ+Aj14gs5VIcPWOoXetx2mUOfnFxSdh9/GfMXPsLJz8/TfY2NgYxBs2fCQTx5zB5ddDKB6eQrtomm6bgupU3G+b8BNkX8oymDfNqcTj5kdIPCgkVNQy4ml8iI6PJ92u/wMwPGWK0U3uBQAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        }), (0, dI.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: DI.map(((II, JI) => (0, dI.jsxs)("div", {
            className: gI()("SecretSantaDistrict", `District-${II}`, {
              Target: JI === PI
            }),
            "data-district": JI,
            children: [(0, dI.jsx)(gJ.d, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, dI.jsx)(RI.d, {
                name: DJ(II)
              })
            }), (0, dI.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: kI(`secretSantaHud:district_${II}`)
            }), "greatTree" === II && (0, dI.jsx)(RJ, {
              on: MI
            })]
          }, II)))
        }), PI >= 0 && (0, dI.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: UJ(PI),
          children: [(0, dI.jsx)("div", {
            ref: rI.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, dI.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, wI)]
        }), uI.map((II => (0, dI.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: UJ(II),
          "aria-label": kI("secretSantaHud:santaArea"),
          children: (0, dI.jsx)(gJ.d, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, dI.jsx)(RI.d, {
              name: kJ
            })
          })
        }, II))), LI && (0, dI.jsxs)("div", {
          ref: rI.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, dI.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${LI.left}%`,
              top: `${LI.top}%`,
              width: `${LI.size}%`,
              height: `${LI.size}%`
            }
          }, LI.contract), (0, dI.jsx)(gJ.d, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${LI.badgeLeft}%`,
              top: `${LI.badgeTop}%`
            },
            children: (0, dI.jsx)(RI.d, {
              name: xJ
            })
          }, `badge-${LI.contract}`)]
        }), (0, dI.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, dI.jsx)("div", {
            ref: rI.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, dI.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, dI.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, dI.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, dI.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === eI && (0, dI.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, dI.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, dI.jsx)(RI.d, {
              name: "snowflake"
            })
          }), (0, dI.jsx)("span", {
            className: "SmallTextBold",
            children: kI("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function UJ(II) {
      const [JI, iI] = qI(II);
      return {
        left: `${JI}%`,
        top: `${iI}%`
      }
    }

    function lJ(II) {
      return Math.min(91, Math.max(9, II))
    }

    function vJ(II) {
      let {
        bells: JI
      } = II;
      return (0, dI.jsx)("div", {
        className: gI()("SecretSantaFrost", `Bells-${JI}`),
        "aria-hidden": "true",
        children: (0, dI.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function zJ(II) {
      let {
        bells: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)();
      return (0, dI.jsxs)("span", {
        className: gI()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${JI}`),
        children: [(0, dI.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, dI.jsx)(RI.d, {
            name: "bell"
          })
        }), " ", iI(2 === JI ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const BJ = [],
      Ii = [LJ, dJ, jJ, tJ];

    function Ji(II) {
      var JI, iI;
      let {
        controller: pI
      } = II;
      const rI = (0, eI.h)(GI, pI.getView());
      return (0, dI.jsxs)(dI.Fragment, {
        children: [rI.shown && (0, dI.jsx)(vJ, {
          bells: rI.bells
        }), (0, dI.jsx)("div", {
          ref: pI.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, dI.jsx)(MJ, {
          controller: pI,
          naughtyEndsAt: rI.naughtyEndsAt
        }), rI.shown && (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsx)(wi, {
            controller: pI,
            status: rI.status,
            endsAt: rI.endsAt,
            bells: rI.bells,
            treeLitAt: rI.treeLitAt,
            rush: rI.rush,
            rushBannerAt: rI.rushBannerAt
          }), (0, dI.jsx)(ii, {
            controller: pI,
            market: rI.market,
            hint: rI.hint,
            pulse: rI.pulse,
            treeLightsOn: 0 !== rI.treeLitAt,
            rush: rI.rush,
            santaDistricts: null !== (JI = null === (iI = rI.status) || void 0 === iI ? void 0 : iI.santaStatusSantaDistricts) && void 0 !== JI ? JI : BJ
          }), (0, dI.jsx)(rJ.f, {
            children: (0, dI.jsx)(VJ, {
              controller: pI,
              market: rI.market,
              hint: rI.hint,
              nextHintAt: rI.nextHintAt,
              pulse: rI.pulse,
              rush: rI.rush
            })
          })]
        })]
      })
    }

    function ii(II) {
      let {
        controller: JI,
        market: iI,
        hint: pI,
        pulse: mI,
        treeLightsOn: EI,
        rush: wI,
        santaDistricts: MI
      } = II;
      const {
        t: uI
      } = (0, xI.D)(), [kI, eI] = (0, rI.useState)(null);
      (0, UI.t)(kI, ri);
      const PI = wI ? MI : BJ;
      return (0, dI.jsx)("div", {
        ref: eI,
        className: gI()("SecretSantaMapPanel", {
          WithLegendRoom: wI
        }),
        children: (0, dI.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, dI.jsx)(QJ, {
            controller: JI,
            market: iI,
            hint: pI,
            pulse: mI,
            treeLightsOn: EI,
            santaDistricts: PI
          }), wI && (0, dI.jsxs)(gJ.d, {
            level: 3,
            surface: "hud",
            className: gI()("SecretSantaMapLegend", {
              Empty: 0 === PI.length
            }),
            children: [(0, dI.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, dI.jsx)(RI.d, {
                name: kJ
              })
            }), (0, dI.jsx)("span", {
              children: uI("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function ri(II) {
      const JI = () => {
        const JI = II.getBoundingClientRect();
        let iI = 0;
        for (const II of gi()) II.left < JI.right && II.right > JI.left && (iI = Math.max(iI, II.bottom));
        const pI = (0, UI.l)(JI.left, JI.right, iI);
        mi(II, "--ss-map-top", iI + 6), mi(II, "--ss-map-bottom", null === pI ? null : (0, UI.j)(II) - pI + 6)
      };
      JI();
      const iI = Ei(JI);
      return {
        layout: JI,
        clear: () => {
          iI(), II.style.removeProperty("--ss-map-top"), II.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function mi(II, JI, iI) {
      const pI = null === iI ? "" : `${Math.ceil(iI)}px`;
      II.style.getPropertyValue(JI) !== pI && II.style.setProperty(JI, pI)
    }

    function Ei(II) {
      const JI = document.querySelector(`.${mJ.q}`),
        iI = new ResizeObserver(II);
      for (const mI of [document.querySelector(`.${mJ.p}`), JI]) mI && iI.observe(mI);
      const pI = new MutationObserver(II),
        rI = null === JI || void 0 === JI ? void 0 : JI.querySelector(".TopRightElementsRight");
      return rI && pI.observe(rI, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        iI.disconnect(), pI.disconnect()
      }
    }

    function gi() {
      const II = `.${mJ.q}`,
        JI = document.querySelectorAll(`.${mJ.p}, ${II} .TopRightIcon, ${II} .CondensedSocialBarInner`);
      return Array.from(JI, (II => II.getBoundingClientRect())).filter((II => II.width > 0 && II.height > 0))
    }
    const wi = (0, rI.memo)((function(II) {
      let {
        controller: JI,
        status: iI,
        endsAt: pI,
        bells: mI,
        treeLitAt: EI,
        rush: gI,
        rushBannerAt: wI
      } = II;
      const {
        t: MI
      } = (0, xI.D)(), [uI, kI] = (0, rI.useState)(null);
      return function(II) {
        (0, rI.useLayoutEffect)((() => {
          if (!II) return;
          const JI = document.documentElement;
          let iI = 0,
            pI = window.innerWidth;
          const rI = () => {
              II.style.removeProperty("top");
              const pI = gi(),
                rI = Array.from(II.children).filter((II => II instanceof HTMLElement && !Ii.some((JI => II.classList.contains(JI))))),
                mI = II.getBoundingClientRect(),
                EI = II => {
                  const JI = mI.left + II.offsetLeft,
                    iI = mI.top + II.offsetTop;
                  return {
                    left: JI,
                    right: JI + II.offsetWidth,
                    top: iI,
                    bottom: iI + II.offsetHeight
                  }
                },
                gI = rI.map(EI);
              let wI = 0;
              for (let II = 0; II < pI.length; II++) {
                let II = wI;
                for (const JI of gI)
                  for (const iI of pI) {
                    JI.left < iI.right + mJ.n && JI.right > iI.left - mJ.n && JI.top + wI < iI.bottom + 4 && JI.bottom + wI > iI.top && (II = Math.max(II, Math.ceil(iI.bottom + 4 - JI.top)))
                  }
                if (II === wI) break;
                wI = II
              }
              wI > 0 && (II.style.top = `${II.getBoundingClientRect().top+wI}px`);
              const MI = II.querySelector(`:scope > .${tJ}`),
                uI = Math.max(0, ...[...gI, ...MI ? [EI(MI)] : []].map((II => II.bottom - mI.top)));
              (0, EJ.t)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (iI = Math.max(iI, Math.ceil(II.getBoundingClientRect().top + uI)), JI.style.setProperty("--ss-top-bar-bottom", `${iI}px`))
            },
            mI = () => {
              window.innerWidth !== pI && (pI = window.innerWidth, iI = 0), rI()
            };
          rI();
          const EI = new ResizeObserver(rI);
          EI.observe(II);
          const gI = Ei(rI),
            wI = new MutationObserver((II => {
              II.some((II => {
                const JI = II.target instanceof Element ? II.target : II.target.parentElement;
                return !(null !== JI && void 0 !== JI && JI.closest(".SecretSantaClock"))
              })) && rI()
            }));
          wI.observe(II, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const MI = new MutationObserver((II => {
              II.some((II => II.target instanceof Element && II.target.classList.contains("Chat"))) && rI()
            })),
            uI = document.querySelector(".TopLeftElements");
          return uI && MI.observe(uI, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", mI), () => {
            EI.disconnect(), gI(), wI.disconnect(), MI.disconnect(), window.removeEventListener("resize", mI), JI.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [II])
      }(uI), (0, dI.jsxs)("div", {
        ref: kI,
        className: "SecretSantaTop",
        children: [(0, dI.jsxs)(gJ.d, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, dI.jsx)(Mi, {
            endsAt: pI,
            rush: gI
          }), iI && (0, dI.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, dI.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, dI.jsx)(RI.d, {
                name: "star"
              }), " ", iI.santaStatusPoints]
            }, iI.santaStatusPoints), (0, dI.jsx)("span", {
              className: "SecretSantaRank",
              children: MI("secretSantaHud:rank", {
                rank: iI.santaStatusRank,
                players: iI.santaStatusPlayers
              })
            })]
          })]
        }), iI && (0, dI.jsx)(ui, {
          status: iI,
          bells: mI,
          treeLitAt: EI
        }), (0, dI.jsx)(SJ, {
          controller: JI
        }), (0, dI.jsx)(HJ, {
          controller: JI
        }), (0, dI.jsx)(OJ, {
          shownAt: wI
        }), (0, dI.jsx)(oJ, {
          controller: JI
        })]
      })
    }));

    function Mi(II) {
      let {
        endsAt: JI,
        rush: iI
      } = II;
      const pI = (0, wJ.i)(JI);
      return 0 === JI ? (0, dI.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, dI.jsxs)("span", {
        className: gI()("SecretSantaClock", {
          Rush: iI,
          Urgent: pI <= 30
        }),
        children: [(0, dI.jsx)(RI.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, dI.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, wJ.d)(pI)
        }, iI ? pI : void 0)]
      })
    }
    const ui = (0, rI.memo)((function(II) {
      let {
        status: JI,
        bells: iI,
        treeLitAt: pI
      } = II;
      const {
        t: rI
      } = (0, xI.D)(), mI = Math.min(2, Math.max(0, JI.santaStatusHunters)), EI = JI.santaStatusScarf, gI = (0, dI.jsx)(FJ, {
        scarf: EI,
        hat: JI.santaStatusHat
      });
      let wI = (0, dI.jsx)("span", {
        children: NJ(rI("secretSantaHud:youWearLook", {
          look: ZJ
        }), gI)
      });
      if (JI.santaStatusKnown) {
        const II = JI.santaStatusHatKnown ? NJ(rI("secretSantaHud:spottedLook", {
          look: ZJ
        }), gI) : NJ(rI("secretSantaHud:spottedScarf", {
          scarf: ZJ
        }), (0, dI.jsx)(yJ, {
          scarf: EI
        }));
        wI = (0, dI.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, dI.jsx)(RI.d, {
            name: "eye"
          }), " ", II]
        })
      }
      let MI = null;
      return 0 !== pI ? MI = (0, dI.jsx)(YJ, {
        litAt: pI,
        hunters: mI
      }) : 0 !== iI ? MI = (0, dI.jsx)(zJ, {
        bells: iI
      }) : mI > 0 && (MI = (0, dI.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, dI.jsx)(RI.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", rI(1 === mI ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, dI.jsxs)(gJ.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [MI, wI]
      }, mI)
    }));
    var xi = iI(4034);
    const ki = [226, 36, 52],
      ei = [246, 250, 255],
      Pi = [168, 214, 255],
      Di = [24, 24, 28],
      Li = [44, 44, 50],
      Xi = [112, 112, 122],
      Hi = [255, 112, 36];

    function qi(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [II[0], II[1], II[2], iI],
        maxColor: [JI[0], JI[1], JI[2], iI]
      }, {
        timeFraction: 1,
        minColor: [II[0], II[1], II[2], 0],
        maxColor: [JI[0], JI[1], JI[2], 0]
      }]
    }

    function Zi(II, JI, iI) {
      let [pI, rI, mI] = II;
      return {
        pos1: [pI - JI, rI, mI - JI],
        pos2: [pI + JI, rI + iI, mI + JI]
      }
    }

    function Ki(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const iI = .45 * JI;
      return [{
        texture: "square_particle",
        ...Zi(II, iI, 1.4 * JI),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * JI,
        maxSize: .34 * JI,
        manualEmitCount: Math.round(26 * JI),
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
        colorGradients: qi(Li, Xi, .95),
        hideDist: 48,
        blendMode: xi.f.Standard
      }, {
        texture: "square_particle",
        ...Zi(II, .6 * iI, 1.2 * JI),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * JI),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Di[0], Di[1], Di[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Di[0], Di[1], Di[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: xi.f.Standard
      }, {
        texture: "glint",
        ...Zi(II, .7 * iI, 1.2 * JI),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * JI),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: qi(Hi, ki),
        hideDist: 48,
        blendMode: xi.f.Add
      }]
    }

    function yi(II, JI) {
      return {
        texture: "glint",
        ...Zi(II, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: JI,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: qi(ei, Pi),
        hideDist: 16,
        blendMode: xi.f.Add
      }
    }
    var ci = iI(114);
    const ni = "harp_pling",
      Ci = "cloth1",
      Fi = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Ni = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      Ai = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Vi = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      bi = "keysJingle",
      Wi = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      Gi = [.6, 1.35],
      ji = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function oi(II, JI) {
      return 1 === JI ? II : {
        ...II,
        manualEmitCount: Math.max(1, Math.round(II.manualEmitCount * JI))
      }
    }
    class fi {
      constructor(II, JI) {
        this.api = II, this.localPlayerId = JI, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, ci.isMobile)() ? .6 : 1, II.preloadSounds([ni, bi, Ci])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(II) {
        const JI = this.hint;
        this.hint = II, "none" !== II.santaHintState && (JI && JI.santaHintContract === II.santaHintContract ? null === JI.santaHintScarf && null !== II.santaHintScarf ? this.play(Ni) : null === JI.santaHintHat && null !== II.santaHintHat && this.play(Ai) : this.play(Fi))
      }
      receiveStatus(II) {
        (II.santaStatusKnown && !this.spotted || II.santaStatusHatKnown && !this.hatSpotted) && this.play(Vi), this.spotted = II.santaStatusKnown, this.hatSpotted = II.santaStatusHatKnown;
        const JI = !0 === II.santaStatusRush;
        if (JI !== this.rush) {
          if (this.rush = JI, JI) {
            const [II, JI] = Gi;
            this.api.playSound(this.localPlayerId, bi, II, JI), this.play(ji)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Ci, .5, 1.2)
      }
      setBells(II) {
        this.bells = II;
        const JI = Wi[II],
          [iI, pI] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((II, rI) => {
          var mI;
          const [EI, gI] = null !== (mI = JI[rI]) && void 0 !== mI ? mI : [0, 1], wI = Math.min(1, EI * iI), MI = gI * pI;
          var uI;
          (0 === wI && II.target > 0 && II.sound && this.stopLater(II), II.target = wI, wI > 0 && MI !== II.rate) && (II.rate = MI, null === (uI = II.sound) || void 0 === uI || uI.rate(MI))
        }))
      }
      receiveFx(II) {
        let {
          santaFxKind: JI,
          santaFxAt: iI
        } = II;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === JI) iI && this.burst(Ki(iI));
          else if ("toTunnel" === JI) this.later(300, (() => {
          const [II, JI, iI] = this.ahead();
          this.burst([yi([II, JI - 1, iI], 36)])
        }));
        else {
          const [II, JI, iI] = this.ahead();
          this.burst(Ki([II, JI - .6, iI], .8))
        }
      }
      frame(II) {
        const {
          cameraPosition: JI,
          cameraDirection: iI
        } = II;
        this.camera[0] = JI[0], this.camera[1] = JI[1], this.camera[2] = JI[2], this.look[0] = iI[0], this.look[1] = iI[1], this.look[2] = iI[2];
        const pI = performance.now(),
          rI = Math.min(.1, (pI - (this.lastFrameAt || pI)) / 1e3);
        this.lastFrameAt = pI;
        for (const EI of this.layers) {
          if (0 === EI.volume && 0 === EI.target && !EI.sound) continue;
          EI.target > 0 && !EI.sound && (EI.sound = this.api.playSound(this.localPlayerId, bi, 0, EI.rate, void 0, !0));
          const II = (EI.target > EI.volume ? 3 : 1.2) * rI;
          var mI;
          if (EI.volume = EI.target > EI.volume ? Math.min(EI.target, EI.volume + II) : Math.max(EI.target, EI.volume - II), EI.volume <= 0 && 0 === EI.target) this.silence(EI);
          else null === (mI = EI.sound) || void 0 === mI || mI.setRelativeVolume(EI.volume)
        }
      }
      dispose() {
        for (const II of this.timers) window.clearTimeout(II);
        this.timers.clear();
        for (const II of this.layers) II.target = 0, this.silence(II)
      }
      silence(II) {
        var JI;
        null === (JI = II.sound) || void 0 === JI || JI.stop(), II.sound = null, II.volume = 0
      }
      stopLater(II) {
        const JI = II.sound,
          iI = window.setTimeout((() => {
            this.timers.delete(iI), II.sound === JI && 0 === II.target && this.silence(II)
          }), II.volume / 1.2 * 1e3 + 150);
        this.timers.add(iI)
      }
      ahead() {
        const [II, JI, iI] = this.camera, [pI, rI, mI] = this.look;
        return [II + 1.8 * pI, JI + 1.8 * rI - .35, iI + 1.8 * mI]
      }
      later(II, JI) {
        const iI = window.setTimeout((() => {
          this.timers.delete(iI), JI()
        }), II);
        this.timers.add(iI)
      }
      play(II) {
        for (const [JI, iI, pI] of II) 0 === JI ? this.api.playSound(this.localPlayerId, ni, iI, pI) : this.later(JI, (() => {
          this.api.playSound(this.localPlayerId, ni, iI, pI)
        }))
      }
      burst(II) {
        for (const JI of II) this.api.playParticleEffect(oi(JI, this.particleShare))
      }
    }
    class si {
      constructor(II) {
        this.api = II, this.wait = null
      }
      jx(II) {
        const JI = performance.now();
        this.wait = {
          min: II.santaFlyoverMin,
          max: II.santaFlyoverMax,
          start: II.santaFlyoverStart,
          until: JI + II.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: JI
        }
      }
      frame(II) {
        const JI = this.wait;
        if (!JI) return;
        const iI = performance.now(),
          pI = iI - JI.lastFrameAt;
        JI.lastFrameAt = iI, iI > JI.until ? this.wait = null : null !== JI.loadedAt ? (JI.settledFrames = pI <= 60 ? JI.settledFrames + 1 : 0, JI.settledFrames >= 6 && iI - JI.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : II && this.isLoaded(JI, II) && (JI.loadedAt = iI)
      }
      isLoaded(II, JI) {
        let {
          min: iI,
          max: pI,
          start: rI
        } = II;
        if (JI[0] < iI[0] || JI[0] > pI[0] || JI[2] < iI[2] || JI[2] > pI[2]) return !1;
        const mI = BI.g.Fx,
          EI = II => II.map((II => Math.floor(II / mI))),
          gI = [EI(JI), EI(rI)],
          [wI, MI] = [EI(iI), EI(pI)];
        for (let uI = wI[0]; uI <= MI[0]; uI++)
          for (let II = wI[1]; II <= MI[1]; II++)
            for (let JI = wI[2]; JI <= MI[2]; JI++) {
              if (gI.some((iI => {
                  let [pI, rI, mI] = iI;
                  return (uI - pI) ** 2 + (II - rI) ** 2 + (JI - mI) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(uI * mI, II * mI, JI * mI)) return !1
            }
        return !0
      }
    }
    var ti = iI(1689);
    class Si {
      constructor(II) {
        this.api = II, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.qx()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.qx()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.qx()
      }
      resend() {
        this.sent = null, this.qx()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      qx() {
        var II, JI, iI;
        const pI = (0, ti.$)().gameRender(),
          rI = null !== (II = null === pI || void 0 === pI ? void 0 : pI.backing) && void 0 !== II ? II : null === pI || void 0 === pI ? void 0 : pI.canvas,
          mI = null !== (JI = null === rI || void 0 === rI ? void 0 : rI.width) && void 0 !== JI ? JI : 0,
          EI = null !== (iI = null === rI || void 0 === rI ? void 0 : rI.height) && void 0 !== iI ? iI : 0;
        if (mI <= 0 || EI <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const gI = window.innerWidth / window.innerHeight,
          wI = function(II, JI) {
            const iI = Math.max(II, JI);
            return iI < 1400 ? Math.pow(1400 / iI, .45) : 1
          }(mI, EI),
          MI = this.sent;
        if (MI && Math.abs(gI / MI.aspect - 1) < .02 && Math.abs(wI / MI.tagScale - 1) < .02) return;
        this.sent = {
          aspect: gI,
          tagScale: wI
        };
        const uI = {
          santaViewAspect: gI,
          santaTagScale: wI
        };
        this.api.sendMessageToServer("secretSantaView", uI)
      }
    }
    var Ti = iI(67252),
      di = iI(67259),
      ai = iI(42316);
    const Oi = [{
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
      Yi = (0, rI.memo)((function() {
        const {
          t: II
        } = (0, xI.D)();
        return (0, dI.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Oi.map((JI => {
            let {
              icon: iI,
              title: pI,
              line: rI,
              points: mI
            } = JI;
            return (0, dI.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, dI.jsx)(gJ.d, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, dI.jsx)(RI.d, {
                  name: iI
                })
              }), (0, dI.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, dI.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: II(pI)
                }), (0, dI.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: II(rI, {
                    points: mI
                  })
                })]
              })]
            }, pI)
          })), (0, dI.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, dI.jsx)(RI.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, dI.jsx)("span", {
              children: II("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Ri = "secretSantaIntroShown";
    class Qi {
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
        const JI = performance.now(),
          iI = this.snowAlpha(JI);
        if ("off" === this.stage) {
          if (!(iI >= 1 && (!II || JI < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", JI)
        }
        const pI = Math.min(1, (JI - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (iI >= 1) return void this.draw(pI);
          if (!(JI < this.armedUntil)) return iI > 0 ? void this.draw(pI * iI) : (this.setStage("off", JI), void this.draw(0));
          this.armedUntil = 0, this.startIntro(JI, pI)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(JI)), this.snowCleared ||= iI <= 0, !(JI >= this.introUntil || this.snowCleared && iI > 0)) return void this.draw(pI);
          this.fadeOut(JI, this.drawn)
        }
        const rI = this.outFrom * (1 - (JI - this.stageAt) / 200);
        rI <= 0 && this.setStage("off", JI), this.draw(Math.max(0, rI))
      }
      closable(II) {
        return "intro" === this.stage && II - this.stageAt >= 1e3
      }
      setStage(II, JI) {
        this.stage = II, this.stageAt = JI, this.drawClosable(!1)
      }
      startIntro(II, JI) {
        const iI = this.introCount();
        uI.g.setItem(Ri, iI + 1), this.introUntil = II + (iI < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", II), this.stageAt = II - 300 * JI
      }
      fadeOut(II, JI) {
        this.outFrom = Math.max(0, JI), this.setStage("out", II)
      }
      introCount() {
        var II;
        return null !== (II = uI.g.getItem(Ri)) && void 0 !== II ? II : 0
      }
      snowAlpha(II) {
        var JI, iI, pI, rI;
        (null === (JI = this.fade) || void 0 === JI || !JI.isConnected) && II - this.fadeLookedAt >= 250 && (this.fadeLookedAt = II, this.fade = document.querySelector(`[${ai.d}]`));
        const mI = null === (iI = this.fade) || void 0 === iI ? void 0 : iI.style;
        if (!mI || "none" === mI.display) return 0;
        const EI = null !== (pI = null === (rI = mI.backgroundColor.match(/\d+/g)) || void 0 === rI ? void 0 : rI.slice(0, 3).map(Number)) && void 0 !== pI ? pI : [];
        return 3 === EI.length && EI.every((II => II >= 200)) && Number(mI.opacity) || 0
      }
      draw(II) {
        const JI = Math.round(100 * II) / 100;
        this.element && JI !== this.drawn && (this.drawn = JI, this.element.style.opacity = String(JI), this.element.style.display = JI > 0 ? "flex" : "none")
      }
      drawClosable(II) {
        this.element && II !== this.drawnClosable && (this.drawnClosable = II, this.element.classList.toggle("Closable", II))
      }
    }
    const Ui = (0, rI.memo)((function(II) {
        let {
          controller: JI
        } = II;
        const {
          t: iI
        } = (0, xI.D)(), {
          isTouchScreen: pI
        } = (0, wI.o)(["isTouchScreen"]), mI = (0, MI.D)();
        return (0, rI.useEffect)((() => {
          const II = () => {
            JI.close()
          };
          return window.addEventListener("pointerdown", II, !0), () => {
            window.removeEventListener("pointerdown", II, !0)
          }
        }), [JI]), (0, dI.jsx)("div", {
          ref: JI.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, dI.jsxs)(gJ.d, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, dI.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, dI.jsx)(RI.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), iI("secretSantaHud:titleName")]
            }), (0, dI.jsx)(Yi, {}), !mI && (0, dI.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, dI.jsx)(RI.d, {
                name: pI ? "hand-back-point-up" : "computer-mouse"
              }), iI(pI ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      li = "SecretSantaMode";

    function vi(II) {
      document.body.classList.toggle("SecretSantaPodium", II)
    }
    const zi = function(II, JI, iI, pI) {
      let {
        localPlayerId: EI
      } = pI;
      const gI = new SI((() => {
          var II;
          null === (II = kI) || void 0 === II || II.wrapStarted()
        })),
        wI = new Qi,
        MI = [0, 0, 0];
      let uI = null,
        xI = null,
        kI = null,
        eI = null,
        PI = null,
        DI = null,
        LI = null,
        XI = null;
      const HI = II => {
          uI && null !== II && II !== EI && !XI && (XI = {
            target: II,
            at: performance.now(),
            first: null
          })
        },
        qI = (II, JI) => {
          XI = null, gI.pressGift(II.at, JI)
        },
        hI = (II, JI, iI) => {
          const pI = [0, 0, 0];
          iI && II.readDrawnPosition(JI.target, pI) ? JI.first ? qI(JI, function(II, JI, iI, pI) {
            const rI = iI[0] - II[0],
              mI = iI[1] - II[1],
              EI = iI[2] - II[2],
              gI = Math.hypot(rI, mI, EI);
            return 0 === gI || pI <= 0 ? {
              distance: gI,
              awaySpeed: 0
            } : {
              distance: gI,
              awaySpeed: (rI * (iI[0] - JI[0]) + mI * (iI[1] - JI[1]) + EI * (iI[2] - JI[2])) / gI / pI
            }
          }(iI, JI.first.pos, pI, (performance.now() - JI.first.at) / 1e3)) : JI.first = {
            pos: pI,
            at: performance.now()
          } : qI(JI, null)
        };
      return {
        onCreate: II => {
          uI = II, document.body.classList.add(li), kI = new fi(II, EI), eI = new Ti.e(II, di.d), PI = new si(II), DI = new Si(II);
          const JI = new pJ(II, (JI => {
            const iI = {
              santaGiveTarget: JI
            };
            II.sendMessageToServer("secretSantaGive", iI), HI(JI)
          }));
          LI = JI, xI = (0, mI.S)((0, rI.createElement)(rI.Fragment, null, (0, rI.createElement)(Ji, {
            controller: gI
          }), (0, rI.createElement)(vI, {
            controller: gI,
            aim: JI
          }), (0, rI.createElement)(OI, {
            controller: gI
          }), (0, rI.createElement)(Ui, {
            controller: wI
          })))
        },
        onClose: () => {
          var II, JI, iI, pI, rI;
          document.body.classList.remove(li), vi(!1), null === (II = xI) || void 0 === II || II(), xI = null, gI.dispose(), null === (JI = kI) || void 0 === JI || JI.dispose(), kI = null, null === (iI = eI) || void 0 === iI || iI.dispose(), eI = null, PI = null, null === (pI = DI) || void 0 === pI || pI.dispose(), DI = null, null === (rI = LI) || void 0 === rI || rI.dispose(), LI = null, uI = null
        },
        onPlayerAltAction: (II, JI, iI, pI, rI, mI) => {
          HI(mI)
        },
        onPlayerAttackEntity: (II, JI) => {
          HI(JI)
        },
        onAfterRender: (II, JI) => {
          var iI, pI, rI, mI, xI;
          const DI = null !== (iI = uI) && void 0 !== iI && iI.readDrawnPosition(EI, MI) ? MI : null;
          XI && uI && hI(uI, XI, DI), null === (pI = LI) || void 0 === pI || pI.frame(JI, DI, gI.getView().naughtyEndsAt > performance.now()), gI.frame(JI.cameraHeading, DI), null === (rI = kI) || void 0 === rI || rI.frame(JI), null === (mI = eI) || void 0 === mI || mI.onAfterRender(JI.cameraPosition), null === (xI = PI) || void 0 === xI || xI.frame(DI), wI.frame(gI.getView().shown)
        },
        onReceivedMessageFromServer: (II, JI) => {
          var iI;
          if ("secretSantaHint" === II) gI.receiveHint(JI), null === (iI = kI) || void 0 === iI || iI.receiveHint(JI);
          else if ("secretSantaStatus" === II) {
            var pI;
            gI.receiveStatus(JI), null === (pI = kI) || void 0 === pI || pI.receiveStatus(JI)
          } else if ("secretSantaWrap" === II) {
            XI && qI(XI, null);
            const {
              santaWrapMs: II,
              santaWrapDone: iI
            } = JI;
            gI.receiveWrap(II, iI)
          } else if ("secretSantaMarket" === II) {
            var rI;
            null === (rI = kI) || void 0 === rI || rI.reset(), gI.receiveMarket(JI)
          } else if ("secretSantaBells" === II) {
            var mI;
            const {
              santaBellsLevel: II
            } = JI;
            gI.receiveBells(II), null === (mI = kI) || void 0 === mI || mI.setBells(II)
          } else if ("secretSantaFx" === II) {
            var EI;
            const II = JI;
            "toTunnel" === II.santaFxKind && gI.snowBlink(), null === (EI = kI) || void 0 === EI || EI.receiveFx(II)
          } else if ("secretSantaTip" === II) gI.tips.jx(JI.santaTipMoment);
          else if ("secretSantaFlyover" === II) {
            var MI, xI;
            if (null === (MI = PI) || void 0 === MI || MI.jx(JI), wI.receiveFlyover(JI.santaFlyoverWaitMs), wI.isFirstMatches()) null === (xI = uI) || void 0 === xI || xI.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === II) {
            const {
              santaPodiumShown: II
            } = JI;
            var eI;
            if (vi(II), !II) null === (eI = DI) || void 0 === eI || eI.resend()
          }
        }
      }
    }
  },
  67386: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      f: () => rI
    });
    var pI = iI(468);
    const rI = (0, pI.Kb)([0, 0, -1]),
      mI = [{
        name: "S",
        bearing: (0, pI.Kb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, pI.Kb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: rI
      }, {
        name: "W",
        bearing: (0, pI.Kb)([1, 0, 0])
      }]
  },
  67393: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      f: () => mI
    });
    var pI = iI(67386);

    function rI(II, JI, iI) {
      return [100 * (iI.mapMaxX - II) / (iI.mapMaxX - iI.mapMinX), 100 * (JI - iI.mapMinZ) / (iI.mapMaxZ - iI.mapMinZ)]
    }

    function mI(II, JI, iI, mI) {
      const [EI, gI] = rI(II, JI, mI), wI = pI.f - iI;
      return {
        rotation: wI,
        transform: `rotate(${wI}rad) translate(-${EI}%, -${gI}%)`
      }
    }
  },
  66752: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      e: () => mI
    });
    const pI = 1 / .6,
      rI = {
        kind: "smokePuff"
      };
    class mI {
      constructor(II, JI, iI) {
        this.style = II, this.capacity = JI, this.half = iI, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(II, JI, iI) {
        var pI;
        let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (iI === this.lastFrame) return !1;
        if (this.lastFrame = iI, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const mI = null !== (pI = this.particles) && void 0 !== pI ? pI : this.make(II, JI, iI);
        return mI && (mI.moveTo(JI, this.half), mI.emit(rI)), !0
      }
      make(II, JI, iI) {
        if (iI - this.failedFrame < this.retryFrames && iI >= this.failedFrame) return null;
        const mI = II.createParticles(function(II, JI) {
          var iI;
          const [
            [mI, EI, gI],
            [wI, MI, uI]
          ] = II.colours, [xI, kI] = "number" === typeof II.alpha ? [II.alpha, II.alpha] : II.alpha, eI = {
            minColor: [mI, EI, gI, xI],
            maxColor: [wI, MI, uI, kI]
          }, PI = [{
            timeFraction: 0,
            ...eI
          }];
          return II.hold && PI.push({
            timeFraction: II.hold,
            ...eI
          }), PI.push({
            timeFraction: 1,
            minColor: [mI, EI, gI, 0],
            maxColor: [wI, MI, uI, 0]
          }), {
            texture: null !== (iI = II.texture) && void 0 !== iI ? iI : II.soft ? rI : "square_particle",
            capacity: JI,
            minLifeTime: II.life[0] / pI,
            maxLifeTime: II.life[1] / pI,
            minEmitPower: II.power[0] * pI,
            maxEmitPower: II.power[1] * pI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * pI * pI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: PI,
            blendMode: II.blendMode
          }
        }(this.style, this.capacity), {
          pos: JI,
          half: this.half
        });
        return mI.isLive() ? (this.retryFrames = 0, this.particles = mI, mI) : (mI.dispose(), this.failedFrame = iI, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  67252: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    var pI = iI(114);
    class rI {
      constructor(II, JI) {
        this.api = II, this.style = JI, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, pI.isMobile)() ? JI.touch : JI.desktop;
        const {
          half: iI,
          low: rI,
          high: mI
        } = JI.box;
        this.boxHalfExtents = [iI, (mI - rI) / 2, iI]
      }
      onAfterRender(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const iI = performance.now(),
          pI = 0 === this.lastMs ? 0 : Math.min(iI - this.lastMs, 250) / 1e3;
        this.lastMs = iI;
        const {
          half: rI,
          low: mI,
          high: EI
        } = this.style.box, gI = Math.hypot(II[0] - this.last[0], II[1] - this.last[1], II[2] - this.last[2]) > rI;
        if (this.last[0] = II[0], this.last[1] = II[1], this.last[2] = II[2], gI && this.dispose(), (gI || iI >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = iI + 250, this.roofed = this.hasRoof(II)), !this.api.particlesEnabled()) return void this.dispose();
        const wI = this.tier.perS * JI;
        if (this.roofed || wI <= 0) return void(this.budget = 0);
        const MI = this.at;
        let uI;
        MI[0] = II[0], MI[1] = II[1] + (mI + EI) / 2, MI[2] = II[2], this.system ? (this.budget = Math.min(this.budget + wI * pI, wI / 4), uI = Math.floor(this.budget), this.budget -= uI) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: MI,
          half: this.boxHalfExtents
        }), uI = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), uI > 0 && (this.system.moveTo(MI, this.boxHalfExtents), this.system.emit(uI))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var II;
        null === (II = this.system) || void 0 === II || II.dispose(), this.system = null
      }
      hasRoof(II) {
        let [JI, iI, pI] = II;
        const rI = Math.floor(JI),
          mI = Math.floor(pI);
        let EI = 0;
        for (let gI = Math.floor(iI) + 1; gI <= Math.floor(iI) + this.style.box.high; gI++)
          if (EI = this.api.isSolidToPlayerBlockId(this.api.getBlockId(rI, gI, mI)) ? EI + 1 : 0, EI >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  67259: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      d: () => wI
    });
    var pI = iI(4034),
      rI = iI(66752);

    function mI(II, JI, iI, pI) {
      let [rI, mI, EI] = II;
      return [{
        timeFraction: 0,
        minColor: [rI, mI, EI, 0]
      }, {
        timeFraction: iI,
        minColor: [rI, mI, EI, JI]
      }, {
        timeFraction: pI,
        minColor: [rI, mI, EI, JI]
      }, {
        timeFraction: 1,
        minColor: [rI, mI, EI, 0]
      }]
    }
    const EI = [8, 12],
      gI = .3,
      wI = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: EI[0] / rI.b,
          maxLifeTime: EI[1] / rI.b,
          minEmitPower: 1.1 * rI.b * .8,
          maxEmitPower: 1.1 * rI.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [gI, -1, gI],
          colorGradients: mI([245, 250, 255], .9, .12, .85),
          blendMode: pI.f.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      MI = [.9, 1.2],
      uI = [.04, .1],
      xI = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: MI[0] / rI.b,
          maxLifeTime: MI[1] / rI.b,
          minEmitPower: 14 * rI.b * .9,
          maxEmitPower: 14 * rI.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [uI[0], -1, uI[0]],
          dir2: [uI[1], -1, uI[1]],
          colorGradients: mI([190, 210, 235], .6, .08, .9),
          blendMode: pI.f.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);