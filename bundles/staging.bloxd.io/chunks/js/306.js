export const id = 306;
export const ids = [306];
export const modules = {
  43114: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => YF
    });
    const tU = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var aU = FU(55),
      gU = FU(3919),
      pU = FU(1331),
      nU = FU.n(pU),
      NU = FU(22),
      dU = FU(1727),
      AU = FU(34),
      oU = FU(1424),
      WU = FU(39831),
      KU = FU(1789),
      xU = FU(25);
    var LU = FU(41877),
      eU = FU(41868);
    const bU = 2 * Math.PI * 17;

    function qU(UU, uU, FU) {
      const {
        santaMarketMinX: tU,
        santaMarketMinZ: aU,
        santaMarketSize: gU
      } = UU;
      return (0, eU.d)(uU, FU, {
        mapMinX: tU,
        mapMaxX: tU + gU,
        mapMinZ: aU,
        mapMaxZ: aU + gU
      })
    }

    function CU(UU) {
      const uU = 100 / 3;
      return [UU % 3 * uU, Math.floor(UU / 3) * uU]
    }

    function vU(UU, uU, FU) {
      return function(UU, uU, FU, tU, aU) {
        const gU = FU / 3,
          pU = UU => Math.min(2, Math.max(0, Math.floor(UU / gU)));
        return 3 * pU(aU - uU) + 2 - pU(tU - UU)
      }(UU.santaMarketMinX, UU.santaMarketMinZ, UU.santaMarketSize, uU, FU)
    }
    const iU = "secretSantaDistrictEntered",
      sU = "data-here";
    class GU {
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
      update(UU, uU, FU, tU, aU) {
        const gU = performance.now(),
          pU = 100 / UU.santaMarketSize,
          nU = 4 + .008 * Math.min(1e3, gU - this.lastAt),
          NU = Math.hypot(uU - this.lastLeft, FU - this.lastTop) > nU * pU;
        this.lastLeft = uU, this.lastTop = FU, this.lastAt = gU;
        const dU = NU ? -1 : this.here,
          AU = function(UU, uU, FU, tU, aU) {
            if (UU >= 0) {
              const uU = 100 / 3,
                [gU, pU] = CU(UU);
              if (FU >= gU - aU && FU <= gU + uU + aU && tU >= pU - aU && tU <= pU + uU + aU) return UU
            }
            return uU
          }(dU, tU, uU, FU, 1.5 * pU);
        if (AU !== this.here) {
          var oU, WU;
          this.here = AU;
          const uU = UU.santaMarketDistricts[AU];
          dU >= 0 && gU - (null !== (oU = this.bannerAt[AU]) && void 0 !== oU ? oU : -1 / 0) >= 8e3 ? (this.bannerAt[AU] = gU, this.bannerSeq++, this.setBanner({
            key: uU,
            seq: this.bannerSeq,
            at: gU
          })) : (null === (WU = this.getBanner()) || void 0 === WU ? void 0 : WU.key) !== uU && this.setBanner(null)
        }
        var KU, xU;
        this.here !== this.drawnHere && (null === (KU = this.drawnCell) || void 0 === KU || KU.removeAttribute(sU), this.drawnCell = aU.querySelector(`[data-district="${this.here}"]`), null === (xU = this.drawnCell) || void 0 === xU || xU.setAttribute(sU, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(UU) {
        null === UU && null === this.banner || (this.banner = UU, xU.h.ao(iU, UU))
      }
    }
    const PU = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      hU = ["blend", "clues", "bells", "tree", "coal"],
      EU = "secretSantaGiftedTipNext";
    const yU = "secretSantaTipChanged";
    class cU {
      constructor() {
        this.shown = null, this.count = 0, this.pa = null, this.hideTimer = null
      }
      ro(UU) {
        this.clearTimers(), this.pa = setTimeout((() => {
          var uU;
          this.pa = null;
          const {
            tip: FU,
            next: tU
          } = function(UU, uU) {
            if ("caught" === UU || "coaled" === UU) return {
              tip: UU,
              next: uU
            };
            const FU = uU % hU.length;
            return {
              tip: hU[FU],
              next: FU + 1
            }
          }(UU, null !== (uU = AU.g.getItem(EU)) && void 0 !== uU ? uU : 0);
          "gifted" === UU && AU.g.setItem(EU, tU), this.showNow(FU)
        }), 700)
      }
      show(UU) {
        this.clearTimers(), this.showNow(UU)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(UU) {
        this.set({
          tip: UU,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(UU) {
        UU !== this.shown && (this.shown = UU, xU.h.ao(yU, UU))
      }
      clearTimers() {
        this.pa && (clearTimeout(this.pa), this.pa = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class zU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = UU, this.minSpanMs = uU, this.element = null, this.animation = null
      }
      bind(UU, uU, FU) {
        this.element = UU, this.run(uU, FU)
      }
      run(UU) {
        var uU;
        let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (uU = this.animation) || void 0 === uU || uU.cancel(), this.animation = null, !this.element || null === UU) return;
        const tU = Math.max(1, FU, this.minSpanMs),
          aU = tU - FU,
          gU = UU => Math.max(0, Math.min(1, UU / tU));
        this.animation = this.element.animate([this.at(gU(Math.max(0, UU) + aU)), this.at(gU(aU))], {
          duration: Math.max(1, UU),
          fill: "forwards"
        })
      }
    }

    function JU() {
      return new zU((UU => ({
        opacity: .5 + .5 * UU
      })), 5e3)
    }
    class SU {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(UU, uU, FU) {
        var tU, aU;
        this.forgetOldRoundTrips(UU);
        const gU = UU - this.lastPressAt;
        if (this.lastPressAt = UU, gU < this.quietMs() || this.awaitingTimedOut(UU) || "idle" !== this.state || FU || UU < this.cooldownUntil || null === uU) return 0;
        const pU = Math.max(0, uU.awaySpeed) * ((null !== (tU = this.averageRoundTrip) && void 0 !== tU ? tU : 300) / 1e3);
        return uU.distance + pU > 5 ? 0 : (this.state = "predicted", this.predictedAt = UU, 500 + (null !== (aU = this.averageRoundTrip) && void 0 !== aU ? aU : 0))
      }
      ro(UU, uU, FU) {
        const tU = uU > 0 || !FU,
          aU = "predicted" === this.state;
        return FU && (this.cooldownUntil = UU + 1e3), tU && aU ? this.learnRoundTrip(UU, UU - this.predictedAt) : tU && this.awaitingTimedOut(UU) && (this.timedOutPressAt = null), uU > 0 ? (this.state = "confirmed", aU ? null : {
          kind: "start",
          ms: uU
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: FU
        })
      }
      expired(UU) {
        var uU;
        return !("predicted" !== this.state || UU - this.predictedAt < 1200 + (null !== (uU = this.averageRoundTrip) && void 0 !== uU ? uU : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(UU, UU - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var UU;
        const uU = this.recentRoundTrips.reduce(((UU, uU) => {
          let {
            ms: FU
          } = uU;
          return Math.max(UU, FU)
        }), null !== (UU = this.averageRoundTrip) && void 0 !== UU ? UU : 0);
        return Math.max(300, uU > 0 ? 1.5 * uU + 300 : 1e3)
      }
      awaitingTimedOut(UU) {
        return null !== this.timedOutPressAt && UU - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(UU) {
        for (; this.recentRoundTrips.length > 0 && UU - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(UU, uU) {
        const FU = Math.min(2e3, Math.max(0, uU));
        this.averageRoundTrip = null === this.averageRoundTrip ? FU : this.averageRoundTrip + .3 * (FU - this.averageRoundTrip), this.recentRoundTrips.push({
          at: UU,
          ms: FU
        })
      }
    }
    const ZU = "secretSantaHudChanged",
      jU = "SecretSantaHudShown",
      QU = "SecretSantaMatchOrFinish",
      rU = "SecretSantaNaughtyLock",
      IU = ["Wrapping", "Naughty", "Cancelled"],
      kU = {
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
    class BU {
      constructor(UU) {
        this.onWrapStart = UU, this.view = kU, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new zU((UU => ({
          strokeDashoffset: 1 - UU
        }))), this.targetGlow = JU(), this.circleFade = JU(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new SU, this.district = new GU, this.tips = new cU, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = UU => {
          this.map = UU, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = UU => {
          this.arrow = UU, this.drawnArrow = ""
        }, this.bindCountdown = UU => {
          this.countdown.bind(UU, this.hintMsLeft())
        }, this.bindTargetGlow = UU => {
          this.targetGlow.bind(UU, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = UU => {
          this.circleFade.bind(UU, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = UU => {
          var uU;
          this.stopRing(), this.ring = UU, this.ringFill = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SecretSantaRingFill")) && void 0 !== uU ? uU : null;
          const FU = this.view.naughtyEndsAt - performance.now();
          UU && FU > 0 && this.runRing("Naughty", FU)
        }, this.bindFlash = UU => {
          var uU;
          null === (uU = this.flashAnimation) || void 0 === uU || uU.cancel(), this.flashAnimation = null, this.flash = UU
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(UU) {
        this.district.reset(), this.tips.clear(), this.ao({
          ...this.view,
          market: UU,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(UU) {
        UU !== this.view.bells && this.ao({
          ...this.view,
          bells: UU
        })
      }
      receiveHint(UU) {
        const uU = this.view.hint,
          FU = MU(this.view.nextHintAt, performance.now() + UU.santaHintNextInMs, 1e3),
          tU = FU > this.view.nextHintAt,
          aU = !uU || uU.santaHintContract !== UU.santaHintContract || uU.santaHintDistrict !== UU.santaHintDistrict || uU.santaHintCircleX !== UU.santaHintCircleX || uU.santaHintCircleZ !== UU.santaHintCircleZ,
          gU = "hunting" === UU.santaHintState && (tU || aU) ? this.view.pulse + 1 : this.view.pulse;
        gU !== this.view.pulse && (this.targetFreshAt = performance.now()), this.ao({
          ...this.view,
          hint: UU,
          nextHintAt: FU,
          pulse: gU
        }), this.restartCountdown()
      }
      receiveStatus(UU) {
        var uU, FU;
        const tU = performance.now(),
          aU = MU(this.view.endsAt, tU + UU.santaStatusMsLeft),
          gU = UU.santaStatusNaughtyMs > 0 ? MU(this.view.naughtyEndsAt, tU + UU.santaStatusNaughtyMs) : 0,
          pU = 0 !== gU && 0 === this.view.naughtyEndsAt,
          nU = null !== (uU = UU.santaStatusTreeLitInMs) && void 0 !== uU ? uU : null,
          NU = null === nU ? 0 : MU(this.view.treeLitAt, tU + nU),
          dU = !0 === UU.santaStatusRush,
          AU = dU && 0 === this.view.rushBannerAt ? tU : this.view.rushBannerAt;
        this.ao({
          ...this.view,
          status: UU,
          endsAt: aU,
          naughtyEndsAt: gU,
          treeLitAt: NU,
          rush: dU,
          rushBannerAt: AU,
          shown: UU.santaStatusMsLeft > 0
        }), this.scheduleEnd(aU - tU), pU ? this.runRing("Naughty", UU.santaStatusNaughtyMs) : 0 === gU && null !== (FU = this.ring) && void 0 !== FU && FU.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(UU, uU) {
        if (!this.view.shown) return;
        const FU = this.wrap.press(UU, uU, this.view.naughtyEndsAt > UU);
        FU > 0 && this.startWrapRing(Math.max(1, FU - (performance.now() - UU)))
      }
      receiveWrap(UU, uU) {
        const FU = this.wrap.ro(performance.now(), UU, uU);
        "start" === (null === FU || void 0 === FU ? void 0 : FU.kind) ? this.startWrapRing(FU.ms): "end" === (null === FU || void 0 === FU ? void 0 : FU.kind) && this.endWrapRing(FU.done)
      }
      snowBlink() {
        var UU, uU, FU;
        null === (UU = this.flashAnimation) || void 0 === UU || UU.cancel();
        this.flashAnimation = null !== (uU = null === (FU = this.flash) || void 0 === FU ? void 0 : FU.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== uU ? uU : null
      }
      frame(UU, uU) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: FU,
          hint: tU
        } = this.view;
        if (!this.view.shown || !FU || !uU || !this.arrow || !this.map) return;
        const [aU, gU] = qU(FU, uU[0], uU[2]), pU = Math.min(100, Math.max(0, aU)), nU = Math.min(100, Math.max(0, gU)), NU = Math.min(95, Math.max(5, pU)), dU = Math.min(95, Math.max(5, nU)), AU = Math.round(180 * function(UU) {
          return UU - LU.e
        }(UU) / Math.PI), oU = `${NU.toFixed(1)}% ${dU.toFixed(1)}% ${AU}`;
        oU !== this.drawnArrow && (this.drawnArrow = oU, this.arrow.style.left = `${NU.toFixed(1)}%`, this.arrow.style.top = `${dU.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${AU}deg)`), this.district.update(FU, pU, nU, vU(FU, uU[0], uU[2]), this.map);
        const WU = "hunting" === (null === tU || void 0 === tU ? void 0 : tU.santaHintState) ? tU : null,
          KU = null !== WU && function(UU, uU) {
            let [FU, , tU] = uU;
            const {
              santaHintCircleX: aU,
              santaHintCircleZ: gU,
              santaHintCircleR: pU
            } = UU;
            return null !== aU && null !== gU && pU > 0 && Math.hypot(FU - aU, tU - gU) <= pU
          }(WU, uU);
        KU !== this.drawnInCircle && (this.drawnInCircle = KU, this.map.toggleAttribute("data-in-circle", KU))
      }
      dispose() {
        var UU;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(QU), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (UU = this.flashAnimation) || void 0 === UU || UU.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(jU, rU), this.view = kU
      }
      ao(UU) {
        this.view = UU, document.body.classList.toggle(jU, UU.shown), document.body.classList.toggle(rU, UU.shown && 0 !== UU.naughtyEndsAt), UU.shown && (this.clearFinishEnd(), document.body.classList.add(QU)), xU.h.ao(ZU, UU, !0)
      }
      scheduleEnd(UU) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.ao({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(QU)
          }), 13e3)
        }), UU)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var UU;
        return "hunting" === (null === (UU = this.view.hint) || void 0 === UU ? void 0 : UU.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const UU = this.hintMsLeft();
        this.countdown.run(UU), this.targetGlow.run(UU, this.targetFadeMs()), this.circleFade.run(UU, this.targetFadeMs())
      }
      runRing(UU, uU) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(UU);
        const [FU, tU] = "Wrapping" === UU ? [bU, 0] : [0, bU], aU = [{
          strokeDashoffset: FU
        }, {
          strokeDashoffset: tU
        }], gU = this.ringFill.animate(aU, {
          duration: uU,
          fill: "forwards"
        });
        this.ringAnimation = gU, "Naughty" === UU && (gU.onfinish = () => {
          this.ringAnimation === gU && this.stopRing()
        })
      }
      startWrapRing(UU) {
        this.runRing("Wrapping", UU), this.onWrapStart()
      }
      endWrapRing(UU) {
        const uU = this.ring;
        if (null === uU || void 0 === uU || !uU.classList.contains("Wrapping")) return;
        var FU, tU;
        UU ? null === (FU = this.ringAnimation) || void 0 === FU || FU.finish() : null === (tU = this.ringAnimation) || void 0 === tU || tU.pause();
        uU.classList.toggle("Cancelled", !UU);
        const aU = uU.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: UU ? 1.6 : .8
        }], {
          duration: UU ? 350 : 300,
          easing: UU ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = aU, aU.onfinish = () => {
          this.ringEndAnimation === aU && this.stopRing()
        }
      }
      stopRing() {
        var UU, uU, FU;
        null === (UU = this.ringAnimation) || void 0 === UU || UU.cancel(), null === (uU = this.ringEndAnimation) || void 0 === uU || uU.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (FU = this.ring) || void 0 === FU || FU.classList.remove(...IU)
      }
    }

    function MU(UU, uU) {
      return 0 === UU || uU - UU > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? uU : Math.min(UU, uU)
    }
    var XU = FU(1548);
    const RU = "secretSantaControlsShown",
      fU = (0, aU.memo)((function(UU) {
        let {
          controller: uU
        } = UU;
        const {
          isTouchScreen: FU
        } = (0, NU.m)(["isTouchScreen"]), tU = (0, dU.z)(), {
          t: gU
        } = (0, oU.C)(), pU = (0, KU.h)(ZU, uU.getView()).shown, xU = (0, WU.n)(), [LU] = (0, aU.useState)((() => {
          var UU;
          return null !== (UU = AU.g.getItem(RU)) && void 0 !== UU ? UU : 0
        })), [eU, bU] = (0, aU.useState)(LU >= 2), [qU, CU] = (0, aU.useState)(!1), vU = (0, aU.useRef)(!1), iU = FU && !tU, sU = !eU && qU && pU && !iU;
        return (0, aU.useEffect)((() => {
          if (!pU || qU || eU) return;
          const UU = setTimeout((() => {
            CU(!0)
          }), 16500);
          return () => {
            clearTimeout(UU)
          }
        }), [pU, qU, eU]), (0, aU.useEffect)((() => {
          !sU || xU || vU.current || (vU.current = !0, AU.g.setItem(RU, LU + 1))
        }), [sU, xU, LU]), (0, aU.useEffect)((() => {
          !eU && qU && pU && iU && (uU.tips.show("give"), AU.g.setItem(RU, LU + 1), bU(!0))
        }), [eU, qU, pU, iU, uU, LU]), (0, WU.q)(sU ? "secretSanta" : null, xU, (() => {
          bU(!0)
        })), sU ? (0, XU.jsxs)("div", {
          className: nU()("ControlsTutorialDiv", {
            Covered: xU
          }),
          children: [(0, XU.jsx)(WU.k, {}), (0, XU.jsx)(WU.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, XU.jsx)(WU.e, {
            header: gU("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), tU && (0, XU.jsx)(WU.e, {
            header: gU("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var lU = FU(76),
      OU = FU(1712),
      TU = FU(39935),
      HU = FU(5406);

    function mU() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const wU = (0, aU.memo)((function(UU) {
      let {
        controller: uU,
        aim: FU
      } = UU;
      const tU = (0, KU.h)(ZU, uU.getView()).shown,
        {
          clientEscMenuOptions: gU
        } = (0, NU.m)(["clientEscMenuOptions"]),
        pU = gU.touchActionButtons ? TU.e.Context : TU.e.Primary,
        [nU, dU] = (0, aU.useState)(mU);
      return (0, KU.d)(HU.d, (() => {
        dU(mU())
      })), tU && null !== nU && void 0 !== nU && nU.isConnected ? (0, lU.createPortal)((0, XU.jsx)(YU, {
        aim: FU,
        slot: pU
      }, pU), nU) : null
    }));

    function YU(UU) {
      let {
        aim: uU,
        slot: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)();
      return (0, XU.jsx)(TU.b, {
        ref: uU.bindKey,
        slot: FU,
        className: "SecretSantaGiveKey",
        label: tU("secretSantaHud:giveKey"),
        ...(0, TU.j)((UU => {
          UU && uU.press()
        })),
        children: (0, XU.jsx)(OU.c, {
          name: "gift"
        })
      })
    }
    var VU = FU(221);

    function DU(UU, uU, FU) {
      const tU = FU[0] - UU[0],
        aU = FU[2] - UU[2],
        gU = Math.hypot(uU[0], uU[2]);
      let pU = UU[1];
      const nU = gU > 0 ? (tU * uU[0] + aU * uU[2]) / gU : 0;
      nU > 0 && (pU += uU[1] / gU * nU), pU = Math.max(FU[1], Math.min(FU[1] + 1.8, pU));
      const NU = [tU, pU - UU[1], aU],
        dU = Math.hypot(NU[0], NU[1], NU[2]),
        AU = Math.hypot(uU[0], uU[1], uU[2]);
      if (0 === dU || 0 === AU) return 0;
      const oU = (NU[0] * uU[0] + NU[1] * uU[1] + NU[2] * uU[2]) / (dU * AU);
      return 180 * Math.acos(Math.max(-1, Math.min(1, oU))) / Math.PI
    }
    const Uu = [1, .82, .3],
      uu = VU.e.Eb * VU.e.playerEyeToHeightRatio;
    class Fu {
      constructor(UU, uU) {
        this.api = UU, this.give = uU, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = UU => {
          this.key = UU, this.shownCheckedAt = -1 / 0, UU || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(UU, uU, FU) {
        this.refreshShown();
        const tU = this.shown && uU && !FU ? this.hK(UU, uU) : null;
        this.setPicked(tU), null !== tU && this.drawRing(tU)
      }
      press() {
        const UU = performance.now();
        null === this.picked || UU - this.lastSentAt < 300 || (this.lastSentAt = UU, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const UU = performance.now();
        if (UU - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = UU;
          const uU = this.key;
          this.setShown(null !== uU && null !== uU.offsetParent && "visible" === getComputedStyle(uU).visibility)
        }
      }
      setShown(UU) {
        UU !== this.shown && (this.shown = UU, document.body.classList.toggle("SecretSantaGiveKeyOn", UU))
      }
      hK(UU, uU) {
        const {
          api: FU,
          drawn: tU,
          eye: aU
        } = this;
        return aU[0] = uU[0], aU[1] = uU[1] + uu, aU[2] = uU[2], this.candidates.length = 0, FU.forEachEntity((gU => {
            if (FU.isLocalPlayer(gU) || !FU.isEntityInteractable(gU) || !FU.isEntityDrawn(gU) || !FU.readDrawnPosition(gU, tU)) return;
            const pU = Math.hypot(tU[0] - uU[0], tU[1] - uU[1], tU[2] - uU[2]);
            if (pU > 5 || DU(aU, UU.cameraDirection, tU) > 90) return;
            const nU = this.feet[this.candidates.length] ??= [0, 0, 0];
            nU[0] = tU[0], nU[1] = tU[1], nU[2] = tU[2], this.candidates.push({
              id: gU,
              feet: nU,
              distance: pU
            })
          })),
          function(UU, uU, FU, tU) {
            var aU, gU;
            let pU = null,
              nU = 1 / 0;
            for (const NU of FU) {
              const FU = DU(UU, uU, NU.feet);
              FU > 20 || (FU < nU || FU === nU && null !== pU && NU.distance < pU.distance) && tU(NU) && (pU = NU, nU = FU)
            }
            return null !== (aU = null === (gU = pU) || void 0 === gU ? void 0 : gU.id) && void 0 !== aU ? aU : null
          }(UU.cameraPosition, UU.cameraDirection, this.candidates, (UU => this.canSee(aU, UU.feet)))
      }
      canSee(UU, uU) {
        const {
          api: FU
        } = this, tU = uU[0] - UU[0], aU = uU[1] + 1.2 - UU[1], gU = uU[2] - UU[2], pU = Math.ceil(Math.hypot(tU, aU, gU) / .25);
        for (let nU = 1; nU < pU; nU++) {
          const uU = nU / pU;
          if (FU.isSolidToPlayerBlockId(FU.getBlockId(Math.floor(UU[0] + tU * uU), Math.floor(UU[1] + aU * uU), Math.floor(UU[2] + gU * uU)))) return !1
        }
        return !0
      }
      setPicked(UU) {
        var uU, FU;
        UU !== this.picked && (this.picked = UU, null === (uU = this.key) || void 0 === uU || null === (FU = uU.firstElementChild) || void 0 === FU || FU.classList.toggle("Lit", null !== UU), null === UU && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(UU) {
        const {
          anchor: uU
        } = this;
        if (!this.api.readDrawnPosition(UU, uU)) return;
        uU[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const UU = [],
            uU = [];
          for (let FU = 0; FU < 40; FU++) {
            const tU = FU / 40 * Math.PI * 2,
              [aU, gU] = [Math.cos(tU), Math.sin(tU)];
            UU.push(.48 * aU, 0, .48 * gU, .66 * aU, 0, .66 * gU);
            const [pU, nU] = [2 * FU, 2 * FU + 1], [NU, dU] = [(FU + 1) % 40 * 2, (FU + 1) % 40 * 2 + 1];
            uU.push(pU, nU, dU, pU, dU, NU, pU, dU, nU, pU, NU, dU)
          }
          return {
            positions: UU,
            indices: uU
          }
        }(), {
          rgb: Uu,
          alpha: .9
        }, uU));
        const FU = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = FU, this.ringScale[2] = FU, this.api.setGameMesh(this.ring, {
          anchor: uU,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var tu = FU(39947),
      au = FU(36932),
      gu = FU(1338),
      pu = FU(39982);
    const nu = (0, aU.memo)((function(UU) {
      let {
        controller: uU,
        naughtyEndsAt: FU
      } = UU;
      return (0, XU.jsxs)("div", {
        ref: uU.bindRing,
        className: "SecretSantaRing",
        children: [(0, XU.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, XU.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, XU.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: bU,
              strokeDashoffset: bU
            }
          })]
        }), FU > 0 && (0, XU.jsx)(Nu, {
          endsAt: FU
        })]
      })
    }));

    function Nu(UU) {
      let {
        endsAt: uU
      } = UU;
      const {
        t: FU
      } = (0, oU.C)(), tU = (0, pu.j)(uU);
      return tU <= 0 ? null : (0, XU.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, XU.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, XU.jsx)(OU.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", FU("secretSantaHud:naughty")]
        }), (0, XU.jsx)("span", {
          children: FU("secretSantaHud:naughtyWait", {
            seconds: tU
          })
        })]
      })
    }
    const du = "user-magnifying-glass",
      Au = "eyes",
      ou = "tree-christmas",
      Wu = {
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

    function Ku(UU) {
      return UU && Wu[UU] || "snowflake"
    }
    const xu = "SecretSantaDistrictBanner",
      Lu = {
        animationDuration: "2200ms"
      },
      eu = (0, aU.memo)((function(UU) {
        let {
          controller: uU
        } = UU;
        const {
          t: FU
        } = (0, oU.C)(), tU = (0, KU.h)(iU, uU.district.getBanner());
        return tU ? (0, XU.jsxs)("div", {
          className: nU()(xu, `District-${tU.key}`),
          style: Lu,
          children: [(0, XU.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, XU.jsx)(OU.c, {
              name: Ku(tU.key)
            })
          }), FU(`secretSantaHud:district_${tU.key}`)]
        }, tU.seq) : null
      }));
    var bu = FU(2453),
      qu = FU(1512);
    const Cu = "\x01",
      vu = "\x02";

    function iu(UU) {
      let {
        scarf: uU,
        className: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)();
      return (0, XU.jsxs)("span", {
        className: nU()("SecretSantaScarf", `Scarf-${uU}`, FU),
        children: [(0, XU.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), tU(`secretSantaHud:scarfName_${uU}`)]
      })
    }
    const su = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function Gu(UU) {
      let {
        hat: uU,
        className: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)();
      return (0, XU.jsxs)("span", {
        className: nU()("SecretSantaHat", `Hat-${uU}`, FU),
        children: [(0, XU.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: su[uU],
          alt: "",
          draggable: !1
        }), tU(`secretSantaHud:hatName_${uU}`)]
      })
    }

    function Pu(UU) {
      let {
        scarf: uU,
        hat: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)();
      return (0, XU.jsx)(XU.Fragment, {
        children: hu(tU("secretSantaHud:lookName", {
          scarf: Cu,
          hat: vu
        }), (0, XU.jsx)(iu, {
          scarf: uU
        }), (0, XU.jsx)(Gu, {
          hat: FU
        }))
      })
    }

    function hu(UU) {
      for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
      const gU = [];
      return UU.split(Cu).forEach(((UU, uU) => {
        uU > 0 && gU.push(FU[0]), UU.split(vu).forEach(((UU, uU) => {
          uU > 0 && gU.push(FU[1]), gU.push(UU)
        }))
      })), gU.map(((UU, uU) => (0, XU.jsx)(aU.Fragment, {
        children: UU
      }, uU)))
    }
    const Eu = {
        circle: {
          icon: du,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: du,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: ou,
          text: "secretSantaHud:targetLit"
        }
      },
      yu = (0, aU.memo)((function(UU) {
        var uU, FU, tU;
        let {
          controller: gU,
          market: pU,
          hint: NU,
          nextHintAt: dU,
          pulse: AU,
          rush: WU
        } = UU;
        const {
          t: KU
        } = (0, oU.C)(), xU = (0, bu.h)("hiddenPlayerNames"), LU = null !== (uU = null === NU || void 0 === NU ? void 0 : NU.santaHintState) && void 0 !== uU ? uU : "none", eU = null !== (FU = null === NU || void 0 === NU ? void 0 : NU.santaHintTargetName) && void 0 !== FU ? FU : null, bU = null !== eU && (0, XU.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, qu.g)(eU, xU)
        }), qU = "hunting" === LU && null !== NU, CU = qU && !0 === NU.santaHintTreeLit, vU = function(UU, uU) {
          const [FU, tU] = (0, aU.useState)(null);
          uU && (null === FU || void 0 === FU ? void 0 : FU.contract) !== UU && tU({
            contract: UU,
            until: performance.now() + 1e4
          });
          const gU = (null === FU || void 0 === FU ? void 0 : FU.contract) === UU ? FU.until : 0,
            pU = (0, pu.j)(gU);
          0 !== gU && 0 === pU && tU({
            contract: UU,
            until: 0
          });
          return uU && pU > 0
        }(null !== (tU = null === NU || void 0 === NU ? void 0 : NU.santaHintContract) && void 0 !== tU ? tU : 0, qU && NU.santaHintCircleR > 0 && !CU && !WU), iU = qU && !0 === NU.santaHintCatchUp;
        let sU, GU = `${LU}-${null!==eU&&void 0!==eU?eU:""}`;
        if (NU && "none" !== LU && bU)
          if ("lost" === LU) sU = (0, XU.jsxs)(XU.Fragment, {
            children: [(0, XU.jsx)(OU.c, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", hu(KU("secretSantaHud:lostLine", {
              name: Cu
            }), bU)]
          });
          else if (null !== NU.santaHintScarf) {
          var PU, hU;
          GU += `-scarf-${NU.santaHintScarf}-${null!==(PU=NU.santaHintHat)&&void 0!==PU?PU:""}`, sU = hu(KU("secretSantaHud:lookingFor", {
            name: Cu,
            clue: vu
          }), bU, (0, XU.jsx)(zu, {
            scarf: NU.santaHintScarf,
            hat: null !== (hU = NU.santaHintHat) && void 0 !== hU ? hU : null
          }))
        } else {
          const UU = null === pU || void 0 === pU ? void 0 : pU.santaMarketDistricts[NU.santaHintDistrict];
          GU += `-district-${null!==UU&&void 0!==UU?UU:"?"}`, sU = hu(KU("secretSantaHud:findIn", {
            name: Cu,
            district: vu
          }), bU, (0, XU.jsxs)("span", {
            className: nU()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== UU && `District-${UU}`),
            children: [(0, XU.jsx)(OU.c, {
              name: Ku(UU)
            }), " ", void 0 !== UU ? KU(`secretSantaHud:district_${UU}`) : "?"]
          }))
        } else sU = KU("secretSantaHud:finding");
        const [EU, yU] = (0, aU.useState)({
          key: GU,
          pulse: AU
        });
        EU.key !== GU && yU({
          key: GU,
          pulse: AU
        });
        const cU = EU.key === GU && AU !== EU.pulse;
        return (0, XU.jsxs)("div", {
          className: nU()("SecretSantaTarget", `State-${LU}`),
          children: [sU, "hunting" === LU && (0, XU.jsxs)(XU.Fragment, {
            children: [(0, XU.jsx)(cu, {
              controller: gU,
              nextHintAt: dU,
              note: CU ? "lit" : vU ? iU ? "catchUp" : "circle" : null
            }), cU && (0, XU.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, AU)]
          })]
        }, GU)
      }));

    function cu(UU) {
      let {
        controller: uU,
        nextHintAt: FU,
        note: tU
      } = UU;
      const {
        t: gU
      } = (0, oU.C)(), pU = (0, pu.j)(FU), [nU, NU] = (0, aU.useState)(null), [dU, AU] = (0, aU.useState)(null);
      (0, aU.useLayoutEffect)((() => {
        if (!nU) return;
        const UU = () => {
          const UU = nU.offsetWidth,
            uU = nU.offsetHeight;
          AU((FU => FU && FU.width === UU && FU.height === uU ? FU : {
            width: UU,
            height: uU
          }))
        };
        UU();
        const uU = new ResizeObserver(UU);
        return uU.observe(nU), () => {
          uU.disconnect()
        }
      }), [nU]);
      return (0, XU.jsxs)(XU.Fragment, {
        children: [(0, XU.jsx)("div", {
          ref: NU,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: dU && dU.width > 8 && dU.height > 8 && (0, XU.jsx)("svg", {
            viewBox: `0 0 ${dU.width} ${dU.height}`,
            children: (0, XU.jsx)("path", {
              ref: uU.bindCountdown,
              d: `M${dU.width/2} 2H${dU.width-2}V${dU.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === tU ? (0, XU.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, XU.jsx)(OU.c, {
            name: "arrows-rotate"
          }), " ", gU("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, pU)
          })]
        }) : (0, XU.jsx)(Ju, {
          kind: tU
        }, tU)]
      })
    }

    function zu(UU) {
      let {
        scarf: uU,
        hat: FU
      } = UU;
      return (0, XU.jsxs)(XU.Fragment, {
        children: [(0, XU.jsx)(iu, {
          scarf: uU,
          className: "SecretSantaClueChip"
        }), null !== FU && (0, XU.jsxs)(XU.Fragment, {
          children: [(0, XU.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, XU.jsx)(Gu, {
            hat: FU,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Ju(UU) {
      let {
        kind: uU
      } = UU;
      const {
        t: FU
      } = (0, oU.C)(), {
        icon: tU,
        text: aU
      } = Eu[uU];
      return (0, XU.jsxs)("div", {
        className: nU()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${uU}`),
        children: [(0, XU.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, XU.jsx)(OU.c, {
            name: tU
          })
        }), " ", FU(aU)]
      })
    }
    const Su = "SecretSantaTip",
      Zu = (0, aU.memo)((function(UU) {
        let {
          controller: uU
        } = UU;
        const {
          t: FU
        } = (0, oU.C)(), tU = (0, KU.h)(yU, uU.tips.getShown());
        return tU ? (0, XU.jsxs)("div", {
          className: Su,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, XU.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, XU.jsx)(OU.c, {
              name: PU[tU.tip]
            })
          }), (0, XU.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, XU.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, XU.jsx)(OU.c, {
                name: "lightbulb"
              }), " ", FU("secretSantaHud:tipTitle")]
            }), (0, XU.jsx)("span", {
              className: "SecretSantaTipLine",
              children: FU(`secretSantaHud:tip_${tU.tip}`)
            })]
          })]
        }, tU.id) : null
      })),
      ju = "SecretSantaRushBanner",
      Qu = {
        animationDuration: "4500ms"
      },
      ru = (0, aU.memo)((function(UU) {
        let {
          shownAt: uU
        } = UU;
        const {
          t: FU
        } = (0, oU.C)(), tU = (0, pu.j)(0 === uU ? 0 : uU + 4500);
        return 0 === uU || 0 === tU ? null : (0, XU.jsxs)("div", {
          className: ju,
          style: Qu,
          children: [(0, XU.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, XU.jsx)(OU.c, {
              name: "bells"
            })
          }), (0, XU.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, XU.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: FU("secretSantaHud:rushTitle")
            }), (0, XU.jsx)("span", {
              className: "SecretSantaRushLine",
              children: FU("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Iu(UU) {
      let {
        litAt: uU,
        hunters: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)(), aU = (0, pu.j)(uU);
      return (0, XU.jsxs)("span", {
        className: nU()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: aU <= 0
        }),
        children: [(0, XU.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, XU.jsx)(OU.c, {
            name: ou
          })
        }), " ", aU > 0 ? tU("secretSantaHud:treeLightsOn", {
          seconds: aU
        }) : tU(FU > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function ku(UU) {
      let {
        on: uU
      } = UU;
      return (0, XU.jsx)("span", {
        className: nU()("SecretSantaTreeLightString", {
          On: uU
        }),
        "aria-hidden": "true"
      })
    }
    const Bu = (0, aU.memo)((function(UU) {
      var uU, FU;
      let {
        controller: aU,
        market: gU,
        hint: pU,
        pulse: NU,
        treeLightsOn: dU,
        santaDistricts: AU
      } = UU;
      const {
        t: WU
      } = (0, oU.C)(), KU = null !== (uU = null === pU || void 0 === pU ? void 0 : pU.santaHintState) && void 0 !== uU ? uU : "none", xU = "hunting" === KU && pU ? pU.santaHintDistrict : -1, LU = null !== (FU = null === gU || void 0 === gU ? void 0 : gU.santaMarketDistricts) && void 0 !== FU ? FU : tU, eU = "hunting" === KU && gU && pU ? function(UU, uU) {
        const {
          santaHintCircleX: FU,
          santaHintCircleZ: tU,
          santaHintCircleR: aU,
          santaHintContract: gU
        } = uU;
        if (null === FU || null === tU || aU <= 0) return null;
        const [pU, nU] = qU(UU, FU, tU), NU = 200 * aU / UU.santaMarketSize, dU = Xu(pU), AU = Math.sqrt(Math.max(0, (NU / 2) ** 2 - (dU - pU) ** 2)), oU = Xu(nU - AU >= 9 ? nU - AU : nU + AU);
        return {
          left: pU,
          top: nU,
          size: NU,
          contract: gU,
          badgeLeft: dU,
          badgeTop: oU
        }
      }(gU, pU) : null;
      return (0, XU.jsxs)("div", {
        ref: aU.bindMap,
        className: nU()("SecretSantaMinimap", `State-${KU}`, {
          WithCircle: null !== eU
        }),
        children: [(0, XU.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, XU.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: LU.map(((UU, uU) => (0, XU.jsxs)("div", {
            className: nU()("SecretSantaDistrict", `District-${UU}`, {
              Target: uU === xU
            }),
            "data-district": uU,
            children: [(0, XU.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, XU.jsx)(OU.c, {
                name: Ku(UU)
              })
            }), (0, XU.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: WU(`secretSantaHud:district_${UU}`)
            }), "greatTree" === UU && (0, XU.jsx)(ku, {
              on: dU
            })]
          }, UU)))
        }), xU >= 0 && (0, XU.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Mu(xU),
          children: [(0, XU.jsx)("div", {
            ref: aU.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, XU.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, NU)]
        }), AU.map((UU => (0, XU.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Mu(UU),
          "aria-label": WU("secretSantaHud:santaArea"),
          children: (0, XU.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, XU.jsx)(OU.c, {
              name: Au
            })
          })
        }, UU))), eU && (0, XU.jsxs)("div", {
          ref: aU.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, XU.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${eU.left}%`,
              top: `${eU.top}%`,
              width: `${eU.size}%`,
              height: `${eU.size}%`
            }
          }, eU.contract), (0, XU.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${eU.badgeLeft}%`,
              top: `${eU.badgeTop}%`
            },
            children: (0, XU.jsx)(OU.c, {
              name: du
            })
          }, `badge-${eU.contract}`)]
        }), (0, XU.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, XU.jsx)("div", {
            ref: aU.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, XU.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, XU.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, XU.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, XU.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === KU && (0, XU.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, XU.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, XU.jsx)(OU.c, {
              name: "snowflake"
            })
          }), (0, XU.jsx)("span", {
            className: "SmallTextBold",
            children: WU("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Mu(UU) {
      const [uU, FU] = CU(UU);
      return {
        left: `${uU}%`,
        top: `${FU}%`
      }
    }

    function Xu(UU) {
      return Math.min(91, Math.max(9, UU))
    }

    function Ru(UU) {
      let {
        bells: uU
      } = UU;
      return (0, XU.jsx)("div", {
        className: nU()("SecretSantaFrost", `Bells-${uU}`),
        "aria-hidden": "true",
        children: (0, XU.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function fu(UU) {
      let {
        bells: uU
      } = UU;
      const {
        t: FU
      } = (0, oU.C)();
      return (0, XU.jsxs)("span", {
        className: nU()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${uU}`),
        children: [(0, XU.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, XU.jsx)(OU.c, {
            name: "bell"
          })
        }), " ", FU(2 === uU ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const lu = [],
      Ou = [xu, ju, Su];

    function Tu(UU) {
      var uU, FU;
      let {
        controller: tU
      } = UU;
      const aU = (0, KU.h)(ZU, tU.getView());
      return (0, XU.jsxs)(XU.Fragment, {
        children: [aU.shown && (0, XU.jsx)(Ru, {
          bells: aU.bells
        }), (0, XU.jsx)("div", {
          ref: tU.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, XU.jsx)(nu, {
          controller: tU,
          naughtyEndsAt: aU.naughtyEndsAt
        }), aU.shown && (0, XU.jsxs)(XU.Fragment, {
          children: [(0, XU.jsx)(Du, {
            controller: tU,
            status: aU.status,
            endsAt: aU.endsAt,
            bells: aU.bells,
            treeLitAt: aU.treeLitAt,
            rush: aU.rush,
            rushBannerAt: aU.rushBannerAt
          }), (0, XU.jsx)(Hu, {
            controller: tU,
            market: aU.market,
            hint: aU.hint,
            pulse: aU.pulse,
            treeLightsOn: 0 !== aU.treeLitAt,
            rush: aU.rush,
            santaDistricts: null !== (uU = null === (FU = aU.status) || void 0 === FU ? void 0 : FU.santaStatusSantaDistricts) && void 0 !== uU ? uU : lu
          }), (0, XU.jsx)(tu.g, {
            children: (0, XU.jsx)(yu, {
              controller: tU,
              market: aU.market,
              hint: aU.hint,
              nextHintAt: aU.nextHintAt,
              pulse: aU.pulse,
              rush: aU.rush
            })
          })]
        })]
      })
    }

    function Hu(UU) {
      let {
        controller: uU,
        market: FU,
        hint: tU,
        pulse: gU,
        treeLightsOn: pU,
        rush: NU,
        santaDistricts: dU
      } = UU;
      const {
        t: AU
      } = (0, oU.C)(), [WU, KU] = (0, aU.useState)(null);
      (0, HU.n)(WU, mu);
      const xU = NU ? dU : lu;
      return (0, XU.jsx)("div", {
        ref: KU,
        className: nU()("SecretSantaMapPanel", {
          WithLegendRoom: NU
        }),
        children: (0, XU.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, XU.jsx)(Bu, {
            controller: uU,
            market: FU,
            hint: tU,
            pulse: gU,
            treeLightsOn: pU,
            santaDistricts: xU
          }), NU && (0, XU.jsxs)("div", {
            className: nU()("SecretSantaMapLegend", {
              Empty: 0 === xU.length
            }),
            children: [(0, XU.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, XU.jsx)(OU.c, {
                name: Au
              })
            }), (0, XU.jsx)("span", {
              children: AU("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function mu(UU) {
      const uU = () => {
        const uU = UU.getBoundingClientRect();
        let FU = 0;
        for (const UU of Vu()) UU.left < uU.right && UU.right > uU.left && (FU = Math.max(FU, UU.bottom));
        const tU = (0, HU.g)(uU.left, uU.right, FU);
        wu(UU, "--ss-map-top", FU + 6), wu(UU, "--ss-map-bottom", null === tU ? null : (0, HU.f)(UU) - tU + 6)
      };
      uU();
      const FU = Yu(uU);
      return {
        layout: uU,
        clear: () => {
          FU(), UU.style.removeProperty("--ss-map-top"), UU.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function wu(UU, uU, FU) {
      const tU = null === FU ? "" : `${Math.ceil(FU)}px`;
      UU.style.getPropertyValue(uU) !== tU && UU.style.setProperty(uU, tU)
    }

    function Yu(UU) {
      const uU = document.querySelector(`.${au.f}`),
        FU = new ResizeObserver(UU);
      for (const gU of [document.querySelector(`.${au.e}`), uU]) gU && FU.observe(gU);
      const tU = new MutationObserver(UU),
        aU = null === uU || void 0 === uU ? void 0 : uU.querySelector(".TopRightElementsRight");
      return aU && tU.observe(aU, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        FU.disconnect(), tU.disconnect()
      }
    }

    function Vu() {
      const UU = `.${au.f}`,
        uU = document.querySelectorAll(`.${au.e}, ${UU} .TopRightIcon:not(.TopRightTray *), ${UU} .CondensedSocialBarInner`);
      return Array.from(uU, (UU => UU.getBoundingClientRect())).filter((UU => UU.width > 0 && UU.height > 0))
    }
    const Du = (0, aU.memo)((function(UU) {
      let {
        controller: uU,
        status: FU,
        endsAt: tU,
        bells: gU,
        treeLitAt: pU,
        rush: nU,
        rushBannerAt: NU
      } = UU;
      const {
        t: dU
      } = (0, oU.C)(), [AU, WU] = (0, aU.useState)(null);
      return function(UU) {
        (0, aU.useLayoutEffect)((() => {
          if (!UU) return;
          const uU = document.documentElement;
          let FU = 0,
            tU = window.innerWidth;
          const aU = () => {
              UU.style.removeProperty("top");
              const tU = Vu(),
                aU = Array.from(UU.children).filter((UU => UU instanceof HTMLElement && !Ou.some((uU => UU.classList.contains(uU))))),
                gU = UU.getBoundingClientRect(),
                pU = aU.map((UU => {
                  const uU = gU.left + UU.offsetLeft,
                    FU = gU.top + UU.offsetTop;
                  return {
                    left: uU,
                    right: uU + UU.offsetWidth,
                    top: FU,
                    bottom: FU + UU.offsetHeight
                  }
                }));
              let nU = 0;
              for (let UU = 0; UU < tU.length; UU++) {
                let UU = nU;
                for (const uU of pU)
                  for (const FU of tU) {
                    uU.left < FU.right + au.b && uU.right > FU.left - au.b && uU.top + nU < FU.bottom + 4 && uU.bottom + nU > FU.top && (UU = Math.max(UU, Math.ceil(FU.bottom + 4 - uU.top)))
                  }
                if (UU === nU) break;
                nU = UU
              }
              nU > 0 && (UU.style.top = `${UU.getBoundingClientRect().top+nU}px`);
              const NU = Math.max(0, ...pU.map((UU => UU.bottom - gU.top)));
              (0, gu.e)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (FU = Math.max(FU, Math.ceil(UU.getBoundingClientRect().top + NU)), uU.style.setProperty("--ss-top-bar-bottom", `${FU}px`))
            },
            gU = () => {
              window.innerWidth !== tU && (tU = window.innerWidth, FU = 0), aU()
            };
          aU();
          const pU = new ResizeObserver(aU);
          pU.observe(UU);
          const nU = Yu(aU),
            NU = new MutationObserver((UU => {
              UU.some((UU => {
                const uU = UU.target instanceof Element ? UU.target : UU.target.parentElement;
                return !(null !== uU && void 0 !== uU && uU.closest(".SecretSantaClock"))
              })) && aU()
            }));
          NU.observe(UU, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const dU = new MutationObserver((UU => {
              UU.some((UU => UU.target instanceof Element && UU.target.classList.contains("Chat"))) && aU()
            })),
            AU = document.querySelector(".TopLeftElements");
          return AU && dU.observe(AU, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", gU), () => {
            pU.disconnect(), nU(), NU.disconnect(), dU.disconnect(), window.removeEventListener("resize", gU), uU.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [UU])
      }(AU), (0, XU.jsxs)("div", {
        ref: WU,
        className: "SecretSantaTop",
        children: [(0, XU.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, XU.jsx)(UF, {
            endsAt: tU,
            rush: nU
          }), FU && (0, XU.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, XU.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, XU.jsx)(OU.c, {
                name: "star"
              }), " ", FU.santaStatusPoints]
            }, FU.santaStatusPoints), (0, XU.jsx)("span", {
              className: "SecretSantaRank",
              children: dU("secretSantaHud:rank", {
                rank: FU.santaStatusRank,
                players: FU.santaStatusPlayers
              })
            })]
          })]
        }), FU && (0, XU.jsx)(uF, {
          status: FU,
          bells: gU,
          treeLitAt: pU
        }), (0, XU.jsx)(eu, {
          controller: uU
        }), (0, XU.jsx)(ru, {
          shownAt: NU
        }), (0, XU.jsx)(Zu, {
          controller: uU
        })]
      })
    }));

    function UF(UU) {
      let {
        endsAt: uU,
        rush: FU
      } = UU;
      const tU = (0, pu.j)(uU);
      return 0 === uU ? (0, XU.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, XU.jsxs)("span", {
        className: nU()("SecretSantaClock", {
          Rush: FU,
          Urgent: tU <= 30
        }),
        children: [(0, XU.jsx)(OU.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, XU.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, pu.d)(tU)
        }, FU ? tU : void 0)]
      })
    }
    const uF = (0, aU.memo)((function(UU) {
      let {
        status: uU,
        bells: FU,
        treeLitAt: tU
      } = UU;
      const {
        t: aU
      } = (0, oU.C)(), gU = Math.min(2, Math.max(0, uU.santaStatusHunters)), pU = uU.santaStatusScarf, nU = (0, XU.jsx)(Pu, {
        scarf: pU,
        hat: uU.santaStatusHat
      });
      let NU = (0, XU.jsx)("span", {
        children: hu(aU("secretSantaHud:youWearLook", {
          look: Cu
        }), nU)
      });
      if (uU.santaStatusKnown) {
        const UU = uU.santaStatusHatKnown ? hu(aU("secretSantaHud:spottedLook", {
          look: Cu
        }), nU) : hu(aU("secretSantaHud:spottedScarf", {
          scarf: Cu
        }), (0, XU.jsx)(iu, {
          scarf: pU
        }));
        NU = (0, XU.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, XU.jsx)(OU.c, {
            name: "eye"
          }), " ", UU]
        })
      }
      let dU = null;
      return 0 !== tU ? dU = (0, XU.jsx)(Iu, {
        litAt: tU,
        hunters: gU
      }) : 0 !== FU ? dU = (0, XU.jsx)(fu, {
        bells: FU
      }) : gU > 0 && (dU = (0, XU.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, XU.jsx)(OU.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", aU(1 === gU ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, XU.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [dU, NU]
      }, gU)
    }));
    var FF = FU(3436);
    const tF = [226, 36, 52],
      aF = [246, 250, 255],
      gF = [168, 214, 255],
      pF = [24, 24, 28],
      nF = [44, 44, 50],
      NF = [112, 112, 122],
      dF = [255, 112, 36];

    function AF(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [UU[0], UU[1], UU[2], FU],
        maxColor: [uU[0], uU[1], uU[2], FU]
      }, {
        timeFraction: 1,
        minColor: [UU[0], UU[1], UU[2], 0],
        maxColor: [uU[0], uU[1], uU[2], 0]
      }]
    }

    function oF(UU, uU, FU) {
      let [tU, aU, gU] = UU;
      return {
        pos1: [tU - uU, aU, gU - uU],
        pos2: [tU + uU, aU + FU, gU + uU]
      }
    }

    function WF(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FU = .45 * uU;
      return [{
        texture: "square_particle",
        ...oF(UU, FU, 1.4 * uU),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * uU,
        maxSize: .34 * uU,
        manualEmitCount: Math.round(26 * uU),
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
        colorGradients: AF(nF, NF, .95),
        hideDist: 48,
        blendMode: FF.g.Standard
      }, {
        texture: "square_particle",
        ...oF(UU, .6 * FU, 1.2 * uU),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * uU),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [pF[0], pF[1], pF[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [pF[0], pF[1], pF[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: FF.g.Standard
      }, {
        texture: "glint",
        ...oF(UU, .7 * FU, 1.2 * uU),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * uU),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: AF(dF, tF),
        hideDist: 48,
        blendMode: FF.g.Add
      }]
    }

    function KF(UU, uU) {
      return {
        texture: "glint",
        ...oF(UU, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: uU,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: AF(aF, gF),
        hideDist: 16,
        blendMode: FF.g.Add
      }
    }
    var xF = FU(101);
    const LF = "harp_pling",
      eF = "cloth1",
      bF = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      qF = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      CF = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      vF = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      iF = "keysJingle",
      sF = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      GF = [.6, 1.35],
      PF = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function hF(UU, uU) {
      return 1 === uU ? UU : {
        ...UU,
        manualEmitCount: Math.max(1, Math.round(UU.manualEmitCount * uU))
      }
    }
    class EF {
      constructor(UU, uU) {
        this.api = UU, this.localPlayerId = uU, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, xF.isMobile)() ? .6 : 1, UU.preloadSounds([LF, iF, eF])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(UU) {
        const uU = this.hint;
        this.hint = UU, "none" !== UU.santaHintState && (uU && uU.santaHintContract === UU.santaHintContract ? null === uU.santaHintScarf && null !== UU.santaHintScarf ? this.play(qF) : null === uU.santaHintHat && null !== UU.santaHintHat && this.play(CF) : this.play(bF))
      }
      receiveStatus(UU) {
        (UU.santaStatusKnown && !this.spotted || UU.santaStatusHatKnown && !this.hatSpotted) && this.play(vF), this.spotted = UU.santaStatusKnown, this.hatSpotted = UU.santaStatusHatKnown;
        const uU = !0 === UU.santaStatusRush;
        if (uU !== this.rush) {
          if (this.rush = uU, uU) {
            const [UU, uU] = GF;
            this.api.playSound(this.localPlayerId, iF, UU, uU), this.play(PF)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, eF, .5, 1.2)
      }
      setBells(UU) {
        this.bells = UU;
        const uU = sF[UU],
          [FU, tU] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((UU, aU) => {
          var gU;
          const [pU, nU] = null !== (gU = uU[aU]) && void 0 !== gU ? gU : [0, 1], NU = Math.min(1, pU * FU), dU = nU * tU;
          var AU;
          (0 === NU && UU.target > 0 && UU.sound && this.stopLater(UU), UU.target = NU, NU > 0 && dU !== UU.rate) && (UU.rate = dU, null === (AU = UU.sound) || void 0 === AU || AU.rate(dU))
        }))
      }
      receiveFx(UU) {
        let {
          santaFxKind: uU,
          santaFxAt: FU
        } = UU;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === uU) FU && this.burst(WF(FU));
          else if ("toTunnel" === uU) this.later(300, (() => {
          const [UU, uU, FU] = this.ahead();
          this.burst([KF([UU, uU - 1, FU], 36)])
        }));
        else {
          const [UU, uU, FU] = this.ahead();
          this.burst(WF([UU, uU - .6, FU], .8))
        }
      }
      frame(UU) {
        const {
          cameraPosition: uU,
          cameraDirection: FU
        } = UU;
        this.camera[0] = uU[0], this.camera[1] = uU[1], this.camera[2] = uU[2], this.look[0] = FU[0], this.look[1] = FU[1], this.look[2] = FU[2];
        const tU = performance.now(),
          aU = Math.min(.1, (tU - (this.lastFrameAt || tU)) / 1e3);
        this.lastFrameAt = tU;
        for (const pU of this.layers) {
          if (0 === pU.volume && 0 === pU.target && !pU.sound) continue;
          pU.target > 0 && !pU.sound && (pU.sound = this.api.playSound(this.localPlayerId, iF, 0, pU.rate, void 0, !0));
          const UU = (pU.target > pU.volume ? 3 : 1.2) * aU;
          var gU;
          if (pU.volume = pU.target > pU.volume ? Math.min(pU.target, pU.volume + UU) : Math.max(pU.target, pU.volume - UU), pU.volume <= 0 && 0 === pU.target) this.silence(pU);
          else null === (gU = pU.sound) || void 0 === gU || gU.setRelativeVolume(pU.volume)
        }
      }
      dispose() {
        for (const UU of this.timers) window.clearTimeout(UU);
        this.timers.clear();
        for (const UU of this.layers) UU.target = 0, this.silence(UU)
      }
      silence(UU) {
        var uU;
        null === (uU = UU.sound) || void 0 === uU || uU.stop(), UU.sound = null, UU.volume = 0
      }
      stopLater(UU) {
        const uU = UU.sound,
          FU = window.setTimeout((() => {
            this.timers.delete(FU), UU.sound === uU && 0 === UU.target && this.silence(UU)
          }), UU.volume / 1.2 * 1e3 + 150);
        this.timers.add(FU)
      }
      ahead() {
        const [UU, uU, FU] = this.camera, [tU, aU, gU] = this.look;
        return [UU + 1.8 * tU, uU + 1.8 * aU - .35, FU + 1.8 * gU]
      }
      later(UU, uU) {
        const FU = window.setTimeout((() => {
          this.timers.delete(FU), uU()
        }), UU);
        this.timers.add(FU)
      }
      play(UU) {
        for (const [uU, FU, tU] of UU) 0 === uU ? this.api.playSound(this.localPlayerId, LF, FU, tU) : this.later(uU, (() => {
          this.api.playSound(this.localPlayerId, LF, FU, tU)
        }))
      }
      burst(UU) {
        for (const uU of UU) this.api.playParticleEffect(hF(uU, this.particleShare))
      }
    }
    class yF {
      constructor(UU) {
        this.api = UU, this.wait = null
      }
      ro(UU) {
        const uU = performance.now();
        this.wait = {
          min: UU.santaFlyoverMin,
          max: UU.santaFlyoverMax,
          start: UU.santaFlyoverStart,
          until: uU + UU.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: uU
        }
      }
      frame(UU) {
        const uU = this.wait;
        if (!uU) return;
        const FU = performance.now(),
          tU = FU - uU.lastFrameAt;
        uU.lastFrameAt = FU, FU > uU.until ? this.wait = null : null !== uU.loadedAt ? (uU.settledFrames = tU <= 60 ? uU.settledFrames + 1 : 0, uU.settledFrames >= 6 && FU - uU.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : UU && this.isLoaded(uU, UU) && (uU.loadedAt = FU)
      }
      isLoaded(UU, uU) {
        let {
          min: FU,
          max: tU,
          start: aU
        } = UU;
        if (uU[0] < FU[0] || uU[0] > tU[0] || uU[2] < FU[2] || uU[2] > tU[2]) return !1;
        const gU = VU.e.Eo,
          pU = UU => UU.map((UU => Math.floor(UU / gU))),
          nU = [pU(uU), pU(aU)],
          [NU, dU] = [pU(FU), pU(tU)];
        for (let AU = NU[0]; AU <= dU[0]; AU++)
          for (let UU = NU[1]; UU <= dU[1]; UU++)
            for (let uU = NU[2]; uU <= dU[2]; uU++) {
              if (nU.some((FU => {
                  let [tU, aU, gU] = FU;
                  return (AU - tU) ** 2 + (UU - aU) ** 2 + (uU - gU) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(AU * gU, UU * gU, uU * gU)) return !1
            }
        return !0
      }
    }
    var cF = FU(42266),
      zF = FU(1576);
    class JF {
      constructor(UU) {
        this.api = UU, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.bo()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.bo()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.bo()
      }
      resend() {
        this.sent = null, this.bo()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      bo() {
        var UU, uU, FU;
        const tU = (0, zF.O)().gameRender(),
          aU = null !== (UU = null === (uU = null !== (FU = null === tU || void 0 === tU ? void 0 : tU.backing) && void 0 !== FU ? FU : null === tU || void 0 === tU ? void 0 : tU.canvas) || void 0 === uU ? void 0 : uU.width) && void 0 !== UU ? UU : 0;
        if (aU <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const gU = window.innerWidth / window.innerHeight,
          pU = (0, cF.d)(aU),
          nU = this.sent;
        if (nU && Math.abs(gU / nU.aspect - 1) < .02 && Math.abs(pU / nU.tagScale - 1) < .02) return;
        this.sent = {
          aspect: gU,
          tagScale: pU
        };
        const NU = {
          santaViewAspect: gU,
          santaTagScale: pU
        };
        this.api.sendMessageToServer("secretSantaView", NU)
      }
    }
    var SF = FU(42528);
    const ZF = [20, 9, 20],
      jF = [8, 12],
      QF = .3,
      rF = [.05, .13],
      IF = {
        kind: "smokePuff"
      },
      kF = [245, 250, 255],
      BF = {
        capacity: 900,
        perS: 80
      },
      MF = {
        capacity: 360,
        perS: 34
      };
    class XF {
      constructor(UU) {
        this.api = UU, this.tier = (0, xF.isMobile)() ? MF : BF, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(UU) {
        const uU = performance.now(),
          FU = 0 === this.lastMs ? 0 : Math.min(uU - this.lastMs, 250) / 1e3;
        if (this.lastMs = uU, !this.api.particlesEnabled()) return void this.dispose();
        const tU = Math.hypot(UU[0] - this.last[0], UU[1] - this.last[1], UU[2] - this.last[2]) > 20;
        if (this.last[0] = UU[0], this.last[1] = UU[1], this.last[2] = UU[2], tU && this.dispose(), (tU || uU >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = uU + 250, this.roofed = this.hasRoof(UU)), this.roofed) return void(this.budget = 0);
        const aU = this.at;
        let gU;
        aU[0] = UU[0], aU[1] = UU[1] + 7, aU[2] = UU[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * FU, this.tier.perS / 4), gU = Math.floor(this.budget), this.budget -= gU) : (this.system = this.api.createParticles(this.opts(), {
          pos: aU,
          half: ZF
        }), gU = Math.floor(this.tier.capacity / 2)), gU > 0 && (this.system.moveTo(aU, ZF), this.system.emit(gU))
      }
      dispose() {
        var UU;
        null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
      }
      hasRoof(UU) {
        let [uU, FU, tU] = UU;
        const aU = Math.floor(uU),
          gU = Math.floor(tU);
        let pU = 0;
        for (let nU = Math.floor(FU) + 1; nU <= Math.floor(FU) + 16; nU++)
          if (pU = this.api.isSolidToPlayerBlockId(this.api.getBlockId(aU, nU, gU)) ? pU + 1 : 0, pU >= 4) return !0;
        return !1
      }
      opts() {
        const [UU, uU, FU] = kF;
        return {
          texture: IF,
          capacity: this.tier.capacity,
          minLifeTime: jF[0] / SF.e,
          maxLifeTime: jF[1] / SF.e,
          minEmitPower: 1.1 * SF.e * .8,
          maxEmitPower: 1.1 * SF.e * 1.2,
          minSize: rF[0],
          maxSize: rF[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [QF, -1, QF],
          colorGradients: [{
            timeFraction: 0,
            minColor: [UU, uU, FU, 0]
          }, {
            timeFraction: .12,
            minColor: [UU, uU, FU, .9]
          }, {
            timeFraction: .85,
            minColor: [UU, uU, FU, .9]
          }, {
            timeFraction: 1,
            minColor: [UU, uU, FU, 0]
          }],
          blendMode: FF.g.Standard
        }
      }
    }
    var RF = FU(39912);
    const fF = [{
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
      lF = (0, aU.memo)((function() {
        const {
          t: UU
        } = (0, oU.C)();
        return (0, XU.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [fF.map((uU => {
            let {
              icon: FU,
              title: tU,
              line: aU,
              points: gU
            } = uU;
            return (0, XU.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, XU.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, XU.jsx)(OU.c, {
                  name: FU
                })
              }), (0, XU.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, XU.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: UU(tU)
                }), (0, XU.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: UU(aU, {
                    points: gU
                  })
                })]
              })]
            }, tU)
          })), (0, XU.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, XU.jsx)(OU.c, {
              name: "coins",
              fixedWidth: !0
            }), (0, XU.jsx)("span", {
              children: UU("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      OF = "secretSantaIntroShown";
    class TF {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = UU => {
          this.element = UU, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(UU) {
        this.armedUntil = performance.now() + UU + 3e3
      }
      close() {
        const UU = performance.now();
        this.closable(UU) && this.fadeOut(UU, 1)
      }
      frame(UU) {
        const uU = performance.now(),
          FU = this.snowAlpha(uU);
        if ("off" === this.stage) {
          if (!(FU >= 1 && (!UU || uU < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", uU)
        }
        const tU = Math.min(1, (uU - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (FU >= 1) return void this.draw(tU);
          if (!(uU < this.armedUntil)) return FU > 0 ? void this.draw(tU * FU) : (this.setStage("off", uU), void this.draw(0));
          this.armedUntil = 0, this.startIntro(uU, tU)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(uU)), this.snowCleared ||= FU <= 0, !(uU >= this.introUntil || this.snowCleared && FU > 0)) return void this.draw(tU);
          this.fadeOut(uU, this.drawn)
        }
        const aU = this.outFrom * (1 - (uU - this.stageAt) / 200);
        aU <= 0 && this.setStage("off", uU), this.draw(Math.max(0, aU))
      }
      closable(UU) {
        return "intro" === this.stage && UU - this.stageAt >= 1e3
      }
      setStage(UU, uU) {
        this.stage = UU, this.stageAt = uU, this.drawClosable(!1)
      }
      startIntro(UU, uU) {
        const FU = this.introCount();
        AU.g.setItem(OF, FU + 1), this.introUntil = UU + (FU < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", UU), this.stageAt = UU - 300 * uU
      }
      fadeOut(UU, uU) {
        this.outFrom = Math.max(0, uU), this.setStage("out", UU)
      }
      introCount() {
        var UU;
        return null !== (UU = AU.g.getItem(OF)) && void 0 !== UU ? UU : 0
      }
      snowAlpha(UU) {
        var uU, FU, tU, aU;
        (null === (uU = this.fade) || void 0 === uU || !uU.isConnected) && UU - this.fadeLookedAt >= 250 && (this.fadeLookedAt = UU, this.fade = document.querySelector(`[${RF.e}]`));
        const gU = null === (FU = this.fade) || void 0 === FU ? void 0 : FU.style;
        if (!gU || "none" === gU.display) return 0;
        const pU = null !== (tU = null === (aU = gU.backgroundColor.match(/\d+/g)) || void 0 === aU ? void 0 : aU.slice(0, 3).map(Number)) && void 0 !== tU ? tU : [];
        return 3 === pU.length && pU.every((UU => UU >= 200)) && Number(gU.opacity) || 0
      }
      draw(UU) {
        const uU = Math.round(100 * UU) / 100;
        this.element && uU !== this.drawn && (this.drawn = uU, this.element.style.opacity = String(uU), this.element.style.display = uU > 0 ? "flex" : "none")
      }
      drawClosable(UU) {
        this.element && UU !== this.drawnClosable && (this.drawnClosable = UU, this.element.classList.toggle("Closable", UU))
      }
    }
    const HF = (0, aU.memo)((function(UU) {
        let {
          controller: uU
        } = UU;
        const {
          t: FU
        } = (0, oU.C)(), {
          isTouchScreen: tU
        } = (0, NU.m)(["isTouchScreen"]), gU = (0, dU.z)();
        return (0, aU.useEffect)((() => {
          const UU = () => {
            uU.close()
          };
          return window.addEventListener("pointerdown", UU, !0), () => {
            window.removeEventListener("pointerdown", UU, !0)
          }
        }), [uU]), (0, XU.jsx)("div", {
          ref: uU.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, XU.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, XU.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, XU.jsx)(OU.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), FU("secretSantaHud:titleName")]
            }), (0, XU.jsx)(lF, {}), !gU && (0, XU.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, XU.jsx)(OU.c, {
                name: tU ? "hand-back-point-up" : "computer-mouse"
              }), FU(tU ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      mF = "SecretSantaMode";

    function wF(UU) {
      document.body.classList.toggle("SecretSantaPodium", UU)
    }
    const YF = function(UU, uU, FU, tU) {
      let {
        localPlayerId: pU
      } = tU;
      const nU = new BU((() => {
          var UU;
          null === (UU = WU) || void 0 === UU || UU.wrapStarted()
        })),
        NU = new TF,
        dU = [0, 0, 0];
      let AU = null,
        oU = null,
        WU = null,
        KU = null,
        xU = null,
        LU = null,
        eU = null,
        bU = null;
      const qU = UU => {
          AU && null !== UU && UU !== pU && !bU && (bU = {
            target: UU,
            at: performance.now(),
            first: null
          })
        },
        CU = (UU, uU) => {
          bU = null, nU.pressGift(UU.at, uU)
        },
        vU = (UU, uU, FU) => {
          const tU = [0, 0, 0];
          FU && UU.readDrawnPosition(uU.target, tU) ? uU.first ? CU(uU, function(UU, uU, FU, tU) {
            const aU = FU[0] - UU[0],
              gU = FU[1] - UU[1],
              pU = FU[2] - UU[2],
              nU = Math.hypot(aU, gU, pU);
            return 0 === nU || tU <= 0 ? {
              distance: nU,
              awaySpeed: 0
            } : {
              distance: nU,
              awaySpeed: (aU * (FU[0] - uU[0]) + gU * (FU[1] - uU[1]) + pU * (FU[2] - uU[2])) / nU / tU
            }
          }(FU, uU.first.pos, tU, (performance.now() - uU.first.at) / 1e3)) : uU.first = {
            pos: tU,
            at: performance.now()
          } : CU(uU, null)
        };
      return {
        onCreate: UU => {
          AU = UU, document.body.classList.add(mF), WU = new EF(UU, pU), KU = new XF(UU), xU = new yF(UU), LU = new JF(UU);
          const uU = new Fu(UU, (uU => {
            const FU = {
              santaGiveTarget: uU
            };
            UU.sendMessageToServer("secretSantaGive", FU), qU(uU)
          }));
          eU = uU, oU = (0, gU.O)((0, aU.createElement)(aU.Fragment, null, (0, aU.createElement)(Tu, {
            controller: nU
          }), (0, aU.createElement)(wU, {
            controller: nU,
            aim: uU
          }), (0, aU.createElement)(fU, {
            controller: nU
          }), (0, aU.createElement)(HF, {
            controller: NU
          })))
        },
        onClose: () => {
          var UU, uU, FU, tU, aU;
          document.body.classList.remove(mF), wF(!1), null === (UU = oU) || void 0 === UU || UU(), oU = null, nU.dispose(), null === (uU = WU) || void 0 === uU || uU.dispose(), WU = null, null === (FU = KU) || void 0 === FU || FU.dispose(), KU = null, xU = null, null === (tU = LU) || void 0 === tU || tU.dispose(), LU = null, null === (aU = eU) || void 0 === aU || aU.dispose(), eU = null, AU = null
        },
        onPlayerAltAction: (UU, uU, FU, tU, aU, gU) => {
          qU(gU)
        },
        onPlayerAttackEntity: (UU, uU) => {
          qU(uU)
        },
        onAfterRender: (UU, uU) => {
          var FU, tU, aU, gU, oU;
          const LU = null !== (FU = AU) && void 0 !== FU && FU.readDrawnPosition(pU, dU) ? dU : null;
          bU && AU && vU(AU, bU, LU), null === (tU = eU) || void 0 === tU || tU.frame(uU, LU, nU.getView().naughtyEndsAt > performance.now()), nU.frame(uU.cameraHeading, LU), null === (aU = WU) || void 0 === aU || aU.frame(uU), null === (gU = KU) || void 0 === gU || gU.onAfterRender(uU.cameraPosition), null === (oU = xU) || void 0 === oU || oU.frame(LU), NU.frame(nU.getView().shown)
        },
        onReceivedMessageFromServer: (UU, uU) => {
          var FU;
          if ("secretSantaHint" === UU) nU.receiveHint(uU), null === (FU = WU) || void 0 === FU || FU.receiveHint(uU);
          else if ("secretSantaStatus" === UU) {
            var tU;
            nU.receiveStatus(uU), null === (tU = WU) || void 0 === tU || tU.receiveStatus(uU)
          } else if ("secretSantaWrap" === UU) {
            bU && CU(bU, null);
            const {
              santaWrapMs: UU,
              santaWrapDone: FU
            } = uU;
            nU.receiveWrap(UU, FU)
          } else if ("secretSantaMarket" === UU) {
            var aU;
            null === (aU = WU) || void 0 === aU || aU.reset(), nU.receiveMarket(uU)
          } else if ("secretSantaBells" === UU) {
            var gU;
            const {
              santaBellsLevel: UU
            } = uU;
            nU.receiveBells(UU), null === (gU = WU) || void 0 === gU || gU.setBells(UU)
          } else if ("secretSantaFx" === UU) {
            var pU;
            const UU = uU;
            "toTunnel" === UU.santaFxKind && nU.snowBlink(), null === (pU = WU) || void 0 === pU || pU.receiveFx(UU)
          } else if ("secretSantaTip" === UU) nU.tips.ro(uU.santaTipMoment);
          else if ("secretSantaFlyover" === UU) {
            var dU, oU;
            if (null === (dU = xU) || void 0 === dU || dU.ro(uU), NU.receiveFlyover(uU.santaFlyoverWaitMs), NU.isFirstMatches()) null === (oU = AU) || void 0 === oU || oU.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === UU) {
            const {
              santaPodiumShown: UU
            } = uU;
            var KU;
            if (wF(UU), !UU) null === (KU = LU) || void 0 === KU || KU.resend()
          }
        }
      }
    }
  },
  42528: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      g: () => gU
    });
    const tU = 1 / .6,
      aU = {
        kind: "smokePuff"
      };
    class gU {
      constructor(UU, uU, FU) {
        this.style = UU, this.capacity = uU, this.half = FU, this.particles = null, this.lastFrame = -1
      }
      emit(UU, uU, FU) {
        let gU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return FU !== this.lastFrame && (this.lastFrame = FU, this.particles || (this.particles = UU.createParticles(function(UU, uU) {
          const [
            [FU, gU, pU],
            [nU, NU, dU]
          ] = UU.colours;
          return {
            texture: UU.soft ? aU : "square_particle",
            capacity: uU,
            minLifeTime: UU.life[0] / tU,
            maxLifeTime: UU.life[1] / tU,
            minEmitPower: UU.power[0] * tU,
            maxEmitPower: UU.power[1] * tU,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            emitRate: 0,
            gravity: [0, UU.lift * tU * tU, 0],
            dir1: [-UU.spread, 1, -UU.spread],
            dir2: [UU.spread, 1, UU.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [FU, gU, pU, UU.alpha],
              maxColor: [nU, NU, dU, UU.alpha]
            }, {
              timeFraction: 1,
              minColor: [FU, gU, pU, 0],
              maxColor: [nU, NU, dU, 0]
            }],
            blendMode: UU.blendMode
          }
        }(this.style, this.capacity), {
          pos: uU,
          half: this.half
        })), this.particles.moveTo(uU, this.half), this.particles.emit(gU), !0)
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
      }
    }
  },
  42266: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    const tU = 1400,
      aU = .45;

    function gU(UU) {
      return UU < tU ? Math.pow(tU / UU, aU) : 1
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);