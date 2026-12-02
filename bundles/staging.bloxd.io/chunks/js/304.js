export const id = 304;
export const ids = [304];
export const modules = {
  42715: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => Ly
    });
    var qU = yU(224);
    const RU = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var DU = yU(68),
      VU = yU(3796),
      kU = yU(1350),
      MU = yU.n(kU),
      ZU = yU(21),
      nU = yU(1744),
      TU = yU(38),
      hU = yU(1440),
      PU = yU(39430),
      pU = yU(1793),
      mU = yU(28);
    var CU = yU(41471),
      wU = yU(41463);
    const KU = 2 * Math.PI * 17;

    function FU(UU, oU, yU) {
      const {
        santaMarketMinX: qU,
        santaMarketMinZ: RU,
        santaMarketSize: DU
      } = UU;
      return (0, wU.e)(oU, yU, {
        mapMinX: qU,
        mapMaxX: qU + DU,
        mapMinZ: RU,
        mapMaxZ: RU + DU
      })
    }

    function eU(UU, oU, yU) {
      return function(UU, oU, yU, qU, RU) {
        const DU = yU / 3,
          VU = UU => Math.min(2, Math.max(0, Math.floor(UU / DU)));
        return 3 * VU(RU - oU) + 2 - VU(qU - UU)
      }(UU.santaMarketMinX, UU.santaMarketMinZ, UU.santaMarketSize, oU, yU)
    }
    const lU = "secretSantaDistrictEntered",
      sU = "data-here";
    class rU {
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
      update(UU, oU, yU, qU, RU) {
        const DU = performance.now(),
          VU = 100 / UU.santaMarketSize,
          kU = 4 + .008 * Math.min(1e3, DU - this.lastAt),
          MU = Math.hypot(oU - this.lastLeft, yU - this.lastTop) > kU * VU;
        this.lastLeft = oU, this.lastTop = yU, this.lastAt = DU;
        const ZU = MU ? -1 : this.here,
          nU = function(UU, oU, yU, qU, RU) {
            if (UU >= 0) {
              const oU = 100 / 3,
                DU = UU % 3 * oU,
                VU = Math.floor(UU / 3) * oU;
              if (yU >= DU - RU && yU <= DU + oU + RU && qU >= VU - RU && qU <= VU + oU + RU) return UU
            }
            return oU
          }(ZU, qU, oU, yU, 1.5 * VU);
        if (nU !== this.here) {
          var TU, hU;
          this.here = nU;
          const oU = UU.santaMarketDistricts[nU];
          ZU >= 0 && DU - (null !== (TU = this.bannerAt[nU]) && void 0 !== TU ? TU : -1 / 0) >= 8e3 ? (this.bannerAt[nU] = DU, this.bannerSeq++, this.setBanner({
            key: oU,
            seq: this.bannerSeq,
            at: DU
          })) : (null === (hU = this.getBanner()) || void 0 === hU ? void 0 : hU.key) !== oU && this.setBanner(null)
        }
        var PU, pU;
        this.here !== this.drawnHere && (null === (PU = this.drawnCell) || void 0 === PU || PU.removeAttribute(sU), this.drawnCell = RU.querySelector(`[data-district="${this.here}"]`), null === (pU = this.drawnCell) || void 0 === pU || pU.setAttribute(sU, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(UU) {
        null === UU && null === this.banner || (this.banner = UU, mU.m.MT(lU, UU))
      }
    }
    const aU = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret"
      },
      OU = ["blend", "clues", "bells", "tree", "coal"],
      JU = "secretSantaGiftedTipNext";
    const GU = "secretSantaTipChanged";
    class YU {
      constructor() {
        this.shown = null, this.count = 0, this.gq = null, this.hideTimer = null
      }
      HT(UU) {
        this.clearTimers(), this.gq = setTimeout((() => {
          var oU;
          this.gq = null;
          const {
            tip: yU,
            next: qU
          } = function(UU, oU) {
            if ("caught" === UU || "coaled" === UU) return {
              tip: UU,
              next: oU
            };
            const yU = oU % OU.length;
            return {
              tip: OU[yU],
              next: yU + 1
            }
          }(UU, null !== (oU = TU.k.getItem(JU)) && void 0 !== oU ? oU : 0);
          "gifted" === UU && TU.k.setItem(JU, qU), this.set({
            tip: yU,
            id: ++this.count
          }), this.hideTimer = setTimeout((() => {
            this.hideTimer = null, this.set(null)
          }), 6e3)
        }), 700)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      getShown() {
        return this.shown
      }
      set(UU) {
        UU !== this.shown && (this.shown = UU, mU.m.MT(GU, UU))
      }
      clearTimers() {
        this.gq && (clearTimeout(this.gq), this.gq = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class QU {
      constructor(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = UU, this.minSpanMs = oU, this.element = null, this.animation = null
      }
      bind(UU, oU, yU) {
        this.element = UU, this.run(oU, yU)
      }
      run(UU) {
        var oU;
        let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (oU = this.animation) || void 0 === oU || oU.cancel(), this.animation = null, !this.element || null === UU) return;
        const qU = Math.max(1, yU, this.minSpanMs),
          RU = qU - yU,
          DU = UU => Math.max(0, Math.min(1, UU / qU));
        this.animation = this.element.animate([this.at(DU(Math.max(0, UU) + RU)), this.at(DU(RU))], {
          duration: Math.max(1, UU),
          fill: "forwards"
        })
      }
    }

    function AU() {
      return new QU((UU => ({
        opacity: .5 + .5 * UU
      })), 5e3)
    }
    class HU {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(UU, oU, yU) {
        var qU, RU;
        this.forgetOldRoundTrips(UU);
        const DU = UU - this.lastPressAt;
        if (this.lastPressAt = UU, DU < this.quietMs() || this.awaitingTimedOut(UU) || "idle" !== this.state || yU || UU < this.cooldownUntil || null === oU) return 0;
        const VU = Math.max(0, oU.awaySpeed) * ((null !== (qU = this.averageRoundTrip) && void 0 !== qU ? qU : 300) / 1e3);
        return oU.distance + VU > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = UU, this.ownRing = !0, this.faded = !1, 500 + (null !== (RU = this.averageRoundTrip) && void 0 !== RU ? RU : 0))
      }
      turnedAway(UU, oU, yU) {
        if (!this.mayTurnAway(UU)) return !1;
        const qU = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(oU <= 40 + (qU >= yU ? 180 : 180 * Math.asin(qU / yU) / Math.PI) && yU <= 5 + Math.max(.5, qU)) && (this.faded = !0, !0)
      }
      mayTurnAway(UU) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && UU - this.predictedAt <= 350
      }
      HT(UU, oU, yU) {
        const qU = oU > 0 || !yU,
          RU = "predicted" === this.state;
        return yU && (this.cooldownUntil = UU + 1e3), qU && RU ? this.learnRoundTrip(UU, UU - this.predictedAt) : qU && this.awaitingTimedOut(UU) && (this.timedOutPressAt = null), oU > 0 ? (this.state = "confirmed", RU ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: oU
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !yU ? null : {
          kind: "end",
          done: yU
        })
      }
      expired(UU) {
        var oU;
        return !("predicted" !== this.state || UU - this.predictedAt < 1200 + (null !== (oU = this.averageRoundTrip) && void 0 !== oU ? oU : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(UU, UU - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var UU;
        const oU = this.recentRoundTrips.reduce(((UU, oU) => {
          let {
            ms: yU
          } = oU;
          return Math.max(UU, yU)
        }), null !== (UU = this.averageRoundTrip) && void 0 !== UU ? UU : 0);
        return Math.max(300, oU > 0 ? 1.5 * oU + 300 : 1e3)
      }
      awaitingTimedOut(UU) {
        return null !== this.timedOutPressAt && UU - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(UU) {
        for (; this.recentRoundTrips.length > 0 && UU - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(UU, oU) {
        const yU = Math.min(2e3, Math.max(0, oU));
        this.averageRoundTrip = null === this.averageRoundTrip ? yU : this.averageRoundTrip + .3 * (yU - this.averageRoundTrip), this.recentRoundTrips.push({
          at: UU,
          ms: yU
        })
      }
    }
    const bU = "secretSantaHudChanged",
      xU = "SecretSantaHudShown",
      NU = "SecretSantaMatchOrFinish",
      zU = "SecretSantaNaughtyLock",
      vU = ["Wrapping", "Naughty", "Cancelled"],
      tU = {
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
    class gU {
      constructor(UU) {
        this.onWrapStart = UU, this.view = tU, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new QU((UU => ({
          strokeDashoffset: 1 - UU
        }))), this.targetGlow = AU(), this.circleFade = AU(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new HU, this.district = new rU, this.tips = new YU, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = UU => {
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
          var oU;
          this.stopRing(), this.ring = UU, this.ringFill = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SecretSantaRingFill")) && void 0 !== oU ? oU : null;
          const yU = this.view.naughtyEndsAt - performance.now();
          UU && yU > 0 && this.runRing("Naughty", yU)
        }, this.bindFlash = UU => {
          var oU;
          null === (oU = this.flashAnimation) || void 0 === oU || oU.cancel(), this.flashAnimation = null, this.flash = UU
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(UU) {
        this.district.reset(), this.tips.clear(), this.MT({
          ...this.view,
          market: UU,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(UU) {
        UU !== this.view.bells && this.MT({
          ...this.view,
          bells: UU
        })
      }
      receiveHint(UU) {
        const oU = this.view.hint,
          yU = LU(this.view.nextHintAt, performance.now() + UU.santaHintNextInMs, 1e3),
          qU = yU > this.view.nextHintAt,
          RU = !oU || oU.santaHintContract !== UU.santaHintContract || oU.santaHintDistrict !== UU.santaHintDistrict || oU.santaHintCircleX !== UU.santaHintCircleX || oU.santaHintCircleZ !== UU.santaHintCircleZ,
          DU = "hunting" === UU.santaHintState && (qU || RU) ? this.view.pulse + 1 : this.view.pulse;
        DU !== this.view.pulse && (this.targetFreshAt = performance.now()), this.MT({
          ...this.view,
          hint: UU,
          nextHintAt: yU,
          pulse: DU
        }), this.restartCountdown()
      }
      receiveStatus(UU) {
        var oU, yU;
        const qU = performance.now(),
          RU = LU(this.view.endsAt, qU + UU.santaStatusMsLeft),
          DU = UU.santaStatusNaughtyMs > 0 ? LU(this.view.naughtyEndsAt, qU + UU.santaStatusNaughtyMs) : 0,
          VU = 0 !== DU && 0 === this.view.naughtyEndsAt,
          kU = null !== (oU = UU.santaStatusTreeLitInMs) && void 0 !== oU ? oU : null,
          MU = null === kU ? 0 : LU(this.view.treeLitAt, qU + kU),
          ZU = !0 === UU.santaStatusRush,
          nU = ZU && 0 === this.view.rushBannerAt ? qU : this.view.rushBannerAt;
        this.MT({
          ...this.view,
          status: UU,
          endsAt: RU,
          naughtyEndsAt: DU,
          treeLitAt: MU,
          rush: ZU,
          rushBannerAt: nU,
          shown: UU.santaStatusMsLeft > 0
        }), this.scheduleEnd(RU - qU), VU ? this.runRing("Naughty", UU.santaStatusNaughtyMs) : 0 === DU && null !== (yU = this.ring) && void 0 !== yU && yU.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(UU, oU) {
        if (!this.view.shown) return !1;
        const yU = this.wrap.press(UU, oU, this.view.naughtyEndsAt > UU);
        return yU > 0 && this.startWrapRing(Math.max(1, yU - (performance.now() - UU))), yU > 0
      }
      aimAtWrap(UU, oU) {
        const yU = performance.now();
        return this.wrap.turnedAway(yU, UU, oU) && this.endWrapRing(!1), this.wrap.mayTurnAway(yU)
      }
      receiveWrap(UU, oU) {
        const yU = this.wrap.HT(performance.now(), UU, oU);
        "start" === (null === yU || void 0 === yU ? void 0 : yU.kind) ? this.startWrapRing(yU.ms): "end" === (null === yU || void 0 === yU ? void 0 : yU.kind) && (yU.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(yU.done))
      }
      snowBlink() {
        var UU, oU, yU;
        null === (UU = this.flashAnimation) || void 0 === UU || UU.cancel();
        this.flashAnimation = null !== (oU = null === (yU = this.flash) || void 0 === yU ? void 0 : yU.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== oU ? oU : null
      }
      frame(UU, oU) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: yU,
          hint: qU
        } = this.view;
        if (!this.view.shown || !yU || !oU || !this.arrow || !this.map) return;
        const [RU, DU] = FU(yU, oU[0], oU[2]), VU = Math.min(100, Math.max(0, RU)), kU = Math.min(100, Math.max(0, DU)), MU = Math.min(95, Math.max(5, VU)), ZU = Math.min(95, Math.max(5, kU)), nU = Math.round(180 * function(UU) {
          return UU - CU.f
        }(UU) / Math.PI), TU = `${MU.toFixed(1)}% ${ZU.toFixed(1)}% ${nU}`;
        TU !== this.drawnArrow && (this.drawnArrow = TU, this.arrow.style.left = `${MU.toFixed(1)}%`, this.arrow.style.top = `${ZU.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${nU}deg)`), this.district.update(yU, VU, kU, eU(yU, oU[0], oU[2]), this.map);
        const hU = "hunting" === (null === qU || void 0 === qU ? void 0 : qU.santaHintState) ? qU : null,
          PU = null !== hU && function(UU, oU) {
            let [yU, , qU] = oU;
            const {
              santaHintCircleX: RU,
              santaHintCircleZ: DU,
              santaHintCircleR: VU
            } = UU;
            return null !== RU && null !== DU && VU > 0 && Math.hypot(yU - RU, qU - DU) <= VU
          }(hU, oU);
        PU !== this.drawnInCircle && (this.drawnInCircle = PU, this.map.toggleAttribute("data-in-circle", PU))
      }
      dispose() {
        var UU;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(NU), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (UU = this.flashAnimation) || void 0 === UU || UU.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(xU, zU), this.view = tU
      }
      MT(UU) {
        this.view = UU, document.body.classList.toggle(xU, UU.shown), document.body.classList.toggle(zU, UU.shown && 0 !== UU.naughtyEndsAt), UU.shown && (this.clearFinishEnd(), document.body.classList.add(NU)), mU.m.MT(bU, UU, !0)
      }
      scheduleEnd(UU) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.MT({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(NU)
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
      runRing(UU, oU) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(UU);
        const [yU, qU] = "Wrapping" === UU ? [KU, 0] : [0, KU], RU = [{
          strokeDashoffset: yU
        }, {
          strokeDashoffset: qU
        }], DU = this.ringFill.animate(RU, {
          duration: oU,
          fill: "forwards"
        });
        this.ringAnimation = DU, "Naughty" === UU && (DU.onfinish = () => {
          this.ringAnimation === DU && this.stopRing()
        })
      }
      startWrapRing(UU) {
        this.runRing("Wrapping", UU), this.onWrapStart()
      }
      endWrapRing(UU) {
        const oU = this.ring;
        if (null === oU || void 0 === oU || !oU.classList.contains("Wrapping")) return;
        var yU, qU;
        UU ? null === (yU = this.ringAnimation) || void 0 === yU || yU.finish() : null === (qU = this.ringAnimation) || void 0 === qU || qU.pause();
        oU.classList.toggle("Cancelled", !UU);
        const RU = oU.animate([{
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
        this.ringEndAnimation = RU, RU.onfinish = () => {
          this.ringEndAnimation === RU && this.stopRing()
        }
      }
      stopRing() {
        var UU, oU, yU;
        null === (UU = this.ringAnimation) || void 0 === UU || UU.cancel(), null === (oU = this.ringEndAnimation) || void 0 === oU || oU.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (yU = this.ring) || void 0 === yU || yU.classList.remove(...vU)
      }
    }

    function LU(UU, oU) {
      return 0 === UU || oU - UU > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? oU : Math.min(UU, oU)
    }
    var IU = yU(1548);
    const BU = "secretSantaControlsShown",
      jU = (0, DU.memo)((function(UU) {
        let {
          controller: oU
        } = UU;
        const {
          isTouchScreen: yU
        } = (0, ZU.q)(["isTouchScreen"]), qU = (0, nU.y)(), {
          t: RU
        } = (0, hU.J)(), VU = (0, pU.l)(bU, oU.getView()).shown, kU = (0, PU.m)(), [mU] = (0, DU.useState)((() => {
          var UU;
          return null !== (UU = TU.k.getItem(BU)) && void 0 !== UU ? UU : 0
        })), [CU, wU] = (0, DU.useState)(mU >= 2), [KU, FU] = (0, DU.useState)(!1), eU = (0, DU.useRef)(!1), lU = !CU && KU && VU && (!yU || qU);
        return (0, DU.useEffect)((() => {
          if (!VU || KU || CU) return;
          const UU = setTimeout((() => {
            FU(!0)
          }), 16500);
          return () => {
            clearTimeout(UU)
          }
        }), [VU, KU, CU]), (0, DU.useEffect)((() => {
          !lU || kU || eU.current || (eU.current = !0, TU.k.setItem(BU, mU + 1))
        }), [lU, kU, mU]), (0, PU.n)(lU ? "secretSanta" : null, kU, (() => {
          wU(!0)
        })), lU ? (0, IU.jsxs)("div", {
          className: MU()("ControlsTutorialDiv", {
            Covered: kU
          }),
          children: [(0, IU.jsx)(PU.k, {}), (0, IU.jsx)(PU.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, IU.jsx)(PU.c, {
            header: RU("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), qU && (0, IU.jsx)(PU.c, {
            header: RU("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var SU = yU(39550),
      dU = yU(5261),
      uU = yU(36608),
      XU = yU(1361),
      EU = yU(1721),
      WU = yU(39579);
    const cU = (0, DU.memo)((function(UU) {
      let {
        controller: oU,
        naughtyEndsAt: yU
      } = UU;
      return (0, IU.jsxs)("div", {
        ref: oU.bindRing,
        className: "SecretSantaRing",
        children: [(0, IU.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, IU.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, IU.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: KU,
              strokeDashoffset: KU
            }
          })]
        }), yU > 0 && (0, IU.jsx)(iU, {
          endsAt: yU
        })]
      })
    }));

    function iU(UU) {
      let {
        endsAt: oU
      } = UU;
      const {
        t: yU
      } = (0, hU.J)(), qU = (0, WU.m)(oU);
      return qU <= 0 ? null : (0, IU.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, IU.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, IU.jsx)(EU.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", yU("secretSantaHud:naughty")]
        }), (0, IU.jsx)("span", {
          children: yU("secretSantaHud:naughtyWait", {
            seconds: qU
          })
        })]
      })
    }
    const fU = "user-magnifying-glass",
      Uo = "tree-christmas",
      oo = {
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

    function yo(UU) {
      return UU && oo[UU] || "snowflake"
    }
    const qo = "SecretSantaDistrictBanner",
      Ro = {
        animationDuration: "2200ms"
      },
      Do = (0, DU.memo)((function(UU) {
        let {
          controller: oU
        } = UU;
        const {
          t: yU
        } = (0, hU.J)(), qU = (0, pU.l)(lU, oU.district.getBanner());
        return qU ? (0, IU.jsxs)("div", {
          className: MU()(qo, `District-${qU.key}`),
          style: Ro,
          children: [(0, IU.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, IU.jsx)(EU.c, {
              name: yo(qU.key)
            })
          }), yU(`secretSantaHud:district_${qU.key}`)]
        }, qU.seq) : null
      }));
    var Vo = yU(2385),
      ko = yU(1517);
    const Mo = "\x01",
      Zo = "\x02";

    function no(UU) {
      let {
        scarf: oU,
        className: yU
      } = UU;
      const {
        t: qU
      } = (0, hU.J)();
      return (0, IU.jsxs)("span", {
        className: MU()("SecretSantaScarf", `Scarf-${oU}`, yU),
        children: [(0, IU.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), qU(`secretSantaHud:scarfName_${oU}`)]
      })
    }
    const To = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function ho(UU) {
      let {
        hat: oU,
        className: yU
      } = UU;
      const {
        t: qU
      } = (0, hU.J)();
      return (0, IU.jsxs)("span", {
        className: MU()("SecretSantaHat", `Hat-${oU}`, yU),
        children: [(0, IU.jsx)(EU.c, {
          name: To[oU]
        }), " ", qU(`secretSantaHud:hatName_${oU}`)]
      })
    }

    function Po(UU) {
      let {
        scarf: oU,
        hat: yU
      } = UU;
      const {
        t: qU
      } = (0, hU.J)();
      return (0, IU.jsx)(IU.Fragment, {
        children: po(qU("secretSantaHud:lookName", {
          scarf: Mo,
          hat: Zo
        }), (0, IU.jsx)(no, {
          scarf: oU
        }), (0, IU.jsx)(ho, {
          hat: yU
        }))
      })
    }

    function po(UU) {
      for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
      const RU = [];
      return UU.split(Mo).forEach(((UU, oU) => {
        oU > 0 && RU.push(yU[0]), UU.split(Zo).forEach(((UU, oU) => {
          oU > 0 && RU.push(yU[1]), RU.push(UU)
        }))
      })), RU.map(((UU, oU) => (0, IU.jsx)(DU.Fragment, {
        children: UU
      }, oU)))
    }
    const mo = {
        circle: {
          icon: fU,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: Uo,
          text: "secretSantaHud:targetLit"
        }
      },
      Co = (0, DU.memo)((function(UU) {
        var oU, yU, qU;
        let {
          controller: RU,
          market: VU,
          hint: kU,
          nextHintAt: ZU,
          pulse: nU,
          rush: TU
        } = UU;
        const {
          t: PU
        } = (0, hU.J)(), pU = (0, Vo.i)("hiddenPlayerNames"), mU = null !== (oU = null === kU || void 0 === kU ? void 0 : kU.santaHintState) && void 0 !== oU ? oU : "none", CU = null !== (yU = null === kU || void 0 === kU ? void 0 : kU.santaHintTargetName) && void 0 !== yU ? yU : null, wU = null !== CU && (0, IU.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, ko.h)(CU, pU)
        }), KU = "hunting" === mU && null !== kU, FU = KU && !0 === kU.santaHintTreeLit, eU = function(UU, oU) {
          const [yU, qU] = (0, DU.useState)(null);
          oU && (null === yU || void 0 === yU ? void 0 : yU.contract) !== UU && qU({
            contract: UU,
            until: performance.now() + 1e4
          });
          const RU = (null === yU || void 0 === yU ? void 0 : yU.contract) === UU ? yU.until : 0,
            VU = (0, WU.m)(RU);
          0 !== RU && 0 === VU && qU({
            contract: UU,
            until: 0
          });
          return oU && VU > 0
        }(null !== (qU = null === kU || void 0 === kU ? void 0 : kU.santaHintContract) && void 0 !== qU ? qU : 0, KU && kU.santaHintCircleR > 0 && !FU && !TU);
        let lU, sU = `${mU}-${null!==CU&&void 0!==CU?CU:""}`;
        if (kU && "none" !== mU && wU)
          if ("lost" === mU) lU = (0, IU.jsxs)(IU.Fragment, {
            children: [(0, IU.jsx)(EU.c, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", po(PU("secretSantaHud:lostLine", {
              name: Mo
            }), wU)]
          });
          else if (null !== kU.santaHintScarf) {
          var rU, aU;
          sU += `-scarf-${kU.santaHintScarf}-${null!==(rU=kU.santaHintHat)&&void 0!==rU?rU:""}`, lU = po(PU("secretSantaHud:lookingFor", {
            name: Mo,
            clue: Zo
          }), wU, (0, IU.jsx)(Ko, {
            scarf: kU.santaHintScarf,
            hat: null !== (aU = kU.santaHintHat) && void 0 !== aU ? aU : null
          }))
        } else {
          const UU = null === VU || void 0 === VU ? void 0 : VU.santaMarketDistricts[kU.santaHintDistrict];
          sU += `-district-${null!==UU&&void 0!==UU?UU:"?"}`, lU = po(PU("secretSantaHud:findIn", {
            name: Mo,
            district: Zo
          }), wU, (0, IU.jsxs)("span", {
            className: MU()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== UU && `District-${UU}`),
            children: [(0, IU.jsx)(EU.c, {
              name: yo(UU)
            }), " ", void 0 !== UU ? PU(`secretSantaHud:district_${UU}`) : "?"]
          }))
        } else lU = PU("secretSantaHud:finding");
        const [OU, JU] = (0, DU.useState)({
          key: sU,
          pulse: nU
        });
        OU.key !== sU && JU({
          key: sU,
          pulse: nU
        });
        const GU = OU.key === sU && nU !== OU.pulse;
        return (0, IU.jsxs)("div", {
          className: MU()("SecretSantaTarget", `State-${mU}`),
          children: [lU, "hunting" === mU && (0, IU.jsxs)(IU.Fragment, {
            children: [(0, IU.jsx)(wo, {
              controller: RU,
              nextHintAt: ZU,
              note: FU ? "lit" : eU ? "circle" : null
            }), GU && (0, IU.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, nU)]
          })]
        }, sU)
      }));

    function wo(UU) {
      let {
        controller: oU,
        nextHintAt: yU,
        note: qU
      } = UU;
      const {
        t: RU
      } = (0, hU.J)(), VU = (0, WU.m)(yU), [kU, MU] = (0, DU.useState)(null), [ZU, nU] = (0, DU.useState)(null);
      (0, DU.useLayoutEffect)((() => {
        if (!kU) return;
        const UU = () => {
          const UU = kU.offsetWidth,
            oU = kU.offsetHeight;
          nU((yU => yU && yU.width === UU && yU.height === oU ? yU : {
            width: UU,
            height: oU
          }))
        };
        UU();
        const oU = new ResizeObserver(UU);
        return oU.observe(kU), () => {
          oU.disconnect()
        }
      }), [kU]);
      return (0, IU.jsxs)(IU.Fragment, {
        children: [(0, IU.jsx)("div", {
          ref: MU,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: ZU && ZU.width > 8 && ZU.height > 8 && (0, IU.jsx)("svg", {
            viewBox: `0 0 ${ZU.width} ${ZU.height}`,
            children: (0, IU.jsx)("path", {
              ref: oU.bindCountdown,
              d: `M${ZU.width/2} 2H${ZU.width-2}V${ZU.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === qU ? (0, IU.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, IU.jsx)(EU.c, {
            name: "arrows-rotate"
          }), " ", RU("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, VU)
          })]
        }) : (0, IU.jsx)(Fo, {
          kind: qU
        }, qU)]
      })
    }

    function Ko(UU) {
      let {
        scarf: oU,
        hat: yU
      } = UU;
      return (0, IU.jsxs)(IU.Fragment, {
        children: [(0, IU.jsx)(no, {
          scarf: oU,
          className: "SecretSantaClueChip"
        }), null !== yU && (0, IU.jsxs)(IU.Fragment, {
          children: [(0, IU.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, IU.jsx)(ho, {
            hat: yU,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Fo(UU) {
      let {
        kind: oU
      } = UU;
      const {
        t: yU
      } = (0, hU.J)(), {
        icon: qU,
        text: RU
      } = mo[oU];
      return (0, IU.jsxs)("div", {
        className: MU()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${oU}`),
        children: [(0, IU.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, IU.jsx)(EU.c, {
            name: qU
          })
        }), " ", yU(RU)]
      })
    }
    const eo = "SecretSantaTip",
      so = (0, DU.memo)((function(UU) {
        let {
          controller: oU
        } = UU;
        const {
          t: yU
        } = (0, hU.J)(), qU = (0, pU.l)(GU, oU.tips.getShown());
        return qU ? (0, IU.jsxs)("div", {
          className: eo,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, IU.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, IU.jsx)(EU.c, {
              name: aU[qU.tip]
            })
          }), (0, IU.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, IU.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, IU.jsx)(EU.c, {
                name: "lightbulb"
              }), " ", yU("secretSantaHud:tipTitle")]
            }), (0, IU.jsx)("span", {
              className: "SecretSantaTipLine",
              children: yU(`secretSantaHud:tip_${qU.tip}`)
            })]
          })]
        }, qU.id) : null
      })),
      ro = "SecretSantaRushBanner",
      ao = {
        animationDuration: "4500ms"
      },
      Oo = (0, DU.memo)((function(UU) {
        let {
          shownAt: oU
        } = UU;
        const {
          t: yU
        } = (0, hU.J)(), qU = (0, WU.m)(0 === oU ? 0 : oU + 4500);
        return 0 === oU || 0 === qU ? null : (0, IU.jsxs)("div", {
          className: ro,
          style: ao,
          children: [(0, IU.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, IU.jsx)(EU.c, {
              name: "bells"
            })
          }), (0, IU.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, IU.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: yU("secretSantaHud:rushTitle")
            }), (0, IU.jsx)("span", {
              className: "SecretSantaRushLine",
              children: yU("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Jo(UU) {
      let {
        litAt: oU,
        hunters: yU
      } = UU;
      const {
        t: qU
      } = (0, hU.J)(), RU = (0, WU.m)(oU);
      return (0, IU.jsxs)("span", {
        className: MU()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: RU <= 0
        }),
        children: [(0, IU.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, IU.jsx)(EU.c, {
            name: Uo
          })
        }), " ", RU > 0 ? qU("secretSantaHud:treeLightsOn", {
          seconds: RU
        }) : qU(yU > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Go(UU) {
      let {
        on: oU
      } = UU;
      return (0, IU.jsx)("span", {
        className: MU()("SecretSantaTreeLightString", {
          On: oU
        }),
        "aria-hidden": "true"
      })
    }
    const Yo = (0, DU.memo)((function(UU) {
      var oU, yU;
      let {
        controller: qU,
        market: DU,
        hint: VU,
        pulse: kU,
        treeLightsOn: ZU
      } = UU;
      const {
        t: nU
      } = (0, hU.J)(), TU = null !== (oU = null === VU || void 0 === VU ? void 0 : VU.santaHintState) && void 0 !== oU ? oU : "none", PU = "hunting" === TU && VU ? VU.santaHintDistrict : -1, pU = null !== (yU = null === DU || void 0 === DU ? void 0 : DU.santaMarketDistricts) && void 0 !== yU ? yU : RU, mU = "hunting" === TU && DU && VU ? function(UU, oU) {
        const {
          santaHintCircleX: yU,
          santaHintCircleZ: qU,
          santaHintCircleR: RU,
          santaHintContract: DU
        } = oU;
        if (null === yU || null === qU || RU <= 0) return null;
        const [VU, kU] = FU(UU, yU, qU), MU = 200 * RU / UU.santaMarketSize, ZU = Qo(VU), nU = Math.sqrt(Math.max(0, (MU / 2) ** 2 - (ZU - VU) ** 2)), TU = Qo(kU - nU >= 9 ? kU - nU : kU + nU);
        return {
          left: VU,
          top: kU,
          size: MU,
          contract: DU,
          badgeLeft: ZU,
          badgeTop: TU
        }
      }(DU, VU) : null;
      return (0, IU.jsxs)("div", {
        ref: qU.bindMap,
        className: MU()("SecretSantaMinimap", `State-${TU}`, {
          WithCircle: null !== mU
        }),
        children: [(0, IU.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, IU.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: pU.map(((UU, oU) => (0, IU.jsxs)("div", {
            className: MU()("SecretSantaDistrict", `District-${UU}`, {
              Target: oU === PU
            }),
            "data-district": oU,
            children: [(0, IU.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, IU.jsx)(EU.c, {
                name: yo(UU)
              })
            }), (0, IU.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: nU(`secretSantaHud:district_${UU}`)
            }), "greatTree" === UU && (0, IU.jsx)(Go, {
              on: ZU
            })]
          }, UU)))
        }), PU >= 0 && (0, IU.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: PU % 3 * (100 / 3) + "%",
            top: Math.floor(PU / 3) * (100 / 3) + "%"
          },
          children: [(0, IU.jsx)("div", {
            ref: qU.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, IU.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, kU)]
        }), mU && (0, IU.jsxs)("div", {
          ref: qU.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, IU.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${mU.left}%`,
              top: `${mU.top}%`,
              width: `${mU.size}%`,
              height: `${mU.size}%`
            }
          }, mU.contract), (0, IU.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${mU.badgeLeft}%`,
              top: `${mU.badgeTop}%`
            },
            children: (0, IU.jsx)(EU.c, {
              name: fU
            })
          }, `badge-${mU.contract}`)]
        }), (0, IU.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, IU.jsx)("div", {
            ref: qU.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, IU.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, IU.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, IU.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, IU.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === TU && (0, IU.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, IU.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, IU.jsx)(EU.c, {
              name: "snowflake"
            })
          }), (0, IU.jsx)("span", {
            className: "SmallTextBold",
            children: nU("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Qo(UU) {
      return Math.min(91, Math.max(9, UU))
    }

    function Ao(UU) {
      let {
        bells: oU
      } = UU;
      return (0, IU.jsx)("div", {
        className: MU()("SecretSantaFrost", `Bells-${oU}`),
        "aria-hidden": "true",
        children: (0, IU.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Ho(UU) {
      let {
        bells: oU
      } = UU;
      const {
        t: yU
      } = (0, hU.J)();
      return (0, IU.jsxs)("span", {
        className: MU()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${oU}`),
        children: [(0, IU.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, IU.jsx)(EU.c, {
            name: "bell"
          })
        }), " ", yU(2 === oU ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const bo = [qo, ro, eo];

    function xo(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, pU.l)(bU, oU.getView());
      return (0, IU.jsxs)(IU.Fragment, {
        children: [yU.shown && (0, IU.jsx)(Ao, {
          bells: yU.bells
        }), (0, IU.jsx)("div", {
          ref: oU.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, IU.jsx)(cU, {
          controller: oU,
          naughtyEndsAt: yU.naughtyEndsAt
        }), yU.shown && (0, IU.jsxs)(IU.Fragment, {
          children: [(0, IU.jsx)(Lo, {
            controller: oU,
            status: yU.status,
            endsAt: yU.endsAt,
            bells: yU.bells,
            treeLitAt: yU.treeLitAt,
            rush: yU.rush,
            rushBannerAt: yU.rushBannerAt
          }), (0, IU.jsx)(No, {
            controller: oU,
            market: yU.market,
            hint: yU.hint,
            pulse: yU.pulse,
            treeLightsOn: 0 !== yU.treeLitAt
          }), (0, IU.jsx)(SU.d, {
            children: (0, IU.jsx)(Co, {
              controller: oU,
              market: yU.market,
              hint: yU.hint,
              nextHintAt: yU.nextHintAt,
              pulse: yU.pulse,
              rush: yU.rush
            })
          })]
        })]
      })
    }

    function No(UU) {
      let {
        controller: oU,
        market: yU,
        hint: qU,
        pulse: RU,
        treeLightsOn: VU
      } = UU;
      const [kU, MU] = (0, DU.useState)(null);
      return (0, dU.q)(kU, zo), (0, IU.jsx)("div", {
        ref: MU,
        className: "SecretSantaMapPanel",
        children: (0, IU.jsx)(Yo, {
          controller: oU,
          market: yU,
          hint: qU,
          pulse: RU,
          treeLightsOn: VU
        })
      })
    }

    function zo(UU) {
      const oU = () => {
        const oU = UU.getBoundingClientRect();
        let yU = 0;
        for (const UU of go()) UU.left < oU.right && UU.right > oU.left && (yU = Math.max(yU, UU.bottom));
        const qU = (0, dU.i)(oU.left, oU.right, yU);
        vo(UU, "--ss-map-top", yU + 6), vo(UU, "--ss-map-bottom", null === qU ? null : (0, dU.e)(UU) - qU + 6)
      };
      oU();
      const yU = to(oU);
      return {
        layout: oU,
        clear: () => {
          yU(), UU.style.removeProperty("--ss-map-top"), UU.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function vo(UU, oU, yU) {
      const qU = null === yU ? "" : `${Math.ceil(yU)}px`;
      UU.style.getPropertyValue(oU) !== qU && UU.style.setProperty(oU, qU)
    }

    function to(UU) {
      const oU = document.querySelector(`.${uU.h}`),
        yU = new ResizeObserver(UU);
      for (const DU of [document.querySelector(`.${uU.e}`), oU]) DU && yU.observe(DU);
      const qU = new MutationObserver(UU),
        RU = null === oU || void 0 === oU ? void 0 : oU.querySelector(".TopRightElementsRight");
      return RU && qU.observe(RU, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        yU.disconnect(), qU.disconnect()
      }
    }

    function go() {
      const UU = `.${uU.h}`,
        oU = document.querySelectorAll(`.${uU.e}, ${UU} .TopRightIcon:not(.TopRightTray *), ${UU} .CondensedSocialBarInner`);
      return Array.from(oU, (UU => UU.getBoundingClientRect())).filter((UU => UU.width > 0 && UU.height > 0))
    }
    const Lo = (0, DU.memo)((function(UU) {
      let {
        controller: oU,
        status: yU,
        endsAt: qU,
        bells: RU,
        treeLitAt: VU,
        rush: kU,
        rushBannerAt: MU
      } = UU;
      const {
        t: ZU
      } = (0, hU.J)(), [nU, TU] = (0, DU.useState)(null);
      return function(UU) {
        (0, DU.useLayoutEffect)((() => {
          if (!UU) return;
          const oU = document.documentElement;
          let yU = 0,
            qU = window.innerWidth;
          const RU = () => {
              UU.style.removeProperty("top");
              const qU = go(),
                RU = Array.from(UU.children).filter((UU => UU instanceof HTMLElement && !bo.some((oU => UU.classList.contains(oU))))),
                DU = UU.getBoundingClientRect(),
                VU = RU.map((UU => {
                  const oU = DU.left + UU.offsetLeft,
                    yU = DU.top + UU.offsetTop;
                  return {
                    left: oU,
                    right: oU + UU.offsetWidth,
                    top: yU,
                    bottom: yU + UU.offsetHeight
                  }
                }));
              let kU = 0;
              for (let UU = 0; UU < qU.length; UU++) {
                let UU = kU;
                for (const oU of VU)
                  for (const yU of qU) {
                    oU.left < yU.right + uU.d && oU.right > yU.left - uU.d && oU.top + kU < yU.bottom + 4 && oU.bottom + kU > yU.top && (UU = Math.max(UU, Math.ceil(yU.bottom + 4 - oU.top)))
                  }
                if (UU === kU) break;
                kU = UU
              }
              kU > 0 && (UU.style.top = `${UU.getBoundingClientRect().top+kU}px`);
              const MU = Math.max(0, ...VU.map((UU => UU.bottom - DU.top)));
              (0, XU.d)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (yU = Math.max(yU, Math.ceil(UU.getBoundingClientRect().top + MU)), oU.style.setProperty("--ss-top-bar-bottom", `${yU}px`))
            },
            DU = () => {
              window.innerWidth !== qU && (qU = window.innerWidth, yU = 0), RU()
            };
          RU();
          const VU = new ResizeObserver(RU);
          VU.observe(UU);
          const kU = to(RU),
            MU = new MutationObserver((UU => {
              UU.some((UU => {
                const oU = UU.target instanceof Element ? UU.target : UU.target.parentElement;
                return !(null !== oU && void 0 !== oU && oU.closest(".SecretSantaClock"))
              })) && RU()
            }));
          MU.observe(UU, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const ZU = new MutationObserver((UU => {
              UU.some((UU => UU.target instanceof Element && UU.target.classList.contains("Chat"))) && RU()
            })),
            nU = document.querySelector(".TopLeftElements");
          return nU && ZU.observe(nU, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", DU), () => {
            VU.disconnect(), kU(), MU.disconnect(), ZU.disconnect(), window.removeEventListener("resize", DU), oU.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [UU])
      }(nU), (0, IU.jsxs)("div", {
        ref: TU,
        className: "SecretSantaTop",
        children: [(0, IU.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, IU.jsx)(Io, {
            endsAt: qU,
            rush: kU
          }), yU && (0, IU.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, IU.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, IU.jsx)(EU.c, {
                name: "star"
              }), " ", yU.santaStatusPoints]
            }, yU.santaStatusPoints), (0, IU.jsx)("span", {
              className: "SecretSantaRank",
              children: ZU("secretSantaHud:rank", {
                rank: yU.santaStatusRank,
                players: yU.santaStatusPlayers
              })
            })]
          })]
        }), yU && (0, IU.jsx)(Bo, {
          status: yU,
          bells: RU,
          treeLitAt: VU
        }), (0, IU.jsx)(Do, {
          controller: oU
        }), (0, IU.jsx)(Oo, {
          shownAt: MU
        }), (0, IU.jsx)(so, {
          controller: oU
        })]
      })
    }));

    function Io(UU) {
      let {
        endsAt: oU,
        rush: yU
      } = UU;
      const qU = (0, WU.m)(oU);
      return 0 === oU ? (0, IU.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, IU.jsxs)("span", {
        className: MU()("SecretSantaClock", {
          Rush: yU,
          Urgent: qU <= 30
        }),
        children: [(0, IU.jsx)(EU.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, IU.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, WU.e)(qU)
        }, yU ? qU : void 0)]
      })
    }
    const Bo = (0, DU.memo)((function(UU) {
      let {
        status: oU,
        bells: yU,
        treeLitAt: qU
      } = UU;
      const {
        t: RU
      } = (0, hU.J)(), DU = Math.min(2, Math.max(0, oU.santaStatusHunters)), VU = oU.santaStatusScarf, kU = (0, IU.jsx)(Po, {
        scarf: VU,
        hat: oU.santaStatusHat
      });
      let MU = (0, IU.jsx)("span", {
        children: po(RU("secretSantaHud:youWearLook", {
          look: Mo
        }), kU)
      });
      if (oU.santaStatusKnown) {
        const UU = oU.santaStatusHatKnown ? po(RU("secretSantaHud:spottedLook", {
          look: Mo
        }), kU) : po(RU("secretSantaHud:spottedScarf", {
          scarf: Mo
        }), (0, IU.jsx)(no, {
          scarf: VU
        }));
        MU = (0, IU.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, IU.jsx)(EU.c, {
            name: "eye"
          }), " ", UU]
        })
      }
      let ZU = null;
      return 0 !== qU ? ZU = (0, IU.jsx)(Jo, {
        litAt: qU,
        hunters: DU
      }) : 0 !== yU ? ZU = (0, IU.jsx)(Ho, {
        bells: yU
      }) : DU > 0 && (ZU = (0, IU.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, IU.jsx)(EU.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", RU(1 === DU ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, IU.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [ZU, MU]
      }, DU)
    }));
    var jo = yU(3363);
    const So = [226, 36, 52],
      uo = [246, 250, 255],
      Xo = [168, 214, 255],
      Eo = [24, 24, 28],
      Wo = [44, 44, 50],
      co = [112, 112, 122],
      io = [255, 112, 36];

    function fo(UU, oU) {
      let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [UU[0], UU[1], UU[2], yU],
        maxColor: [oU[0], oU[1], oU[2], yU]
      }, {
        timeFraction: 1,
        minColor: [UU[0], UU[1], UU[2], 0],
        maxColor: [oU[0], oU[1], oU[2], 0]
      }]
    }

    function Uy(UU, oU, yU) {
      let [qU, RU, DU] = UU;
      return {
        pos1: [qU - oU, RU, DU - oU],
        pos2: [qU + oU, RU + yU, DU + oU]
      }
    }

    function oy(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const yU = .45 * oU;
      return [{
        texture: "square_particle",
        ...Uy(UU, yU, 1.4 * oU),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * oU,
        maxSize: .34 * oU,
        manualEmitCount: Math.round(26 * oU),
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
        colorGradients: fo(Wo, co, .95),
        hideDist: 48,
        blendMode: jo.f.Standard
      }, {
        texture: "square_particle",
        ...Uy(UU, .6 * yU, 1.2 * oU),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * oU),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Eo[0], Eo[1], Eo[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Eo[0], Eo[1], Eo[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: jo.f.Standard
      }, {
        texture: "glint",
        ...Uy(UU, .7 * yU, 1.2 * oU),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * oU),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: fo(io, So),
        hideDist: 48,
        blendMode: jo.f.Add
      }]
    }

    function yy(UU, oU) {
      return {
        texture: "glint",
        ...Uy(UU, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: oU,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: fo(uo, Xo),
        hideDist: 16,
        blendMode: jo.f.Add
      }
    }
    var qy = yU(99);
    const Ry = "harp_pling",
      Dy = "cloth1",
      Vy = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      ky = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      My = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Zy = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      ny = "keysJingle",
      Ty = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      hy = [.6, 1.35],
      Py = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function py(UU, oU) {
      return 1 === oU ? UU : {
        ...UU,
        manualEmitCount: Math.max(1, Math.round(UU.manualEmitCount * oU))
      }
    }
    class my {
      constructor(UU, oU) {
        this.api = UU, this.localPlayerId = oU, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, qy.isMobile)() ? .6 : 1, UU.preloadSounds([Ry, ny, Dy])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(UU) {
        const oU = this.hint;
        this.hint = UU, "none" !== UU.santaHintState && (oU && oU.santaHintContract === UU.santaHintContract ? null === oU.santaHintScarf && null !== UU.santaHintScarf ? this.play(ky) : null === oU.santaHintHat && null !== UU.santaHintHat && this.play(My) : this.play(Vy))
      }
      receiveStatus(UU) {
        (UU.santaStatusKnown && !this.spotted || UU.santaStatusHatKnown && !this.hatSpotted) && this.play(Zy), this.spotted = UU.santaStatusKnown, this.hatSpotted = UU.santaStatusHatKnown;
        const oU = !0 === UU.santaStatusRush;
        if (oU !== this.rush) {
          if (this.rush = oU, oU) {
            const [UU, oU] = hy;
            this.api.playSound(this.localPlayerId, ny, UU, oU), this.play(Py)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Dy, .5, 1.2)
      }
      setBells(UU) {
        this.bells = UU;
        const oU = Ty[UU],
          [yU, qU] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((UU, RU) => {
          var DU;
          const [VU, kU] = null !== (DU = oU[RU]) && void 0 !== DU ? DU : [0, 1], MU = Math.min(1, VU * yU), ZU = kU * qU;
          var nU;
          (0 === MU && UU.target > 0 && UU.sound && this.stopLater(UU), UU.target = MU, MU > 0 && ZU !== UU.rate) && (UU.rate = ZU, null === (nU = UU.sound) || void 0 === nU || nU.rate(ZU))
        }))
      }
      receiveFx(UU) {
        let {
          santaFxKind: oU,
          santaFxAt: yU
        } = UU;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === oU) yU && this.burst(oy(yU));
          else if ("toTunnel" === oU) this.later(300, (() => {
          const [UU, oU, yU] = this.ahead();
          this.burst([yy([UU, oU - 1, yU], 36)])
        }));
        else {
          const [UU, oU, yU] = this.ahead();
          this.burst(oy([UU, oU - .6, yU], .8))
        }
      }
      frame(UU) {
        const {
          cameraPosition: oU,
          cameraDirection: yU
        } = UU;
        this.camera[0] = oU[0], this.camera[1] = oU[1], this.camera[2] = oU[2], this.look[0] = yU[0], this.look[1] = yU[1], this.look[2] = yU[2];
        const qU = performance.now(),
          RU = Math.min(.1, (qU - (this.lastFrameAt || qU)) / 1e3);
        this.lastFrameAt = qU;
        for (const VU of this.layers) {
          if (0 === VU.volume && 0 === VU.target && !VU.sound) continue;
          VU.target > 0 && !VU.sound && (VU.sound = this.api.playSound(this.localPlayerId, ny, 0, VU.rate, void 0, !0));
          const UU = (VU.target > VU.volume ? 3 : 1.2) * RU;
          var DU;
          if (VU.volume = VU.target > VU.volume ? Math.min(VU.target, VU.volume + UU) : Math.max(VU.target, VU.volume - UU), VU.volume <= 0 && 0 === VU.target) this.silence(VU);
          else null === (DU = VU.sound) || void 0 === DU || DU.setRelativeVolume(VU.volume)
        }
      }
      dispose() {
        for (const UU of this.timers) window.clearTimeout(UU);
        this.timers.clear();
        for (const UU of this.layers) UU.target = 0, this.silence(UU)
      }
      silence(UU) {
        var oU;
        null === (oU = UU.sound) || void 0 === oU || oU.stop(), UU.sound = null, UU.volume = 0
      }
      stopLater(UU) {
        const oU = UU.sound,
          yU = window.setTimeout((() => {
            this.timers.delete(yU), UU.sound === oU && 0 === UU.target && this.silence(UU)
          }), UU.volume / 1.2 * 1e3 + 150);
        this.timers.add(yU)
      }
      ahead() {
        const [UU, oU, yU] = this.camera, [qU, RU, DU] = this.look;
        return [UU + 1.8 * qU, oU + 1.8 * RU - .35, yU + 1.8 * DU]
      }
      later(UU, oU) {
        const yU = window.setTimeout((() => {
          this.timers.delete(yU), oU()
        }), UU);
        this.timers.add(yU)
      }
      play(UU) {
        for (const [oU, yU, qU] of UU) 0 === oU ? this.api.playSound(this.localPlayerId, Ry, yU, qU) : this.later(oU, (() => {
          this.api.playSound(this.localPlayerId, Ry, yU, qU)
        }))
      }
      burst(UU) {
        for (const oU of UU) this.api.playParticleEffect(py(oU, this.particleShare))
      }
    }
    class Cy {
      constructor(UU) {
        this.api = UU, this.wait = null
      }
      HT(UU) {
        const oU = performance.now();
        this.wait = {
          min: UU.santaFlyoverMin,
          max: UU.santaFlyoverMax,
          start: UU.santaFlyoverStart,
          until: oU + UU.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: oU
        }
      }
      frame(UU) {
        const oU = this.wait;
        if (!oU) return;
        const yU = performance.now(),
          qU = yU - oU.lastFrameAt;
        oU.lastFrameAt = yU, yU > oU.until ? this.wait = null : null !== oU.loadedAt ? (oU.settledFrames = qU <= 60 ? oU.settledFrames + 1 : 0, oU.settledFrames >= 6 && yU - oU.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : UU && this.isLoaded(oU, UU) && (oU.loadedAt = yU)
      }
      isLoaded(UU, oU) {
        let {
          min: yU,
          max: RU,
          start: DU
        } = UU;
        if (oU[0] < yU[0] || oU[0] > RU[0] || oU[2] < yU[2] || oU[2] > RU[2]) return !1;
        const VU = qU.f.rT,
          kU = UU => UU.map((UU => Math.floor(UU / VU))),
          MU = [kU(oU), kU(DU)],
          [ZU, nU] = [kU(yU), kU(RU)];
        for (let qU = ZU[0]; qU <= nU[0]; qU++)
          for (let UU = ZU[1]; UU <= nU[1]; UU++)
            for (let oU = ZU[2]; oU <= nU[2]; oU++) {
              if (MU.some((yU => {
                  let [RU, DU, VU] = yU;
                  return (qU - RU) ** 2 + (UU - DU) ** 2 + (oU - VU) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(qU * VU, UU * VU, oU * VU)) return !1
            }
        return !0
      }
    }
    var wy = yU(41875),
      Ky = yU(1569);
    class Fy {
      constructor(UU) {
        this.api = UU, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.CT()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.CT()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.CT()
      }
      resend() {
        this.sent = null, this.CT()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      CT() {
        var UU, oU, yU;
        const qU = (0, Ky.X)().gameRender(),
          RU = null !== (UU = null === (oU = null !== (yU = null === qU || void 0 === qU ? void 0 : qU.backing) && void 0 !== yU ? yU : null === qU || void 0 === qU ? void 0 : qU.canvas) || void 0 === oU ? void 0 : oU.width) && void 0 !== UU ? UU : 0;
        if (RU <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const DU = window.innerWidth / window.innerHeight,
          VU = (0, wy.c)(RU),
          kU = this.sent;
        if (kU && Math.abs(DU / kU.aspect - 1) < .02 && Math.abs(VU / kU.tagScale - 1) < .02) return;
        this.sent = {
          aspect: DU,
          tagScale: VU
        };
        const MU = {
          santaViewAspect: DU,
          santaTagScale: VU
        };
        this.api.sendMessageToServer("secretSantaView", MU)
      }
    }
    var ey = yU(42149);
    const ly = [20, 9, 20],
      sy = [8, 12],
      ry = .3,
      ay = [.05, .13],
      Oy = {
        kind: "smokePuff"
      },
      Jy = [245, 250, 255],
      Gy = {
        capacity: 900,
        perS: 80
      },
      Yy = {
        capacity: 360,
        perS: 34
      };
    class Qy {
      constructor(UU) {
        this.api = UU, this.tier = (0, qy.isMobile)() ? Yy : Gy, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(UU) {
        const oU = performance.now(),
          yU = 0 === this.lastMs ? 0 : Math.min(oU - this.lastMs, 250) / 1e3;
        if (this.lastMs = oU, !this.api.particlesEnabled()) return void this.dispose();
        const qU = Math.hypot(UU[0] - this.last[0], UU[1] - this.last[1], UU[2] - this.last[2]) > 20;
        if (this.last[0] = UU[0], this.last[1] = UU[1], this.last[2] = UU[2], qU && this.dispose(), (qU || oU >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = oU + 250, this.roofed = this.hasRoof(UU)), this.roofed) return void(this.budget = 0);
        const RU = this.at;
        let DU;
        RU[0] = UU[0], RU[1] = UU[1] + 7, RU[2] = UU[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * yU, this.tier.perS / 4), DU = Math.floor(this.budget), this.budget -= DU) : (this.system = this.api.createParticles(this.opts(), {
          pos: RU,
          half: ly
        }), DU = Math.floor(this.tier.capacity / 2)), DU > 0 && (this.system.moveTo(RU, ly), this.system.emit(DU))
      }
      dispose() {
        var UU;
        null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
      }
      hasRoof(UU) {
        let [oU, yU, qU] = UU;
        const RU = Math.floor(oU),
          DU = Math.floor(qU);
        let VU = 0;
        for (let kU = Math.floor(yU) + 1; kU <= Math.floor(yU) + 16; kU++)
          if (VU = this.api.isSolidToPlayerBlockId(this.api.getBlockId(RU, kU, DU)) ? VU + 1 : 0, VU >= 4) return !0;
        return !1
      }
      opts() {
        const [UU, oU, yU] = Jy;
        return {
          texture: Oy,
          capacity: this.tier.capacity,
          minLifeTime: sy[0] / ey.b,
          maxLifeTime: sy[1] / ey.b,
          minEmitPower: 1.1 * ey.b * .8,
          maxEmitPower: 1.1 * ey.b * 1.2,
          minSize: ay[0],
          maxSize: ay[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [ry, -1, ry],
          colorGradients: [{
            timeFraction: 0,
            minColor: [UU, oU, yU, 0]
          }, {
            timeFraction: .12,
            minColor: [UU, oU, yU, .9]
          }, {
            timeFraction: .85,
            minColor: [UU, oU, yU, .9]
          }, {
            timeFraction: 1,
            minColor: [UU, oU, yU, 0]
          }],
          blendMode: jo.f.Standard
        }
      }
    }
    var Ay = yU(39513);
    const Hy = [{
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
        line: "secretSantaHud:introWatch"
      }],
      by = (0, DU.memo)((function() {
        const {
          t: UU
        } = (0, hU.J)();
        return (0, IU.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Hy.map((oU => {
            let {
              icon: yU,
              title: qU,
              line: RU
            } = oU;
            return (0, IU.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, IU.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, IU.jsx)(EU.c, {
                  name: yU
                })
              }), (0, IU.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, IU.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: UU(qU)
                }), (0, IU.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: UU(RU)
                })]
              })]
            }, qU)
          })), (0, IU.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, IU.jsx)(EU.c, {
              name: "coins",
              fixedWidth: !0
            }), (0, IU.jsx)("span", {
              children: UU("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      xy = "secretSantaIntroShown";
    class Ny {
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
        const oU = performance.now(),
          yU = this.snowAlpha(oU);
        if ("off" === this.stage) {
          if (!(yU >= 1 && (!UU || oU < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", oU)
        }
        const qU = Math.min(1, (oU - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (yU >= 1) return void this.draw(qU);
          if (!(oU < this.armedUntil)) return yU > 0 ? void this.draw(qU * yU) : (this.setStage("off", oU), void this.draw(0));
          this.armedUntil = 0, this.startIntro(oU, qU)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(oU)), this.snowCleared ||= yU <= 0, !(oU >= this.introUntil || this.snowCleared && yU > 0)) return void this.draw(qU);
          this.fadeOut(oU, this.drawn)
        }
        const RU = this.outFrom * (1 - (oU - this.stageAt) / 200);
        RU <= 0 && this.setStage("off", oU), this.draw(Math.max(0, RU))
      }
      closable(UU) {
        return "intro" === this.stage && UU - this.stageAt >= 1e3
      }
      setStage(UU, oU) {
        this.stage = UU, this.stageAt = oU, this.drawClosable(!1)
      }
      startIntro(UU, oU) {
        const yU = this.introCount();
        TU.k.setItem(xy, yU + 1), this.introUntil = UU + (yU < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", UU), this.stageAt = UU - 300 * oU
      }
      fadeOut(UU, oU) {
        this.outFrom = Math.max(0, oU), this.setStage("out", UU)
      }
      introCount() {
        var UU;
        return null !== (UU = TU.k.getItem(xy)) && void 0 !== UU ? UU : 0
      }
      snowAlpha(UU) {
        var oU, yU, qU, RU;
        (null === (oU = this.fade) || void 0 === oU || !oU.isConnected) && UU - this.fadeLookedAt >= 250 && (this.fadeLookedAt = UU, this.fade = document.querySelector(`[${Ay.b}]`));
        const DU = null === (yU = this.fade) || void 0 === yU ? void 0 : yU.style;
        if (!DU || "none" === DU.display) return 0;
        const VU = null !== (qU = null === (RU = DU.backgroundColor.match(/\d+/g)) || void 0 === RU ? void 0 : RU.slice(0, 3).map(Number)) && void 0 !== qU ? qU : [];
        return 3 === VU.length && VU.every((UU => UU >= 200)) && Number(DU.opacity) || 0
      }
      draw(UU) {
        const oU = Math.round(100 * UU) / 100;
        this.element && oU !== this.drawn && (this.drawn = oU, this.element.style.opacity = String(oU), this.element.style.display = oU > 0 ? "flex" : "none")
      }
      drawClosable(UU) {
        this.element && UU !== this.drawnClosable && (this.drawnClosable = UU, this.element.classList.toggle("Closable", UU))
      }
    }
    const zy = (0, DU.memo)((function(UU) {
        let {
          controller: oU
        } = UU;
        const {
          t: yU
        } = (0, hU.J)(), {
          isTouchScreen: qU
        } = (0, ZU.q)(["isTouchScreen"]), RU = (0, nU.y)();
        return (0, DU.useEffect)((() => {
          const UU = () => {
            oU.close()
          };
          return window.addEventListener("pointerdown", UU, !0), () => {
            window.removeEventListener("pointerdown", UU, !0)
          }
        }), [oU]), (0, IU.jsx)("div", {
          ref: oU.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, IU.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, IU.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, IU.jsx)(EU.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), yU("secretSantaHud:titleName")]
            }), (0, IU.jsx)(by, {}), !RU && (0, IU.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, IU.jsx)(EU.c, {
                name: qU ? "hand-back-point-up" : "computer-mouse"
              }), yU(qU ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      vy = "SecretSantaMode",
      ty = qU.f.lw * qU.f.playerEyeToHeightRatio;

    function gy(UU) {
      document.body.classList.toggle("SecretSantaPodium", UU)
    }
    const Ly = function(UU, oU, yU, qU) {
      let {
        localPlayerId: RU
      } = qU;
      const kU = new gU((() => {
          var UU;
          null === (UU = mU) || void 0 === UU || UU.wrapStarted()
        })),
        MU = new Ny,
        ZU = [0, 0, 0];
      let nU = null;
      const TU = [0, 0, 0],
        hU = [0, 0, 0];
      let PU = null,
        pU = null,
        mU = null,
        CU = null,
        wU = null,
        KU = null,
        FU = null;
      const eU = UU => {
          PU && null !== UU && UU !== RU && !FU && (FU = {
            target: UU,
            at: performance.now(),
            first: null
          })
        },
        lU = (UU, oU) => {
          FU = null, kU.pressGift(UU.at, oU) && (nU = UU.target)
        },
        sU = (UU, oU) => {
          if (null === nU) return;
          if (!UU.readDrawnPosition(nU, TU)) return void(nU = null);
          hU[0] = oU[0], hU[1] = oU[1] + ty, hU[2] = oU[2];
          const yU = Math.hypot(TU[0] - oU[0], TU[1] - oU[1], TU[2] - oU[2]);
          kU.aimAtWrap(function(UU, oU, yU) {
            const qU = yU[0] - UU[0],
              RU = yU[2] - UU[2],
              DU = Math.hypot(oU[0], oU[2]);
            let VU = UU[1];
            const kU = DU > 0 ? (qU * oU[0] + RU * oU[2]) / DU : 0;
            kU > 0 && (VU += oU[1] / DU * kU), VU = Math.max(yU[1], Math.min(yU[1] + 1.8, VU));
            const MU = [qU, VU - UU[1], RU],
              ZU = Math.hypot(MU[0], MU[1], MU[2]),
              nU = Math.hypot(oU[0], oU[1], oU[2]);
            if (0 === ZU || 0 === nU) return 0;
            const TU = (MU[0] * oU[0] + MU[1] * oU[1] + MU[2] * oU[2]) / (ZU * nU);
            return 180 * Math.acos(Math.max(-1, Math.min(1, TU))) / Math.PI
          }(hU, UU.getActionRay().direction, TU), yU) || (nU = null)
        },
        rU = (UU, oU, yU) => {
          const qU = [0, 0, 0];
          yU && UU.readDrawnPosition(oU.target, qU) ? oU.first ? lU(oU, function(UU, oU, yU, qU) {
            const RU = yU[0] - UU[0],
              DU = yU[1] - UU[1],
              VU = yU[2] - UU[2],
              kU = Math.hypot(RU, DU, VU);
            return 0 === kU || qU <= 0 ? {
              distance: kU,
              awaySpeed: 0
            } : {
              distance: kU,
              awaySpeed: (RU * (yU[0] - oU[0]) + DU * (yU[1] - oU[1]) + VU * (yU[2] - oU[2])) / kU / qU
            }
          }(yU, oU.first.pos, qU, (performance.now() - oU.first.at) / 1e3)) : oU.first = {
            pos: qU,
            at: performance.now()
          } : lU(oU, null)
        };
      return {
        onCreate: UU => {
          PU = UU, document.body.classList.add(vy), mU = new my(UU, RU), CU = new Qy(UU), wU = new Cy(UU), KU = new Fy(UU), pU = (0, VU.T)((0, DU.createElement)(DU.Fragment, null, (0, DU.createElement)(xo, {
            controller: kU
          }), (0, DU.createElement)(jU, {
            controller: kU
          }), (0, DU.createElement)(zy, {
            controller: MU
          })))
        },
        onClose: () => {
          var UU, oU, yU, qU;
          document.body.classList.remove(vy), gy(!1), null === (UU = pU) || void 0 === UU || UU(), pU = null, kU.dispose(), null === (oU = mU) || void 0 === oU || oU.dispose(), mU = null, null === (yU = CU) || void 0 === yU || yU.dispose(), CU = null, wU = null, null === (qU = KU) || void 0 === qU || qU.dispose(), KU = null, PU = null
        },
        onPlayerAltAction: (UU, oU, yU, qU, RU, DU) => {
          eU(DU)
        },
        onPlayerAttackEntity: (UU, oU) => {
          eU(oU)
        },
        onAfterRender: (UU, oU) => {
          var yU, qU, DU, VU;
          const nU = null !== (yU = PU) && void 0 !== yU && yU.readDrawnPosition(RU, ZU) ? ZU : null;
          FU && PU && rU(PU, FU, nU), PU && nU && sU(PU, nU), kU.frame(oU.cameraHeading, nU), null === (qU = mU) || void 0 === qU || qU.frame(oU), null === (DU = CU) || void 0 === DU || DU.onAfterRender(oU.cameraPosition), null === (VU = wU) || void 0 === VU || VU.frame(nU), MU.frame(kU.getView().shown)
        },
        onReceivedMessageFromServer: (UU, oU) => {
          var yU;
          if ("secretSantaHint" === UU) kU.receiveHint(oU), null === (yU = mU) || void 0 === yU || yU.receiveHint(oU);
          else if ("secretSantaStatus" === UU) {
            var qU;
            kU.receiveStatus(oU), null === (qU = mU) || void 0 === qU || qU.receiveStatus(oU)
          } else if ("secretSantaWrap" === UU) {
            FU && lU(FU, null);
            const {
              santaWrapMs: UU,
              santaWrapDone: yU
            } = oU;
            kU.receiveWrap(UU, yU)
          } else if ("secretSantaMarket" === UU) {
            var RU;
            null === (RU = mU) || void 0 === RU || RU.reset(), kU.receiveMarket(oU)
          } else if ("secretSantaBells" === UU) {
            var DU;
            const {
              santaBellsLevel: UU
            } = oU;
            kU.receiveBells(UU), null === (DU = mU) || void 0 === DU || DU.setBells(UU)
          } else if ("secretSantaFx" === UU) {
            var VU;
            const UU = oU;
            "toTunnel" === UU.santaFxKind && kU.snowBlink(), null === (VU = mU) || void 0 === VU || VU.receiveFx(UU)
          } else if ("secretSantaTip" === UU) kU.tips.HT(oU.santaTipMoment);
          else if ("secretSantaFlyover" === UU) {
            var ZU, nU;
            if (null === (ZU = wU) || void 0 === ZU || ZU.HT(oU), MU.receiveFlyover(oU.santaFlyoverWaitMs), MU.isFirstMatches()) null === (nU = PU) || void 0 === nU || nU.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === UU) {
            const {
              santaPodiumShown: UU
            } = oU;
            var TU;
            if (gy(UU), !UU) null === (TU = KU) || void 0 === TU || TU.resend()
          }
        }
      }
    }
  },
  42149: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU,
      e: () => DU
    });
    const qU = 1 / .6,
      RU = {
        kind: "smokePuff"
      };
    class DU {
      constructor(UU, oU, yU) {
        this.style = UU, this.capacity = oU, this.half = yU, this.particles = null, this.lastFrame = -1
      }
      emit(UU, oU, yU) {
        let DU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return yU !== this.lastFrame && (this.lastFrame = yU, this.particles || (this.particles = UU.createParticles(function(UU, oU) {
          const [
            [yU, DU, VU],
            [kU, MU, ZU]
          ] = UU.colours;
          return {
            texture: UU.soft ? RU : "square_particle",
            capacity: oU,
            minLifeTime: UU.life[0] / qU,
            maxLifeTime: UU.life[1] / qU,
            minEmitPower: UU.power[0] * qU,
            maxEmitPower: UU.power[1] * qU,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            emitRate: 0,
            gravity: [0, UU.lift * qU * qU, 0],
            dir1: [-UU.spread, 1, -UU.spread],
            dir2: [UU.spread, 1, UU.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [yU, DU, VU, UU.alpha],
              maxColor: [kU, MU, ZU, UU.alpha]
            }, {
              timeFraction: 1,
              minColor: [yU, DU, VU, 0],
              maxColor: [kU, MU, ZU, 0]
            }],
            blendMode: UU.blendMode
          }
        }(this.style, this.capacity), {
          pos: oU,
          half: this.half
        })), this.particles.moveTo(oU, this.half), this.particles.emit(DU), !0)
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
      }
    }
  },
  41875: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU
    });
    const qU = 1400,
      RU = .45;

    function DU(UU) {
      return UU < qU ? Math.pow(qU / UU, RU) : 1
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);